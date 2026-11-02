'use client'

import { useState, useCallback, useEffect } from 'react'
import { Copy, Download, Check, AlertCircle, Trash2, Minimize2, Maximize2 } from 'lucide-react'

export function JsonFormatter() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [isMinified, setIsMinified] = useState(false)
  const [stats, setStats] = useState({ lines: 0, size: 0 })

  const formatJson = useCallback((text: string, minify = false) => {
    if (!text.trim()) {
      setOutput('')
      setError(null)
      setStats({ lines: 0, size: 0 })
      return
    }

    try {
      const parsed = JSON.parse(text)
      const formatted = minify 
        ? JSON.stringify(parsed) 
        : JSON.stringify(parsed, null, 2)
      
      setOutput(formatted)
      setError(null)
      setStats({
        lines: formatted.split('\n').length,
        size: new Blob([formatted]).size,
      })
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Invalid JSON'
      
      // Extract position info for better errors
      const match = message.match(/position (\d+)/)
      const pos = match ? parseInt(match[1]) : null
      
      let friendlyError = message
      if (pos !== null) {
        const lines = text.substring(0, pos).split('\n')
        const line = lines.length
        const col = lines[lines.length - 1].length + 1
        friendlyError = `${message} (around line ${line}, column ${col})`
      }
      
      setError(friendlyError)
      setOutput('')
      setStats({ lines: 0, size: 0 })
    }
  }, [])

  // Auto-format on input change (with debounce)
  useEffect(() => {
    const timer = setTimeout(() => {
      formatJson(input, isMinified)
    }, 300)
    return () => clearTimeout(timer)
  }, [input, isMinified, formatJson])

  const handleCopy = async () => {
    if (!output) return
    await navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    if (!output) return
    const blob = new Blob([output], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'formatted.json'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleClear = () => {
    setInput('')
    setOutput('')
    setError(null)
    setStats({ lines: 0, size: 0 })
  }

  const handleSample = () => {
    const sample = {
      "name": "TechSilo",
      "version": "1.0.0",
      "features": ["JSON Formatter", "Favicon Converter", "AI Code Help"],
      "pricing": { "free": true, "ads": false, "tracking": false },
      "meta": { "built_by": "someone who was annoyed", "coffee_cups": 47 }
    }
    setInput(JSON.stringify(sample))
  }

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 bg-gray-100 dark:bg-silo-800 rounded-lg p-1">
          <button
            onClick={() => setIsMinified(false)}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              !isMinified ? 'bg-accent text-white' : 'text-gray-600 dark:text-silo-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            <Maximize2 className="w-4 h-4 inline mr-1" />
            Pretty
          </button>
          <button
            onClick={() => setIsMinified(true)}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              isMinified ? 'bg-accent text-white' : 'text-gray-600 dark:text-silo-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            <Minimize2 className="w-4 h-4 inline mr-1" />
            Minify
          </button>
        </div>

        <div className="flex-1" />

        <button
          onClick={handleSample}
          className="text-sm text-gray-600 dark:text-silo-400 hover:text-gray-900 dark:hover:text-white transition-colors"
        >
          Load sample
        </button>
        <button
          onClick={handleClear}
          className="text-sm text-gray-600 dark:text-silo-400 hover:text-red-600 dark:hover:text-red-400 transition-colors flex items-center gap-1"
        >
          <Trash2 className="w-4 h-4" />
          Clear
        </button>
      </div>

      {/* Input/Output Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Input */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700 dark:text-silo-300">Input (paste ugly JSON here)</label>
            {input && (
              <span className="text-xs text-gray-500 dark:text-silo-500">
                {new Blob([input]).size.toLocaleString()} bytes
              </span>
            )}
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Paste your JSON here...
{
  "example": "Paste something like this",
  "numbers": [1, 2, 3],
  "nested": { "works": true }
}`}
            className="w-full h-96 bg-gray-50 dark:bg-silo-800 border border-gray-300 dark:border-white/10 rounded-xl p-4 font-mono text-sm text-gray-900 dark:text-silo-200 placeholder:text-gray-400 dark:placeholder:text-silo-600 focus:outline-none focus:border-accent resize-none"
            spellCheck={false}
          />
        </div>

        {/* Output */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700 dark:text-silo-300">
              {error ? 'Error' : 'Output'}
            </label>
            {output && (
              <span className="text-xs text-gray-500 dark:text-silo-500">
                {stats.lines} lines · {stats.size.toLocaleString()} bytes
              </span>
            )}
          </div>
          
          {error ? (
            <div className="w-full h-96 bg-red-500/5 border border-red-500/20 rounded-xl p-4 overflow-auto">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-red-400 font-mono text-sm mb-2">Invalid JSON</p>
                  <p className="text-gray-600 dark:text-silo-400 text-sm">{error}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="relative">
              <textarea
                value={output}
                readOnly
                placeholder="Formatted JSON appears here..."
                className="w-full h-96 bg-gray-50 dark:bg-silo-800/50 border border-gray-300 dark:border-white/10 rounded-xl p-4 font-mono text-sm text-emerald-600 dark:text-emerald-400 placeholder:text-gray-400 dark:placeholder:text-silo-600 focus:outline-none resize-none"
              />
              {output && (
                <div className="absolute bottom-4 right-4 flex gap-2">
                  <button
                    onClick={handleCopy}
                    className="bg-gray-200 dark:bg-silo-700 hover:bg-gray-300 dark:hover:bg-silo-600 text-gray-900 dark:text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                  <button
                    onClick={handleDownload}
                    className="bg-accent hover:bg-accent-dark text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Stats Bar */}
      <div className="flex items-center gap-6 text-xs text-gray-500 dark:text-silo-500 py-2">
        <span>Status: {error ? 'Invalid JSON' : output ? 'Valid JSON' : 'Waiting for input'}</span>
        {output && (
          <>
            <span>Lines: {stats.lines}</span>
            <span>Size: {stats.size.toLocaleString()} bytes</span>
            <span>Indent: {isMinified ? '0 spaces' : '2 spaces'}</span>
          </>
        )}
      </div>
    </div>
  )
}