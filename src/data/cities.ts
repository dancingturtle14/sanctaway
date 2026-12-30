export type City = {
  slug: string; name: string; country: string; hook: string;
  monthlyUsd: [number, number]; rentUsd: [number, number];
  bestFor: string; neighbourhoods: string[]; nomad: string;
  visaNote: string; sacredId: string; sacredName: string;
  watchOut: string;
}
export const cities: City[] = [
  { slug:'da-nang', name:'Da Nang', country:'Vietnam', hook:'A beach city where the morning swim, the gym and the laptop can all happen before lunch.',
    monthlyUsd:[900,1400], rentUsd:[350,650], bestFor:'Beach + gym + sauna routines on a modest budget',
    neighbourhoods:['My Khe beachfront','An Thuong expat quarter','Son Tra peninsula edge'],
    nomad:'Growing cafe and coworking scene around An Thuong; beach clubs and recovery gyms (sauna, cold plunge) are the draw. Internet is generally fast in newer buildings — test before signing a lease.',
    visaNote:'Vietnam e-visa rules and stay lengths change; check the official immigration portal before planning a long stay. Working for foreign clients is a grey area in many nomad hubs — get advice for your situation.',
    sacredId:'my-son', sacredName:'My Son Sanctuary', watchOut:'Rainy season (roughly Sep–Dec) brings heavy rain and occasional flooding; summer is hot and humid.' },
  { slug:'chiang-mai', name:'Chiang Mai', country:'Thailand', hook:'The original nomad capital: mountain air, temple bells, and a coworking desk for the price of two coffees back home.',
    monthlyUsd:[900,1500], rentUsd:[300,600], bestFor:'Deep nomad community and low day-to-day costs',
    neighbourhoods:['Nimman','Old City moat','Santitham'],
    nomad:'One of Asia\'s densest coworking and meetup scenes. Gyms and Muay Thai camps double as social life. Fast fibre is standard in condos.',
    visaNote:'Thailand offers tourist entries and longer-stay options (including remote-work oriented visas) with changing terms — verify on official Thai immigration / embassy pages.',
    sacredId:'doi-suthep', sacredName:'Wat Phra That Doi Suthep', watchOut:'Burning season smoke (roughly Feb–Apr) can make air quality poor; many residents leave for those months.' },
  { slug:'penang', name:'Penang (George Town)', country:'Malaysia', hook:'Heritage shophouses, hawker food worth planning a day around, and English everywhere.',
    monthlyUsd:[1000,1600], rentUsd:[400,750], bestFor:'Food, walkability and an easy English-speaking landing',
    neighbourhoods:['George Town heritage core','Gurney / Pulau Tikus','Tanjung Bungah'],
    nomad:'Smaller nomad scene than Bangkok or Bali, but cafes and coworking spaces cluster in George Town. Malaysia\'s infrastructure makes admin and healthcare straightforward.',
    visaNote:'Malaysia has digital-nomad and long-stay programmes (e.g. DE Rantau, MM2H variants) with income thresholds that change — check official sources.',
    sacredId:'kek-lok-si', sacredName:'Kek Lok Si Temple', watchOut:'Heat and humidity year-round; heritage-core traffic is slow at peak hours.' },
  { slug:'bali', name:'Bali (Canggu / Ubud)', country:'Indonesia', hook:'Surf at dawn, sauna and ice bath at noon, deep work by afternoon — the slow-living template everyone copies.',
    monthlyUsd:[1100,1900], rentUsd:[450,900], bestFor:'Wellness infrastructure: gyms, saunas, cold plunges, coworking',
    neighbourhoods:['Canggu (Berawa / Pererenan)','Ubud','Sanur (quieter)'],
    nomad:'The most mature wellness-nomad ecosystem in Asia: recovery clubs, coworking villas and community events. Prices in Canggu have risen; Ubud and Sanur are calmer.',
    visaNote:'Indonesia\'s visa options for remote workers and longer stays evolve frequently — verify current categories and tax implications officially.',
    sacredId:'uluwatu', sacredName:'Uluwatu Temple', watchOut:'Traffic between hubs is slow; rainy season and tourist peaks change both prices and mood.' },
  { slug:'bangkok', name:'Bangkok', country:'Thailand', hook:'A megacity that still lets you live softly: canals, temples, and world-class hospitals ten minutes from your desk.',
    monthlyUsd:[1100,2000], rentUsd:[450,900], bestFor:'Healthcare, connectivity and city energy with soft corners',
    neighbourhoods:['Ari','Thonglor / Ekkamai','Sathorn / Silom'],
    nomad:'Endless coworking, gyms and cafes; excellent private healthcare makes it a semi-retirement base candidate. BTS/MRT-adjacent condos keep life simple.',
    visaNote:'Same Thai visa landscape as Chiang Mai — long-stay and remote-work routes exist with changing conditions; verify officially.',
    sacredId:'wat-arun', sacredName:'Wat Arun', watchOut:'Air quality and heat can be hard work; choose neighbourhood and building carefully.' },
  { slug:'taipei', name:'Taipei', country:'Taiwan', hook:'Night markets, hot springs and mountain trails — with the calmest big-city manners in Asia.',
    monthlyUsd:[1400,2200], rentUsd:[600,1100], bestFor:'Safety, healthcare, food and easy nature escapes',
    neighbourhoods:["Da'an",'Zhongshan','Xinyi (pricier)'],
    nomad:'Fast internet, reliable transit and a friendly cafe culture. Costs are higher than Southeast Asia but quality of life per dollar is hard to beat.',
    visaNote:'Taiwan has employment gold-card and other long-stay routes with specific criteria — check official National Immigration Agency guidance.',
    sacredId:'longshan-temple', sacredName:'Longshan Temple', watchOut:'Summer typhoons and humidity; rent for larger flats climbs quickly in central districts.' },
]
export const getCity = (slug: string) => cities.find((c) => c.slug === slug)
