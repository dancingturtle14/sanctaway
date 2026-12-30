import { useState } from 'react'

const CATEGORIES = ['Slow-living city update', 'Coworking / gym / sauna', 'Sacred place', 'Neighbourhood tip', 'Correction to a guide']

export function ContributePage() {
  const [category, setCategory] = useState(CATEGORIES[0])
  const [place, setPlace] = useState('')
  const [city, setCity] = useState('')
  const [detail, setDetail] = useState('')
  const [source, setSource] = useState('')
  const [name, setName] = useState('')

  const body = [
    `Category: ${category}`,
    `Place: ${place}`,
    `City / area: ${city}`,
    '',
    'What should readers know?',
    detail,
    '',
    `Source / official link: ${source}`,
    `Contributor name (optional, for credit): ${name}`,
    '',
    'Submitted via sanctaway.com/contribute — editor review requested before publication.',
  ].join('\n')
  const issueUrl =
    'https://github.com/dancingturtle14/sanctaway/issues/new?title=' +
    encodeURIComponent(`[Community submission] ${place || category}`) +
    '&body=' + encodeURIComponent(body)

  const input = 'mt-2 w-full border border-line bg-[#fffaf0] px-3 py-2.5'
  const label = 'text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted'

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <p className="flagship-kicker">Community · Editor-reviewed</p>
      <h1 className="mt-4 font-display text-5xl leading-[1.05] sm:text-6xl">Contribute a place.</h1>
      <p className="mt-6 text-lg text-ink-soft">
        SanctaWay grows the way the best atlases do: readers who actually live there. Know a
        recovery gym in Da Nang, a quiet temple in Penang, or a rent that just changed in
        Chiang Mai? Send it in.
      </p>
      <div className="mt-8 border-l-2 border-cinnabar pl-5 text-ink-soft">
        <p className="font-medium text-ink">How moderation works</p>
        <p className="mt-2">
          Nothing is published automatically. Every submission lands in a public review queue,
          an editor checks facts and sources, and only then is it written into a guide — with
          credit if you want it. Spam, affiliate pitches and copied text are rejected.
        </p>
      </div>

      <form className="mt-10 space-y-6" onSubmit={(e) => { e.preventDefault(); window.open(issueUrl, '_blank', 'noopener,noreferrer') }}>
        <label className="block"><span className={label}>Category</span>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className={input}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select></label>
        <div className="grid gap-6 sm:grid-cols-2">
          <label className="block"><span className={label}>Place name *</span>
            <input required value={place} onChange={(e) => setPlace(e.target.value)} className={input} placeholder="e.g. A sauna & cold-plunge club" /></label>
          <label className="block"><span className={label}>City / area *</span>
            <input required value={city} onChange={(e) => setCity(e.target.value)} className={input} placeholder="e.g. Da Nang, An Thuong" /></label>
        </div>
        <label className="block"><span className={label}>What should readers know? *</span>
          <textarea required rows={6} value={detail} onChange={(e) => setDetail(e.target.value)} className={input}
            placeholder="First-hand detail: prices you paid, opening hours, who it suits, what surprised you…" /></label>
        <label className="block"><span className={label}>Source / official link</span>
          <input value={source} onChange={(e) => setSource(e.target.value)} className={input} placeholder="https://…" /></label>
        <label className="block"><span className={label}>Your name for credit (optional)</span>
          <input value={name} onChange={(e) => setName(e.target.value)} className={input} /></label>
        <button type="submit" className="bg-ink px-6 py-3 font-medium text-paper transition-colors hover:bg-cinnabar">
          Submit for editor review →
        </button>
        <p className="text-sm text-ink-muted">
          Submitting opens our public review queue (GitHub) with your text pre-filled; you confirm
          there. Please don&apos;t include private personal data. By submitting you agree we may
          edit and publish your contribution with credit.
        </p>
      </form>
    </div>
  )
}
