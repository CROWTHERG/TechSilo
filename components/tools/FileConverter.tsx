'use client'

import { useState, useCallback } from 'react'
import { Upload, Download, X, FileImage, FileText, FileSpreadsheet, AlertCircle, Check, Loader2, Trash2, FileArchive } from 'lucide-react'

type ConversionType = 'image' | 'document' | 'data'

interface ConversionJob {
  id: string
  file: File
  type: ConversionType
  fromFormat: string
  toFormat: string
  status: 'pending' | 'converting' | 'done' | 'error'
  result?: Blob
  resultUrl?: string
  error?: string
}

const IMAGE_FORMATS = ['png', 'jpg', 'jpeg', 'webp', 'gif', 'bmp']
const DOCUMENT_FORMATS = ['pdf', 'png', 'jpg']
const DATA_FORMATS = ['csv', 'json']

export function FileConverter() {
  const [jobs, setJobs] = useState<ConversionJob[]>([])
  const [activeTab, setActiveTab] = useState<ConversionType>('image')
  const [targetFormat, setTargetFormat] = useState('png')
  const [isDragging, setIsDragging] = useState(false)

  const getSupportedFormats = (type: ConversionType) => {
    switch (type) {
      case 'image': return IMAGE_FORMATS
      case 'document': return DOCUMENT_FORMATS
      case 'data': return DATA_FORMATS
    }
  }

  const detectType = (file: File): ConversionType => {
    if (file.type.startsWith('image/')) return 'image'
    if (file.type === 'application/pdf') return 'document'
    if (file.type === 'text/csv' || file.type === 'application/json') return 'data'
    if (file.name.endsWith('.csv') || file.name.endsWith('.json')) return 'data'
    return 'image'
  }

  const getFileExtension = (filename: string): string => {
    return filename.split('.').pop()?.toLowerCase() || ''
  }

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    const files = Array.from(e.dataTransfer.files)
    addFiles(files)
  }, [activeTab, targetFormat])

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    addFiles(files)
  }, [activeTab, targetFormat])

  const addFiles = (files: File[]) => {
    const newJobs: ConversionJob[] = files.map(file => {
      const type = detectType(file)
      const ext = getFileExtension(file.name)
      
      let defaultTarget = 'png'
      if (type === 'image') defaultTarget = ext === 'png' ? 'jpg' : 'png'
      if (type === 'document') defaultTarget = ext === 'pdf' ? 'png' : 'pdf'
      if (type === 'data') defaultTarget = ext === 'csv' ? 'json' : 'csv'

      return {
        id: Math.random().toString(36).substring(7),
        file,
        type,
        fromFormat: ext,
        toFormat: defaultTarget,
        status: 'pending',
      }
    })

    setJobs(prev => [...prev, ...newJobs])
    
    newJobs.forEach(job => convertFile(job))
  }

  const convertFile = async (job: ConversionJob) => {
    setJobs(prev => prev.map(j => j.id === job.id ? { ...j, status: 'converting' } : j))

    try {
      let result: Blob

      switch (job.type) {
        case 'image':
          result = await convertImage(job.file, job.toFormat)
          break
        case 'document':
          result = await convertDocument(job.file, job.toFormat)
          break
        case 'data':
          result = await convertData(job.file, job.toFormat)
          break
        default:
          throw new Error('Unsupported conversion type')
      }

      const resultUrl = URL.createObjectURL(result)
      
      setJobs(prev => prev.map(j => j.id === job.id ? {
        ...j,
        status: 'done',
        result,
        resultUrl,
      } : j))

    } catch (err) {
      setJobs(prev => prev.map(j => j.id === job.id ? {
        ...j,
        status: 'error',
        error: err instanceof Error ? err.message : 'Conversion failed',
      } : j))
    }
  }

  const convertImage = (file: File, format: string): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const img = new Image()
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')!

      img.onload = () => {
        canvas.width = img.width
        canvas.height = img.height
        ctx.drawImage(img, 0, 0)

        let mimeType = 'image/png'
        if (format === 'jpg' || format === 'jpeg') mimeType = 'image/jpeg'
        if (format === 'webp') mimeType = 'image/webp'
        if (format === 'gif') mimeType = 'image/gif'
        if (format === 'bmp') mimeType = 'image/bmp'

        canvas.toBlob((blob) => {
          if (blob) resolve(blob)
          else reject(new Error('Canvas conversion failed'))
        }, mimeType, 0.92)
      }

      img.onerror = () => reject(new Error('Failed to load image'))
      
      const reader = new FileReader()
      reader.onload = (e) => { img.src = e.target?.result as string }
      reader.readAsDataURL(file)
    })
  }

  const convertDocument = (file: File, format: string): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      if (format === 'pdf' && file.type.startsWith('image/')) {
        const img = new Image()
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')!

        img.onload = () => {
          canvas.width = img.width
          canvas.height = img.height
          ctx.drawImage(img, 0, 0)
          
          canvas.toBlob((blob) => {
            if (blob) resolve(blob)
            else reject(new Error('PDF conversion failed'))
          }, 'application/pdf')
        }

        const reader = new FileReader()
        reader.onload = (e) => { img.src = e.target?.result as string }
        reader.readAsDataURL(file)
      } else if (file.type === 'application/pdf' && (format === 'png' || format === 'jpg')) {
        reject(new Error('PDF to image requires pdf.js library. Explore.'))
      } else {
        reject(new Error('Unsupported document conversion'))
      }
    })
  }

  const convertData = (file: File, format: string): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      
      reader.onload = (e) => {
        try {
          const text = e.target?.result as string
          let result: string

          if (format === 'json') {
            const lines = text.split('\n').filter(l => l.trim())
            const headers = lines[0].split(',').map(h => h.trim())
            const rows = lines.slice(1).map(line => {
              const values = line.split(',').map(v => v.trim())
              const obj: Record<string, string> = {}
              headers.forEach((h, i) => { obj[h] = values[i] || '' })
              return obj
            })
            result = JSON.stringify(rows, null, 2)
          } else {
            const data = JSON.parse(text)
            if (!Array.isArray(data)) throw new Error('JSON must be an array of objects')
            
            const headers = Object.keys(data[0] || {})
            const rows = data.map((row: any) => 
              headers.map(h => `"${String(row[h] || '').replace(/"/g, '""')}"`).join(',')
            )
            result = [headers.join(','), ...rows].join('\n')
          }

          resolve(new Blob([result], { type: format === 'json' ? 'application/json' : 'text/csv' }))
        } catch (err) {
          reject(err)
        }
      }

      reader.readAsText(file)
    })
  }

  const downloadResult = (job: ConversionJob) => {
    if (!job.resultUrl || !job.result) return
    
    const a = document.createElement('a')
    a.href = job.resultUrl
    a.download = job.file.name.replace(/\.[^/.]+$/, '') + '.' + job.toFormat
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  const removeJob = (id: string) => {
    setJobs(prev => {
      const job = prev.find(j => j.id === id)
      if (job?.resultUrl) URL.revokeObjectURL(job.resultUrl)
      return prev.filter(j => j.id !== id)
    })
  }

  const downloadAll = () => {
    const completed = jobs.filter(j => j.status === 'done')
    completed.forEach(job => downloadResult(job))
  }

  const clearCompleted = () => {
    setJobs(prev => {
      prev.filter(j => j.status === 'done').forEach(j => {
        if (j.resultUrl) URL.revokeObjectURL(j.resultUrl)
      })
      return prev.filter(j => j.status !== 'done')
    })
  }

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex items-center gap-2 bg-silo-800 rounded-lg p-1 w-fit">
        {([
          { id: 'image' as const, label: 'Images', icon: FileImage },
          { id: 'document' as const, label: 'Documents', icon: FileText },
          { id: 'data' as const, label: 'Data', icon: FileSpreadsheet },
        ]).map(tab => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id)
              setTargetFormat(getSupportedFormats(tab.id)[0])
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === tab.id ? 'bg-accent text-white' : 'text-gray-600 dark:text-silo-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Drop Zone */}
      <div
        onDrop={handleDrop}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
        onDragLeave={() => setIsDragging(false)}
        className={`border-2 border-dashed rounded-2xl p-12 text-center transition-colors cursor-pointer ${
          isDragging ? 'border-accent bg-accent/5' : 'border-gray-300 dark:border-white/20 hover:border-gray-400 dark:hover:border-white/40'
        }`}
        onClick={() => document.getElementById('file-input')?.click()}
      >
        <input
          id="file-input"
          type="file"
          multiple
          accept={activeTab === 'image' ? 'image/*' : activeTab === 'document' ? '.pdf,image/*' : '.csv,.json'}
          onChange={handleFileInput}
          className="hidden"
        />
        <Upload className={`w-10 h-10 mx-auto mb-4 ${isDragging ? 'text-accent' : 'text-gray-500 dark:text-silo-500'}`} />
        <h3 className="text-lg font-semibold mb-2">
          {isDragging ? 'Drop files here' : 'Drop files or click to browse'}
        </h3>
        <p className="text-sm text-gray-600 dark:text-silo-500">
          {activeTab === 'image' && 'PNG, JPG, WebP, GIF, BMP'}
          {activeTab === 'document' && 'PDF, PNG, JPG'}
          {activeTab === 'data' && 'CSV, JSON'}
        </p>
      </div>

      {/* Target Format Selector */}
      {jobs.length === 0 && (
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600 dark:text-silo-400">Convert to:</span>
          <select
            value={targetFormat}
            onChange={(e) => setTargetFormat(e.target.value)}
            className="bg-gray-100 dark:bg-silo-800 border border-gray-300 dark:border-white/10 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-accent"
          >
            {getSupportedFormats(activeTab).map(fmt => (
              <option key={fmt} value={fmt}>{fmt.toUpperCase()}</option>
            ))}
          </select>
        </div>
      )}

      {/* Jobs List */}
      {jobs.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 dark:text-white">Files ({jobs.length})</h3>
            <div className="flex items-center gap-2">
              <button
                onClick={downloadAll}
                className="text-sm text-accent hover:text-accent-dark flex items-center gap-1 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download all
              </button>
              <button
                onClick={clearCompleted}
                className="text-sm text-gray-600 dark:text-silo-500 hover:text-red-600 dark:hover:text-red-400 flex items-center gap-1 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Clear done
              </button>
            </div>
          </div>

          {jobs.map(job => (
            <div key={job.id} className="glass rounded-xl p-4 flex items-center gap-4">
              {/* Icon */}
              <div className="w-10 h-10 rounded-lg bg-silo-800 flex items-center justify-center shrink-0">
                {job.type === 'image' && <FileImage className="w-5 h-5 text-accent" />}
                {job.type === 'document' && <FileText className="w-5 h-5 text-accent" />}
                {job.type === 'data' && <FileSpreadsheet className="w-5 h-5 text-accent" />}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{job.file.name}</p>
                <p className="text-xs text-gray-500 dark:text-silo-500">
                  {(job.file.size / 1024).toFixed(1)} KB · {job.fromFormat.toUpperCase()} → {job.toFormat.toUpperCase()}
                </p>
              </div>

              {/* Status */}
              <div className="flex items-center gap-3">
                {job.status === 'converting' && (
                  <Loader2 className="w-5 h-5 text-accent animate-spin" />
                )}
                {job.status === 'done' && (
                  <>
                    <Check className="w-5 h-5 text-emerald-400" />
                    <button
                      onClick={() => downloadResult(job)}
                      className="text-sm bg-accent hover:bg-accent-dark text-white px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download
                    </button>
                  </>
                )}
                {job.status === 'error' && (
                  <div className="flex items-center gap-2 text-red-400 text-xs" title={job.error}>
                    <AlertCircle className="w-4 h-4" />
                    Failed
                  </div>
                )}
                <button
                  onClick={() => removeJob(job.id)}
                  className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X className="w-4 h-4 text-gray-500 dark:text-silo-500" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}