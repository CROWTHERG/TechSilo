"use client";

import React, { useState, useEffect } from 'react';
import { Search, Info, CheckCircle, AlertCircle } from 'lucide-react';

export default function RegexTesterClient() {
  const [regex, setRegex] = useState('([a-z]+)');
  const [flags, setFlags] = useState('g');
  const [testString, setTestString] = useState('welcome to techsilo');
  const [matches, setMatches] = useState<RegExpExecArray[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      if (!regex) {
        setMatches([]);
        setError(null);
        return;
      }
      const re = new RegExp(regex, flags);
      setError(null);

      const foundMatches: RegExpExecArray[] = [];
      if (flags.includes('g')) {
        let match;
        while ((match = re.exec(testString)) !== null) {
          foundMatches.push(match);
          if (match.index === re.lastIndex) re.lastIndex++;
        }
      } else {
        const match = re.exec(testString);
        if (match) foundMatches.push(match);
      }
      setMatches(foundMatches);
    } catch (err: any) {
      setError(err.message);
      setMatches([]);
    }
  }, [regex, flags, testString]);

  const highlightMatches = () => {
    if (!testString) return "Type something below to test...";
    if (matches.length === 0) return testString;

    let lastIndex = 0;
    const parts: React.ReactNode[] = [];

    matches.forEach((match, i) => {
      parts.push(testString.slice(lastIndex, match.index));
      parts.push(
        <span key={i} className="bg-orange-500/30 border-b-2 border-orange-500 text-orange-200 px-0.5 rounded-sm">
          {match[0]}
        </span>
      );
      lastIndex = match.index + match[0].length;
    });

    parts.push(testString.slice(lastIndex));
    return parts;
  };

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <Search className="text-orange-500" /> Regex Tester
        </h1>
        <p className="text-gray-400">Test patterns in real-time with visual highlights and group breakdown.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[#1a1a1a] border border-gray-800 rounded-xl p-6 space-y-4 shadow-xl">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Regular Expression</label>
              <div className="flex items-center gap-2 bg-[#0f0f0f] border border-gray-700 rounded-lg px-3 py-2 focus-within:border-orange-500 transition-all">
                <span className="text-gray-500 font-mono">/</span>
                <input
                  value={regex}
                  onChange={(e) => setRegex(e.target.value)}
                  className="bg-transparent border-none outline-none text-orange-400 font-mono w-full"
                  placeholder="enter pattern..."
                />
                <span className="text-gray-500 font-mono">/</span>
                <input
                  value={flags}
                  onChange={(e) => setFlags(e.target.value)}
                  className="bg-transparent border-none outline-none text-purple-400 font-mono w-16"
                  placeholder="flags"
                />
              </div>
              {error && (
                <div className="flex items-center gap-2 text-red-400 text-xs mt-2">
                  <AlertCircle size={14} /> {error}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Test String</label>
              <textarea
                value={testString}
                onChange={(e) => setTestString(e.target.value)}
                className="w-full h-40 bg-[#0f0f0f] border border-gray-700 rounded-lg p-4 text-gray-300 font-mono focus:border-orange-500 outline-none transition-all resize-none"
                placeholder="Insert text to test your regex against..."
              />
            </div>
          </div>

          <div className="bg-[#1a1a1a] border border-gray-800 rounded-xl p-6 shadow-xl">
            <h3 className="text-sm font-semibold text-gray-400 mb-4 uppercase tracking-wider">Highlight Result</h3>
            <div className="p-4 bg-[#0f0f0f] rounded-lg border border-gray-800 font-mono whitespace-pre-wrap break-all min-h-[100px] leading-relaxed">
              {highlightMatches()}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[#1a1a1a] border border-gray-800 rounded-xl p-6 shadow-xl">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
              <CheckCircle size={18} className="text-green-500" /> Match Info
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Total Matches:</span>
                <span className="text-orange-500 font-bold">{matches.length}</span>
              </div>
              <hr className="border-gray-800" />
              <div className="max-h-60 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                {matches.length > 0 ? (
                  matches.map((m, i) => (
                    <div key={i} className="text-xs bg-[#0f0f0f] p-2 rounded border border-gray-800">
                      <div className="text-gray-500 mb-1">Match {i + 1}</div>
                      <div className="text-orange-400 font-mono truncate">"{m[0]}"</div>
                      {m.length > 1 && (
                        <div className="mt-1 pl-2 border-l border-gray-700">
                          {m.slice(1).map((group, gi) => (
                            <div key={gi} className="text-gray-500 italic">Group {gi + 1}: {group}</div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="text-xs text-gray-600 italic">No matches found.</div>
                )}
              </div>
            </div>
          </div>

          <div className="bg-orange-500/10 border border-orange-500/20 rounded-xl p-6 shadow-xl">
            <h3 className="text-sm font-semibold text-orange-400 flex items-center gap-2 mb-2">
              <Info size={18} /> Quick Tip
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Use <code className="text-orange-300">\d</code> for digits, <code className="text-orange-300">\w</code> for words, and <code className="text-orange-300">?</code> for optional elements. Hover over your regex in VS Code for a full breakdown!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}