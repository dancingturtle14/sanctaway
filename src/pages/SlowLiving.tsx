import { Breadcrumb } from '../components/Breadcrumb'
import { cities, getCity } from '../data/cities'
import { Link } from '../lib/router'
import { NotFoundPage } from './NotFound'

const money = (n: number) => `US$${n.toLocaleString('en-US')}`

export function SlowLivingPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <p className="flagship-kicker">Asia slow living · Digital nomad · Semi-retirement</p>
      <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] sm:text-6xl">
        Live slower, somewhere in Asia.
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-ink-soft">
        SanctaWay is becoming a field guide to Asia&apos;s slow-living cities — what a month
        actually costs, where to live, where to work, train, sauna and swim, and which sacred
        places keep a city honest. Written from a Hong Konger&apos;s plan to semi-retire at 45.
      </p>
      <p className="mt-4 max-w-2xl text-sm text-ink-muted">
        Costs are December 2026 planning ranges for a comfortable single person, not quotes.
        Rents, visas and prices move — verify before you commit. Last checked 30 December 2026.
      </p>

      <div className="mt-12 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {cities.map((c, i) => (
          <Link
            key={c.slug}
            to={{ name: 'city', slug: c.slug }}
            className="group bg-paper p-7 no-underline transition-colors hover:bg-[#fffaf0]"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cinnabar">
              No. {String(i + 1).padStart(2, '0')} · {c.country}
            </p>
            <h2 className="mt-3 font-display text-3xl group-hover:underline">{c.name}</h2>
            <p className="mt-3 text-pretty text-ink-soft">{c.hook}</p>
            <p className="mt-5 text-sm text-ink-muted">
              {money(c.monthlyUsd[0])}–{money(c.monthlyUsd[1])} / month · rent {money(c.rentUsd[0])}–
              {money(c.rentUsd[1])}
            </p>
            <p className="mt-2 text-sm font-medium text-ink">Read the guide →</p>
          </Link>
        ))}
      </div>

      <section className="mt-14 grid gap-8 border-t border-line pt-10 md:grid-cols-3">
        {[
          ['Run your numbers', 'Compare a city budget against your savings target with the free calculator.', { name: 'calculator' as const }, 'Open the calculator →'],
          ['Contribute a place', 'Know a sauna, coworking space or quiet temple we should cover? Send it in — every submission is editor-reviewed before it appears.', { name: 'contribute' as const }, 'Submit a place →'],
          ['Sacred places', 'Our original atlas of temples, churches, mosques and shrines remains, now as one column of the slow-living life.', { name: 'explore' as const }, 'Browse sacred places →'],
        ].map(([t, b, to, label]) => (
          <div key={t as string}>
            <h2 className="font-display text-2xl">{t as string}</h2>
            <p className="mt-2 text-ink-soft">{b as string}</p>
            <Link to={to as never} className="mt-3 inline-block font-medium">{label as string}</Link>
          </div>
        ))}
      </section>
    </div>
  )
}

export function CityPage({ slug }: { slug: string }) {
  const c = getCity(slug)
  if (!c) return <NotFoundPage />
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <Breadcrumb items={[{ label: 'Home', to: { name: 'home' } }, { label: 'Slow Living', to: { name: 'slow-living' } }, { label: c.name }]} />
      <p className="flagship-kicker mt-10">{c.country} · Slow-living guide</p>
      <h1 className="mt-4 font-display text-5xl leading-[1.05] sm:text-6xl">{c.name}</h1>
      <p className="mt-6 font-display text-2xl italic leading-snug text-ink-soft">{c.hook}</p>

      <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line lg:grid-cols-4">
        {[
          ['Monthly budget', `${money(c.monthlyUsd[0])}–${money(c.monthlyUsd[1])}`],
          ['Typical rent', `${money(c.rentUsd[0])}–${money(c.rentUsd[1])}`],
          ['Best for', c.bestFor],
          ['Last checked', '30 Dec 2026'],
        ].map(([k, v]) => (
          <div key={k} className="bg-[#fffaf0] p-5">
            <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">{k}</dt>
            <dd className="mt-2 font-medium text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-sm text-ink-muted">
        Planning ranges for a comfortable single person (rent, food, coworking/gym, local
        transport, health cover excluded). Not a quote — verify current prices locally.
      </p>

      <h2 className="mt-12 font-display text-3xl">Where to live</h2>
      <ul className="mt-4 space-y-2 text-ink-soft">
        {c.neighbourhoods.map((n) => <li key={n}>— {n}</li>)}
      </ul>

      <h2 className="mt-12 font-display text-3xl">Working from here</h2>
      <p className="mt-4 text-ink-soft">{c.nomad}</p>

      <h2 className="mt-12 font-display text-3xl">Visas &amp; staying longer</h2>
      <p className="mt-4 text-ink-soft">{c.visaNote}</p>
      <p className="mt-3 text-sm text-ink-muted">
        This is general information, not immigration, tax or legal advice. Rules change; confirm
        with official sources or a qualified adviser.
      </p>

      <h2 className="mt-12 font-display text-3xl">The honest downside</h2>
      <p className="mt-4 text-ink-soft">{c.watchOut}</p>

      <aside className="mt-12 border border-line bg-[#fffaf0] p-7">
        <p className="flagship-kicker">Sacred anchor</p>
        <h2 className="mt-2 font-display text-2xl">{c.sacredName}</h2>
        <p className="mt-2 text-ink-soft">
          Every slow-living city needs one place that slows you down on purpose. Start here.
        </p>
        <Link to={{ name: 'temple', id: c.sacredId }} className="mt-3 inline-block font-medium">
          Visit guide →
        </Link>
      </aside>

      <p className="mt-10 text-ink-soft">
        <Link to={{ name: 'calculator' }} className="font-medium">Run {c.name} through the cost calculator →</Link>
        {' · '}
        <Link to={{ name: 'contribute' }} className="font-medium">Know this city? Contribute an update →</Link>
      </p>
    </article>
  )
}
