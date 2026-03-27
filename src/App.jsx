import { useMemo, useState } from 'react'
import { Sparkles } from 'lucide-react'
import ReadmeForm from './components/ReadmeForm'
import MarkdownPreview from './components/MarkdownPreview'
import { generateReadmeMarkdown } from './utils/generateMarkdown'

function App() {
  const [formData, setFormData] = useState({
    projectName: '',
    shortDescription: '',
    techStack: '',
    installationSteps: '',
    usageInstructions: '',
    license: 'MIT',
    githubUsername: '',
    repoName: '',
  })

  const markdown = useMemo(() => generateReadmeMarkdown(formData), [formData])

  const handleFieldChange = (event) => {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 text-gray-200 sm:px-6 lg:px-8">
      <header className="mb-6 rounded-2xl border border-cyan-400/20 bg-slate-900/70 p-6 shadow-[0_0_50px_rgba(34,211,238,0.08)] backdrop-blur-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.15em] text-cyan-200">
              <Sparkles className="h-3.5 w-3.5" />
              Open Source Hackathon Tool
            </p>
            <h1 className="text-2xl font-bold text-white sm:text-3xl">
              FOSS README Generator
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-gray-300 sm:text-base">
              Write project details once and instantly get polished markdown ready
              for your repository.
            </p>
          </div>
        </div>
      </header>

      <main className="grid flex-1 grid-cols-1 gap-5 lg:grid-cols-2">
        <ReadmeForm formData={formData} onChange={handleFieldChange} />
        <MarkdownPreview markdown={markdown} projectName={formData.projectName} />
      </main>

      <footer className="mt-6 rounded-2xl border border-slate-700/80 bg-slate-950/70 px-5 py-4 text-center text-xs text-gray-400 sm:text-sm">
        Crafted for builders who ship in public. Generate, copy, commit.
      </footer>
    </div>
  )
}

export default App
