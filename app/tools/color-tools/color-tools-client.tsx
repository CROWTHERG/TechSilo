"use client";

import React, { useState, useEffect } from 'react';
import { Palette, RefreshCw, Copy, Check, Lock, Unlock, Hash } from 'lucide-react';

interface Color {
  hex: string;
  locked: boolean;
}

export default function ColorToolsClient() {
  const [colors, setColors] = useState<Color[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const generateRandomHex = () => {
    return "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0').toUpperCase();
  };

  const generatePalette = () => {
    if (colors.length === 0) {
      const initial = Array(5).fill(null).map(() => ({
        hex: generateRandomHex(),
        locked: false
      }));
      setColors(initial);
    } else {
      setColors(prev => prev.map(c => c.locked ? c : { ...c, hex: generateRandomHex() }));
    }
  };

  useEffect(() => {
    generatePalette();
  }, []);

  const toggleLock = (index: number) => {
    setColors(prev => prev.map((c, i) => i === index ? { ...c, locked: !c.locked } : c));
  };

  const copyToClipboard = (hex: string, index: number) => {
    navigator.clipboard.writeText(hex);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  const getContrastColor = (hex: string) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    const yiq = (r * 299 + g * 587 + b * 114) / 1000;
    return yiq >= 128 ? 'text-black' : 'text-white';
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Palette className="text-orange-500" /> Color Palette Generator
          </h1>
          <p className="text-gray-400 mt-1">Lock colors you like and hit space or refresh to complete the look.</p>
        </div>
        <button
          onClick={generatePalette}
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-bold transition-all transform active:scale-95 shadow-lg shadow-orange-500/20"
        >
          <RefreshCw size={20} /> Generate New
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 h-[400px] md:h-[500px] rounded-2xl overflow-hidden border border-gray-800 shadow-2xl">
        {colors.map((color, index) => (
          <div
            key={index}
            style={{ backgroundColor: color.hex }}
            className={`relative group flex flex-col items-center justify-end pb-12 gap-4 transition-all duration-300 ${getContrastColor(color.hex)}`}
          >
            <div className="flex flex-col items-center gap-2">
              <button
                onClick={() => copyToClipboard(color.hex, index)}
                className="flex items-center gap-1 font-mono font-bold text-xl hover:scale-110 transition-transform"
              >
                {copiedIndex === index ? <Check size={20} /> : color.hex}
              </button>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => toggleLock(index)} className="p-2 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md transition-colors">
                  {color.locked ? <Lock size={18} /> : <Unlock size={18} />}
                </button>
                <button onClick={() => copyToClipboard(color.hex, index)} className="p-2 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md transition-colors">
                  <Copy size={18} />
                </button>
              </div>
            </div>
            {copiedIndex === index && (
              <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-black/80 text-white text-[10px] px-2 py-1 rounded uppercase tracking-widest font-bold animate-bounce">
                Copied!
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#1a1a1a] border border-gray-800 p-6 rounded-xl">
          <h3 className="text-orange-400 font-bold mb-2 flex items-center gap-2 text-sm uppercase tracking-wider">
            <Hash size={16} /> Pro Tip
          </h3>
          <p className="text-gray-400 text-sm">
            The generator automatically calculates brightness to ensure the text remains readable against your color choices.
          </p>
        </div>
        <div className="bg-[#1a1a1a] border border-gray-800 p-6 rounded-xl">
          <h3 className="text-orange-400 font-bold mb-2 flex items-center gap-2 text-sm uppercase tracking-wider">
            Keyboard Support
          </h3>
          <p className="text-gray-400 text-sm">
           Explore: Press the <strong>Spacebar</strong> to instantly cycle through new color combinations.
          </p>
        </div>
        <div className="bg-[#1a1a1a] border border-gray-800 p-6 rounded-xl">
          <h3 className="text-orange-400 font-bold mb-2 flex items-center gap-2 text-sm uppercase tracking-wider">
            Export Options
          </h3>
          <p className="text-gray-400 text-sm">
            Click any HEX code to copy it. You can lock up to 4 colors to find the perfect matching 5th shade.
          </p>
        </div>
      </div>
    </div>
  );
}