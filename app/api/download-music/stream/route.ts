import { NextRequest, NextResponse } from "next/server";
import { exec } from "child_process";
import { promisify } from "util";
import * as crypto from "crypto";
import * as fs from "fs";
import * as path from "path";
import { Readable } from "node:stream";

const execPromise = promisify(exec);

const downloaderMemo = new Map<string, { command: string; kind: DownloaderKind } | null>();

function mp3StreamResponse(filePath: string, filename: string, cacheStatus: "HIT" | "MISS") {
  const size = fs.statSync(filePath).size;
  const webStream = Readable.toWeb(fs.createReadStream(filePath)) as ReadableStream;
  return new NextResponse(webStream, {
    status: 200,
    headers: {
      "Content-Type": "audio/mpeg",
      "Content-Length": String(size),
      "Content-Disposition": `attachment; filename="${encodeURIComponent(filename)}"`,
      "x-cache-status": cacheStatus,
    },
  });
}

function normalizeMusicUrl(url: string) {
  try {
    const parsed = new URL(url);
    const host = parsed.host.toLowerCase();
    const pathname = parsed.pathname.replace(/\/\/$/, '');

    if (host.includes('spotify.com') || host.includes('spotify.link')) {
      const segments = pathname.split('/').filter(Boolean);
      if (segments.length >= 2) {
        return `https://open.spotify.com/${segments[0]}/${segments[1]}`;
      }
      return `https://open.spotify.com${pathname}`;
    }

    if (host.includes('music.apple.com')) {
      const match = pathname.match(/\/id(\d+)/);
      if (match) {
        return `https://music.apple.com/id${match[1]}`;
      }
      return `https://music.apple.com${pathname}`;
    }

    return parsed.toString();
  } catch {
    return url;
  }
}

function createCacheKey(url: string) {
  const normalizedUrl = normalizeMusicUrl(url);
  return crypto.createHash('sha256').update(normalizedUrl).digest('hex').slice(0, 16);
}

type DownloaderKind = "spotdl" | "yt-dlp";

async function findDownloader(
  pathEnv: string
): Promise<{ command: string; kind: DownloaderKind } | null> {
  const memo = downloaderMemo.get(pathEnv);
  if (memo !== undefined) {
    return memo;
  }

  const scriptDirs = (process.env.MUSIC_DOWNLOADER_SCRIPT_DIRS ?? "")
    .split(path.delimiter)
    .filter(Boolean);

  for (const dir of scriptDirs) {
    for (const exe of ["spotdl.exe", "yt-dlp.exe"] as const) {
      const absolutePath = path.join(dir, exe);
      if (fs.existsSync(absolutePath)) {
        const found = {
          command: absolutePath,
          kind: exe.startsWith("spotdl") ? "spotdl" : "yt-dlp",
        } as const;
        downloaderMemo.set(pathEnv, found);
        return found;
      }
    }
  }

  const candidates: { command: string; kind: DownloaderKind }[] = [
    { command: "spotdl", kind: "spotdl" },
    { command: "python -m spotdl", kind: "spotdl" },
    { command: "py -m spotdl", kind: "spotdl" },
    { command: "yt-dlp", kind: "yt-dlp" },
    { command: "python -m yt_dlp", kind: "yt-dlp" },
    { command: "py -m yt_dlp", kind: "yt-dlp" },
  ];

  for (const { command, kind } of candidates) {
    try {
      await execPromise(`${command} --version`, {
        env: { ...process.env, PATH: pathEnv },
      });
      const found = { command, kind };
      downloaderMemo.set(pathEnv, found);
      return found;
    } catch {
      continue;
    }
  }
  downloaderMemo.set(pathEnv, null);
  return null;
}

