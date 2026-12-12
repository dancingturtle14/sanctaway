#!/usr/bin/env node
// Purge leaked internal production notes from public temple content.
// Repeatable + idempotent: safe to re-run. Never invents facts — internal
// clauses are deleted, mixed clauses keep only the visitor-facing part.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const FILE = join(root, 'src/data/temples.json')
const dryRun = process.argv.includes('--dry-run')

// Fields that are identifiers/enums/URLs, not public prose.
const SKIP_KEYS = new Set([
  'id', 'heroImage', 'regionSlug', 'religionSlugs', 'religions',
  'region', 'country', 'entryType', 'ticketsUrl', 'related', 'featured',
  'shortName',
])

const PURE_INTERNAL = [
  /^hero (image|photography)\b/i,
  /unsplash (hero|placeholder)/i,
  /placeholder.*(pending|replace|production)/i,
  /^hero photography left unchanged/i,
]

// Clause-level drops: split on ; and em-dash, drop clauses matching these.
const DROP_CLAUSE = [
  /\b(earn keep|band [ab]\b|densify (filler|parked)|parked|just-shipped|this (wave|batch|pass)\b|at write\b|religionSlug|regionSlug|new slug|hero photography|placeholder|internal (qa|note|editor)|editorial (note|instruction)|do not publish|not for publication)/i,
  /\b(curl|tls|ssl|http \d{3}|\b403\b|\b404\b|\b509\b|does not resolve|hostname mismatch|unexpected_eof|mozilla ua|user-agent)/i,
  /\bunused\b/i,
  /\bsoft (gate|fallback)\b/i,
  /\b(opens|opening) [A-Z][\w'’.-]*( [A-Z][\w'’.-]*)? (on sanctaway|for sanctaway)\b/i,
  /sanctaway (densifies|leads|opens)\b/i,
  /\bpeer class\b/i,
  /\b(batch ?\d+|earn(s|ed)? (keep|its keep)|page (leads|earns)|threshold atlas|sole .* slot|denseness)\b/i,
  /\b(opens|opening) [A-Z][\w'’.-]+(\s+[A-Z][\w'’.-]+)?\s*(—|-|$)/,
  /^\s*opens [A-Z]/,
  /\bclone filler\b/i,
  /\bfiller\b/i,
]

