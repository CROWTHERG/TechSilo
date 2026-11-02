'use client'

import { useState, useCallback } from 'react'
import { Upload, Download, Copy, Check, ImageIcon, AlertCircle, X, FileArchive } from 'lucide-react'

interface GeneratedFile {
  name: string
  size: string
  blob: Blob
  url: string
}

const SIZES = [
  { size: 16, label: 'favicon.ico (multi)', type: 'ico' },
  { size: 32, label: 'favicon-32x32.png', type: 'png' },
  { size: 180, label: 'apple-touch-icon.png', type: 'png' },
  { size: 192, label: 'icon-192x192.png', type: 'png' },
  { size: 512, label: 'icon-512x512.png', type: 'png' },
]

export function FaviconConverter() {
  const [image, setImage] = useState<string | null>(null)
  const [fileName, setFileName] = useState('')
  const [generated, setGenerated] = useState<GeneratedFile[]>([])
  const [htmlSnippet, setHtmlSnippet] = useState('')
  const [manifestSnippet, setManifestSnippet] = useState('')
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) processFile(file)
  }, [])

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) processFile(file)
  }, [])

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('That doesn\'t look like an image. PNG or JPG only.')
      return
    }

    setError(null)
    setIsProcessing(true)
    setFileName(file.name.replace(/\.[^/.]+$/, ''))

    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result as string
      setImage(result)
      generateFavicons(result)
    }
    reader.readAsDataURL(file)
  }

  const generateFavicons = async (dataUrl: string) => {
    const img = new Image()
    img.onload = async () => {
      const files: GeneratedFile[] = []
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')!

      // Generate PNGs for each size
      for (const { size, label } of SIZES.filter(s => s.type === 'png')) {
        canvas.width = size
        canvas.height = size
        ctx.clearRect(0, 0, size, size)
        
        // Center and cover-fit the image
        const scale = Math.max(size / img.width, size / img.height)
        const x = (size - img.width * scale) / 2
        const y = (size - img.height * scale) / 2
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale)

        const blob = await new Promise<Blob>((resolve) => 
          canvas.toBlob((b) => resolve(b!), 'image/png')
        )
        
        files.push({
          name: label,
          size: `${(blob.size / 1024).toFixed(1)} KB`,
          blob,
          url: URL.createObjectURL(blob),
        })
      }

      // Generate ICO (16, 32, 48 combined)
      const icoBlob = await createIcoFile(img)
      files.unshift({
        name: 'favicon.ico',
        size: `${(icoBlob.size / 1024).toFixed(1)} KB`,
        blob: icoBlob,
        url: URL.createObjectURL(icoBlob),
      })

      setGenerated(files)

      // Generate HTML snippet
      const html = `<link rel="icon" type="image/x-icon" href="/favicon.ico">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">`

      const manifest = JSON.stringify({
        name: fileName || 'My App',
        short_name: fileName || 'App',
        icons: [
          { src: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512x512.png', sizes: '512x512', type: 'image/png' }
        ],
        theme_color: '#121212',
        background_color: '#121212',
        display: 'standalone'
      }, null, 2)

      setHtmlSnippet(html)
      setManifestSnippet(manifest)
      setIsProcessing(false)
    }
    img.src = dataUrl
  }

  // Simple ICO creation (PNG wrapped in ICO header for each size)
  const createIcoFile = async (img: HTMLImageElement): Promise<Blob> => {
    const icoSizes = [16, 32, 48]
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')!
    
    const pngBlobs: Blob[] = []
    for (const size of icoSizes) {
      canvas.width = size
      canvas.height = size
      ctx.clearRect(0, 0, size, size)
      const scale = Math.max(size / img.width, size / img.height)
      const x = (size - img.width * scale) / 2
      const y = (size - img.height * scale) / 2
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale)
      
      const blob = await new Promise<Blob>((resolve) => 
        canvas.toBlob((b) => resolve(b!), 'image/png')
      )
      pngBlobs.push(blob)
    }

    // Build ICO file structure
    const iconDirEntries: number[] = []
    const iconData: Uint8Array[] = []
    let offset = 6 + icoSizes.length * 16 // header + dir entries

    for (let i = 0; i < icoSizes.length; i++) {
      const size = icoSizes[i]
      const pngArray = new Uint8Array(await pngBlobs[i].arrayBuffer())
      
      iconDirEntries.push(
        size, size, 0, 0, 1, 0, // width, height, colors, reserved, planes, bitcount
        ...Array.from(new Uint8Array(new Uint32Array([pngArray.length]).buffer)), // size
        ...Array.from(new Uint8Array(new Uint32Array([offset]).buffer)) // offset
      )
      
      iconData.push(pngArray)
      offset += pngArray.length
    }

    const header = new Uint8Array([0, 0, 1, 0, icoSizes.length, 0])
    const dirEntries = new Uint8Array(iconDirEntries)
    
    const totalLength = header.length + dirEntries.length + iconData.reduce((a, b) => a + b.length, 0)
    const result = new Uint8Array(totalLength)
    
    let pos = 0
    result.set(header, pos); pos += header.length
    result.set(dirEntries, pos); pos += dirEntries.length
    for (const data of iconData) {
      result.set(data, pos); pos += data.length
    }

    return new Blob([result], { type: 'image/x-icon' })
  }

  const downloadAll = async () => {
    const JSZip = await import('jszip').then(m => m.default)
    const zip = new JSZip()
    
    for (const file of generated) {
      zip.file(file.name, file.blob)
    }
    
    zip.file('head-snippet.html', htmlSnippet)
    zip.file('site.webmanifest', manifestSnippet)
    
    const content = await zip.generateAsync({ type: 'blob' })
    const url = URL.createObjectURL(content)
    const a = document.createElement('a')
    a.href = url
    a.download = `${fileName || 'favicon'}-package.zip`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const copyHtml = async () => {
    await navigator.clipboard.writeText(htmlSnippet)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const clearAll = () => {
    setImage(null)
    setFileName('')
    setGenerated([])
    setHtmlSnippet('')
    setManifestSnippet('')
    setError(null)
  }

  return (
    <div className="space-y-6">
      {/* Drop Zone */}
      {!image ? (
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          className="border-2 border-dashed border-gray-300 dark:border-white/20 rounded-2xl p-12 text-center hover:border-gray-400 dark:hover:border-accent/50 transition-colors cursor-pointer"
          onClick={() => document.getElementById('file-input')?.click()}
        >
          <input
            id="file-input"
            type="file"
            accept="image/png,image/jpeg,image/jpg"
            onChange={handleFileInput}
            className="hidden"
          />
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/10 mb-6">
            <Upload className="w-8 h-8 text-accent" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Drop a PNG or JPG here</h3>
          <p className="text-gray-600 dark:text-silo-400 text-sm mb-2">Or click to browse. Square images work best.</p>
          <p className="text-xs text-gray-500 dark:text-silo-500">Recommended: 512x512px or larger. Max 5MB.</p>
        </div>
      ) : (
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <img src={image} alt="Preview" className="w-16 h-16 rounded-lg object-cover bg-gray-200 dark:bg-silo-800" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">{fileName}.png</p>
                <p className="text-sm text-gray-600 dark:text-silo-400">{generated.length} files generated</p>
              </div>
            </div>
            <button
              onClick={clearAll}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500 dark:text-silo-400" />
            </button>
          </div>

          {isProcessing ? (
            <div className="text-center py-12">
              <div className="inline-block w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-gray-600 dark:text-silo-400">Generating all sizes...</p>
            </div>
          ) : (
            <>
              {/* Generated Files */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
                {generated.map((file) => (
                  <div key={file.name} className="bg-gray-100 dark:bg-silo-800/50 rounded-lg p-3 flex items-center gap-3">
                    <ImageIcon className="w-5 h-5 text-accent shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium truncate">{file.name}</p>
                      <p className="text-xs text-gray-500 dark:text-silo-500">{file.size}</p>
                    </div>
                    <a
                      href={file.url}
                      download={file.name}
                      className="p-2 hover:bg-white/10 rounded-lg transition-colors shrink-0"
                    >
                      <Download className="w-4 h-4 text-gray-600 dark:text-silo-400" />
                    </a>
                  </div>
                ))}
              </div>

              {/* HTML Snippet */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-sm">Paste this into your &lt;head&gt;</h4>
                  <button
                    onClick={copyHtml}
                    className="text-sm text-accent hover:text-accent-dark flex items-center gap-2 transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copied!' : 'Copy HTML'}
                  </button>
                </div>
                <pre className="bg-silo-900 rounded-lg p-4 overflow-x-auto text-sm font-mono text-emerald-400">
                  {htmlSnippet}
                </pre>
              </div>

              {/* Download All */}
              <button
                onClick={downloadAll}
                className="mt-6 w-full bg-accent hover:bg-accent-dark text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <FileArchive className="w-5 h-5" />
                Download All as ZIP
              </button>
            </>
          )}
        </div>
      )}

      {error && (
        <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/20 rounded-lg p-4">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}
    </div>
  )
}