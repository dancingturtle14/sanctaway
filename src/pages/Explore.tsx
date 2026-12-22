import { useEffect, useMemo, useState } from 'react'
import { AdSlot } from '../components/AdSlot'
import { ExploreFilters } from '../components/ExploreFilters'
import { TempleCard } from '../components/TempleCard'
import { routeForFilters, type PlaceFilters } from '../lib/exploreFilters'
import { useRouter } from '../lib/router'
import { filterTemples, regionLabel, religionLabel, temples } from '../lib/temples'
import { flagship } from '../data/flagship'
import { Link } from '../lib/router'

export function ExplorePage({
  initialQ,
  initialRegion,
  initialReligion,
  heading,
  intro,
}: {
  initialQ?: string
  initialRegion?: string
  initialReligion?: string
  heading?: string
  intro?: string
}) {
  const { navigate } = useRouter()
  const [q, setQ] = useState(initialQ ?? '')
  const region = initialRegion
  const religion = initialReligion

  useEffect(() => {
    setQ(initialQ ?? '')
  }, [initialQ, initialRegion, initialReligion])

  const results = useMemo(
    () => filterTemples({ q, region, religion }),
    [q, region, religion],
  )

  function applyFilters(next: PlaceFilters) {
    setQ(next.q ?? '')
    navigate(routeForFilters(next))
  }

  // Hub editorial for tradition hubs. Buddhist and Christian kept search
  // impressions in GSC Dec 2026 while temple pages fell; Islamic, Hindu,
  // Shinto and Taoist are the next largest hubs with checked flagships.
  // Concentrated internal links to
  // flagship intent pages, not an even spread across every card.
  const hubEditorial: Record<string, string[]> = {
    buddhist: [
      'Buddhist sacred places range from working monasteries and pilgrimage temples to ancient cave shrines, and visitor rules differ at each one: some are free and open from dawn, others sell timed tickets, close for ceremonies, or ask visitors to cover shoulders and knees and remove shoes before entering a hall.',
      'Start with the checked visitor guides below for opening hours, tickets, dress code and how to get there, then use the directory to browse every Buddhist place on SanctaWay. Hours and admission change, so each guide links its official source and shows when it was last checked.',
    ],
    christian: [
      'Christian sacred places on SanctaWay include cathedrals, basilicas, monasteries and pilgrimage churches. Many are free to enter for worship but ticket sightseeing separately, pause visitor access during services, or require modest dress — the practical details matter more than the headline name.',
      'Start with the checked visitor guides below for opening hours, tickets, dress code and how to get there, then use the directory to browse every Christian place on SanctaWay. Hours and admission change, so each guide links its official source and shows when it was last checked.',
    ],
    islamic: [
      'Islamic sacred places on SanctaWay range from working mosques that pause sightseeing around the five daily prayers — especially Friday midday — to historic palace and tomb complexes that run on timed tickets. Visitor entrances, routes and dress checks are usually separate from worshipper gates, and modest clothing covering shoulders, arms and legs is the baseline; women are commonly asked to cover their hair inside a prayer hall.',
      'Start with the checked visitor guides below for opening hours, visitor passes, dress code and how to get there, then use the directory to browse every Islamic place on SanctaWay. Prayer times shift through the year, so each guide links its official source and shows when it was last checked.',
    ],
    hindu: [
      'Hindu sacred places on SanctaWay include living temples where worship comes before sightseeing, and ancient temple complexes visited as archaeological parks. Expect to remove shoes before inner areas, dress modestly with shoulders and knees covered, and follow each site on photography — inner sanctums are often off-limits to cameras even where courtyards are not.',
      'Start with the checked visitor guides below for opening hours, tickets, dress code and how to get there, then use the directory to browse every Hindu place on SanctaWay. Festival days change access and crowds, so each guide links its official source and shows when it was last checked.',
    ],
    shinto: [
      'Shinto shrines on SanctaWay are open, living places of worship rather than ticketed monuments: grounds are usually entered freely, while inner halls and treasure houses keep their own hours. Walk to the side of the approach rather than its centre, bow lightly at the torii, rinse hands at the purification basin if you pray, and keep photography discreet around ceremonies.',
      'Start with the checked visitor guides below for opening hours, dress code and how to get there, then use the directory to browse every Shinto place on SanctaWay. Shrine festivals change crowds and access, so each guide links its official source and shows when it was last checked.',
    ],
    taoist: [
      'Taoist temples on SanctaWay are mostly working neighbourhood temples, busy with incense, fortune-stick shaking and festival days rather than sightseeing queues. Entry is usually free, dress modestly, ask before photographing worshippers, and give people praying at an altar clear space — the ritual in front of you is the point of the place.',
      'Start with the checked visitor guides below for opening hours, etiquette and how to get there, then use the directory to browse every Taoist place on SanctaWay. Hours change on festival days, so each guide links its official source and shows when it was last checked.',
    ],
  }

  // Region hub editorial, starting with the four regions with the most
  // checked flagships (Europe 17, East Asia 16, Southeast Asia 13,
  // South Asia 6), then Middle East, Americas and Africa (Lalibela,
  // Hassan II Mosque and Karnak checked 22 Dec 2026).
  // Same pattern as tradition hubs: practical guidance, then concentrated
  // links to flagship intent pages. No hours or prices asserted here.
  const regionEditorial: Record<string, string[]> = {
    europe: [
      'Sacred places in Europe on SanctaWay are mostly working cathedrals, abbeys and pilgrimage churches alongside a smaller number of ancient and Islamic monuments. Many are free to enter for worship but ticket sightseeing, towers and cloisters separately, pause visitor routes during services, and enforce modest dress at the door — shorts and bare shoulders are the usual reason visitors are turned away.',
      'Start with the checked visitor guides below for opening hours, tickets, dress code and how to get there, then use the directory to browse every European place on SanctaWay. Timed-entry slots at the famous sites sell out well ahead in summer, so each guide links its official source and shows when it was last checked.',
    ],
    'east-asia': [
      'Sacred places in East Asia on SanctaWay mix open Shinto shrine grounds, Buddhist temple complexes and working Taoist neighbourhood temples. Shrine grounds are usually entered freely while inner halls keep their own hours; Buddhist halls ask for shoes off and quiet photography, and Taoist temples are busiest around incense and fortune-stick rituals rather than sightseeing.',
      'Start with the checked visitor guides below for opening hours, tickets, dress code and how to get there, then use the directory to browse every East Asian place on SanctaWay. Festival days and cherry-blossom or autumn-foliage peaks change crowds sharply, so each guide links its official source and shows when it was last checked.',
    ],
    'southeast-asia': [
      'Sacred places in Southeast Asia on SanctaWay range from living Buddhist and Hindu temples to vast ancient complexes visited as archaeological parks. Expect modest dress with shoulders and knees covered, shoes off before inner areas, and heat that makes early morning the sensible visiting window at the outdoor sites; sunrise is also when the famous complexes are at their quietest.',
      'Start with the checked visitor guides below for opening hours, tickets, dress code and how to get there, then use the directory to browse every Southeast Asian place on SanctaWay. Monsoon season and festival days change access, so each guide links its official source and shows when it was last checked.',
    ],
    'south-asia': [
      'Sacred places in South Asia on SanctaWay include living Hindu, Buddhist, Sikh and Islamic pilgrimage sites where worship comes before sightseeing. Shoes come off well before inner areas, heads are covered at Sikh and many Islamic sites, and photography rules tighten sharply near sanctums even where courtyards allow cameras.',
      'Start with the checked visitor guides below for opening hours, tickets, dress code and how to get there, then use the directory to browse every South Asian place on SanctaWay. Festival calendars move access and crowds from week to week, so each guide links its official source and shows when it was last checked.',
    ],
    'middle-east': [
      'Sacred places in the Middle East on SanctaWay sit at the crossroads of Islam, Christianity and Judaism, alongside ancient landscapes such as Petra. Working mosques pause sightseeing around the five daily prayers — especially Friday midday — and check modest dress at visitor entrances; in Jerusalem, the Western Wall keeps gendered prayer sections and a no-photography rule on Shabbat, while the Church of the Holy Sepulchre is free to enter but asks visitors to yield to processions.',
      'Start with the checked visitor guides below for opening hours, visitor passes, dress code and how to get there, then use the directory to browse every Middle Eastern place on SanctaWay. Prayer times, Shabbat and feast days move access through the year, so each guide links its official source and shows when it was last checked.',
    ],
    americas: [
      'Sacred places in the Americas on SanctaWay pair living Catholic basilicas and pilgrimage sanctuaries with pre-Columbian archaeological sites such as Machu Picchu and Chichén Itzá. The famous ancient sites run on timed circuits and official tickets — stay on your circuit, never climb banned stones or pyramids, and expect the name on the ticket to be checked against ID — while basilicas remain places of worship first, with sightseeing pausing around services.',
      'Start with the checked visitor guides below for opening hours, tickets, dress code and how to get there, then use the directory to browse every place in the Americas on SanctaWay. Dry-season and equinox crowds change availability sharply, so each guide links its official source and shows when it was last checked.',
    ],
    africa: [
      'Sacred places in Africa on SanctaWay range from living Orthodox rock churches and working mosques to pharaonic temple precincts visited as archaeological sites. The rules differ sharply by place: Lalibela asks for modest dress, shoes off and silence around liturgy; Hassan II Mosque admits visitors only on its foundation guided circuit with dress checked at the door; Karnak runs on a Ministry ticket, marked routes and no climbing, with midday heat as the main opponent.',
      'Start with the checked visitor guides below for opening hours, tickets, dress code and how to get there, then use the directory to browse every African place on SanctaWay. Prayer times, feast days and seasonal heat move access through the year, so each guide links its official source and shows when it was last checked.',
    ],
  }
  const editorial =
    religion && hubEditorial[religion]
      ? hubEditorial[religion]
      : region && regionEditorial[region]
        ? regionEditorial[region]
        : null
  const hubStart = editorial
    ? temples
        .filter(
          (t) =>
            flagship[t.id] &&
            (religion
              ? t.religionSlugs.includes(religion)
              : t.regionSlug === region),
        )
        .slice(0, 6)
    : []

  const title =
    heading ??
    (region
      ? `Sacred places in ${regionLabel(region)}`
      : religion
        ? `${religionLabel(religion)} places of worship`
        : 'Explore sacred places')

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="explore-hero">
        <p className="text-[0.7rem] font-semibold uppercase text-cinnabar">Directory</p>
        <h1 className="mt-3 font-display text-4xl text-balance sm:text-5xl">{title}</h1>
        <p className="mt-4 text-pretty text-ink-soft">
          {intro ??
            'Hours, dress, etiquette & directions — one guide per place.'}
        </p>
      </header>

      {editorial ? (
        <section className="mt-8 max-w-3xl space-y-4" aria-label={`${religion ? religionLabel(religion) : regionLabel(region ?? '')} visitor guidance`}>
          {editorial.map((para) => (
            <p key={para.slice(0, 48)} className="text-pretty text-ink-soft">{para}</p>
          ))}
          <h2 className="font-display text-2xl">Start with these visitor guides</h2>
          <ul className="space-y-2">
            {hubStart.map((t) => (
              <li key={t.id}>
                <Link to={{ name: 'temple', id: t.id, chapter: 'visit' }} className="font-semibold text-cinnabar">
                  {t.shortName} opening hours and tickets
                </Link>
                <span className="text-ink-soft"> — {t.location}. </span>
                <Link to={{ name: 'temple', id: t.id, chapter: 'etiquette' }} className="font-semibold text-cinnabar">
                  Dress code
                </Link>
                <span className="text-ink-soft"> · </span>
                <Link to={{ name: 'temple', id: t.id, chapter: 'getting-there' }} className="font-semibold text-cinnabar">
                  How to get there
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <ExploreFilters
        className="mt-8"
        q={q}
        region={region}
        religion={religion}
        onChange={applyFilters}
      />

      <p className="mt-8 text-sm text-ink-muted">
        <span className="tabular-nums font-medium text-ink">{results.length}</span> place
        {results.length === 1 ? '' : 's'}
      </p>

      {results.length === 0 ? (
        <div className="mt-8 border border-line bg-paper p-10 text-center">
          <p className="font-display text-2xl">No places match</p>
          <p className="mt-2 text-ink-soft">Clear filters or try another search term.</p>
          <button
            type="button"
            className="mt-5 bg-ink px-4 py-2 text-sm font-semibold text-paper"
            onClick={() => {
              setQ('')
              navigate({ name: 'explore' })
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-5">
          {results.map((t, i) => (
            <TempleCard key={t.id} temple={t} defer={i > 5} />
          ))}
        </div>
      )}

      <div className="mt-12">
        <AdSlot label="Directory" />
      </div>
    </div>
  )
}
