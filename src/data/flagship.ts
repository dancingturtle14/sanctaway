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
}
