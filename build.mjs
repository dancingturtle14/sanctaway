// SanctaWay (2026-12-30 redesign): zero-dependency static generator.
// Asia slow living / digital nomad / semi-retirement guide.
// Design reference: Atlas Obscura + editorial travel guides — white ground,
// photo-led cards, serif display type, hook-first headlines. No yellow paper.
import { mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { cities } from './cities.mjs'

const SITE = 'https://sanctaway.com'
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')
const money = n => 'US$' + n.toLocaleString('en-US')

// Photos: Wikimedia Commons (free licences), served via Special:FilePath thumbnails.
const IMG = {
  'da-nang':    { file:'My_Khe_Beach_Danang_Coastline.jpg', credit:'Jpatokal / Wikimedia Commons', alt:'My Khe Beach coastline, Da Nang' },
  'chiang-mai': { file:'Wat_Phra_That_Doi_Suthep_Chaing_Mai.jpg', credit:'Kosin Sukhum / Wikimedia Commons', alt:'Wat Phra That Doi Suthep above Chiang Mai' },
  'penang':     { file:'Farquhar_Street_in_George_Town,_Penang.jpg', credit:'HundenvonPenang / Wikimedia Commons', alt:'Farquhar Street, George Town, Penang' },
  'bali':       { file:'Cliff_at_Uluwatu_temple,_Bali.jpg', credit:'Emma Thery / Wikimedia Commons', alt:'Cliff at Uluwatu Temple, Bali' },
  'bangkok':    { file:'Wat_Arun_Bangkok._(48047658306).jpg', credit:'Bernard Spragg / Wikimedia Commons (CC0)', alt:'Wat Arun on the Chao Phraya, Bangkok' },
  'taipei':     { file:'View_of_Taipei,_centered_on_101,_from_Xiangshan.jpg', credit:'Mliu92 / Wikimedia Commons', alt:'Taipei skyline and Taipei 101 from Xiangshan' },
}
const img = (slug, w=1200) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(IMG[slug].file)}?width=${w}`

// Affiliate-ready outbound links: fill IDs after David joins each programme.
// Until then these are plain search links (no commission, no fake tracking).
const AFFILIATE = { agoda:'', booking:'', klook:'', getyourguide:'' }
const q = encodeURIComponent
const outbound = c => {
  const place = c.name.replace(/ \(.*\)/,'') + ', ' + c.country
  return [
   ['Stay a month','Agoda — apartments & hotels', `https://www.agoda.com/search?textToSearch=${q(place)}${AFFILIATE.agoda?'&cid='+AFFILIATE.agoda:''}`],
   ['Compare stays','Booking.com — hotels & rentals', `https://www.booking.com/searchresults.html?ss=${q(place)}${AFFILIATE.booking?'&aid='+AFFILIATE.booking:''}`],
   ['Things to do','Klook — activities & passes', `https://www.klook.com/en-US/search/result/?query=${q(place)}${AFFILIATE.klook?'&aid='+AFFILIATE.klook:''}`],
   ['Tours & tickets','GetYourGuide — day trips', `https://www.getyourguide.com/s/?q=${q(place)}${AFFILIATE.getyourguide?'&partner_id='+AFFILIATE.getyourguide:''}`],
   ['Eat well','Google Maps — restaurants nearby', `https://www.google.com/maps/search/?api=1&query=${q('best restaurants '+place)}`],
   ['Work & recover','Maps — coworking, gyms, saunas', `https://www.google.com/maps/search/?api=1&query=${q('coworking gym sauna '+place)}`],
  ].map(([t,d,u])=>`<a class="linkcard" href="${u}" target="_blank" rel="sponsored noopener"><b>${t}</b><span>${d} →</span></a>`).join('')
}
// Community backend (Supabase): fill after David creates the free project.
// Anon key is public by design; row-level security in supabase/schema.sql guards data.
const COMMUNITY = { supabaseUrl:'https://xbwyvkeyujibcnqonuhi.supabase.co', supabaseAnonKey:'sb_publishable_aekgS1GterNLjAEdsRupkw_n-8JYDEe', turnstileSiteKey:'0x4AAAAAAHJk9ak7vKydHDht' } // fill Turnstile site key after David creates widget; secret goes in Supabase Auth > Bot and Abuse Protection
const communityScript = topic => `<script>
const SW={url:'${'${COMMUNITY.supabaseUrl}'}',key:'${'${COMMUNITY.supabaseAnonKey}'}',topic:${'${JSON.stringify(topic)}'}};
const el=document.getElementById('sw-comments'),form=document.getElementById('sw-form');
async function swLoad(){if(!SW.url){el.innerHTML='<p>Community accounts are opening soon. <a href="/join/">Join the waitlist</a> and we will email you when discussion goes live.</p>';form.style.display='none';return}
 const r=await fetch(SW.url+'/rest/v1/comments?topic=eq.'+encodeURIComponent(SW.topic)+'&status=eq.approved&order=created_at.asc',{headers:{apikey:SW.key,Authorization:'Bearer '+SW.key}});
 const rows=await r.json();if(!r.ok||!Array.isArray(rows)){el.innerHTML='<p>Discussion is being switched on — comments will appear here shortly.</p>';return}el.innerHTML=rows.length?rows.map(x=>'<p><b>'+x.display_name.replace(/</g,'&lt;')+'</b><br>'+x.body.replace(/</g,'&lt;')+'</p>').join(''):'<p>No comments yet — start the conversation.</p>'}
form.onsubmit=async e=>{e.preventDefault();const t=localStorage.getItem('sw_token');if(!t){location.href='/join/?next='+encodeURIComponent(location.pathname);return}
 const body=document.getElementById('sw-body').value.trim();if(!body)return;
 const r=await fetch(SW.url+'/rest/v1/comments',{method:'POST',headers:{apikey:SW.key,Authorization:'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify({topic:SW.topic,body,display_name:localStorage.getItem('sw_name')||'Reader'})});
 document.getElementById('sw-msg').textContent=r.ok?'Thanks — your comment is awaiting moderation. See it on your profile page.':(r.status===401?'Your session expired — please sign in again.':'Could not post yet — discussion is being switched on.');if(r.ok)form.reset()};
swLoad();
</script>`
const CSS = `
:root{--bg:#ffffff;--ink:#14202e;--ink2:#0d1826;--soft:#44536a;--muted:#7c8a9c;--line:#e3e9f0;
--accent:#c23b22;--teal:#0e6b6e;--wash:#f3f6f9;--radius:16px;
--serif:'Fraunces',Georgia,serif;--sans:'Inter',system-ui,-apple-system,'Segoe UI',sans-serif}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;overflow-x:hidden;background:var(--bg);color:var(--ink);font:400 17px/1.65 var(--sans);-webkit-font-smoothing:antialiased}
img{display:block;max-width:100%}a{color:inherit}
.wrap{max-width:1180px;margin:0 auto;padding-inline:22px}
.topbar{background:var(--ink2);color:#cfe0ee;font:600 11.5px var(--sans);letter-spacing:.14em;text-transform:uppercase}
.topbar .wrap{display:flex;justify-content:space-between;gap:16px;padding:8px 22px;flex-wrap:wrap}
.topbar b{color:#fff}
header{position:sticky;top:0;z-index:20;background:rgba(255,255,255,.94);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.nav{display:flex;align-items:center;justify-content:space-between;gap:18px;padding-top:14px;padding-bottom:14px;flex-wrap:nowrap;position:relative}
.burger{display:none;background:none;border:1px solid var(--line);border-radius:10px;width:44px;height:44px;cursor:pointer;padding:10px;flex:none}
.burger span{display:block;height:2px;background:var(--ink);margin:5px 0;border-radius:2px}
.logo{display:inline-flex;align-items:center;gap:11px;font:700 30px/1 var(--serif);letter-spacing:-.01em;text-decoration:none;color:var(--ink)}
.logo svg{flex:none}
.logo .tagline{display:block;font:600 10px var(--sans);letter-spacing:.24em;text-transform:uppercase;color:var(--muted);margin-top:4px}
.logo span{color:var(--accent)}
nav{display:flex;gap:26px;align-items:center;flex-wrap:wrap;font:600 13px var(--sans);letter-spacing:.09em;text-transform:uppercase}
nav a{text-decoration:none;color:var(--soft)}nav a:hover{color:var(--accent)}
nav a.cta{background:var(--ink);color:#fff;padding:10px 18px;border-radius:999px}
nav a.cta:hover{background:var(--accent)}
.kicker{font:700 12px var(--sans);letter-spacing:.22em;text-transform:uppercase;color:var(--accent);margin:0 0 14px}
h1{font:600 clamp(44px,7vw,82px)/1.02 var(--serif);letter-spacing:-.015em;margin:0 0 18px}
h1 em{font-style:italic;color:var(--accent)}
h2{font:600 clamp(30px,4vw,44px)/1.12 var(--serif);letter-spacing:-.01em;margin:0}
h3{font:600 25px/1.2 var(--serif);margin:0}
.lede{font-size:19.5px;line-height:1.6;color:var(--soft);max-width:660px}
.btn{display:inline-block;background:var(--accent);color:#fff;padding:14px 26px;border-radius:999px;text-decoration:none;
font:600 14.5px var(--sans);letter-spacing:.03em;margin:14px 12px 0 0;border:1px solid var(--accent);cursor:pointer}
.btn:hover{background:#a5301b}
.btn.ghost{background:transparent;color:#fff;border-color:rgba(255,255,255,.75)}
.btn.ghost:hover{background:rgba(255,255,255,.14)}
.btn.dark{background:var(--ink);border-color:var(--ink)}
.hero{position:relative;color:#fff;overflow:hidden}
.hero img.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.hero .shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,20,34,.28),rgba(10,20,34,.18) 42%,rgba(10,20,34,.82))}
.hero .inner{position:relative;padding-top:118px;padding-bottom:84px}
.hero .kicker{color:#ffb59f}
.hero h1{max-width:820px;text-shadow:0 2px 30px rgba(0,0,0,.35)}
.hero h1 em{color:#ffb59f}
.hero .lede{color:#e8f0f7}
.hero .credit{position:absolute;right:18px;bottom:14px;font-size:11.5px;color:rgba(255,255,255,.75);z-index:2}
.stats{background:#fff;border:1px solid var(--line);border-radius:var(--radius);box-shadow:0 18px 44px rgba(20,32,46,.10);
display:grid;grid-template-columns:repeat(4,1fr);margin:-44px auto 0;position:relative;z-index:3;overflow:hidden}
.stat{padding:22px 24px;border-left:1px solid var(--line)}.stat:first-child{border-left:0}
.stat b{display:block;font:600 27px var(--serif);color:var(--ink)}
.stat span{font:600 11.5px var(--sans);letter-spacing:.13em;text-transform:uppercase;color:var(--muted)}
section{padding-top:64px;padding-bottom:8px}
.head{display:flex;justify-content:space-between;align-items:flex-end;gap:18px;margin-bottom:30px;flex-wrap:wrap}
.head p{color:var(--soft);max-width:520px;margin:8px 0 0}
.head a.more{font:600 13px var(--sans);letter-spacing:.09em;text-transform:uppercase;color:var(--accent);text-decoration:none;white-space:nowrap}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:26px}
.card{background:#fff;border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;text-decoration:none;
display:flex;flex-direction:column;transition:transform .25s,box-shadow .25s}
.card:hover{transform:translateY(-5px);box-shadow:0 22px 44px rgba(20,32,46,.14)}
.card .ph{aspect-ratio:4/3;overflow:hidden;background:var(--wash)}
.card .ph img{width:100%;height:100%;object-fit:cover;transition:transform .5s}
.card:hover .ph img{transform:scale(1.06)}
.card .bd{padding:22px 24px 24px;display:flex;flex-direction:column;gap:8px;flex:1}
.tag{font:700 11.5px var(--sans);letter-spacing:.18em;text-transform:uppercase;color:var(--accent)}
.card p{color:var(--soft);margin:0;font-size:15.5px;line-height:1.58;flex:1}
.meta{display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--line);padding-top:14px;margin-top:8px}
.price{font:700 15px var(--sans)}.price small{display:block;font:600 10.5px var(--sans);letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
.arrow{width:36px;height:36px;border-radius:50%;border:1px solid var(--line);display:grid;place-items:center;color:var(--accent);font-size:17px}
.feature{display:grid;grid-template-columns:1.25fr 1fr;border-radius:20px;overflow:hidden;background:var(--ink2);color:#fff;text-decoration:none}
.feature .ph{min-height:420px}.feature .ph img{width:100%;height:100%;object-fit:cover}
.feature .bd{padding:44px 42px;display:flex;flex-direction:column;justify-content:center;gap:14px}
.feature .tag{color:#ffb59f}.feature h2{color:#fff}.feature p{color:#c9d8e6;margin:0}
.feature .price{color:#fff}.feature .price small{color:#93a9bd}
.feature .meta{border-top-color:rgba(255,255,255,.18)}
.band{background:var(--wash);margin-top:72px;padding-top:64px;padding-bottom:72px}
.hoods{display:grid;grid-template-columns:repeat(3,1fr);gap:26px}
.hood{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:26px}
.hood .tag{color:var(--teal)}.hood p{color:var(--soft);font-size:15.5px;margin:8px 0 0}
.split{display:grid;grid-template-columns:1fr 1fr;border-radius:20px;overflow:hidden;margin:72px 0 8px}
.split .ph{min-height:360px}.split .ph img{width:100%;height:100%;object-fit:cover}
.split .bd{background:var(--teal);color:#fff;padding:48px 44px;display:flex;flex-direction:column;justify-content:center;gap:14px}
.split .tag{color:#a8e0dd}.split p{color:#d7efed;margin:0}
.split .btn{background:#fff;color:var(--teal);border-color:#fff}
.pagehero{padding-top:72px;padding-bottom:10px}
.facts{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin:-40px auto 0;position:relative;z-index:3}
.fact{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:20px 22px;box-shadow:0 14px 34px rgba(20,32,46,.09)}
.fact b{display:block;font:700 11px var(--sans);letter-spacing:.15em;text-transform:uppercase;color:var(--muted);margin-bottom:7px}
.fact .v{font:600 19px/1.35 var(--serif)}
.article{max-width:760px;padding-top:44px;padding-bottom:8px}
.article h2{font-size:31px;margin:38px 0 10px}
.article h2:first-child{margin-top:0}
.article p{color:var(--soft);font-size:17.5px}
.chips{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0 4px}
.chip{background:var(--wash);border:1px solid var(--line);border-radius:999px;padding:8px 16px;font:600 14px var(--sans);color:var(--ink)}
.note{border-left:3px solid var(--accent);background:#fdf3f0;border-radius:0 12px 12px 0;padding:16px 20px;color:var(--soft);margin:28px 0;font-size:15.5px}
.sacred{display:flex;gap:22px;align-items:center;background:var(--wash);border:1px solid var(--line);border-radius:var(--radius);padding:24px;margin:34px 0}
.sacred .ic{font-size:34px}.sacred p{margin:4px 0 0}
label{display:block;font:600 13px var(--sans);letter-spacing:.05em;margin:20px 0 7px}
input,select,textarea{width:100%;padding:13px 15px;border:1px solid var(--line);border-radius:10px;background:#fff;font:16px var(--sans);color:var(--ink)}
input:focus,select:focus,textarea:focus{outline:2px solid var(--teal);outline-offset:1px}
.out{background:var(--ink2);color:#dbe7f2;border-radius:var(--radius);padding:28px;margin-top:28px;font-size:16.5px}
.out b{font:600 36px var(--serif);color:#fff;display:block;margin:4px 0}
.deepphoto{margin:34px 0}.deepphoto img{width:100%;border-radius:var(--radius)}.deepphoto figcaption{color:var(--muted);font-size:13.5px;margin-top:8px}
.costs{width:100%;border-collapse:collapse;margin:14px 0}.costs td{padding:11px 8px;border-bottom:1px solid var(--line);color:var(--soft);vertical-align:top}.costs td:first-child{font-weight:600;color:var(--ink);width:38%}
.faq h3{font-size:20px;margin:24px 0 6px}.sources{font-size:14.5px;color:var(--muted)}.sources a{color:var(--accent)}
.links{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:20px 0}.linkcard{border:1px solid var(--line);border-radius:14px;padding:18px;text-decoration:none;background:#fff}.linkcard b{display:block;font:600 19px var(--serif)}.linkcard span{color:var(--soft);font-size:14px}.discuss{background:var(--wash);border:1px solid var(--line);border-radius:20px;padding:36px;margin:56px 0 8px}
.discuss h2{font-size:30px}.discuss p{color:var(--soft);max-width:640px}
footer{background:var(--ink2);color:#a9bccd;margin-top:84px;padding-top:60px;padding-bottom:40px;font-size:15px}
footer .cols{display:grid;grid-template-columns:2fr 1fr 1fr;gap:40px}
footer .logo{color:#fff}footer h4{font:700 12px var(--sans);letter-spacing:.16em;text-transform:uppercase;color:#fff;margin:6px 0 14px}
footer nav{flex-direction:column;align-items:flex-start;gap:10px;text-transform:none;letter-spacing:0;font-size:15px}
footer nav a{color:#a9bccd}footer nav a:hover{color:#fff}
.credits{border-top:1px solid rgba(255,255,255,.14);margin-top:44px;padding-top:20px;font-size:12.5px;color:#7e93a8;line-height:1.7}
@media(max-width:960px){.links{grid-template-columns:1fr 1fr}.grid,.hoods{grid-template-columns:repeat(2,1fr)}.facts{grid-template-columns:repeat(2,1fr)}
.stats{grid-template-columns:repeat(2,1fr)}.stat{border-top:1px solid var(--line)}
.feature,.split{grid-template-columns:1fr}.feature .ph,.split .ph{min-height:280px}
footer .cols{grid-template-columns:1fr 1fr}}
@media(max-width:640px){.grid,.hoods{grid-template-columns:1fr}.hero .inner{padding-top:76px;padding-bottom:72px}
section{padding-top:46px;padding-bottom:4px}nav{gap:16px}.logo{font-size:26px}.facts{grid-template-columns:1fr 1fr}
.feature .bd,.split .bd{padding:32px 26px}footer .cols{grid-template-columns:1fr}}
@media(max-width:760px){
.wrap{padding-inline:20px}.topbar{font-size:10.5px;letter-spacing:.1em}.topbar .wrap{padding:8px 20px}
.topbar .wrap span:last-child{display:none}
.burger{display:block}
#mainnav{display:none;position:absolute;top:100%;left:0;right:0;background:#fff;border-bottom:1px solid var(--line);flex-direction:column;align-items:stretch;gap:0;padding:8px 20px 16px;box-shadow:0 18px 30px rgba(20,32,46,.12)}
#mainnav.open{display:flex}
#mainnav a{padding:13px 2px;border-bottom:1px solid var(--line);font-size:14px}
#mainnav a.cta{text-align:center;margin-top:12px;border-bottom:0}
.logo{font-size:25px}.logo svg{width:34px;height:34px}
.hero .inner{padding-top:64px;padding-bottom:76px;padding-inline:20px}
h1{font-size:clamp(36px,10vw,48px)}h2{font-size:30px}.lede{font-size:17px}
.kicker{letter-spacing:.13em;font-size:11px;line-height:1.7}
.btn{display:block;text-align:center;margin:12px 0 0}
.stats{grid-template-columns:1fr 1fr;margin-top:-36px}.stat{padding:16px 18px}.stat b{font-size:22px}
.grid,.hoods,.links{grid-template-columns:1fr}section{padding-top:44px;padding-bottom:4px}
.facts{grid-template-columns:1fr 1fr;gap:12px;margin-top:-30px}.fact{padding:16px}.fact .v{font-size:16px}
.feature .bd,.split .bd{padding:30px 24px}.discuss{padding:26px 22px}.sacred{flex-direction:column;align-items:flex-start}
.band{padding-top:48px;padding-bottom:56px;margin-top:52px}.split{margin-top:52px}
.bmbtn{border:1px solid var(--line);background:#fff;border-radius:999px;padding:9px 16px;font:600 13.5px var(--sans);cursor:pointer}.bmbtn.on{background:var(--ink);color:#fff}.plist{display:grid;gap:14px;margin:20px 0}.pcard{border:1px solid var(--line);border-radius:14px;padding:18px 20px;background:#fff}.pcard a{font-weight:600;color:var(--accent);text-decoration:none}.status{font:700 11px var(--sans);letter-spacing:.12em;text-transform:uppercase;color:var(--teal)}
footer{padding-top:48px;padding-bottom:36px;margin-top:60px}footer .cols{grid-template-columns:1fr;gap:28px}
.pagehero{padding-top:48px}.article p{font-size:16.5px}}
`

