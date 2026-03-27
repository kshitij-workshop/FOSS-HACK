import { useState } from 'react'
import { Clipboard, ClipboardCheck, Download } from 'lucide-react'

function MarkdownPreview({ markdown, projectName }) {
  const [copied, setCopied] = useState(false)

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  const onDownload = () => {
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = projectName?.trim() ? `${projectName.trim()}-README.md` : 'README.md'
    document.body.appendChild(anchor)
    anchor.click()
    document.body.removeChild(anchor)
    URL.revokeObjectURL(url)
  }

  return (
    <section className="flex max-h-[68vh] flex-col rounded-2xl border border-cyan-400/25 bg-slate-900/70 p-5 shadow-[0_15px_45px_rgba(8,145,178,0.2)] lg:max-h-[74vh]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-white">README Preview</h2>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onCopy}
            className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/40 bg-cyan-500/10 px-3 py-2 text-xs font-medium text-cyan-200 transition hover:bg-cyan-500/20"
          >
            {copied ? (
              <ClipboardCheck className="h-4 w-4" />
            ) : (
              <Clipboard className="h-4 w-4" />
            )}
            {copied ? 'Copied' : 'Copy Markdown'}
          </button>

          <button
            type="button"
            onClick={onDownload}
            className="inline-flex items-center gap-2 rounded-lg border border-amber-300/40 bg-amber-400/10 px-3 py-2 text-xs font-medium text-amber-100 transition hover:bg-amber-300/20"
          >
            <Download className="h-4 w-4" />
            Download README.md
          </button>
        </div>
      </div>

      <pre className="flex-1 overflow-auto rounded-xl border border-slate-700 bg-slate-950/80 p-4 font-mono text-xs leading-relaxed text-slate-200 sm:text-sm">
        <code>{markdown}</code>
      </pre>
    </section>
  )
}

export default MarkdownPreview
