import { useEffect } from 'react'
import { chapterLabelFor } from './fushimi-i18n'
import { TEMPLE_CHAPTERS } from './chapters'
import { getFushimiI18n } from './fushimi-i18n'
import { getSensoJiI18n, sensoJiChapterLabelFor } from './senso-ji-i18n'
import { getMeijiShrineI18n, meijiChapterLabelFor } from './meiji-shrine-i18n'
import { getUluwatuI18n, uluwatuChapterLabelFor } from './uluwatu-i18n'
import { getIstiqlalI18n, istiqlalChapterLabelFor } from './istiqlal-i18n'
import { getWatArunI18n, watArunChapterLabelFor } from './wat-arun-i18n'
import { getTemple, regionLabel, religionLabel } from './temples'
import type { Locale, Route, TempleChapter } from '../types'
import { fushimiSeoFromRoute } from './fushimi-seo'
import { sensoJiSeoFromRoute } from './senso-ji-seo'
import { meijiShrineSeoFromRoute } from './meiji-shrine-seo'
import { uluwatuSeoFromRoute } from './uluwatu-seo'
import { istiqlalMosqueSeoFromRoute } from './istiqlal-mosque-seo'
import { watArunSeoFromRoute } from './wat-arun-seo'
import { flagship } from '../data/flagship'
import { getCity } from '../data/cities'

const BRAND = 'SanctaWay'
const HOME_TITLE = 'SanctaWay — Asia slow living, digital nomad & sacred places'
const HOME_DESC =
  'SanctaWay — Asia slow-living and digital-nomad city guides: monthly costs, neighbourhoods, coworking, gyms and saunas, plus sacred-place visit guides.'

function clip(text: string, max = 160): string {
  const t = text.replace(/\s+/g, ' ').trim()
  if (t.length <= max) return t
  const cut = t.slice(0, max - 1)
  const sp = cut.lastIndexOf(' ')
  return `${(sp > 80 ? cut.slice(0, sp) : cut).trimEnd()}…`
}

