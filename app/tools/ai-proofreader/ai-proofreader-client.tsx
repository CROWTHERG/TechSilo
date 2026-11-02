"use client"

import { useState, useCallback, useEffect } from "react";
import { ArrowRight, FileText, CheckCircle2, AlertTriangle, Copy, Check, RefreshCw, FileUp, X, Key, Sparkles, Eye, EyeOff, HelpCircle } from "lucide-react";

const GROQ_API_KEY = process.env.NEXT_PUBLIC_GROQ_API_KEY || '';
const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

const MODELS = [
  { id: "llama-3.3-70b-versatile", label: "Llama 3.3 70B" }
];

function parseResult(raw: string) {
  const match = raw.match(/<proofread>([\s\S]*?)<\/proofread>/);
  const html = match ? match[1] : raw;
  return {
    html,
    delCount: (html.match(/<del>/g) || []).length,
    insCount: (html.match(/<ins>/g) || []).length,
  };
}

const PROMPT = (text: string) =>
`You are an expert typography-preserving proofreader mimicking a word processor tracking layout. Your job is to analyze the document text and mark every single mistake using inline structured layout blocks.

Rules:
1. Retain the exact original text flow.
2. For any misspelled or grammatically incorrect word, wrap the original incorrect string inside a <del>...</del> tag.
3. Immediately following the closed </del> tag, provide the correct word wrapped inside an <ins>...</ins> tag.
4. If a word or line is correct, output it exactly as it is without any tags.
5. Do not add preamble, introductory pleasantries, or closing commentary. Output ONLY the processed text enclosed within <proofread>...</proofread> tags.

Example:
Input: The rain was falling hevily on the old street.
Output: <proofread>The rain was falling <del>hevily</del><ins>heavily</ins> on the old street.</proofread>

Document text to proofread:
${text}`;

const HUMANIZER_PROMPT = (text: string) =>
`You are an expert editor specializing in structural de-bias and humanizing text. Reword and restructure the following text to sound completely organic, conversational, and natural, as if written by an insightful human writer.

Rules:
1. Completely purge traditional AI tells, structural crutches, and rhythmic filler (e.g., avoid "delve", "testament", "behold", "moreover", "furthermore", "leverage", "robust", "it's important to remember").
2. Vary sentence lengths and structures naturally. Use human cadences, expressions, and smooth stylistic transitions.
3. Keep the core intent, message, and facts completely accurate. Do not add preamble or commentary.
4. Output ONLY the rewritten humanized plain text enclosed inside <proofread>...</proofread> tags. Do not use <del> or <ins> tags inside this output mode.

Text to naturalize:
${text}`;

