export type Flagship = {
  lastChecked: string
  factBox: [string, string][]
  faqs: [string, string][]
  sources: [string, string][]
}

// Flagship visitor guides, checked 13 Dec 2026. Every fact below is drawn
// from the place's existing SanctaWay content and its official sources;
// hours and prices change, so each answer points back to the official page.
export const flagship: Record<string, Flagship> = {
  'angkor-wat': {
    lastChecked: '13 December 2026',
    factBox: [
      ['Founded', 'Early 12th century, under King Suryavarman II'],
      ['UNESCO', 'Angkor, inscribed 1992'],
      ['Typical visit', '3–5 hours for Angkor Wat alone'],
      ['Tickets', 'Official Angkor Enterprise park passes only'],
      ['Dress', 'Cover shoulders and knees'],
    ],
    faqs: [
      ['Where do I buy Angkor tickets?', 'Only from Angkor Enterprise — its website, app, counters or kiosks. Passes sold elsewhere, including hotel photocopies, are not valid for the main park.'],
      ['How long do I need at Angkor Wat?', 'Plan 3–5 hours for Angkor Wat itself, a full day for a small-circuit trio, and use a multi-day pass for the grand circuit and outlying temples.'],
      ['What should I wear?', 'Cover shoulders and knees, wear sturdy shoes for uneven laterite and steep stairs, and carry more water than you think you need — heat is the main challenge.'],
      ['Can I watch sunrise at Angkor Wat?', 'Yes, but your pass must already be valid and you should arrive early for security checks and the walk to the reflecting pools. Confirm current temple hours on the official pass pages first.'],
    ],
    sources: [
      ['Angkor Enterprise — official park passes', 'https://www.angkorenterprise.gov.kh/en'],
      ['UNESCO — Angkor', 'https://whc.unesco.org/en/list/668/'],
    ],
  },
  borobudur: {
    lastChecked: '13 December 2026',
    factBox: [
      ['Founded', '8th–9th century, Sailendra dynasty'],
      ['UNESCO', 'Borobudur Temple Compounds, inscribed 1991'],
      ['Typical visit', '2–3 hours on site'],
      ['Tickets', 'Timed official structure tickets; book ahead'],
      ['Dress', 'Modest clothing; provided sandals on the structure'],
    ],
    faqs: [
      ['Do I need to book Borobudur tickets in advance?', 'Yes — structure access is timed and quota-limited, and slots sell out. Book through the official park ticket site and arrive 30–45 minutes before your slot.'],
      ['What is the difference between grounds and structure tickets?', 'Grounds-only products do not include climbing the monument. Read exactly what your ticket includes before paying.'],
      ['How long does a visit take?', 'Allow 2–4 hours on site including queues, or half a day with transfers from Yogyakarta.'],
      ['What should I wear?', 'Modest clothing covering knees and shoulders as required, plus a sun hat and water. Wear the provided sandals on the structure and stay on open terraces.'],
    ],
    sources: [
      ['Borobudur Park — official tickets', 'https://ticket.borobudurpark.com/en/borobudur-temple/'],
      ['UNESCO — Borobudur Temple Compounds', 'https://whc.unesco.org/en/list/592/'],
    ],
  },
  'meiji-shrine': {
    lastChecked: '13 December 2026',
    factBox: [
      ['Enshrined', '1920 — Emperor Meiji and Empress Shōken'],
      ['Entry', 'Main precinct free of charge'],
      ['Hours', 'Every day, sunrise to sunset (monthly times vary)'],
      ['Typical visit', 'About 1 hour; ~2 hours with Inner Garden and Museum'],
      ['Good to know', 'No luggage storage inside the grounds'],
    ],
    faqs: [
      ['Is Meiji Shrine free to enter?', 'Yes. The official visit page states the shrine is open every day throughout the year, free of charge. The Inner Garden and Museum charge separate fees.'],
      ['What are the opening hours?', 'The precinct opens at sunrise and closes at sunset, so clock times shift month by month. Check the official monthly table before early or late plans.'],
      ['How long should I allow?', 'About one hour for the shrine itself, and around two hours if you add the Inner Garden and the Meiji Jingū Museum.'],
      ['Can I take photos?', 'Not at the main sanctuary prayer line or the amulet office. Elsewhere, preserve the dignity of the place, stay on the paths, and do not collect anything from the forest.'],
    ],
    sources: [
      ['Meiji Jingū — official visit page', 'https://www.meijijingu.jp/en/visit/'],
      ['Meiji Jingū — opening hours', 'https://www.meijijingu.jp/en/opening/'],
    ],
  },
  'wat-arun': {
    lastChecked: '13 December 2026',
    factBox: [
      ['Founded', 'Ayutthaya period; originally Wat Chaeng'],
      ['Status', 'First-class royal temple, working monastery'],
      ['Hours', 'Official listings differ — confirm on the day'],
      ['Tickets', 'Gate fee; official listings differ, confirm at the gate'],
      ['Dress', 'No shorts, sleeveless tops, open shoulders or flip-flops'],
    ],
    faqs: [
      ['What are Wat Arun opening hours?', 'Official listings do not agree: several print daily 08:00–18:00, others 08:00–17:30. Confirm the closing time on site on the day of your visit.'],
      ['How much is entry?', 'Official sources still differ between 100 and 200 baht for foreign visitors, with Thai nationals described as free on government pages. Confirm the current figure at the gate; there is no official advance booking page.'],
      ['How do I get there?', 'Take the express boat to Tha Tien pier, then the cross-river ferry to Wat Arun. Beware of anyone claiming the temple is closed and redirecting you elsewhere.'],
      ['What should I wear?', 'Dress respectfully: no shorts, sleeveless tops, open shoulders or flip-flops.'],
    ],
    sources: [
      ['Tourism Authority of Thailand — Wat Arun listing', 'https://www.thailandtourismdirectory.go.th/en/attraction/220'],
      ['TAT Japan — Wat Arun', 'https://www.thailandtravel.jp/wat-arun/'],
    ],
  },
  'hagia-sophia': {
    lastChecked: '13 December 2026',
    factBox: [
      ['Built', '537 CE, under Emperor Justinian I'],
      ['UNESCO', 'Historic Areas of Istanbul, inscribed 1985'],
      ['Typical visit', '1–2 hours including queues'],
      ['Tickets', 'Paid visitor gallery route; worship access separate'],
      ['Dress', 'Shoulders and knees covered; headscarf for women in mosque areas'],
    ],
    faqs: [
      ['Can tourists visit Hagia Sophia?', 'Yes, via the paid visitor gallery route. Worship access is separate — use the correct entrance and plan around prayer times, especially Friday midday.'],
      ['How long does the visit take?', 'Allow 45–90 minutes for the galleries plus security queue time.'],
      ['What should I wear?', 'Cover shoulders and knees; women should bring a headscarf for mosque areas. Bringing your own avoids dress-check delays.'],
      ['Is the Museum Pass valid?', 'The Museum Pass İstanbul is usually not accepted for the visitor gallery area. Buy from official booths and confirm the current price there.'],
    ],
    sources: [
      ['Hagia Sophia — official museum portal', 'https://muze.gen.tr/muze-detay/ayasofya'],
      ['UNESCO — Historic Areas of Istanbul', 'https://whc.unesco.org/en/list/356/'],
    ],
  },
  'fushimi-inari': {
    lastChecked: '13 December 2026',
    factBox: [
      ['Founded', 'Traditionally 711; present forms evolved over centuries'],
      ['Dedicated to', 'Inari Ōkami — agriculture and prosperity'],
      ['Typical visit', '1–3 hours to Yotsutsuji; half day for the summit loop'],
      ['Tickets', 'No general admission ticket listed on official pages'],
      ['Getting there', 'JR Inari Station is right next to the shrine'],
    ],
    faqs: [
      ['Do I need a ticket for Fushimi Inari?', 'Official visitor pages list no general admission ticket. Amulets, ema, goshuin and private prayer are paid separately — ignore anyone selling entry tickets outside the station.'],
      ['How long does the climb take?', 'Allow 45–90 minutes for the lower gates, 2–3 hours including Yotsutsuji, and half a day for a full summit circuit with rests.'],
      ['When is it quietest?', 'Start by around 7:00am for quieter torii paths; midday in high season is shoulder-to-shoulder in the lower tunnels.'],
      ['What should I wear?', 'Modest, hike-ready clothing and shoes with grip. The route after the first torii tunnels is stone steps and dirt mountain paths, not a flat courtyard.'],
    ],
    sources: [
      ['Fushimi Inari Taisha — official access', 'https://inari.jp/en/access/'],
      ['Fushimi Inari Taisha — visitor requests', 'https://inari.jp/en/request/'],
    ],
  },
  'senso-ji': {
    lastChecked: '13 December 2026',
    factBox: [
      ['Founded', 'Traditionally 645 CE, around a Kannon image'],
      ['Main hall hours', '06:00–17:00 Apr–Sep; 06:30–17:00 Oct–Mar'],
      ['Typical visit', '1–2 hours for gates, main hall and grounds'],
      ['Tickets', 'No general admission ticket listed on official pages'],
      ['Evening', 'Grounds lit from sunset until around 23:00'],
    ],
    faqs: [
      ['Is Sensō-ji free to enter?', 'Official visitor pages list no general admission ticket. Prayer talismans and memorial offerings are separate offerings, not a gate fee.'],
      ['What are the main hall hours?', 'The Hondo opens 06:00–17:00 from April to September and 06:30–17:00 from October to March. The grounds stay lit until around 23:00.'],
      ['How long should I allow?', 'One to two hours for the gates, main hall and grounds, longer if you browse Nakamise or return for the evening lighting.'],
      ['When is Nakamise quietest?', 'Arrive at dawn or after dinner for thinner crowds, and keep clear of the incense cauldron and prayer lines when photographing.'],
    ],
    sources: [
      ['Sensō-ji — official visit page', 'https://www.senso-ji.jp/visit/'],
    ],
  },
  'taj-mahal': {
    lastChecked: '13 December 2026',
    factBox: [
      ['Commissioned', '1632 by Shah Jahan; completed mid-17th century'],
      ['UNESCO', 'Taj Mahal, World Heritage listed'],
      ['Typical visit', '2–4 hours including security and gardens'],
      ['Closed', 'Fridays, for general viewing'],
      ['Tickets', 'Official ASI / government channels only'],
    ],
    faqs: [
      ['Where do I buy Taj Mahal tickets?', 'Use the official Taj Mahal and ASI government channels only. Fake ticket websites are a known risk — never buy from random reseller sites.'],
      ['Is the Taj Mahal closed on Fridays?', 'Yes, general viewing closes on Fridays for worship. Plan a sunrise visit on an open day instead.'],
      ['What are the opening hours?', 'On open days, roughly 30 minutes before sunrise to 30 minutes before sunset. Night viewing is a separate, limited product — check the official pages.'],
      ['Which gate should I use?', 'Enter via the East or West gate; the South gate is exit-only. Travel light, as large bags go to the cloakroom after security screening.'],
    ],
    sources: [
      ['Taj Mahal — official ticketing (ASI)', 'https://www.tajmahal.gov.in/ticketing.aspx'],
    ],
  },
  uluwatu: {
    lastChecked: '13 December 2026',
    factBox: [
      ['Setting', 'Limestone cliff about 70 metres above the Indian Ocean'],
      ['Hours', 'Daily 07:00–19:00 WITA on the temple visitor page'],
      ['Typical visit', 'About 1–2 hours; more with sunset or Kecak'],
      ['Dress', 'Sarong and sash provided with the temple ticket'],
      ['Kecak', 'Separate ticket; performance 18:00–19:00 daily'],
    ],
    faqs: [
      ['What are Uluwatu Temple opening hours?', 'The temple visitor page gives daily 07:00–19:00 WITA. A conflicting official tourism list prints 09:00–19:00, so confirm on the day.'],
      ['Does the temple ticket include the Kecak dance?', 'No. The temple ticket covers the precinct only; Kecak and parking are paid separately. Arrive before 17:00 if you want both the precinct and the 18:00 show.'],
      ['What should I wear?', 'Wear the sarong and sash provided at the entrance, with modest clothing underneath covering shoulders and knees.'],
      ['What about the monkeys?', 'Keep loose items secured, do not feed or tease the macaques, and tell temple staff if something is taken rather than chasing it.'],
    ],
    sources: [
      ['Uluwatu Temple — official visitor page', 'https://uluwatutemple.id/uluwatu-temple'],
    ],
  },
  'istiqlal-mosque': {
    lastChecked: '13 December 2026',
    factBox: [
      ['Role', 'National mosque of Indonesia, in Central Jakarta'],
      ['Inaugurated', '22 February 1978'],
      ['Entry', 'No admission fee to enter the mosque'],
      ['Dress', 'Modest dress; head covering for women; shoes removed'],
      ['Good to know', 'Tourist hours can differ from prayer times'],
    ],
    faqs: [
      ['Is Istiqlal Mosque free to enter?', 'Yes — there is no admission fee to enter the mosque. Group and tourist registration runs through the official Visit Istiqlal channels, which are not a ticket shop.'],
      ['When should tourists visit?', 'The mosque is open daily, but tourist visiting hours can differ from prayer and religious events. Confirm timing on the day and avoid Friday midday congregational prayer for a quieter walk.'],
      ['What should I wear?', 'Modest dress covering the aurat; women wear a head covering such as a jilbab or selendang. Bring your own covering and wear shoes that slip off easily.'],
      ['How long does a visit take?', 'No official visit-length figure is published, so plan loosely and treat time on site as flexible rather than scheduled.'],
    ],
    sources: [
      ['Istiqlal Mosque — official site', 'https://www.istiqlal.id/'],
      ['Visit Istiqlal — tourist registration', 'https://turis.istiqlal.id/'],
    ],
  },
  potala: {
    lastChecked: '13 December 2026',
    factBox: [
      ['Founded', '17th century in its present form, 5th Dalai Lama era'],
      ['UNESCO', 'Historic Ensemble of the Potala Palace, inscribed 1994'],
      ['Typical visit', '1–2 hours, timed entry'],
      ['Closed', 'Mondays, except national statutory holidays'],
      ['Permits', 'Foreign visitors need a Tibet Travel Permit via a licensed agency'],
    ],
    faqs: [
      ['Can I just turn up at the Potala Palace?', 'No — treat it as a booked, permit-linked visit. Tickets are timed and real-name, and foreign visitors usually receive them through a licensed Tibet agency with the tour.'],
      ['When is the Potala Palace closed?', 'Typically on Mondays, except national statutory holidays. Hours shift by season, so verify current notices before planning.'],
      ['How long does the visit take?', 'About 1–2 hours inside on the booked route, with strict timing. Allow acclimatisation days in Lhasa first — there are many stairs at high altitude.'],
      ['What should I bring?', 'The same passport used for booking, modest layers, sturdy shoes, and sun and wind protection. Drink water and climb slowly.'],
    ],
    sources: [
      ['UNESCO — Historic Ensemble of the Potala Palace', 'https://whc.unesco.org/en/list/707/'],
    ],
  },
  'notre-dame': {
    lastChecked: '13 December 2026',
    factBox: [
      ['Founded', '1163 onward, on the Île de la Cité'],
      ['UNESCO', 'Paris, Banks of the Seine, inscribed 1991'],
      ['Entry', 'Cathedral nave free; free timed reservation recommended'],
      ['Typical visit', '1–2 hours'],
      ['Tickets', 'Never buy cathedral tickets from street sellers'],
    ],
    faqs: [
      ['Is Notre-Dame free to enter?', 'Yes, the cathedral nave is free. Book the free timed reservation on the official site when busy; towers and Treasury are separate paid visits.'],
      ['Where do I reserve?', 'Only through the official cathedral reservation site or app. Third-party skip-the-line cathedral tickets are worthless.'],
      ['How long should I allow?', '45–90 minutes inside for a first visit, longer for a service, Treasury or Towers.'],
      ['What should I wear?', 'Modest clothing appropriate to a working cathedral, shoulders covered preferred, and comfortable shoes for stone floors and queues.'],
    ],
    sources: [
      ['Notre-Dame de Paris — official site', 'https://www.notredamedeparis.fr/'],
      ['Notre-Dame — official free reservations', 'https://resa.notredamedeparis.fr/'],
    ],
  },
  'wat-pho': {
    lastChecked: '13 December 2026',
    factBox: [
      ['Known for', 'The giant Reclining Buddha, next to the Grand Palace axis'],
      ['Typical visit', '1.5–3 hours; massage school separate'],
      ['Tickets', 'Paid gate admission via official watpho channels'],
      ['Dress', 'Cover shoulders and knees; shoes off in halls'],
      ['Good to know', 'Early morning beats tour-group peaks in the main hall'],
    ],
    faqs: [
      ['How long do I need at Wat Pho?', 'Allow 1.5–3 hours for the Reclining Buddha and a respectful grounds circuit. The massage school has separate queues and fees.'],
      ['Where do I check hours and tickets?', 'On the official watpho.com Plan Your Visit page on the day you go. Online booking can be intermittent, so do not rely on it alone.'],
      ['What should I wear?', 'Cover shoulders and knees, remove shoes in ordination halls, and skip beachwear.'],
      ['How do I get there?', 'River boat to Tha Tien pier then walk, or MRT/bus plus walk. Heat between halls is intense — carry water and take shade breaks.'],
    ],
    sources: [
      ['Wat Pho — official site', 'https://www.watpho.com/'],
    ],
  },
  shwedagon: {
    lastChecked: '13 December 2026',
    factBox: [
      ['Role', 'Myanmar national pagoda above Yangon'],
      ['Typical visit', '1.5–3 hours on the platform'],
      ['Tickets', 'Foreigner admission at temple entrances'],
      ['Dress', 'Modest clothing; barefoot on the platform'],
      ['Good to know', 'Dawn and evening illumination are the classic windows'],
    ],
    faqs: [
      ['Where do I buy Shwedagon tickets?', 'At the temple entrances through Board of Trustees channels. Tickets are generally not a reliable casual online purchase — check at the gate.'],
      ['What are the opening hours?', 'Commonly about 04:00–22:00 with last admission earlier; special lunar days may differ. Confirm at the gate.'],
      ['What should I wear?', 'Modest clothing covering shoulders and knees. Remove shoes and socks before the platform; marble can be hot and slippery when wet.'],
      ['How long should I allow?', '1.5–3 hours on the platform for the main stupa and planetary posts, plus Yangon traffic both ways.'],
    ],
    sources: [
      ['Myanmar Tourism — official visitor information', 'https://tourism.gov.mm/'],
    ],
  },
  'golden-temple': {
    lastChecked: '13 December 2026',
    factBox: [
      ['Role', 'Sikhism holiest gurdwara, in Amritsar'],
      ['Founded', 'Late 16th century sanctum'],
      ['Entry', 'Free to all; donations voluntary'],
      ['Typical visit', '2–4 hours'],
      ['Dress', 'Head covering required; shoes removed, feet washed'],
    ],
    faqs: [
      ['Is the Golden Temple free to enter?', 'Yes. There is no admission ticket and donations are voluntary. Ignore anyone selling VIP entry.'],
      ['What must I wear?', 'Modest clothing covering shoulders and knees, with a head covering for all genders inside the complex. Remove shoes and wash feet at the entrance.'],
      ['How long does a visit take?', '2–3 hours for the parikrama and sanctum queue, longer if you eat in or serve at the langar, which operates 24 hours.'],
      ['When is it calmest?', 'Early morning or evening light on the sarovar is calmer than midday heat. Carry your own light scarf in case free covers run out.'],
    ],
    sources: [
      ['SGPC — official Shiromani Gurdwara Parbandhak Committee', 'https://sgpc.net/'],
    ],
  },
}