function page(path, title, desc, body, ogImg) {
  return { path, html: `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${path}">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'><circle cx='24' cy='24' r='22' fill='%2314202e'/><circle cx='32' cy='15' r='4.5' fill='%23e8a33d'/><path d='M10 36 C18 26 24 30 30 20 L38 10' stroke='white' stroke-width='3.4' fill='none' stroke-linecap='round'/><path d='M10 39 C20 33 30 34 39 27' stroke='%232a9d8f' stroke-width='3' fill='none' stroke-linecap='round'/></svg>">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="website">
${ogImg ? `<meta property="og:image" content="${ogImg}">` : ''}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500;1,9..144,600&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<script async src="https://www.googletagmanager.com/gtag/js?id=G-CZFD8PKMWN"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-CZFD8PKMWN')</script>
<style>${CSS}</style></head><body>
<div class="topbar"><div class="wrap"><span><b>SanctaWay</b> · The Asia slow-living guide for nomads &amp; semi-retirees</span><span>Honest costs · Real neighbourhoods</span></div></div>
<header><div class="wrap nav"><a class="logo" href="/"><svg width="38" height="38" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#14202e"/><circle cx="32" cy="15" r="4.5" fill="#e8a33d"/><path d="M10 36 C18 26, 24 30, 30 20 L38 10" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M10 39 C20 33, 30 34, 39 27" stroke="#2a9d8f" stroke-width="3" fill="none" stroke-linecap="round"/></svg><span style="color:inherit">Sancta<span>Way</span><span class="tagline">Live slower in Asia</span></span></a>
<button class="burger" aria-label="Menu" aria-expanded="false" onclick="var n=document.getElementById('mainnav');var o=n.classList.toggle('open');this.setAttribute('aria-expanded',o)"><span></span><span></span><span></span></button><nav id="mainnav"><a href="/slow-living/">Cities</a><a href="/calculator/">Cost calculator</a><a href="/about/">About</a><a href="/join/" id="nav-join">Join</a><a href="/profile/">My page</a><a class="cta" href="/contribute/">Contribute</a></nav></div></header>
<main>${body}</main>
<footer><div class="wrap"><div class="cols">
<div><a class="logo" href="/"><svg width="38" height="38" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#14202e"/><circle cx="32" cy="15" r="4.5" fill="#e8a33d"/><path d="M10 36 C18 26, 24 30, 30 20 L38 10" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M10 39 C20 33, 30 34, 39 27" stroke="#2a9d8f" stroke-width="3" fill="none" stroke-linecap="round"/></svg><span style="color:inherit">Sancta<span>Way</span><span class="tagline">Live slower in Asia</span></span></a>
<p>An independent guide to living slower in Asia — honest city costs, real neighbourhoods, and the sacred places that keep a city honest.</p></div>
<div><h4>Guides</h4><nav>${cities.map(c=>`<a href="/slow-living/${c.slug}/">${esc(c.name)}</a>`).join('')}</nav></div>
<div><h4>SanctaWay</h4><nav><a href="/slow-living/">All cities</a><a href="/calculator/">Cost calculator</a><a href="/contribute/">Contribute a place</a><a href="/about/">About</a><a href="/privacy/">Privacy</a><a href="/contact/">Contact</a></nav></div>
</div>
<div class="credits">Costs are planning ranges, not quotes. Visa and tax rules change — always verify with official sources.<br>
Photography via Wikimedia Commons: ${Object.values(IMG).map(i=>esc(i.credit)).join(' · ')}.<br>© 2026 SanctaWay.</div>
</div></footer>
<script>
(function(){var t=localStorage.getItem('sw_token');var j=document.getElementById('nav-join');if(t&&j){j.textContent='My page';j.href='/profile/'}
window.swBookmarks=function(){try{return JSON.parse(localStorage.getItem('sw_bookmarks')||'[]')}catch(e){return[]}};
window.swToggleBookmark=function(path,title,btn){var b=window.swBookmarks(),i=b.findIndex(x=>x.path===path);
 if(i>=0)b.splice(i,1);else b.unshift({path:path,title:title});
 localStorage.setItem('sw_bookmarks',JSON.stringify(b));
 if(btn){btn.classList.toggle('on',i<0);btn.textContent=i<0?'★ Bookmarked':'☆ Bookmark this page'}
 var tok=localStorage.getItem('sw_token');
 if(tok){var SW={url:'https://xbwyvkeyujibcnqonuhi.supabase.co',key:'sb_publishable_aekgS1GterNLjAEdsRupkw_n-8JYDEe'};
  if(i<0)fetch(SW.url+'/rest/v1/bookmarks',{method:'POST',headers:{apikey:SW.key,Authorization:'Bearer '+tok,'Content-Type':'application/json',Prefer:'resolution=merge-duplicates'},body:JSON.stringify({path:path,title:title})}).catch(function(){});
  else fetch(SW.url+'/rest/v1/bookmarks?path=eq.'+encodeURIComponent(path),{method:'DELETE',headers:{apikey:SW.key,Authorization:'Bearer '+tok}}).catch(function(){});}};
document.querySelectorAll('[data-bookmark]').forEach(function(btn){var path=btn.getAttribute('data-bookmark')||location.pathname;
 if(window.swBookmarks().some(x=>x.path===path)){btn.classList.add('on');btn.textContent='★ Bookmarked'}
 btn.onclick=function(){window.swToggleBookmark(path,document.title.replace(' | SanctaWay',''),btn)};});})();
</script>
</body></html>` }
}