function cleanClause(clause) {
  let s = clause

  s = s.replace(/SanctaWay is informational[^.]*\./gi, 'SanctaWay is a visitor guide and does not sell tickets.')
  s = s.replace(/SanctaWay is informational[^.;—]*/gi, 'SanctaWay is a visitor guide and does not sell tickets')
  s = s.replace(/;?\s*it does not sell tickets[^.;—]*/gi, '')
  // --- invent-family: keep implied visitor fact, drop the instruction ---
  // "do not invent one/combined ticket/pass covering X" -> "no single ticket covers X"
  s = s.replace(
    /\b(?:do not|never|don't|no|not)\s+invent(?:ing)?\s+(?:one|a single|a combined|combined)\s+(ticket|pass|fare)\s+(?:covering|for|with|combining)\s+/gi,
    'no single $1 covers ',
  )
  s = s.replace(
    /\b(?:do not|never|don't)\s+invent\s+(?:a\s+)?(?:combined|combo)\s+(ticket|pass)\b[^.;—]*/gi,
    'no combined $1',
  )
  // generic: drop "do not/never/no/not invent ..." up to clause end markers
  s = s.replace(
    /\b(?:do not|never|don't|no|not|without)\s+invent(?:ing|ed)?\b[^.;—]*/gi,
    '',
  )
  s = s.replace(/\bno invented\b[^.;—]*/gi, '')
  s = s.replace(/\binvent(?:ing|ed)?\s+(?:fares?|fees?|prices?|tickets?|visas?|myths?)\b/gi, '')
  s = s.replace(/\binvent\b/gi, '')

  // --- CTA / booking shorthand ---
  s = s.replace(/\bhonest\s+NO_CTA\b/gi, 'no official online booking link')
  s = s.replace(/\bNO_CTA\b/g, 'no official online booking link')
  s = s.replace(/\bprimary CTA\b/gi, 'main booking link')
  s = s.replace(/\bclickable CTA\b/gi, 'booking link')
  s = s.replace(/\bCTA\b/g, 'booking link')
  s = s.replace(/\bOTAs?\b/g, 'third-party resellers')

  // --- hard-warn ---
  s = s.replace(/\bhard-warn\s+/gi, 'beware of ')
  s = s.replace(/\bhard-warn\b/gi, 'beware')

  // --- Soft code-word (capital S, or soft-official/home/destination) ---
  s = s.replace(/\bSoft(?:\s+Soft)+\b/g, 'official')
  s = s.replace(/\bsoft-(official|home|destination|framed|parked)\b/gi, 'official')
  s = s.replace(/\bSoft-(official|home|destination|framed|parked)\b/g, 'official')
  s = s.replace(/\bSoft\s+(?=[a-z0-9.-]+\.(?:com|org|gov|net|info|travel|museum|asia|io|co|th|jp|kr|cn|in|id|my|sg|vn|ph|kh|mm|la|lk|np|bd|pk|eg|ma|tn|tr|gr|it|es|pt|fr|de|at|ch|nl|be|uk|ie|pl|cz|hu|hr|rs|bg|ro|ua|ru|ge|am|az|uz|kz|mn|bt|mv|fj|pg|nz|au|ca|us|mx|br|ar|cl|pe|co|ec|bo|gt|cu|do|jm|tt|bb|bs|bz|cr|pa|uy|py|ve|gy|sr|ht|ng|gh|ke|tz|ug|et|za|mz|ao|zm|zw|bw|na|sn|ci|cm|ml|bf|ne|td|sd|ly|dz|mg|mu|sc|cv|st|gq|ga|cg|cd|rw|bi|so|er|dj|mr|gm|gw|gn|sl|lr|tg|bj|mw|ls|sz|km|re|yt|pf|nc|vu|sb|to|ws|ki|fm|mh|pw|nr|tv|ck|nu|tk|as|gu|mp|vi|pr|aw|cw|sx|bq|mf|bl|gp|mq|gf|sr)\b)/g, '')
  s = s.replace(/\bSoft\s+(official|primary|secondary|clear|gate|blockers?|access|visit|home|destination|framing|framed)\b/g, '$1')
  s = s.replace(/\bSoft\b/g, '')
  s = s.replace(/\bsoft\s+(official|home|destination)\b/gi, 'official')
  // "official official" collapse
  s = s.replace(/\b(official\s+)+official\b/gi, 'official')

  // --- blockers / honesty shorthand ---
  s = s.replace(/\bsoft blockers?\s*:/gi, 'Plan for:')
  s = s.replace(/\bblockers?\s*:/gi, 'Plan for:')
  s = s.replace(/\bblockers?\b/gi, 'considerations')
  s = s.replace(/\b(\w[\w'’/-]*)\s+honesty\b/gi, '$1')
  s = s.replace(/\bhonesty\b/gi, '')
  s = s.replace(/\bhonest\s+(?=[A-Z])/g, '')
  s = s.replace(/\bhonest\b/gi, '')

  // --- densify ---
  s = s.replace(/\b(crowds?|queues?|groups?|visitors?|pilgrims?|tourists?|feast\w*|weekends?|holidays?|mornings?|afternoons?|evenings?|days?|seasons?|parking|traffic|density)\s+densif(?:y|ies|ied)\b/gi, '$1 build')
  s = s.replace(/\b(feast\w*|peak\w*|season\w*|weekend\w*|holiday\w*|morning\w*|afternoon\w*|evening\w*|sunset|sunrise|parking|queues?|crowds?|groups?)\s+densif(?:y|ies|ied)\b/gi, '$1 get busier')
  s = s.replace(/\bdensif(?:y|ies|ied|ying)\b/gi, '')
  s = s.replace(/\bdensify\b/gi, '')

  // --- mega / band / household (internal ranking shorthand) ---
  s = s.replace(/\bband [ab]\s+mega\s*#?\d*\b/gi, 'major')
  s = s.replace(/\bmega\s*#\d+\b/gi, 'major')
  s = s.replace(/#\d+\s+mega\b/gi, 'major')
  s = s.replace(/\bmega\b(?![-\w])/gi, 'major')
  s = s.replace(/\bhousehold\s+(?=[A-Z])/g, (m, off, str) =>
    /royal\s+$/i.test(str.slice(0, off)) ? m : '')

  s = s.replace(/\b[A-Z][\w'’.-]+\s+#\d+\s+(?:mega|major)\b/g, 'major')
  s = s.replace(/\s+#\d+\b/g, '')
  s = s.replace(/\bmajor major\b/gi, 'major')
  s = s.replace(/\b(pilgrimage|sanctuary|temple|cathedral|mosque|shrine|abbey|church) major\b/gi, '$1')
  // --- frame/framing instructions ---
  s = s.replace(/^\s*frame\s+(?:the visit|it|this|soft|official|ticket|access)[^:.;—]*[:—]\s*/i, '')
  s = s.replace(/\bframe\s+(?:the visit|it)\s+as\s+/gi, 'Think of it as ')
  s = s.replace(/\bframing\b/gi, 'presentation')
  s = s.replace(/\bwithout doom presentation\b/gi, 'calmly')

  // --- myth shorthand ---
  s = s.replace(/\bno\s+([\w'’ -]+?)\s+myth\b/gi, 'no $1')
  s = s.replace(/\b([\w'’/-]+)\s+myth\b/gi, '$1')
  s = s.replace(/\bmyth\b/gi, '')

  // --- ≠ ---
  s = s.replace(/\s*≠\s*/g, ' is not ')
  s = s.replace(/\bis not\s+is not\b/g, 'is not')

  // --- verify shorthand ---
  s = s.replace(/\bverify live\b/gi, 'check current')
  s = s.replace(/\bconfirm live\b/gi, 'confirm current')
  s = s.replace(/\bverify\s+official\b/gi, 'check official')
  s = s.replace(/\bre-?check\s+official\b/gi, 'check official')
  s = s.replace(/\bverify\b(?=\s+(?:inclusions?|tiers?|hours?|fees?|prices?|rules?|scope|whether|on|at|with|via|through|the|official|current|live|museum|ticket|access|opening|closing|mass|parish|sanctuary|notices?))/gi, 'check')

  // --- opens <country> internal expansion notes ---
  s = s.replace(/\(\s*opens\s+[^)]*\)/gi, '')
  s = s.replace(/\bopens\s+[A-Z][\w'’.-]*(?:\s+[A-Z][\w'’.-]*)?\s+on SanctaWay\b/g, '')
  s = s.replace(/\bopens\s+(?:on\s+)?SanctaWay\b/gi, '')

  // --- misc internal tokens ---
  s = s.replace(/\bthis (wave|batch|pass)\b/gi, '')
  s = s.replace(/\bat write(?:\/travel)?\b/gi, '')
  s = s.replace(/\bplan-time\b/gi, '')
  s = s.replace(/\bdeep-?links?\b/gi, 'pages')
  s = s.replace(/\b200\s*\+\s*TLS0?\b/gi, '')
  s = s.replace(/\bcurl-verified\b/gi, '')
  s = s.replace(/\bjust-shipped\b/gi, '')
  s = s.replace(/\bFAIL\b/g, '')
  s = s.replace(/\bprimary\b(?=\s+(?:booking link|official))/gi, 'main')

  s = s.replace(/\bstate as optional and\b/gi, 'optional —')
  s = s.replace(/\bstate both honestly\b/gi, 'note both')
  s = s.replace(/\bhonestly\b/gi, '')
  s = s.replace(/\bwhen they load\b/gi, '')
  s = s.replace(/\bofficial verify\b/gi, 'check official notices')
  s = s.replace(/\bverify\s+(?=[a-z0-9.-]+\.(?:com|org|gov|net|info|travel|museum))/gi, 'check ')
  s = s.replace(/\bclear ALT\b/gi, '')
  s = s.replace(/\bALT\b/g, '')
  s = s.replace(/\bprimary\s+(?=https?:)/gi, '')
  s = s.replace(/\bofficial secondary\b/gi, 'official')
  s = s.replace(/\bsecondary\b(?=\s*(?:[.;]|$))/gi, '')
  s = s.replace(/\bclone\b/gi, 'copy')
  s = s.replace(/\bcombo\b/gi, 'combined')
  s = s.replace(/^is not\s+(.+?)\s+one-pass\b/i, 'No combined pass with $1')
  s = s.replace(/\bis not\s+(.+?)\s+one-pass\b/gi, 'no combined pass with $1')
  s = s.replace(/\bone-pass\b/gi, 'combined pass')
  s = s.replace(/\bopens\s+[A-Z][\w'’.-]+(?:\s+[A-Z][\w'’.-]+)?\b/g, (m)=>/opens (about|at|around|from|daily|early)/i.test(m)?m:'')
  s = s.replace(/\bofficial-official\b/gi, 'official')
  s = s.replace(/\b(official[\s-]+)+official\b/gi, 'official')
  s = s.replace(/\bNot \+?[\w'’.-]+ same batch\b/gi, '')
  s = s.replace(/\bsame batch\b/gi, '')
  s = s.replace(/\bavoid inventing\b/gi, 'avoid relying on')
  s = s.replace(/\binventing\b/gi, 'assuming')
  s = s.replace(/\bnot as assuming\b/gi, 'not as')
  s = s.replace(/\bpresentation only\b/gi, '')
  s = s.replace(/\b(Christian|Muslim|Hindu|Buddhist|Jewish) presentation\b/g, '$1 focus')
  s = s.replace(/\bSanctaWay frames the visit:\s*/gi, '')
  s = s.replace(/\bframes it as\b/gi, 'is')
  s = s.replace(/\bnot framed here as\b/gi, 'not')
  s = s.replace(/^Opens [A-Z][^—.;]*—\s*/, '')
  s = s.replace(/\s—\s*opens [A-Z][^.]*\./g, '.')
  s = s.replace(/^is not\s+/i, 'Separate from ')
  s = s.replace(/\bsoft considerations\b/gi, 'considerations')
  s = s.replace(/\b(donation|free|paid|arranged|calmest|highest|main|major)-?class\b/gi, '$1')
  s = s.replace(/\bclass monuments\b/gi, 'monuments')
  s = s.replace(/\bPrefer [\w'’/-]+ official over\b/gi, 'Prefer official channels over')
  s = s.replace(/\bnot one ticket assuming\s+/gi, 'no single ticket covers ')
  s = s.replace(/\b[A-Z][\w'’.-]+ major\s*—\s*/g, '')
  s = s.replace(/\bmuseum official\b/gi, 'museum')
  s = s.replace(/\breligion slug\b/gi, 'category')
  s = s.replace(/\btradition slug\b/gi, 'tradition label')
  s = s.replace(/\bcatalog slug\b/gi, 'category')
  s = s.replace(/\bfor filterability\b/gi, '')
  s = s.replace(/\bofficial-(destination|home|official)\b/gi, 'official')
  s = s.replace(/\binformational\s+(booking link|city|destination|home)\b/gi, 'visitor information')
  s = s.replace(/\bpeer mesh\b/gi, 'separate visit')
  s = s.replace(/^peer\s+/i, 'Separate visit: ')
  s = s.replace(/\bpeers?\s+[\w-]+(?:\s*\/\s*[\w-]+)+/gi, '')
  s = s.replace(/\bearn\b[^.;—]*\bdifference\b[^.;—]*/gi, '')
  s = s.replace(/\bstanding considerations\b/gi, 'considerations')
  s = s.replace(/\bconsiderations to restate\b/gi, 'Plan for')
  s = s.replace(/\bcheck-on-arrival\b/gi, 'pay on arrival')
  s = s.replace(/\bthis write\b/gi, '')
  s = s.replace(/\bwhile official \d+ stays fragile\b/gi, '')
  s = s.replace(/\bwhile official stays fragile\b/gi, '')
  s = s.replace(/\bmegas\b/gi, 'sites')
  s = s.replace(/\bdonation official\b/gi, 'donation')
  s = s.replace(/\bcity OK\b/gi, 'city guide')
  s = s.replace(/\bweak deep\b/gi, 'unofficial page')
  s = s.replace(/\bbecause city clears\b/gi, '')
  s = s.replace(/\bnot one ticket with\b/gi, 'no single ticket covers')
  s = s.replace(/\bnot one pass with\b/gi, 'no single pass covers')
  s = s.replace(/;\s*”\s*/g, '; ')
  s = s.replace(/\bmesh with\b/gi, 'pair with')
  s = s.replace(/\bwithout cloning\b/gi, 'without repeating')
  s = s.replace(/\bmulti-product stack:\s*/gi, 'Several products: ')
  s = s.replace(/\bstack\b(?=\s*(?:[.;:]|$))/gi, '')
  // SanctaWay disclaimer: keep visitor-facing, drop internal tail
  s = s.replace(
    /SanctaWay is informational[^.;—]*/gi,
    'SanctaWay is a visitor guide and does not sell tickets',
  )
  s = s.replace(/SanctaWay does not sell tickets(?:,| or| and)[^.;—]*/gi,
    'SanctaWay does not sell tickets')

  return s
}

function tidy(s, capitalise=false) {
  s = s.replace(/\s+/g, ' ')
  s = s.replace(/\s+([,.;:!?%)])/g, '$1')
  s = s.replace(/([(])\s+/g, '$1')
  s = s.replace(/\(\s*\)/g, '')
  s = s.replace(/\s*—\s*(?=[.;,]|$)/g, '')
  s = s.replace(/^\s*[—–\-:,;]+\s*/, '')
  s = s.replace(/\s*[—–]\s*$/, '')
  s = s.replace(/([.;])\s*([.;])/g, '$1')
  s = s.replace(/,\s*,/g, ',')
  s = s.replace(/;\s*;/g, ';')
  s = s.replace(/\b(the|a|an|and|or|to|of|for|with|over|via)\s*([.;,]|$)/gi, '$2')
  s = s.replace(/\s+/g, ' ').trim()
  // capitalise first letter if sentence-like
  if (capitalise && /^[a-z]/.test(s)) s = s[0].toUpperCase() + s.slice(1)
  return s
}

export function cleanString(input) {
  if (typeof input !== 'string') return input
  let prev = input
  for (let i = 0; i < 3; i++) {
    const next = cleanStringOnce(prev)
    if (next === prev) return next
    prev = next
  }
  return prev
}

function cleanStringOnce(input) {
  if (PURE_INTERNAL.some((re) => re.test(input.trim()))) return ''
  // split into sentences, then clauses
  const sentences = input.split(/(?<=[.!?])\s+/)
  const outSentences = []
  for (const sentence of sentences) {
    const clauses = sentence.split(/\s*;\s*/)
    const kept = []
    for (let clause of clauses) {
      if (DROP_CLAUSE.some((re) => re.test(clause))) {
        // salvage: "X parked" clauses sometimes carry a separate-visit fact
        const m = clause.match(/^(.+?)\s+(?:stays\s+)?(?:soft-)?parked\b/i)
        if (m && /separate|pair/i.test(clause)) clause = m[1]
        else continue
      }
      clause = cleanClause(clause)
      clause = tidy(clause)
      if (clause && clause.length > 2 && !/^(official|check|verify|prefer)$/i.test(clause)) {
        kept.push(clause)
      }
    }
    if (kept.length) outSentences.push(kept.join('; '))
  }
  let result = tidy(outSentences.join(' '), true)
  // drop dangling fragments left by clause removal
  result = result.replace(/\s+(?:—|–|-)\s*([.!?])$/g, '$1')
  return result
}

function cleanValue(value, key) {
  if (SKIP_KEYS.has(key)) return value
  if (typeof value === 'string') return cleanString(value)
  if (Array.isArray(value)) {
    return value
      .map((v) => cleanValue(v, key))
      .filter((v) => !(typeof v === 'string' && v.trim() === ''))
  }
  if (value && typeof value === 'object') {
    const out = {}
    for (const [k, v] of Object.entries(value)) out[k] = cleanValue(v, k)
    return out
  }
  return value
}

const data = JSON.parse(readFileSync(FILE, 'utf8'))
let changedStrings = 0
let totalStrings = 0
const samples = []
function countWalk(before, after, path) {
  if (typeof before === 'string') {
    totalStrings++
    if (before !== after) {
      changedStrings++
      if (samples.length < 12 && before.length > 60) samples.push([path, before, after])
    }
  } else if (Array.isArray(before)) {
    before.forEach((v, i) => countWalk(v, after?.[i], `${path}[${i}]`))
  } else if (before && typeof before === 'object') {
    for (const k of Object.keys(before)) countWalk(before[k], after?.[k], `${path}.${k}`)
  }
}
const cleaned = data.map((place) => {
  const c = cleanValue(place, '')
  if (!c.summary?.trim()) c.summary = `${c.name} — ${c.location}.`
  if (!c.notes.intro?.trim()) c.notes.intro = 'Notes · Verify before visit'
  if (!c.visit.ticketsLabel?.trim()) c.visit.ticketsLabel = 'Official visitor information'
  if (!c.visit.intro?.trim()) c.visit.intro = c.summary
  if (!c.heroCredit?.trim()) c.heroCredit = 'Unsplash'
  return c
})
data.forEach((place, i) => countWalk(place, cleaned[i], place.id))
console.log(`places=${data.length} strings=${totalStrings} changed=${changedStrings}`)
for (const [p, b, a] of samples) console.log(`\n${p}\n  BEFORE: ${b}\n  AFTER:  ${a}`)
if (!dryRun) {
  writeFileSync(FILE, JSON.stringify(cleaned, null, 2) + '\n')
  console.log(`\nwrote ${FILE}`)
} else {
  console.log('\ndry-run: no write')
}
