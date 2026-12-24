import { readFileSync } from 'node:fs'

async function fixPython(text) {
  const ruff = await import('@astral-sh/ruff-wasm-web')
  ruff.initSync({ module: readFileSync(new URL('ruff_wasm_bg.wasm', import.meta.url)) })
  // Restrict corrections to split imports, redundant semicolons and placeholder-free f-strings.
  const ws = ruff.Workspace.fromToml('[lint]\nselect = ["E401","E703","F541"]', ruff.PositionEncoding.Utf16)
  try {
    const diagnostics = ws.check(text)
    if (diagnostics.some((d) => d.code === 'invalid-syntax' || !d.code))
      throw new Error('Python 语法错误，已跳过修复。')
    const rows = [0]
    for (const match of text.matchAll(/\n/g)) rows.push(match.index + 1)
    const offset = ({ row, column }) => rows[row - 1] + column - 1
    const edits = diagnostics
      .flatMap((d) => d.fix?.edits ?? [])
      .sort((a, b) => offset(b.location) - offset(a.location))
    let boundary = text.length
    for (const edit of edits) {
      const start = offset(edit.location)
      const end = offset(edit.end_location)
      if (!(0 <= start && start <= end && end <= boundary)) throw new Error('修复范围重叠，已保留原文。')
      text = text.slice(0, start) + (edit.content ?? '') + text.slice(end)
      boundary = start
    }
    return text
  } finally {
    ws.free()
  }
}

async function fixScript(text, filePath) {
  const { Biome } = (await import('@biomejs/js-api/nodejs')).default
  const biome = new Biome()
  const { projectKey } = biome.openProject('/')
  const result = biome.lintContent(projectKey, text, { filePath, fixFileMode: 'safeFixes' })
  if (result.diagnostics.some((d) => d.category === 'parse')) throw new Error('脚本语法错误，已跳过修复。')
  return result.content
}

export async function fix(source, language, file) {
  const eol = source.match(/\r\n|\r|\n/)?.[0] ?? '\n'
  let text = source.replace(/^\uFEFF+/, '').replace(/\r\n|\r/g, '\n')
  if (language === 'python') text = await fixPython(text)
  if (['javascript', 'typescript', 'tsx', 'css'].includes(language) && !file.endsWith('.js.flow')) {
    const extension = { javascript: 'jsx', typescript: 'ts', tsx: 'tsx', css: 'css' }[language]
    text = await fixScript(text, 'document.' + extension)
  }
  return text.replace(/\r\n|\r|\n/g, eol)
}