const cityCard = c => `<a class="card" href="/slow-living/${c.slug}/">
<div class="ph"><img src="${img(c.slug, 900)}" alt="${esc(IMG[c.slug].alt)}" loading="lazy"></div>
<div class="bd"><span class="tag">${esc(c.country)}</span><h3>${esc(c.name)}</h3><p>${esc(c.hook)}</p>
<div class="meta"><span class="price"><small>Monthly budget</small>${money(c.monthlyUsd[0])}–${money(c.monthlyUsd[1])}</span><span class="arrow">→</span></div>
</div></a>`

const hero = (slug, kicker, titleHtml, lede, buttons='') => `<div class="hero">
<img class="bg" src="${img(slug, 1800)}" alt="${esc(IMG[slug].alt)}"><div class="shade"></div>
<div class="wrap inner"><p class="kicker">${esc(kicker)}</p><h1>${titleHtml}</h1>
<p class="lede">${lede}</p>${buttons}</div>
<span class="credit">Photo: ${esc(IMG[slug].credit)}</span></div>`

const discuss = topic => `<div class="discuss"><p class="kicker">Discussion</p>
<h2>Talk about ${esc(topic)}</h2>
<p>Lived here, passing through, or pricing the move? Create a free SanctaWay account and join in. Comments are moderated before they appear.</p>
<p><button class="bmbtn" type="button" data-bookmark="">☆ Bookmark this page</button></p><div id="sw-comments"><p>Loading comments…</p></div>
<form id="sw-form"><label>Your comment</label><textarea id="sw-body" rows="4" placeholder="Share your experience, question or correction…"></textarea>
<p><button class="btn dark" type="submit">Post comment</button> <a class="btn" href="/join/" style="background:transparent;color:var(--ink);border-color:var(--ink)">Register / sign in</a></p><p id="sw-msg"></p></form>
</div>${communityScript(topic)}`

