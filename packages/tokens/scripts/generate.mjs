/**
 * Token Generator
 * Reads packages/tokens/src/figma/variables.json and outputs typed TypeScript
 * token files into packages/tokens/src/generated/
 *
 * Run: node packages/tokens/scripts/generate.mjs
 */

import { readFileSync, writeFileSync, mkdirSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const DATA = JSON.parse(
  readFileSync(resolve(__dirname, '../src/figma/variables.json'), 'utf8')
)
const OUT = resolve(__dirname, '../src/generated')
mkdirSync(OUT, { recursive: true })

// ─── Build lookup maps ────────────────────────────────────────────────────────
const varMap = new Map()   // variableId -> variable
const colMap = new Map()   // collectionId -> collection

DATA.collections.forEach(col => {
  colMap.set(col.id, col)
  col.variables.forEach(v => varMap.set(v.id, v))
})

// ─── Helpers ──────────────────────────────────────────────────────────────────
function clamp(n) { return Math.min(255, Math.max(0, Math.round(n * 255))) }

function toHex(r, g, b) {
  return `#${clamp(r).toString(16).padStart(2,'0')}${clamp(g).toString(16).padStart(2,'0')}${clamp(b).toString(16).padStart(2,'0')}`
}

function toColor(r, g, b, a = 1) {
  if (a === 1) return toHex(r, g, b)
  const alpha = Math.round(a * 100) / 100
  return `rgba(${clamp(r)},${clamp(g)},${clamp(b)},${alpha})`
}

function resolveValue(variableId, modeId, depth = 0) {
  if (depth > 10) return null  // guard against circular refs
  const variable = varMap.get(variableId)
  if (!variable) return null

  const value = variable.valuesByMode[modeId]
  if (value === undefined || value === null) return null

  // Alias — follow the reference
  if (value && typeof value === 'object' && value.type === 'VARIABLE_ALIAS') {
    const aliasVar = varMap.get(value.id)
    if (!aliasVar) return null
    const aliasCol = colMap.get(aliasVar.variableCollectionId)
    if (!aliasCol) return null
    return resolveValue(value.id, aliasCol.defaultModeId, depth + 1)
  }

  if (variable.resolvedType === 'COLOR') {
    return toColor(value.r, value.g, value.b, value.a ?? 1)
  }

  return value
}

/** Build a deeply-nested JS object from a flat list of variables */
function toNestedObject(variables, modeId) {
  const result = {}
  variables.forEach(v => {
    const parts = v.name.split('/').map(p => p.trim())
    let node = result
    parts.forEach((part, i) => {
      // Sanitise key: replace spaces with underscore, remove non-alphanumeric
      const key = part.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '')
      if (i === parts.length - 1) {
        const resolved = resolveValue(v.id, modeId)
        if (resolved !== null) node[key] = resolved
      } else {
        if (!node[key] || typeof node[key] !== 'object') node[key] = {}
        node = node[key]
      }
    })
  })
  return result
}

/** Escape a string for safe use in a TS const */
function safeConstName(name) {
  return name.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '')
}

/** Convert collection name to a kebab-case filename */
function toFilename(name) {
  return name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
}

// ─── Generate one file per collection ────────────────────────────────────────
const exportLines = []

DATA.collections.forEach(col => {
  const filename = toFilename(col.name)
  const constName = safeConstName(col.name)
  const defaultMode = col.modes.find(m => m.modeId === col.defaultModeId)
  const defaultModeId = col.defaultModeId

  const lines = [
    `// AUTO-GENERATED — do not edit manually.`,
    `// Source: packages/tokens/src/figma/variables.json`,
    `// Run: pnpm generate:tokens`,
    ``,
  ]

  // Default / light mode tokens
  const tokens = toNestedObject(col.variables, defaultModeId)
  lines.push(`export const ${constName} = ${JSON.stringify(tokens, null, 2)} as const`)
  lines.push(``)
  lines.push(`export type ${constName}Type = typeof ${constName}`)
  lines.push(``)

  // For the Color collection emit all modes (light + dark)
  if (col.name === 'Color') {
    col.modes.forEach(mode => {
      if (mode.modeId === defaultModeId) return  // already emitted above as default
      const modeName = safeConstName(mode.name)
      const modeTokens = toNestedObject(col.variables, mode.modeId)
      lines.push(`export const ${constName}_${modeName} = ${JSON.stringify(modeTokens, null, 2)} as const`)
      lines.push(``)
    })
  }

  writeFileSync(`${OUT}/${filename}.ts`, lines.join('\n'))
  console.log(`  ✓ generated/${filename}.ts`)

  exportLines.push(`export * from './${filename}'`)
})

// ─── Master index ─────────────────────────────────────────────────────────────
writeFileSync(`${OUT}/index.ts`, exportLines.join('\n') + '\n')
console.log(`  ✓ generated/index.ts`)
console.log(`\nToken generation complete.`)
