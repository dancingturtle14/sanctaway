#!/usr/bin/env node
// Fail if leaked internal production notes remain in public content.
// Usage: node scripts/check-internal-notes.mjs [file...]
// Defaults to src/data/temples.json prose fields + src/data/*.ts strings.
import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

export const LEAK_PATTERNS = [
  [/\bdo not invent\b/i, 'do not invent'],
  [/\bnever invent\b/i, 'never invent'],
  [/\bno invent\b/i, 'no invent'],
  [/\bno invented\b/i, 'no invented'],
  [/\bdensify/i, 'densify'],
  [/\bhard-warn\b/i, 'hard-warn'],
  [/\bNO_CTA\b/, 'NO_CTA'],
  [/\bcurl\b/i, 'curl'],
  [/\bTLS\b/, 'TLS'],
  [/200\s*\+\s*TLS/i, '200+TLS'],
  [/\bjust-shipped\b/i, 'just-shipped'],
  [/\bparked\b/i, 'parked'],
  [/\bthis (wave|batch|pass)\b/i, 'this wave/batch/pass'],
  [/\bat write\b/i, 'at write'],
  [/\bSoft\s+Soft\b/, 'Soft Soft'],
  [/\bsoft-(official|home|destination|parked)\b/i, 'soft-official/home/destination'],
  [/\breligionSlug\b/, 'religionSlug'],
  [/\bregionSlug\b/, 'regionSlug'],
  [/\bhero photography\b/i, 'hero photography'],
  [/\bplaceholder\b/i, 'placeholder'],
  [/\bhonesty\b/i, 'honesty shorthand'],
  [/\bblockers?\b/i, 'blocker shorthand'],
  [/\bCTA\b/, 'CTA shorthand'],
  [/\bearn keep\b/i, 'earn keep'],
  [/\bband [ab]\b/i, 'band ranking'],
  [/\bbatch ?\d+\b/i, 'batch number'],
  [/\bunused\b/i, 'unused (source note)'],
  [/\binternal (qa|note|editor)/i, 'internal note'],
  [/\bthreshold atlas\b/i, 'Threshold Atlas internal brand'],
  [/\bpeer mesh\b/i, 'peer mesh'],
  [/\bIt fills (the|Americas)\b/, 'coverage-gap editorial note'],
  [/\bgap still open\b/i, 'coverage-gap editorial note'],
]

const SKIP_KEYS = new Set([
  'id', 'heroImage', 'regionSlug', 'religionSlugs', 'religions', 'region',
  'country', 'entryType', 'ticketsUrl', 'related', 'featured', 'shortName',
])

function checkString(file, path, value, failures) {
  for (const [re, label] of LEAK_PATTERNS) {
    if (re.test(value)) failures.push(`${file} ${path}: [${label}] ${value.slice(0, 160)}`)
  }
}

function walk(file, value, path, failures) {
  if (typeof value === 'string') checkString(file, path, value, failures)
  else if (Array.isArray(value)) value.forEach((v, i) => walk(file, v, `${path}[${i}]`, failures))
  else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      if (!SKIP_KEYS.has(k)) walk(file, v, `${path}.${k}`, failures)
    }
  }
}

const failures = []
const args = process.argv.slice(2)
if (args.length) {
  for (const f of args) {
    const text = readFileSync(f, 'utf8')
    text.split('\n').forEach((line, i) => checkString(f, `:${i + 1}`, line, failures))
  }
} else {
  const temples = JSON.parse(readFileSync(join(root, 'src/data/temples.json'), 'utf8'))
  for (const place of temples) walk('src/data/temples.json', place, place.id, failures)
  for (const name of readdirSync(join(root, 'src/data')).filter((n) => n.endsWith('.ts'))) {
    const text = readFileSync(join(root, 'src/data', name), 'utf8')
    text.split('\n').forEach((line, i) =>
      checkString(`src/data/${name}`, `:${i + 1}`, line, failures))
  }
}

if (failures.length) {
  console.error(`Internal-note leak check FAILED (${failures.length}):`)
  for (const f of failures.slice(0, 50)) console.error(' -', f)
  if (failures.length > 50) console.error(` … and ${failures.length - 50} more`)
  process.exit(1)
}
console.log('Internal-note leak check passed: no leaked patterns in public content.')
