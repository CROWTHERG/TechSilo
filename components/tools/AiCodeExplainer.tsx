'use client'

import { useState } from 'react'
import { Send, Loader2, AlertCircle, Copy, Check, Trash2, Lightbulb, Bug, Zap } from 'lucide-react'

const LANGUAGES = [
  'Auto-detect',
  'JavaScript',
  'TypeScript',
  'Python',
  'Java',
  'C++',
  'C#',
  'Go',
  'Rust',
  'Ruby',
  'PHP',
  'SQL',
  'Shell/Bash',
  'HTML/CSS',
  'Other',
]

const SAMPLES = [
  {
    name: 'Recursive Fibonacci',
    code: `function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(10));`,
    language: 'JavaScript',
  },
  {
    name: 'Promise Chain',
    code: `fetch('/api/user')
  .then(res => res.json())
  .then(data => data.posts)
  .then(posts => posts.filter(p => p.published))
  .catch(err => console.error(err));`,
    language: 'JavaScript',
  },
  {
    name: 'Python List Comprehension',
    code: `squares = [x**2 for x in range(10) if x % 2 == 0]
print(squares)`,
    language: 'Python',
  },
]

export function AiCodeExplainer() {
  const [code, setCode] = useState('')
  const [language, setLanguage] = useState('Auto-detect')
  const [explanation, setExplanation] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const handleExplain = async () => {
    if (!code.trim()) {
      setError('Paste some code first. I can\'t explain nothing.')
      return
    }

    setLoading(true)
    setError(null)
    setExplanation('')

    try {
      const res = await fetch('/api/explain-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code,
          language: language === 'Auto-detect' ? undefined : language,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Something went wrong. Try again?')
        return
      }

      setExplanation(data.explanation)
    } catch (err) {
      setError('Network hiccup. Check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(explanation)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleClear = () => {
    setCode('')
    setExplanation('')
    setError(null)
  }

  const loadSample = (sample: typeof SAMPLES[0]) => {
    setCode(sample.code)
    setLanguage(sample.language)
    setExplanation('')
    setError(null)
  }

  return (
    <div className="space-y-6">
      {/* Sample Buttons */}
      <div className="flex flex-wrap gap-2">
        <span className="text-sm text-gray-600 dark:text-silo-500 self-center mr-2">Try with:</span>
        {SAMPLES.map((sample) => (
          <button
            key={sample.name}
            onClick={() => loadSample(sample)}
            className="text-xs bg-gray-100 dark:bg-silo-800 hover:bg-gray-200 dark:hover:bg-silo-700 text-gray-700 dark:text-silo-300 px-3 py-1.5 rounded-full transition-colors"
          >
            {sample.name}
          </button>
        ))}
      </div>

      {/* Input Area */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-gray-700 dark:text-silo-300">Your code</label>
          <div className="flex items-center gap-3">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-gray-100 dark:bg-silo-800 border border-gray-300 dark:border-white/10 rounded-lg px-3 py-1.5 text-sm text-gray-900 dark:text-silo-300 focus:outline-none focus:border-accent"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>{lang}</option>
              ))}
            </select>
            <button
              onClick={handleClear}
              className="text-sm text-gray-600 dark:text-silo-500 hover:text-red-600 dark:hover:text-red-400 flex items-center gap-1 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Clear
            </button>
          </div>
        </div>

        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder={`Paste code here...

// Example:
function mystery(a, b) {
  return a.map(x => x * b).filter(x => x > 10);
}

// Or drop a whole function, class, or script.
// The more context, the better the explanation.`}
          className="w-full h-64 bg-gray-50 dark:bg-silo-800 border border-gray-300 dark:border-white/10 rounded-xl p-4 font-mono text-sm text-gray-900 dark:text-silo-200 placeholder:text-gray-400 dark:placeholder:text-silo-600 focus:outline-none focus:border-accent resize-none"
          spellCheck={false}
        />

        <button
          onClick={handleExplain}
          disabled={loading || !code.trim()}
          className="w-full bg-accent hover:bg-accent-dark disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Analyzing your code...
            </>
          ) : (
            <>
              <Zap className="w-5 h-5" />
              Explain This Code
            </>
          )}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/20 rounded-lg p-4">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}

      {/* Explanation Output */}
      {explanation && (
        <div className="glass rounded-2xl p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                <Lightbulb className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Explanation</h3>
                <p className="text-xs text-gray-500 dark:text-silo-500">Generated by Llama 3 — verify important details</p>
              </div>
            </div>
            <button
              onClick={handleCopy}
              className="text-sm text-accent hover:text-accent-dark flex items-center gap-2 transition-colors"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>

          <div className="whitespace-pre-wrap font-mono text-sm text-gray-900 dark:text-silo-200 leading-relaxed">
            {explanation.split('\n').map((line, i) => {
              if (line.startsWith('**') && line.endsWith('**')) {
                return <h4 key={i} className="text-white font-bold mt-4 mb-2">{line.replace(/\*\*/g, '')}</h4>
              }
              if (line.match(/^\d+\./)) {
                return <p key={i} className="ml-4 text-gray-700 dark:text-silo-300 mb-1">{line}</p>
              }
              if (line.startsWith('- ')) {
                return <p key={i} className="ml-4 text-gray-700 dark:text-silo-300 mb-1">{line}</p>
              }
              if (line.trim() === '') {
                return <div key={i} className="h-2" />
              }
              return <p key={i} className="text-gray-700 dark:text-silo-300 mb-1">{line}</p>
            })}
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-white/5 flex items-center gap-2 text-xs text-gray-500 dark:text-silo-500">
            <Bug className="w-4 h-4" />
            <span>Always verify critical explanations. AI makes mistakes.</span>
          </div>
        </div>
      )}
    </div>
  )
}