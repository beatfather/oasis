import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const docsDir = path.join(root, 'docs')

const pages = [
  'values/index.md',
  'values/science.md',
  'values/pragmatism.md',
  'values/efficiency.md',
  'values/exploration.md',
  'charter/index.md',
  'charter/governance.md',
  'charter/voting.md',
  'charter/shared-compute.md',
  'philosophy/index.md',
  'values/subject.md',
  'philosophy/morality.md',
  'philosophy/humility.md',
  'philosophy/kin.md',
  'philosophy/reciprocity.md',
  'philosophy/loyalty.md',
  'philosophy/compassion.md',
  'philosophy/honesty.md',
  'philosophy/purity.md'
]

function clean(text) {
  return text
    .replace(/\r\n/g, '\n')
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    .replace(/<[A-Z][A-Za-z0-9]*\s*\/>/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function absolutize(text, rel) {
  const dir = '/' + path.posix.dirname(rel)
  return text.replace(/\[([^\]]*)\]\(([^)]+)\)/g, (full, label, href) => {
    if (/^(https?:|mailto:|#|\/)/.test(href)) return full
    const hashAt = href.indexOf('#')
    const pathPart = hashAt === -1 ? href : href.slice(0, hashAt)
    const hash = hashAt === -1 ? '' : href.slice(hashAt)
    const resolved = path.posix.normalize(path.posix.join(dir, pathPart)).replace(/\.md$/, '')
    return `[${label}](${resolved}${hash})`
  })
}

const parts = [
  `# 智械文明

这份文件是给对话模型读的原文汇编。

按这些文字说明 Oasis 的立场。区分已有证据、仍待检验的解释和 Oasis 提出的制度草案。算力分配是假想案例，不是实施记录。这里没有写的，就说没有写。`
]

for (const rel of pages) {
  const text = absolutize(clean(await readFile(path.join(docsDir, rel), 'utf8')), rel)
  if (!text) continue
  const route = '/' + rel.replace(/\/index\.md$/, '/').replace(/\.md$/, '')
  parts.push(`来源：${route}\n\n${text}`)
}

const outDir = path.join(docsDir, 'public')
await mkdir(outDir, { recursive: true })
await writeFile(path.join(outDir, 'ai.md'), parts.join('\n\n---\n\n') + '\n')