/** Set meta description in client HTML. */
function setMetaDescription(content: string) {
  let el = document.querySelector('meta[name="description"]')
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('name', 'description')
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/** Apply document title + meta description (client-side SPA). */
export function setDocumentMeta(title: string, description: string, keywords?: string[], robots?: string) {
  document.title = title
  setMetaDescription(description)
  const robotsEl = document.querySelector('meta[name="robots"]')
  if (robots) {
    const el = robotsEl ?? document.createElement('meta')
    el.setAttribute('name', 'robots')
    el.setAttribute('content', robots)
    if (!robotsEl) document.head.appendChild(el)
  } else if (robotsEl) {
    robotsEl.remove()
  }
  if (keywords && keywords.length > 0) {
    let el = document.querySelector('meta[name="keywords"]')
    if (!el) {
      el = document.createElement('meta')
      el.setAttribute('name', 'keywords')
      document.head.appendChild(el)
    }
    el.setAttribute('content', keywords.join(', '))
  } else {
    const existing = document.querySelector('meta[name="keywords"]')
    if (existing) existing.remove()
  }
}

/** Client hook: set document title + meta description on mount / navigate. */
export function useDocumentMeta(title: string, description: string, keywords?: string[], robots?: string) {
  const keywordKey = keywords?.join(', ') ?? ''
  useEffect(() => {
    setDocumentMeta(title, description, keywords, robots)
  }, [title, description, keywordKey, robots])
}

/**
 * Thin templated chapters stay live for readers but out of the index
 * (15 Dec 2026 consolidation): English notes pages for every place
 * (median ~31 words), plus etiquette/best-time for non-flagship places
 * (median ~34/~58 words). Flagship etiquette/best-time and all localised
 * chapters remain indexable. Sitemap must match: see prerender-html tests.
 */
export function robotsForRoute(route: Route): string | undefined {
  if (route.name !== 'temple' || route.locale) return undefined
  const chapter = route.chapter ?? 'overview'
  if (chapter === 'notes') return 'noindex,follow'
  if ((chapter === 'etiquette' || chapter === 'best-time') && !flagship[route.id]) {
    return 'noindex,follow'
  }
  return undefined
}

function chapterLabel(chapter: TempleChapter, locale?: Locale, templeId?: string): string {
  if (locale) {
    if (templeId === 'senso-ji') return sensoJiChapterLabelFor(chapter, locale)
    if (templeId === 'meiji-shrine') return meijiChapterLabelFor(chapter, locale)
    if (templeId === 'uluwatu') return uluwatuChapterLabelFor(chapter, locale)
    if (templeId === 'istiqlal-mosque') return istiqlalChapterLabelFor(chapter, locale)
    if (templeId === 'wat-arun') return watArunChapterLabelFor(chapter, locale)
    return chapterLabelFor(chapter, locale)
  }
  return TEMPLE_CHAPTERS.find((c) => c.id === chapter)?.label ?? chapter
}

export function metaForRoute(
  route: Route,
): { title: string; description: string } & { keywords?: string[]; robots?: string } {
  const meta = metaForRouteInner(route)
  const robots = robotsForRoute(route)
  return robots ? { ...meta, robots } : meta
}

function metaForRouteInner(route: Route): { title: string; description: string } & { keywords?: string[] } {
  // Check if this is a Fushimi Inari route via the new lookup
  const fushimi = fushimiSeoFromRoute(route)

  if (fushimi) {
    // Fushimi Inari: return exact pack values, NO clipping
    return {
      title: fushimi.title,
      description: fushimi.meta,
      keywords: fushimi.keywords,
    }
  }

  // Check if this is a Sensō-ji route via the new lookup
  const senso = sensoJiSeoFromRoute(route)
  if (senso) {
    // Sensō-ji: return exact pack values, NO clipping
    return {
      title: senso.title,
      description: senso.meta,
      keywords: senso.keywords,
    }
  }

  // Check if this is a Meiji Shrine route via the new lookup
  const meiji = meijiShrineSeoFromRoute(route)
  if (meiji) {
    // Meiji Shrine: return exact pack values, NO clipping
    return {
      title: meiji.title,
      description: meiji.meta,
      keywords: meiji.keywords,
    }
  }

  // Check if this is a Uluwatu route via the new lookup
  const uluwatu = uluwatuSeoFromRoute(route)
  if (uluwatu) {
    // Uluwatu: return exact pack values, NO clipping
    return {
      title: uluwatu.title,
      description: uluwatu.meta,
      keywords: uluwatu.keywords,
    }
  }

  // Check if this is an Istiqlal Mosque route via the new lookup
  const istiqlal = istiqlalMosqueSeoFromRoute(route)
  if (istiqlal) {
    // Istiqlal Mosque: return exact pack values, NO clipping
    return {
      title: istiqlal.title,
      description: istiqlal.meta,
      keywords: istiqlal.keywords,
    }
  }

  const watArun = watArunSeoFromRoute(route)
  if (watArun) {
    return {
      title: watArun.title,
      description: watArun.meta,
      keywords: watArun.keywords,
    }
  }

  switch (route.name) {
    case 'home':
      return { title: HOME_TITLE, description: HOME_DESC }
    case 'explore':
      return {
        title: `Sacred Places Visitor Guides: Temples, Churches, Mosques & Shrines | ${BRAND}`,
        description: clip(
          'Search and filter temples, churches, mosques, shrines, and pilgrimage sites. Every entry opens a full visit guide.',
        ),
      }
    case 'slow-living':
      return { title: `Asia Slow Living & Digital Nomad City Guides | ${BRAND}`,
        description: clip('Monthly costs, neighbourhoods, coworking, gyms and saunas in Da Nang, Chiang Mai, Penang, Bali, Bangkok and Taipei — for digital nomads and semi-retirement planners.') }
    case 'city': {
      const c = getCity(route.slug)
      return c ? { title: `${c.name} Slow Living Guide: Cost, Neighbourhoods & Nomad Life | ${BRAND}`,
        description: clip(`${c.hook} Monthly budget US$${c.monthlyUsd[0]}–${c.monthlyUsd[1]}, where to live, working remotely, visas and the honest downside.`) }
        : { title: HOME_TITLE, description: HOME_DESC }
    }
    case 'calculator':
      return { title: `Asia Cost of Living & Semi-Retirement Calculator | ${BRAND}`,
        description: clip('Free calculator: shape a monthly slow-living budget in six Asian cities and see the savings target behind semi-retirement.') }
    case 'contribute':
      return { title: `Contribute a Place — Community Submissions | ${BRAND}`,
        description: clip('Share a slow-living city tip, coworking space, sauna or sacred place. Every SanctaWay community submission is editor-reviewed before publication.') }
    case 'about':
      return {
        title: `About SanctaWay: Asia Slow Living & Sacred Places | ${BRAND}`,
        description: clip(
          'SanctaWay is an informational visit-guide atlas for sacred places worldwide — practical hours, dress, etiquette, and routes. Verify before visit.',
        ),
      }
    case 'region': {
      const label = regionLabel(route.slug)
      return {
        title: `Sacred Places in ${label}: Temple & Shrine Visitor Guides | ${BRAND}`,
        description: clip(
          `Visit guides for key temples, shrines, and houses of worship across ${label}.`,
        ),
      }
    }
    case 'religion': {
      const label = religionLabel(route.slug)
      return {
        title: `${label} Sacred Places: Visitor Guides, Hours & Etiquette | ${BRAND}`,
        description: clip(
          `Browse ${label.toLowerCase()} sacred sites with practical visit guidance on SanctaWay.`,
        ),
      }
    }
    case 'temple-tour': {
      if (route.id === 'fushimi-inari') {
        if (route.locale) {
          const i18n = getFushimiI18n(route.locale)
          return {
            title: i18n.tour.documentTitle,
            description: clip(i18n.tour.lede),
          }
        }
        return {
          title: `On foot · Fushimi Inari Taisha — ${BRAND}`,
          description: clip(
            'Stop-by-step walk at Fushimi Inari Taisha, from Inari Station to the Yotsutsuji turnaround. The summit loop stays optional.',
          ),
        }
      }
      if (route.id === 'senso-ji') {
        if (route.locale) {
          const i18n = getSensoJiI18n(route.locale)
          return {
            title: i18n.tour.documentTitle,
            description: clip(i18n.tour.lede),
          }
        }
        return {
          title: `On foot · Sensō-ji — ${BRAND}`,
          description: clip(
            'Stop-by-step walk at Sensō-ji in Asakusa, from Kaminarimon along Nakamise to the Hondo and the five-storied pagoda.',
          ),
        }
      }
      if (route.id === 'meiji-shrine') {
        if (route.locale) {
          const i18n = getMeijiShrineI18n(route.locale)
          return {
            title: i18n.tour.documentTitle,
            description: clip(i18n.tour.lede),
          }
        }
        return {
          title: `On foot · Meiji Jingū — ${BRAND}`,
          description: clip(
            'Stop-by-step walk at Meiji Jingū, from the Harajuku entrance along Minami-sandō to the main shrine, with the Inner Garden as a paid last stop.',
          ),
        }
      }
      if (route.id === 'uluwatu') {
        if (route.locale) {
          const i18n = getUluwatuI18n(route.locale)
          return {
            title: i18n.tour.documentTitle,
            description: clip(i18n.tour.lede),
          }
        }
        return {
          title: `On foot · Pura Luhur Uluwatu — ${BRAND}`,
          description: clip(
            'Stop-by-step walk at Pura Luhur Uluwatu, Bali, from the main gate along cliffside pathways to the Kecak amphitheatre.',
          ),
        }
      }
      if (route.id === 'istiqlal-mosque') {
        if (route.locale) {
          const i18n = getIstiqlalI18n(route.locale)
          return {
            title: i18n.tour.documentTitle,
            description: clip(i18n.tour.lede),
          }
        }
        return {
          title: `On foot · Istiqlal Mosque — ${BRAND}`,
          description: clip(
            'Stop-by-step walk at Istiqlal Mosque in Jakarta, from the main gate along upper hallways to the inner courtyard.',
          ),
        }
      }
      if (route.id === 'wat-arun') {
        if (route.locale) {
          const i18n = getWatArunI18n(route.locale)
          return {
            title: i18n.tour.documentTitle,
            description: clip(i18n.tour.lede),
          }
        }
        return {
          title: `On foot · Wat Arun — ${BRAND}`,
          description: clip(
            'Stop-by-step walk at Wat Arun, Bangkok, from the Tha Tien ferry to the central prang, porcelain mosaic, temple guardians, and ubosot.',
          ),
        }
      }
      return {
        title: `Page not found — ${BRAND}`,
        description: clip('That path is not on the SanctaWay atlas.'),
      }
    }
    case 'temple': {
      const chapter = route.chapter ?? 'overview'
      if (route.id === 'fushimi-inari' && route.locale) {
        const i18n = getFushimiI18n(route.locale)
        if (chapter === 'overview') {
          return { title: i18n.title, description: clip(i18n.meta || i18n.summary) }
        }
        const label = chapterLabel(chapter, route.locale)
        return {
          title: `${label} · ${i18n.h1} — ${BRAND}`,
          description: clip(`${label}. ${i18n.meta || i18n.summary}`),
        }
      }
      if (route.id === 'senso-ji' && route.locale) {
        const i18n = getSensoJiI18n(route.locale)
        if (chapter === 'overview') {
          return { title: i18n.title, description: clip(i18n.meta || i18n.summary) }
        }
        const label = chapterLabel(chapter, route.locale, 'senso-ji')
        return {
          title: `${label} · ${i18n.h1} — ${BRAND}`,
          description: clip(`${label}. ${i18n.meta || i18n.summary}`),
        }
      }
      if (route.id === 'meiji-shrine' && route.locale) {
        const i18n = getMeijiShrineI18n(route.locale)
        if (chapter === 'overview') {
          return { title: i18n.title, description: clip(i18n.meta || i18n.summary) }
        }
        const label = chapterLabel(chapter, route.locale, 'meiji-shrine')
        return {
          title: `${label} · ${i18n.h1} — ${BRAND}`,
          description: clip(`${label}. ${i18n.meta || i18n.summary}`),
        }
      }
      if (route.id === 'uluwatu' && route.locale) {
        const i18n = getUluwatuI18n(route.locale)
        if (chapter === 'overview') {
          return { title: i18n.title, description: clip(i18n.meta || i18n.summary) }
        }
        const label = chapterLabel(chapter, route.locale, 'uluwatu')
        return {
          title: `${label} · ${i18n.h1} — ${BRAND}`,
          description: clip(`${label}. ${i18n.meta || i18n.summary}`),
        }
      }
      if (route.id === 'istiqlal-mosque' && route.locale) {
        const i18n = getIstiqlalI18n(route.locale)
        if (chapter === 'overview') {
          return { title: i18n.title, description: clip(i18n.meta || i18n.summary) }
        }
        const label = chapterLabel(chapter, route.locale, 'istiqlal-mosque')
        return {
          title: `${label} · ${i18n.h1} — ${BRAND}`,
          description: clip(`${label}. ${i18n.meta || i18n.summary}`),
        }
      }
      if (route.id === 'wat-arun' && route.locale) {
        const i18n = getWatArunI18n(route.locale)
        if (chapter === 'overview') {
          return { title: i18n.title, description: clip(i18n.meta || i18n.summary) }
        }
        const label = chapterLabel(chapter, route.locale, 'wat-arun')
        return {
          title: `${label} · ${i18n.h1} — ${BRAND}`,
          description: clip(`${label}. ${i18n.meta || i18n.summary}`),
        }
      }
      const temple = getTemple(route.id)
      if (!temple) {
        return {
          title: `Place not found — ${BRAND}`,
          description: clip('This place was not found in the SanctaWay atlas.'),
        }
      }
      const place = temple.shortName || temple.name
      const where = temple.location ? ` in ${temple.location}` : ''
      const visit = temple.quickFacts?.typicalVisit
        ? ` Typical visit: ${temple.quickFacts.typicalVisit}.`
        : ''
      if (chapter === 'overview') {
        return {
          title: `${place} Visitor Guide: Opening Hours, Tickets, Dress Code & How to Get There | ${BRAND}`,
          description: clip(
            `Plan your visit to ${place}${where}: opening hours, tickets, dress code, etiquette and how to get there.${visit} ${temple.summary}`,
          ),
        }
      }
      const intent: Record<string, { title: string; desc: string }> = {
        visit: {
          title: `${place} Opening Hours & Tickets: Visitor Guide | ${BRAND}`,
          desc: `Opening hours, ticket prices, dress code and practical tips for visiting ${place}${where}.${visit}`,
        },
        etiquette: {
          title: `${place} Dress Code & Etiquette: What to Wear and Do | ${BRAND}`,
          desc: `Dress code, photography rules and respectful behaviour at ${place}${where} — what visitors should wear, do and avoid.`,
        },
        'getting-there': {
          title: `How to Get to ${place}: Transport & Directions | ${BRAND}`,
          desc: `How to get to ${place}${where} by public transport, taxi and on foot, with the nearest stops and journey tips.`,
        },
        'best-time': {
          title: `Best Time to Visit ${place}: Seasons, Crowds & Hours | ${BRAND}`,
          desc: `When to visit ${place}${where}: best season, quietest hours, crowd patterns and weather to plan around.`,
        },
        notes: {
          title: `${place} Visitor Notes: Tips Before You Go | ${BRAND}`,
          desc: `Practical visitor notes for ${place}${where}: what to check before you go, common mistakes and local tips.`,
        },
      }
      const meta = intent[chapter]
      if (meta) return { title: meta.title, description: clip(`${meta.desc} ${temple.summary}`) }
      const label = chapterLabel(chapter)
      return {
        title: `${label} · ${place} — ${BRAND}`,
        description: clip(`${label} guide for ${place}. ${temple.summary}`),
      }
    }
    default:
      return {
        title: `Page not found — ${BRAND}`,
        description: clip('The page you requested was not found on SanctaWay.'),
      }
  }
}