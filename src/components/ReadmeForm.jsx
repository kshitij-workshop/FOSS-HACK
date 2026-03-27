import { Code2, FileText, FolderGit2, Wrench } from 'lucide-react'

const inputClassName =
  'w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-gray-100 placeholder:text-slate-500 shadow-inner shadow-black/20 outline-none transition focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-500/30'

function FieldLabel({ icon, label, htmlFor }) {
  const IconComponent = icon

  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 inline-flex items-center gap-2 text-sm font-medium text-slate-200"
    >
      <IconComponent className="h-4 w-4 text-cyan-300" />
      {label}
    </label>
  )
}

function ReadmeForm({ formData, onChange }) {
  return (
    <section className="max-h-[68vh] overflow-y-auto rounded-2xl border border-slate-700/80 bg-slate-950/70 p-5 shadow-[0_15px_45px_rgba(2,6,23,0.45)] lg:max-h-[74vh]">
      <h2 className="mb-4 text-lg font-semibold text-white">Project Details</h2>

      <div className="space-y-4">
        <div>
          <FieldLabel icon={FileText} label="Project Name" htmlFor="projectName" />
          <input
            id="projectName"
            name="projectName"
            type="text"
            value={formData.projectName}
            onChange={onChange}
            placeholder="eg. FOSS README Generator"
            className={inputClassName}
          />
        </div>

        <div>
          <FieldLabel
            icon={FileText}
            label="Short Description"
            htmlFor="shortDescription"
          />
          <textarea
            id="shortDescription"
            name="shortDescription"
            value={formData.shortDescription}
            onChange={onChange}
            rows={3}
            placeholder="Describe your project in one or two lines"
            className={`${inputClassName} min-h-24 resize-y`}
          />
        </div>

        <div>
          <FieldLabel icon={Code2} label="Tech Stack" htmlFor="techStack" />
          <input
            id="techStack"
            name="techStack"
            type="text"
            value={formData.techStack}
            onChange={onChange}
            placeholder="React, Tailwind CSS, Node.js"
            className={inputClassName}
          />
        </div>

        <div>
          <FieldLabel
            icon={Wrench}
            label="Installation Steps"
            htmlFor="installationSteps"
          />
          <textarea
            id="installationSteps"
            name="installationSteps"
            value={formData.installationSteps}
            onChange={onChange}
            rows={4}
            placeholder="npm install\nnpm run dev"
            className={`${inputClassName} min-h-28 resize-y font-mono text-xs sm:text-sm`}
          />
        </div>

        <div>
          <FieldLabel
            icon={Wrench}
            label="Usage Instructions"
            htmlFor="usageInstructions"
          />
          <textarea
            id="usageInstructions"
            name="usageInstructions"
            value={formData.usageInstructions}
            onChange={onChange}
            rows={4}
            placeholder="Explain how users should run and use the project"
            className={`${inputClassName} min-h-28 resize-y`}
          />
        </div>

        <div>
          <FieldLabel icon={FileText} label="License" htmlFor="license" />
          <select
            id="license"
            name="license"
            value={formData.license}
            onChange={onChange}
            className={inputClassName}
          >
            <option>MIT</option>
            <option>GPL</option>
            <option>Apache</option>
            <option>None</option>
          </select>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <FieldLabel
              icon={FolderGit2}
              label="GitHub Username"
              htmlFor="githubUsername"
            />
            <input
              id="githubUsername"
              name="githubUsername"
              type="text"
              value={formData.githubUsername}
              onChange={onChange}
              placeholder="octocat"
              className={inputClassName}
            />
          </div>

          <div>
            <FieldLabel icon={FolderGit2} label="Repo Name" htmlFor="repoName" />
            <input
              id="repoName"
              name="repoName"
              type="text"
              value={formData.repoName}
              onChange={onChange}
              placeholder="awesome-project"
              className={inputClassName}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default ReadmeForm
