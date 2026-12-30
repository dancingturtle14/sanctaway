import { useState } from 'react'
import { AdSlot } from '../components/AdSlot'
import { ExploreFilters } from '../components/ExploreFilters'
import { TempleCard } from '../components/TempleCard'
import { TempleImage } from '../components/TempleImage'
import { routeForFilters } from '../lib/exploreFilters'
import { Link, useRouter } from '../lib/router'
import { regions, religions, temples } from '../lib/temples'
import { cities } from '../data/cities'

export function HomePage() {
  const { navigate } = useRouter()
  const [q, setQ] = useState('')
  const featured = temples.filter((t) => t.featured)
  const lead = featured[0] ?? temples[0]
  const strip = featured.slice(1, 7)
  const regionCover = (slug: string) => temples.find((t) => t.regionSlug === slug && t.featured) ?? temples.find((t) => t.regionSlug === slug)

  return (
    <>
      {/* Full-bleed photo hero */}
      <section className="home-hero">
        <TempleImage src={lead.heroImage} alt={lead.name} priority aspect="hero" className="home-hero-img" />
        <div className="home-hero-shade" />
        <div className="home-hero-inner">
          <p className="hero-kicker">Asia slow living · Digital nomad · Sacred places</p>
          <h1 className="hero-title">Live slower<br /><em>somewhere in Asia.</em></h1>
          <p className="hero-sub">City guides for digital nomads and semi-retirement planners — monthly costs, neighbourhoods, coworking, gyms &amp; saunas, and the sacred places that keep a city honest.</p>
          <div className="hero-search">
            <ExploreFilters heading="Find a place" q={q} showClear={false} onDraft={setQ}
              onChange={(next) => { setQ(next.q ?? ''); navigate(routeForFilters(next)) }} />
          </div>
          <div className="hero-stats">
            <span><strong>{temples.length}</strong> places</span>
            <span><strong>{regions.length}</strong> regions</span>
            <span><strong>{religions.length}</strong> traditions</span>
            <Link to={{ name: 'temple', id: lead.id }} className="hero-lead-link">{lead.name} →</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="section-head"><h2>Slow-living cities</h2><Link to={{ name: 'slow-living' }}>All city guides →</Link></div>
        <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((c) => (
            <Link key={c.slug} to={{ name: 'city', slug: c.slug }} className="group bg-paper p-7 no-underline hover:bg-[#fffaf0]">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cinnabar">{c.country}</p>
              <h3 className="mt-2 font-display text-3xl group-hover:underline">{c.name}</h3>
              <p className="mt-2 text-ink-soft">{c.hook}</p>
              <p className="mt-4 text-sm text-ink-muted">US${c.monthlyUsd[0].toLocaleString()}–US${c.monthlyUsd[1].toLocaleString()} / month</p>
            </Link>))}
        </div>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          <Link to={{ name: 'calculator' }} className="font-medium">Cost &amp; semi-retirement calculator →</Link>
          <Link to={{ name: 'contribute' }} className="font-medium">Contribute a place →</Link>
        </div>
      </section>
      {/* Photo-first featured grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="section-head">
          <h2>Sacred places</h2>
          <Link to={{ name: 'explore' }}>View all {temples.length} places →</Link>
        </div>
        {strip[0] && <TempleCard temple={strip[0]} variant="featured" defer={false} />}
        <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-5">
          {strip.slice(1).map((t) => <TempleCard key={t.id} temple={t} />)}
        </div>
      </section>

      {/* Regions as photo tiles */}
      <section className="region-band">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="section-head section-head-light">
            <h2>By region</h2>
            <Link to={{ name: 'explore' }}>Explore →</Link>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-5">
            {regions.map((r) => {
              const cover = regionCover(r.slug)
              const count = temples.filter((t) => t.regionSlug === r.slug).length
              return (
                <Link key={r.slug} to={{ name: 'region', slug: r.slug }} className="photo-card region-tile group">
                  {cover && <TempleImage src={cover.heroImage} alt="" aspect="photo" className="photo-card-img" />}
                  <div className="card-overlay">
                    <h3 className="card-title">{r.label}</h3>
                    <p className="card-meta">{count} places</p>
                  </div>
                </Link>
              )
            })}
          </div>
          <div className="tradition-row">
            {religions.map((r) => (
              <Link key={r.slug} to={{ name: 'religion', slug: r.slug }} className="tradition-pill">{r.label}</Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="how-grid">
          {[
            ['Find', 'Search a place, region or tradition.'],
            ['Read', 'Hours, tickets, dress & etiquette in one guide.'],
            ['Go', 'Verify locally, arrive calm and respectful.'],
          ].map(([t, b], i) => (
            <div key={t} className="how-card">
              <span>0{i + 1}</span><h3>{t}</h3><p>{b}</p>
            </div>
          ))}
        </div>
        <div className="mt-10"><AdSlot label="Home mid-page" /></div>
      </section>
    </>
  )
}
