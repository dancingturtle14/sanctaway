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
    lastChecked: '23 December 2026',
    factBox: [
      ['Founded', 'Early 12th century, under King Suryavarman II'],
      ['UNESCO', 'Angkor, inscribed 1992'],
      ['Typical visit', '3–5 hours for Angkor Wat alone'],
      ['Tickets', 'Angkor Pass US$37 / 62 / 72 from Angkor Enterprise only; under-12s free'],
      ['Dress', 'Cover shoulders and knees'],
    ],
    faqs: [
      ['How much is the Angkor Pass and where do I buy it?', 'US$37 for one day, US$62 for three days within seven, US$72 for seven days within thirty, children under 12 free — only from Angkor Enterprise (website, app, kiosks, Road 60 ticket centre). A next-day pass bought after 16:45 also admits you that evening for sunset.'],
      ['How long do I need at Angkor Wat?', 'Plan 3–5 hours for Angkor Wat itself, a full day for a small-circuit trio, and use a multi-day pass for the grand circuit and outlying temples.'],
      ['What should I wear?', 'Cover shoulders and knees, wear sturdy shoes for uneven laterite and steep stairs, and carry more water than you think you need — heat is the main challenge.'],
      ['Can I watch sunrise at Angkor Wat?', 'Yes — park entry starts at 05:00. Buy the pass the afternoon before, leave Siem Reap around 04:30–05:00, and be at the reflecting pools before the sky colours. The upper Bakan level opens well after sunrise.'],
    ],
    sources: [
      ['Angkor Enterprise — official park passes', 'https://www.angkorenterprise.gov.kh/en'],
      ['UNESCO — Angkor', 'https://whc.unesco.org/en/list/668/'],
    ],
  },
  borobudur: {
    lastChecked: '24 December 2026',
    factBox: [
      ['Founded', '8th–9th century, Sailendra dynasty'],
      ['UNESCO', 'Borobudur Temple Compounds, inscribed 1991'],
      ['Typical visit', '2–3 hours on site'],
      ['Tickets', 'Temple Structure IDR 455,000 foreign adult (Dec 2026 listings); timed hourly slots 08:30–15:30'],
      ['Dress', 'Modest clothing; provided sandals on the structure'],
    ],
    faqs: [
      ['How much is the Borobudur ticket and do I book ahead?', 'The Temple Structure (climb-up) ticket is IDR 455,000 for foreign adults in December 2026 listings, including the guided climb and upanat sandals, in hourly slots from 08:30 to 15:30. Book days ahead on the official site — morning slots sell out — and arrive 30–45 minutes early. Child prices conflict between listings (IDR 305,000 vs 350,000), so trust the booking page for your date.'],
      ['What is the difference between grounds and structure tickets?', 'Grounds-only entry does not include climbing the monument, and in current listings that cheaper ticket is marked for domestic visitors. Foreign visitors should plan on the Temple Structure ticket; sunrise on the monument is a separate limited product, listed around IDR 1,000,000 with breakfast.'],
      ['How long does a visit take?', 'Allow 2–4 hours on site including queues, or half a day with transfers from Yogyakarta.'],
      ['What should I wear?', 'Modest clothing covering knees and shoulders as required, plus a sun hat and water. Wear the provided sandals on the structure and stay on open terraces.'],
    ],
    sources: [
      ['Borobudur Park — official tickets', 'https://ticket.borobudurpark.com/en/borobudur-temple/'],
      ['UNESCO — Borobudur Temple Compounds', 'https://whc.unesco.org/en/list/592/'],
    ],
  },
  'meiji-shrine': {
    lastChecked: '26 December 2026',
    factBox: [
      ['Entry', 'Free - no gate ticket, every day of the year'],
      ['Hours', 'Sunrise to sunset; Dec 06:40-16:00, Jan 06:40-16:20, Jun 05:00-18:30'],
      ['Inner Garden', '500 yen; 09:00-16:30 Mar-Oct, to 16:00 Nov-Feb'],
      ['Museum', '1,000 yen adults; 10:00-16:30, closed Thursdays'],
      ['Access', 'JR Yamanote Harajuku / Chiyoda Meiji-jingumae, then forest walk'],
    ],
    faqs: [
      ['Is Meiji Shrine free to enter?', 'Yes - the shrine and forest precinct are free every day, with no booking. Only the optional Inner Garden (500 yen) and Museum (1,000 yen adults) charge.'],
      ['What time does Meiji Shrine open and close?', 'Gates follow sunrise and sunset, so times move monthly: 06:40-16:00 in December, 06:40-16:20 in January, up to 05:00-18:30 in June. Check the official monthly table for your date.'],
      ['Is Meiji Shrine open on New Year?', 'Yes - it stays open through the night of 31 December into 1 January for hatsumode, with extended hours on 1-4 January. Expect very large crowds.'],
      ['How long should I allow?', 'About one hour for the shrine itself, around two hours adding the Inner Garden and Museum.'],
    ],
    sources: [
      ['Meiji Jingu - official visit page', 'https://www.meijijingu.jp/en/visit/'],
      ['Meiji Jingu - opening hours', 'https://www.meijijingu.jp/en/opening/'],
    ],
  },
  'wat-arun': {
    lastChecked: '26 December 2026',
    factBox: [
      ['Hours', 'Daily 08:00-18:00 (TAT listing, checked Dec 2026); older listings print 17:30 close'],
      ['Tickets', '200 baht foreign visitors at the gate (TAT); Thai nationals listed free; older listings print 100 baht'],
      ['Booking', 'No official advance booking - pay at the gate, bring cash'],
      ['Dress', 'No shorts, sleeveless tops, open shoulders or flip-flops'],
      ['Access', 'Express boat to Tha Tien pier, then cross-river ferry to Wat Arun'],
    ],
    faqs: [
      ['What are Wat Arun opening hours?', 'Daily 08:00-18:00 on the Tourism Authority of Thailand listing checked in December 2026. Some older official listings print a 17:30 close, so arrive well before 17:30 if climbing the prang matters to you.'],
      ['How much is Wat Arun entry?', '200 baht for foreign visitors at the gate per the TAT listing, with Thai nationals listed as free. Older official listings still show 100 baht, so bring cash and confirm the figure at the gate.'],
      ['Can I book Wat Arun tickets online?', 'There is no official advance booking page for gate entry - pay at the gate on arrival and ignore anyone claiming the temple is closed and redirecting you elsewhere.'],
      ['How do I get to Wat Arun?', 'Take the Chao Phraya express boat to Tha Tien pier, then the short cross-river ferry to Wat Arun, opposite Wat Pho.'],
    ],
    sources: [
      ['Tourism Authority of Thailand - Wat Arun listing', 'https://www.thailandtourismdirectory.go.th/en/attraction/220'],
      ['TAT Japan - Wat Arun', 'https://www.thailandtravel.jp/wat-arun/'],
    ],
  },
  'hagia-sophia': {
    lastChecked: '25 December 2026',
    factBox: [
      ['Foreign ticket', '25 euros, upper gallery only; under-8s free with ID'],
      ['Hours', 'Daily to 19:30, tickets to 19:00; winter from 09:00'],
      ['Friday', 'Visiting area closed about 12:00-14:00/14:30 for prayer'],
      ['Museum Pass', 'Not valid for the visitor gallery'],
      ['Booth', 'Opposite Fountain of Ahmed III, by Topkapi Imperial Gate'],
      ['Dress', 'Shoulders and knees covered; headscarf for women'],
    ],
    faqs: [
      ['How much is a Hagia Sophia ticket for foreigners?', '25 euros for the upper-gallery visitor route (December 2026, unchanged since 15 January 2024), charged in Turkish lira at the booth exchange rate. Children under 8 enter free with an adult showing ID. A roughly 50-euro combo adds the separate History and Experience Museum - ask for gallery-only if you do not want it.'],
      ['Can tourists enter the Hagia Sophia prayer floor?', 'No - foreign visitors use a separate entrance and the upper gallery, while the ground floor is reserved for worshippers, who enter free. Do not use the worshipper entrance as a tourist shortcut.'],
      ['What are Hagia Sophia opening hours?', 'The visitor gallery is open daily to 19:30 with ticket sales ending 19:00: from 09:00 in winter (1 October-1 April) and listed as 08:00 in summer on the Istanbul museums portal, though listings conflict on the summer start. There is no weekly closing day, but the visiting area closes about 12:00-14:00 on Fridays for congregational prayer, some listings to 14:30.'],
      ['Is the Museum Pass Istanbul valid at Hagia Sophia?', 'No - the Museum Pass Istanbul is not accepted for the visitor gallery. Buy at the booth opposite the Fountain of Ahmed III or online from the authorised DEM Museums seller; websites calling themselves official Hagia Sophia tickets are resellers.'],
      ['How do I get to Hagia Sophia?', 'T1 tram to Sultanahmet, then a few minutes walk to Ayasofya Square and the signed visitor approach. From Taksim take the funicular to Kabatas then the T1; tram plus walk usually beats taxis in Sultanahmet traffic.'],
    ],
    sources: [
      ['Hagia Sophia - Istanbul museums portal', 'https://muze.gen.tr/muze-detay/ayasofya'],
      ['UNESCO - Historic Areas of Istanbul', 'https://whc.unesco.org/en/list/356/'],
    ],
  },
  'fushimi-inari': {
    lastChecked: '25 December 2026',
    factBox: [
      ['Admission', 'Free - no ticket for shrine, torii or trails'],
      ['Hours', 'Grounds and trails open 24 hours, every day'],
      ['Counters', 'Amulets about 08:00-18:00; gokito prayer 08:30-16:30'],
      ['Hike', 'Yotsutsuji viewpoint 30-50 min up; summit loop 4 km / 2-3 hours'],
      ['Summit', 'Ichinomine, 233 m'],
      ['Access', 'JR Inari Station opposite entrance; 5 min from Kyoto Station'],
    ],
    faqs: [
      ['Is Fushimi Inari free?', 'Yes - there is no entrance fee and no admission ticket for the shrine, the Senbon torii tunnels or the Mount Inari trails. You pay only for optional items such as omamori amulets, ema, goshuin or private prayer. Ignore anyone selling entry tickets near the station.'],
      ['What are Fushimi Inari opening hours?', 'The grounds and trails never close - open 24 hours every day, with the lower paths lit at night. Counters keep daytime hours: amulet counter about 08:00-18:00 and formal gokito prayer 08:30-16:30. Above Yotsutsuji the trail is unlit, so do not start the summit loop after dark.'],
      ['How long does the Fushimi Inari hike take?', 'About 30-45 minutes for the main shrine and Senbon torii, roughly 1.5 hours return to the Yotsutsuji viewpoint (30-50 minutes up), and 2-3 hours for the full roughly 4 km loop to the 233 m Ichinomine summit, mostly on stone steps.'],
      ['How do I get to Fushimi Inari from Kyoto Station?', 'JR Nara Line local train two stops to Inari Station - about 5 minutes and 150 yen - with the shrine opposite the exit. Rapid trains skip Inari, so board a local. Keihan Fushimi-Inari Station is about 5 minutes on foot from the Gion or Osaka side.'],
      ['When is Fushimi Inari quietest?', 'Before about 07:00 or after 16:00. Crowds build from mid-morning and peak roughly 10:00-15:00, worst at weekends; beyond the Yotsutsuji viewpoint the paths thin out quickly.'],
    ],
    sources: [
      ['Fushimi Inari Taisha - official access', 'https://inari.jp/en/access/'],
      ['Fushimi Inari Taisha - visitor requests', 'https://inari.jp/en/request/'],
    ],
  },
  'senso-ji': {
    lastChecked: '26 December 2026',
    factBox: [
      ['Entry', 'Free - no ticket or booking for grounds or main hall'],
      ['Main hall hours', '06:00-17:00 Apr-Sep; 06:30-17:00 Oct-Mar'],
      ['Grounds', 'Open 24 hours; floodlit sunset to about 23:00'],
      ['Nakamise', 'About 250 m, 87 shops, roughly 09:00/10:00-17:00/18:00'],
      ['Access', 'Asakusa Station (Ginza / Asakusa / Tobu / Tsukuba Express)'],
    ],
    faqs: [
      ['Is Senso-ji free to enter?', 'Yes - grounds, gates, Nakamise street and the main hall are all free with no ticket or booking. Omikuji (100 yen), charms and goshuin are optional extras.'],
      ['What are Senso-ji opening hours?', 'The grounds never close. The main hall opens 06:00-17:00 April-September and 06:30-17:00 October-March, and the buildings are lit until about 23:00.'],
      ['When is Nakamise quietest?', 'Before 09:00 the street is quiet but most shops are shut; mid-morning to mid-afternoon is busiest. After dark the shutters are painted and crowds thin.'],
      ['How long should I allow?', 'One to two hours for gates, Nakamise and main hall; longer with shopping or an evening return for the lighting.'],
    ],
    sources: [
      ['Senso-ji - official visit page', 'https://www.senso-ji.jp/visit/'],
    ],
  },
  'taj-mahal': {
    lastChecked: '25 December 2026',
    factBox: [
      ['Closed', 'Every Friday, including night viewing'],
      ['Hours', '30 min before sunrise to 30 min before sunset'],
      ['Foreign ticket', 'Rs 1,100 counter / Rs 1,050 online'],
      ['Mausoleum interior', 'Plus Rs 200; under-15s free'],
      ['Night viewing', 'Full moon +/- 2 nights, Rs 750 foreign adult'],
      ['Gates', 'East (Shilpgram) calmer; South exit-only'],
    ],
    faqs: [
      ['How much is a Taj Mahal ticket for foreigners?', 'Rs 1,100 at the counter or Rs 1,050 online through the official ASI portal, plus Rs 200 to enter the main mausoleum - Rs 1,300 or Rs 1,250 in total. SAARC/BIMSTEC citizens pay Rs 540 and Indian citizens Rs 50, plus the same Rs 200 mausoleum add-on; children under 15 are free.'],
      ['Is the Taj Mahal closed on Fridays?', 'Yes - closed every Friday for general viewing while the mosque is used for prayers, and night viewing does not run on Fridays or during Ramzan. Mehtab Bagh across the river stays open for a distant dome view.'],
      ['What are the Taj Mahal opening hours?', 'Saturday to Thursday, 30 minutes before sunrise to 30 minutes before sunset. Ticket counters open one hour before sunrise and stop selling 45 minutes before sunset, so sunrise entry means arriving in the dark.'],
      ['Where do I buy Taj Mahal tickets safely?', 'Only through the ASI portal linked from tajmahal.gov.in (asi.paygov.org.in) or the East/West gate counters. Fake Taj ticket websites are a documented risk - never buy from lookalike reseller sites.'],
      ['How do I get from Delhi to the Taj Mahal?', 'The Gatimaan Express takes about 100 minutes from Delhi Hazrat Nizamuddin to Agra Cantt (no Friday service), then about 6 km by taxi to the gates. By road the Yamuna Expressway drive is roughly 3-4 hours; polluting vehicles stop at car parks such as Shilpgram, with battery buses covering the last stretch.'],
    ],
    sources: [
      ['Taj Mahal - official ticketing (ASI)', 'https://www.tajmahal.gov.in/ticketing.aspx'],
    ],
  },
  uluwatu: {
    lastChecked: '27 December 2026',
    factBox: [
      ['Setting', 'Limestone cliff about 70 metres above the Indian Ocean'],
      ['Hours', 'Daily 07:00–19:00 WITA on the temple visitor page'],
      ['Typical visit', 'About 1–2 hours; more with sunset or Kecak'],
      ['Dress', 'Sarong and sash provided with the temple ticket'],
      ['Tickets', 'International IDR 60,000 adult / 40,000 child incl. sarong; older official tables differ'],
      ['Kecak', 'Separate IDR 150,000 adult / 75,000 child 2-9; gate 16:00, show 18:00-19:00 daily'],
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
    lastChecked: '26 December 2026',
    factBox: [
      ['Entry', 'Free - no admission fee to enter the mosque'],
      ['Visitors', 'Non-Muslim visitors welcome outside prayer times; upper hallways and terraces, not the main prayer hall'],
      ['Hours', 'Open daily; no single official tourist timetable - access pauses around prayers, especially Friday midday'],
      ['Dress', 'Modest dress; head covering for women; shoes removed before entering'],
      ['Access', 'KRL Commuter Line to Juanda Station, or TransJakarta Halte Juanda / Halte Istiqlal'],
    ],
    faqs: [
      ['Is Istiqlal Mosque free to enter?', 'Yes - there is no admission fee to enter the mosque. Group and tourist registration runs through the official Visit Istiqlal channels, which are not a ticket shop.'],
      ['When should tourists visit Istiqlal?', 'Outside prayer times on a weekday morning is quietest. No single official tourist timetable is published, and access pauses around the five daily prayers and Friday congregational prayer, so confirm timing on the day.'],
      ['Can non-Muslims enter the main prayer hall?', 'No - non-Muslim visitors use the upper hallways, terraces and precinct, often with a guide, while the main hall belongs to worshippers.'],
      ['What should I wear at Istiqlal?', 'Modest dress covering the aurat; women wear a head covering such as a jilbab or selendang. Bring your own covering and wear shoes that slip off easily.'],
    ],
    sources: [
      ['Istiqlal Mosque - official site', 'https://www.istiqlal.id/'],
      ['Visit Istiqlal - tourist registration', 'https://turis.istiqlal.id/'],
    ],
  },
  potala: {
    lastChecked: '29 December 2026',
    factBox: [
      ['Hours', 'Tue-Sun; closed Mondays except statutory holidays. Nov-Apr opens 09:30 last entry 15:20; May-Oct 09:00 / 15:40'],
      ['Tickets', 'Free 15 Oct 2026-15 Mar 2027 with advance real-name booking; otherwise Route 1 CNY 200 peak / 100 off-season, Route 2 half'],
      ['Booking', 'Official WeChat mini-program only, no same-day or gate tickets; window reported 10 vs 15 days - book first day available'],
      ['Permits', 'Foreign visitors need a Tibet Travel Permit via a licensed agency, which normally books the ticket'],
      ['Arrival', 'South gate about 60 minutes before your slot for security (winter 2026-27 notice)'],
    ],
    faqs: [
      ['Is the Potala Palace free in winter 2026-27?', 'Entry is announced free from 15 October 2026 to 15 March 2027 under the Winter Tibet policy, but a real-name advance booking in the official WeChat mini-program is still required and there are no same-day tickets. Outside that window Route 1 is CNY 200 from May to October and CNY 100 from November to April, with Route 2 at half price.'],
      ['Can I just turn up at the Potala Palace?', 'No. There is no ticket window and no authorised third-party seller. Foreign visitors first need a Tibet Travel Permit from a licensed agency, which normally reserves the timed ticket for them. Sources conflict on how far ahead booking opens (10 days on the official ticket page, up to 15 days in the Tibet tourism summer guide), so book as soon as your date appears.'],
      ['When is the Potala Palace closed?', 'Every Monday except national statutory holidays, a rule restored on 21 September 2026. In winter (November to April) it opens at 09:30 with last entry 15:20; from May to October it opens 09:00 with last entry 15:40.'],
      ['How long does the visit take and what about altitude?', 'About 1-2 hours inside on the booked route, plus the security buffer - arrive at the south gate about an hour before your slot. Lhasa sits around 3,650 m with many stairs, so acclimatise for a night or two first and do not climb on arrival day. No photos, hats or sunglasses inside the halls.'],
    ],
    sources: [
      ['UNESCO - Historic Ensemble of the Potala Palace', 'https://whc.unesco.org/en/list/707/'],
      ['Tibet culture and tourism notices', 'https://wlt.xizang.gov.cn/'],
    ],
  },
  'notre-dame': {
    lastChecked: '26 December 2026',
    factBox: [
      ['Admission', 'Cathedral nave free; optional free timed slot, official site/app only'],
      ['Hours', 'Mon-Fri 07:50-19:00, Thu to 22:00; weekends 08:15-19:30'],
      ['Last entry', '30 minutes before closing'],
      ['Towers', '16 euros in Dec 2026 (18 from 1 Jan 2027), online timed slot only, 424 steps'],
      ['Treasury', '12 euros, desk inside, shorter hours than the cathedral'],
      ['Access', 'Metro 4 Cite, or RER B/C Saint-Michel-Notre-Dame'],
    ],
    faqs: [
      ['Is Notre-Dame free to enter?', 'Yes - the cathedral nave is free for everyone every day and there is no entry ticket to buy. An optional free timed slot on the official site or app, released only about two days ahead at most, shortens the queue; anyone selling cathedral entry or resold free slots is selling something worthless.'],
      ['What are Notre-Dame opening hours?', 'Monday-Friday 07:50-19:00, Thursday until 22:00, Saturday-Sunday 08:15-19:30, with last entry 30 minutes before closing (checked December 2026). Hours shift for solemnities and major services, so check the official site for your day.'],
      ['How much are the Notre-Dame towers?', '16 euros until 31 December 2026 and 18 euros from 1 January 2027, sold online only by the Centre des monuments nationaux for a timed slot - no on-site sales, and free entrants still need a booked slot. The climb is 424 steps and takes about 50 minutes; towers and cathedral slots do not include each other.'],
      ['How do I get to Notre-Dame?', 'Metro Line 4 to Cite is closest, on the Ile de la Cite itself; RER B/C to Saint-Michel-Notre-Dame is across the river with a short bridge walk to the parvis and its security check.'],
    ],
    sources: [
      ['Notre-Dame de Paris - official site', 'https://www.notredamedeparis.fr/'],
      ['Notre-Dame - official free reservations', 'https://resa.notredamedeparis.fr/'],
    ],
  },
  'wat-pho': {
    lastChecked: '23 December 2026',
    factBox: [
      ['Known for', 'The giant Reclining Buddha, just south of the Grand Palace walls'],
      ['Hours', 'Daily 08:00–19:30 on the official visit-plan page; older pages differ'],
      ['Tickets', '300 baht; children under 120 cm free; pay at the gate'],
      ['Typical visit', '1.5–3 hours; massage school separate'],
      ['Dress', 'Cover shoulders and knees; shoes off in halls'],
      ['Good to know', 'Early morning beats tour-group peaks in the main hall'],
    ],
    faqs: [
      ['How long do I need at Wat Pho?', 'Allow 1.5–3 hours for the Reclining Buddha and a respectful grounds circuit. The massage school has separate queues and fees.'],
      ['What are the hours and ticket price?', 'The temple visit-plan page lists daily 08:00–19:30 and 300 baht admission, with children under 120 cm free. Older pages showing 200 baht or an 18:00 close are out of date; pay at the gate and confirm on watpho.com on the day.'],
      ['What should I wear?', 'Cover shoulders and knees, remove shoes in ordination halls, and skip beachwear.'],
      ['How do I get there?', 'MRT Blue Line to Sanam Chai Exit 1, or Chao Phraya boat to Tha Tien pier, then walk. Order the riverside day by closing time: Grand Palace tickets stop 15:30, Wat Arun closes around 18:00, Wat Pho stays open to 19:30.'],
    ],
    sources: [
      ['Wat Pho — official site', 'https://www.watpho.com/'],
    ],
  },
  shwedagon: {
    lastChecked: '24 December 2026',
    factBox: [
      ['Role', 'Myanmar\'s most sacred Buddhist site, 99-metre gilded stupa in Yangon'],
      ['Hours', 'Daily 04:00-22:00 (restored June 2024)'],
      ['Tickets', 'Foreign fee in kyat at gate booths; nationals free'],
      ['Fee conflict', 'Board 20,000 kyat since Oct 2023; listings range 10,000-25,000'],
      ['Dress', 'Shoulders and knees covered; shoes and socks off'],
      ['Typical visit', '1.5-3 hours on the platform'],
    ],
    faqs: [
      ['How much does Shwedagon cost for foreigners?', 'Listings conflict: the Pagoda Board of Trustees raised the foreign fee to 20,000 kyat on 1 October 2023, many 2026 guides still quote 10,000 kyat, and one August 2026 listing gives 25,000. Carry 25,000 kyat cash and pay only at the official booths at the stairway tops. Myanmar nationals enter free.'],
      ['What are the opening hours?', 'Daily 04:00-22:00, restored in June 2024. Dawn and sunset-into-floodlights are the classic windows; midday marble is very hot on bare feet. Foreign ticket booths are reported from about 06:00-06:30.'],
      ['What should I wear?', 'Modest clothing covering shoulders and knees, with shoes and socks removed before the platform. A longyi or wrap can be rented at the gates for about 2,000 kyat reported. Walk the terrace clockwise.'],
      ['How do I get there?', 'Taxi or Grab from downtown Yangon to a named gate: north has the escalator, east is the traditional pilgrim stairway, south is quietest. Agree the return pickup gate in advance, and check your government\'s Myanmar travel advisory before planning.'],
    ],
    sources: [
      ['Myanmar Tourism — official visitor information', 'https://tourism.gov.mm/'],
    ],
  },
  'golden-temple': {
    lastChecked: '25 December 2026',
    factBox: [
      ['Role', 'Sikhism holiest gurdwara, Sri Harmandir Sahib, Amritsar'],
      ['Hours', 'Complex open 24 hours daily; sanctum routine seasonal'],
      ['Entry', 'Free for all; no ticket, booking or VIP queue'],
      ['Langar', 'Free vegetarian meal, tens of thousands served daily'],
      ['Dress', 'Head cover mandatory (free scarves); shoes and socks off'],
      ['Winter routine', 'Doors about 03:00, Palki in about 05:00, out about 21:45'],
    ],
    faqs: [
      ['Is the Golden Temple free to enter?', 'Yes, completely - no ticket, camera fee, foreigner rate or VIP queue, and donations are voluntary. Head scarves, shoe counters and the langar meal are also free. Anyone selling entry or queue-jumps is selling something that does not exist.'],
      ['What are the Golden Temple opening hours?', 'The complex is open 24 hours a day, every day. The inner sanctum follows a seasonal SGPC routine: in winter doors open around 03:00, the morning Palki Sahib carries the scripture in around 05:00 and the night Palki leaves around 21:45, with summer about an hour earlier. Confirm the current month with the SGPC.'],
      ['Do you have to cover your head at the Golden Temple?', 'Yes, everyone, men and women, for the whole complex. Free scarves are available at the entrances and caps or hats are not a substitute. Shoes and socks come off at the free jora ghar and feet are washed at the entrance channel.'],
      ['How do you get to the Golden Temple?', 'Amritsar Junction station is about 2 km away (auto or e-rickshaw 10-15 minutes; ask about the free SGPC shuttle). The airport is roughly 11-13 km, 25-40 minutes by taxi or app cab. Vehicles stop short of the pedestrian Heritage Street, so you walk the last stretch.'],
    ],
    sources: [
      ['SGPC - official Shiromani Gurdwara Parbandhak Committee', 'https://sgpc.net/'],
    ],
  },
  'sagrada-familia': {
    lastChecked: '26 December 2026',
    factBox: [
      ['Admission', '26 euros basilica + audio guide; 36 with a tower (Dec 2026)'],
      ['Free', 'Under-11s and disabled visitors'],
      ['Hours', 'Nov-Feb 09:00-18:00 Mon-Sat, Sun 10:30-18:00; summer weekdays to 20:00'],
      ['Short days', '25-26 Dec and 1/6 Jan: 09:00-14:00 only'],
      ['Tickets', 'Named, timed, online only on the official site/app; bring photo ID'],
      ['Access', 'Metro L2/L5 Sagrada Familia station'],
    ],
    faqs: [
      ['How much are Sagrada Familia tickets?', 'In December 2026: 26 euros for the basilica, museum and audio-guide app (under-30s/students 24, seniors 21, under-11s free), 30 with a guided tour, 36 with one tower, 40 with both. Buy only on sagradafamilia.org or the official app - tickets are named and timed, so bring matching photo ID.'],
      ['What are Sagrada Familia opening hours?', 'November-February Monday-Saturday 09:00-18:00 and Sunday 10:30-18:00; March/October weekdays to 19:00; April-September weekdays to 20:00; Saturdays always close 18:00. On 25-26 December and 1/6 January it opens only 09:00-14:00, and events can change hours.'],
      ['Can I climb the Sagrada Familia towers?', 'Yes, with the 36-euro ticket (one tower, Nativity or Passion): lift up, roughly 400 narrow steps down, no under-6s, and towers close in high winds. The 172.5 m Tower of Jesus Christ, completed in 2026, is not open to visitors and no opening date is announced.'],
      ['How do I get to the Sagrada Familia?', 'Metro L2 or L5 to Sagrada Familia station, a few minutes walk from the exits; allow 20-30 minutes from the Ramblas or Gothic Quarter, and arrive before your slot for security - late entry is frequently denied.'],
    ],
    sources: [
      ['Sagrada Familia - official tickets', 'https://sagradafamilia.org/en/tickets'],
      ['UNESCO - Works of Antoni Gaudi', 'https://whc.unesco.org/en/list/320/'],
    ],
  },
  'blue-mosque': {
    lastChecked: '26 December 2026',
    factBox: [
      ['Entry', 'Free - no ticket, booking or priority line'],
      ['Hours', '08:30-17:00 Oct-Mar; 08:30-19:00 Apr-Sep; last entry 30 min before close'],
      ['Prayer pauses', 'Closed to visitors around noon and afternoon prayers; entry stops 30 min before the call'],
      ['Friday', 'Visitors only from 14:30'],
      ['Dress', 'Shoulders and knees covered from the courtyard; headscarf for women; free loan coverings'],
      ['Access', 'T1 tram to Sultanahmet'],
    ],
    faqs: [
      ['Is the Blue Mosque free to enter?', 'Yes. Visitor entry is free with no ticket or timed slot - anyone selling Blue Mosque tickets is selling a guided tour around free access. Hagia Sophia across the square is the paid neighbour at 25 euros for foreign visitors.'],
      ['When can tourists visit?', '08:30-17:00 from October to March and 08:30-19:00 from April to September, last entry 30 minutes before closing, but visits pause around the noon and afternoon prayers - entry stops 30 minutes before the call and reopens about 15 minutes after. On Fridays visitors are admitted only from 14:30. Check Istanbul prayer times on the Diyanet calendar that morning.'],
      ['What should I wear?', 'Cover shoulders and knees from the courtyard onwards; women cover their hair. Remove shoes before the carpets. If you arrive underdressed, the cabin at the visitor entrance lends coverings free.'],
      ['How long should I allow?', 'Thirty to forty-five minutes inside, about an hour with the courtyard. Arrive at the 08:30 opening for the calmest visit, via the T1 tram to Sultanahmet.'],
    ],
    sources: [
      ['Blue Mosque - visit guidelines', 'https://bluemosque.tr/visit/'],
      ['Diyanet - Istanbul prayer times', 'https://namazvakitleri.diyanet.gov.tr/'],
      ['UNESCO - Historic Areas of Istanbul', 'https://whc.unesco.org/en/list/356/'],
    ],
  },
  'kiyomizu-dera': {
    lastChecked: '25 December 2026',
    factBox: [
      ['Hours', 'Daily 06:00-18:00; 18:30 in July-August'],
      ['Night viewing', 'Spring/mid-Aug/late-Nov to 21:30, last entry 21:00'],
      ['Admission', '500 yen adults, 200 yen school students, at the gate'],
      ['Booking', 'None - no advance tickets, even for night viewing'],
      ['Access', 'Bus 206/100 to Gojozaka + 10 min uphill'],
      ['Note', 'Jishu Shrine closed for restoration, no reopening date'],
    ],
    faqs: [
      ['How much is Kiyomizu-dera admission?', '500 yen for adults and 200 yen for elementary and junior high school students, paid at the gate (December 2026). Older blogs quoting 400 yen are out of date. Seasonal extras such as the Jojuin garden opening cost extra on top.'],
      ['Do I need to book Kiyomizu-dera tickets in advance?', 'No - there are no advance or online tickets for standard entry, and no reservation is needed even during the special night-viewing periods. You simply pay at the gate.'],
      ['What are Kiyomizu-dera opening hours?', 'It opens at 06:00 every day with no weekly closing day, closing at 18:00 for most of the year and 18:30 in July and August. Spring, mid-August and late-November night viewings extend closing to 21:30 with last entry at 21:00; dates change yearly.'],
      ['How do I get to Kiyomizu-dera from Kyoto Station?', 'City bus 206 or 100 to Gojozaka or Kiyomizu-michi, then about 10 minutes uphill. Alternatively Keihan Kiyomizu-Gojo station is about a 25-minute walk, which is more predictable when Higashiyama traffic stalls the buses.'],
      ['When is Kiyomizu-dera quietest?', 'Right at the 06:00 opening, before tour groups reach Higashiyama. Cherry blossom and autumn colour are the most beautiful and the most crowded by midday.'],
    ],
    sources: [
      ['Kiyomizu-dera - official site', 'https://www.kiyomizudera.or.jp/'],
      ['UNESCO - Historic Monuments of Ancient Kyoto', 'https://whc.unesco.org/en/list/688/'],
    ],
  },
  prambanan: {
    lastChecked: '24 December 2026',
    factBox: [
      ['Founded', '9th-century Central Javanese Hindu compounds'],
      ['UNESCO', 'Prambanan Temple Compounds, inscribed 1991'],
      ['Typical visit', '2–4 hours on the compound paths'],
      ['Tickets', 'Foreign IDR 400,000 adult / 250,000 child; main temples closed Mondays'],
      ['Dress', 'Modest clothing; footwear for gravel and uneven stone'],
    ],
    faqs: [
      ['How much is Prambanan and where do I buy tickets?', 'Foreign visitors pay IDR 400,000 per adult and IDR 250,000 per child (3–10), same every day in December 2026 operator listings; one ticket covers Prambanan, Lumbung, Bubrah, Sewu and the museum. Buy on ticket.injourneydestination.id or at the counter (06:30–17:00), never from street resellers.'],
      ['How long does a visit take?', 'Allow 2–4 hours for the main courts and Sewu, plus road time from Yogyakarta. Same-day Borobudur is possible only with separate tickets and enough energy for both.'],
      ['What should I wear?', 'Modest clothing covering shoulders and knees where possible, with comfortable footwear for gravel and uneven stone. Stay on marked paths and do not climb restricted candi.'],
      ['When is the best time to go — and what about Mondays?', 'Early morning, any day except Monday: the Shiva, Brahma and Vishnu temples close every Monday for maintenance while the park, courtyard and Sewu stay open. Grounds run 07:00–17:30; Ramayana Ballet evenings, when scheduled, are a separate ticket.'],
    ],
    sources: [
      ['Prambanan — official park ticketing', 'https://ticket.borobudurpark.com/'],
      ['UNESCO — Prambanan Temple Compounds', 'https://whc.unesco.org/en/list/642/'],
    ],
  },
  'batu-caves': {
    lastChecked: '24 December 2026',
    factBox: [
      ['Role', 'Living Murugan cave temple in Selangor'],
      ['The climb', '272 steps to the Temple Cave'],
      ['Entry', 'Temple Cave free; Ramayana Cave and Cave Villa about RM15 on site'],
      ['Hours', 'Complex about 06:00-21:00 daily; side caves shorter hours'],
      ['Dark Cave', 'Closed since January 2019, no reopening date'],
      ['Dress', 'Shoulders and knees covered, enforced at the stairs'],
    ],
    faqs: [
      ['Is Batu Caves free to enter?', 'The main Temple Cave at the top of the 272 steps is free, with no ticket or booking. Ramayana Cave and Cave Villa at the foot of the hill charge about RM15 (Cave Villa RM7 with MyKad); older RM5 listings for Ramayana Cave are out of date.'],
      ['Is the Dark Cave open?', 'No. Guided Dark Cave tours stopped in January 2019 and guides checked in late 2026 still report it closed with no reopening date. Ignore listings still advertising its old tour prices.'],
      ['How do I get there from Kuala Lumpur?', 'KTM Komuter from KL Sentral to Batu Caves station, the last stop beside the forecourt: 30-40 minutes, RM2.60 cash or about RM2.30 by Touch n Go. Frequency was reduced for track works through end-December 2026, so check the KTMB timetable. Grab or taxi takes 30-45 minutes.'],
      ['When should I go?', 'Before 09:00 on a weekday for a cooler climb and thinner queues. Thaipusam is an extreme pilgrimage peak. Cover shoulders and knees, secure belongings, and do not feed the monkeys.'],
    ],
    sources: [
      ['Tourism Malaysia — official visitor information', 'https://www.tourism.gov.my/'],
    ],
  },
  'todai-ji': {
    lastChecked: '26 December 2026',
    factBox: [
      ['Great Buddha Hall', '800 yen adults, 400 yen ages 6-12, cash only at the hall'],
      ['Hours', '07:30-17:30 Apr-Oct; 08:00-17:00 Nov-Mar'],
      ['Hall + Museum', 'Joint ticket 1,200 yen adults / 600 yen ages 6-12'],
      ['Other halls', 'Hokke-do and Kaidan-do 800 yen each, 08:30-16:00'],
      ['Access', 'Kintetsu Nara Station, 20-30 min walk through Nara Park or loop bus'],
    ],
    faqs: [
      ['How much is Todai-ji admission?', 'The Great Buddha Hall is 800 yen for adults and 400 yen for ages 6-12, cash only at the hall. Hokke-do, Kaidan-do and the Museum charge 800 yen each separately; a joint Hall + Museum ticket is 1,200 yen. Nara Park itself is free.'],
      ['What are Todai-ji opening hours?', 'The Great Buddha Hall opens 07:30-17:30 April-October and 08:00-17:00 November-March. Hokke-do and Kaidan-do are 08:30-16:00, and the Museum opens 09:30 with last entry 30 minutes before closing.'],
      ['Can I book Todai-ji tickets online?', 'No - the temple sells no advance or online tickets and takes cash only at the booths. Arrive at opening on a weekday to avoid school-group queues.'],
      ['How long should I allow?', 'About 1.5-2 hours for Todai-ji itself, half a day adding Nara Park and the deer.'],
    ],
    sources: [
      ['Todai-ji - opening hours and admission', 'https://www.todaiji.or.jp/en/information/haikan/'],
      ['UNESCO - Historic Monuments of Ancient Nara', 'https://whc.unesco.org/en/list/870/'],
    ],
  },
  itsukushima: {
    lastChecked: '27 December 2026',
    factBox: [
      ['Role', 'Active seaside Shinto shrine on Miyajima'],
      ['UNESCO', 'Itsukushima Shinto Shrine, inscribed 1996'],
      ['Typical visit', '2–4 hours on Miyajima; longer with Mt Misen'],
      ['Hours', 'Daily from 06:30; closes 17:00 Dec, 17:30 Jan-Feb/Oct-Nov, 18:00 Mar-Oct 14'],
      ['Tickets', 'Adults 300 yen at entrance; ferry 200 yen each way + 100 yen visitor tax separate'],
      ['Tides', 'High tide for the floating torii; low tide for the mudflat'],
    ],
    faqs: [
      ['Where do I buy Itsukushima Shrine tickets?', 'Shrine admission, with an optional Treasure Hall combination, is sold at the shrine entrance. The ferry to Miyajima and the Mt Misen ropeway are separate tickets, so confirm current yen admission on the official site.'],
      ['When does the torii look like it is floating?', 'At high tide. At low tide the mudflat is exposed and you can see the torii from the shore instead — check tide tables for the view you want, and confirm the last ferry before planning sunset.'],
      ['How do I get to Miyajima?', 'Take JR from Hiroshima to Miyajimaguchi Station, then the ferry to Miyajima, then walk about 10–15 minutes along the shore to the shrine.'],
      ['What should I know before visiting?', 'Purify at the temizuya, keep quiet in the halls, never climb the great torii or sacred fences, and do not feed the island deer. Boardwalks may close in typhoon or high-wave conditions.'],
    ],
    sources: [
      ['Itsukushima Shrine — official site', 'https://www.itsukushimajinja.jp/'],
      ['UNESCO — Itsukushima Shinto Shrine', 'https://whc.unesco.org/en/list/776/'],
    ],
  },
  'sheikh-zayed-grand-mosque': {
    lastChecked: '29 December 2026',
    factBox: [
      ['Entry fee', 'AED 10 visitors from outside UAE, AED 5 Emirates ID holders, AED 8 via tour operators; worshippers free, no ticket'],
      ['Hours', 'Sat-Thu 09:00-20:30; Friday 09:00-11:30 and 14:30-20:30; Sura Night Tours daily 21:00-09:00'],
      ['Booking', 'Pre-book online access pass on szgmc.gov.ae; free daily guided tours in English and Arabic'],
      ['Dress', 'Long loose ankle-length clothes for everyone; women headscarf and sleeves to wrists; no loan abaya to rely on'],
      ['Opened', '2007, Abu Dhabi; active national mosque, not a UNESCO site'],
    ],
    faqs: [
      ['Is Sheikh Zayed Grand Mosque still free to enter?', 'Not for sightseers. The official SZGMC FAQ lists AED 10 for visitors from outside the UAE, AED 5 for Emirates ID holders and AED 8 through tour operators; worshippers still enter free without a ticket. Older guides saying entry is free are out of date.'],
      ['When can tourists visit?', 'Saturday to Thursday 09:00-20:30, and on Friday 09:00-11:30 then 14:30-20:30, closing to visitors for Friday prayer in between. Sura Night Tours run daily from 21:00 to 09:00 as a separate product, and Ramadan or Eid timings are published separately.'],
      ['What should I wear?', 'Long, loose-fitting, ankle-length clothes for women and men, with a headscarf and wrist-length sleeves for women. Nothing tight, transparent, sleeveless or slogan-printed, and dress is checked at entry - arrive already dressed rather than counting on a loan abaya.'],
      ['Do I need a guided tour?', 'No, you can visit independently on the visitor route, but free guided walk-in tours run daily in English and Arabic from the east side; arrive about 15 minutes early. The official FAQ gives both 30-45 and 45-60 minutes for the tour length, so allow an hour. Allow 1.5-2.5 hours in total.'],
    ],
    sources: [
      ['Sheikh Zayed Grand Mosque Centre - visitor FAQs', 'https://www.szgmc.gov.ae/en/worshippers/en-v-faqs'],
    ],
  },
  chartres: {
    lastChecked: '29 December 2026',
    factBox: [
      ['Nave', 'Free daily 08:30-19:30, last entry 19:15'],
      ['Treasury/towers', 'EUR 7 guided tours via Centre des monuments nationaux'],
      ['Treasury hours', '10:00-12:45 and 14:00-17:00 (to 18:00 May-Sep); closed Sunday mornings'],
      ['Labyrinth', 'Uncovered Fridays 10:30-16:45, Lent to 1 Nov'],
      ['Access', 'Paris Montparnasse train ~1 hr, then 10-min walk'],
    ],
    faqs: [
      ['Is Chartres Cathedral free to enter?', 'Yes - the nave is free every day 08:30-19:30 with last entry 19:15 (some July-August evenings to 22:00). Only the treasury and tower/roof guided tours charge, EUR 7 through the Centre des monuments nationaux. Ignore anyone selling cathedral entry.'],
      ['What are the treasury and tower hours?', 'The CMN treasury opens 10:00-12:45 and 14:00-17:00 from 5 September to 30 April, to 18:00 from 2 May to 4 September, last entry one hour before closing. It closes Sunday mornings, 1 January, 1 May, 25 May and 25 December, with 16:00 early closing on 24 and 31 December 2026.'],
      ['When can I walk the labyrinth?', 'The nave labyrinth is uncovered on Fridays 10:30-16:45 from Lent to 1 November, except Good Friday; the rest of the time chairs usually cover it. Treat it as a prayer path when in use.'],
      ['Can I visit during Mass?', 'No tourist circulation in the nave and transepts during Mass. Check Mass times for your day, keep silence near the altar, and allow 1.5-3 hours for nave and glass.'],
      ['How do I get there from Paris?', 'Direct trains from Paris Montparnasse to Chartres take about an hour, then it is a 10-minute walk through the pedestrian historic centre. Plan a half-day.'],
    ],
    sources: [
      ['Centre des monuments nationaux - Chartres treasury practical information', 'https://www.chartres-cathedrale.fr/en/visit/practical-information'],
      ['UNESCO - Chartres Cathedral', 'https://whc.unesco.org/en/list/81/'],
    ],
  },
  'st-basils': {
    lastChecked: '29 December 2026',
    factBox: [
      ['Hours', 'Winter daily 11:00-17:00; longer in summer; closed first Wednesday monthly'],
      ['Foreign ticket', 'RUB 2,500 adult, RUB 1,250 age 7-17, under-7s free (Dec 2026 listings)'],
      ['Domestic ticket', 'RUB 800 Russian/EAEU citizens (Dec 2026 listings)'],
      ['Payment', 'Russian Mir card online; foreign cards generally fail - carry roubles'],
      ['Role', 'Museum-cathedral run by the State Historical Museum; Kremlin tickets separate'],
    ],
    faqs: [
      ['How much is a St Basil\'s Cathedral ticket?', 'December 2026 State Historical Museum listings put a foreign adult at RUB 2,500, foreign children 7-17 at RUB 1,250 and under-7s free, with Russian/EAEU citizens at RUB 800. October 2026 listings still showed RUB 2,000, so prices rose during 2026 - confirm the current tier on tickets.shm.ru. An audio guide is about RUB 600 extra.'],
      ['What are the opening hours?', 'Winter hours are daily 11:00-17:00, lengthening in summer from 10:00 with some later evenings. The cathedral closes the first Wednesday of every month and occasionally on extra announced days; the ticket office closes about an hour before closing, and hours can shorten below about -15C. Verify on en.shm.ru the day before.'],
      ['Can I pay by foreign card?', 'Generally no - online sales accept Russian Mir cards and foreign Visa/Mastercard do not work in Russia. Carry roubles in cash for the cathedral ticket office, obtained through official exchange channels.'],
      ['Is the Kremlin included?', 'No. Walking Red Square is free but is not the interior ticket, and Kremlin Cathedral Square and Armoury are separate State Kremlin Museum products. Allow 45-90 minutes inside St Basil\'s and buffer separately for the Kremlin.'],
      ['How do I get there?', 'Metro to Okhotny Ryad, Teatralnaya, Ploshchad Revolyutsii or Kitay-Gorod, then walk onto Red Square; the cathedral is at the south end. Expect stairs, high thresholds and no flash or tripod indoors.'],
    ],
    sources: [
      ['State Historical Museum - St Basil\'s tickets', 'https://tickets.shm.ru/'],
      ['UNESCO - Kremlin and Red Square, Moscow', 'https://whc.unesco.org/en/list/545/'],
    ],
  },

  'st-peters': {
    lastChecked: '29 December 2026',
    factBox: [
      ['Basilica', 'Free daily 07:00-19:00 in winter (to 28 Mar 2027); summer to 20:00'],
      ['Timed slot', 'EUR 7 official, with digital audioguide and dedicated entrance'],
      ['Dome', 'EUR 17 by stairs (551 steps) / EUR 22 with lift (then 320 steps), basilica included'],
      ['Dome hours', '07:30-17:00 winter, 07:00-18:00 summer'],
      ['Separate', 'Vatican Museums and Sistine Chapel need their own ticket'],
    ],
    faqs: [
      ['Is St Peter\'s Basilica free to enter?', 'Yes - the basilica and Vatican Grottoes are free with no booking required; you pass security in St Peter\'s Square. The optional official timed slot costs EUR 7 and adds a digital audioguide and a dedicated entrance route. Ignore street sellers offering skip-the-line basilica entry.'],
      ['How much is the dome climb?', 'On the official booking site in December 2026 the dome is EUR 17 by the stairs (551 steps) or EUR 22 with the lift to the terrace, which still leaves 320 steps; both include basilica entry with audioguide and are named and non-refundable. Older EUR 10/15 on-site prices still circulate in guides.'],
      ['What are the opening hours?', 'The basilica opens daily 07:00-19:00 from 26 October 2026 to 28 March 2027, and ran to 20:00 in summer 2026. The dome keeps shorter hours, 07:30-17:00 in winter and 07:00-18:00 in summer. Papal ceremonies can restrict entry at short notice.'],
      ['Does a basilica ticket include the Vatican Museums?', 'No. The Vatican Museums and Sistine Chapel are a separate building with their own entrance on Viale Vaticano, a 15-20 minute walk away, and their own timed ticket.'],
      ['How do I get there?', 'Metro Line A to Ottaviano or Cipro, then a 10-15 minute walk to St Peter\'s Square; join the security line on the right as you face the facade, with shoulders and knees covered.'],
    ],
    sources: [
      ['St Peter\'s Basilica - opening hours', 'https://www.basilicasanpietro.va/en/opening-hours/'],
      ['UNESCO - Historic Centre of Rome', 'https://whc.unesco.org/en/list/91/'],
    ],
  },
  'westminster-abbey': {
    lastChecked: '29 December 2026',
    factBox: [
      ['Entry', 'Usually Mon-Fri 09:30-15:30, Sat 09:00-15:00; Sundays services only'],
      ['Adult ticket', 'GBP 32 official (Dec 2026), multimedia guide included'],
      ['Concessions', '65+ / students GBP 29, children 6-17 GBP 14, under-6s free, family GBP 32'],
      ['Galleries', 'Queen\'s Diamond Jubilee Galleries usually 10:00-15:00, add-on about GBP 5'],
      ['Free option', 'Daily services such as Evensong are free via the Great West Door'],
    ],
    faqs: [
      ['How much is a Westminster Abbey ticket?', 'Official December 2026 prices: adults GBP 32, over-65s and students GBP 29, children 6-17 GBP 14, under-6s free, and a family ticket for one adult and one child GBP 32, with the multimedia guide included. Buying direct lets you ask to upgrade to a free annual pass on the day.'],
      ['What are the opening hours?', 'Sightseeing entry usually runs Monday to Friday 09:30-15:30 and Saturday 09:00-15:00, with the Abbey closing about an hour after last entry. Sundays are for worship only. Hours are set per day in the official entry calendar and can change at short notice for services.'],
      ['Can I visit on a Sunday?', 'Not for sightseeing - Sundays and major feasts are services only. You can attend a service such as Evensong free of charge through the Great West Door, with security checks.'],
      ['What does the ticket include?', 'The church, Cloisters, Chapter House and Pyx Chamber, plus the College Garden on weekdays, and the multimedia guide. The Queen\'s Diamond Jubilee Galleries are an add-on of about GBP 5 for adults and keep shorter hours, usually 10:00-15:00.'],
      ['How do I get there?', 'Underground to Westminster (Jubilee, District, Circle), then across Parliament Square to the North Entrance for sightseeing. Leave buffer for bag checks and possible Parliament security cordons.'],
    ],
    sources: [
      ['Westminster Abbey - opening times and prices', 'https://www.westminster-abbey.org/visit-us/opening-times-and-prices'],
      ['UNESCO - Palace of Westminster and Westminster Abbey', 'https://whc.unesco.org/en/list/426/'],
    ],
  },
  'temple-of-heaven': {
    lastChecked: '27 December 2026',
    factBox: [
      ['Founded', 'Ming dynasty, early 15th century; Qing renovations'],
      ['UNESCO', 'Temple of Heaven: an Imperial Sacrificial Altar in Beijing, inscribed 1998'],
      ['Typical visit', '2–4 hours for the main ceremonial axis'],
      ['Hours', 'Park 06:00-22:00 Apr-Oct / 06:30-22:00 Nov-Mar; halls 08:00-18:00 / 08:00-17:00, closed Mondays'],
      ['Tickets', 'Park CNY 15/10; combined with halls CNY 34/28 by season, official channels'],
      ['Good to know', 'Inner halls may close on Mondays except statutory holidays'],
    ],
    faqs: [
      ['What ticket do I need for the Temple of Heaven?', 'Park admission alone does not cover the monumental cores. Buy a combined ticket through official Beijing park channels or on-site service windows if you want the Hall of Prayer for Good Harvests, Echo Wall area and Circular Mound Altar, and carry the passport matching your real-name ticket.'],
      ['When are the inner halls open?', 'The park opens early and stays open into the evening, while the paid inner sights open later, close earlier, and many close on Mondays except statutory holidays. Check the official Beijing visitor pages for the current calendar before a special trip.'],
      ['How do I get there?', 'Metro Line 5 to Tiantandongmen serves the East Gate and a direct walk toward the Hall of Prayer; Line 8 to Tianqiao serves the western and southern edges. Match your gate to your ticket to avoid a long perimeter walk.'],
      ['When is the best time to visit?', 'Early morning on a weekday, when locals practise tai chi and music in the park and tour groups have not peaked. Allow 2–4 hours, wear walking shoes, and carry water — distances inside the park are long.'],
    ],
    sources: [
      ['Temple of Heaven — Beijing official visitor guide', 'https://english.beijing.gov.cn/specials/parktours/guidevisitors/templeofheaven/'],
      ['UNESCO — Temple of Heaven', 'https://whc.unesco.org/en/list/881/'],
    ],
  },
  'mezquita-cordoba': {
    lastChecked: '14 December 2026',
    factBox: [
      ['Founded', 'Umayyad Friday mosque begun in the 8th century'],
      ['UNESCO', 'Historic Centre of Córdoba, inscribed 1984'],
      ['Role', 'Active Catholic cathedral within the historic mosque hall'],
      ['Typical visit', '1.5–2.5 hours, including the Patio de los Naranjos'],
      ['Tickets', 'Timed entry via the Cabildo official portal only'],
    ],
    faqs: [
      ['Where do I buy Mosque-Cathedral of Córdoba tickets?', 'Book timed entry on the Cabildo official portal, tickets.mezquita-catedraldecordoba.es, and confirm current euro rates there. Do not rely on third-party skip-the-line apps or street sellers as your main plan.'],
      ['Can I visit during Mass?', 'No — tourist circulation pauses during Mass and reserved liturgy, and hours can split between morning and afternoon or change around feast days. Recheck the official ticket calendar in the week you travel and arrive within your timed window.'],
      ['How long does a visit take?', 'Allow 1.5–2.5 hours for the hypostyle hall, mihrab zone, Capilla Mayor and the orange-tree patio. Early weekday slots are usually quieter than late-morning coach waves.'],
      ['What should I wear?', 'Modest clothing suitable for an active cathedral, with shoulders covered and comfortable shoes for stone floors. Carry water and plan shade in summer, when the patio is hot.'],
    ],
    sources: [
      ['Mosque-Cathedral of Córdoba — official tickets (Cabildo)', 'https://tickets.mezquita-catedraldecordoba.es/en'],
      ['UNESCO — Historic Centre of Córdoba', 'https://whc.unesco.org/en/list/313/'],
    ],
  },
  'wat-phra-kaew': {
    lastChecked: '23 December 2026',
    factBox: [
      ['Founded', '1782, under King Rama I'],
      ['Setting', 'Inside Bangkok’s Grand Palace compound'],
      ['Hours', 'Commonly 08:30–16:30; ticket sales stop about 15:30'],
      ['Tickets', 'Foreign 500 baht: palace courts, Wat Phra Kaew and textile museum; under-120 cm and Thai ID free'],
      ['Dress', 'Long trousers or skirt and covered shoulders, strictly enforced'],
    ],
    faqs: [
      ['Is Wat Phra Kaew a separate ticket from the Grand Palace?', 'No. Foreign visitors buy a single compound ticket, commonly ฿500, covering the palace outer courts, Wat Phra Kaew and the Queen Sirikit Museum of Textiles; Thai citizens typically enter free with ID. Confirm the current price on official Bureau of the Royal Household channels.'],
      ['What time should I arrive?', 'At opening if you can. The compound commonly opens at 08:30 and ticket sales stop about 15:30, after which there is no entry even if visitors remain inside. Royal ceremony days can close all or part of the compound, so check the official schedule that morning.'],
      ['What should I wear?', 'Long trousers or a long skirt with covered shoulders and no see-through fabrics; the dress code is strictly enforced. Keep voices low in the temple and never point your feet at the Emerald Buddha.'],
      ['How do I get there, and what about “closed today” claims?', 'MRT Blue Line to Sanam Chai Exit 1, then walk or bus 3, 9, 44, 47, 53 or 82; or Chao Phraya boat to Tha Chang (N9). Enter via the Mani Noppharat gate on Na Phra Lan Road. Ignore pavement claims that the palace is closed and trust the official schedule page instead.'],
    ],
    sources: [
      ['Grand Palace and Wat Phra Kaew — official site', 'https://www.royalgrandpalace.th/en/buy-ticket'],
    ],
  },

  'mont-saint-michel': {
    lastChecked: '14 December 2026',
    factBox: [
      ['Founded', 'Sanctuary tradition from the 8th century; major medieval abbey complex'],
      ['UNESCO', 'Mont-Saint-Michel and its Bay'],
      ['Entry', 'Village free; abbey is a ticketed Centre des monuments nationaux visit'],
      ['Typical visit', 'Half to full day; abbey interior 1.5–2 hours'],
      ['Getting there', 'Official mainland parking, then the free Le Passeur shuttle'],
    ],
    faqs: [
      ['Do I need a ticket to enter Mont-Saint-Michel?', 'No ticket is needed for the village commune, which is freely accessible. The abbey buildings at the summit require an abbey ticket through Centre des monuments nationaux channels — ignore apps claiming to sell “Mont entry”.'],
      ['What are the abbey opening hours?', 'Typically 09:00–19:00 from May to August and 09:30–18:00 the rest of the year, closed 1 January, 1 May and 25 December, with last entry about an hour before closing. Confirm on the official abbey practical-information page before travel.'],
      ['How do I get to the Mont?', 'Park in the official mainland parking and ride the free Le Passeur shuttle to the foot of the Mont, or walk the bridge causeway. From there the only way up to the abbey is on foot through the steep village streets.'],
      ['Can I walk across the bay?', 'Only with an accredited guide. Tides and quicksand are real hazards, so never improvise a bay crossing on the sands.'],
    ],
    sources: [
      ['Mont-Saint-Michel Abbey — practical information and tickets', 'https://www.abbaye-mont-saint-michel.fr/en/visit/practical-information'],
    ],
  },
  'machu-picchu': {
    lastChecked: '14 December 2026',
    factBox: [
      ['Founded', '15th-century Inca citadel and sacred landscape'],
      ['UNESCO', 'Historic Sanctuary of Machu Picchu'],
      ['Entry', 'Timed circuit entry only; circuit, date and ID must match'],
      ['Typical visit', '2–4 hours on circuit; a full day from Cusco'],
      ['Tickets', 'Ministerio de Cultura Tu Boleto only; bus and treks separate'],
    ],
    faqs: [
      ['Where do I buy Machu Picchu tickets?', 'Only through Peru’s Ministerio de Cultura Tu Boleto system, also linked from machupicchu.gob.pe. Your circuit, date and passport must match — ignore street and chat-app resellers.'],
      ['How do I get to Machu Picchu?', 'Most visitors train from Cusco or the Sacred Valley to Machu Picchu Pueblo (Aguas Calientes), then take the shuttle bus up to the citadel gate. Bus tickets are separate, and treks require their own permits and authorised operators.'],
      ['How long does a visit take?', 'Allow 2–4 hours on your assigned circuit. From Cusco it is often a 12-hour-plus door-to-door day unless you overnight in Aguas Calientes.'],
      ['When should I book?', 'Well ahead for dry-season dawn slots, roughly May to September, which sell out first. Huayna Picchu and Machu Picchu Mountain are separate capped tickets when those routes are open.'],
    ],
    sources: [
      ['Ministerio de Cultura — Tu Boleto (Llaqta Machupicchu)', 'https://tuboleto.cultura.pe/'],
    ],
  },
  meteora: {
    lastChecked: '14 December 2026',
    factBox: [
      ['Founded', 'Medieval hermit settlement; Great Meteoron traditionally 14th century'],
      ['UNESCO', 'Meteora, Mixed World Heritage'],
      ['Houses', 'Six active Orthodox monasteries on rotating schedules'],
      ['Typical visit', 'Half to full day for two or three houses'],
      ['Tickets', 'Cash at each gate; no combined online pass'],
    ],
    faqs: [
      ['Is there a combined Meteora ticket?', 'No. There is no combined online monastery pass — admission is typically paid in cash at each gate, so bring cash and check the current amount on site. Third-party “skip-the-line” products are tours, not official multi-house tickets.'],
      ['Are all six monasteries open every day?', 'No. Each house sets its own seasonal hours and weekly closed day, so plan by the closed-day matrix and verify each house on the morning of your visit rather than assuming all six are open.'],
      ['What should I wear?', 'Modest dress at every gate: men no shorts or sleeveless tops, women skirts preferred where posted. These are living Orthodox monasteries — keep silence in the katholikon.'],
      ['How many monasteries can I visit in a day?', 'Two or three is a realistic pace; a six-house sweep is usually rushed. St Stephen has bridge access with fewer stairs, while Holy Trinity and others involve steep climbs. Base yourself in Kalambaka or Kastraki.'],
    ],
    sources: [
      ['Great Meteoron — official visit page', 'https://www.meteoromonastery.gr/en/visit/'],
    ],
  },
  'basilica-san-marco': {
    lastChecked: '14 December 2026',
    factBox: [
      ['Consecrated', '1094, in its present Byzantine-form fabric'],
      ['UNESCO', 'Venice and its Lagoon'],
      ['Entry', 'Nominative timed Procuratoria tickets'],
      ['Typical visit', '1–2 hours for Basilica plus Pala d’Oro or Museo'],
      ['Good to know', 'Pala d’Oro, Museo-Loggia and Campanile are separate tickets'],
    ],
    faqs: [
      ['Where do I buy St Mark’s Basilica tickets?', 'Only through the Procuratoria di San Marco shop at tickets.basilicasanmarco.it. Tickets are nominative and timed — arrive for your slot and ignore non-Procuratoria “skip line” scalpers.'],
      ['Does one ticket cover everything?', 'No. Basilica entry, Pala d’Oro, Museo and Loggia dei Cavalli, and the Campanile are separate products as published in the official shop, so choose the combination you actually want.'],
      ['Can I visit on a Sunday morning?', 'Tourist access yields to liturgy: on Sunday mornings and during services the nave may be closed to visitors, with the Museum and Loggia the only visitor areas when published. Check the current calendar before planning.'],
      ['What should I wear?', 'Cover shoulders and knees and keep silence in the nave; large bags are restricted when posted. Build in buffer for vaporetto travel, security screening and possible acqua alta on the piazza.'],
    ],
    sources: [
      ['Procuratoria di San Marco — official tickets', 'https://tickets.basilicasanmarco.it/'],
      ['St Mark’s Basilica — official site', 'https://www.basilicasanmarco.it/'],
    ],
  },
  'pantheon-rome': {
    lastChecked: '14 December 2026',
    factBox: [
      ['Founded', 'Agrippan origins 27–25 BCE; Hadrianic rebuild, 2nd century'],
      ['Consecrated', 'Santa Maria ad Martyres, 609'],
      ['UNESCO', 'Within the Historic Centre of Rome'],
      ['Typical visit', '45–90 minutes on a timed slot'],
      ['Tickets', 'Musei Italiani only; not on Roma Pass or Omnia'],
    ],
    faqs: [
      ['Where do I buy Pantheon tickets?', 'Only via Musei Italiani at portale.museiitaliani.it or on-site official offices and machines. The Pantheon is not on Roma Pass or Omnia circuits, and there is no legitimate skip-the-line product.'],
      ['What are the opening hours?', 'Commonly about 09:00–19:00, with the ticket office and last individual entry earlier, and hours shifting around liturgy. Check the Direzione Musei pages for the current calendar.'],
      ['Is entry free during Mass?', 'Worship windows allow free entry for liturgy, but that is worship access, not a sightseeing loophole — enter as a worshipper and keep silence. Ticket sales can pause about an hour before Mass.'],
      ['What should I wear?', 'Cover shoulders and knees in this consecrated basilica, and do not lie on the floor for oculus photos where it blocks worship or safety. Rain through the oculus can leave the floor wet.'],
    ],
    sources: [
      ['Musei Italiani — official Pantheon tickets', 'https://portale.museiitaliani.it'],
      ['UNESCO — Historic Centre of Rome', 'https://whc.unesco.org/en/list/91/'],
    ],
  },
  'po-lin': {
    lastChecked: '27 December 2026',
    factBox: [
      ['Hours', 'Monastery daily 09:00-18:00; Tian Tan Buddha daily 10:00-17:30; vegetarian kitchen 11:30-16:30 (official visitors page, checked Dec 2026)'],
      ['Entry', 'No published monastery/Buddha admission price; you pay for transport up'],
      ['Cable car', 'Ngong Ping 360 Standard HK$295 adult return / HK$150 child 3-11; Crystal HK$365; weekdays 10:00-18:00, weekends 09:00-18:30'],
      ['Bus backup', 'New Lantao Bus 23 from Tung Chung about HK$20.40; cable car maintenance closure 12-15 Jan 2027'],
      ['Getting there', 'MTR to Tung Chung Exit B, then Ngong Ping 360 or Bus 23'],
    ],
    faqs: [
      ['What are Po Lin Monastery and Big Buddha opening hours?', 'Po Lin Monastery is open daily 09:00-18:00 and the Tian Tan Big Buddha daily 10:00-17:30, both including public holidays, per the official visitors page checked in December 2026. The vegetarian kitchen serves 11:30-16:30.'],
      ['How much is the Ngong Ping 360 cable car?', 'Standard Cabin HK$295 adult return and HK$150 for a child aged 3-11; Crystal glass-floor cabin HK$365 return. Weekdays 10:00-18:00, weekends and public holidays 09:00-18:30. Book only via np360.com.hk or official counters, up to 14 days ahead.'],
      ['Is Po Lin Monastery free to enter?', 'The monastery publishes no admission price for the grounds or the Buddha. Your costs are transport (cable car HK$295 return or Bus 23 about HK$20.40) and any vegetarian meal or donation.'],
      ['What if the cable car is closed?', 'Take New Lantao Bus 23 from Tung Chung, about HK$20.40. The cable car suspends in thunderstorms and strong winds and closes for scheduled maintenance on 12-15 January 2027.'],
    ],
    sources: [
      ['Po Lin Monastery - official visitors page', 'https://plm.org.hk/eng/visitors.php'],
      ['Ngong Ping 360 - official site', 'https://www.np360.com.hk/'],
    ],
  },
  'wong-tai-sin': {
    lastChecked: '27 December 2026',
    factBox: [
      ['Hours', 'Temple daily 07:30-16:30, to 21:00 on lunar 1st/15th; Good Wish Garden and Taisui Yuenchen Hall 08:00-16:30 (official FAQ, checked Dec 2026)'],
      ['Entry', 'Main temple and Good Wish Garden free; no ticket, no booking'],
      ['Taisui Yuenchen Hall', 'HK$100; HK$50 for aged 65+ and people with disabilities; prayer-submission service HK$300 separate'],
      ['Typical visit', '1-2 hours for main grounds and garden'],
      ['Getting there', 'MTR Wong Tai Sin Station Exit B2, about a 3-minute walk'],
    ],
    faqs: [
      ['What are Wong Tai Sin Temple opening hours?', 'Daily 07:30-16:30, extending to 21:00 on the 1st and 15th days of the lunar month. Good Wish Garden and Taisui Yuenchen Hall open 08:00-16:30. Festival arrangements override normal hours - check the official site.'],
      ['Is Wong Tai Sin Temple free to enter?', 'Yes - the main temple and Good Wish Garden are free with no ticket or booking. Only the underground Taisui Yuenchen Hall charges: HK$100, or HK$50 for visitors aged 65+ and people with disabilities.'],
      ['How do I get to Wong Tai Sin Temple?', 'MTR Kwun Tong Line to Wong Tai Sin Station, Exit B2, then about a three-minute walk to the gate. Chi Lin Nunnery is one stop away at Diamond Hill.'],
      ['When is Wong Tai Sin busiest?', 'Lunar 1st and 15th days and Lunar New Year are pilgrimage peaks. A weekday mid-morning is the calmest visit.'],
    ],
    sources: [
      ['Sik Sik Yuen - official FAQ', 'https://www2.siksikyuen.org.hk/en/aboutssy/faq'],
      ['Hong Kong Fun in 18 Districts - Wong Tai Sin Temple', 'https://www.gohk.gov.hk/'],
    ],
  },
  'chi-lin': {
    lastChecked: '27 December 2026',
    factBox: [
      ['Founded', 'Nunnery 1934; Tang-style halls rebuilt 1990s; Nan Lian Garden opened 2006'],
      ['Hours', 'Nunnery halls daily 09:00-16:30; Lotus Pond Garden 07:00-19:00; Nan Lian Garden daily 07:00-21:00'],
      ['Entry', 'Free, no ticket or booking; vegetarian restaurant/tea house separate'],
      ['Typical visit', '2–3 hours for nunnery plus garden loop'],
      ['Getting there', 'Diamond Hill MTR Exit C2, ~5 minutes on foot; footbridge links garden and nunnery'],
    ],
    faqs: [
      ['What are Chi Lin Nunnery and Nan Lian Garden opening hours?', 'They differ: the nunnery commonly opens about 9:00am–4:30pm, while Nan Lian Garden often opens 7:00am–9:00pm. Verify current hours on the official Chi Lin and LCSD pages before you go.'],
      ['Is entry free?', 'Yes, general entry to both the nunnery and the garden is typically free. Vegetarian dining, tea venues and galleries keep separate hours and may need bookings.'],
      ['Do they close in typhoons?', 'Weather closure rules differ by site — the nunnery is sensitive to Signal No. 3 and above or black rain, the garden to Signal No. 8 and above. Read the Chi Lin and LCSD notices and check typhoon signals before leaving.'],
      ['How long does a visit take?', 'Allow 2–3 hours for the nunnery plus a leisurely garden loop. This is a working nunnery, so keep voices low in the halls and stay on the paths; Wong Tai Sin Temple pairs well for a Kowloon temple half-day.'],
    ],
    sources: [
      ['Chi Lin Nunnery — official hours and closures', 'https://en.chilin.org/news-en/contact-zp.html'],
    ],
  },
  'man-mo': {
    lastChecked: '27 December 2026',
    factBox: [
      ['Founded', '1847; managed by Tung Wah since 1908'],
      ['Hours', 'Daily 08:00-18:00; from 07:00 on lunar 1st/15th and festival days'],
      ['Entry', 'Free admission, no ticket or booking; incense/donations optional'],
      ['Typical visit', '30–60 minutes including Hollywood Road'],
      ['Location', '124–126 Hollywood Road, Sheung Wan'],
    ],
    faqs: [
      ['What are Man Mo Temple opening hours?', 'Typically 8:00am–6:00pm, and often 7:00am–6:00pm on lunar 1st and 15th days and festival days per Tung Wah listings — verify on the official page before travel.'],
      ['Is Man Mo Temple free to enter?', 'Yes, admission is free. Incense and offerings are sold for worship; there is no entry ticket.'],
      ['How long does a visit take?', 'The hall is compact, so allow 30–60 minutes including nearby Hollywood Road. Incense smoke can be intense — step outside if needed, and do not block altar queues for photos.'],
      ['Which Man Mo Temple is this?', 'The Sheung Wan temple at 124–126 Hollywood Road, managed by Tung Wah since 1908 — distinct from other Man Mo temples elsewhere in Hong Kong. Visitors needing accessibility help are asked to phone ahead.'],
    ],
    sources: [
      ['Tung Wah — Man Mo Temple hours and contacts', 'https://temples.tungwahcsd.org/twghs-man-mo-temple?_lang=en'],
    ],
  },
  'che-kung': {
    lastChecked: '27 December 2026',
    factBox: [
      ['Founded', 'Late-Ming origins; renovated 1890; present main temple built 1994'],
      ['Hours', 'Daily 08:00-18:00 (Chinese Temples Committee); festival days special arrangements'],
      ['Entry', 'Free admission, no ticket or booking; incense/donations optional'],
      ['Typical visit', '45–90 minutes outside peak festival'],
      ['Getting there', 'Tuen Ma Line Che Kung Temple Station, short walk; or ~10 min from Tai Wai'],
    ],
    faqs: [
      ['What are Che Kung Temple opening hours?', 'Typically 8:00am–6:00pm daily per the Chinese Temples Committee listing — verify before festivals, when crowd arrangements change.'],
      ['Is Che Kung Temple free to enter?', 'Yes, admission is free. Incense and ritual items are sold for worship; there is no entry ticket gate.'],
      ['When is Che Kung Temple busiest?', 'The second day of the first lunar month, the Che Kung Festival, when queues dominate. The Chinese Temples Committee lists four annual Che Kung festival dates; ordinary weekdays are far calmer.'],
      ['How do I get to Che Kung Temple?', 'Take the MTR Tuen Ma Line to Che Kung Temple Station for a short walk to the temple, or walk about 10 minutes from Tai Wai along Che Kung Miu Road. Worshippers turn the large wind wheels — join only as custom and space allow.'],
    ],
    sources: [
      ['Chinese Temples Committee — Che Kung Temple, Sha Tin', 'https://www.ctc.org.hk/en/temple/%e6%b2%99%e7%94%b0%e8%bb%8a%e5%85%ac%e5%bb%9f/'],
    ],
  },
  petra: {
    lastChecked: '28 December 2026',
    factBox: [
      ['Hours', 'Daily; 06:30-17:00 from 2 Oct 2026 to 1 Mar 2027, 06:00-18:00 in summer; ticket sales end 45 min before closing'],
      ['Tickets', 'JOD 50 one day if staying overnight in Jordan (55 two days, 60 three); JOD 90 without a night in Jordan; under-12s free'],
      ['UNESCO', 'Petra, inscribed 1985'],
      ['Typical visit', 'Full walking day for the Siq and Basin; add hours for the Monastery'],
      ['Getting there', 'Road to Wadi Musa from Amman or Aqaba; overnight there for dawn entry and the lower ticket price'],
    ],
    faqs: [
      ['How much is a Petra ticket?', 'JOD 50 for one day, JOD 55 for two consecutive days and JOD 60 for three if you stay at least one night in Jordan; JOD 90 for a one-day visit without a night in Jordan. Children under 12 enter free in the daytime. Buy at the Wadi Musa Visitor Center with your passport or online via the official Petra Pass portal; a Jordan Pass (JOD 70/75/80) includes Petra days - check its rules.'],
      ['What are Petra opening hours?', 'Daily. From 2 October 2026 to 1 March 2027 the site and Visitor Center open 06:30-17:00 (Little Petra desk 07:00-14:00); the last published summer season was 06:00-18:00. Ticket sales end 45 minutes before closing. Older undated official pages print different hours, so plan on the dated PDTRA table and recheck before travel.'],
      ['How long do I need at Petra?', 'Allow a full walking day for the Siq, Al-Khazneh and the Basin highlights, and add hours for the Monastery climb. Two or three consecutive days cost only JOD 5-10 more than one, which is good value if you want a slower second day.'],
      ['Can I ride a horse or buggy through the Siq?', 'Regulated horse and buggy segments are optional - clarify rules and agree terms clearly at the gate. Otherwise expect long distances, stairs and sand or stone underfoot, stay on marked trails and never climb facades. Petra by Night is a separate evening ticket when scheduled.'],
    ],
    sources: [
      ['PDTRA PetraPass — official online ticketing', 'https://petrapass.pdtra.gov.jo/'],
      ['UNESCO — Petra', 'https://whc.unesco.org/en/list/326/'],
    ],
  },
  'chichen-itza': {
    lastChecked: '28 December 2026',
    factBox: [
      ['Hours', 'Daily 08:00-17:00, last entry 16:00, clearing from 16:30 (INAH, checked Dec 2026)'],
      ['Tickets', 'Foreign adult MXN 697 total (INAH 105 + Yucatan 592) at official CATVI; nationals/residents MXN 310'],
      ['Sunday', 'Free for Mexican nationals and foreign residents with proof; other foreign visitors pay full price'],
      ['UNESCO', 'Pre-Hispanic City of Chichen-Itza, inscribed 1988'],
      ['Typical visit', '2-4 hours on site, plus road time from Merida or Cancun'],
    ],
    faqs: [
      ['Where do I buy Chichén Itzá tickets?', 'At the official CATVI visitor centre, where both fees are paid together: foreign adult MXN 697 (INAH MXN 105 + Yucatan state MXN 592), Mexican national or foreign resident MXN 310, checked December 2026. Carry pesos in cash as backup and ignore unofficial resellers; INAH adjusts its fee each January.'],
      ['What are Chichén Itzá opening hours?', 'Daily 08:00-17:00 with last entry 16:00 and clearing from 16:30, per INAH listings checked December 2026. Patronato CULTUR lists visitor services to 16:00, so official wording on closing differs - be inside well before 16:00. Equinox operativos can change flows and close secondary complexes.'],
      ['Can I climb El Castillo?', 'No. Climbing El Castillo (Temple of Kukulcán) has long been prohibited for conservation and safety. Stay behind barriers, do not touch reliefs, and follow INAH stewards.'],
      ['How long does a visit take?', 'Allow 2–3 hours for the core, or 4 hours with a licensed guide and the wider groups, plus 2–3 hours road time each way from Cancún in traffic. Arrive at opening: shade is limited and midday heat is brutal.'],
    ],
    sources: [
      ['INAH — Zona Arqueológica de Chichén Itzá', 'https://www.inah.gob.mx/zonas/146-zona-arqueologica-de-chichen-itza'],
      ['UNESCO — Pre-Hispanic City of Chichen-Itza', 'https://whc.unesco.org/en/list/483/'],
    ],
  },
  'acropolis-parthenon': {
    lastChecked: '28 December 2026',
    factBox: [
      ['Hours', 'Daily from 08:00; closes 17:00 Nov-Mar, 20:00 Apr-Aug, stepping earlier Sep-Oct'],
      ['Tickets', 'EUR 30 standard, EUR 15 reduced, dated one-hour slot on tickets.hh.gr; under-18s and EU 18-25 free with ID'],
      ['UNESCO', 'Acropolis, Athens, inscribed 1987'],
      ['Typical visit', '2-3 hours on the rock; the Acropolis Museum is a separate ticket and half-block'],
      ['Getting there', 'Athens Metro to Acropoli or Monastiraki, then uphill on foot'],
    ],
    faqs: [
      ['How much is an Acropolis ticket?', 'EUR 30 standard and EUR 15 reduced, the same all year, booked for a fixed date and one-hour entry slot on tickets.hh.gr, the Hellenic Heritage official store (formerly hhticket.gr). Children under 18 and EU citizens aged 18-25 enter free with ID. No multi-site combined ticket was on sale when checked in December 2026, and reseller skip-the-line ads add nothing to the official timed ticket.'],
      ['What are Acropolis opening hours?', 'Opens 08:00 daily; closes 20:00 from 1 April to 31 August, stepping earlier through September (19:30, then 19:00) and October (18:30, then 18:00), and 17:00 from 1 November to 31 March. Closed 1 January, 25 March, 1 May, Orthodox Easter Sunday and 25-26 December. Treat last entry as 30 minutes before closing, and note summer heat closures can shut the hill at midday.'],
      ['Is the Acropolis Museum included?', 'No. The Acropolis Museum on the southern slope is a separate ticketed visit with its own timed booking. Doing the rock and the museum well on the same day needs a separate half-block of time for each.'],
      ['How do I get to the Acropolis?', 'Athens Metro to Acropoli or Monastiraki, then walk the signed pedestrian approaches uphill. The main entrance is on the west side; the south-slope entrance at Dionysiou Areopagitou and Thrasyllou streets is often calmer. Arrive inside your one-hour slot with time for security.'],
    ],
    sources: [
      ['Hellenic Heritage e-tickets — Acropolis & Slopes', 'https://hhticket.gr/'],
      ['UNESCO — Acropolis, Athens', 'https://whc.unesco.org/en/list/404/'],
    ],
  },
  'kinkaku-ji': {
    lastChecked: '26 December 2026',
    factBox: [
      ['Hours', '9:00-17:00 every day of the year'],
      ['Admission', '500 yen adults incl. high school; 300 yen school students; under elementary free'],
      ['Booking', 'None - gate only, cash or Omairi Pay card'],
      ['Note', 'Pavilion exterior viewing only; one-way garden, no re-entry, no lockers'],
      ['Access', 'City bus to Kinkakuji-michi / Kinkakuji-mae'],
    ],
    faqs: [
      ['How much is Kinkaku-ji admission?', '500 yen for adults including high school students and 300 yen for elementary and junior high school students, free below elementary age - unchanged since April 2023 in December 2026. Pay at the gate by cash or Omairi Pay card; amulets and goshuin are cash only. There is no advance or skip-line ticket.'],
      ['What are Kinkaku-ji opening hours?', '9:00-17:00 every day of the year with no seasonal hours, per the official Shokoku-ji access page; hours may change for special exhibitions. Arrive at opening for morning light on the south-facing pavilion and thinner crowds.'],
      ['Can I go inside the Golden Pavilion?', 'No. Kinkaku-ji is an active Rinzai Zen temple and visitors view the pavilion from the one-way garden path only, with no re-entry.'],
      ['How do I get to Kinkaku-ji?', 'City bus to Kinkakuji-michi or Kinkakuji-mae, then a short walk. From Kyoto Station direct buses take about 40-50 minutes; subway to Kitaoji plus bus or taxi is steadier. Combine with Ryoan-ji and Ninna-ji, and leave luggage at the station - there are no lockers.'],
    ],
    sources: [
      ['Kinkaku-ji - official access and admission (Shokoku-ji)', 'https://www.shokoku-ji.jp/en/kinkakuji/access/'],
      ['UNESCO - Historic Monuments of Ancient Kyoto', 'https://whc.unesco.org/en/list/688/'],
    ],
  },
  alhambra: {
    lastChecked: '28 December 2026',
    factBox: [
      ['Hours', 'Daily 08:30-18:00 (15 Oct-31 Mar), 08:30-20:00 (1 Apr-14 Oct); closed 25 Dec and 1 Jan'],
      ['Tickets', 'General EUR 22.27 Patronato list (EUR 22.08 official shop Dec 2026); Gardens EUR 12.73; under-12s free with own ticket'],
      ['Booking', 'Patronato only, nominative with original ID; online sales close 23:59 the day before'],
      ['UNESCO', 'Alhambra, Generalife and Albayzin, Granada, inscribed 1984'],
      ['Typical visit', 'About 3 hours Patronato estimate, 3-5 relaxed; Nasrid Palaces at exact ticket time'],
    ],
    faqs: [
      ['Where do I buy Alhambra tickets?', 'Only from the Patronato official ticket site, phone or entrance machines. The General ticket is EUR 22.27 on the Patronato price list checked December 2026 (EUR 22.08 in the official shop that month; EUR 21 base plus fee), Gardens without Palaces EUR 12.73, under-12s free with their own ticket. Tickets are nominative - original DNI or passport with QR - and Nasrid slots sell out weeks ahead in peak season.'],
      ['What are Alhambra opening hours?', 'Daily 08:30-18:00 from 15 October to 31 March and 08:30-20:00 from 1 April to 14 October, closed 25 December and 1 January. Nasrid Palaces at night is separate: Friday and Saturday 20:00-21:30 in winter, Tuesday to Saturday 22:00-23:30 in summer. Verify on the Patronato site.'],
      ['What happens if I am late for the Nasrid Palaces?', 'Entry is at the exact time printed on your ticket, so build in buffer before your slot — late arrival can mean missing the Palaces. Plan the Alcazaba and Generalife around that fixed gate time.'],
      ['How long does a visit take?', 'Allow 3–5 hours for the full monumental circuit of Alcazaba, Nasrid Palaces, Partal and Generalife. Under-12s still need their own ticket even when a free tier applies, and Alcazaba routes can change for conservation, so recheck Patronato notices.'],
    ],
    sources: [
      ['Patronato de la Alhambra y Generalife — official tickets', 'https://tickets.alhambra-patronato.es/'],
      ['UNESCO — Alhambra, Generalife and Albayzín, Granada', 'https://whc.unesco.org/en/list/314/'],
    ],
  },
  'western-wall': {
    lastChecked: '15 December 2026',
    factBox: [
      ['Founded', 'Herodian retaining wall of the Temple Mount, 1st century BCE'],
      ['UNESCO', 'Old City of Jerusalem and its Walls, inscribed 1981'],
      ['Hours', 'Prayer plaza typically open 24 hours a day, after security screening'],
      ['Entry', 'Free; Western Wall Tunnels are a separate ticketed product'],
      ['Dress', 'Modest dress; men cover their heads in the prayer area'],
    ],
    faqs: [
      ['Is the Western Wall free to visit?', 'Yes. Entry to the prayer plaza is free and it is typically open 24 hours a day, but every visitor passes a security checkpoint with bag inspection. Do not buy plaza “tickets” from street sellers; the Western Wall Tunnels are a separate paid product booked through official channels.'],
      ['What should I wear at the Western Wall?', 'Dress modestly with covered shoulders and knees. Men should cover their heads in the prayer area — free paper kippot are usually offered — and wraps are often available at the entrances.'],
      ['Can I take photos at the Western Wall?', 'On Shabbat (Friday sunset to Saturday nightfall) and major Jewish holidays, photography and electronic devices are prohibited in the plaza — keep phones out of sight. At other times, do not photograph worshippers without clear consent.'],
      ['How do I get to the Western Wall?', 'The most direct approach is via Dung Gate, which is also the primary wheelchair route. From Jaffa Gate or Zion Gate it is a 15–20 minute walk through the Old City. The plaza has separate men’s and women’s prayer sections; egalitarian prayer options exist nearby at Robinson’s Arch.'],
    ],
    sources: [
      ['Western Wall Heritage Foundation — visitor information', 'https://english.thekotel.org/visitor-information/'],
      ['UNESCO — Old City of Jerusalem and its Walls', 'https://whc.unesco.org/en/list/148/'],
    ],
  },
  'ginkaku-ji': {
    lastChecked: '26 December 2026',
    factBox: [
      ['Entry', '1,000 yen adults, 500 yen elementary/junior-high, under school age free (since 1 Apr 2026)'],
      ['Hours', '08:30-17:00 Mar-Nov; 09:00-16:30 Dec-Feb, open every day'],
      ['What you see', 'Moss and sand gardens; pavilion interior closed on ordinary days'],
      ['Payment', 'Cash or Omairi Pay at reception'],
      ['Access', 'City Bus to Ginkakuji-michi / Ginkakuji-mae, north end of Philosopher Path'],
    ],
    faqs: [
      ['How much is Ginkaku-ji admission in 2026?', '1,000 yen for adults (high school and up) and 500 yen for elementary and junior-high students since 1 April 2026 - double the old 500 yen fee many guides still show. Under elementary age is free.'],
      ['What are Ginkaku-ji opening hours?', '08:30-17:00 from 1 March to 30 November and 09:00-16:30 from 1 December to end-February, open every day, last entry at closing time.'],
      ['Can I go inside the Silver Pavilion?', 'No - on ordinary days the visit is the gardens only. Selected buildings open during special spring and autumn viewings for a separate charge.'],
      ['Is Ginkaku-ji the same ticket as Kinkaku-ji?', 'No. They are sister Shokoku-ji temples on opposite sides of Kyoto with separate admissions: Ginkaku-ji 1,000 yen, Kinkaku-ji 500 yen.'],
    ],
    sources: [
      ['Ginkaku-ji - official access and admission (Shokoku-ji)', 'https://www.shokoku-ji.jp/en/ginkakuji/access/'],
      ['UNESCO - Historic Monuments of Ancient Kyoto', 'https://whc.unesco.org/en/list/688/'],
    ],
  },
  stonehenge: {
    lastChecked: '15 December 2026',
    factBox: [
      ['Founded', 'Neolithic / Bronze Age ceremonial monument on Salisbury Plain'],
      ['UNESCO', 'Stonehenge, Avebury and Associated Sites, inscribed 1986'],
      ['Tickets', 'Timed English Heritage tickets only; book ahead in summer'],
      ['Typical visit', '2–3 hours including visitor centre and shuttle'],
      ['Getting there', 'Visitor centre west of Amesbury, then shuttle to the stones'],
    ],
    faqs: [
      ['Where do I buy Stonehenge tickets?', 'Only through English Heritage — its Stonehenge page and bookings site. Membership and overseas visitor passes may apply, and inner-circle or special access are separate products when offered. Avoid unofficial resellers and check current GBP rates on the official booking pages.'],
      ['How long does a Stonehenge visit take?', 'Allow 2–3 hours including the visitor centre exhibition and Neolithic houses, the shuttle to the stones, and time on the rope-line circuit. Last entry is earlier than closing, so check English Heritage opening times for your date.'],
      ['Can I walk among the stones at Stonehenge?', 'Standard tickets stay behind the ropes and climbing the stones is never allowed. Stone Circle Experience and solstice or equinox access are separate regimes with their own rules — read the English Heritage notices if that is your goal.'],
      ['How do I get to Stonehenge?', 'Arrive at the English Heritage visitor centre west of Amesbury, then take the shuttle to the stones; there is no casual roadside pull-up to the circle and A303 views are not entry. Common patterns are train to Salisbury then the Stonehenge Tour bus or a taxi, or driving to visitor-centre parking. Dress for exposed plain weather.'],
    ],
    sources: [
      ['English Heritage — Stonehenge (official)', 'https://www.english-heritage.org.uk/visit/places/stonehenge/'],
      ['UNESCO — Stonehenge, Avebury and Associated Sites', 'https://whc.unesco.org/en/list/373/'],
    ],
  },
  'cologne-cathedral': {
    lastChecked: '15 December 2026',
    factBox: [
      ['Founded', 'Gothic cathedral begun 1248; completed 1880'],
      ['UNESCO', 'Cologne Cathedral, inscribed 1996'],
      ['Hours', 'Tourist visiting usually 10:00–17:45; Sundays/feast days 13:30–16:30'],
      ['Tickets', 'Tourist visits ticketed since 1 July 2026 via tickets.koelner-dom.de'],
      ['Entry', 'Prayer, services and candle-lighting free via the north entrance'],
    ],
    faqs: [
      ['Do I need a ticket for Cologne Cathedral?', 'For tourist sightseeing (Besichtigung), yes — since 1 July 2026 interior tourist visits require a ticket from the official portal, tickets.koelner-dom.de, or the on-site central ticket office. Tower ascent and the treasury (Domschatzkammer) are separate products or combos. Check current EUR prices on the official portal.'],
      ['Can I enter Cologne Cathedral free to pray?', 'Yes. Attending a service, personal prayer, or lighting a candle at the Schmuckmadonna needs no ticket — use the free north entrance on the Hauptbahnhof side, generally open outside services from about 6:00 a.m. to 8:00 p.m. per the Dom FAQ.'],
      ['What are Cologne Cathedral tourist visiting hours?', 'Usually daily 10:00–17:45 with last entry 17:30, and on Sundays and church feast days 13:30–16:30 with last entry 16:15, outside liturgical times. Liturgy can cut tourist access, so verify on koelner-dom.de for the day you visit.'],
      ['How long does a visit take?', 'Allow 1–2 hours for the ticketed nave circuit, including the Shrine of the Three Kings. The south tower is 533 steps with no lift — plan about 30–45 minutes — and the treasury is a separate indoor visit. The cathedral is immediately beside Köln Hauptbahnhof; no large suitcases in the nave.'],
    ],
    sources: [
      ['Kölner Dom — official tickets and FAQ', 'https://tickets.koelner-dom.de/'],
      ['UNESCO — Cologne Cathedral', 'https://whc.unesco.org/en/list/292/'],
    ],
  },
  'florence-duomo': {
    lastChecked: '15 December 2026',
    factBox: [
      ['Founded', 'Cathedral consecrated 1436; Brunelleschi dome'],
      ['UNESCO', 'Historic Centre of Florence, inscribed 1982'],
      ['Entry', 'Cathedral floor free; Opera Passes for Dome and companion monuments'],
      ['Tickets', 'Brunelleschi / Giotto / Ghiberti Passes via tickets.duomo.firenze.it only'],
      ['Typical visit', '30–60 minutes for the nave; half a day or more with a Pass'],
    ],
    faqs: [
      ['Is Florence Cathedral free to enter?', 'The cathedral floor is free — you do not need a Pass to enter the nave when it is open to visitors. The Dome, Bell Tower, Baptistery, Museum and Santa Reparata require a paid Opera Pass from the official shop, tickets.duomo.firenze.it; avoid non-Opera resellers.'],
      ['Which Florence Duomo Pass do I need?', 'The Brunelleschi Pass covers all monuments including the Dome; the Giotto Pass covers the Bell Tower, Baptistery, Museum and Santa Reparata; the Ghiberti Pass covers the Baptistery, Museum and Santa Reparata. Passes are valid for 3 calendar days from the selected date, and Dome and Bell Tower use timed slots — book the Dome slot early.'],
      ['What are Florence Cathedral opening hours?', 'The cathedral commonly has Monday–Saturday visitor windows and is closed to tourist visiting on Sundays and major feasts for worship; Pass monuments follow timed slots and seasonal calendars, and the Museo dell’Opera is closed the first Tuesday of the month when published. Verify current hours on duomo.firenze.it.'],
      ['How hard is the Florence Dome climb?', 'It is many steps with no lift, unsuitable for limited mobility and some medical conditions — plan accordingly and follow Opera luggage rules before entry. Shoulders and knees must be covered in the nave. Allow half a day or more if you combine the climb with the other Pass monuments.'],
    ],
    sources: [
      ['Opera di Santa Maria del Fiore — official tickets', 'https://tickets.duomo.firenze.it/en/'],
      ['UNESCO — Historic Centre of Florence', 'https://whc.unesco.org/en/list/174/'],
    ],
  },
  'holy-sepulchre': {
    lastChecked: '15 December 2026',
    factBox: [
      ['Founded', '4th-century origins; many rebuilds'],
      ['UNESCO', 'Old City of Jerusalem and its Walls, inscribed 1981'],
      ['Entry', 'Free; no ticket or reservation for ordinary visiting'],
      ['Typical visit', '1–2 hours, longer at Easter'],
      ['Dress', 'Covered shoulders and knees; remove hats in church'],
    ],
    faqs: [
      ['Is the Church of the Holy Sepulchre free to enter?', 'Yes. Entry is free, with no ticket and no reservation for ordinary visiting. Nearby sites may charge separately — do not buy “Holy Sepulchre tickets” from street sellers.'],
      ['What are the opening hours?', 'Hours are long but seasonal: listings commonly cite summer roughly 5:00 a.m.–8:45/9:00 p.m. and winter roughly 4:00 a.m.–7:00 p.m., with month-edge variations. Holy Week and Orthodox Holy Saturday follow special schedules, so verify current hours before travel.'],
      ['How long does a visit take?', 'Allow 1–2 hours including a moderate queue for the aedicule (the tomb), and longer at Easter. Arriving early shortens the tomb queue.'],
      ['What should I wear and how do I get there?', 'Cover shoulders and knees, remove hats in church, and wear comfortable shoes for slick, uneven stone. Walk through the Christian Quarter from Jaffa Gate or Damascus Gate; taxis stop outside the walls and the last stretch is always on foot.'],
    ],
    sources: [
      ['Christian Information Centre — opening hours of holy places', 'https://www.cicts.org/en/updated-opening-hours-holy-places-tourist-sites-holy-land'],
      ['UNESCO — Old City of Jerusalem and its Walls', 'https://whc.unesco.org/en/list/148/'],
    ],
  },
  mahabodhi: {
    lastChecked: '15 December 2026',
    factBox: [
      ['Founded', 'Ashokan foundations 3rd century BCE; present temple largely 5th–6th century'],
      ['UNESCO', 'Mahabodhi Temple Complex at Bodh Gaya, inscribed 2002'],
      ['Entry', 'General entry typically free; camera and gadget rules vary'],
      ['Typical visit', '2–4 hours'],
      ['Dress', 'Modest clothing; footwear removed where required'],
    ],
    faqs: [
      ['Is Mahabodhi Temple free to enter?', 'General entry to the complex is typically free. Separate charges are sometimes applied for cameras or video, and mobile phones or other gadgets may be restricted or prohibited inside — follow current on-site rules rather than assuming a fixed fee.'],
      ['What are the opening hours?', 'The main shrine commonly opens around 5:00 a.m. and closes around 9:00 p.m., with chanting blocks in the early morning and evening. Outer-complex rhythms can differ, so check on the day, especially during festivals.'],
      ['How long should I allow?', 'Plan 2–4 hours for the temple complex, including the Bodhi Tree, Vajrasana and circumambulation paths. Allow extra time for security screening and shoe storage, and more during large Buddhist gatherings.'],
      ['How do I get to Bodh Gaya?', 'Gaya Junction is the practical railhead; from there it is roughly 12–16 km by road to Bodh Gaya town. From Patna, road time is often three to four hours depending on traffic and season, so do not cut connections tight.'],
    ],
    sources: [
      ['Bodh Gaya Temple — official site', 'https://bodhgayatemple.com/original-home/'],
      ['UNESCO — Mahabodhi Temple Complex at Bodh Gaya', 'https://whc.unesco.org/en/list/1056/'],
    ],
  },
  'lotus-temple': {
    lastChecked: '25 December 2026',
    factBox: [
      ['Status', 'Bahai House of Worship, Kalkaji, open to all faiths'],
      ['Entry', 'Free for everyone; no ticket, booking or pass exists'],
      ['Closed', 'Every Monday, without exception'],
      ['Hours', 'Tue-Sun; closing listings conflict 17:00-19:00, arrive by 17:00'],
      ['Prayer services', 'Typically 10:00, 12:00, 15:00 and 17:00'],
      ['Nearest metro', 'Kalkaji Mandir (Violet + Magenta), about 400-500 m'],
    ],
    faqs: [
      ['Is the Lotus Temple free to enter?', 'Yes - free for Indian and foreign visitors alike, with no ticket, reservation or official pass. The garden information centre is also free and donations are voluntary. Ignore anyone selling entry passes or fast-track queues.'],
      ['What are the Lotus Temple opening hours?', 'It is closed every Monday. Tuesday to Sunday, published closing times conflict: December 2026 listings of the official visitor page give both 08:30-17:00 and 08:30-18:00, Delhi Tourism lists 09:00-17:30, and older seasonal listings give 19:00 in summer. Arrive by 17:00 to be safe, earlier on Sundays when the hall can pause entry if full.'],
      ['Which day is the Lotus Temple closed?', 'Monday, every week including public holidays, for maintenance. Prayer services with readings from several faiths are typically at 10:00, 12:00, 15:00 and 17:00 on open days.'],
      ['How do you get to the Lotus Temple by metro?', 'Ride to Kalkaji Mandir, the Violet and Magenta Line interchange, then walk about 400-500 metres (5-10 minutes) to the gate, following station signs - listings disagree on Gate 1 versus Gate 2. Okhla NSIC and Nehru Place are walkable backups.'],
    ],
    sources: [
      ['Bahai House of Worship - plan a visit (official)', 'https://bahaihouseofworship.in/plan-a-visit/'],
    ],
  },
  'paro-taktsang': {
    lastChecked: '15 December 2026',
    factBox: [
      ['Founded', 'Cliff hermitage tradition linked to Guru Rinpoche; buildings rebuilt after the 1998 fire'],
      ['Status', 'Vajrayana Buddhist monastery (Taktsang Palphug)'],
      ['Tickets', 'Monument entry via Bhutan Department of Tourism channels'],
      ['Typical visit', 'Half to full day; 2–3+ hour hike each way'],
      ['Dress', 'Modest clothing; sturdy shoes; shoes and hats off in shrine rooms'],
    ],
    faqs: [
      ['How do I buy Paro Taktsang tickets?', 'Monument entry is listed under Bhutan Department of Tourism monument fee schedules and is commonly handled at the Ramthangka trailhead counter and/or official online monument booking when that channel is open. Confirm current ngultrum rates through official channels; the Sustainable Development Fee is separate from site entry.'],
      ['Can I visit independently?', 'Foreign visitors generally travel under Bhutan’s tourism framework, with Sustainable Development Fee and licensed-operator context for many passports. Confirm what your itinerary includes — monument tickets, guide and transport — before setting out.'],
      ['How hard is the hike?', 'Plan a half to full day: 2–3+ hours up through pine forest to a café viewpoint, then a final descent and stair climb into the monastery, and 1.5–2.5 hours down. Start early, as same-day admission often closes by early afternoon.'],
      ['What should I wear?', 'Modest clothing covering shoulders and knees for monastery entry, sturdy shoes for the trail, and layers for cool cliff wind. Remove shoes and hats inside shrine spaces and follow photography rules strictly.'],
    ],
    sources: [
      ['Bhutan Tourism — official visitor information', 'https://bhutan.travel/'],
    ],
  },
  'milan-duomo': {
    lastChecked: '15 December 2026',
    factBox: [
      ['Founded', 'Gothic cathedral begun 1386'],
      ['Status', 'Catholic cathedral of Milan, dedicated to the Nativity of St Mary'],
      ['Tickets', 'Veneranda Fabbrica products via ticket.duomomilano.it'],
      ['Typical visit', '1.5–3 hours for the nave; more with museum and terraces'],
      ['Dress', 'Cover shoulders and knees; no beachwear'],
    ],
    faqs: [
      ['Where do I buy Milan Duomo tickets?', 'Through the Veneranda Fabbrica del Duomo: information at duomomilano.it and booking at ticket.duomomilano.it. Products typically split Duomo alone, Duomo plus Museum, and Terraces by stairs or lift, with combinations — buy the exact product you need before joining security lines.'],
      ['How long does a visit take?', 'Allow 1.5–3 hours for nave highlights. The museum and rooftop terraces each add meaningful time, so combining all three needs a half-day mindset rather than a short dash.'],
      ['What are the opening hours?', 'The cathedral commonly keeps long daytime hours with last entry earlier than closing, and museum closed days vary. Verify current hours and terrace times for your booked product on duomomilano.it.'],
      ['How do I get there and what should I wear?', 'Ride Milan Metro lines M1 or M3 to Duomo station and exit into Piazza del Duomo; cathedral, museum and terrace entries can involve separate queues. Cover shoulders and knees, keep quiet in the nave, and treat the terraces as part of the sacred complex.'],
    ],
    sources: [
      ['Duomo di Milano — official site', 'https://www.duomomilano.it/en/'],
      ['Duomo di Milano — official tickets', 'https://ticket.duomomilano.it/'],
    ],
  },
  bagan: {
    lastChecked: '24 December 2026',
    factBox: [
      ['Status', 'UNESCO temple plain, some 2,000 monuments near Nyaung-U'],
      ['Zone fee', 'Foreign 30,000 kyat cash, valid 3 days since Oct 2023'],
      ['Old rate', '25,000 kyat / 5 days - out of date'],
      ['Climbing', 'Banned; sunrise from free designated viewing mounds'],
      ['Getting around', 'E-bike roughly 6,000-12,000 kyat/day in 2026 listings'],
      ['Advisory', 'Check your government Myanmar advisory before planning'],
    ],
    faqs: [
      ['How much is the Bagan zone fee in 2026?', 'Foreign visitors pay 30,000 kyat, valid for three consecutive days, since 1 October 2023 according to the Department of Archaeology Bagan branch as reported in state media. It replaced 25,000 kyat for five days. Cash only at Nyaung-U airport, checkpoints and some hotels; keep the ticket for temple checks, and staying beyond three days means paying again.'],
      ['Can you climb a temple for sunrise in Bagan?', 'No - climbing is banned at the well-known temples including Shwesandaw. Sunrise and sunset are watched from free designated ground-level viewing mounds, or from the paid Nan Myint tower.'],
      ['How many days do you need in Bagan?', 'Two full days covers the main clusters at an easy pace; three days matches the zone ticket validity and leaves room for a slower repeat. Cluster by area - Nyaung-U/Old Bagan, central plain, southern villages.'],
      ['How do you get to Bagan?', 'Domestic flights to Nyaung-U airport (NYU) from Yangon (about 1h20) or Mandalay (shorter, thinner schedules), or overland/river. Inside the zone, e-bikes rent for roughly 6,000-12,000 kyat a day in 2026 listings.'],
    ],
    sources: [
      ['Myanmar Tourism — official visitor information', 'https://tourism.gov.mm/'],
      ['UNESCO — Bagan World Heritage listing', 'https://whc.unesco.org/en/list/1588/'],
    ],
  },
  ayutthaya: {
    lastChecked: '23 December 2026',
    factBox: [
      ['Founded', 'Ayutthaya kingdom capital from 1350; sacked 1767'],
      ['UNESCO', 'Historic City of Ayutthaya, inscribed 1991'],
      ['Tickets', 'Foreign 80 baht/site or 300 baht seven-site combined; Thai 10/40 baht'],
      ['Typical visit', 'Half to full day for the island circuit'],
      ['Dress', 'Cover shoulders and knees; do not climb restricted brickwork'],
    ],
    faqs: [
      ['How much are Ayutthaya tickets?', 'Foreign visitors pay 80 baht per ticketed site or 300 baht for the combined ticket covering all seven Fine Arts Department sites; Thai nationals pay 10 or 40 baht. The combined ticket pays off from the fourth site. Older guides quoting 50/220 baht predate the 2025 rate rise.'],
      ['What are the opening hours?', 'The seven ticketed sites open daily 08:00–18:00; treat 17:00 as the last sensible entry. Floodlit night openings are announced season by season, not a standing rule.'],
      ['How long does a visit take?', 'Half a day covers a focused island circuit such as Wat Phra Si Sanphet and Wat Mahathat. Allow a full day if you add west-bank Wat Chaiwatthanaram and slower photography.'],
      ['How do I get there from Bangkok?', 'Trains, buses and vans take roughly 1.5–2.5 hours depending on mode and traffic. On the historic island, bicycle, tuk-tuk and boat circuits are common — plan Wat Chaiwatthanaram deliberately, as it sits on the west bank.'],
    ],
    sources: [
      ['Tourism Authority of Thailand — official site', 'https://www.tourismthailand.org/'],
      ['UNESCO — Historic City of Ayutthaya', 'https://whc.unesco.org/en/list/576/'],
    ],
  },
  'tanah-lot': {
    lastChecked: '24 December 2026',
    factBox: [
      ['Status', 'Living Balinese Hindu sea temple on an offshore rock, Tabanan'],
      ['Tickets', 'Foreign adult IDR 75,000 cash at the gate; child IDR 40,000'],
      ['Hours', 'Daily about 07:00-19:00 WITA; sunset 18:06-18:47 by month'],
      ['Price rise', 'IDR 100,000 announced for April 2026, then postponed'],
      ['Access', 'Terraces and shore for visitors; inner courtyards for worshippers'],
      ['Dress', 'Sarong and sash; shoulders covered'],
    ],
    faqs: [
      ['How much is Tanah Lot entry in 2026?', 'Foreign adults pay IDR 75,000 and foreign children IDR 40,000, cash at the gate booth, in December 2026 listings checked against the official price list; Indonesian visitors pay IDR 30,000/20,000. A rise to IDR 100,000 announced for April 2026 was postponed, so guides quoting it are out of date. Parking and the kecak show are separate, as is Bali\'s IDR 150,000 visitor levy.'],
      ['What are the opening hours and sunset time?', 'About 07:00-19:00 WITA daily (some listings say booths open 06:00). Sunset falls between about 18:06 and 18:47 depending on the month; be inside by about 16:30 for a cliff spot, or come at 07:00 for a quiet visit.'],
      ['Can visitors enter the temple on the rock?', 'No - under Bali\'s 2025 rules foreign visitors stay out of the inner and middle courtyards unless praying in Balinese prayer dress. You watch from the cliff terraces and shore, reaching the islet base only at low tide as far as attendants allow.'],
      ['How do I get to Tanah Lot?', 'By car, scooter or tour - there is no practical public transport. Canggu is about 45-60 minutes, Seminyak/Kuta about 1-1.5 hours; a hired driver who waits beats hunting for a return car in the post-sunset crush.'],
    ],
    sources: [
      ['Tanah Lot — official ticket prices', 'https://tanahlot.id/page/harga-tiket'],
      ['Indonesia Travel — official tourism notices', 'https://www.indonesia.travel/'],
    ],
  },
  koyasan: {
    lastChecked: '15 December 2026',
    factBox: [
      ['Founded', 'Early 9th century, by Kūkai (Kōbō Daishi)'],
      ['UNESCO', 'Sacred Sites and Pilgrimage Routes in the Kii Mountain Range, inscribed 2004'],
      ['Tickets', 'Separate paid halls; Okunoin approach generally free'],
      ['Typical visit', 'Half day minimum; overnight temple lodging is the classic pattern'],
      ['Dress', 'Modest dress; no photography beyond Gobyo-bashi'],
    ],
    faqs: [
      ['Is there a single Koyasan ticket?', 'No. The Okunoin approach and mausoleum area are generally free, with offerings and goshuin separate, while Kongōbu-ji, the Kondō, Konpon Daitō and the Tokugawa mausoleum are separate paid halls. Confirm charges on Visit Wakayama or at each hall window.'],
      ['What are the opening hours?', 'Kongōbu-ji and the Danjo Garan halls commonly open around 8:30 a.m.–5:00 p.m., with seasonal variation at Okunoin. Check current hours at the halls or on visitwakayama.jp, and watch cable-car and bus last times on a day trip.'],
      ['How long should I allow?', 'Half a day covers Okunoin, Kongōbu-ji and the Garan at a minimum pace. Staying overnight in a shukubo (temple lodging) adds morning service and a fuller, quieter rhythm.'],
      ['How do I get to Mount Koya?', 'Take the Nankai Koya Line to Gokurakubashi, transfer to the Koyasan Cable Car, then the Nankai Rinkan Bus into town. A day trip from Osaka is possible with a very early start, but overnight is the classic pattern.'],
    ],
    sources: [
      ['Visit Wakayama — Kongōbu-ji (official)', 'https://visitwakayama.jp/en/attractions/detail_524.html'],
      ['UNESCO — Sacred Sites and Pilgrimage Routes in the Kii Mountain Range', 'https://whc.unesco.org/en/list/1142'],
    ],
  },
  boudhanath: {
    lastChecked: '24 December 2026',
    factBox: [
      ['Role', 'Kathmandu great Tibetan Buddhist stupa, clockwise kora'],
      ['Tickets', 'Foreign NPR 400 cash; SAARC NPR 100; Nepali free'],
      ['Hours', 'Precinct listed open 24 hours; counters roughly 05:00-19:00'],
      ['Children', 'Under 10 reported free'],
      ['Best time', 'Dawn and the hour before dusk for the kora'],
      ['From Thamel', 'Taxi 25-40 min, roughly NPR 400-700'],
    ],
    faqs: [
      ['How much does Boudhanath cost for foreigners?', 'NPR 400 in cash at the plaza entrance booths, per the Nepal Tourism Board fee table; SAARC nationals pay NPR 100, Nepali citizens enter free and children under 10 are reported free. Card payment is not reliably available and there is no official advance e-ticket.'],
      ['What are the opening hours?', 'Kathmandu Metropolitan City lists the precinct as open 24 hours, with the kora active from before sunrise to after dark. Ticket counters keep daytime hours, roughly 05:00-19:00 in 2026 listings, and monasteries open on their own schedules.'],
      ['Which direction do you walk around Boudhanath?', 'Clockwise, keeping the stupa on your right, with the flow of pilgrims. Ask before photographing monks or people at prayer, and get permission inside gompas.'],
      ['How do you get to Boudhanath from Thamel?', 'Taxi about 25-40 minutes for roughly NPR 400-700 agreed in advance, Pathao/inDrive usually cheaper, or a Ratna Park microbus toward Chabahil/Boudha for about NPR 30.'],
    ],
    sources: [
      ['Nepal Tourism Board — official visitor information', 'https://ntb.gov.np/'],
      ['UNESCO — Kathmandu Valley World Heritage listing', 'https://whc.unesco.org/en/list/121/'],
    ],
  },
  lalibela: {
    lastChecked: '22 December 2026',
    factBox: [
      ['Founded', '12th–13th century, attributed by tradition to King Lalibela'],
      ['UNESCO', 'Rock-Hewn Churches, Lalibela, inscribed 1978'],
      ['Status', 'Eleven monolithic churches still in active Ethiopian Orthodox use'],
      ['Tickets', 'Official cluster ticket at official windows; confirm price and validity days'],
      ['Typical visit', 'Half to full day for both clusters; 2–3 days with liturgy'],
      ['Dress', 'Shoulders and knees covered; shoes off in churches; white shawl welcome'],
    ],
    faqs: [
      ['How do Lalibela tickets work?', 'Visitors buy a multi-day church cluster ticket at official ticket points, often near major church gates. Published prices change and foreign-currency quotes are common, so pay only at official windows, get a receipt, and confirm the amount and validity days before paying.'],
      ['What are the opening hours?', 'Hours often cluster in morning and afternoon blocks with a midday break — patterns around 8:00–12:00 and 14:00–17:00 are commonly cited. Verify locally on arrival, because Sunday worship and feast days reshape tourist flow.'],
      ['How long do I need at Lalibela?', 'Half to a full day covers the main northern and southern clusters with a licensed guide. Allow two to three days if you are attending liturgy and acclimatising to the altitude.'],
      ['What should I wear, and can I take photos?', 'Cover shoulders and knees, wear shoes you can remove often, and bring socks for cold stone; a white shawl (netela) is appreciated. Photography rules vary by church and ceremony — ask first, and never photograph sensitive rites.'],
    ],
    sources: [
      ['UNESCO — Rock-Hewn Churches, Lalibela', 'https://whc.unesco.org/en/list/18'],
    ],
  },
  'hassan-ii-mosque': {
    lastChecked: '22 December 2026',
    factBox: [
      ['Status', 'Working Friday mosque on the Casablanca Corniche; guided visitor circuit only'],
      ['Tickets', 'FMH2 paid guided visit; foreign adult 140 dhs on the official price list'],
      ['Hours', 'Seasonal guided slots published by FMH2; Friday shorter, Ramadan differs'],
      ['Typical visit', 'About 1 hour guided circuit, plus security and ticket-line buffer'],
      ['Dress', 'Shoulders, torso and below the knees covered; no shorts or sleeveless tops; shoes off'],
    ],
    faqs: [
      ['Can non-Muslims visit Hassan II Mosque?', 'Yes, but only on the Fondation de la Mosquée Hassan II (FMH2) paid guided visit — there is no free roaming. The circuit typically covers the prayer hall, minaret hall areas as directed, and the ablution hall.'],
      ['How much is the guided visit?', 'The FMH2 official price list gives 140 dhs for foreign adults, with lower tiers for Moroccans, residents and students and private VIP visits by reservation. Confirm current rates on fmh2.ma before you go.'],
      ['When do guided visits run?', 'FMH2 publishes seasonal morning and afternoon windows: Friday schedules are shorter and Ramadan hours change. Confirm same-week slots on fmh2.ma and arrive early for security screening and ticket lines.'],
      ['What should I wear?', 'Cover shoulders, torso and below the knees — shorts and sleeveless clothes are forbidden — and remove shoes inside, where bags are typically provided. Video cameras and noisy devices are restricted under FMH2 rules.'],
    ],
    sources: [
      ['Fondation de la Mosquée Hassan II — paid guided visits', 'https://www.fmh2.ma/en/node/564'],
    ],
  },
  karnak: {
    lastChecked: '22 December 2026',
    factBox: [
      ['Founded', 'Pharaonic Theban sacred precinct, evolving over many dynasties'],
      ['UNESCO', 'Ancient Thebes with its Necropolis, inscribed 1979'],
      ['Tickets', 'Ministry of Tourism and Antiquities ticket via egymonuments.com or the gate; Mut precinct often separate'],
      ['Hours', 'Commonly about 06:00–17:00 with last entry earlier — verify MoTA listings'],
      ['Typical visit', '2–3 hours for the Amun precinct highlights'],
      ['Dress', 'Modest, sun-protective clothing and closed walking shoes; no climbing'],
    ],
    faqs: [
      ['Where do I buy Karnak tickets?', 'Through the Ministry of Tourism and Antiquities e-ticket portal at egymonuments.com or at the official gate. The Mut precinct is often a separate ticket, nationality and student tiers exist, and the Luxor Pass is an optional multi-site bundle — check inclusions and keep your ticket until exit.'],
      ['What are the opening hours?', 'Hours commonly run about 06:00–17:00 with last entry earlier, often around 16:00. Verify current hours on the MoTA listings before you go; the Sound and Light show is a separate evening product when scheduled.'],
      ['How long does a Karnak visit take?', 'Plan two to three hours for the main Amun circuit, including the Great Hypostyle Hall, and add time if the Mut precinct is open on its separate ticket.'],
      ['How do I get there, and what are the rules?', 'Karnak is on Luxor east bank, roughly 3 km north of Luxor Temple — taxi, caleche or tour bus to the visitor gate. Stay on marked routes, never climb columns or statues, and do not touch painted or carved surfaces.'],
    ],
    sources: [
      ['Ministry of Tourism and Antiquities — Karnak', 'https://egymonuments.gov.eg/archaeological-sites/karnak'],
      ['EgyMonuments — official Karnak tickets', 'https://egymonuments.com/en/locations/details/KarnakTemple'],
    ],
  },
  'doi-suthep': {
    lastChecked: '24 December 2026',
    factBox: [
      ['Founded', 'Lanna-era mountain relic chedi, 14th-century tradition'],
      ['Status', 'Living Northern Thai Theravada pilgrimage wat above Chiang Mai'],
      ['Tickets', 'Foreign entry 30 baht on site; Thai nationals free; funicular about 50 baht return'],
      ['Hours', 'Listings conflict (05:00-21:00 vs 06:00-20:00) — confirm on the day'],
      ['Park fee', '100 baht national-park fee applies to trails, not the temple by road'],
      ['Dress', 'Shoulders and knees covered; shoes off on shrine floors'],
    ],
    faqs: [
      ['How much does it cost to visit Doi Suthep?', 'Foreign visitors pay 30 baht at the top of the stairs, Thai nationals and children are reported free, and the 306 naga steps cost nothing. The funicular is about 50 baht return for foreigners; ask whether admission is included.'],
      ['Do I pay the national park fee?', 'Not for the temple by the main road. The 100-baht foreign-adult park fee (50 baht children, since 1 October 2025) applies to the Pha Lat nature trail, waterfalls and Doi Pui - Monk\'s Trail walkers do pay it.'],
      ['What are the opening hours?', 'Published hours conflict between 05:00-21:00 and 06:00-20:00 listings, the funicular runs roughly 06:00-18:00, and ceremonies can change access. Confirm the day\'s hours before a sunrise or evening plan.'],
      ['How do I get there from Chiang Mai?', 'Shared red songthaews from Chiang Mai University/zoo or Chang Phuak Gate cost about 40-60 baht a seat and leave when full, 30-45 minutes up the mountain road. Chartering with waiting is listed around 350-600 baht return.'],
    ],
    sources: [
      ['Tourism Authority of Thailand — Wat Phra That Doi Suthep', 'https://www.tourismthailand.org/Attraction/wat-phra-that-doi-suthep/'],
    ],
  },
  'ta-prohm': {
    lastChecked: '22 December 2026',
    factBox: [
      ['Founded', 'Late 12th / early 13th century, Jayavarman VII (Rajavihara)'],
      ['UNESCO', 'Angkor, inscribed 1992'],
      ['Tickets', 'Angkor Pass only, from Angkor Enterprise; no separate Ta Prohm ticket'],
      ['Hours', 'Park temples commonly about 07:30-17:30 — confirm current notices'],
      ['Typical visit', '1-2 hours on the Small Circuit'],
      ['Dress', 'Cover shoulders and knees (Angkor Code of Conduct); no climbing roots'],
    ],
    faqs: [
      ['Do I need a separate ticket for Ta Prohm?', 'No. Ta Prohm is inside Angkor Archaeological Park and entry is the Angkor Pass — 1, 3 or 7 days — bought only from Angkor Enterprise via its website, app, kiosks or official counters. Passes sold elsewhere are not valid.'],
      ['Can I climb the tree roots for photos?', 'No. The Angkor Code of Conduct bans climbing roots, walls and restricted blocks and touching carved stone. Some galleries run one-way or sit behind scaffolding for conservation; follow the signed route.'],
      ['What should I wear?', 'Cover shoulders and knees, wear sturdy shoes for uneven laterite and fallen blocks, and carry water — the shaded galleries are cooler than open stone but the circuit is still hot.'],
      ['When is the best time to visit Ta Prohm?', 'Early morning, for soft light through the canopy and thinner crowds at the root courtyards, ideally in the cooler months around November to February. Midday is hot and coach-heavy.'],
    ],
    sources: [
      ['Angkor Enterprise — official park passes', 'https://www.angkorenterprise.gov.kh/en'],
      ['UNESCO — Angkor', 'https://whc.unesco.org/en/list/668/'],
    ],
  },
  bayon: {
    lastChecked: '22 December 2026',
    factBox: [
      ['Founded', 'Late 12th / early 13th century, Jayavarman VII'],
      ['UNESCO', 'Angkor, inscribed 1992'],
      ['Tickets', 'Angkor Pass only, from Angkor Enterprise; no separate Bayon ticket'],
      ['Hours', 'Park temples commonly about 07:30-17:30 — confirm current notices'],
      ['Typical visit', '1-2 hours, usually after Angkor Wat on the Small Circuit'],
      ['Dress', 'Cover shoulders and knees (Angkor Code of Conduct); do not touch faces'],
    ],
    faqs: [
      ['Do I need a separate ticket for Bayon?', 'No. Bayon is at the centre of Angkor Thom inside the park, and entry is the Angkor Pass bought only from Angkor Enterprise. There is no Bayon-only gate ticket and passes sold elsewhere are not valid.'],
      ['Can I climb the face towers?', 'No. Climbing restricted towers and touching the carved faces or reliefs are banned under the Angkor Code of Conduct, and the central tower may close for conservation. Follow barriers and staff directions.'],
      ['How long do I need at Bayon?', 'Allow one to two hours for the galleries and upper terrace. On a Small Circuit day, give Bayon a cooler slot after Angkor Wat rather than the harshest midday hour.'],
      ['When is the best time to visit Bayon?', 'Early morning or late afternoon, when low light models the face towers and crowds thin, ideally around November to February. Midday light is harsh and the stone radiates heat.'],
    ],
    sources: [
      ['Angkor Enterprise — official park passes', 'https://www.angkorenterprise.gov.kh/en'],
      ['UNESCO — Angkor', 'https://whc.unesco.org/en/list/668/'],
    ],
  },
  'st-pauls-cathedral': {
    lastChecked: '22 December 2026',
    factBox: [
      ['Founded', 'Sir Christopher Wren\'s City of London cathedral, built after the Great Fire'],
      ['Status', 'Working Anglican cathedral and place of national liturgy'],
      ['Tickets', 'Sightseeing ticket for floor, crypt and Dome Galleries; worship free'],
      ['Hours', 'Sightseeing Mon-Sat from 08:30, last entry usually 16:00; Sunday worship'],
      ['Typical visit', '2-3 hours floor and crypt, plus Dome Galleries stair climb'],
      ['Dress', 'Respectful dress; silence in quire and chapels'],
    ],
    faqs: [
      ['Do I need a ticket for St Paul\'s Cathedral?', 'For sightseeing, yes: the cathedral\'s own ticket covers the cathedral floor, crypt and Dome Galleries when open (adult \u00a327 and child \u00a310.50 on the official planning page when checked, concessions aside). Attending a service or praying is free, but that is worship, not a sightseeing shortcut.'],
      ['Is St Paul\'s open for sightseeing on Sundays?', 'Normally no: Sundays are for worship. In the published season the cathedral sometimes opens the three Dome Galleries on Sundays, which is a narrower visit than the weekday floor, crypt and dome ticket. Check the cathedral calendar for your date.'],
      ['What are the opening hours?', 'Sightseeing commonly opens at 08:30 Monday to Saturday, with last entry usually at 16:00; the Dome Galleries open at 09:30 with last entry at 16:15. Services, state events and conservation move these times, so check the official calendar before booking.'],
      ['When is the best time to visit?', 'A weekday morning, arriving near opening if the dome climb matters. Saturday is the coach peak, and a late start is how visitors lose the galleries. Allow two to three hours plus the stairs.'],
    ],
    sources: [
      ['St Paul\'s Cathedral — planning your visit', 'https://www.stpauls.co.uk/planning-your-visit'],
      ['St Paul\'s Cathedral — visit us', 'https://www.stpauls.co.uk/visit-us'],
    ],
  },
  'santiago-de-compostela': {
    lastChecked: '22 December 2026',
    factBox: [
      ['Founded', 'Medieval pilgrimage cathedral over the shrine of Saint James'],
      ['UNESCO', 'Santiago de Compostela Old Town; Camino routes also inscribed'],
      ['Tickets', 'Basilica and Apostle\'s tomb free; museum, Portico and roofs ticketed'],
      ['Hours', 'Long daily basilica hours; shorter timed windows for paid visits'],
      ['Typical visit', '45-90 minutes basilica; half day with museum, Portico or roofs'],
      ['Dress', 'Modest dress; large Camino backpacks stay in lockers'],
    ],
    faqs: [
      ['Is Santiago Cathedral free to enter?', 'Yes: the basilica and the Apostle\'s tomb are free, with tourist circulation normally entering by the Porta de Praterias. What you pay for is the separate layer — museum, Portico of Glory and rooftop visits — booked through the cathedral\'s official visits channel. Confirm current rates there.'],
      ['Can I visit during the Pilgrim\'s Mass?', 'Attend it as worship, not as a tour: do not circulate as a sightseeing group during liturgy, and keep silence near the altar and tomb. Check the cathedral timetable so your visit and the Mass do not collide.'],
      ['Can I bring my Camino backpack inside?', 'No: large backpacks are not welcome in the cathedral. Use lockers first, and separate Pilgrim Office queues from cathedral time so you are not rushing the tomb with a full pack.'],
      ['When is the best time to visit?', 'Early morning or evening outside Mass times for the free basilica; book Portico and rooftop slots ahead in peak Camino months. Holy Years and major feasts are wonderful for pilgrims and hard for rushed sightseeing.'],
    ],
    sources: [
      ['Cathedral of Santiago de Compostela', 'https://catedraldesantiago.es/'],
      ['Cathedral visits — official booking', 'https://visitas.catedraldesantiago.es/'],
    ],
  },
  lourdes: {
    lastChecked: '22 December 2026',
    factBox: [
      ['Founded', 'Apparitions to Bernadette Soubirous, 1858'],
      ['Status', 'Marian pilgrimage sanctuary: Grotto, basilicas, baths, processions'],
      ['Tickets', 'Sanctuary entry free; no gate ticket (optional add-ons aside)'],
      ['Hours', 'Very long Grotto hours in season; winter closing listings conflict'],
      ['Typical visit', 'Half day for Grotto and basilicas; longer for full pilgrimage'],
      ['Dress', 'Modest dress; silence at the Grotto'],
    ],
    faqs: [
      ['Do I need a ticket to enter Lourdes sanctuary?', 'No. Entry to the sanctuary domain, the Grotto of Massabielle, the basilicas and the processions is free. Anything sold as a Lourdes admission ticket is transport, a hotel or a tour; optional museum or guided add-ons are separate.'],
      ['What are the Grotto opening hours?', 'The Grotto keeps very long hours in the pilgrimage season, roughly April to November, and shorter winter hours; published winter closing times conflict between listings. Confirm the day\'s Grotto, liturgy and procession times on the sanctuary\'s official schedule.'],
      ['Are the baths a visitor attraction?', 'No: the baths, confession and Eucharist are pastoral ministries. Keep silence at the Grotto, do not block processions for photos, and give pilgrims who are ill or disabled, and hospitalite volunteers, the right of way.'],
      ['When is the best time to visit Lourdes?', 'Early morning at the Grotto for calm, and the evening torchlight procession in season for the great gathering. Summer and Marian feasts such as 11 February and mid-August are densest; winter is quieter but cold and wet.'],
    ],
    sources: [
      ['Sanctuary of Our Lady of Lourdes', 'https://www.lourdes-france.com/'],
    ],
  },
  guadalupe: {
    lastChecked: '23 December 2026',
    factBox: [
      ['Founded', 'Modern basilica opened 1976; Tepeyac shrine tradition far older'],
      ['Status', 'Marian pilgrimage shrine of the tilma of St Juan Diego'],
      ['Tickets', 'Basilica entry free; no admission ticket'],
      ['Hours', 'Basilica Mon-Sun 06:00-21:00 on official timetable; chapels shorter'],
      ['Typical visit', '1-2 hours basilica and plaza; 2-3 hours full campus'],
      ['Dress', 'Modest dress enforced indoors; no caps in worship spaces'],
    ],
    faqs: [
      ['Do I need a ticket for the Basilica of Guadalupe?', 'No: entry to the modern basilica and the tilma viewing walkway is free. Optional museum areas may differ, so confirm on site, and check the shrine official horarios page for chapel and crypt windows.'],
      ['What is the dress code?', 'Modest dress is enforced in temples, chapels, museum and crypt: shrine guidance bars low-cut tops, bare midriffs, tank tops, short shorts, miniskirts and caps indoors. Cover shoulders and knees and dress before arrival.'],
      ['What are the opening hours?', 'The official timetable lists the basilica open Monday to Sunday from 06:00 to 21:00 with frequent Masses; the crypt and chapels keep shorter hours. Special liturgies move times, so check the official page for your day.'],
      ['When is the best time to visit?', 'An ordinary weekday morning. Sundays are busy and the days around 12 December are a mass pilgrimage; allow two to three hours for the full Tepeyac campus and arrive by Metro La Villa-Basilica.'],
    ],
    sources: [
      ['Basilica of Guadalupe — official hours', 'https://virgendeguadalupe.org.mx/horarios/'],
    ],
  },
  teotihuacan: {
    lastChecked: '23 December 2026',
    factBox: [
      ['Founded', 'Classic-period Mesoamerican sacred city, Avenue of the Dead'],
      ['UNESCO', 'Pre-Hispanic City of Teotihuacan, World Heritage'],
      ['Tickets', 'INAH ticket; 2026 listings MX$210, MX$105 Mexican/resident'],
      ['Hours', 'Commonly 08:00-17:00, last entry about 16:30; museums shorter'],
      ['Typical visit', '3-5 hours Avenue circuit plus site museums'],
      ['Dress', 'Sun protection, hat, walking shoes; little shade'],
    ],
    faqs: [
      ['Can I climb the pyramids at Teotihuacan?', 'Plan on no. Climbing the Pyramid of the Sun is prohibited, and reports on the Pyramid of the Moon first platform conflict between a 2026 closure notice and a reported reopening. See both from the ground and confirm any platform access at the gate on the day.'],
      ['How much is the ticket?', '2026 listings citing INAH put general admission at MX$210 and MX$105 for Mexican nationals and foreign residents with ID, with Sunday free entry for that group and site museums included. Confirm the current tariff through INAH before travel.'],
      ['What are the opening hours?', 'The zone commonly opens at 08:00 and closes at 17:00 with last entry around 16:30; museums keep shorter hours and equinox operativos can change rules. Verify current INAH listings for your date.'],
      ['When is the best time to visit?', 'At opening on a weekday, for cooler air and thinner Avenue crowds. Sundays are denser with national free entry, and midday heat with little shade is the main constraint.'],
    ],
    sources: [
      ['INAH e-boletos — official ticketing', 'https://ventadeboletosenlinea.inah.gob.mx/'],
    ],
  },
  'abu-simbel': {
    lastChecked: '23 December 2026',
    factBox: [
      ['Founded', '19th Dynasty rock temples of Ramesses II and Nefertari'],
      ['UNESCO', 'Nubian Monuments from Abu Simbel to Philae; rescued for Lake Nasser'],
      ['Tickets', 'MoTA official page: standard adult EGP 822, student EGP 445.5'],
      ['Hours', 'From 06:00, last entry 16:00, all seasons on official page'],
      ['Typical visit', '1.5-3 hours on site; half-day minimum from Aswan'],
      ['Dress', 'Modest, sun-protective clothing; closed shoes'],
    ],
    faqs: [
      ['How much are Abu Simbel tickets?', 'The official egymonuments page lists standard adult EGP 822 and student EGP 445.5, with Sun Alignment tickets on 22 February and 22 October at adult EGP 1,272 and student EGP 670.5; a lower separate tier is also listed. Confirm your category on the official page before booking.'],
      ['What are the opening hours?', 'The official ticket page lists opening from 06:00 with last entry at 16:00 in summer, winter and Ramadan alike. Sun Alignment mornings follow special arrangements, so verify before remote travel from Aswan.'],
      ['How do I get to Abu Simbel?', 'Base in Aswan and either fly to Abu Simbel or join an early licensed convoy or tour bus to the Lake Nasser site. It is a half-day minimum door to door; on site, walk the marked path between the Great and Small Temples.'],
      ['When is the best time to visit?', 'Earliest practical entry, before Lake Nasser heat builds and after checking your return flight or convoy. The 22 February and 22 October Sun Alignment mornings are spectacular but extreme peaks with special ticketing.'],
    ],
    sources: [
      ['MoTA e-tickets — Abu Simbel Temple', 'https://egymonuments.com/details/AbuSimbelTemple'],
      ['EgyMonuments — official site information', 'https://egymonuments.gov.eg/'],
    ],
  },
  tikal: {
    lastChecked: '23 December 2026',
    factBox: [
      ['Founded', 'Classic-period Maya capital in Peten rainforest'],
      ['UNESCO', 'Tikal National Park, cultural and natural World Heritage'],
      ['Tickets', 'Foreign adult Q150; sunrise/sunset add-on +Q100, guide extra'],
      ['Hours', 'Daily 06:00-18:00; sunrise 04:00-06:00, sunset 18:00-20:00 add-ons'],
      ['Typical visit', '4-6 hours Great Plaza, Temples I-IV, Mundo Perdido'],
      ['Dress', 'Closed shoes, insect repellent, water; jungle trails'],
    ],
    faqs: [
      ['How much is a Tikal ticket?', '2026 listings citing the Ministry of Culture portal put foreign adult entry at Q150, with sunrise or sunset entry a further Q100 each and an authorised guide paid separately. Guatemalan citizens pay far less with national ID. Buy the nationality-correct category on the official portal or at BANTRAB.'],
      ['Can I watch sunrise at Tikal?', 'Yes, as a paid add-on: sunrise entry runs 04:00-06:00 and needs the park ticket, the sunrise ticket and an authorised guide, arranged the day before from Flores or El Remate. It is not a walk-in before opening.'],
      ['What are the opening hours?', 'The park opens daily 06:00 to 18:00. Sunrise (04:00-06:00) and sunset (18:00-20:00) are separate guided add-on windows outside those hours.'],
      ['When is the best time to visit?', 'Early morning for cooler air, canopy mist and wildlife; dry season roughly November to April for firmer trails. Allow four to six hours and carry water and insect repellent.'],
    ],
    sources: [
      ['Ministry of Culture — official ticket portal', 'https://boletos.culturaguate.gob.gt/'],
    ],
  },
  delphi: {
    lastChecked: '23 December 2026',
    factBox: [
      ['Founded', 'Pan-Hellenic sanctuary of Apollo, oracle of Delphi'],
      ['UNESCO', 'Archaeological Site of Delphi, World Heritage'],
      ['Tickets', 'EUR 20 full / EUR 10 reduced, site and museum combined'],
      ['Hours', 'Winter 08:30-15:30; summer from 08:00, to 20:00 in August'],
      ['Typical visit', '3-4 hours archaeological site plus museum'],
      ['Dress', 'Hat, water, grippy shoes for steep uneven stone'],
    ],
    faqs: [
      ['How much is a Delphi ticket?', 'Listings citing the Hellenic Ministry of Culture and Hellenic Heritage put the combined site-and-museum ticket at EUR 20 full and EUR 10 reduced, one price all year. Buy at the ticket office or through the official Hellenic Heritage e-ticket site.'],
      ['What are the opening hours?', 'From 1 November to 31 March, 08:30 to 15:30 with last entry 15:10. From 1 April the site opens 08:00 and runs to 20:00 through August, closing earlier through September and October. Closed 1 January, 25 March, Orthodox Easter Sunday, 1 May and 25-26 December.'],
      ['Is the museum included?', 'Yes: one ticket covers the archaeological site and the Archaeological Museum, where the Charioteer is displayed. Do not buy twice, and do not skip the museum.'],
      ['When is the best time to visit?', 'Early morning or late afternoon in summer; in winter, arrive early because the 15:30 close punishes a late Athens day trip. Recent notices have listed the Stadium, Kastalia Spring and Athena Pronaia as closed, so check before going.'],
    ],
    sources: [
      ['Hellenic Heritage — official e-tickets', 'https://tickets.hh.gr/'],
    ],
  },
  'canterbury-cathedral': {
    lastChecked: '23 December 2026',
    factBox: [
      ['Founded', 'Seat of the Archbishop of Canterbury; Becket martyrdom 1170'],
      ['Status', 'Mother church of the Anglican Communion, working cathedral'],
      ['Tickets', 'GBP 18 Oct-Mar / 19.50 Apr-Sep / 21 Jul-Aug weekends; annual pass'],
      ['Hours', 'Mon-Sat 10:00-17:00, last 16:00; Sun church from 12:30'],
      ['Typical visit', '1-3 hours cathedral, crypt, cloisters and precincts'],
      ['Dress', 'Respectful dress; worship and chapel prayer free'],
    ],
    faqs: [
      ['How much is Canterbury Cathedral entry?', 'The official plan-your-visit page lists seasonal sightseeing admission at GBP 18 from October to March, GBP 19.50 April to September and GBP 21 on July and August weekends. Every ticket is valid as an annual pass for a year from booking.'],
      ['What are the opening times?', 'Monday to Saturday 10:00 to 17:00 with last admission 16:00. Sunday 11:30 to 17:00, but the church itself opens at 12:30, with grounds and shop only before that. Areas can close at short notice for services, so check the closures list on the day.'],
      ['Is it free to attend a service?', 'Yes: it is always free to attend a service of worship or come into a chapel to pray. The ticket covers sightseeing entry to the cathedral, precincts and gardens.'],
      ['When is the best time to visit?', 'A weekday morning for calm, allowing one to three hours. On Sunday plan for after 12:30, and consider free Evensong as worship to end the day, confirming service times officially.'],
    ],
    sources: [
      ['Canterbury Cathedral — plan your visit', 'https://www.canterbury-cathedral.org/plan-your-visit'],
    ],
  },
}