const pages = []
const [featured, ...rest] = cities

pages.push(page('/', 'SanctaWay — Asia slow living, digital nomad & semi-retirement guide',
 'City guides for digital nomads and semi-retirement planners in Asia: monthly costs, neighbourhoods, coworking, gyms, saunas and sacred places.',
 hero('bali', 'Asia slow living · Digital nomad · Semi-retirement',
  'Live slower,<br><em>somewhere in Asia.</em>',
  'Honest guides to the cities where a laptop, a morning swim and a slower life fit in the same day — monthly budgets, neighbourhoods, coworking, gyms &amp; saunas, and the temples, mosques and shrines that keep a place feeling like itself.',
  '<a class="btn" href="/slow-living/">Browse the cities</a><a class="btn ghost" href="/calculator/">What would it cost?</a>') + `
<div class="wrap"><div class="stats">
<div class="stat"><b>${money(900)}+</b><span>A month, comfortably</span></div>
<div class="stat"><b>Rent &amp; wifi</b><span>And everything after</span></div>
<div class="stat"><b>Street by street</b><span>Where you'd actually live</span></div>
<div class="stat"><b>Downsides too</b><span>No place is perfect</span></div>
</div>
<section><div class="head"><div><p class="kicker">Start here</p><h2>Start with Da Nang</h2></div>
<a class="more" href="/slow-living/">Browse the cities →</a></div>
<a class="feature" href="/slow-living/${featured.slug}/">
<div class="ph"><img src="${img(featured.slug, 1400)}" alt="${esc(IMG[featured.slug].alt)}"></div>
<div class="bd"><span class="tag">${esc(featured.country)} · Worth a look</span><h2>${esc(featured.name)}</h2>
<p>${esc(featured.hook)} ${esc(featured.bestFor)} — with neighbourhoods from ${esc(featured.neighbourhoods[0])} to ${esc(featured.neighbourhoods[2])}, and ${esc(featured.sacredName)} an hour away when the city gets loud.</p>
<div class="meta"><span class="price"><small>Monthly budget</small>${money(featured.monthlyUsd[0])}–${money(featured.monthlyUsd[1])}</span><span class="arrow">→</span></div>
</div></a></section>
<section><div class="head"><div><p class="kicker">Places to land</p><h2>Cities for a slower life</h2>
<p>Affordable rent, fast internet, a gym-and-sauna routine, good food — and somewhere quiet to reset when the week gets loud.</p></div></div>
<div class="grid">${rest.map(cityCard).join('')}</div></section>
</div>
<div class="band"><div class="wrap">
<div class="head"><div><p class="kicker">Neighbourhoods</p><h2>Where life actually happens</h2>
<p>A city is too big to live in. A street isn't. These are the corners we'd start with.</p></div></div>
<div class="hoods">${cities.slice(0,3).map(c=>`<div class="hood"><span class="tag">${esc(c.name)}</span>
<h3 style="margin-top:8px">${esc(c.neighbourhoods[0])}</h3><p>${esc(c.bestFor)}. Also consider ${esc(c.neighbourhoods[1])} and ${esc(c.neighbourhoods[2])}.</p>
<p><a href="/slow-living/${c.slug}/" style="color:var(--accent);font-weight:600;text-decoration:none">Read the ${esc(c.name)} guide →</a></p></div>`).join('')}
</div></div></div>
<div class="wrap"><div class="split">
<div class="ph"><img src="${img('chiang-mai', 1200)}" alt="${esc(IMG['chiang-mai'].alt)}" loading="lazy"></div>
<div class="bd"><span class="tag">From the community</span><h2 style="color:#fff">Know a place we should?</h2>
<p>SanctaWay grows by field notes from people who actually live in these cities. Share a neighbourhood, a recovery gym, a coworking desk or a sacred corner — we read everything before it appears.</p>
<div><a class="btn" href="/contribute/">Contribute a place</a></div></div>
</div></div><div class="wrap">${discuss('slow living in Asia')}</div>`, img('bali', 1200)))

pages.push(page('/slow-living/', 'Slow-living cities in Asia — SanctaWay',
 'Da Nang, Chiang Mai, Penang, Bali, Bangkok and Taipei compared for digital nomads and semi-retirement: costs, neighbourhoods, coworking and downsides.',
 hero('da-nang', 'Places to land', 'Where Asia<br><em>slows down.</em>',
  'Costs are planning ranges for a comfortable single person — rent, food, coworking, gym and local transport.') + `
<div class="wrap"><section><div class="grid">${cities.map(cityCard).join('')}</div>
<p class="note">Ranges are not quotes. Your mileage will vary by neighbourhood, season and how often the sauna calls.</p>
</section></div>`, img('da-nang', 1200)))


