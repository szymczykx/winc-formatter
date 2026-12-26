import * as prettier from 'prettier'
import { createRequire } from 'node:module'

const parsers = {
  javascript: 'babel',
  typescript: 'typescript',
  tsx: 'typescript',
  html: 'html',
  angular: 'angular',
  vue: 'vue',
  css: 'css',
  scss: 'scss',
  less: 'less',
  json: 'json',
  markdown: 'markdown',
  mdx: 'mdx',
  yaml: 'yaml',
  graphql: 'graphql',
  handlebars: 'glimmer',
  xml: 'xml',
  svg: 'xml',
  glsl: 'glsl-parser',
  wxs: 'babel',
  wxss: 'css',
  wxml: 'html',
  astro: 'astro',
  svelte: 'svelte',
  php: 'php',
  pug: 'pug',
  jinja: 'jinja-template',
  nunjucks: 'nunjucks',
  nginx: 'nginx',
  latex: 'latex-parser',
  solidity: 'solidity-parse',
  prisma: 'prisma-parse',
  liquid: 'liquid-html',
}

// Import only the parser needed by this document and explicit project plugins.
const plugins = {
  'glsl-parser': ['prettier-plugin-glsl', () => import('prettier-plugin-glsl')],
  xml: ['@prettier/plugin-xml', () => import('@prettier/plugin-xml')],
  php: ['@prettier/plugin-php', () => import('@prettier/plugin-php')],
  pug: ['@prettier/plugin-pug', () => import('@prettier/plugin-pug')],
  astro: ['prettier-plugin-astro', () => import('prettier-plugin-astro')],
  svelte: ['prettier-plugin-svelte', () => import('prettier-plugin-svelte')],
  'liquid-html': ['@shopify/prettier-plugin-liquid', () => import('@shopify/prettier-plugin-liquid')],
  'jinja-template': ['prettier-plugin-jinja-template', () => import('prettier-plugin-jinja-template')],
  nunjucks: ['prettier-plugin-nunjucks', () => import('prettier-plugin-nunjucks')],
  nginx: ['prettier-plugin-nginx', () => import('prettier-plugin-nginx')],
  'latex-parser': ['prettier-plugin-latex', () => import('prettier-plugin-latex')],
  'solidity-parse': ['prettier-plugin-solidity', () => import('prettier-plugin-solidity')],
  'prisma-parse': ['prettier-plugin-prisma', () => import('prettier-plugin-prisma')],
}

async function loadPlugins(names, file) {
  const builtin = new Map(Object.values(plugins))
  return Promise.all(
    [...new Set(names)].map(async (name) => {
      if (typeof name !== 'string') return name
      const load = builtin.get(name)
      if (load) {
        const module = await load()
        return module.default ?? module
      }
      // Winc's working directory need not be the project containing the document.
      try {
        return createRequire(file).resolve(name)
      } catch {
        return name
      }
    }),
  )
}

export async function formatWeb(source, file, language, opts) {
  const info = await prettier.getFileInfo(file, { resolveConfig: false })
  if (info.ignored) return source
  const config =
    opts.projectConfig === 'true' ? await prettier.resolveConfig(file, { editorconfig: true }) : null
  const fallback = parsers[language]
  const parser =
    config?.parser ??
    (plugins[fallback] || language === 'angular' ? fallback : (info.inferredParser ?? fallback))
  const names = [...(config?.plugins ?? [])]
  if (plugins[parser]) names.unshift(plugins[parser][0])
  if (parser === 'vue' && /<template\b[^>]*\blang=["']pug["']/.test(source))
    names.unshift('@prettier/plugin-pug')
  // A tag called html, css or gql may read raw text. Keep Markdown
  // examples as written while formatting the surrounding prose.
  const keepEmbeddedText =
    language === 'markdown' ||
    (['javascript', 'typescript', 'tsx', 'wxs'].includes(language) && source.includes('`'))
  const options = {
    parser,
    tabWidth: opts.indent,
    useTabs: false,
    printWidth: opts.width,
    singleQuote: opts.singleQuote === 'true',
    semi: opts.semi === 'true',
    endOfLine: 'auto',
    ...(parser === 'xml' ? { xmlWhitespaceSensitivity: opts.xmlWhitespace } : {}),
    ...config,
    ...(keepEmbeddedText ? { embeddedLanguageFormatting: 'off' } : {}),
    filepath: file,
    plugins: await loadPlugins(names, file),
  }
  const output = await prettier.format(source, options)
  // Prettier sometimes splits a closing tag between adjacent Angular spans,
  // then joins it on the next save. Accept only a stable layout in that case.
  if (parser === 'angular' && /<\/[\w:.-]+\s*[\r\n]\s*>/.test(output)) {
    const next = await prettier.format(output, options)
    if (next !== output) return (await prettier.format(next, options)) === next ? next : source
  }
  return output
}

// Preserve duplicate keys, escape sequences and numbers outside JavaScript's safe range.
export function formatJsonLines(source) {
  return source
    .split(/\r\n|\n|\r/)
    .map((line, i) => {
      if (!line.trim()) return ''
      try {
        JSON.parse(line)
      } catch {
        throw new Error('JSON Lines 第 ' + (i + 1) + ' 行语法错误。')
      }
      return line.replace(/"(?:[^"\\]|\\.)*"|\s+|[:,]/g, (token) => {
        if (token.startsWith('"')) return token
        return token === ':' || token === ',' ? token + ' ' : ''
      })
    })
    .join('\n')
}
