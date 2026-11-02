'use client'

import { useState } from 'react'
import { Mail, ArrowRight, Check, Loader2, AlertCircle } from 'lucide-react'

export function NewsletterSignup({ variant = 'default' }: { variant?: 'default' | 'compact' }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes('@')) {
      setStatus('error')
      setMessage('Enter a valid email address')
      return
    }
    
    setStatus('loading')
    setMessage('')

    try {
      // Use PHP API in production, Next API in dev
      const apiUrl = process.env.NODE_ENV === 'production' 
        ? '/api/subscribe.php' 
        : '/api/subscribe'

      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const data = await res.json()

      if (res.ok || res.status === 200) {
        setStatus('success')
        setMessage(data.message || 'You\'re in! Check your inbox.')
        setEmail('')
      } else {
        setStatus('error')
        setMessage(data.error || 'Something went wrong. Try again?')
      }
    } catch (err) {
      setStatus('error')
      setMessage('Network error. Check your connection.')
    }
  }

  if (variant === 'compact') {
    return (
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="flex-1 bg-gray-50 dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-lg px-4 py-2 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-silo-500 focus:outline-none focus:border-accent"
          required
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="bg-accent hover:bg-accent-dark disabled:opacity-50 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          {status === 'loading' ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
        </button>
      </form>
    )
  }

  return (
    <div className="glass rounded-2xl p-8 md:p-12">
      <div className="max-w-xl mx-auto text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 mb-6">
          <Mail className="w-6 h-6 text-accent" />
        </div>
        
        <h3 className="text-2xl font-bold mb-3">
          Get the weekly breakdown
        </h3>
        <p className="text-gray-600 dark:text-silo-400 mb-8">
          One email every Sunday. The best tools I found that week, 
          one honest take on something overrated, and maybe a rant about 
          JavaScript frameworks. No spam. Unsubscribe anytime.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="flex-1 bg-gray-50 dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-xl px-5 py-3 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-silo-500 focus:outline-none focus:border-accent transition-colors"
            required
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="bg-accent hover:bg-accent-dark disabled:opacity-50 text-white px-6 py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
          >
            {status === 'loading' ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : status === 'success' ? (
              <>
                <Check className="w-4 h-4" /> You're in
              </>
            ) : (
              <>
                Subscribe <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {status === 'success' && (
          <p className="text-emerald-400 text-sm mt-4 flex items-center justify-center gap-2">
            <Check className="w-4 h-4" />
            {message}
          </p>
        )}
        {status === 'error' && (
          <p className="text-red-400 text-sm mt-4 flex items-center justify-center gap-2">
            <AlertCircle className="w-4 h-4" />
            {message}
          </p>
        )}

        <p className="text-xs text-gray-500 dark:text-silo-500 mt-4">
          No tracking, no selling your data. Just weekly emails.
        </p>
      </div>
    </div>
  )
}