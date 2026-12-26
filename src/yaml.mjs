import { parsers } from 'prettier/plugins/yaml'

// Inspect actual scalars so a marker in a comment or an earlier mapping
// cannot change how a document ends. Normalize offsets before parsing CRLF.
function blocks(text) {
  const lf = text.replace(/\r\n?/g, '\n')
  const values = []
  let end = -1
  function visit(node) {
    if (node.type === 'blockLiteral' || node.type === 'blockFolded') {
      values.push(node.value)
      end = node.position.end.offset
    }
    node.children?.forEach(visit)
  }
  visit(parsers.yaml.parse(lf))
  return { values, terminal: end >= 0 && !lf.slice(end).trim() }
}

export function finishYaml(source, output) {
  const eol = source.match(/\r\n?|\n/)?.[0] ?? '\n'
  let result = output.replace(/\r\n?|\n/g, eol)
  if (!/[|>]/.test(source)) return result
  const before = blocks(source)
  // Prettier assumes an implicit final newline even for clip-style blocks.
  // Remove only a newly introduced break, preserving indentation-only lines.
  if (before.terminal && !/[\r\n]$/.test(source) && result.endsWith(eol)) {
    const tailBreaks = (text) => text.slice(text.trimEnd().length).match(/\r\n?|\n/g)?.length ?? 0
    if (tailBreaks(result) > tailBreaks(source)) result = result.slice(0, -eol.length)
  }
  const after = blocks(result)
  if (
    after.values.length !== before.values.length ||
    after.values.some((value, i) => value !== before.values[i])
  )
    return source
  return result
}