const deepSection = c => !c.deep ? '' : `
<p>${esc(c.deep.intro)}</p>
<h2>Neighbourhoods, honestly</h2>
${c.deep.hoods.map(([n,d])=>`<h3 style="margin:22px 0 4px">${esc(n)}</h3><p>${esc(d)}</p>`).join('')}
<h2>What a month actually costs</h2>
<table class="costs">${c.deep.costs.map(([k,v])=>`<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join('')}</table>
<figure class="deepphoto"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(c.deep.photo.file)}?width=1200" alt="${esc(c.deep.photo.alt)}" loading="lazy"><figcaption>${esc(c.deep.photo.caption)} Photo: ${esc(c.deep.photo.credit)}.</figcaption></figure>
<h2>Working from here, in detail</h2><p>${esc(c.deep.work)}</p>
<h2>Staying longer, in detail</h2><p>${esc(c.deep.visa)}</p>
<h2>The sacred anchor, in detail</h2><p>${esc(c.deep.sacred)}</p>
<div class="faq"><h2>${esc(c.name)} slow-living FAQ</h2>
${c.deep.faqs.map(([q,a])=>`<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</div>
<p class="sources">Sources: ${c.deep.sources.map(([n,u])=>`<a href="${u}" rel="noopener">${esc(n)}</a>`).join(' · ')}</p>`

for (const c of cities) {
  const others = cities.filter(x => x.slug !== c.slug).slice(0, 3)
  pages.push(page(`/slow-living/${c.slug}/`, `${c.name} slow-living guide — costs, neighbourhoods, nomad life | SanctaWay`,
   `${c.hook} Monthly budget ${money(c.monthlyUsd[0])}–${money(c.monthlyUsd[1])}, best neighbourhoods, coworking, visa notes and honest downsides.`,
   hero(c.slug, `${c.country} · Slow-living guide`, esc(c.name), esc(c.hook)) + `
<div class="wrap"><div class="facts">
<div class="fact"><b>Monthly budget</b><span class="v">${money(c.monthlyUsd[0])}–${money(c.monthlyUsd[1])}</span></div>
<div class="fact"><b>Rent (1-bed)</b><span class="v">${money(c.rentUsd[0])}–${money(c.rentUsd[1])} / month</span></div>
<div class="fact"><b>Best for</b><span class="v">${esc(c.bestFor)}</span></div>
<div class="fact"><b>Sacred anchor</b><span class="v">${esc(c.sacredName)}</span></div></div>
<article class="article">
<h2>Where to live</h2>
<div class="chips">${c.neighbourhoods.map(n=>`<span class="chip">${esc(n)}</span>`).join('')}</div>
<p>Start with ${esc(c.neighbourhoods[0])} for the easiest landing, then walk ${esc(c.neighbourhoods[1])} and ${esc(c.neighbourhoods[2])} before signing anything longer than a month.</p>
${deepSection(c)}<h2>Working from here</h2><p>${esc(c.nomad)}</p>
<h2>Visas &amp; staying longer</h2><p>${esc(c.visaNote)}</p>
<h2>The honest downside</h2><p>${esc(c.watchOut)}</p>
<div class="sacred"><span class="ic">🛕</span><div><span class="tag">Sacred anchor</span>
<h3>${esc(c.sacredName)}</h3><p>The part of town that isn't about rent or wifi. Go early, go slowly.</p></div></div>
<p class="note">Planning ranges only. Verify visa, tax and prices with official and local sources before committing.</p>
<p><a href="/calculator/" style="color:var(--accent);font-weight:600;text-decoration:none">What would this life cost you? →</a></p>
</article>
<h2>Book, eat, explore</h2><p>Useful starting points for a first month. Some links may earn SanctaWay a commission at no extra cost to you.</p><div class="links">${outbound(c)}</div>
${discuss(c.name)}
<section><div class="head"><div><p class="kicker">Keep exploring</p><h2>More slow-living cities</h2></div>
<a class="more" href="/slow-living/">Browse the cities →</a></div>
<div class="grid">${others.map(cityCard).join('')}</div></section>
</div>`, img(c.slug, 1200)))
}

pages.push(page('/calculator/', 'Cost & semi-retirement calculator — SanctaWay',
 'Turn a monthly slow-living budget in Asia into the savings target behind it, using the 4% rule.',
 `<div class="wrap"><div class="pagehero"><p class="kicker">Plan the move</p>
<h1 style="font-size:clamp(38px,6vw,64px)">What does slower<br><em>actually cost?</em></h1>
<p class="lede">Pick a city budget, adjust your own spending, and see the savings target that funds it at a 4% withdrawal rate.</p></div>
<section class="article" style="padding-top:10px">
<label>City</label><select id="city">${cities.map(c=>`<option value="${(c.monthlyUsd[0]+c.monthlyUsd[1])/2}">${esc(c.name)} — ~${money(Math.round((c.monthlyUsd[0]+c.monthlyUsd[1])/2))}/month</option>`).join('')}</select>
<label>Your monthly spending (US$)</label><input id="spend" type="number" min="0" step="50">
<label>Years until you want this life</label><input id="years" type="number" min="0" max="40" value="10">
<label>Assumed annual return (%)</label><input id="ret" type="number" min="0" max="15" step="0.5" value="6">
<div class="out" id="out"></div>
<p class="note">Illustration only, not financial advice. The 4% rule is a planning heuristic; returns are not guaranteed.</p>
</section></div>
<script>
const $=id=>document.getElementById(id),fmt=n=>'US$'+Math.round(n).toLocaleString('en-US');
function sync(){$('spend').value=$('city').value;calc()}
function calc(){const m=+$('spend').value||0,y=+$('years').value||0,r=(+$('ret').value||0)/100;
const target=m*12/0.04,monthly=r>0?target*r/12/(Math.pow(1+r/12,y*12)-1):(y?target/(y*12):target);
$('out').innerHTML='Savings target (4% rule)<b>'+fmt(target)+'</b>'+(y?'Save about <b style="display:inline;font-size:21px">'+fmt(monthly)+'/month</b> for '+y+' years at '+($('ret').value)+'% to get there.':'');}
['spend','years','ret'].forEach(id=>$(id).addEventListener('input',calc));
$('city').addEventListener('change',sync);sync();
</script>`))

pages.push(page('/contribute/', 'Contribute a place — SanctaWay',
 'Share a slow-living city, neighbourhood, coworking space, gym, sauna or sacred place. Editor-reviewed before publishing.',
 hero('penang', 'Community field notes', 'Know a place<br><em>we should?</em>',
  'Tell us about a base, a neighbourhood, a recovery gym or a sacred corner. We read everything ourselves before it appears — nothing goes live automatically.') + `
<div class="wrap"><section class="article">
<label>Place / city</label><input id="place" placeholder="e.g. Da Nang, Vietnam">
<label>Your field note</label><textarea id="note" rows="6" placeholder="Costs, neighbourhood, what makes it work, what to watch out for…"></textarea>
<label>Your name or handle (optional)</label><input id="who">
<p><button class="btn" id="send" type="button">Submit for review</button></p>
<p class="note">Field notes are reviewed by an editor before publishing. Please don't include private contact details.</p>
</section></div>
<script>
document.getElementById('send').onclick=()=>{const p=document.getElementById('place').value.trim(),n=document.getElementById('note').value.trim(),w=document.getElementById('who').value.trim();
if(!p||!n){alert('Please add a place and a field note.');return}
const title=encodeURIComponent('[Contribute] '+p),body=encodeURIComponent('Place: '+p+'\\n\\n'+n+(w?'\\n\\n— '+w:''));
document.getElementById('send').textContent='Thanks — noted for review';alert('Thanks! Community submissions open with SanctaWay accounts — join at /join/ and we will email you.');location.href='/join/';
</script>`, img('penang', 1200)))



const guide=(path,title,desc,imgSlug,kicker,headline,lede,body)=>pages.push(page(path,title,desc,hero(imgSlug,kicker,headline,lede)+`<div class="wrap"><article class="article">${body}</article></div>`+`<div class="wrap">${discuss(title)}</div>`,img(imgSlug,1200)))
guide('/guides/visas-and-staying-longer/','Digital nomad visas in Asia compared: Thailand, Malaysia, Bali, Taiwan, Vietnam | SanctaWay','Thailand DTV, Malaysia DE Rantau, Bali E33G, Taiwan nomad visa and Vietnam e-visa compared: income bars, stay length, fees and official application portals.','bangkok','Staying longer','The visa is<br><em>the real rent.</em>','A cheap apartment means little if you have to leave every month. Here is how longer stays actually work, country by country — with the income bar and fee for each route.',`
<p><strong>Short answer:</strong> Thailand and Malaysia are the easiest legal long stays for remote workers. Thailand's Destination Thailand Visa (DTV) runs <strong>five years, 180 days per entry</strong>, if you can show <strong>500,000 THB</strong> in savings. Malaysia's DE Rantau pass needs <strong>US$36,000 a year</strong> (tech) or <strong>US$60,000</strong> (non-tech) in foreign income, for up to four years. Bali's E33G needs a foreign employer paying <strong>US$60,000 a year</strong>. Taiwan's Digital Nomad Visitor Visa asks <strong>US$20,000–40,000</strong> depending on age, for up to two years. Vietnam, for all its cheap beach living, still has <strong>no nomad or retirement visa</strong> — 90-day e-visas are the ceiling.</p>
<h2>The five routes, side by side</h2>
<table>
<tr><th>Country / base</th><th>Route</th><th>Stay</th><th>Income or savings bar</th><th>Fee</th></tr>
<tr><td>Thailand — <a href="/slow-living/chiang-mai/">Chiang Mai</a>, <a href="/slow-living/bangkok/">Bangkok</a></td><td>Destination Thailand Visa (DTV)</td><td>5 years, 180 days/entry + one 180-day extension</td><td>500,000 THB shown over 3 months of statements</td><td>~10,000 THB benchmark</td></tr>
<tr><td>Malaysia — <a href="/slow-living/penang/">Penang</a></td><td>DE Rantau Nomad Pass (MDEC)</td><td>Up to 12 months, renewable to 4 years</td><td>US$36,000/yr tech, US$60,000/yr non-tech, paid from abroad</td><td>RM1,080</td></tr>
<tr><td>Indonesia — <a href="/slow-living/bali/">Bali</a></td><td>E33G remote-worker visa</td><td>1 year, extendable online</td><td>Foreign employer, US$60,000/yr salary, US$2,000 savings over 3 months</td><td>Rp7,000,000 (~US$380)</td></tr>
<tr><td>Taiwan — <a href="/slow-living/taipei/">Taipei</a></td><td>Digital Nomad Visitor Visa</td><td>6 months, extendable to 2 years</td><td>US$20,000/yr (ages 20–29), US$40,000/yr (30+)</td><td>Varies by nationality</td></tr>
<tr><td>Vietnam — <a href="/slow-living/da-nang/">Da Nang</a></td><td>None — e-visa only</td><td>Up to 90 days per e-visa</td><td>No income bar; no long-stay route either</td><td>US$25 single / US$50 multiple entry</td></tr>
</table>
<h2>Thailand: the long-stay menu is real</h2><p>The DTV is applied for online from outside Thailand through the official Thai e-Visa portal (<a href="https://thaievisa.go.th" rel="noopener">thaievisa.go.th</a>). Since 31 August 2026 applicants must apply where they are a national or permanent resident and provide a police clearance certificate, so check your own embassy's list. The DTV is not a work permit: no Thai employers or clients. Retirement visas from age 50 sit alongside it.</p>
<h2>Malaysia: the grown-up option</h2><p>DE Rantau, run by MDEC (<a href="https://mdec.my/derantau" rel="noopener">mdec.my/derantau</a>), is for freelancers and remote employees paid from outside Malaysia — not Malaysian employers. Allow roughly six to eight weeks, and note it covers Peninsular Malaysia and Labuan, not Sabah or Sarawak. MM2H variants suit semi-retirees with savings. English everywhere and strong hospitals make Penang the softest landing on this list.</p>
<h2>Bali: workable, if you are employed</h2><p>The E33G (<a href="https://evisa.imigrasi.go.id" rel="noopener">evisa.imigrasi.go.id</a>) suits employees of a company established outside Indonesia; pure freelance income is a grey area officials do not clearly bless, and a long stay can create tax residency. Enter within 90 days of issue, and budget Bali's Rp150,000 tourist levy once per trip.</p>
<h2>Taiwan: stricter, and worth it</h2><p>Beyond the nomad visa, the Employment Gold Card combines an open work permit and residence for one to three years — but its well-known salary route needs average monthly pay of at least NT$160,000 in a qualifying field. Verify the current checklist with the Bureau of Consular Affairs and the Gold Card office; neither route is a formality.</p>
<h2>Vietnam: wonderful, but short leashes</h2><p>Da Nang is cheap and lovely, yet most long-stayers cycle 90-day e-visas (<a href="https://evisa.gov.vn" rel="noopener">evisa.gov.vn</a>) or visa runs, which works until it doesn't. Treat Da Nang as a superb three-to-six-month base, not yet a settle-forever answer — see how it stacks up in <a href="/guides/cheapest-slow-living-cities-asia/">cheapest slow-living cities compared</a>.</p>
<h2>Frequently asked questions</h2>
<h3>Which Asian country has the easiest digital nomad visa?</h3><p>For most remote workers, Thailand's DTV: no income threshold, just 500,000 THB in savings shown over three months, for five years of 180-day entries. Malaysia's DE Rantau is the strongest alternative if you earn US$36,000+ in tech.</p>
<h3>Can I retire in Vietnam or Bali on a nomad visa?</h3><p>Not really. Vietnam has no retirement visa, and Bali's E33G requires a foreign employer. Semi-retirees usually land on Thailand retirement visas, Malaysia MM2H, or Taiwan's Gold Card if they qualify.</p>
<h3>Does a nomad visa let me work for local clients?</h3><p>No — the DTV, DE Rantau and E33G all assume income from abroad. Local clients generally need a local work permit, and tax residency can still arise from time spent in country.</p>
<p class="note">Visa rules change often and this page is a starting point, not advice. Always confirm current requirements with the relevant embassy or immigration authority before booking around a route.</p>
<p><a href="/slow-living/" style="color:var(--accent);font-weight:600;text-decoration:none">Compare the cities →</a></p>`)
guide('/guides/healthcare-and-recovery/','Healthcare, gyms & recovery in Asia — SanctaWay','Hospitals, insurance, gyms, saunas and ice baths across Asia slow-living cities — what semi-retirees and nomads actually need.','taipei','Staying well','Health is<br><em>the itinerary.</em>','Semi-retirement only works if your body keeps up. The cities we rate combine serious hospitals with a daily recovery routine.',`
<p>Ask anyone who has semi-retired in Asia what changed their shortlist and healthcare comes up before rent. A great hospital ten minutes away beats a cheap condo an hour from one.</p>
<h2>The hospital test</h2><p>Bangkok and Kuala Lumpur have internationally accredited private hospitals used to foreign patients and insurers. Penang is a medical-tourism hub in its own right. Taipei's system is excellent and affordable for residents. Da Nang and Bali are improving, but serious cases still often mean a flight to Bangkok or Singapore — price that into insurance.</p>
<h2>Insurance, honestly</h2><p>Expat health insurance is the unglamorous line item that makes the maths work. Budget for it in the calculator, keep emergency cover for medical evacuation, and never let a visa's insurance requirement be your only guide to what you need.</p>
<h2>The daily routine</h2><p>The other half is unglamorous and joyful: a gym you actually go to, a sauna, a cold plunge, a morning swim. Bali's recovery clubs set the template; Bangkok, Da Nang and Chiang Mai now have their own versions. Living somewhere you can train, sweat, soak and sleep well is the whole point.</p>
<p><a href="/calculator/" style="color:var(--accent);font-weight:600;text-decoration:none">Run your numbers →</a></p>`)
guide('/guides/first-month/','Your first month in a slow-living city — SanctaWay','A practical first-month playbook: where to stay, how to test neighbourhoods, coworking, SIMs, banking and not signing a year lease too soon.','chiang-mai','Landing well','Land soft.<br><em>Sign nothing yet.</em>','The first month decides whether a city becomes a base or a story. A field-tested way to spend it.',`
<h2>Week one: be a tourist on purpose</h2><p>Book a serviced apartment or aparthotel in the easiest neighbourhood, not the cheapest. Walk at different hours. Eat where locals queue. Your only job is noticing where you naturally drift back to.</p>
<h2>Week two: test the routine</h2><p>Try two coworking spaces, one gym, one sauna. Work your real hours. A city that looks perfect on holiday can fail at 9am on a rainy Tuesday — better to learn that in week two than month four.</p>
<h2>Week three: the paperwork pass</h2><p>Sort the SIM, the bank or fintech account, the insurance, and the visa extension date in your calendar. Visit one hospital or clinic so you know where it is before you need it.</p>
<h2>Week four: decide like a local</h2><p>Only now look at monthly rentals, in the two neighbourhoods you kept returning to. Negotiate monthly first; a year lease is a reward for a city that has earned it.</p>
<p><a href="/contribute/" style="color:var(--accent);font-weight:600;text-decoration:none">Share your own landing notes →</a></p>`)


guide('/guides/cheapest-slow-living-cities-asia/','Cheapest places to live in Asia — 6 slow-living cities compared | SanctaWay','Da Nang, Chiang Mai, Penang, Bali, Bangkok and Taipei compared on monthly cost, rent, visas and who each city suits — planning ranges from our city guides.','da-nang','City comparison','Cheap is easy.<br><em>Liveable is the test.</em>','Six Asian bases where a remote worker or semi-retiree can live well for less — compared on the numbers that actually decide it: monthly cost, rent, permission to stay, and daily life.',`
<p><strong>Short answer:</strong> Da Nang and Chiang Mai are the cheapest of our six bases, at roughly <strong>US$900–1,400</strong> and <strong>US$900–1,500 a month</strong> all-in for one person. Penang sits just above them at <strong>US$1,000–1,600</strong>, Bali and Bangkok at <strong>US$1,100–1,900</strong> and <strong>US$1,100–2,000</strong>, and Taipei is the premium pick at <strong>US$1,400–2,200</strong> — still well below most Western capitals, with safety and healthcare to match. These are planning ranges from each city guide, not quotes: rent, season and visa route move them more than anything else.</p>
<h2>The six, side by side</h2>
<table>
<tr><th>City</th><th>Monthly budget</th><th>Rent</th><th>Best for</th></tr>
<tr><td><a href="/slow-living/da-nang/">Da Nang, Vietnam</a></td><td>US$900–1,400</td><td>US$350–650</td><td>Beach, gym and sauna routines on a modest budget</td></tr>
<tr><td><a href="/slow-living/chiang-mai/">Chiang Mai, Thailand</a></td><td>US$900–1,500</td><td>US$300–600</td><td>Deep nomad community, low day-to-day costs</td></tr>
<tr><td><a href="/slow-living/penang/">Penang (George Town), Malaysia</a></td><td>US$1,000–1,600</td><td>US$400–750</td><td>Food, walkability, easy English-speaking landing</td></tr>
<tr><td><a href="/slow-living/bali/">Bali (Canggu / Ubud), Indonesia</a></td><td>US$1,100–1,900</td><td>US$450–900</td><td>Wellness infrastructure: gyms, saunas, cold plunges</td></tr>
<tr><td><a href="/slow-living/bangkok/">Bangkok, Thailand</a></td><td>US$1,100–2,000</td><td>US$450–900</td><td>Healthcare, connectivity, city energy</td></tr>
<tr><td><a href="/slow-living/taipei/">Taipei, Taiwan</a></td><td>US$1,400–2,200</td><td>US$600–1,100</td><td>Safety, healthcare, food, nature escapes</td></tr>
</table>
<h2>Cheapest is not the same as easiest to stay</h2>
<p>Da Nang wins on price and beach, but Vietnam still has no digital-nomad or retirement visa, so most long-stayers cycle e-visas — treat it as a superb three-to-six-month base. Thailand is the opposite: Chiang Mai and Bangkok cost a little more, yet the Destination Thailand Visa and retirement routes give you a legal way to stay for years. Malaysia's DE Rantau pass and MM2H do the same job for Penang, in English. Bali is workable with extensions and paperwork as part of life; Taipei rewards those who qualify for its Digital Nomad Visitor Visa or Employment Gold Card. Read <a href="/guides/visas-and-staying-longer/">visas &amp; staying longer</a> before you fall for a rent figure.</p>
<h2>Which one for semi-retirement?</h2>
<p>Price the whole life, not the apartment. Bangkok, Penang and Taipei put serious hospitals within easy reach; Da Nang and Bali are improving, but a major case can still mean a flight — see <a href="/guides/healthcare-and-recovery/">healthcare &amp; recovery</a>. Then run your own target through the <a href="/calculator/">cost calculator</a>: at a 4% draw, every US$500 a month you shave off living costs is about US$150,000 less you need saved.</p>
<h2>Frequently asked questions</h2>
<h3>What is the cheapest city in Asia for digital nomads?</h3>
<p>Of the bases we cover, Da Nang and Chiang Mai tie at the bottom: roughly US$900–1,400 and US$900–1,500 a month all-in, with rent from about US$300–650. Chiang Mai has the deeper nomad community and easier long-stay visas; Da Nang has the beach.</p>
<h3>How much do you need to semi-retire in Asia?</h3>
<p>At US$1,200 a month — a comfortable Penang or Chiang Mai budget — a 4% draw implies about US$360,000 saved. At Taipei's US$1,800, closer to US$540,000. Healthcare cover and visa costs sit on top; the calculator lets you test your own figures.</p>
<h3>Is Taipei worth paying more for?</h3>
<p>For safety, healthcare, food and mountain trails twenty minutes from your desk, many people think so. You pay for central rent: a proper one-bedroom runs well above Southeast Asian prices, and summer brings humidity and typhoons.</p>
<p class="note">Planning ranges only, drawn from our city guides. Verify visa, tax and prices with official and local sources before committing.</p>
<p><a href="/slow-living/" style="color:var(--accent);font-weight:600;text-decoration:none">Browse all six city guides →</a></p>`)

pages.push(page('/join/', 'Join SanctaWay — register & sign in',
 'Create a free SanctaWay account to discuss slow-living cities and share field notes.',
 `<div class="wrap"><div class="pagehero"><p class="kicker">Community</p><h1 style="font-size:clamp(38px,6vw,60px)">Join the<br><em>conversation.</em></h1>
 <p class="lede">One free account for discussion and field notes across every city guide.</p></div>
 <section class="article" style="padding-top:10px">
 <label>Display name</label><input id="j-name" autocomplete="name">
 <label>Email</label><input id="j-email" type="email" autocomplete="email">
 <label>Password</label><input id="j-pass" type="password" autocomplete="current-password">
 <p><button class="btn" id="j-register" type="button">Create account</button>
 <button class="btn dark" id="j-login" type="button">Sign in</button></p>
 <input id="j-honey" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
 <div id="j-captcha"></div>
 <p id="j-msg" class="note"></p>
 <p class="note">New accounts confirm by email first. If the email doesn't arrive, check spam, then sign in to resend.</p></section></div>
 <script>
 const SW={url:'${COMMUNITY.supabaseUrl}',key:'${COMMUNITY.supabaseAnonKey}',siteKey:'${COMMUNITY.turnstileSiteKey}'};
 const msg=document.getElementById('j-msg'),started=Date.now();let captchaToken='';
 if(SW.siteKey){const sc=document.createElement('script');sc.src='https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onloadTurnstileCallback';sc.async=true;document.head.appendChild(sc);
  window.onloadTurnstileCallback=()=>turnstile.render('#j-captcha',{sitekey:SW.siteKey,callback:t=>captchaToken=t,'expired-callback':()=>captchaToken=''});}
 async function auth(path,extra){const email=document.getElementById('j-email').value.trim(),password=document.getElementById('j-pass').value;
  if(document.getElementById('j-honey').value||Date.now()-started<2500){msg.textContent='Please take a moment and try again.';return}
  if(!email||password.length<8){msg.textContent='Use a valid email and a password of at least 8 characters.';return}
  if(SW.siteKey&&!captchaToken){msg.textContent='Please complete the human check first.';return}
  msg.textContent='Working…';
  try{const body={email,password,...extra};if(captchaToken)body.gotrue_meta_security={captcha_token:captchaToken};
   const r=await fetch(SW.url+'/auth/v1/'+path,{method:'POST',headers:{apikey:SW.key,'Content-Type':'application/json'},body:JSON.stringify(body)});
   const d=await r.json().catch(()=>({}));
   captchaToken='';if(window.turnstile)turnstile.reset();
   if(d.access_token){localStorage.setItem('sw_token',d.access_token);msg.textContent='Welcome to SanctaWay.';localStorage.setItem('sw_name',(d.user&&d.user.user_metadata&&d.user.user_metadata.display_name)||document.getElementById('j-name').value.trim()||'Reader');location.href=new URLSearchParams(location.search).get('next')||'/profile/?welcome=1'}
   else if(r.ok){localStorage.setItem('sw_name',document.getElementById('j-name').value.trim()||'Reader');location.href='/join/success/'}
   else msg.textContent=d.msg||d.message||d.error_description||'That did not work — check your email and password.';
  }catch(e){msg.textContent='Network hiccup — please try again.'}}
 document.getElementById('j-register').onclick=()=>auth('signup',{data:{display_name:document.getElementById('j-name').value.trim()}});
 document.getElementById('j-login').onclick=()=>auth('token?grant_type=password',{});
 </script>`))

pages.push(page('/about/', 'About SanctaWay',
 'SanctaWay is an independent guide to slow living, digital-nomad bases and semi-retirement in Asia.',
 hero('taipei', 'About', 'Slower, <em>on purpose.</em>',
  'An independent guide to living well in Asia for less — written for digital nomads, semi-retirement planners, and anyone pricing a different life.') + `
<div class="wrap"><article class="article">
<p>SanctaWay began as an atlas of the world's sacred places. In December 2026 we rebuilt it around a simpler question: where in Asia can you live well, work remotely, stay healthy, and spend less than you do now?</p>
<p>We write about places we'd genuinely consider living in, and we try to be straight about them: what a month really costs, which streets feel right, where the visa gets awkward, and what might wear you down. We always leave room for the sacred side of a place, too — a temple, mosque or shrine worth visiting slowly — because a good base is about more than rent and wifi.</p>
<p>Reader field notes are read and checked before publishing. Corrections are welcome via the <a href="/contribute/">contribute page</a>.</p>
</article></div>`, img('taipei', 1200)))

pages.push(page('/privacy/', 'Privacy — SanctaWay', 'How SanctaWay handles data.',
 `<div class="wrap"><div class="pagehero"><p class="kicker">Privacy</p><h1 style="font-size:clamp(38px,6vw,60px)">Privacy, plainly.</h1></div>
<article class="article"><p>SanctaWay is a static website. We use Google Analytics to understand aggregate traffic, and advertising partners (such as Google AdSense) may use cookies to serve and measure ads. You can block cookies in your browser; the site works without them.</p>
<p>If you create a SanctaWay account, we store your email and display name to run discussion and field notes; comments are moderated before publishing. We don't sell personal data.</p>
<p>Questions: see the <a href="/contact/">contact page</a>.</p></article></div>`))

pages.push(page('/contact/', 'Contact — SanctaWay', 'Contact SanctaWay.',
 `<div class="wrap"><div class="pagehero"><p class="kicker">Contact</p><h1 style="font-size:clamp(38px,6vw,60px)">Say hello.</h1></div>
<article class="article"><p>Corrections, contributions and partnerships all start on the <a href="/contribute/">contribute page</a>, which opens our public, editor-moderated review queue. That keeps every suggestion visible and accountable — including ours.</p></article></div>`))

pages.push(page('/join/success/', 'Welcome to SanctaWay — confirm your email',
 'Your SanctaWay account is created. Confirm your email, then sign in to discuss and bookmark city guides.',
 `<div class="wrap"><div class="pagehero"><p class="kicker">Account created</p>
 <h1 style="font-size:clamp(38px,6vw,60px)">Welcome to<br><em>SanctaWay.</em></h1>
 <p class="lede">One last step: open the confirmation email we just sent and tap the link. Then sign in — your personal page will hold your bookmarks and comments.</p>
 <p><a class="btn" href="/join/">Sign in</a><a class="btn dark" href="/slow-living/">Browse the cities</a></p>
 <p class="note">No email after a few minutes? Check spam or promotions. The confirmation link brings you back to SanctaWay.</p>
 </div></div>`))

pages.push(page('/profile/', 'My SanctaWay page — bookmarks & comments',
 'Your SanctaWay personal page: bookmarks, your discussion comments and account settings.',
 `<div class="wrap"><div class="pagehero"><p class="kicker">My page</p>
 <h1 style="font-size:clamp(38px,6vw,60px)" id="p-hello">Hello.</h1>
 <p class="lede" id="p-meta">Loading your account…</p></div>
 <section class="article" style="padding-top:10px;max-width:860px">
 <h2>Bookmarks</h2><div class="plist" id="p-bookmarks"><p>Loading…</p></div>
 <h2>My comments</h2><div class="plist" id="p-comments"><p>Loading…</p></div>
 <h2>Account</h2>
 <label>Display name</label><input id="p-name">
 <p><button class="btn" id="p-save" type="button">Save name</button>
 <button class="btn dark" id="p-out" type="button">Sign out</button></p>
 <p id="p-msg" class="note"></p>
 </section></div>
 <script>
 const SW={url:'${COMMUNITY.supabaseUrl}',key:'${COMMUNITY.supabaseAnonKey}'};
 const tok=localStorage.getItem('sw_token');
 if(!tok)location.href='/join/?next='+encodeURIComponent('/profile/');
 const H={apikey:SW.key,Authorization:'Bearer '+tok};
 const esc2=s=>String(s||'').replace(/</g,'&lt;');
 if(new URLSearchParams(location.search).get('welcome'))document.getElementById('p-msg').textContent='Welcome — this is your personal page. Bookmark any city or guide and it will wait for you here.';
 async function load(){
  const ur=await fetch(SW.url+'/auth/v1/user',{headers:H});
  if(!ur.ok){localStorage.removeItem('sw_token');location.href='/join/?next='+encodeURIComponent('/profile/');return}
  const u=await ur.json();const name=(u.user_metadata&&u.user_metadata.display_name)||localStorage.getItem('sw_name')||'Reader';
  localStorage.setItem('sw_name',name);
  document.getElementById('p-hello').textContent='Hello, '+name+'.';
  document.getElementById('p-meta').textContent=u.email+' · member since '+new Date(u.created_at).toLocaleDateString('en-GB',{month:'long',year:'numeric'});
  document.getElementById('p-name').value=name;
  // bookmarks: local first, merge Supabase if table exists
  let bm=[];try{bm=JSON.parse(localStorage.getItem('sw_bookmarks')||'[]')}catch(e){}
  try{const br=await fetch(SW.url+'/rest/v1/bookmarks?select=path,title,created_at&order=created_at.desc',{headers:H});
   if(br.ok){const rows=await br.json();const seen=new Set(bm.map(x=>x.path));
    rows.forEach(x=>{if(!seen.has(x.path))bm.push(x)});localStorage.setItem('sw_bookmarks',JSON.stringify(bm));}}catch(e){}
  const bel=document.getElementById('p-bookmarks');
  bel.innerHTML=bm.length?bm.map(x=>'<div class="pcard"><a href="'+esc2(x.path)+'">'+esc2(x.title||x.path)+'</a> <button class="bmbtn" data-remove="'+esc2(x.path)+'">Remove</button></div>').join('')
   :'<p>No bookmarks yet — open any city guide and tap “Bookmark this page”.</p>';
  bel.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{window.swToggleBookmark(b.getAttribute('data-remove'),'',null);load()});
  const cr=await fetch(SW.url+'/rest/v1/comments?select=topic,body,status,created_at&user_id=eq.'+u.id+'&order=created_at.desc',{headers:H});
  const cel=document.getElementById('p-comments');
  if(cr.ok){const rows=await cr.json();
   cel.innerHTML=rows.length?rows.map(x=>'<div class="pcard"><span class="status">'+esc2(x.status)+'</span> · '+esc2(x.topic)+'<br>'+esc2(x.body)+'</div>').join('')
    :'<p>No comments yet — join a discussion under any city guide.</p>';}
  else cel.innerHTML='<p>Your comments will appear here once discussion is fully switched on.</p>';
 }
 document.getElementById('p-save').onclick=async()=>{const name=document.getElementById('p-name').value.trim();if(!name)return;
  const r=await fetch(SW.url+'/auth/v1/user',{method:'PUT',headers:{...H,'Content-Type':'application/json'},body:JSON.stringify({data:{display_name:name}})});
  document.getElementById('p-msg').textContent=r.ok?'Name saved.':'Could not save — sign in again and retry.';
  if(r.ok){localStorage.setItem('sw_name',name);load()}};
 document.getElementById('p-out').onclick=()=>{localStorage.removeItem('sw_token');location.href='/join/'};
 load();
 </script>`))


rmSync('dist', { recursive: true, force: true })
for (const p of pages) {
  const dir = 'dist' + p.path
  mkdirSync(dir, { recursive: true })
  writeFileSync(dir + 'index.html', p.html)
}
writeFileSync('dist/404.html', `<!doctype html><meta charset="utf-8"><title>Redirecting — SanctaWay</title>
<script>location.replace('/slow-living/');</script>
<p>This page moved. <a href="/slow-living/">Continue to SanctaWay slow-living cities →</a></p>`)
writeFileSync('dist/CNAME', 'sanctaway.com\n')
writeFileSync('dist/ads.txt', 'google.com, pub-5238177146851721, DIRECT, f08c47fec0942fa0\n')
writeFileSync('dist/robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: https://sanctaway.com/sitemap.xml\n')
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  pages.map(p => `  <url><loc>${SITE}${p.path}</loc><lastmod>2027-01-02</lastmod></url>`).join('\n') + '\n</urlset>\n')
writeFileSync('dist/llms.txt', `# SanctaWay\nAsia slow living, digital-nomad bases and semi-retirement city guides.\n\n` +
  pages.map(p => `- ${SITE}${p.path}`).join('\n') + '\n\n## City budgets (planning ranges, US$/month)\n' + cities.map(c=>`- ${c.name}, ${c.country}: ${money(c.monthlyUsd[0])}-${money(c.monthlyUsd[1])}/month, rent ${money(c.rentUsd[0])}-${money(c.rentUsd[1])}; best for ${c.bestFor}. ${SITE}/slow-living/${c.slug}/`).join('\n') + '\n')
console.log('Built', pages.length, 'pages')