export default function AIProofreaderClient() {
  const [mounted,    setMounted]    = useState(false);
  const [model,      setModel]      = useState(MODELS[0].id);
  const [file,       setFile]       = useState<File | null>(null);
  const [text,       setText]       = useState("");
  const [loading,    setLoading]    = useState(false);
  const [extracting, setExtracting] = useState(false);
  const [result,     setResult]     = useState<{ html: string; delCount: number; insCount: number } | null>(null);
  const [error,      setError]      = useState("");
  const [dragover,   setDragover]   = useState(false);
  const [copied,     setCopied]     = useState(false);

  const [customKey,  setCustomKey]  = useState("");
  const [showKey,    setShowKey]    = useState(false);
  const [activeMode, setActiveMode] = useState<"proofread" | "humanize">("proofread");
  const [apiChoice,  setApiChoice]  = useState<"llama" | "personal">("llama");
  const [showGuide,  setShowGuide]  = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedKey = localStorage.getItem("silo_personal_groq_key");
    if (savedKey) {
      setCustomKey(savedKey);
      setApiChoice("personal");
    }
  }, []);

  const handleKeySave = (val: string) => {
    setCustomKey(val);
    if (val.trim()) {
      localStorage.setItem("silo_personal_groq_key", val.trim());
    } else {
      localStorage.removeItem("silo_personal_groq_key");
    }
  };

  const handleFile = useCallback(async (f: File | undefined) => {
    if (!f) return;
    const ext = f.name.split(".").pop()?.toLowerCase();
    if (!ext || !["pdf", "docx", "txt"].includes(ext)) {
      setError("Please upload a supported file format (PDF, DOCX, or TXT).");
      return;
    }
    setError("");
    setFile(f);
    setResult(null);

    if (ext === "txt") {
      const r = new FileReader();
      r.onload = e => setText(e.target?.result as string || "");
      r.readAsText(f);
      return;
    }

    setExtracting(true);
    try {
      if (ext === "docx") {
        const ab = await f.arrayBuffer();
        const m = await import("mammoth");
        const res = await m.extractRawText({ arrayBuffer: ab });
        setText(res.value.replace(/\n\n+/g, "\n\n").trim());
      } else {
        const script = document.createElement("script");
        script.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
        document.head.appendChild(script);
        await new Promise(r => { script.onload = r; });
        // @ts-ignore
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
        const ab = await f.arrayBuffer();
        // @ts-ignore
        const pdf = await window.pdfjsLib.getDocument({ data: ab }).promise;
        let out = "";
        for (let i = 1; i <= pdf.numPages; i++) {
          const pg = await pdf.getPage(i);
          const ct = await pg.getTextContent();
          // @ts-ignore
          out += ct.items.map(x => x.str).join(" ") + "\n\n";
        }
        setText(out.trim());
      }
    } catch {
      setError("Unable to cleanly parse file text structure automatically. Please paste it manually below.");
    } finally {
      setExtracting(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragover(false);
    handleFile(e.dataTransfer.files[0]);
  }, [handleFile]);

  const getActiveKey = () => {
    if (apiChoice === "personal" && customKey.trim()) return customKey.trim();
    return GROQ_API_KEY;
  };

  const handleProofread = async () => {
    if (!text.trim()) return;
    loading || setLoading(true);
    setError("");
    setResult(null);
    setActiveMode("proofread");
    try {
      if (apiChoice === "personal" && !customKey.trim()) {
        throw new Error("Personal Groq API mode selected, but no valid key is provided in the input field.");
      }
      const resp = await fetch(GROQ_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${getActiveKey()}` },
        body: JSON.stringify({ model, max_tokens: 4096, messages: [{ role: "user", content: PROMPT(text) }], temperature: 0.2 }),
      });
      if (!resp.ok) {
        const err = await resp.json().catch(() => ({}));
        throw new Error(err?.error?.message || `Groq API returned HTTP error status code ${resp.status}`);
      }
      const data = await resp.json();
      setResult(parseResult(data.choices?.[0]?.message?.content || ""));
    } catch (e: any) {
      setError(e.message || "An unexpected error occurred processing your request.");
    } finally {
      setLoading(false);
    }
  };

  const handleHumanize = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);
    setActiveMode("humanize");
    try {
      if (apiChoice === "personal" && !customKey.trim()) {
        throw new Error("Personal Groq API mode selected, but no valid key is provided in the input field.");
      }
      const resp = await fetch(GROQ_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${getActiveKey()}` },
        body: JSON.stringify({ model, max_tokens: 4096, messages: [{ role: "user", content: HUMANIZER_PROMPT(text) }], temperature: 0.6 }),
      });
      if (!resp.ok) {
        const err = await resp.json().catch(() => ({}));
        throw new Error(err?.error?.message || `Groq API returned HTTP error status code ${resp.status}`);
      }
      const data = await resp.json();
      setResult(parseResult(data.choices?.[0]?.message?.content || ""));
    } catch (e: any) {
      setError(e.message || "An unexpected error occurred processing your request.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!result) return;
    const plainText = result.html
      .replace(/<del>.*?<\/del>/g, "")
      .replace(/<ins>(.*?)<\/ins>/g, "$1")
      .replace(/<[^>]+>/g, "");
    const inlineStyledHtml = `
      <div style="font-family: Arial, sans-serif; font-size: 16px; line-height: 2.5rem; color: #262626; white-space: pre-wrap;">
        ${result.html
          .replace(/<del>/g, '<del style="display: inline; color: #a3a3a3; text-decoration: line-through; text-decoration-color: #a3a3a3; text-decoration-thickness: 2px; margin-left: 4px; margin-right: 4px;">')
          .replace(/<ins>/g, '<ins style="display: inline-block; color: #ef4444; font-family: monospace; font-size: 14px; font-weight: bold; text-decoration: none; background-color: #fef2f2; border: 1px solid #fecaca; padding: 0px 6px; margin-left: 4px; margin-right: 4px; border-radius: 4px; vertical-align: baseline;">')}
      </div>`;
    navigator.clipboard.write([new ClipboardItem({
      "text/plain": new Blob([plainText], { type: "text/plain" }),
      "text/html": new Blob([inlineStyledHtml], { type: "text/html" })
    })]).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  };

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24 space-y-12">
      <div className="max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">AI Proofreader</h1>
        <p className="text-lg text-silo-400 leading-relaxed">
          Clean syntax, perfect grammar variations, and style shifts in seconds.
          No sketchy third-party behavioral aggregation algorithms. Runs purely inside context.
        </p>
      </div>

      <div className="glass rounded-xl p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-silo-500 uppercase tracking-wider block mb-1">Inference Engine Model</span>
          <p className="text-sm text-silo-400">Choose processing authorization strategy to route query blocks.</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex bg-white/5 border border-white/10 p-1 rounded-xl">
            <button onClick={() => setApiChoice("llama")} className={`px-3 py-1.5 rounded-lg text-xs font-medium font-mono transition-all ${apiChoice === "llama" ? "bg-accent text-white shadow-md" : "text-silo-400 hover:text-white"}`}>
              Use Global Llama 3.3
            </button>
            <button onClick={() => setApiChoice("personal")} className={`px-3 py-1.5 rounded-lg text-xs font-medium font-mono transition-all ${apiChoice === "personal" ? "bg-accent text-white shadow-md" : "text-silo-400 hover:text-white"}`}>
              Use Personal Groq API
            </button>
          </div>
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 max-w-xs w-full sm:w-auto">
            <Key className={`w-3.5 h-3.5 ${customKey.trim() ? "text-green-400" : "text-silo-500"}`} />
            <input
              type={showKey ? "text" : "password"}
              placeholder="Paste your private key..."
              value={customKey}
              onChange={e => handleKeySave(e.target.value)}
              className="bg-transparent border-none outline-none text-xs text-white placeholder-silo-500 w-36 font-mono"
            />
            <button type="button" onClick={() => setShowKey(!showKey)} className="text-silo-500 hover:text-white transition-colors">
              {showKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            </button>
            <button type="button" onClick={() => setShowGuide(!showGuide)} className={`p-0.5 rounded transition-colors ${showGuide ? "text-accent bg-accent/10" : "text-silo-400 hover:text-white"}`}>
              <HelpCircle className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {mounted && showGuide && (
        <div className="glass rounded-xl p-5 border border-accent/20 bg-accent/5 space-y-3 text-sm animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-2 font-semibold text-white">
              <Key className="w-4 h-4 text-accent" />
              <span>How to obtain your own Groq Access Key</span>
            </div>
            <button onClick={() => setShowGuide(false)} className="text-silo-500 hover:text-white text-xs">Hide instructions</button>
          </div>
          <ol className="list-decimal list-inside space-y-2 text-silo-400 pl-1 font-sans">
            <li>Navigate to <a href="https://console.groq.com" target="_blank" rel="noreferrer" className="text-accent underline hover:text-accent/80">console.groq.com</a> and sign in.</li>
            <li>Click the <strong className="text-white font-medium">"API Keys"</strong> tab in the left sidebar.</li>
            <li>Click <strong className="text-white font-medium">"Create API Key"</strong>.</li>
            <li>Give it a label (e.g. <code className="text-xs bg-white/10 px-1 rounded text-accent font-mono">Silo-Proofreader</code>) and confirm.</li>
            <li>Copy the token (<code className="text-xs text-white font-mono bg-black/40 px-1 py-0.5 rounded">gsk_...</code>) and paste it above.</li>
          </ol>
          <p className="text-xs text-silo-500 italic pt-1 border-t border-white/5">
            This key is stored only in your browser's localStorage and never sent to our servers.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass rounded-xl p-6 flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <span className="text-xs font-bold text-silo-500 uppercase tracking-widest">Input Document</span>
            {text && <span className="text-xs font-mono text-silo-500">{wordCount} words loaded</span>}
          </div>

          {!file ? (
            <div
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${dragover ? "border-accent bg-accent/5" : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10"}`}
              onDragOver={e => { e.preventDefault(); setDragover(true); }}
              onDragLeave={() => setDragover(false)}
              onDrop={handleDrop}
              onClick={() => document.getElementById("fileInput")?.click()}
            >
              <FileUp className="w-8 h-8 text-silo-400 mx-auto mb-3" />
              <h3 className="text-md font-semibold text-white mb-1">Drop your target asset</h3>
              <p className="text-xs text-silo-400">PDF, DOCX, or plain text document formats</p>
              <input id="fileInput" type="file" accept=".pdf,.docx,.txt" className="hidden" onChange={e => handleFile(e.target.files?.[0])} />
            </div>
          ) : (
            <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-4">
              <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-white truncate">{file.name}</h4>
                <p className="text-xs text-silo-400 mt-0.5">{(file.size / 1024).toFixed(1)} KB · {extracting ? "Extracting..." : "Loaded completely"}</p>
              </div>
              <button className="w-7 h-7 rounded-md hover:bg-white/10 flex items-center justify-center text-silo-500 hover:text-white transition-colors" onClick={() => { setFile(null); setText(""); setResult(null); }}>
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="flex flex-col flex-1 min-h-[220px]">
            <textarea
              placeholder="Or paste your plain text here..."
              value={text}
              onChange={e => setText(e.target.value)}
              className="w-full flex-1 bg-white/5 border border-white/10 rounded-xl p-4 text-white font-sans text-base leading-relaxed min-h-[200px] outline-none focus:border-accent transition-colors resize-y"
            />
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl p-4 text-xs flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <button className="flex-1 py-3 px-4 bg-accent hover:bg-accent/90 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-xl flex items-center justify-center gap-2 transition-all" onClick={handleProofread} disabled={!text.trim() || loading || extracting}>
              {loading && activeMode === "proofread" ? <><RefreshCw className="w-4 h-4 animate-spin" /><span>Running analytical loops...</span></> : <span>✦ Proofread</span>}
            </button>
            <button className="flex-1 py-3 px-4 bg-white/10 hover:bg-white/15 border border-white/10 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-xl flex items-center justify-center gap-2 transition-all" onClick={handleHumanize} disabled={!text.trim() || loading || extracting}>
              {loading && activeMode === "humanize" ? <><RefreshCw className="w-4 h-4 animate-spin" /><span>Removing AI variants...</span></> : <><Sparkles className="w-4 h-4 text-accent" /><span>Humanize Words</span></>}
            </button>
          </div>
        </div>

        <div className="glass rounded-xl p-6 flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <span className="text-xs font-bold text-silo-500 uppercase tracking-widest">
              {activeMode === "humanize" ? "Naturalized Text Output" : "Marked Corrections"}
            </span>
            {mounted && result && activeMode === "proofread" && (
              <span className="px-2 py-0.5 rounded bg-red-500/10 text-red-400 font-mono text-[10px] border border-red-500/20">{result.insCount} corrections found</span>
            )}
            {mounted && result && activeMode === "humanize" && (
              <span className="px-2 py-0.5 rounded bg-green-500/10 text-green-400 font-mono text-[10px] border border-green-500/20">Optimized to human cadence</span>
            )}
          </div>

          <div className={`flex-1 rounded-xl border p-6 text-base overflow-y-auto min-h-[300px] max-h-[500px] transition-colors ${!result ? "bg-white/5 border-white/10 flex flex-col items-center justify-center text-center text-silo-500" : "bg-white border-neutral-200 text-neutral-800"}`}>
            {mounted && !result && !loading && (
              <div className="space-y-2">
                <CheckCircle2 className="w-8 h-8 text-silo-600 mx-auto opacity-40" />
                <p className="text-sm">Corrections layout and output tokens will mount here</p>
              </div>
            )}
            {loading && (
              <div className="flex flex-col items-center justify-center space-y-3 py-12">
                <RefreshCw className="w-6 h-6 animate-spin text-accent" />
                <span className="text-xs text-silo-400 font-mono">Compiling alignment tracks...</span>
              </div>
            )}
            {mounted && result && (
              <div
                className="max-w-none font-sans text-base leading-[3.5rem] whitespace-pre-wrap tracking-normal p-2
                  [&_del]:inline [&_del]:text-neutral-400 [&_del]:line-through [&_del]:decoration-neutral-400 [&_del]:decoration-2 [&_del]:mx-1
                  [&_ins]:inline-block [&_ins]:relative [&_ins]:text-red-500 [&_ins]:font-mono [&_ins]:text-sm [&_ins]:font-bold [&_ins]:bg-red-50/80 [&_ins]:px-1.5 [&_ins]:py-0 [&_ins]:rounded [&_ins]:border [&_ins]:border-red-200 [&_ins]:align-baseline [&_ins]:mx-1"
                dangerouslySetInnerHTML={{ __html: result.html }}
              />
            )}
          </div>

          {mounted && result && (
            <button className="mt-2 self-end inline-flex items-center gap-2 text-xs font-medium text-silo-400 border border-white/10 hover:border-white/20 hover:text-white bg-white/5 px-4 py-2 rounded-lg transition-all" onClick={handleCopy}>
              {copied ? <><Check className="w-3.5 h-3.5 text-green-400" /><span className="text-green-400">Copied completely!</span></> : <><Copy className="w-3.5 h-3.5" /><span>{activeMode === "humanize" ? "Copy Text Output" : "Copy Layout Track"}</span></>}
            </button>
          )}
        </div>
      </div>

      <div className="glass rounded-2xl p-8 md:p-12 text-center">
        <h2 className="text-2xl font-bold mb-3">Need something else?</h2>
        <p className="text-silo-400 mb-6 max-w-lg mx-auto">If a tool is annoying you enough that you'd pay for a better version, tell me about it.</p>
        <a href="mailto:hello@techsilo.world?subject=Tool Request" className="inline-flex items-center gap-2 text-accent hover:text-accent-dark font-medium transition-colors text-sm">
          Request a tool <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}