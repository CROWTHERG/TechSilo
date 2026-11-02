import Link from 'next/link'
import { Zap, Github, Twitter } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 dark:border-white/5 dark:bg-silo-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Zap className="w-5 h-5 text-accent" />
              <span className="text-lg font-bold text-gray-900 dark:text-white">TechSilo</span>
            </Link>
            <p className="text-gray-500 dark:text-silo-400 text-sm leading-relaxed max-w-sm">
              Built because I was tired of clicking through 47 tabs to find a decent JSON formatter. 
              No trackers. No nonsense. Just tools that work.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4 text-gray-900 dark:text-white">Stuff We Built</h4>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-silo-400">
              <li><Link href="/tools/json-formatter" className="hover:text-gray-900 dark:hover:text-white transition-colors">JSON Formatter</Link></li>
              <li><Link href="/tools/favicon-converter" className="hover:text-gray-900 dark:hover:text-white transition-colors">Favicon Maker</Link></li>
              <li><Link href="/tools/ai-code-explainer" className="hover:text-gray-900 dark:hover:text-white transition-colors">Code Explainer</Link></li>
              <li><Link href="/tools" className="hover:text-gray-900 dark:hover:text-white transition-colors">All Tools</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4 text-gray-900 dark:text-white">Find Us</h4>
            <div className="flex gap-4">
              <a href="https://twitter.com/crowther_pluto" target="_blank" rel="noopener noreferrer" className="text-gray-500 dark:text-silo-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://github.com/crowtherg" target="_blank" rel="noopener noreferrer" className="text-gray-500 dark:text-silo-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400 dark:text-silo-500">
            TechSilo. Built with too much coffee and just enough sleep.
          </p>
          <p className="text-xs text-gray-400 dark:text-silo-500">
            No cookies. No tracking. We don't even know you're here.
          </p>
        </div>
      </div>
    </footer>
  )
}