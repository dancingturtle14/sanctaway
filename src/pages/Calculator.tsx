import { useMemo, useState } from 'react'
import { cities } from '../data/cities'
import { Link } from '../lib/router'

const fmt = (n: number) => `US$${Math.round(n).toLocaleString('en-US')}`

export function CalculatorPage() {
  const [citySlug, setCitySlug] = useState(cities[0].slug)
  const [rent, setRent] = useState(550)
  const [food, setFood] = useState(450)
  const [work, setWork] = useState(150)
  const [health, setHealth] = useState(120)
  const [fun, setFun] = useState(200)
  const [years, setYears] = useState(10)
  const [returnPct, setReturnPct] = useState(4)

  const city = cities.find((c) => c.slug === citySlug) ?? cities[0]
  const monthly = rent + food + work + health + fun
  const { target, monthlySave } = useMemo(() => {
    const annual = monthly * 12
    const target = annual / 0.04
    const r = returnPct / 100 / 12
    const n = years * 12
    const monthlySave = r > 0 ? (target * r) / (Math.pow(1 + r, n) - 1) : target / n
    return { target, monthlySave }
  }, [monthly, years, returnPct])

  const field = (
    label: string,
    value: number,
    set: (n: number) => void,
    min: number,
    max: number,
    step = 10,
  ) => (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">{label}</span>
      <span className="mt-1 flex items-center gap-3">
        <input type="range" min={min} max={max} step={step} value={value}
          onChange={(e) => set(Number(e.target.value))} className="w-full accent-[#9c3b2e]" />
        <strong className="w-24 text-right font-display text-xl">{fmt(value)}</strong>
      </span>
    </label>
  )

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <p className="flagship-kicker">Free tool · Slow living</p>
      <h1 className="mt-4 font-display text-5xl leading-[1.05] sm:text-6xl">
        What does a slower life cost?
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-ink-soft">
        Pick a city, shape a monthly budget, and see the savings target behind it — the same
        arithmetic behind a semi-retirement-at-45 plan, without the spreadsheet.
      </p>

      <div className="mt-10 grid gap-10 border border-line bg-[#fffaf0] p-7 sm:p-10 lg:grid-cols-2">
        <div className="space-y-6">
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">City</span>
            <select value={citySlug} onChange={(e) => {
              const next = cities.find((c) => c.slug === e.target.value)
              setCitySlug(e.target.value)
              if (next) setRent(Math.round((next.rentUsd[0] + next.rentUsd[1]) / 2))
            }} className="mt-2 w-full border border-line bg-paper px-3 py-2.5">
              {cities.map((c) => <option key={c.slug} value={c.slug}>{c.name}, {c.country}</option>)}
            </select>
          </label>
          {field('Rent / month', rent, setRent, 150, 2500)}
          {field('Food / month', food, setFood, 150, 1500)}
          {field('Coworking + gym / sauna', work, setWork, 0, 600)}
          {field('Health cover', health, setHealth, 0, 600)}
          {field('Travel & fun', fun, setFun, 0, 1500)}
          {field('Years to save', years, setYears, 1, 30, 1)}
          {field('Assumed return % / year', returnPct, setReturnPct, 0, 10, 1)}
        </div>
        <div className="border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
            {city.name} planning range
          </p>
          <p className="mt-1 text-ink-soft">{fmt(city.monthlyUsd[0])}–{fmt(city.monthlyUsd[1])} / month</p>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">Your monthly budget</p>
          <p className="font-display text-5xl">{fmt(monthly)}</p>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
            Savings target at a 4% withdrawal rate
          </p>
          <p className="font-display text-5xl">{fmt(target)}</p>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
            To reach it in {years} years at {returnPct}% assumed return
          </p>
          <p className="font-display text-4xl">{fmt(monthlySave)} <span className="text-xl text-ink-muted">/ month</span></p>
        </div>
      </div>

      <div className="mt-10 max-w-2xl space-y-4 text-ink-soft">
        <h2 className="font-display text-3xl text-ink">How to read this</h2>
        <p>
          The 4% rule is a planning shorthand, not a promise: it assumes a diversified portfolio
          and flexible spending. Inflation, tax, healthcare, currency moves and visa costs can
          change the picture a lot, especially across borders.
        </p>
        <p>
          City ranges are December 2026 planning estimates for a comfortable single person.
          This tool is education, not financial advice.
        </p>
        <p>
          <Link to={{ name: 'city', slug: city.slug }} className="font-medium">Read the {city.name} guide →</Link>
          {' · '}
          <Link to={{ name: 'slow-living' }} className="font-medium">Compare all slow-living cities →</Link>
        </p>
      </div>
    </div>
  )
}