function findMp3File(dir: string): string | null {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const nested = findMp3File(fullPath);
      if (nested) return nested;
    } else if (entry.name.endsWith(".mp3")) {
      return fullPath;
    }
  }
  return null;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const targetUrl = searchParams.get("url");

    if (!targetUrl) {
      return NextResponse.json({ error: "Missing link parameter" }, { status: 400 });
    }

    // Dynamic verification allowing standard track, playlist, and album links
    const isSpotify = targetUrl.includes("spotify.com") || targetUrl.includes("spotify.link");
    const isApple = targetUrl.includes("music.apple.com");

    if (!isSpotify && !isApple) {
      return NextResponse.json(
        { error: "Unsupported platform. Please provide a valid Spotify or Apple Music link." },
        { status: 400 }
      );
    }

    // Setup an isolated temporary space to capture track assets
    const outputDir = path.join(process.cwd(), "tmp");
    const cacheDir = path.join(outputDir, "music-cache");
    if (!fs.existsSync(cacheDir)) {
      fs.mkdirSync(cacheDir, { recursive: true });
    }

    const cacheKey = createCacheKey(targetUrl);
    const cacheFile = path.join(cacheDir, `${cacheKey}.mp3`);
    const cacheMetaFile = path.join(cacheDir, `${cacheKey}.json`);

    if (searchParams.get("probe") === "1") {
      return NextResponse.json({ cached: fs.existsSync(cacheFile) });
    }

    const cacheOnly = searchParams.get("cacheOnly") === "1";

    // Cache HIT check
    if (fs.existsSync(cacheFile)) {
      const meta = fs.existsSync(cacheMetaFile)
        ? JSON.parse(fs.readFileSync(cacheMetaFile, 'utf8'))
        : { originalName: 'music-track.mp3' };

      return mp3StreamResponse(cacheFile, meta.originalName, "HIT");
    }

    if (cacheOnly) {
      return NextResponse.json(
        {
          error: "This link is not in the server cache yet.",
          cached: false,
          hint: "Run a full download once, then repeat the same track for a sub‑5s response.",
        },
        { status: 404 }
      );
    }

    const uniqueId = Math.random().toString(36).slice(2, 11);
    const downloadPath = path.join(outputDir, uniqueId);
    if (!fs.existsSync(downloadPath)) {
      fs.mkdirSync(downloadPath, { recursive: true });
    }

    try {
      const extraPath = (process.env.MUSIC_DOWNLOADER_PATH_EXTRA ?? "")
        .split(path.delimiter)
        .filter(Boolean);
      const extendedPath = [...extraPath, process.env.PATH ?? ""]
        .filter(Boolean)
        .join(path.delimiter);

      const downloader = await findDownloader(extendedPath);
      if (!downloader) {
        throw new Error(
          "No downloader is installed or available in PATH. Install spotdl (`pip install spotdl`) or yt-dlp (`pip install yt-dlp`), plus ffmpeg."
        );
      }

      const { command, kind } = downloader;
      const ytAudioQ = process.env.MUSIC_YTDLP_AUDIO_QUALITY ?? "5";
      const spotBitrate = process.env.MUSIC_SPOTDL_BITRATE ?? "192k";
      const spotThreads = process.env.MUSIC_SPOTDL_THREADS ?? "4";

      const downloaderArgs =
        kind === "yt-dlp"
          ? `${command} --no-progress -N 8 --socket-timeout 15 --extract-audio --audio-format mp3 --audio-quality ${ytAudioQ} --output "${path.join(downloadPath, "%(title)s.%(ext)s")}" "${targetUrl}"`
          : `${command} download "${targetUrl}" --format mp3 --bitrate ${spotBitrate} --threads ${spotThreads} --preload --output "${path.join(downloadPath, "{title}.{output-ext}")}"`;

      await execPromise(downloaderArgs, {
        cwd: downloadPath,
        env: { ...process.env, PATH: extendedPath },
      });

      const fullTrackPath = findMp3File(downloadPath);

      if (!fullTrackPath) {
        throw new Error("Downloader finished but no MP3 file was found.");
      }

      const mp3File = path.basename(fullTrackPath);

      // Cache the resulting MP3 so repeated downloads are instant
      try {
        fs.copyFileSync(fullTrackPath, cacheFile);
        fs.writeFileSync(cacheMetaFile, JSON.stringify({ originalName: mp3File }));
      } catch (_) {}

      // Clean temp workspace (cached copy remains)
      try { fs.unlinkSync(fullTrackPath); } catch (_) {}
      try { fs.rmSync(downloadPath, { recursive: true, force: true }); } catch (_) {}

      if (!fs.existsSync(cacheFile)) {
        throw new Error("Failed to persist MP3 to cache.");
      }

      return mp3StreamResponse(cacheFile, mp3File, "MISS");

    } catch (cmdError: any) {
      console.error("Local pipeline execution failure:", cmdError.message, cmdError.stderr || cmdError.stdout || '');
      
      // Keep workspace directory clean on error catch blocks
      if (fs.existsSync(downloadPath)) {
        try { fs.rmSync(downloadPath, { recursive: true, force: true }); } catch (_) {}
      }

      return NextResponse.json(
        {
          error: "Media extraction engine failed during execution.",
          details: cmdError.stderr ? String(cmdError.stderr).trim().slice(0, 1000) : cmdError.message,
          note: "If this is the first download for a link, caching will make subsequent downloads much faster."
        },
        { status: 502 }
      );
    }

  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Fatal media compilation pipeline exception." },
      { status: 500 }
    );
  }
}