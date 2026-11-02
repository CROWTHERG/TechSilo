'use client'

import { useState, type ReactElement } from 'react'
import { Copy, Check, Code2 } from 'lucide-react'

function CodeBlock({ children, className }: { children: string; className?: string }) {
  const [copied, setCopied] = useState(false)
  const language = className?.replace('language-', '') || 'code'

  const handleCopy = async () => {
    await navigator.clipboard.writeText(children)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="my-6 rounded-xl overflow-hidden bg-silo-900 border border-white/10">
      <div className="flex items-center justify-between px-4 py-2.5 bg-silo-800 border-b border-white/5">
        <div className="flex items-center gap-2 text-xs text-silo-500">
          <Code2 className="w-3.5 h-3.5" />
          <span className="font-mono">{language}</span>
        </div>
        <button
          onClick={handleCopy}
          className="text-xs text-silo-500 hover:text-white flex items-center gap-1.5 transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto">
        <code className="text-sm font-mono text-emerald-400 leading-relaxed">{children}</code>
      </pre>
    </div>
  )
}

const components = {
  pre: ({ children }: any) => children,
  code: ({ children, className }: any) => {
    if (typeof children === 'string' && (className || children.includes('\n'))) {
      return <CodeBlock children={children} className={className} />
    }
    return <code className="bg-silo-800 px-1.5 py-0.5 rounded text-sm font-mono text-accent">{children}</code>
  },
  h2: ({ children }: any) => <h2 className="text-2xl font-bold mt-12 mb-4 text-white">{children}</h2>,
  h3: ({ children }: any) => <h3 className="text-xl font-semibold mt-8 mb-3 text-white">{children}</h3>,
  h4: ({ children }: any) => <h4 className="text-lg font-semibold mt-6 mb-2 text-silo-200">{children}</h4>,
  p: ({ children }: any) => <p className="text-silo-300 leading-relaxed mb-4">{children}</p>,
  ul: ({ children }: any) => <ul className="list-disc list-inside space-y-2 text-silo-300 mb-6 ml-2">{children}</ul>,
  ol: ({ children }: any) => <ol className="list-decimal list-inside space-y-2 text-silo-300 mb-6 ml-2">{children}</ol>,
  li: ({ children }: any) => <li className="leading-relaxed">{children}</li>,
  a: ({ href, children }: any) => (
    <a href={href} className="text-accent hover:text-accent-dark underline transition-colors" target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ),
  blockquote: ({ children }: any) => (
    <blockquote className="border-l-4 border-accent pl-5 my-6 text-silo-400 italic bg-accent/5 py-3 pr-4 rounded-r-lg">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="border-white/10 my-8" />,
  strong: ({ children }: any) => <strong className="text-white font-semibold">{children}</strong>,
  em: ({ children }: any) => <em className="italic text-silo-200">{children}</em>,
}

export function BlogContent({ content }: { content: string }) {
  // Simple markdown parser for basic formatting
  // For full MDX support, you'd use next-mdx-remote
  
  const parseMarkdown = (text: string) => {
    const lines = text.split('\n')
    const elements: ReactElement[] = []
    let inCodeBlock = false
    let codeContent = ''
    let codeLang = ''
    
    lines.forEach((line, i) => {
      // Code blocks
      if (line.startsWith('```')) {
        if (inCodeBlock) {
          elements.push(
            <CodeBlock key={i} className={codeLang}>{codeContent.slice(0, -1)}</CodeBlock>
          )
          inCodeBlock = false
          codeContent = ''
          codeLang = ''
        } else {
          inCodeBlock = true
          codeLang = line.replace('```', '').trim()
        }
        return
      }
      
      if (inCodeBlock) {
        codeContent += line + '\n'
        return
      }
      
      // Headers
      if (line.startsWith('### ')) {
        elements.push(<h3 key={i} className="text-xl font-semibold mt-8 mb-3 text-white">{line.replace('### ', '')}</h3>)
        return
      }
      if (line.startsWith('## ')) {
        elements.push(<h2 key={i} className="text-2xl font-bold mt-12 mb-4 text-white">{line.replace('## ', '')}</h2>)
        return
      }
      if (line.startsWith('# ')) {
        elements.push(<h1 key={i} className="text-3xl font-bold mt-8 mb-4 text-white">{line.replace('# ', '')}</h1>)
        return
      }
      
      // Blockquote
      if (line.startsWith('> ')) {
        elements.push(
          <blockquote key={i} className="border-l-4 border-accent pl-5 my-6 text-silo-400 italic bg-accent/5 py-3 pr-4 rounded-r-lg">
            {line.replace('> ', '')}
          </blockquote>
        )
        return
      }
      
      // Horizontal rule
      if (line.trim() === '---') {
        elements.push(<hr key={i} className="border-white/10 my-8" />)
        return
      }
      
      // Empty line
      if (line.trim() === '') {
        elements.push(<div key={i} className="h-2" />)
        return
      }
      
      // Regular paragraph with inline formatting
      const formatted = line
        .replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/`(.*?)`/g, '<code>$1</code>')
      
      elements.push(
        <p key={i} className="text-silo-300 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: formatted }} />
      )
    })
    
    return elements
  }

  return (
    <div className="prose prose-invert prose-lg max-w-none">
      {parseMarkdown(content)}
    </div>
  )
}