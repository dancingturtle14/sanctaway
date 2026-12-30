// SanctaWay clean rebuild (2026-12-30): zero-dependency static generator.
// Asia slow living / digital nomad / semi-retirement. Old temple atlas retired;
// legacy URLs redirect via 404.html.
import { mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { cities } from './cities.mjs'

const SITE = 'https://sanctaway.com'
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')
const money = n => 'US$' + n.toLocaleString('en-US')

const CSS = `
:root{--paper:#f7f2e7;--ink:#1c1913;--soft:#4a4438;--muted:#7a7263;--line:#ddd2bd;--red:#9c3b2e;--card:#fffdf6}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--paper);color:var(--ink);font:17px/1.65 Georgia,'Times New Roman',serif}
a{color:inherit}.wrap{max-width:1120px;margin:0 auto;padding:0 20px}
header{border-bottom:1px solid var(--line);background:var(--paper);position:sticky;top:0;z-index:10}
.nav{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 0;flex-wrap:wrap}
.logo{font-size:26px;font-weight:700;letter-spacing:.02em;text-decoration:none}.logo span{color:var(--red)}
nav{display:flex;gap:20px;flex-wrap:wrap;font:600 13px/1 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase}
nav a{text-decoration:none}nav a:hover{color:var(--red)}
.hero{padding:72px 0 48px;border-bottom:3px double var(--ink)}
.kicker{font:700 12px system-ui;letter-spacing:.22em;text-transform:uppercase;color:var(--red);margin:0 0 14px}
h1{font-size:clamp(42px,7vw,76px);line-height:1.02;margin:0 0 18px;font-weight:500}
h1 em{color:var(--red)}h2{font-size:clamp(28px,4vw,40px);font-weight:500;margin:0 0 8px}
h3{font-size:24px;font-weight:500;margin:0 0 6px}
.lede{font-size:20px;color:var(--soft);max-width:680px}
.btn{display:inline-block;background:var(--ink);color:var(--paper);padding:12px 22px;text-decoration:none;font:600 14px system-ui;letter-spacing:.06em;margin:10px 10px 0 0}
.btn.alt{background:transparent;color:var(--ink);border:1px solid var(--ink)}
section{padding:48px 0}.head{display:flex;justify-content:space-between;align-items:baseline;gap:16px;border-bottom:1px solid var(--ink);padding-bottom:10px;margin-bottom:24px;flex-wrap:wrap}
.head a{font:600 13px system-ui;letter-spacing:.06em;text-transform:uppercase;color:var(--red);text-decoration:none}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:1px;background:var(--line);border:1px solid var(--line)}
.card{background:var(--card);padding:26px;text-decoration:none;display:block}
.card:hover{background:#fff8ea}.card .no{font:700 12px system-ui;color:var(--muted);letter-spacing:.2em}
.card .cty{font:700 12px system-ui;letter-spacing:.18em;text-transform:uppercase;color:var(--red);margin:10px 0 4px}
.card p{color:var(--soft);margin:6px 0}.price{font:700 14px system-ui;margin-top:14px}
.facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:1px;background:var(--line);border:1px solid var(--line);margin:28px 0}
.fact{background:var(--card);padding:18px}.fact b{display:block;font:700 11px system-ui;letter-spacing:.16em;text-transform:uppercase;color:var(--muted);margin-bottom:6px}
.prose{max-width:720px}.prose p{color:var(--soft)}
.note{border-left:3px solid var(--red);padding:4px 0 4px 16px;color:var(--soft);margin:24px 0}
footer{border-top:3px double var(--ink);padding:36px 0 48px;margin-top:24px;color:var(--muted);font-size:15px}
footer nav{margin:14px 0}
label{display:block;font:600 13px system-ui;letter-spacing:.05em;margin:18px 0 6px}
input,select,textarea{width:100%;padding:12px;border:1px solid var(--line);background:#fff;font:16px system-ui}
.out{background:var(--ink);color:var(--paper);padding:24px;margin-top:24px}.out b{font-size:30px;display:block}
@media(max-width:640px){.hero{padding:44px 0 32px}section{padding:34px 0}nav{gap:14px}}
`

function page(path, title, desc, body, extra='') {
  return { path, html: `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${path}"><link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>S</text></svg>">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="website">
<script async src="https://www.googletagmanager.com/gtag/js?id=G-CZFD8PKMWN"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-CZFD8PKMWN')</script>
<style>${CSS}</style>${extra}</head><body>
<header><div class="wrap nav"><a class="logo" href="/">Sancta<span>Way</span></a>
<nav><a href="/slow-living/">Slow Living</a><a href="/calculator/">Calculator</a><a href="/contribute/">Contribute</a><a href="/about/">About</a></nav></div></header>
<main class="wrap">${body}</main>
<footer><div class="wrap"><a class="logo" href="/">Sancta<span>Way</span></a>
<p>Asia slow living, digital-nomad bases and semi-retirement planning — honest costs, real neighbourhoods, and the sacred places that keep a city honest.</p>
<nav><a href="/slow-living/">Slow Living</a><a href="/calculator/">Calculator</a><a href="/contribute/">Contribute</a><a href="/about/">About</a><a href="/privacy/">Privacy</a><a href="/contact/">Contact</a></nav>
<p>Costs are planning ranges checked 30 December 2026, not quotes. Visa and tax rules change — always verify with official sources. © 2026 SanctaWay.</p></div></footer>
</body></html>` }
}

const cityCard = (c,i) => `<a class="card" href="/slow-living/${c.slug}/">
<div class="no">No. ${String(i+1).padStart(2,'0')}</div><p class="cty">${esc(c.country)}</p>
<h3>${esc(c.name)}</h3><p>${esc(c.hook)}</p>
<p class="price">${money(c.monthlyUsd[0])}–${money(c.monthlyUsd[1])} / month</p></a>`

const pages = []

pages.push(page('/', 'SanctaWay — Asia slow living, digital nomad & semi-retirement',
 'City guides for digital nomads and semi-retirement planners in Asia: monthly costs, neighbourhoods, coworking, gyms, saunas and sacred places.',
 `<div class="hero"><p class="kicker">Asia slow living · Digital nomad · Semi-retirement</p>
<h1>Live slower,<br><em>somewhere in Asia.</em></h1>
<p class="lede">Six honest city guides for people who work from a laptop, train in the morning, and want a life that costs less and means more — monthly budgets, neighbourhoods, coworking, gyms &amp; saunas, and one sacred place per city to keep it grounded.</p>
<a class="btn" href="/slow-living/">Browse the cities</a><a class="btn alt" href="/calculator/">Run the numbers</a></div>
<section><div class="head"><h2>Slow-living cities</h2><a href="/slow-living/">All guides →</a></div>
<div class="grid">${cities.map(cityCard).join('')}</div></section>
<section><div class="head"><h2>How SanctaWay works</h2></div><div class="grid">
<div class="card"><div class="no">01</div><h3>Pick a base</h3><p>Compare monthly costs and neighbourhoods across six proven nomad and semi-retirement bases.</p></div>
<div class="card"><div class="no">02</div><h3>Run the numbers</h3><p>Our calculator turns a monthly budget into the savings target behind it — no spreadsheets needed.</p></div>
<div class="card"><div class="no">03</div><h3>Contribute</h3><p>Lived somewhere we haven't? Submit a place or a correction. Every submission is editor-reviewed before it appears.</p></div>
</div></section>`))

pages.push(page('/slow-living/', 'Slow-living cities in Asia — SanctaWay',
 'Da Nang, Chiang Mai, Penang, Bali, Bangkok and Taipei compared for digital nomads and semi-retirement: costs, neighbourhoods, coworking and downsides.',
 `<div class="hero"><p class="kicker">The shortlist</p><h1>Six cities,<br><em>one slower life.</em></h1>
<p class="lede">Chosen for the same bundle: affordable rent, fast internet, a gym-and-sauna routine, good food, and a sacred place worth slowing down for. Costs are planning ranges for a comfortable single person, checked 30 December 2026.</p></div>
<section><div class="grid">${cities.map(cityCard).join('')}</div>
<p class="note">Ranges cover rent, food, coworking, gym and local transport. They are not quotes — your mileage will vary by neighbourhood and season.</p></section>`))

for (const c of cities) {
  pages.push(page(`/slow-living/${c.slug}/`, `${c.name} slow-living guide — costs, neighbourhoods, nomad life | SanctaWay`,
   `${c.hook} Monthly budget ${money(c.monthlyUsd[0])}–${money(c.monthlyUsd[1])}, best neighbourhoods, coworking, visa notes and honest downsides.`,
   `<div class="hero"><p class="kicker">${esc(c.country)} · Slow-living guide</p>
<h1>${esc(c.name)}</h1><p class="lede">${esc(c.hook)}</p></div>
<div class="facts">
<div class="fact"><b>Monthly budget</b>${money(c.monthlyUsd[0])}–${money(c.monthlyUsd[1])}</div>
<div class="fact"><b>Rent (1-bed)</b>${money(c.rentUsd[0])}–${money(c.rentUsd[1])} / month</div>
<div class="fact"><b>Best for</b>${esc(c.bestFor)}</div>
<div class="fact"><b>Sacred anchor</b>${esc(c.sacredName)}</div></div>
<section class="prose"><h2>Where to live</h2><p>${c.neighbourhoods.map(esc).join(' · ')}</p>
<h2>Working from here</h2><p>${esc(c.nomad)}</p>
<h2>Visas &amp; staying longer</h2><p>${esc(c.visaNote)}</p>
<h2>The honest downside</h2><p>${esc(c.watchOut)}</p>
<p class="note">Planning ranges checked 30 December 2026. Verify visa, tax and prices with official and local sources before committing.</p>
<p><a href="/calculator/">What would this cost you? Run the calculator →</a><br>
<a href="/slow-living/">← All slow-living cities</a></p></section>`))
}

pages.push(page('/calculator/', 'Cost & semi-retirement calculator — SanctaWay',
 'Turn a monthly slow-living budget in Asia into the savings target behind it, using the 4% rule.',
 `<div class="hero"><p class="kicker">Do the maths</p><h1>What does slower<br><em>actually cost?</em></h1>
<p class="lede">Pick a city budget, add your own spending, and see the savings target that funds it at a 4% withdrawal rate.</p></div>
<section class="prose">
<label>City</label><select id="city">${cities.map(c=>`<option value="${(c.monthlyUsd[0]+c.monthlyUsd[1])/2}">${esc(c.name)} — ~${money(Math.round((c.monthlyUsd[0]+c.monthlyUsd[1])/2))}/mo</option>`).join('')}</select>
<label>Your monthly spending (US$)</label><input id="spend" type="number" min="0" step="50">
<label>Years until you want this life</label><input id="years" type="number" min="0" max="40" value="10">
<label>Assumed annual return (%)</label><input id="ret" type="number" min="0" max="15" step="0.5" value="6">
<div class="out" id="out"></div>
<p class="note">Illustration only, not financial advice. The 4% rule is a planning heuristic; returns are not guaranteed.</p></section>
<script>
const $=id=>document.getElementById(id),fmt=n=>'US$'+Math.round(n).toLocaleString('en-US');
function sync(){$('spend').value=$('city').value;calc()}
function calc(){const m=+$('spend').value||0,y=+$('years').value||0,r=(+$('ret').value||0)/100;
const target=m*12/0.04,monthly=r>0?target*r/12/(Math.pow(1+r/12,y*12)-1):(y?target/(y*12):target);
$('out').innerHTML='Savings target (4% rule)<b>'+fmt(target)+'</b>'+(y?'Save about <b style="display:inline;font-size:20px">'+fmt(monthly)+'/month</b> for '+y+' years at '+($('ret').value)+'% to get there.':'');}
['spend','years','ret'].forEach(id=>$(id).addEventListener('input',calc));
$('city').addEventListener('change',sync);sync();
</script>`))

pages.push(page('/contribute/', 'Contribute a place — SanctaWay',
 'Submit a slow-living city, neighbourhood, coworking space, gym, sauna or sacred place. Editor-reviewed before publishing.',
 `<div class="hero"><p class="kicker">Community</p><h1>Know a place<br><em>we should?</em></h1>
<p class="lede">SanctaWay grows by field notes, not scrapers. Tell us about a base, a neighbourhood, a recovery gym or a sacred corner — every submission is read and checked by an editor before anything is published. Nothing goes live automatically.</p></div>
<section class="prose">
<label>Place / city</label><input id="place" placeholder="e.g. Da Nang, Vietnam">
<label>Your field note</label><textarea id="note" rows="6" placeholder="Costs, neighbourhood, what makes it work, what to watch out for…"></textarea>
<label>Your name or handle (optional)</label><input id="who">
<p><button class="btn" id="send" type="button">Submit for review</button></p>
<p class="note">Submitting opens a public review queue on GitHub where editors moderate entries. Please don't include private contact details in your note.</p></section>
<script>
document.getElementById('send').onclick=()=>{const p=document.getElementById('place').value.trim(),n=document.getElementById('note').value.trim(),w=document.getElementById('who').value.trim();
if(!p||!n){alert('Please add a place and a field note.');return}
const title=encodeURIComponent('[Contribute] '+p),body=encodeURIComponent('Place: '+p+'\\n\\n'+n+(w?'\\n\\n— '+w:''));
location.href='https://github.com/dancingturtle14/sanctaway/issues/new?title='+title+'&body='+body};
</script>`))

pages.push(page('/about/', 'About SanctaWay',
 'SanctaWay is an independent guide to slow living, digital-nomad bases and semi-retirement in Asia.',
 `<div class="hero"><p class="kicker">About</p><h1>Slower, on purpose.</h1></div>
<section class="prose"><p>SanctaWay started as an atlas of the world's sacred places. In December 2026 we rebuilt it around a simpler question: where in Asia can you live well, work remotely, stay healthy, and spend less than you do now?</p>
<p>We publish a small number of city guides and keep them honest: planning-range costs with dates, named neighbourhoods, visa caveats, and the downside of every place we recommend. Each city keeps one sacred anchor — a temple, mosque or shrine worth visiting slowly — because a good base is about more than rent and wifi.</p>
<p>Community submissions are editor-reviewed before publishing. Corrections are welcome via the <a href="/contribute/">contribute page</a>.</p></section>`))

pages.push(page('/privacy/', 'Privacy — SanctaWay', 'How SanctaWay handles data.',
 `<div class="hero"><p class="kicker">Privacy</p><h1>Privacy, plainly.</h1></div>
<section class="prose"><p>SanctaWay is a static website. We use Google Analytics to understand aggregate traffic, and advertising partners (such as Google AdSense) may use cookies to serve and measure ads. You can block cookies in your browser; the site works without them.</p>
<p>Community submissions are sent to a public GitHub review queue — anything you write there is public, so don't include private details. We don't sell personal data, and we don't run accounts or mailing lists.</p>
<p>Questions: see the <a href="/contact/">contact page</a>.</p></section>`))

pages.push(page('/contact/', 'Contact — SanctaWay', 'Contact SanctaWay.',
 `<div class="hero"><p class="kicker">Contact</p><h1>Say hello.</h1></div>
<section class="prose"><p>Corrections, contributions and partnerships all start on the <a href="/contribute/">contribute page</a>, which opens our public, editor-moderated review queue. That keeps every suggestion visible and accountable — including ours.</p></section>`))

rmSync('dist', { recursive: true, force: true })
for (const p of pages) {
  const dir = 'dist' + p.path
  mkdirSync(dir, { recursive: true })
  writeFileSync(dir + 'index.html', p.html)
}
// Legacy redirects: old atlas URLs land on the new shortlist (GitHub Pages 404 handler).
writeFileSync('dist/404.html', `<!doctype html><meta charset="utf-8"><title>Redirecting — SanctaWay</title>
<script>var p=location.pathname;
var to='/slow-living/';
if(/^\\/(temple|explore|region|religion)\\//.test(p)||p==='/explore/')to='/slow-living/';
location.replace(to);</script>
<p>This page moved. <a href="/slow-living/">Continue to SanctaWay slow-living cities →</a></p>`)
writeFileSync('dist/CNAME', 'sanctaway.com\n')
writeFileSync('dist/ads.txt', 'google.com, pub-5238177146851721, DIRECT, f08c47fec0942fa0\n')
writeFileSync('dist/robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: https://sanctaway.com/sitemap.xml\n')
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  pages.map(p => `  <url><loc>${SITE}${p.path}</loc><lastmod>2026-12-30</lastmod></url>`).join('\n') + '\n</urlset>\n')
writeFileSync('dist/llms.txt', `# SanctaWay\nAsia slow living, digital-nomad bases and semi-retirement city guides.\n\n` +
  pages.map(p => `- ${SITE}${p.path}`).join('\n') + '\n')
console.log('Built', pages.length, 'pages')
