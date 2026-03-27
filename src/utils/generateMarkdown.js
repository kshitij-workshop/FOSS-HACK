const FALLBACKS = {
  projectName: 'My FOSS Project',
  shortDescription: 'A concise description of this open-source project.',
  installationSteps: 'npm install\nnpm run dev',
  usageInstructions:
    '1. Configure your environment variables.\n2. Start the app.\n3. Build and ship.',
}

const LICENSE_TEXT = {
  MIT: 'MIT',
  GPL: 'GNU GPL',
  Apache: 'Apache 2.0',
  None: 'No license specified',
}

function splitTechStack(techStack = '') {
  return techStack
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
}

function buildLicenseBadge(license) {
  if (!license || license === 'None') return ''
  const label = license === 'Apache' ? 'Apache%202.0' : encodeURIComponent(license)
  return `![License](https://img.shields.io/badge/License-${label}-22c55e?style=for-the-badge)`
}

function buildTechBadges(techItems) {
  if (!techItems.length) return ''
  return techItems
    .map(
      (tech) =>
        `![${tech}](https://img.shields.io/badge/Tech-${encodeURIComponent(
          tech,
        )}-22d3ee?style=for-the-badge&labelColor=0f172a)`,
    )
    .join(' ')
}

function buildRepoBadges(username, repoName) {
  if (!username || !repoName) return ''
  const base = `https://img.shields.io/github`
  return [
    `![Stars](${base}/stars/${username}/${repoName}?style=for-the-badge)`,
    `![Forks](${base}/forks/${username}/${repoName}?style=for-the-badge)`,
    `![Issues](${base}/issues/${username}/${repoName}?style=for-the-badge)`,
  ].join(' ')
}

function formatCodeBlock(content) {
  const trimmed = content.trim()
  return trimmed || FALLBACKS.installationSteps
}

export function generateReadmeMarkdown(data) {
  const projectName = data.projectName.trim() || FALLBACKS.projectName
  const shortDescription =
    data.shortDescription.trim() || FALLBACKS.shortDescription
  const installationSteps = formatCodeBlock(data.installationSteps)
  const usageInstructions =
    data.usageInstructions.trim() || FALLBACKS.usageInstructions
  const techItems = splitTechStack(data.techStack)

  const licenseBadge = buildLicenseBadge(data.license)
  const techBadges = buildTechBadges(techItems)
  const repoBadges = buildRepoBadges(data.githubUsername.trim(), data.repoName.trim())

  const badges = [licenseBadge, techBadges, repoBadges].filter(Boolean).join(' ')

  const repoUrl =
    data.githubUsername.trim() && data.repoName.trim()
      ? `https://github.com/${data.githubUsername.trim()}/${data.repoName.trim()}`
      : ''

  const techList = techItems.length
    ? techItems.map((tech) => `- ${tech}`).join('\n')
    : '- React\n- Tailwind CSS\n- JavaScript'

  const codeFence = '```'

  return `# ${projectName}

${badges ? `${badges}\n` : ''}
## Description
${shortDescription}

## Tech Stack
${techList}

## Installation
${codeFence}bash
${installationSteps}
${codeFence}

## Usage
${usageInstructions}

## License
${LICENSE_TEXT[data.license] || LICENSE_TEXT.None}

${repoUrl ? `## Repository\n${repoUrl}\n\n` : ''}## Contributing
Contributions are welcome. Please open an issue or submit a pull request.
`
}
