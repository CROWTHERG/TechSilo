 "use client"

 import { useState, useEffect } from "react";
 import { Music, Link2, Download, RefreshCw, AlertTriangle } from "lucide-react";

 export default function MusicDownloaderClient() {
   const [link, setLink] = useState("");
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState("");
   const [cacheOnly, setCacheOnly] = useState(true);
   const [mounted, setMounted] = useState(false);

   // Eliminate hydration mismatches from browser extension interference
   useEffect(() => {
     setMounted(true);
   }, []);

   const handleDownload = async () => {
     if (!link.trim()) {
       setError("Please paste a valid Spotify or Apple Music link.");
       return;
     }

     // Comprehensive format filters handling standard browser pasting layouts
     const isSpotify = link.includes("spotify.com") || link.includes("spotify.link");
     const isApple = link.includes("music.apple.com");

     if (!isSpotify && !isApple) {
       setError("Unsupported URL platform layout. Please enter a valid production Spotify or Apple Music link.");
       return;
     }

     setLoading(true);
     setError("");

     try {
       const cleanUrl = link.trim();

       if (cacheOnly) {
         const probeResponse = await fetch(
           `/api/download-music/stream?url=${encodeURIComponent(cleanUrl)}&probe=1`
         );
         if (probeResponse.ok) {
           const probeData = await probeResponse.json();
           if (!probeData.cached) {
             throw new Error("Not cached yet. Disable Instant mode for first-time download.");
           }
         }
       }

       const response = await fetch(
         `/api/download-music/stream?url=${encodeURIComponent(cleanUrl)}${
           cacheOnly ? "&cacheOnly=1" : ""
         }`
       );

       if (!response.ok) {
         const contentType = response.headers.get("content-type");
         if (contentType && contentType.includes("application/json")) {
           const errorData = await response.json();
           const detail = errorData.details ? `: ${errorData.details}` : "";
           throw new Error((errorData.error || "Download failed.") + detail);
         }
         throw new Error(`Server returned unexpected error status code: ${response.status}`);
       }

       const blob = await response.blob();
       if (blob.size === 0) throw new Error("Audio extraction compiled an empty target file array.");

       // Pull down original track name metadata from response disposition headers safely
       const contentDisposition = response.headers.get("content-disposition");
       let filename = "music-track.mp3";
       if (contentDisposition && contentDisposition.includes("filename=")) {
         const match = contentDisposition.match(/filename="?([^"]+)"?/);
         if (match && match[1]) filename = decodeURIComponent(match[1]);
       }

       const downloadUrl = window.URL.createObjectURL(blob);

       // Inject temporary anchor layout click trigger
       const anchor = document.createElement("a");
       anchor.href = downloadUrl;
       anchor.download = filename;
       document.body.appendChild(anchor);
       anchor.click();

       // Remove trace records out of document branch arrays
       document.body.removeChild(anchor);
       window.URL.revokeObjectURL(downloadUrl);
     } catch (err: any) {
       setError(err.message || "Failed to finalize raw MP3 file download stream pipeline.");
     } finally {
       setLoading(false);
     }
   };

   if (!mounted) return null;

   return (
     <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 md:py-24 space-y-12">
       {/* Page Header */}
       <div className="max-w-2xl">
         <h1 className="text-4xl md:text-5xl font-bold mb-6 flex items-center gap-3">
           <Music className="w-10 h-10 text-accent" /> Music Downloader
         </h1>
         <p className="text-lg text-silo-400 leading-relaxed">
           Paste any song, track, or album link from Spotify or Apple Music to instantly convert and
           download the audio as high-quality MP3 files.
         </p>
       </div>

       {/* Interactive Input Container Workspace */}
       <div className="max-w-3xl">
         <div className="glass rounded-xl p-6 space-y-4">
           <div>
             <label className="text-xs font-bold text-silo-500 uppercase tracking-widest block mb-2">
               Track or Album Link URL
             </label>
             <div className="relative flex items-center">
               <Link2 className="absolute left-4 w-4 h-4 text-silo-500" />
               <input
                 type="text"
                 placeholder="Paste Spotify or Apple Music link here..."
                 value={link}
                 onChange={(e) => {
                   setLink(e.target.value);
                   if (error) setError("");
                 }}
                 className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3.5 text-sm text-white placeholder-silo-500 outline-none focus:border-accent transition-colors font-sans"
               />
             </div>
             <p className="text-xs text-silo-500 mt-2">
               Supports both Spotify and Apple Music URLs. First download can take longer; repeat downloads
               for the same track are served from cache.
             </p>
           </div>

           {error && (
             <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl p-4 text-xs flex items-start gap-2 animate-in fade-in slide-in-from-top-1">
               <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
               <span>{error}</span>
             </div>
           )}

           <label className="flex items-center gap-2 text-xs text-silo-400 select-none">
             <input
               type="checkbox"
               checked={cacheOnly}
               onChange={(e) => setCacheOnly(e.target.checked)}
               className="accent-accent"
             />
             Instant mode (max speed). Only works for already-cached links.
           </label>

           <button
             onClick={handleDownload}
             disabled={loading || !link.trim()}
             className="w-full py-3.5 bg-accent hover:bg-accent/90 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-accent/10"
           >
             {loading ? (
               <>
                 <RefreshCw className="w-4 h-4 animate-spin" />
                 <span>Downloading...</span>
               </>
             ) : (
               <>
                 <Download className="w-4 h-4" />
                 <span>Download MP3</span>
               </>
             )}
           </button>
         </div>
       </div>
     </div>
   );
 }

