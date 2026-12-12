/* ============================================================
   ALL IN ONE DIGITAL AGENCY — site generator
   Run:  node tools/site.mjs
   Output: static multi-page site at repo root + assets/
   ============================================================ */
import { writeFileSync, mkdirSync } from 'fs';

const DOMAIN = 'https://allinonedigitalagency.com';
const PHONE = '+880 1850-573034';
const PHONE_RAW = '+8801850573034';
const EMAIL = 'info@allinonedigitalagency.com';
const ADDRESS = 'Rator, Ranisankail, Thakurgaon, BD';
const WA = 'https://wa.me/8801850573034?text=Hello%20All%20In%20One%20Digital%20Agency,%20I%27m%20interested%20in%20your%20digital%20services.%20Could%20you%20please%20provide%20more%20details?';

/* ============================ CSS ============================ */
const CSS = `
/* ======= ALL IN ONE DIGITAL AGENCY — design system ======= */
:root{
  --bg:#f4f4f2; --bg2:#eceae6; --surface:#ffffff;
  --ink:#0b0b0b; --ink2:#3f4442; --muted:#6e726e;
  --line:rgba(11,11,11,.14);
  --dark:#080808; --dark2:#101010; --dark-ink:#f5f5f1; --dark-muted:#a6a6a2; --dark-line:rgba(255,255,255,.14);
  --orange:#ff5a36; --orange-d:#e8491f; --orange-soft:#ffe9e2;
  --card:#121212; --wa:#25d366;
  --radius:16px; --radius-lg:22px;
  --shadow:0 18px 50px rgba(8,8,8,.10);
  color-scheme:light;
}
*,*::before,*::after{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;font-family:"Inter Tight",system-ui,-apple-system,sans-serif;background:var(--bg);color:var(--ink);line-height:1.6;font-size:16.5px;-webkit-font-smoothing:antialiased;overflow-x:hidden}
img{max-width:100%;display:block}
a{color:inherit}
h1,h2,h3,h4{line-height:1.05;letter-spacing:-.02em;margin:0;font-weight:800}
p{margin:0}
::selection{background:var(--orange);color:#fff}
:focus-visible{outline:2px solid var(--orange);outline-offset:3px;border-radius:4px}
.skip{position:absolute;left:-9999px;top:0;background:var(--orange);color:#fff;padding:12px 18px;z-index:200;border-radius:0 0 10px 0;font-weight:800}
.skip:focus{left:0}
.mono{font-family:"IBM Plex Mono",ui-monospace,monospace;letter-spacing:.05em}
.wrap{max-width:1240px;margin:0 auto;padding:0 22px}
.wrap-wide{max-width:1400px;margin:0 auto;padding:0 22px}

/* ------- buttons ------- */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;font-family:"IBM Plex Mono",monospace;font-weight:600;font-size:13px;letter-spacing:.07em;text-transform:uppercase;padding:16px 26px;border-radius:999px;border:0;cursor:pointer;text-decoration:none;transition:transform .2s,background .2s,color .2s,border-color .2s;min-height:52px;line-height:1}
.btn:hover{transform:translateY(-2px)}
.btn:active{transform:scale(.98)}
.btn-fire{background:var(--orange);color:#fff}.btn-fire:hover{background:var(--orange-d)}
.btn-dark{background:var(--ink);color:var(--bg)}
.btn-ghost{background:transparent;color:var(--ink);border:1px solid var(--line)}.btn-ghost:hover{border-color:var(--ink)}
.btn-light{background:var(--surface);color:var(--ink);border:1px solid var(--line)}
.btn-wa{background:var(--wa);color:#062b16}
.btn-sm{min-height:44px;padding:11px 20px;font-size:13px}
.btn .arr{font-family:"IBM Plex Mono",monospace}

/* ------- kicker / badges / heads ------- */
.kicker{font-family:"IBM Plex Mono",monospace;font-size:12px;letter-spacing:.22em;text-transform:uppercase;color:var(--orange-d);display:flex;align-items:center;gap:10px;margin:0 0 16px;font-weight:600}
.kicker::before{content:"";width:34px;height:1px;background:currentColor;flex:none}
.on-dark .kicker{color:var(--orange)}
.sec{padding:96px 0}
.sec-dark{background:var(--dark);color:var(--dark-ink)}
.sec-dark .sec-sub{color:var(--dark-muted)}
.sec-dark .kicker{color:var(--orange)}
.sec-tint{background:var(--bg2)}
.sec-head{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;margin-bottom:48px;flex-wrap:wrap}
.sec-head h2{font-size:clamp(32px,4.6vw,56px);max-width:720px;font-weight:800}
.sec-sub{max-width:520px;color:var(--ink2);font-size:17px}
.sec-head .sec-sub{margin:0}
.badge{display:inline-block;background:var(--orange);color:#fff;font-family:"IBM Plex Mono",monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase;padding:7px 13px;border-radius:999px;font-weight:700}
.badge.ghost{background:transparent;border:1px solid var(--dark-line);color:var(--dark-ink)}
.badge.deep{background:var(--orange-d)}

/* ------- header ------- */
.site-head{position:sticky;top:0;z-index:80;background:rgba(8,8,8,.92);backdrop-filter:blur(12px);color:var(--dark-ink);border-bottom:1px solid rgba(255,255,255,.08);transition:box-shadow .25s}
.site-head.scrolled{box-shadow:0 12px 30px rgba(0,0,0,.35)}
.nav{display:flex;align-items:center;justify-content:space-between;gap:18px;height:68px}
.logo{font-weight:900;font-size:22px;text-decoration:none;letter-spacing:-.03em;white-space:nowrap;color:#fff}
.logo em{font-style:normal;color:var(--orange)}
.logo sup{font-size:9px;color:var(--dark-muted)}
.nav-links{display:flex;gap:4px;align-items:center;list-style:none;margin:0;padding:0}
.nav-links a{font-family:"IBM Plex Mono",monospace;font-size:12.5px;letter-spacing:.08em;text-transform:uppercase;text-decoration:none;color:var(--dark-ink);padding:10px 12px;border-radius:999px;position:relative;display:block;white-space:nowrap}
.nav-links a:hover{color:var(--orange)}
.nav-links a.active{color:var(--orange);background:rgba(255,90,54,.12)}
.nav-item{position:relative}
.drop{position:absolute;top:calc(100% + 10px);left:0;background:#101010;border:1px solid var(--dark-line);border-radius:16px;padding:10px;min-width:300px;box-shadow:var(--shadow);opacity:0;visibility:hidden;transform:translateY(8px);transition:.22s;display:grid}
.nav-item:hover .drop,.nav-item:focus-within .drop{opacity:1;visibility:visible;transform:none}
.drop a{display:flex;gap:10px;align-items:center;padding:11px 14px!important;border-radius:10px;text-transform:none!important;letter-spacing:.03em!important;font-size:13.5px!important}
.drop a:hover{background:rgba(255,90,54,.1)}
.drop .d-tag{margin-left:auto;font-size:10px;color:var(--orange);font-family:"IBM Plex Mono",monospace;letter-spacing:.1em}
.drop-wide{min-width:340px}
.nav-cta{display:flex;align-items:center;gap:12px}
.burger{display:none;background:none;border:0;color:#fff;font-size:26px;cursor:pointer;width:44px;height:44px;align-items:center;justify-content:center}
.caret{font-size:10px;opacity:.7}
@media(max-width:1080px){
  .burger{display:flex}
  .nav-links{display:none;position:absolute;top:68px;left:0;right:0;background:var(--dark);flex-direction:column;align-items:stretch;padding:14px 22px 26px;gap:2px;border-top:1px solid rgba(255,255,255,.1);max-height:calc(100vh - 68px);overflow:auto}
  .nav-links.open{display:flex}
  .nav-links a{padding:13px 10px;font-size:14px;border-radius:10px}
  .nav-item{width:100%}
  .drop{position:static;opacity:1;visibility:visible;transform:none;display:none;border:0;background:transparent;box-shadow:none;padding:0 0 6px 14px;min-width:0}
  .nav-item.open .drop{display:grid}
  .drop a{color:var(--dark-muted)}
  .drop .d-tag{display:none}
  .nav-cta .btn{display:none}
}

/* ------- hero (home) ------- */
.hero{background:var(--dark);color:var(--dark-ink);position:relative;overflow:hidden}
.hero-bg{position:absolute;inset:0}
.hero-bg img{width:100%;height:100%;object-fit:cover;opacity:.9}
.hero-bg::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,5,5,.5),rgba(5,5,5,.15) 45%,rgba(5,5,5,.92))}
.hero-in{position:relative;z-index:2;padding:110px 0 0}
.hero-pills{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:26px}
.hero h1{font-size:clamp(38px,6vw,76px);font-weight:900;max-width:820px;letter-spacing:-.03em}
.hero h1 .dot{color:var(--orange)}
.hero-lead{font-family:"IBM Plex Mono",monospace;font-size:14px;letter-spacing:.05em;text-transform:uppercase;line-height:1.9;max-width:560px;color:var(--dark-ink);margin-top:26px}
.hero-lead hr{border:0;border-top:1px solid rgba(255,255,255,.35);width:44px;margin:18px 0}
.hero-lead .soft{color:var(--dark-muted);text-transform:none;letter-spacing:.02em}
.hero-btns{display:flex;gap:14px;margin-top:34px;flex-wrap:wrap}
.hero-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin:64px 0 0}
.hero-stat{border:1px solid rgba(255,255,255,.16);border-radius:16px;padding:20px 22px;background:rgba(255,255,255,.04);backdrop-filter:blur(6px)}
.hero-stat b{font-size:clamp(28px,3.4vw,42px);font-weight:900;color:var(--orange);display:block;line-height:1;font-family:"Inter Tight",sans-serif}
.hero-stat span{font-family:"IBM Plex Mono",monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--dark-muted);display:block;margin-top:10px;line-height:1.7}
.wordmark{font-weight:900;font-size:clamp(44px,10.2vw,150px);line-height:.94;letter-spacing:-.04em;white-space:nowrap;margin:56px 0 0;color:#fff}
.wordmark .o{color:var(--orange)}
.wordmark .slash{color:var(--dark-muted);font-weight:500}
.hero-show{display:flex;justify-content:flex-end;margin:26px 0 0}
.showreel{width:min(420px,100%)}
.showreel .sr-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;color:var(--dark-muted);font-family:"IBM Plex Mono",monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase}
.showreel .sr-head i{flex:1;height:1px;background:rgba(255,255,255,.3)}
.showreel img{border-radius:14px;aspect-ratio:16/9;object-fit:cover;width:100%;border:1px solid rgba(255,255,255,.14)}
.showreel p{margin:10px 0 0;color:var(--dark-ink);font-family:"IBM Plex Mono",monospace;font-size:11px;letter-spacing:.1em;text-transform:uppercase}
.hero-tail{padding:22px 0 60px}
@media(max-width:900px){.hero-stats{grid-template-columns:repeat(2,1fr)}.hero-show{justify-content:flex-start}}
@media(max-width:640px){.hero-in{padding-top:64px}.hero-stats{grid-template-columns:repeat(2,1fr);margin-top:44px;gap:10px}.hero-stat{padding:14px 16px}.wordmark{margin-top:36px}.hero-tail{padding-bottom:44px}}

/* ------- marquee (JS-driven, always slides) ------- */
.marquee{background:var(--orange);color:#fff;overflow:hidden;padding:15px 0}
.marquee-track{display:flex;width:max-content;will-change:transform}
.marquee span{font-weight:800;font-size:19px;letter-spacing:.02em;padding:0 18px;white-space:nowrap;text-transform:uppercase}
.marquee b{color:#ffe1d6;font-weight:400}

/* ------- flagship cards ------- */
.flag-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.flag-card{border-radius:var(--radius-lg);padding:40px;text-decoration:none;display:block;position:relative;overflow:hidden;transition:transform .25s}
.flag-card:hover{transform:translateY(-4px)}
.flag-card.web{background:var(--dark);color:var(--dark-ink);border:2px solid var(--orange)}
.flag-card.ads{background:var(--orange);color:#161616;border:2px solid var(--orange)}
.flag-card h3{font-size:clamp(26px,3.4vw,40px);margin:14px 0 12px}
.flag-card p{opacity:.85;font-size:16px;max-width:520px}
.flag-card .go{font-weight:900;display:inline-block;margin-top:18px;font-family:"IBM Plex Mono",monospace;font-size:13px;letter-spacing:.08em;text-transform:uppercase}
.flag-card.web .go{color:var(--orange)}
.flag-card.ads .go{color:#161616}
.flag-list{margin:18px 0 0;padding:0;list-style:none;display:grid;gap:6px}
.flag-list li{opacity:.8;font-size:14.5px;padding-left:20px;position:relative}
.flag-list li::before{content:"→";position:absolute;left:0;color:var(--orange);font-weight:900}
.flag-card.ads .flag-list li::before{color:#161616}
@media(max-width:900px){.flag-grid{grid-template-columns:1fr}}

/* ------- manifesto ------- */
.manifesto{position:relative;background:#f7f6f3;overflow:hidden}
.manifesto::before{content:"";position:absolute;inset:0;background:url("../img/manifesto-texture.jpg") center/cover;opacity:.10}
.manifesto .wrap{position:relative}
.mani-grid{display:grid;grid-template-columns:1.2fr .8fr;gap:56px;align-items:end}
.mani-word{font-weight:900;font-size:clamp(40px,7.4vw,96px);line-height:1.04;letter-spacing:-.03em;display:block}
.mani-word small{font-family:"IBM Plex Mono",monospace;font-size:12px;font-weight:400;letter-spacing:.18em;vertical-align:super;color:var(--muted);margin-left:12px}
.mani-word.hl{color:var(--orange)}
.mani-word.gr{color:var(--orange-d)}
.mani-side{color:var(--ink2);font-size:17.5px}
.mani-side b{color:var(--ink)}
@media(max-width:900px){.mani-grid{grid-template-columns:1fr;gap:30px}}

/* ------- services accordion (home) ------- */
.svc-list{border-top:1px solid rgba(255,255,255,.16)}
.svc{border-bottom:1px solid rgba(255,255,255,.16)}
.svc-btn{width:100%;background:none;border:0;color:inherit;display:grid;grid-template-columns:64px 1fr auto;gap:16px;align-items:center;text-align:left;padding:26px 6px;cursor:pointer;min-height:76px;font-family:inherit}
.svc-num{font-family:"IBM Plex Mono",monospace;font-size:12px;color:var(--dark-muted)}
.svc-name{font-weight:800;font-size:clamp(21px,3.2vw,36px);letter-spacing:-.02em;line-height:1.05;transition:color .2s,transform .2s}
.svc-btn:hover .svc-name{color:var(--orange);transform:translateX(6px)}
.svc-plus{font-family:"IBM Plex Mono",monospace;font-size:26px;color:var(--orange);transition:transform .25s}
.svc.open .svc-plus{transform:rotate(45deg)}
.svc-body{display:none;padding:0 6px 30px 86px;max-width:860px}
.svc.open .svc-body{display:block}
.svc-body p{color:var(--dark-muted);font-size:16.5px;margin:0 0 16px}
.tags{display:flex;flex-wrap:wrap;gap:8px}
.tags span{font-family:"IBM Plex Mono",monospace;font-size:11.5px;letter-spacing:.04em;border:1px solid rgba(255,255,255,.25);border-radius:999px;padding:7px 13px}
.svc-link{display:inline-flex;margin-top:18px;color:var(--orange);font-weight:800;text-decoration:none;gap:8px;font-size:14px}
@media(max-width:640px){.svc-body{padding-left:6px}.svc-btn{grid-template-columns:40px 1fr auto}}

/* ------- trust strip ------- */
.trust{display:flex;gap:14px 44px;flex-wrap:wrap;align-items:center;justify-content:center;padding:34px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.trust span{font-weight:800;letter-spacing:.06em;text-transform:uppercase;font-size:14px;color:var(--muted);opacity:.85}
.trust-label{font-family:"IBM Plex Mono",monospace;font-size:11px;letter-spacing:.2em;color:var(--orange-d);flex-basis:100%;text-align:center;margin-bottom:4px}

/* ------- results ------- */
.results-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.result{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:30px;transition:transform .25s,box-shadow .25s}
.result:hover{transform:translateY(-4px);box-shadow:var(--shadow)}
.result .r-num{font-family:"IBM Plex Mono",monospace;font-size:11px;color:var(--muted);letter-spacing:.16em}
.result b.metric{font-size:48px;font-weight:900;display:block;margin:14px 0 6px;color:var(--orange-d);font-family:"Inter Tight",sans-serif}
.result h3{font-size:19px;margin-bottom:8px}
.result p{color:var(--ink2);font-size:14.5px}
@media(max-width:1020px){.results-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:560px){.results-grid{grid-template-columns:1fr}}

/* ------- process ------- */
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.step{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:30px;position:relative;transition:transform .25s}
.step:hover{transform:translateY(-4px)}
.step .s-num{font-size:54px;font-weight:900;color:transparent;-webkit-text-stroke:1.5px var(--orange);font-family:"Inter Tight",sans-serif;line-height:1}
.step h3{font-size:21px;margin:16px 0 8px}
.step p{color:var(--ink2);font-size:14.5px}
.step .when{font-family:"IBM Plex Mono",monospace;font-size:11px;letter-spacing:.12em;color:var(--orange-d);text-transform:uppercase;display:block;margin-top:16px}
@media(max-width:1020px){.steps{grid-template-columns:repeat(2,1fr)}}
@media(max-width:560px){.steps{grid-template-columns:1fr}}

/* ------- page hero (inner pages) ------- */
.page-hero{background:var(--dark);color:var(--dark-ink);padding:84px 0 64px;position:relative;overflow:hidden}
.page-hero::after{content:"";position:absolute;right:-120px;top:-120px;width:420px;height:420px;border-radius:50%;background:radial-gradient(circle,rgba(255,90,54,.22),transparent 65%);pointer-events:none}
.page-hero .wrap{position:relative;z-index:2}
.crumb{font-family:"IBM Plex Mono",monospace;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--dark-muted);margin-bottom:22px}
.crumb a{color:var(--orange);text-decoration:none}
.page-hero h1{font-size:clamp(34px,5.4vw,64px);font-weight:900;max-width:860px}
.page-hero h1 .o{color:var(--orange)}
.page-hero .lead{color:var(--dark-muted);font-size:18px;max-width:720px;margin-top:18px}
.page-hero .ph-btns{display:flex;gap:12px;flex-wrap:wrap;margin-top:30px}
.page-hero .ph-chips{display:flex;gap:8px;flex-wrap:wrap;margin-top:28px}
.page-hero .ph-chips span{font-family:"IBM Plex Mono",monospace;font-size:11.5px;letter-spacing:.06em;border:1px solid rgba(255,255,255,.22);border-radius:999px;padding:7px 13px;color:var(--dark-ink)}

/* ------- stat band ------- */
.stat-band{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:-46px;position:relative;z-index:5}
.stat-band .stat-box{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:26px;box-shadow:var(--shadow)}
.stat-box b{font-size:38px;font-weight:900;display:block;font-family:"Inter Tight",sans-serif;color:var(--orange-d)}
.stat-box span{font-size:13.5px;color:var(--muted);display:block;margin-top:6px;line-height:1.6}
@media(max-width:900px){.stat-band{grid-template-columns:1fr;gap:10px}}

/* ------- detail cards (what is included) ------- */
.detail-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.detail-card{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:26px;transition:border-color .2s}
.detail-card:hover{border-color:var(--orange)}
.detail-card h3{font-size:19px;margin-bottom:14px}
.detail-card h3 .no{color:var(--orange-d);font-family:"IBM Plex Mono",monospace;font-size:12px;display:block;margin-bottom:8px;letter-spacing:.12em}
.detail-card ol{margin:0;padding-left:20px;color:var(--ink2);font-size:14.5px}
.detail-card ol li{padding:3.5px 0}
@media(max-width:1020px){.detail-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:640px){.detail-grid{grid-template-columns:1fr}}

/* ------- who is it for ------- */
.who-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.who-card{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:28px}
.who-card .ic{width:44px;height:44px;border-radius:12px;background:var(--orange-soft);color:var(--orange-d);display:flex;align-items:center;justify-content:center;font-size:20px;margin-bottom:16px}
.who-card h3{font-size:17.5px;margin-bottom:8px}
.who-card p{color:var(--ink2);font-size:14px}
@media(max-width:1020px){.who-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:560px){.who-grid{grid-template-columns:1fr}}

/* ------- service cards grid ------- */
.svc-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.svc-card{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:28px;text-decoration:none;display:block;transition:transform .25s,border-color .2s,box-shadow .25s}
.svc-card:hover{transform:translateY(-4px);border-color:var(--orange);box-shadow:var(--shadow)}
.svc-card h3{font-size:20px;margin:12px 0 8px}
.svc-card p{color:var(--ink2);font-size:14.5px}
.svc-card .go{color:var(--orange-d);font-weight:800;display:inline-block;margin-top:14px;font-size:14px}
.hl-tag{display:inline-block;font-family:"IBM Plex Mono",monospace;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;background:var(--orange);color:#fff;padding:6px 12px;border-radius:999px;font-weight:700}
@media(max-width:1020px){.svc-cards{grid-template-columns:repeat(2,1fr)}}
@media(max-width:600px){.svc-cards{grid-template-columns:1fr}}

/* ------- CTA band ------- */
.cta-band{background:var(--dark);color:var(--dark-ink);border-radius:var(--radius-lg);padding:clamp(40px,6vw,72px);text-align:center;position:relative;overflow:hidden}
.cta-band::before{content:"";position:absolute;inset:0;background:radial-gradient(600px 300px at 80% 0%,rgba(255,90,54,.25),transparent 60%)}
.cta-band>*{position:relative}
.cta-band h2{font-size:clamp(30px,4.6vw,54px);font-weight:900}
.cta-band h2 .o{color:var(--orange)}
.cta-band p{color:var(--dark-muted);font-size:17px;max-width:560px;margin:16px auto 0}
.cta-band .cta-btns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:30px}
.cta-band .cta-meta{font-family:"IBM Plex Mono",monospace;font-size:12px;letter-spacing:.1em;color:var(--dark-muted);margin-top:26px;overflow-wrap:anywhere}

/* ------- pricing ------- */
.price-toggle{display:inline-flex;background:var(--surface);border:1px solid var(--line);border-radius:999px;padding:5px;gap:4px}
.price-toggle button{border:0;background:transparent;padding:10px 20px;border-radius:999px;font-weight:800;cursor:pointer;color:var(--ink);font-family:inherit;font-size:14px}
.price-toggle button.on{background:var(--ink);color:var(--bg)}
.plans{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:40px}
.plan{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:34px;display:flex;flex-direction:column}
.plan.hot{background:var(--dark);color:var(--dark-ink);border-color:var(--dark);box-shadow:var(--shadow)}
.plan .p-tag{font-family:"IBM Plex Mono",monospace;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--orange);font-weight:700}
.plan h3{font-size:26px;margin:10px 0 6px}
.plan .fit{font-size:14px;opacity:.75;margin-bottom:20px}
.plan .amount{font-size:46px;font-weight:900;font-family:"Inter Tight",sans-serif}
.plan .amount small{font-size:15px;font-weight:600;opacity:.65}
.plan ul{list-style:none;padding:0;margin:22px 0 28px;flex:1}
.plan li{padding:9px 0 9px 28px;position:relative;font-size:15px;border-bottom:1px dashed var(--line)}
.plan li::before{content:"✓";position:absolute;left:2px;color:var(--orange-d);font-weight:900}
.plan.hot li::before{color:var(--orange)}
.plan li:last-child{border-bottom:0}
.addons{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-top:20px}
.addon{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:20px 24px;display:flex;justify-content:space-between;gap:14px;align-items:center;flex-wrap:wrap}
.addon b{font-size:15.5px}
.addon span{font-size:13px;color:var(--muted);display:block;margin-top:2px}
.addon .price{font-family:"IBM Plex Mono",monospace;font-weight:700;color:var(--orange-d);white-space:nowrap}
@media(max-width:960px){.plans{grid-template-columns:1fr}.addons{grid-template-columns:1fr}}

/* ------- reviews ------- */
.rev-viewport{overflow:hidden}
.rev-track{display:flex;transition:transform .5s cubic-bezier(.6,0,.2,1)}
.rev{min-width:100%;padding:6px}
@media(min-width:860px){.rev{min-width:50%}}
.rev-card{background:var(--card);border:1px solid rgba(255,255,255,.1);border-radius:18px;padding:30px;height:100%}
.rev-card .stars{color:var(--orange);letter-spacing:3px;font-size:15px}
.rev-card blockquote{margin:16px 0 20px;font-size:17px;line-height:1.65;color:var(--dark-ink)}
.rev-who{display:flex;align-items:center;gap:14px}
.avatar{width:48px;height:48px;border-radius:50%;background:var(--orange);color:#fff;font-weight:900;display:flex;align-items:center;justify-content:center;font-size:16px;flex:none;font-family:"Inter Tight",sans-serif}
.rev-who b{display:block;font-size:15px}
.rev-who span{font-size:13px;color:var(--dark-muted)}
.rev-nav{display:flex;gap:10px;margin-top:26px;align-items:center}
.rev-nav button{width:50px;height:50px;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:transparent;color:#fff;font-size:19px;cursor:pointer;transition:.2s}
.rev-nav button:hover{background:var(--orange);border-color:var(--orange)}
.rev-count{font-family:"IBM Plex Mono",monospace;font-size:13px;color:var(--dark-muted);margin-left:8px}
.rev-summary{display:flex;align-items:center;gap:18px;flex-wrap:wrap}
.rev-summary .big{font-size:64px;font-weight:900;color:var(--orange);font-family:"Inter Tight",sans-serif;line-height:1}

/* ------- insights ------- */
.insights{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.insight{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;transition:transform .25s,box-shadow .25s}
.insight:hover{transform:translateY(-4px);box-shadow:var(--shadow)}
.insight .i-body{padding:28px}
.insight .i-tag{font-family:"IBM Plex Mono",monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--orange-d);font-weight:700}
.insight h3{font-size:20px;margin:12px 0 10px;line-height:1.3}
.insight p{color:var(--ink2);font-size:14.5px}
.insight details{border-top:1px solid var(--line)}
.insight summary{cursor:pointer;list-style:none;padding:16px 28px;font-family:"IBM Plex Mono",monospace;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--orange-d);font-weight:700}
.insight summary::-webkit-details-marker{display:none}
.insight .i-article{padding:0 28px 26px;color:var(--ink2);font-size:14.5px}
.insight .i-article p{margin:0 0 12px}
@media(max-width:1020px){.insights{grid-template-columns:repeat(2,1fr)}}
@media(max-width:640px){.insights{grid-template-columns:1fr}}

/* ------- FAQ ------- */
.faq-list{max-width:860px}
.faq{border-bottom:1px solid var(--line)}
.faq summary{cursor:pointer;font-weight:700;font-size:19px;padding:24px 44px 24px 0;list-style:none;position:relative;min-height:52px}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";position:absolute;right:4px;top:20px;font-size:26px;color:var(--orange);font-family:"IBM Plex Mono",monospace}
.faq[open] summary::after{content:"–"}
.faq p{color:var(--ink2);margin:0 0 24px;max-width:720px}

/* ------- growth check ------- */
.check-grid{display:grid;grid-template-columns:1fr 400px;gap:44px;align-items:start}
.check-item{display:flex;gap:16px;align-items:flex-start;padding:18px 20px;background:var(--surface);border:1px solid var(--line);border-radius:14px;margin-bottom:12px;cursor:pointer;transition:border-color .2s}
.check-item:hover{border-color:var(--orange)}
.check-item input{width:22px;height:22px;accent-color:var(--orange-d);margin-top:3px;flex:none}
.check-item b{display:block;font-size:16.5px}
.check-item span{color:var(--muted);font-size:14px}
.score-card{background:var(--dark);color:var(--dark-ink);border-radius:20px;padding:30px;position:sticky;top:96px}
.score-num{font-size:76px;font-weight:900;line-height:1;color:var(--orange);font-family:"Inter Tight",sans-serif}
.score-bar{height:10px;background:rgba(255,255,255,.14);border-radius:99px;overflow:hidden;margin:16px 0 20px}
.score-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--orange),#ffb59d);transition:width .5s}
.score-card p{color:var(--dark-muted);font-size:15px}
.score-card .rec{color:var(--dark-ink);font-weight:700}
@media(max-width:960px){.check-grid{grid-template-columns:1fr}.score-card{position:static}}

/* ------- contact ------- */
.contact-cards{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
.contact-card{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:26px}
.contact-card span{font-family:"IBM Plex Mono",monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);display:block;margin-bottom:8px}
.contact-card a,.contact-card b{font-size:19px;font-weight:800;text-decoration:none;word-break:break-word}
.contact-card p{color:var(--ink2);font-size:14px;margin-top:6px}
.c-form{background:var(--dark);color:var(--dark-ink);border-radius:20px;padding:30px;max-width:680px}
.c-form label{display:block;font-family:"IBM Plex Mono",monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--dark-muted);margin:0 0 8px}
.c-form input,.c-form textarea{width:100%;background:#0a0d0b;border:1px solid rgba(255,255,255,.18);border-radius:10px;color:#fff;padding:13px 14px;font-family:inherit;font-size:15px;margin-bottom:18px}
.c-form input:focus,.c-form textarea:focus{outline:2px solid var(--orange);border-color:var(--orange)}
.c-form textarea{min-height:110px;resize:vertical}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px}
.chip{border:1px solid rgba(255,255,255,.25);background:transparent;color:var(--dark-ink);border-radius:999px;padding:9px 15px;font-size:13.5px;font-weight:700;cursor:pointer;font-family:inherit;min-height:40px;transition:.2s}
.chip.on{background:var(--orange);border-color:var(--orange);color:#fff}
.form-note{font-size:13px;color:var(--dark-muted);margin-top:14px}
@media(max-width:700px){.contact-cards{grid-template-columns:1fr}.c-form{padding:22px 18px}}

/* ------- about ------- */
.about-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:52px;align-items:center}
.about-grid .panel{background:var(--dark);color:var(--dark-ink);border-radius:var(--radius-lg);padding:40px}
.about-grid .panel .quote{font-size:clamp(20px,2.6vw,27px);font-weight:600;line-height:1.4}
.quote-by{font-family:"IBM Plex Mono",monospace;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--orange);display:block;margin-top:18px;font-weight:700}
.values-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.value-card{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:28px}
.value-card .v-num{font-family:"IBM Plex Mono",monospace;color:var(--orange-d);font-size:12px;letter-spacing:.14em;font-weight:700}
.value-card h3{font-size:19px;margin:12px 0 8px}
.value-card p{color:var(--ink2);font-size:14.5px}
@media(max-width:1020px){.values-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:900px){.about-grid{grid-template-columns:1fr}}
@media(max-width:560px){.values-grid{grid-template-columns:1fr}}

/* ------- footer ------- */
footer{background:#050606;color:var(--dark-muted);padding:64px 0 34px;margin-top:0}
.foot-grid{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr;gap:38px}
footer h4{font-family:"IBM Plex Mono",monospace;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#fff;margin:0 0 16px}
footer ul{list-style:none;padding:0;margin:0}
footer li{margin-bottom:10px}
footer a{text-decoration:none;font-size:14.5px;transition:color .2s}
footer a:hover{color:var(--orange)}
.foot-bottom{border-top:1px solid rgba(255,255,255,.12);margin-top:44px;padding-top:24px;display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;font-size:13px}
@media(max-width:900px){.foot-grid{grid-template-columns:1fr 1fr}}
@media(max-width:560px){.foot-grid{grid-template-columns:1fr}}

/* ------- whatsapp float ------- */
.wa-float{position:fixed;right:18px;bottom:20px;z-index:90;width:60px;height:60px;border-radius:50%;background:#25D366;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 28px rgba(0,0,0,.35);text-decoration:none;transition:transform .2s}
.wa-float:hover{transform:scale(1.08)}
.wa-float svg{width:32px;height:32px;fill:#fff}
.wa-float::after{content:"Chat on WhatsApp";position:absolute;right:70px;background:#0b0e0c;color:#fff;font-size:12.5px;font-weight:700;padding:8px 12px;border-radius:8px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .2s}
.wa-float:hover::after{opacity:1}

/* ------- 404 ------- */
.nf{min-height:70vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:60px 22px}
.nf b{font-size:clamp(80px,18vw,180px);font-weight:900;color:transparent;-webkit-text-stroke:2px var(--orange);line-height:1;font-family:"Inter Tight",sans-serif}

/* ------- animations ------- */
.reveal{opacity:0;transform:translateY(22px);transition:opacity .7s,transform .7s}
.reveal.in{opacity:1;transform:none}
@keyframes fadeUp{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}
.hero h1{animation:fadeUp .9s .05s both}
.hero-lead{animation:fadeUp .9s .2s both}
.hero-btns{animation:fadeUp .9s .3s both}
.hero-stats{animation:fadeUp .9s .4s both}
@media (prefers-reduced-motion: reduce){
  html{scroll-behavior:auto}
  .reveal{opacity:1;transform:none}
  .hero h1,.hero-lead,.hero-btns,.hero-stats{animation:none}
  .flag-card:hover,.result:hover,.step:hover,.svc-card:hover,.insight:hover{transform:none}
}

/* ------- mobile rhythm (tighter gaps) ------- */
@media(max-width:640px){
  .sec{padding:60px 0}
  .sec-head{margin-bottom:30px}
  .sec-head h2{font-size:clamp(28px,7.4vw,36px)}
  .page-hero{padding:56px 0 44px}
  .btn{min-height:48px;padding:14px 20px}
  .flag-card{padding:28px}
}
`;

/* ============================ JS ============================ */
const JS = `
/* ALL IN ONE DIGITAL AGENCY — shared front-end */
(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* year */
  $$('.yr').forEach(function(el){el.textContent=new Date().getFullYear()});

  /* header shadow */
  var head=$('.site-head');
  function onScroll(){ if(head) head.classList.toggle('scrolled', window.scrollY>8); }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();

  /* mobile nav */
  var burger=$('#burger'), links=$('#navLinks');
  if(burger&&links){
    burger.addEventListener('click',function(){
      var o=links.classList.toggle('open');
      burger.setAttribute('aria-expanded',o?'true':'false');
      burger.textContent=o?'✕':'☰';
    });
    $$('#navLinks > .nav-item > a').forEach(function(a){
      a.addEventListener('click',function(){ links.classList.remove('open'); burger.textContent='☰'; });
    });
  }
  /* mobile services dropdown */
  var dropItem=$('.nav-item.has-drop');
  if(dropItem){
    var parentA=dropItem.querySelector(':scope > a');
    parentA.addEventListener('click',function(e){
      if(window.innerWidth<=1080){ e.preventDefault(); dropItem.classList.toggle('open'); }
    });
  }

  /* active nav */
  var here=location.pathname.split('/').pop()||'index.html';
  $$('.nav-links a').forEach(function(a){
    var href=a.getAttribute('href');
    if(href&&href.indexOf('.html')>-1){
      var target=href.split('/').pop();
      var item=a.closest('.nav-item');
      if(target===here){ a.classList.add('active'); if(item) item.classList.add('active'); }
      else if(here!=='index.html'&&item&&item.classList.contains('has-drop')&&item.querySelector('.drop a[href="'+here+'"]')){
        a.classList.add('active');
      }
    }
  });

  /* marquee — JS-driven so it slides even when the OS disables CSS animations */
  var mq=$('#mqTrack');
  if(mq){
    var x=0, half=0, last=null;
    function measure(){ half=mq.scrollWidth/2; }
    measure();
    window.addEventListener('resize',measure);
    setTimeout(measure,600);
    if(document.fonts&&document.fonts.ready){ document.fonts.ready.then(measure); }
    function step(ts){
      if(last===null) last=ts;
      var dt=Math.min(ts-last,50); last=ts;
      x-=dt*0.09;
      if(half>0 && -x>=half) x+=half;
      mq.style.transform='translateX('+x+'px)';
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* reveal on scroll */
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting) return;
      e.target.classList.add('in');
      $$('[data-count]',e.target).forEach(runCount);
      if(e.target.hasAttribute('data-count')) runCount(e.target);
      io.unobserve(e.target);
    });
  },{threshold:.18});
  function runCount(el){
    if(el.dataset.done) return; el.dataset.done=1;
    var target=+el.getAttribute('data-count'), t0=null;
    function stepTs(ts){ if(!t0)t0=ts; var p=Math.min((ts-t0)/1200,1); el.textContent=Math.round(target*p); if(p<1)requestAnimationFrame(stepTs); }
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){ el.textContent=target; return; }
    requestAnimationFrame(stepTs);
  }
  $$('.reveal').forEach(function(el){ io.observe(el); });
  setTimeout(function(){ $$('.reveal:not(.in)').forEach(function(el){ el.classList.add('in'); }); },1600);

  /* reviews slider */
  var track=$('#revTrack');
  if(track){
    var idx=0;
    function perView(){ return window.innerWidth>=860?2:1 }
    function maxIdx(){ return track.children.length-perView() }
    function show(){
      idx=Math.max(0,Math.min(idx,maxIdx()));
      track.style.transform='translateX(-'+(idx*(100/perView()))+'%)';
      var c=$('#revCount');
      if(c) c.textContent='Showing '+(idx+1)+'–'+Math.min(idx+perView(),track.children.length)+' of '+track.children.length+' reviews';
    }
    var nx=$('#revNext'), pv=$('#revPrev');
    if(nx) nx.addEventListener('click',function(){ idx=idx>=maxIdx()?0:idx+1; show(); });
    if(pv) pv.addEventListener('click',function(){ idx=idx<=0?maxIdx():idx-1; show(); });
    window.addEventListener('resize',show); show();
  }

  /* pricing toggle */
  var tgM=$('#tgMonthly'), tgQ=$('#tgQuarterly');
  function setBilling(q){
    if(!tgM||!tgQ) return;
    tgM.classList.toggle('on',!q); tgQ.classList.toggle('on',q);
    $$('[data-m]').forEach(function(el){
      var v=q?el.getAttribute('data-q'):el.getAttribute('data-m');
      el.textContent=v.replace(/\\B(?=(\\d{3})+(?!\\d))/g,',');
    });
  }
  if(tgM&&tgQ){ tgM.addEventListener('click',function(){setBilling(false)}); tgQ.addEventListener('click',function(){setBilling(true)}); }

  /* growth check */
  var checkList=$('#checkList');
  if(checkList){
    var CHECKS=[
      {t:"My website loads in under 3 seconds",s:"Speed directly affects rankings and conversions."},
      {t:"We rank on page 1 for what we sell",s:"If buyers can't find you, they find competitors."},
      {t:"Our Google Business Profile is optimised",s:"Critical for local customers and map visibility."},
      {t:"GA4 tracking is set up and verified",s:"No measurement means no smart decisions."},
      {t:"The website turns visitors into enquiries",s:"Clear offers, proof and calls-to-action on every page."},
      {t:"We publish helpful content regularly",s:"Content compounds — it's how organic growth scales."},
      {t:"Our branding looks consistent everywhere",s:"Consistency builds trust before the first conversation."},
      {t:"We get a clear marketing report regularly",s:"You should always know what your budget produced."}
    ];
    var boxes=[];
    CHECKS.forEach(function(c){
      var lab=document.createElement('label'); lab.className='check-item';
      lab.innerHTML='<input type="checkbox"><span><b></b><span></span></span>';
      lab.querySelector('b').textContent=c.t;
      lab.querySelectorAll('span')[1].textContent=c.s;
      var box=lab.querySelector('input'); boxes.push(box);
      box.addEventListener('change',updateScore); checkList.appendChild(lab);
    });
    function updateScore(){
      var done=boxes.filter(function(b){return b.checked}).length;
      var score=Math.round(done/boxes.length*100);
      $('#scoreNum').textContent=score;
      $('#scoreBar').style.width=score+'%';
      var msg=$('#scoreMsg'), rec=$('#scoreRec');
      var missing=CHECKS.filter(function(c,i){return !boxes[i].checked});
      if(done===0){ msg.textContent='Tick the items on the left to see where your digital presence stands today.'; rec.textContent=''; return; }
      if(score===100){ msg.textContent='Excellent — your foundations are complete. The next level is optimisation and scale.'; rec.textContent='Recommended next step: a Growth or Scale plan to compound what is working.'; return; }
      msg.textContent=score<50?'Your foundations have real gaps — each one is quietly costing you customers. The good news: they are all fixable.':score<80?'A solid base with a few leaks. Closing the remaining gaps is where the fastest growth usually hides.':'Almost there — just a couple of gaps between you and a complete growth system.';
      rec.textContent='Fix first: '+missing[0].t+'.';
    }
    updateScore();
  }

  /* contact form — sends to /api/contact (Telegram notification), falls back to email app */
  var form=$('#cForm');
  if(form){
    $$('#svcChips .chip').forEach(function(ch){ ch.addEventListener('click',function(){ ch.classList.toggle('on'); }); });
    function briefText(){
      var svcs=[]; $$('#svcChips .chip.on').forEach(function(c){ svcs.push(c.textContent); });
      return 'Name: '+($('#fName').value||'—')+'\\nBusiness/Website: '+($('#fBiz').value||'—')+'\\nEmail: '+($('#fEmail').value||'—')+'\\nServices needed: '+(svcs.join(', ')||'—')+'\\n90-day goal: '+($('#fGoal').value||'—');
    }
    var submitting=false;
    function mailtoFallback(){
      var subject='Project Brief — '+($('#fBiz').value||$('#fName').value||'New Project');
      var body='Hi All In One Digital Agency,\\n\\nHere is my project brief:\\n\\n'+briefText()+'\\n\\nPlease reply with a free audit and next steps.';
      var url='mailto:info@allinonedigitalagency.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
      var fb=$('#mailFallback'), fl=$('#mailFallbackLink');
      if(fl) fl.href=url;
      if(fb) fb.hidden=false;
      $('#formNote').textContent='Could not send automatically — opening your email app with the brief pre-filled instead. Just press send there.';
      if(fl) fl.click();
    }
    form.addEventListener('submit',function(e){
      e.preventDefault();
      if(submitting) return;
      var btn=form.querySelector('button[type="submit"]');
      var svcs=[]; $$('#svcChips .chip.on').forEach(function(c){ svcs.push(c.textContent); });
      var payload={
        name:$('#fName').value, business:$('#fBiz').value, email:$('#fEmail').value,
        services:svcs.join(', '), goal:$('#fGoal').value,
        company:$('#fCompany')?$('#fCompany').value:'',
        source:document.title||'Contact form'
      };
      submitting=true;
      if(btn){ btn.disabled=true; btn.textContent='Sending…'; }
      var ctrl=window.AbortController?new AbortController():null;
      var to=setTimeout(function(){ if(ctrl) ctrl.abort(); },10000);
      fetch('api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:ctrl?ctrl.signal:undefined})
        .then(function(r){ return r.json().catch(function(){ return {}; }); })
        .then(function(res){
          clearTimeout(to);
          if(res&&res.ok){
            var safeName=String(payload.name||'').replace(/[<>&"]/g,'').slice(0,60);
            form.innerHTML='<div style="text-align:center;padding:34px 10px"><div style="font-size:54px;line-height:1">✅</div><h3 style="font-size:26px;color:#fff;margin:16px 0 10px">Message received!</h3><p style="color:var(--dark-muted);max-width:420px;margin:0 auto">Thank you, '+safeName+' — your brief is in. We reply within 1 business day.</p><a class="btn btn-wa" style="margin-top:24px" href="https://wa.me/8801850573034?text=Hello%20All%20In%20One%20Digital%20Agency" target="_blank" rel="noopener">Continue on WhatsApp <span class="arr">→</span></a></div>';
          } else {
            mailtoFallback();
          }
        })
        .catch(function(){ clearTimeout(to); mailtoFallback(); })
        .finally(function(){
          submitting=false;
          var newBtn=form.querySelector('button[type="submit"]');
          if(newBtn){ newBtn.disabled=false; newBtn.innerHTML='Send My Project Brief <span class="arr">→</span>'; }
        });
    });
    var copyBtn=$('#copyBrief');
    if(copyBtn) copyBtn.addEventListener('click',function(){
      var btn=copyBtn, txt=briefText();
      function done(){ btn.textContent='✓ Brief Copied — Paste It Anywhere'; setTimeout(function(){ btn.textContent='Copy My Brief Instead'; },2600); }
      if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(done).catch(done); } else { done(); }
    });
  }
})();
`;

/* ============================ DATA ============================ */
const SVC_DROP = [
  ['website-development.html','Website Development','FLAGSHIP'],
  ['google-ads.html','Google Ads Marketing','FLAGSHIP'],
  ['seo.html','SEO Services',''],
  ['technical-seo.html','Technical SEO & Audits',''],
  ['local-ecommerce-seo.html','Local & E-commerce SEO',''],
  ['ga4-tracking.html','GA4 Tracking & Analytics',''],
  ['ui-ux-design.html','UI/UX Design',''],
  ['branding.html','Branding & Graphic Design',''],
  ['social-media-content.html','Social Media & Content',''],
  ['ppc.html','PPC & Paid Advertising',''],
];

const SERVICES = {
  'website-development': {
    nav:'Website Development', name:'Website Development',
    badge:'★ Our Flagship Service', flag:true,
    h1:'Websites that load fast, rank high and sell while you sleep.',
    lead:'Your website is your hardest-working salesperson. We design, build, optimise and maintain websites that turn visitors into customers — from a single landing page to a full multi-vendor marketplace. Every build ships with technical SEO and GA4 tracking from day one.',
    chips:['Custom Design','Shopify & WooCommerce','Speed Optimised','SEO-ready','GA4 Included'],
    stats:[['80+','individual services across 9 specialisations'],['−70%','average load-time reduction after our optimisation'],['100%','of builds ship with SEO & GA4 tracking included']],
    intro:'A pretty website that loads slowly and ranks nowhere is a cost centre, not an asset. We treat every build as a growth system: strategy first, then design, development, speed, tracking and maintenance — one accountable team from sketch to scale.',
    includes:[
      {no:'01 / SPECIALISATION',t:'Website Design & Development',items:['Custom Website Design','Business Website Development','Corporate Website Development','Portfolio Website Development','Landing Page Design & Development','Personal Website Development','Multi-page Website Development','Responsive Website Development','UI/UX Design','Website Redesign & Revamp']},
      {no:'02 / SPECIALISATION',t:'E-commerce Development',items:['Shopify Store Development','WooCommerce Development','Custom E-commerce Development','Product Page Development','Collection & Category Page Development','Shopping Cart Development','Checkout Optimization','Subscription-based Store Development','Dropshipping Store Development','Multi-vendor Marketplace Development']},
      {no:'03 / SPECIALISATION',t:'CMS Development',items:['WordPress Development','Shopify CMS Development','Webflow Development','Wix Website Development','Squarespace Development','Custom CMS Development','CMS Customization','Theme Customization']},
      {no:'04 / SPECIALISATION',t:'Custom Development',items:['Custom Website Functionality','Custom Shopify Sections','Custom Theme Development','API Integration','Third-party App Integration','Custom Forms & Applications','Database Integration','Advanced Website Features']},
      {no:'05 / SPECIALISATION',t:'Website Optimization',items:['Website Speed Optimization','Core Web Vitals Optimization','Mobile Responsiveness Optimization','Performance Optimization','Image Optimization','Code Optimization','Conversion Rate Optimization (CRO)','User Experience Optimization']},
      {no:'06 / SPECIALISATION',t:'SEO & Technical Setup',items:['Technical SEO Setup','On-page SEO','Website Structure Optimization','Schema Markup Integration','XML Sitemap Setup','Robots.txt Configuration','Google Analytics 4 Integration','Google Search Console Setup','Meta Pixel Integration','SEO-friendly URL Structure']},
      {no:'07 / SPECIALISATION',t:'Migration & Integration',items:['Website Migration','Shopify Store Migration','WordPress Migration','Platform-to-Platform Migration','Domain & Hosting Setup','DNS Configuration','Email Integration','Payment Gateway Integration','Shipping & Tax Integration','Third-party Software Integration']},
      {no:'08 / SPECIALISATION',t:'Maintenance & Support',items:['Website Maintenance','Security Updates','Bug Fixing & Troubleshooting','Plugin & Theme Updates','Regular Backups','Website Monitoring','Content Updates','Product Upload & Management','Technical Support','Ongoing Improvements']},
      {no:'09 / SPECIALISATION',t:'Advanced E-commerce',items:['Product Bundles & Upsells','Subscription Integration','Loyalty & Rewards Integration','Product Filtering & Search','Inventory Management Integration','Automated Email Integration','Customer Account Customization','Multi-currency Setup','International Store Setup','Abandoned Cart Optimization']},
    ],
    who:[
      ['🛍','E-commerce & Shopify brands','Stores that need speed, trust and a checkout that converts — from first product to multi-vendor marketplace.'],
      ['💼','Service businesses','Agencies, clinics, consultants and firms that need a credible site generating qualified enquiries.'],
      ['🚀','Startups & personal brands','Fast, beautiful landing pages and portfolios that make a new brand look established from day one.'],
      ['🏢','Established companies','Redesigns, migrations and ongoing care for sites that have outgrown their current setup.'],
    ],
    steps:[
      ['Discover & Plan','We map your goals, audience and sitemap, audit competitors, and agree the blueprint before a single pixel is drawn.','Days 1–5'],
      ['Design & Build','Custom design in weekly sprints — you review every screen before development locks it in.','Weeks 1–3'],
      ['Optimise & Launch','Speed, Core Web Vitals, on-page SEO, GA4 and conversion tracking — all configured before go-live.','Weeks 3–5'],
      ['Maintain & Grow','Updates, backups, monitoring and monthly improvements keep the site compounding after launch.','Ongoing'],
    ],
    faqs:[
      ['How long does a website take to build?','A focused landing page ships in 1–2 weeks. A full business website typically takes 3–5 weeks, and a custom e-commerce store 4–8 weeks. You get a clear timeline after the free audit.'],
      ['Will my website rank on Google?','Every build includes technical SEO, on-page structure, schema, sitemap and Search Console setup — the foundation Google needs. For competitive keywords, our SEO service builds rankings on top of that foundation.'],
      ['Can you redesign my existing site without losing rankings?','Yes. We map existing URLs, set up redirects, preserve metadata and monitor Search Console through the migration so your rankings carry over safely.'],
      ['What if I need changes after launch?','Maintenance plans cover updates, backups, monitoring and content changes. You are never locked in — one-off support is always available.'],
    ],
    related:['google-ads','seo','ui-ux-design'],
  },
  'google-ads': {
    nav:'Google Ads Marketing', name:'Google Ads Marketing',
    badge:'★ High-Intent Leads · Flagship Marketing Service', flag:true, deep:true,
    h1:'Be at the very top of Google the moment buyers search.',
    lead:'When someone searches for what you sell, Google Ads puts you at the very top — instantly. We build and manage campaigns for return on ad spend, not clicks: tight keyword targeting, sharp ad copy, landing pages built to convert, and GA4 conversion tracking on every campaign.',
    chips:['Search Ads','Performance Max','Shopping Ads','YouTube Ads','GA4 Conversion Tracking'],
    stats:[['ROAS','return on ad spend is the only metric we chase'],['1 business day','average reply time on every campaign question'],['Weekly','optimisation cycles on every account we touch']],
    intro:'Ads burn money when nobody owns the full chain: keyword → ad → landing page → conversion → report. We own all of it. Your campaigns, landing pages and GA4 tracking live under one roof, so every dollar is traceable to an enquiry or a sale.',
    includes:[
      {no:'01 / CAMPAIGNS',t:'Campaign Types',items:['Search Ads (high-intent keywords)','Performance Max Campaigns','Shopping Ads for E-commerce','Display & Remarketing Ads','YouTube Video Ads','Local & Call Ads']},
      {no:'02 / SETUP',t:'Setup & Tracking',items:['Keyword Research & Competitor Analysis','Ad Copywriting & Extensions','GA4 Conversion Tracking','Google Tag Manager Setup','Audience & Location Targeting','Budget & Bidding Strategy']},
      {no:'03 / GROWTH',t:'Optimisation & Reporting',items:['Landing Page Design for Ads','A/B Testing of Ads & Pages','Weekly Performance Optimisation','Negative Keyword Management','ROAS & Revenue Reporting','Remarketing Funnel Setup']},
    ],
    who:[
      ['🛒','E-commerce stores','Shopping and Performance Max campaigns that feed on clean product feeds and convert with dedicated landing pages.'],
      ['📞','Lead-generation businesses','Search campaigns built around buying-intent keywords — every lead tracked from click to closed deal.'],
      ['🌍','Local service businesses','Local and call ads that put your phone number in front of nearby buyers at the exact moment they search.'],
      ['📈','Scaling brands','Accounts already spending that need an expert rebuild: tighter structure, lower wasted spend, higher ROAS.'],
    ],
    steps:[
      ['Audit & Research','We audit your account (or market), research keywords and competitors, and estimate realistic cost-per-lead before you spend.','Days 1–5'],
      ['Build & Track','Campaign structure, ad copy, extensions, landing pages and GA4 conversion tracking — everything wired before launch.','Week 1–2'],
      ['Optimise Weekly','Search terms, negatives, bids, audiences and creative tested and refined every single week.','Ongoing'],
      ['Report & Scale','Plain-language ROAS reports. Winners get budget, losers get cut — the account gets more efficient every month.','Weekly reports'],
    ],
    faqs:[
      ['How much should I spend on Google Ads?','It depends on your market and cost-per-click. After the free audit we give you a realistic starting budget and forecast — most local businesses start around $300–800/month in ad spend, e-commerce higher.'],
      ['How fast will I see results?','Traffic is immediate — ads go live within days. Meaningful optimisation data builds over 2–4 weeks, and that is when cost-per-conversion typically drops sharply.'],
      ['Do I keep my ad account and data?','Always. Everything runs inside your own Google Ads account. You own the data, the history and the asset — no lock-in, ever.'],
      ['Can you fix an account another agency ran?','Yes — rebuilding poorly structured accounts is one of our most common projects. We audit first, show you exactly what is wasting money, then restructure.'],
    ],
    related:['ppc','website-development','ga4-tracking'],
  },
  'seo': {
    nav:'SEO Services', name:'SEO Services',
    badge:'Dedicated Service Page',
    h1:'SEO that brings qualified leads — not just traffic.',
    lead:'Data-driven search engine optimisation: deep keyword research targeting the exact audience you need, technical fixes, content that ranks and authority building — reported weekly in plain language.',
    chips:['Keyword Research','On-Page SEO','Content Strategy','Link Building','Weekly Reporting'],
    stats:[['+150%','organic traffic growth delivered for a client in 3 months'],['#1','rankings achieved for competitive, high-value keywords'],['Weekly','plain-language reports on every engagement']],
    intro:'Rankings are vanity, revenue is sanity. Our SEO starts from your buyers — what they search, how they decide, what makes them click — then builds the technical, content and authority layers that put you in front of them at the exact right moment.',
    includes:[
      {no:'01',t:'Technical SEO & Audits',items:['Full Website Audit','Core Web Vitals Fixes','Schema Markup','Crawl & Indexation Optimisation']},
      {no:'02',t:'Local & E-commerce SEO',items:['Google Business Profile','Local Citations','Shopify & WooCommerce SEO','Review Strategy']},
      {no:'03',t:'Growth SEO',items:['Keyword Research','On-Page SEO','Content Strategy','Link Building']},
    ],
    who:[
      ['🌱','New websites','Foundational SEO done right from day one — structure, content plan and profile setup that avoids months of rework.'],
      ['📉','Sites that lost rankings','Recovery audits: find what changed, fix penalties and technical debt, and rebuild visibility systematically.'],
      ['🥊','Competitive markets','Content clusters and authority building that take you past competitors holding page-one positions.'],
      ['🏪','Local & e-commerce','Local pack visibility and product/collection page optimisation that turns searchers into buyers.'],
    ],
    steps:[
      ['Audit & Keyword Map','Full technical audit plus a keyword-to-page map covering every money page and content opportunity.','Days 1–7'],
      ['Fix the Foundation','Technical issues, speed, structure and on-page SEO resolved first — quick wins land here.','Weeks 2–4'],
      ['Build Content & Authority','Content published on schedule, internal linking, digital PR and citation building compound month after month.','Month 2+'],
      ['Report & Refine','Weekly progress reports and monthly strategy reviews. We double down on what moves rankings and revenue.','Ongoing'],
    ],
    faqs:[
      ['How long does SEO take to work?','Technical fixes and speed gains can lift performance within weeks. Meaningful ranking and traffic growth typically builds over 2–3 months — one client saw +150% organic traffic in three months.'],
      ['What do I get in weekly reports?','Rankings movement, traffic and conversions in GA4, work completed, and next priorities — written in plain language, not agency jargon.'],
      ['Do you guarantee #1 rankings?','No honest agency can guarantee a specific position. We guarantee the process: proven technical work, quality content and transparent reporting that compounds.'],
      ['SEO or Google Ads — where do I start?','Ads give instant traffic while SEO builds compounding assets. Many clients run both: ads for immediate leads, SEO to lower long-term cost per lead.'],
    ],
    related:['technical-seo','local-ecommerce-seo','google-ads'],
  },
  'technical-seo': {
    nav:'Technical SEO & Audits', name:'Technical SEO & Audits',
    badge:'Dedicated Service Page',
    h1:'Find every technical leak holding your rankings back.',
    lead:'A forensic audit of everything holding your rankings back — crawl errors, indexation, site architecture, Core Web Vitals and schema — followed by hands-on fixes, not just a PDF of problems.',
    chips:['Full Site Audit','Core Web Vitals','Schema Markup','Crawl Budget','Hands-on Fixes'],
    stats:[['100%','of issues found are fixed by our team — not just listed'],['−70%','load-time reduction achieved on WordPress builds'],['Monthly','health checks keep the site clean after the fix']],
    intro:'Most sites lose traffic to invisible problems: pages Google cannot crawl, duplicate content competing with itself, render-blocking scripts, missing schema. We find every one, fix them in priority order, and monitor so they stay fixed.',
    includes:[
      {no:'01 / AUDIT',t:'Full Technical Audit',items:['Crawl & Indexation Audit','Site Architecture Review','Duplicate Content Analysis','Log File & Crawl Budget Review','Competitor Technical Benchmarking']},
      {no:'02 / FIXES',t:'Hands-on Fixes',items:['Core Web Vitals Optimisation','Schema Markup Integration','XML Sitemap & Robots.txt Setup','Redirect & Canonical Fixes','Speed Optimisation']},
      {no:'03 / MONITOR',t:'Ongoing Monitoring',items:['Search Console Monitoring','Monthly Health Checks','Ranking & Traffic Reporting','Issue Alerts & Fixes','Technical Support']},
    ],
    who:[
      ['📉','Sites with dropping traffic','When rankings slip without an obvious reason, the answer is usually technical. We find it.'],
      ['🏥','Large & older websites','Years of content, plugins and redirects create debt. We clean it up systematically.'],
      ['🛠','Pre-redesign teams','Audit before you rebuild so the new site launches clean — not with inherited problems.'],
      ['📊','Data-driven marketers','If you want a true technical baseline and monitoring you can trust, this is the service.'],
    ],
    steps:[
      ['Crawl & Diagnose','Full site crawl, log review and competitor benchmarking produce a prioritised issue list with impact estimates.','Days 1–7'],
      ['Fix in Priority Order','High-impact fixes ship first: indexation, speed, Core Web Vitals, schema, redirects, canonicals.','Weeks 2–4'],
      ['Verify & Monitor','Search Console validated, rankings tracked, monthly health checks catch new issues before they cost traffic.','Ongoing'],
    ],
    faqs:[
      ['What is the difference between SEO and technical SEO?','Technical SEO is the foundation — crawlability, speed, structure, indexation. Growth SEO (content, links) stands on top of it. Skipping the foundation wastes the content budget.'],
      ['Do I need to know what is broken?','No. The audit tells you exactly what is wrong, why it matters and what we will fix first — in plain language.'],
      ['Can you fix a site you did not build?','Yes. We work on WordPress, Shopify, Webflow and custom stacks every week.'],
    ],
    related:['seo','website-development','ga4-tracking'],
  },
  'local-ecommerce-seo': {
    nav:'Local & E-commerce SEO', name:'Local & E-commerce SEO',
    badge:'Dedicated Service Page',
    h1:'Own the map and the marketplace.',
    lead:'Local SEO that doubles store visits, Google Business Profile optimisation, and Shopify / WooCommerce SEO that turns your product pages into your best salespeople.',
    chips:['Google Business Profile','Map Pack Rankings','Shopify SEO','WooCommerce SEO','Reviews'],
    stats:[['2×','physical store visits after local SEO campaigns'],['Map Pack','visibility that puts you on the map — literally'],['Product-level','optimisation for every page that can rank and sell']],
    intro:'Near-me searches convert better than almost anything else in digital marketing — and product pages are your 24/7 sales floor. We optimise both: map visibility that drives footfall, and e-commerce SEO that drives carts.',
    includes:[
      {no:'01 / LOCAL',t:'Local SEO',items:['Google Business Profile Optimisation','Local Citations & Listings','Map Pack Rankings','Review Strategy & Management','Local Landing Pages']},
      {no:'02 / STORES',t:'E-commerce SEO',items:['Shopify SEO','WooCommerce SEO','Product Page Optimisation','Collection & Category SEO','E-commerce Keyword Research']},
      {no:'03 / GROWTH',t:'Growth & Reporting',items:['Local Traffic Reporting','Store Visit Tracking','Competitor Analysis','Content for Local Search','Monthly SEO Reports']},
    ],
    who:[
      ['📍','Physical stores & clinics','Businesses that live and die by nearby searchers. Map pack visibility directly fills your location.'],
      ['🛒','Shopify & WooCommerce stores','Catalogues with hundreds of pages that Google never sees properly — we make every product and collection count.'],
      ['🔢','Multi-location businesses','Consistent profiles, citations and location pages for every branch — no duplicate-content chaos.'],
      ['⭐','Review-hungry brands','A review engine that builds stars, responds right, and feeds both trust and rankings.'],
    ],
    steps:[
      ['Profile & Presence Audit','GBP health, citation consistency, review state and local competitor landscape mapped.','Days 1–7'],
      ['Optimise & Build','Categories, photos, posts, citations, review flow, location pages — and product/collection SEO for stores.','Weeks 2–4'],
      ['Track Footfall & Sales','Local traffic, calls, direction requests and store visits tracked and reported monthly.','Ongoing'],
    ],
    faqs:[
      ['How long until my Business Profile improves?','Profile optimisation effects often show within 2–4 weeks; map-pack ranking movement builds over 1–3 months with citations and reviews.'],
      ['Can you optimise 500+ products?','Yes. We combine template-level fixes with priority-page deep optimisation so the whole catalogue benefits.'],
      ['Do reviews really affect rankings?','Quantity, recency and response all feed local visibility — and buyers read them before choosing. It is both ranking fuel and conversion fuel.'],
    ],
    related:['seo','google-ads','website-development'],
  },
  'ga4-tracking': {
    nav:'GA4 Tracking & Analytics', name:'GA4 Tracking & Analytics',
    badge:'Dedicated Service Page',
    h1:'If you cannot see it in GA4, you cannot scale it.',
    lead:'Clean Google Analytics 4 setup — events, conversions, e-commerce revenue and ad-platform connections — so every marketing decision is based on real numbers, not guesses.',
    chips:['GA4 Property Setup','Google Tag Manager','Event & Conversion Tracking','E-commerce Tracking','Looker Studio'],
    stats:[['100%','of channels, pages and campaigns traced to real outcomes'],['1 dashboard','Looker Studio report that shows everything in plain language'],['Zero','guesswork left in your marketing decisions']],
    intro:'Most GA4 properties are collection of noise: events nobody reads, conversions nobody trusts. We build the opposite — a clean measurement layer where every event answers a business question, and every report ends in a decision.',
    includes:[
      {no:'01',t:'GA4 Setup',items:['GA4 Property Setup & Configuration','Google Tag Manager Setup','Event & Conversion Tracking','E-commerce Tracking']},
      {no:'02',t:'Integrations',items:['Google Ads Conversion Linking','Meta Pixel Integration','Search Console Linking','Cross-domain Tracking']},
      {no:'03',t:'Reporting',items:['Custom GA4 Dashboards','Looker Studio Reports','Funnel & Audience Analysis','Weekly Plain-language Reports']},
    ],
    who:[
      ['🚀','Businesses about to run ads','Conversion tracking wired before the first click, so every dollar is measurable from day one.'],
      ['🛒','E-commerce stores','Revenue, funnels and product performance visible end-to-end in GA4.'],
      ['🤔','Teams drowning in dashboards','We strip the noise down to the metrics that change decisions — and explain them weekly.'],
      ['🔗','Multi-domain / multi-brand setups','Cross-domain tracking and clean data views for complex structures.'],
    ],
    steps:[
      ['Measurement Plan','We define the events and conversions that matter to your business questions first — then implement.','Days 1–5'],
      ['Implement & Verify','GA4, GTM, Meta Pixel and Ads linking configured; every event tested with real traffic.','Week 1–2'],
      ['Report & Advise','Dashboards plus weekly plain-language notes: what happened, why, and what to do next.','Ongoing'],
    ],
    faqs:[
      ['My GA4 is already installed — why do I need you?','Installed and trustworthy are different things. We audit what you have, remove broken/duplicate tags, and rebuild a clean measurement plan.'],
      ['Can you connect GA4 to my ad accounts?','Yes — Google Ads conversion import, Meta Pixel and Search Console linking are standard parts of every setup.'],
      ['What is a Looker Studio report?','A live dashboard connected to your GA4 data — traffic, conversions and revenue in one page you can check any time.'],
    ],
    related:['google-ads','seo','website-development'],
  },
  'ui-ux-design': {
    nav:'UI/UX Design', name:'UI/UX Design',
    badge:'Dedicated Service Page',
    h1:'Interfaces your customers love to use.',
    lead:'We research how your audience actually behaves, then design journeys that feel effortless — and turn more of your existing traffic into enquiries and sales.',
    chips:['UX Research','Wireframes & Prototypes','Design Systems','Conversion Design','Usability Testing'],
    stats:[['2×','conversion lifts are common when friction is designed out'],['Every screen','designed mobile-first, tested on real devices'],['Design systems','that keep your brand consistent as you scale']],
    intro:'Design is not decoration — it is the pipeline between interest and action. We design the shortest, clearest path from landing to enquiry, backed by research, prototypes and testing rather than taste alone.',
    includes:[
      {no:'01 / RESEARCH',t:'UX Research & Strategy',items:['User Research & Personas','Customer Journey Mapping','Competitor UX Analysis','Usability Testing','Information Architecture']},
      {no:'02 / DESIGN',t:'UI Design',items:['Wireframes & Prototypes','Website & App UI Design','Design Systems','Responsive Design','Accessibility Design']},
      {no:'03 / GROWTH',t:'Conversion Design',items:['Landing Page UX','Checkout UX Optimisation','A/B Testing Support','Heatmap & Behaviour Review','Conversion Rate Optimisation (CRO)']},
    ],
    who:[
      ['🛒','Stores with traffic but low sales','Conversion-focused redesigns of product, cart and checkout flows.'],
      ['📱','Apps & platforms','Interfaces that reduce support tickets by being obvious to use.'],
      ['🎨','Brands without guidelines','Design systems that keep every future page and asset on-brand automatically.'],
      ['🧪','Marketers running tests','A/B-ready landing page designs with clear hypotheses baked in.'],
    ],
    steps:[
      ['Research','Analytics review, user interviews, competitor UX teardown and journey mapping.','Days 1–7'],
      ['Wireframe & Prototype','Low-fi structure first, then clickable prototypes you can click through before any visual design.','Week 2'],
      ['Visual Design & System','High-fidelity screens plus a reusable design system delivered to development-ready standards.','Weeks 3–5'],
      ['Test & Refine','Usability testing, heatmap review and A/B iterations after launch.','Ongoing'],
    ],
    faqs:[
      ['Can you redesign just my checkout or landing page?','Absolutely — focused conversion design on one flow is often the highest-ROI project we do.'],
      ['Do you hand off to our developers?','Yes. You get organised design files, tokens and specs any developer can build from — or we build it ourselves.'],
      ['How do you measure design success?','Conversion rate, task completion, bounce and support volume — agreed as targets before we start designing.'],
    ],
    related:['website-development','branding','ppc'],
  },
  'branding': {
    nav:'Branding & Graphic Design', name:'Branding & Graphic Design',
    badge:'Dedicated Service Page',
    h1:'A brand that looks established from day one.',
    lead:'From logo to full identity systems: a brand that stays consistent across your website, social channels, ads and print — designed once, used everywhere, remembered always.',
    chips:['Logo & Identity','Brand Guidelines','Social Creatives','Ad Design','Pitch Decks'],
    stats:[['1 system','for web, social, ads and print — perfectly consistent'],['Day one','credibility that normally takes years'],['Every asset','from logo to pitch deck, on-brand']],
    intro:'People decide whether to trust you in seconds, and they judge by what they see. Branding is that decision engineered in your favour: a distinctive mark, a disciplined colour and type system, and templates that keep every touchpoint sharp.',
    includes:[
      {no:'01 / IDENTITY',t:'Brand Identity',items:['Logo Design','Brand Guidelines','Colour & Typography Systems','Brand Naming Support','Rebranding & Refresh']},
      {no:'02 / DESIGN',t:'Graphic Design',items:['Social Media Creatives','Ad Design','Marketing Collateral','Presentation & Pitch Decks','Packaging & Print Design']},
      {no:'03 / CONSISTENCY',t:'Brand Systems',items:['Template Systems for Social','Email Design','Icon & Illustration Sets','Brand Asset Library','Ongoing Design Support']},
    ],
    who:[
      ['🆕','New businesses','Complete identity from naming to launch assets — start looking like a leader, not a beginner.'],
      ['🔄','Outdated brands','Rebranding that keeps your recognition while modernising everything around it.'],
      ['📣','Active marketers','Monthly creative: social posts, ad designs and collateral that never drift off-brand.'],
      ['🎤','Founders who pitch','Decks and documents that close rooms, not just look nice.'],
    ],
    steps:[
      ['Discovery','Market, competitor and audience review plus a creative brief that defines the personality.','Days 1–5'],
      ['Identity Design','Logo directions, colour and type systems, reviewed together until it feels unmistakably you.','Weeks 1–3'],
      ['Guidelines & Assets','Brand guidelines plus every launch asset: social kit, ad templates, deck, print-ready files.','Weeks 3–4'],
      ['Ongoing Creative','Monthly design support keeps every new asset perfectly on-brand.','Ongoing'],
    ],
    faqs:[
      ['How many logo concepts do I get?','Three distinct directions, refined together through feedback rounds until the final mark is right.'],
      ['Can you refresh instead of rebrand?','Yes — a refresh keeps recognition while fixing dated elements. We advise which your brand needs after discovery.'],
      ['Do I get the source files?','Always. Full ownership and every file format, from favicon to print-ready vector.'],
    ],
    related:['ui-ux-design','social-media-content','website-development'],
  },
  'social-media-content': {
    nav:'Social Media & Content', name:'Social Media & Content',
    badge:'Dedicated Service Page',
    h1:'Content and social that build an audience — and prove it.',
    lead:'Planned, written, designed and published for you, then measured in GA4 so you always know exactly what your content produced.',
    chips:['Content Calendar','Facebook & Instagram','LinkedIn','Reels & Shorts','Newsletters'],
    stats:[['4+','content pieces per month on Growth plans and up'],['Every post','measured — reach, engagement and site impact'],['1 calendar','you approve before anything goes live']],
    intro:'Random posting builds random results. We run content as a system: a calendar tied to your keywords and offers, production in batches, publishing on schedule, and measurement that shows which content actually drives enquiries.',
    includes:[
      {no:'01 / SOCIAL',t:'Social Media Management',items:['Content Calendar & Planning','Facebook, Instagram & LinkedIn Management','Reels & Short-form Content','Community Management','Monthly Performance Reports']},
      {no:'02 / CONTENT',t:'Content Marketing',items:['Blog & Article Writing','Website Copywriting','SEO Content Strategy','Email Newsletters','Lead Magnets & Guides']},
      {no:'03 / MEASURE',t:'Analytics & Support',items:['GA4 Setup & Tracking','Social Performance Dashboards','Content Performance Review','IT Support & Website Care','Monthly Strategy Call']},
    ],
    who:[
      ['🏪','Local businesses','Stay visible to your community without spending hours making posts.'],
      ['✍️','Founders with expertise','We turn your knowledge into articles and posts that build authority.'],
      ['🛒','E-commerce brands','Product-led content, launch campaigns and social proof engines.'],
      ['📚','SEO-led teams','Keyword-mapped blog content that compounds search traffic month after month.'],
    ],
    steps:[
      ['Strategy & Calendar','Themes, channels and a month-ahead calendar tied to your offers and keywords.','Week 1'],
      ['Produce & Approve','Batch production of copy and creatives — you approve everything before publishing.','Weekly'],
      ['Publish & Engage','Scheduled posting, community management and DM triage.','Ongoing'],
      ['Measure & Double Down','Monthly review: what earned attention and enquiries, what gets cut.','Monthly'],
    ],
    faqs:[
      ['Which platforms do you manage?','Facebook, Instagram and LinkedIn as standard; YouTube and TikTok short-form as add-ons where the audience justifies it.'],
      ['Do you write in our brand voice?','Yes — voice is defined during onboarding with samples you approve before production begins.'],
      ['Can content support our SEO?','That is the point of the blog track: every article targets a mapped keyword and links into your money pages.'],
    ],
    related:['seo','branding','ga4-tracking'],
  },
  'ppc': {
    nav:'PPC & Paid Advertising', name:'PPC & Paid Advertising',
    badge:'Dedicated Service Page',
    h1:'Paid campaigns managed for return — not for spend.',
    lead:'Google Ads is our flagship paid channel — alongside Meta Ads, LinkedIn and remarketing — with every result tracked back to revenue in GA4.',
    chips:['Google Ads (Flagship)','Meta Ads','LinkedIn Ads','TikTok Ads','Remarketing'],
    stats:[['ROAS-first','management philosophy on every account'],['Full-funnel','prospect → retargeting → conversion architecture'],['GA4','revenue tracking tying every ad to real sales']],
    intro:'Paid media works when the whole funnel is engineered: the hook, the audience, the landing page and the follow-up. We build full-funnel paid systems — and cut losing spend fast — with revenue data, not impressions, as the scoreboard.',
    includes:[
      {no:'01 / GOOGLE',t:'Google Ads — Flagship',items:['Search Ads','Shopping Ads','Performance Max','YouTube Ads','Remarketing — full details on the Google Ads page']},
      {no:'02 / SOCIAL ADS',t:'Paid Social',items:['Meta Ads (Facebook & Instagram)','LinkedIn Ads','TikTok Ads','Audience Targeting & Creative','Retargeting Funnels']},
      {no:'03 / RESULTS',t:'Optimisation & Reporting',items:['Landing Pages for Ads','A/B Testing','GA4 Conversion Tracking','ROAS Reporting','Weekly Optimisation']},
    ],
    who:[
      ['🥇','Businesses ready to scale spend','Accounts that work and need budget confidence plus expert optimisation to grow.'],
      ['🩹','Accounts bleeding money','Wasted-spend audits: negative keywords, structure fixes, and rebuilt bidding.'],
      ['🎯','Cold-audience brands','Meta and TikTok prospecting with retargeting funnels that warm and convert.'],
      ['🏢','B2B & services','LinkedIn and search combinations that fill the pipeline with qualified conversations.'],
    ],
    steps:[
      ['Funnel Blueprint','Audiences, offers and channel mix mapped before a dollar is spent.','Days 1–5'],
      ['Launch & Track','Campaigns, creative, landing pages and GA4 revenue tracking go live together.','Week 1–2'],
      ['Optimise Ruthlessly','Weekly pass on search terms, audiences, creative and bids. Winners scaled, losers cut.','Weekly'],
      ['Report Revenue','ROAS and cost-per-acquisition in plain language — the only numbers that matter.','Weekly'],
    ],
    faqs:[
      ['Google Ads or Meta Ads?','Google captures existing demand (people searching now); Meta creates demand (interrupting scroll with the right hook). Most growth plans use both — we recommend the mix after the audit.'],
      ['What ad budget do I need?','After the free audit we give a realistic minimum for your market — spending below it just cannot generate data.'],
      ['Who makes the ad creatives?','We do — copy, static and video briefs, all produced in-house with our design team.'],
    ],
    related:['google-ads','ga4-tracking','ui-ux-design'],
  },
};

const ROUTE_ORDER = ['website-development','google-ads','seo','technical-seo','local-ecommerce-seo','ga4-tracking','ui-ux-design','branding','social-media-content','ppc'];

/* ============================ LAYOUT ============================ */
function headBlock(o){
  const url = DOMAIN + '/' + o.path;
  return `<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<meta name="color-scheme" content="light" />
<title>${o.title}</title>
<meta name="description" content="${o.desc}" />
<link rel="canonical" href="${url}" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="All In One Digital Agency" />
<meta property="og:title" content="${o.title}" />
<meta property="og:description" content="${o.desc}" />
<meta property="og:url" content="${url}" />
<meta property="og:image" content="${DOMAIN}/assets/img/og-image.png" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${o.title}" />
<meta name="twitter:description" content="${o.desc}" />
<meta name="twitter:image" content="${DOMAIN}/assets/img/og-image.png" />
<link rel="icon" type="image/svg+xml" href="assets/favicon.svg" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800;900&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="assets/css/style.css" />
${o.jsonld ? `<script type="application/ld+json">${o.jsonld}</script>` : ''}`;
}

function header(active){
  const drop = SVC_DROP.map(([href,label,tag]) =>
    `<a href="${href}">${label}${tag ? `<span class="d-tag">${tag}</span>` : ''}</a>`).join('\n          ');
  const item = (href,label) =>
    `<li class="nav-item"><a href="${href}">${label}</a></li>`;
  return `<a class="skip" href="#main">Skip to content</a>
<header class="site-head">
  <nav class="nav wrap-wide" aria-label="Main">
    <a class="logo" href="index.html">all<em>in</em>one<sup>&reg;</sup></a>
    <ul class="nav-links" id="navLinks">
      ${item('index.html','Home')}
      <li class="nav-item has-drop">
        <a href="services.html" aria-haspopup="true">Services <span class="caret">▼</span></a>
        <div class="drop drop-wide">
          ${drop}
        </div>
      </li>
      ${item('pricing.html','Pricing')}
      ${item('reviews.html','Reviews')}
      ${item('insights.html','Insights')}
      ${item('about.html','About')}
      ${item('contact.html','Contact')}
    </ul>
    <div class="nav-cta">
      <a class="btn btn-fire btn-sm" href="contact.html">Start a Project <span class="arr">→</span></a>
      <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false">☰</button>
    </div>
  </nav>
</header>`;
}

function footer(){
  const svcLinks = SVC_DROP.map(([href,label]) => `<li><a href="${href}">${label}</a></li>`).join('');
  return `<footer>
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <a class="logo" href="index.html">all<em>in</em>one<sup style="color:var(--dark-muted);font-size:9px">&reg;</sup></a>
        <p style="font-size:14.5px;max-width:320px;margin-top:14px">Your digital growth partner. SEO, web, ads, brand and analytics — intelligently connected, honestly reported.</p>
        <p style="font-size:14.5px;margin-top:12px">${ADDRESS}<br><a href="tel:${PHONE_RAW}">${PHONE}</a><br><a href="mailto:${EMAIL}">${EMAIL}</a></p>
        <p class="mono" style="font-size:11px;letter-spacing:.14em;margin-top:12px">YOUR GROWTH, OUR DIGITAL STRATEGY</p>
      </div>
      <div>
        <h4>Services</h4>
        <ul>
          ${svcLinks}
        </ul>
      </div>
      <div>
        <h4>Agency</h4>
        <ul>
          <li><a href="about.html">About Us</a></li>
          <li><a href="reviews.html">Client Reviews</a></li>
          <li><a href="insights.html">Insights</a></li>
          <li><a href="faq.html">FAQ</a></li>
          <li><a href="growth-check.html">Free Growth Check</a></li>
          <li><a href="pricing.html">Pricing</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
      <div>
        <h4>Get Started</h4>
        <ul>
          <li><a href="contact.html">Request a Free Audit</a></li>
          <li><a href="growth-check.html">Run the Growth Check</a></li>
          <li><a href="pricing.html">See Growth Plans</a></li>
          <li><a href="${WA}" target="_blank" rel="noopener">Chat on WhatsApp</a></li>
          <li><a href="tel:${PHONE_RAW}">Call ${PHONE}</a></li>
        </ul>
      </div>
    </div>
    <div class="foot-bottom">
      <span>&copy; <span class="yr">2026</span> All In One Digital Agency. All rights reserved.</span>
      <span>Built to rank. Measured in GA4. Reported in plain language.</span>
    </div>
  </div>
</footer>
<a class="wa-float" href="${WA}" target="_blank" rel="noopener" aria-label="Chat with All In One Digital Agency on WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.3 7L4.8 27l5.3-1.4c1.8 1 3.8 1.5 5.9 1.5 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.6c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-3.1.8.8-3-.2-.4a9.6 9.6 0 0 1-1.5-5.2C6.3 9.3 10.7 5 16 5s9.7 4.3 9.7 9.6-4.4 9.5-9.7 9.5zm5.3-7.1c-.3-.1-1.7-.8-2-1-.3-.1-.5-.2-.7.1-.2.3-.8 1-.9 1.1-.2.2-.3.2-.6.1a7.8 7.8 0 0 1-2.3-1.4 8.7 8.7 0 0 1-1.6-2c-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.2-.2-.5-.3z"/></svg></a>`;
}

function page(o){
  return `<!doctype html>
<html lang="en">
<head>
  ${headBlock(o)}
</head>
<body>
  ${header(o.active)}
  <main id="main">
${o.body}
  </main>
  ${footer()}
  <script src="assets/js/main.js"></script>
</body>
</html>`;
}

/* ---------- shared snippets ---------- */
const waBtn = (label) => `<a class="btn btn-wa" href="${WA}" target="_blank" rel="noopener">${label}</a>`;
const rev = (r) => `<div class="rev"><div class="rev-card"><div class="stars">★★★★★</div><blockquote>&ldquo;${r.q}&rdquo;</blockquote><div class="rev-who"><div class="avatar">${r.a}</div><div><b>${r.n}</b><span>${r.r}</span></div></div></div></div>`;

const REVIEWS = [
  {q:'Allinone Digital Agency completely transformed our online presence. Their data-driven SEO strategy brought us qualified leads and unmatched growth. Highly recommend their elite expertise!',n:'Steven Peterson',r:'CEO, Apex Industries',a:'SP'},
  {q:'Their strategic approach to technical SEO transformed our online presence. We saw a 150% increase in organic traffic within just three months. Truly experts in the digital landscape!',n:'Xavier Banks',r:'CEO, TechVision Global',a:'XB'},
  {q:'The Web Development team built a powerful, responsive website that exceeded our expectations. Their attention to detail and futuristic design approach is remarkable.',n:'Anthony Johnson',r:'Owner, DEF Corp',a:'AJ'},
  {q:'Their GA4 Tracking setup gave us clear insights into our data, allowing us to make smarter marketing decisions. A trustful partner with the best service.',n:'Christopher Mike',r:'Marketing Director, GHI Solutions',a:'CM'},
  {q:'From Branding to PPC Advertising, Allinone Digital is a complete digital growth powerhouse. Their strategic campaigns and on-time delivery are just unmatched.',n:'William Rodriguez',r:'Founder, JKL Ventures',a:'WR'},
  {q:"Managing our Shopify store's SEO seemed impossible until we hired this agency. Their e-commerce expertise is world-class — our sales have never been higher!",n:'Sterling Vance',r:'E-commerce Director, Vance Styles',a:'SV'},
  {q:'Working with Md Sabuz Ali and his team was a game-changer. Their local SEO strategies put us on the map, literally — our physical store visits have doubled.',n:'Burdett Sisler',r:'Managing Director, Sisler Logistics',a:'BS'},
  {q:'Their WordPress optimisation skills are unmatched. Our site load time decreased by 70%, and our Core Web Vitals are now perfect. Amazing technical expertise!',n:'Darren Miller',r:'Web Architect, Miller Digital',a:'DM'},
];

const MARQUEE_ITEMS = ['★ Website Development','★ Google Ads','SEO','Web Development','PPC Advertising','Branding','UI/UX Design','Social Media','GA4 Analytics','Content Marketing'];
const marqueeHTML = () => {
  const one = MARQUEE_ITEMS.map(i => `<span>${i} <b>✦</b></span>`).join('');
  return `<div class="marquee" aria-hidden="true"><div class="marquee-track" id="mqTrack">${one}${one}</div></div>`;
};

const ORG_JSONLD = JSON.stringify({'@context':'https://schema.org','@type':'ProfessionalService','name':'All In One Digital Agency','description':'Full-service digital agency offering SEO, web development, PPC, branding, UI/UX, social media marketing, GA4 analytics and IT support.','url':DOMAIN+'/','telephone':PHONE_RAW,'email':EMAIL,'address':{'@type':'PostalAddress','streetAddress':'Rator, Ranisankail','addressLocality':'Thakurgaon','addressCountry':'BD'},'slogan':'Your Growth, Our Digital Strategy','aggregateRating':{'@type':'AggregateRating','ratingValue':'5','reviewCount':'8'},'knowsAbout':['SEO','Web Development','PPC Advertising','Branding','UI/UX Design','Social Media Marketing','GA4 Analytics','Local SEO','E-commerce SEO']});

function ctaBand(title,sub){ return `<section class="sec"><div class="wrap"><div class="cta-band reveal">
  <h2>${title}</h2><p>${sub}</p>
  <div class="cta-btns"><a class="btn btn-fire" href="contact.html">Request a Free Audit <span class="arr">→</span></a>${waBtn('Chat on WhatsApp')}<a class="btn btn-light" href="growth-check.html">Free Growth Check →</a></div>
  <p class="cta-meta">${ADDRESS} · ${PHONE} · ${EMAIL.toUpperCase()}</p>
</div></div></section>`; }

function phCrumbs(parts){
  return `<p class="crumb"><a href="index.html">Home</a>${parts.map(p => ` / ${p}`).join('')}</p>`;
}

/* ============================ PAGES ============================ */
const pages = {};

/* ---------- HOME ---------- */
pages['index.html'] = {
  path:'', active:'index.html',
  title:'All In One Digital Agency — SEO, Web Design, PPC & Branding That Grows Revenue',
  desc:'All In One Digital Agency is a full-service digital growth partner: SEO, web design & development, PPC advertising, branding, UI/UX, social media, GA4 analytics and IT support — every service under one roof.',
  jsonld:ORG_JSONLD,
  body: `<!-- HERO -->
<section class="hero">
  <div class="hero-bg"><img src="assets/img/hero-bg.webp" alt="" fetchpriority="high"></div>
  <div class="hero-in wrap-wide">
    <div class="wrap" style="padding:0">
    <div class="hero-pills">
      <span class="badge">Full-Service Digital Agency</span>
      <span class="badge ghost">Free audit first</span>
      <span class="badge ghost">Rated 5 / 5</span>
    </div>
    <h1>Digital experiences that rank, convert and grow<span class="dot">.</span></h1>
    <p class="hero-lead">One growth team for SEO, web, ads, brand &amp; analytics.<br>We build intelligent marketing systems — not disconnected tasks.<hr><span class="soft">Free audit first · Clear weekly reporting · No lock-in jargon</span></p>
    <div class="hero-btns">
      <a class="btn btn-fire" href="services.html">Explore Services <span class="arr">→</span></a>
      ${waBtn("Let's Chat")}
      <a class="btn btn-light" href="growth-check.html">Free Growth Check →</a>
    </div>
    <div class="hero-stats">
      <div class="hero-stat"><b><span data-count="150">150</span>%+</b><span>Organic traffic growth<br>in 3 months for a client</span></div>
      <div class="hero-stat"><b>−<span data-count="70">70</span>%</b><span>Website load time<br>after our optimisation</span></div>
      <div class="hero-stat"><b>5/5</b><span>Client rating across<br>every engagement</span></div>
      <div class="hero-stat"><b>80+</b><span>Individual services<br>under one roof</span></div>
    </div>
    <div class="wordmark" aria-label="All In One Digital Agency"><span class="o">ALLINONE</span><span class="slash">\\</span>Digital</div>
    <div class="hero-show">
      <div class="showreel">
        <div class="sr-head"><span>Dashboard</span><i></i><span>\\\\2026</span></div>
        <img src="assets/img/dashboard.webp" alt="Analytics dashboard showing SEO growth" loading="lazy">
        <p>◆ Every decision measured in GA4</p>
      </div>
    </div>
    </div>
    <div class="hero-tail"></div>
  </div>
</section>
${marqueeHTML()}

<!-- FLAGSHIP -->
<section class="sec" style="padding-bottom:64px">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="kicker">Start here</p><h2>Two flagship services drive the fastest growth</h2></div>
      <p class="sec-sub">Every service we offer has a dedicated page. These two deliver the quickest measurable impact for most businesses.</p>
    </div>
    <div class="flag-grid">
      <a class="flag-card web reveal" href="website-development.html">
        <span class="hl-tag">★ Most Important · Dedicated Page</span>
        <h3>Website Development</h3>
        <p>Custom business websites, Shopify &amp; WooCommerce stores, landing pages, speed optimisation, SEO setup and ongoing care.</p>
        <ul class="flag-list"><li>80+ services across 9 specialisations</li><li>Speed-first builds — Core Web Vitals in the green</li><li>SEO + GA4 wired in from day one</li></ul>
        <span class="go">Open the Website Development page →</span>
      </a>
      <a class="flag-card ads reveal" href="google-ads.html">
        <span class="hl-tag" style="background:#161616;color:#fff">★ High-Intent Leads · Dedicated Page</span>
        <h3>Google Ads Marketing</h3>
        <p>Search, Shopping, YouTube &amp; Performance Max campaigns managed for return — every click tied to a real enquiry or sale in GA4.</p>
        <ul class="flag-list"><li>Campaigns live within days, optimised weekly</li><li>Landing pages built to convert, included</li><li>ROAS reporting in plain language</li></ul>
        <span class="go">Open the Google Ads page →</span>
      </a>
    </div>
    <div style="margin-top:18px;display:flex;gap:12px;flex-wrap:wrap">
      <a class="btn btn-dark" href="services.html">View All 10 Service Pages →</a>
      <a class="btn btn-ghost" href="pricing.html">See Pricing →</a>
    </div>
  </div>
</section>

<!-- MANIFESTO -->
<section class="sec manifesto">
  <div class="wrap">
    <div class="mani-grid">
      <div>
        <p class="kicker">How we work</p>
        <span class="mani-word reveal">we listen<small>// FIRST</small></span>
        <span class="mani-word reveal">we strategize<small>// THEN PLAN</small></span>
        <span class="mani-word hl reveal">we execute<small>// THEN SHIP</small></span>
        <span class="mani-word gr reveal">brands grow<small>// THE RESULT</small></span>
      </div>
      <div class="mani-side reveal">
        <p>Most businesses do not need five different freelancers pulling in five directions. They need <b>one accountable team</b> where the SEO specialist talks to the developer, the designer talks to the ad manager, and every taka and dollar is tracked to a result.</p>
        <p style="margin-top:14px">That is the whole idea behind our name — <b>All In One</b>.</p>
        <a class="btn btn-dark btn-sm" href="about.html" style="margin-top:22px">More About Us →</a>
      </div>
    </div>
  </div>
</section>

<!-- SERVICES -->
<section class="sec sec-dark on-dark" id="services">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="kicker">Services — // 001</p><h2>Everything your brand needs to win online. One roof.</h2></div>
      <p class="sec-sub">Ten core services, built to work as one system. Tap any service to see what is included — then open its dedicated page for the full catalogue.</p>
    </div>
    <div class="svc-list" id="svcList"></div>
  </div>
</section>

<!-- TRUST -->
<section class="sec" style="padding:0">
  <div class="wrap">
    <div class="trust">
      <span class="trust-label">Trusted by growing businesses worldwide</span>
      <span>Apex Industries</span><span>TechVision Global</span><span>Vance Styles</span><span>Sisler Logistics</span><span>JKL Ventures</span><span>GHI Solutions</span><span>DEF Corp</span><span>Miller Digital</span>
    </div>
  </div>
</section>

<!-- RESULTS -->
<section class="sec" id="results" style="padding-top:64px">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="kicker">Results — // 003</p><h2>Numbers our clients actually saw</h2></div>
      <p class="sec-sub">Real outcomes shared by clients in their own reviews — traffic, rankings, speed and footfall, not vanity metrics.</p>
    </div>
    <div class="results-grid">
      <article class="result reveal"><span class="r-num">CASE / 01 — TECHNICAL SEO</span><b class="metric">+150%</b><h3>Organic traffic in 3 months</h3><p>A strategic technical SEO overhaul transformed a client's search presence — more visibility, more qualified visitors, compounding month after month.</p></article>
      <article class="result reveal"><span class="r-num">CASE / 02 — KEYWORD STRATEGY</span><b class="metric">#1</b><h3>Rankings for competitive keywords</h3><p>Precise keyword research and on-page execution took a client to the top position for their most competitive, highest-value search terms.</p></article>
      <article class="result reveal"><span class="r-num">CASE / 03 — WORDPRESS SPEED</span><b class="metric">−70%</b><h3>Website load time</h3><p>Deep WordPress optimisation cut load time by 70% and brought Core Web Vitals into the green — faster pages, happier visitors, better rankings.</p></article>
      <article class="result reveal"><span class="r-num">CASE / 04 — LOCAL SEO</span><b class="metric">2×</b><h3>Physical store visits</h3><p>Local SEO put a business on the map — literally. Map visibility and local listings doubled in-store visits from nearby searchers.</p></article>
    </div>
  </div>
</section>

<!-- PROCESS -->
<section class="sec sec-tint" id="process">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="kicker">How We Work — // 005</p><h2>From first call to compounding growth</h2></div>
      <p class="sec-sub">A clear, four-stage system. You always know what is happening, what is next, and what it produced.</p>
    </div>
    <div class="steps">
      <article class="step reveal"><span class="s-num">01</span><h3>Discover &amp; Audit</h3><p>We audit your website, SEO, ads and analytics, research competitors, and find the leaks costing you customers.</p><span class="when">Days 1–5 · Free audit</span></article>
      <article class="step reveal"><span class="s-num">02</span><h3>Strategy &amp; Roadmap</h3><p>You get a prioritised 90-day roadmap: what we will fix, build and launch — in what order, and why it matters for revenue.</p><span class="when">Week 1–2</span></article>
      <article class="step reveal"><span class="s-num">03</span><h3>Build &amp; Launch</h3><p>Design, development, content and campaigns ship in weekly sprints. You review, we refine, nothing goes live unapproved.</p><span class="when">Weeks 2–6</span></article>
      <article class="step reveal"><span class="s-num">04</span><h3>Measure &amp; Scale</h3><p>GA4 dashboards and weekly reports show exactly what is working. Winners get scaled, losers get cut — fast.</p><span class="when">Ongoing · Weekly reports</span></article>
    </div>
  </div>
</section>

<!-- TESTIMONIAL -->
<section class="sec">
  <div class="wrap" style="max-width:860px;text-align:center">
    <p class="kicker" style="justify-content:center">Client Spotlight</p>
    <div style="color:var(--orange);letter-spacing:4px;font-size:17px">★★★★★</div>
    <p style="font-size:clamp(22px,3vw,30px);font-weight:600;line-height:1.35;margin:26px 0 12px">"Their strategic approach to technical SEO transformed our online presence. We saw a 150% increase in organic traffic within just three months."</p>
    <p class="quote-by" style="font-family:'IBM Plex Mono',monospace;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)">Xavier Banks — CEO, TechVision Global</p>
    <p style="margin-top:22px"><a class="btn btn-ghost" href="reviews.html">Read All 8 Client Reviews →</a></p>
  </div>
</section>

<!-- INSIGHTS PREVIEW -->
<section class="sec sec-tint" style="padding-top:64px">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="kicker">Insights — // 008</p><h2>Thinking that keeps you ahead</h2></div>
      <a class="btn btn-ghost" href="insights.html">All Insights →</a>
    </div>
    <div class="insights">
      <article class="insight reveal"><div class="i-body"><span class="i-tag">AI Search · GEO</span><h3>SEO in the AI answer era: get cited, not just ranked</h3><p>Buyers now ask ChatGPT and Google AI before they click. We structure content so your brand becomes the answer.</p></div></article>
      <article class="insight reveal"><div class="i-body"><span class="i-tag">Web Performance</span><h3>Core Web Vitals are a revenue feature, not a tech chore</h3><p>Every extra second of load time bleeds conversions. The ranking and sales lift follows the speed.</p></div></article>
      <article class="insight reveal"><div class="i-body"><span class="i-tag">Analytics · GA4</span><h3>If you can't see it in GA4, you can't scale it</h3><p>Clean event tracking turns guesswork into decisions: which channel, which page, which campaign produced the sale.</p></div></article>
    </div>
  </div>
</section>

${ctaBand("Let's build your growth system.","Tell us where you want to be in 90 days. Start with a free audit — we reply within 1 business day.")}

<script>
/* home services accordion */
(function(){
  var DATA=[
    {n:"SEO — Search Engine Optimisation",u:"seo.html",d:"Our flagship growth service. Deep keyword research targeting the exact audience you need, technical fixes, content that ranks, and authority building — reported weekly in plain language.",tags:["Keyword Research","On-Page SEO","Link Building","Content Strategy","Weekly Reporting"]},
    {n:"Technical SEO & Website Audits",u:"technical-seo.html",d:"A forensic audit of everything holding your rankings back — crawl errors, indexation, site architecture, Core Web Vitals and schema — followed by hands-on fixes, not just a PDF of problems.",tags:["Full Site Audit","Core Web Vitals","Schema Markup","Crawl Optimisation","Speed Fixes"]},
    {n:"Local & E-commerce SEO",u:"local-ecommerce-seo.html",d:"Own the map and the marketplace. Local SEO that doubles store visits, Google Business Profile optimisation, and Shopify / WooCommerce SEO that turns product pages into your best salespeople.",tags:["Google Business Profile","Local Citations","Shopify SEO","WooCommerce SEO","Review Strategy"]},
    {n:"Web Design & Development",u:"website-development.html",d:"Powerful, responsive websites that exceed expectations — custom-built, fast and secure, with WordPress optimisation that can cut load times by up to 70%. Designed to convert, engineered to last.",tags:["Custom Websites","WordPress","E-commerce Stores","Landing Pages","Speed Optimisation"]},
    {n:"UI/UX Design",u:"ui-ux-design.html",d:"Interfaces your customers love to use. We research how your audience actually behaves, then design journeys that feel effortless — and turn more of your traffic into enquiries and sales.",tags:["UX Research","Wireframes & Prototypes","Design Systems","Conversion Design","Usability Testing"]},
    {n:"PPC & Paid Advertising",u:"ppc.html",d:"Google Ads and paid social campaigns managed for return, not spend. Precise targeting, sharp creative and landing pages built to convert — with every result tracked back to revenue.",tags:["Google Ads","Meta Ads","Remarketing","Landing Pages","ROAS Reporting"]},
    {n:"Branding & Graphic Design",u:"branding.html",d:"From logo to full identity systems: a brand that looks established from day one and stays consistent across your website, social channels, ads and print.",tags:["Logo & Identity","Brand Guidelines","Social Creatives","Ad Design","Marketing Collateral"]},
    {n:"Social, Content & Analytics",u:"social-media-content.html",d:"Content and social media that build an audience, plus the measurement layer underneath it all — GA4 tracking and dashboards that show exactly what is working.",tags:["Social Media Management","Content Marketing","GA4 Setup & Tracking","Dashboards","IT Support & Care"]}
  ];
  var list=document.getElementById('svcList'); if(!list) return;
  DATA.forEach(function(s,i){
    var div=document.createElement('div'); div.className='svc'+(i===0?' open':'');
    div.innerHTML='<button class="svc-btn" aria-expanded="'+(i===0)+'"><span class="svc-num">// 00'+(i+1)+'</span><span class="svc-name"></span><span class="svc-plus">+</span></button><div class="svc-body"><p></p><div class="tags">'+s.tags.map(function(t){return '<span>'+t+'</span>'}).join('')+'</div><a class="svc-link" href="'+s.u+'">Open dedicated page <span>→</span></a></div>';
    div.querySelector('.svc-name').textContent=s.n;
    div.querySelector('.svc-body p').textContent=s.d;
    div.querySelector('.svc-btn').addEventListener('click',function(){
      var open=div.classList.contains('open');
      list.querySelectorAll('.svc').forEach(function(x){x.classList.remove('open');x.querySelector('.svc-btn').setAttribute('aria-expanded','false')});
      if(!open){div.classList.add('open');this.setAttribute('aria-expanded','true')}
    });
    list.appendChild(div);
  });
})();
</script>`,
};

/* ---------- ABOUT ---------- */
pages['about.html'] = {
  path:'about.html', active:'about.html',
  title:'About Us — All In One Digital Agency | One Accountable Growth Team',
  desc:'We are a full-service digital agency from Thakurgaon, Bangladesh serving clients worldwide — one accountable team for SEO, web, ads, brand and analytics. Meet the philosophy behind All In One.',
  jsonld:ORG_JSONLD,
  body: `<section class="page-hero"><div class="wrap">
    ${phCrumbs(['About'])}
    <span class="badge">One team · Every discipline</span>
    <h1 style="margin-top:18px">The agency where every service talks to the next<span class="o">.</span></h1>
    <p class="lead">All In One Digital Agency was built on a simple observation: businesses were hiring five freelancers for five tasks — and getting five disconnected results. We put SEO, web, ads, brand and analytics under one roof, with one plan and one report.</p>
  </div></section>
  <div class="wrap"><div class="stat-band">
    <div class="stat-box"><b>5 / 5</b><span>Average client rating across every engagement</span></div>
    <div class="stat-box"><b>US &amp; Global</b><span>Clients across technology, healthcare, education, logistics, retail and professional services</span></div>
    <div class="stat-box"><b>10 Services</b><span>One team covering the full growth stack — strategy through reporting</span></div>
  </div></div>

  <section class="sec"><div class="wrap">
    <div class="about-grid">
      <div>
        <p class="kicker">Our story</p>
        <h2 style="font-size:clamp(28px,4vw,44px);margin-bottom:20px">From Rator, Thakurgaon — to the world</h2>
        <p style="color:var(--ink2)">We started with a conviction: great digital work does not need a big-city office — it needs honesty, measurement and craft. From our base in Ranisankail, Thakurgaon, we now serve clients across the United States and international markets, fully remote and timezone-friendly.</p>
        <p style="color:var(--ink2);margin-top:16px">Every engagement starts with a <b>free audit</b> — because if we cannot find real opportunity in your data, we will tell you before you spend a dollar. When we do work together, you get weekly reports in plain language and a team that answers within one business day.</p>
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:26px">
          <a class="btn btn-fire" href="contact.html">Work With Us <span class="arr">→</span></a>
          <a class="btn btn-ghost" href="reviews.html">Read Client Reviews →</a>
        </div>
      </div>
      <div class="panel">
        <p class="quote">"The SEO specialist talks to the developer, the designer talks to the ad manager, and every taka and dollar is tracked to a result."</p>
        <span class="quote-by">— Md Sabuz Ali &amp; team, All In One Digital Agency</span>
        <hr style="border:0;border-top:1px solid rgba(255,255,255,.15);margin:24px 0">
        <p style="color:var(--dark-muted);font-size:14.5px">Communication, reporting and delivery are fully remote — structured weekly updates, shared dashboards and clear next steps, whatever your timezone.</p>
      </div>
    </div>
  </div></section>

  <section class="sec sec-tint"><div class="wrap">
    <div class="sec-head"><div><p class="kicker">What we stand for</p><h2>Four values, zero fine print</h2></div></div>
    <div class="values-grid">
      <div class="value-card reveal"><span class="v-num">VALUE / 01</span><h3>We listen first</h3><p>Strategy starts from your goals and your data — not from a package we want to sell. The free audit exists so we both see the truth first.</p></div>
      <div class="value-card reveal"><span class="v-num">VALUE / 02</span><h3>Measure everything</h3><p>GA4 tracking comes before campaigns. If a channel cannot be measured, we fix the measurement before we scale the spend.</p></div>
      <div class="value-card reveal"><span class="v-num">VALUE / 03</span><h3>Ship weekly</h3><p>Weekly sprints with reviews keep momentum visible. Nothing goes live unapproved; nothing sits in a queue for weeks.</p></div>
      <div class="value-card reveal"><span class="v-num">VALUE / 04</span><h3>No lock-in</h3><p>Your accounts, your data, your assets — always yours. Clients stay because results compound, not because contracts trap them.</p></div>
    </div>
  </div></section>

  ${ctaBand('Ready to meet your growth team?','Tell us your 90-day goal. The first audit is free — and honest either way.')}
`,
};

/* ---------- SERVICES OVERVIEW ---------- */
pages['services.html'] = {
  path:'services.html', active:'services.html',
  title:'All Services — SEO, Web Development, Google Ads, Branding & More | All In One Digital Agency',
  desc:'Explore all 10 services with dedicated pages: Website Development, Google Ads, SEO, Technical SEO, Local & E-commerce SEO, GA4 Tracking, UI/UX, Branding, Social Media & Content and PPC.',
  jsonld:ORG_JSONLD,
  body: `<section class="page-hero"><div class="wrap">
    ${phCrumbs(['Services'])}
    <span class="badge">10 services · 1 accountable team</span>
    <h1 style="margin-top:18px">Every service your growth needs — with a dedicated page for each<span class="o">.</span></h1>
    <p class="lead">Click any service to open its page: full details, exactly what is included, who it is for, timelines and a direct WhatsApp start.</p>
  </div></section>
  <div class="wrap"><div class="stat-band">
    <div class="stat-box"><b>2 Flagships</b><span>Website Development &amp; Google Ads — fastest measurable impact</span></div>
    <div class="stat-box"><b>80+ Deliverables</b><span>Individual services itemised across the dedicated pages</span></div>
    <div class="stat-box"><b>1 System</b><span>Every service connects to the same GA4 measurement layer</span></div>
  </div></div>

  <section class="sec"><div class="wrap">
    <div class="sec-head"><div><p class="kicker">The catalogue</p><h2>Pick your starting point</h2></div>
    <p class="sec-sub">Not sure which you need? The free growth check or a quick WhatsApp chat will point you to the right one.</p></div>
    <div class="svc-cards">
      ${SVC_DROP.map(([href,label,tag]) => {
        const key = href.replace('.html','');
        const s = SERVICES[key];
        return `<a class="svc-card reveal" href="${href}">${tag ? '<span class="hl-tag">★ Flagship</span>' : ''}<h3>${s.name}</h3><p>${s.lead.split('.')[0]}.</p><span class="go">Open dedicated page →</span></a>`;
      }).join('\n      ')}
      <a class="svc-card reveal" href="contact.html"><h3>Not sure what you need?</h3><p>Tell us your goal and budget — we will recommend the right service, even if it is not us.</p><span class="go">Go to Contact Page →</span></a>
    </div>
  </div></section>

  ${ctaBand('One team. Every service. Zero juggling.','Get a free audit and a prioritised 90-day plan across the services that matter most.')}
`,
};

/* ---------- SERVICE PAGES ---------- */
ROUTE_ORDER.forEach((key, i) => {
  const s = SERVICES[key];
  const relatedCards = s.related.map(rk => {
    const r = SERVICES[rk];
    return `<a class="svc-card reveal" href="${rk}.html"><h3>${r.name}</h3><p>${r.lead.split('.')[0]}.</p><span class="go">Open page →</span></a>`;
  }).join('\n      ');

  pages[key + '.html'] = {
    path: key + '.html', active:'services.html',
    title: s.name + ' — All In One Digital Agency',
    desc: s.lead.replace(/"/g,''),
    jsonld: JSON.stringify({'@context':'https://schema.org','@type':'Service','name':s.name,'provider':{'@type':'ProfessionalService','name':'All In One Digital Agency','url':DOMAIN+'/','telephone':PHONE_RAW},'description':s.lead,'areaServed':'Worldwide','url':DOMAIN+'/'+key+'.html'}),
    body: `<section class="page-hero"><div class="wrap">
    ${phCrumbs([`<a href="services.html">Services</a>`, s.nav])}
    <span class="badge${s.deep ? ' deep' : ''}">${s.badge}</span>
    <h1 style="margin-top:18px">${s.h1.replace(/\.$/,'')}<span class="o">.</span></h1>
    <p class="lead">${s.lead}</p>
    <div class="ph-btns"><a class="btn btn-fire" href="contact.html">Get a Free Quote <span class="arr">→</span></a>${waBtn('Start on WhatsApp')}</div>
    <div class="ph-chips">${s.chips.map(c => `<span>${c}</span>`).join('')}</div>
  </div></section>

  <div class="wrap"><div class="stat-band">
    ${s.stats.map(([b,t]) => `<div class="stat-box"><b>${b}</b><span>${t}</span></div>`).join('\n    ')}
  </div></div>

  <section class="sec" style="padding-top:56px"><div class="wrap">
    <div class="sec-head"><div><p class="kicker">Overview — // 0${i+1}</p><h2>Why this service works</h2></div></div>
    <p class="sec-sub" style="max-width:820px;font-size:18px">${s.intro}</p>
  </div></section>

  <section class="sec sec-tint" style="padding-top:64px"><div class="wrap">
    <div class="sec-head"><div><p class="kicker">What is included</p><h2>Everything under ${s.name}</h2></div>
    <p class="sec-sub">Every item below is a real service we deliver — tell us what you need and we will quote it directly.</p></div>
    <div class="detail-grid">
      ${s.includes.map(inc => `<article class="detail-card reveal"><h3><span class="no">${inc.no}</span>${inc.t}</h3><ol>${inc.items.map(it => `<li>${it}</li>`).join('')}</ol></article>`).join('\n      ')}
    </div>
    <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:34px">
      <a class="btn btn-fire" href="contact.html">Request This Service <span class="arr">→</span></a>
      ${waBtn('Quote on WhatsApp')}
    </div>
  </div></section>

  <section class="sec"><div class="wrap">
    <div class="sec-head"><div><p class="kicker">Who it is for</p><h2>Built for businesses like yours</h2></div></div>
    <div class="who-grid">
      ${s.who.map(([ic,t,d]) => `<div class="who-card reveal"><div class="ic">${ic}</div><h3>${t}</h3><p>${d}</p></div>`).join('\n      ')}
    </div>
  </div></section>

  <section class="sec sec-tint"><div class="wrap">
    <div class="sec-head"><div><p class="kicker">How it runs</p><h2>The process, step by step</h2></div>
    <p class="sec-sub">Same disciplined delivery across every service: audit, build, launch, measure.</p></div>
    <div class="steps" style="grid-template-columns:repeat(${s.steps.length},1fr)">
      ${s.steps.map(([t,d,when],n) => `<article class="step reveal"><span class="s-num">0${n+1}</span><h3>${t}</h3><p>${d}</p><span class="when">${when}</span></article>`).join('\n      ')}
    </div>
  </div></section>

  <section class="sec"><div class="wrap">
    <div class="sec-head"><div><p class="kicker">Common questions</p><h2>${s.name} — FAQ</h2></div></div>
    <div class="faq-list">
      ${s.faqs.map(([q,a]) => `<details class="faq"><summary>${q}</summary><p>${a}</p></details>`).join('\n      ')}
    </div>
    <p style="margin-top:26px"><a href="faq.html" style="font-weight:800;color:var(--orange-d)">See all frequently asked questions →</a></p>
  </div></section>

  <section class="sec sec-tint" style="padding-top:64px"><div class="wrap">
    <div class="sec-head"><div><p class="kicker">Keep exploring</p><h2>Related services</h2></div></div>
    <div class="svc-cards">
      ${relatedCards}
    </div>
  </div></section>

  ${ctaBand('Start with ' + s.name + ' today.','Free audit first. Clear quote. Weekly reporting from week one.')}
`,
  };
});

/* ---------- PRICING ---------- */
pages['pricing.html'] = {
  path:'pricing.html', active:'pricing.html',
  title:'Pricing — Growth Plans from $490/mo | All In One Digital Agency',
  desc:'Transparent monthly growth plans: Launch $490, Growth $990 and Scale $1,990 — quarterly billing saves 10%. Every engagement starts with a free audit and a custom quote.',
  body: `<section class="page-hero"><div class="wrap">
    ${phCrumbs(['Pricing'])}
    <span class="badge">Transparent starting points</span>
    <h1 style="margin-top:18px">Growth plans that fit your stage<span class="o">.</span></h1>
    <p class="lead">Your exact quote comes after a free audit — based on your market and goals, never a copy-paste template. Quarterly billing saves 10% on every plan.</p>
  </div></section>

  <section class="sec"><div class="wrap">
    <div class="sec-head">
      <div><p class="kicker">Plans — // 006</p><h2>Monthly growth plans</h2></div>
      <div>
        <div class="price-toggle" role="group" aria-label="Billing period">
          <button class="on" id="tgMonthly" type="button">Monthly</button>
          <button id="tgQuarterly" type="button">Quarterly · save 10%</button>
        </div>
      </div>
    </div>
    <div class="plans">
      <article class="plan reveal">
        <span class="p-tag">For new businesses</span><h3>Launch</h3><p class="fit">Get found, look credible, start generating enquiries.</p>
        <div class="amount">$<span data-m="490" data-q="441">490</span><small> /mo</small></div>
        <ul><li>Business website (up to 8 pages)</li><li>Foundational SEO + Google Business Profile</li><li>Local SEO setup</li><li>GA4 &amp; Search Console tracking</li><li>Monthly performance report</li><li>Email support</li></ul>
        <a class="btn btn-dark" href="contact.html" style="justify-content:center">Start with Launch</a>
      </article>
      <article class="plan hot reveal">
        <span class="p-tag">★ Most popular</span><h3>Growth</h3><p class="fit">For businesses ready to turn search and ads into a pipeline.</p>
        <div class="amount">$<span data-m="990" data-q="891">990</span><small> /mo</small></div>
        <ul><li>Everything in Launch</li><li>Advanced SEO: technical, content &amp; links</li><li>PPC management (Google / Meta Ads)</li><li>4 content pieces / month</li><li>Social media management</li><li>Weekly reports + strategy call</li></ul>
        <a class="btn btn-fire" href="contact.html" style="justify-content:center">Start with Growth</a>
      </article>
      <article class="plan reveal">
        <span class="p-tag">For market leaders</span><h3>Scale</h3><p class="fit">A full growth department — design, dev, media and data.</p>
        <div class="amount">$<span data-m="1990" data-q="1791">1,990</span><small> /mo</small></div>
        <ul><li>Everything in Growth</li><li>Dedicated strategist &amp; priority support</li><li>E-commerce / Shopify SEO</li><li>UI/UX &amp; conversion rate optimisation</li><li>Full branding &amp; design support</li><li>Live dashboard + bi-weekly calls</li></ul>
        <a class="btn btn-dark" href="contact.html" style="justify-content:center">Start with Scale</a>
      </article>
    </div>
    <p style="text-align:center;color:var(--muted);font-size:14.5px;margin-top:24px">Need only one service — a website, an audit, a campaign? <a href="contact.html" style="font-weight:800;color:var(--ink)">Ask for a one-off project quote →</a></p>
  </div></section>

  <section class="sec sec-tint"><div class="wrap">
    <div class="sec-head"><div><p class="kicker">One-off projects</p><h2>Popular project add-ons</h2></div>
    <p class="sec-sub">Fixed-scope projects with clear deliverables — quoted after the free audit.</p></div>
    <div class="addons">
      <div class="addon reveal"><div><b>Custom Website Build</b><span>Design, development, SEO setup and GA4 — from 5-page sites to full stores.</span></div><span class="price">from $1,200</span></div>
      <div class="addon reveal"><div><b>Technical SEO Audit</b><span>Full crawl, prioritised fixes and implementation — not just a PDF.</span></div><span class="price">from $350</span></div>
      <div class="addon reveal"><div><b>GA4 + GTM Setup</b><span>Clean tracking, conversions, e-commerce events and dashboard.</span></div><span class="price">from $250</span></div>
      <div class="addon reveal"><div><b>Google Ads Account Rebuild</b><span>Wasted-spend audit, restructure and landing page included.</span></div><span class="price">from $450</span></div>
      <div class="addon reveal"><div><b>Brand Identity Kit</b><span>Logo, guidelines, colour &amp; type system and social templates.</span></div><span class="price">from $600</span></div>
      <div class="addon reveal"><div><b>Website Speed Rescue</b><span>Core Web Vitals in the green or your report explains why not.</span></div><span class="price">from $300</span></div>
    </div>
  </div></section>

  ${ctaBand('Not sure which plan fits?','Run the free growth check or book the free audit — we will recommend the smallest plan that hits your goal.')}
`,
};

/* ---------- REVIEWS ---------- */
pages['reviews.html'] = {
  path:'reviews.html', active:'reviews.html',
  title:'Client Reviews — Rated 5/5 | All In One Digital Agency',
  desc:'Read all eight client reviews: SEO transformations, 150% traffic growth, 70% faster websites, doubled store visits and full-funnel PPC results — rated 5/5.',
  jsonld: JSON.stringify({'@context':'https://schema.org','@type':'Product','name':'All In One Digital Agency — Digital Marketing Services','aggregateRating':{'@type':'AggregateRating','ratingValue':'5','bestRating':'5','reviewCount':'8'},'review':REVIEWS.map(r => ({'@type':'Review','author':{'@type':'Person','name':r.n},'reviewRating':{'@type':'Rating','ratingValue':'5','bestRating':'5'},'reviewBody':r.q}))}),
  body: `<section class="page-hero"><div class="wrap">
    ${phCrumbs(['Client Reviews'])}
    <span class="badge">Rated 5 / 5</span>
    <h1 style="margin-top:18px">The businesses we grew, in their own words<span class="o">.</span></h1>
    <p class="lead">Eight featured reviews from clients across e-commerce, logistics, technology and professional services — every one a real outcome: traffic, rankings, speed and footfall.</p>
  </div></section>

  <section class="sec sec-dark on-dark"><div class="wrap">
    <div class="rev-summary" style="margin-bottom:36px">
      <span class="big">5.0</span>
      <div>
        <div style="color:var(--orange);letter-spacing:3px;font-size:18px">★★★★★</div>
        <p style="color:var(--dark-muted);margin-top:6px">Average rating from businesses empowered with precision-driven digital solutions.</p>
      </div>
    </div>
    <div class="rev-viewport"><div class="rev-track" id="revTrack">
      ${REVIEWS.map(rev).join('\n      ')}
    </div></div>
    <div class="rev-nav">
      <button id="revPrev" aria-label="Previous reviews">←</button>
      <button id="revNext" aria-label="Next reviews">→</button>
      <span class="rev-count" id="revCount"></span>
    </div>
  </div></section>

  ${ctaBand('Become our next 5-star story.','Tell us your 90-day goal. The audit is free — the results speak for themselves.')}
`,
};

/* ---------- INSIGHTS ---------- */
pages['insights.html'] = {
  path:'insights.html', active:'insights.html',
  title:'Insights — SEO, Web Performance & Analytics Notes | All In One Digital Agency',
  desc:'Field notes on search, design and growth: AI answer engines, Core Web Vitals, GA4 measurement, local SEO, Google Ads structure and redesign ROI.',
  body: `<section class="page-hero"><div class="wrap">
    ${phCrumbs(['Insights'])}
    <span class="badge">Field notes</span>
    <h1 style="margin-top:18px">Thinking that keeps you ahead<span class="o">.</span></h1>
    <p class="lead">The same thinking we apply to client work every week — expand any note to read the full idea.</p>
  </div></section>

  <section class="sec"><div class="wrap">
    <div class="insights">
      <article class="insight reveal">
        <div class="i-body"><span class="i-tag">AI Search · GEO</span><h3>SEO in the AI answer era: how to get cited, not just ranked</h3><p>Buyers now ask ChatGPT and Google AI before they click. The new game is being the source the machine quotes.</p></div>
        <details><summary>Read the full note →</summary><div class="i-article">
          <p>Answer engines do not rank ten blue links — they compose one answer and cite a handful of sources. To be cited, your content needs three properties: clear facts (numbers, dates, definitions), strong entities (your brand, product and location named unambiguously, reinforced with schema), and quotable structure (short, self-contained passages that answer a question completely).</p>
          <p>Practically: build definition blocks, FAQ sections and comparison tables on your money pages; keep your Google Business Profile and About pages factually dense; and earn mentions on sites that answer engines already trust. Ranking on Google and being cited by AI now reinforce each other — invest in both and the compounding starts.</p>
        </div></details>
      </article>
      <article class="insight reveal">
        <div class="i-body"><span class="i-tag">Web Performance</span><h3>Core Web Vitals are a revenue feature, not a tech chore</h3><p>Every extra second of load time bleeds conversions. The ranking and sales lift follows the speed.</p></div>
        <details><summary>Read the full note →</summary><div class="i-article">
          <p>We routinely watch a 70% load-time reduction translate directly into lower bounce, higher add-to-cart and better crawl coverage. The mechanism is simple: slow pages lose impatient visitors before your offer even renders — and Google measures that impatience.</p>
          <p>The big wins are rarely exotic: right-sized images in modern formats, fewer render-blocking scripts, disciplined third-party tags, and caching that actually works. Audit first, fix the top five issues, measure again — most sites reach the green within two sprints. Speed is the cheapest conversion-rate optimisation you will ever buy.</p>
        </div></details>
      </article>
      <article class="insight reveal">
        <div class="i-body"><span class="i-tag">Analytics · GA4</span><h3>If you can't see it in GA4, you can't scale it</h3><p>Clean event tracking turns guesswork into decisions: which channel, which page, which campaign actually produced the sale.</p></div>
        <details><summary>Read the full note →</summary><div class="i-article">
          <p>Most broken marketing budgets share one root cause: nobody can trace a sale back to its source. The fix is a measurement plan written before any campaign — every event named after a business question (lead_submitted, add_to_cart, call_clicked), every conversion imported into the ad platforms that need it.</p>
          <p>Once the layer is clean, weekly reviews become short: what produced revenue, what produced noise, where next week's budget goes. Dashboards stop being wallpaper and start being the steering wheel.</p>
        </div></details>
      </article>
      <article class="insight reveal">
        <div class="i-body"><span class="i-tag">Local SEO</span><h3>"Near me" searches are buying intent — own the map pack</h3><p>Near-me searchers convert better than almost any other traffic. The map pack is your storefront window.</p></div>
        <details><summary>Read the full note →</summary><div class="i-article">
          <p>Three levers move map-pack rankings: profile completeness and activity (categories, photos, posts, Q&amp;A), citation consistency (name, address and phone identical everywhere), and review velocity with responses. Store visits and calls rise together once all three run.</p>
          <p>One client doubled physical store visits in months using exactly this system — no ads, just disciplined local foundations reviewed monthly.</p>
        </div></details>
      </article>
      <article class="insight reveal">
        <div class="i-body"><span class="i-tag">Paid Media</span><h3>Google Ads structure: why account architecture decides your CPC</h3><p>Same budget, same keywords — different structure can halve your cost per lead.</p></div>
        <details><summary>Read the full note →</summary><div class="i-article">
          <p>Google rewards relevance with discount: tightly themed ad groups write sharper ads, sharper ads earn higher expected CTR, higher CTR lowers your actual CPC. One-campaign-fits-all accounts pay a confusion tax every single click.</p>
          <p>The discipline: separate campaigns by intent stage, single-theme ad groups, every ad variant mapped to its keyword, negatives shared centrally, and search-term reviews weekly. Structure is not glamorous — it is just the difference between paying retail and wholesale for the same clicks.</p>
        </div></details>
      </article>
      <article class="insight reveal">
        <div class="i-body"><span class="i-tag">Strategy</span><h3>The redesign ROI rule: rebuild what your data proves, not what you're bored of</h3><p>The highest-ROI redesigns start from GA4 and heatmaps — not from a mood board.</p></div>
        <details><summary>Read the full note →</summary><div class="i-article">
          <p>Before redesigning anything, we ask the data: which pages earn attention, which steps leak visitors, which device converts worse. The answers usually point to two or three flows — homepage proof, service page clarity, checkout friction — worth more than a full visual overhaul.</p>
          <p>Rebuild the proven leaks first, measure the lift, then spend the design budget where it compounds. Boredom is not a KPI.</p>
        </div></details>
      </article>
    </div>
  </div></section>

  ${ctaBand('Want this thinking on your account?','Every weekly report we send applies these ideas to your numbers. Start with the free audit.')}
`,
};

/* ---------- FAQ ---------- */
pages['faq.html'] = {
  path:'faq.html', active:'',
  title:'FAQ — Services, Timelines, Pricing & Process | All In One Digital Agency',
  desc:'Straight answers about our services, timelines, pricing, free audit and how we work — no jargon, no fine print.',
  jsonld: JSON.stringify({'@context':'https://schema.org','@type':'FAQPage','mainEntity':[
    {'@type':'Question','name':'What services does All In One Digital Agency offer?','acceptedAnswer':{'@type':'Answer','text':'We are a full-service agency: SEO (technical, local and e-commerce), web design and development, WordPress speed optimisation, UI/UX design, PPC and paid social advertising, social media and content marketing, branding and graphic design, GA4 analytics setup, and ongoing IT support — all from one team.'}},
    {'@type':'Question','name':'How long does SEO take to show results?','acceptedAnswer':{'@type':'Answer','text':'Technical fixes and speed gains can lift performance within weeks. Meaningful ranking and traffic growth typically builds over 2–3 months — one client saw a 150% increase in organic traffic in three months. We report weekly, so you see progress long before the big numbers land.'}},
    {'@type':'Question','name':'Do you work with businesses outside Bangladesh?','acceptedAnswer':{'@type':'Answer','text':'Yes. Our clients include companies in the US and other international markets across technology, healthcare, education, logistics, retail and professional services. Communication, reporting and delivery are fully remote and timezone-friendly.'}},
    {'@type':'Question','name':'Can you redesign my existing website?','acceptedAnswer':{'@type':'Answer','text':'Absolutely. We start with a detailed audit — design, speed, SEO and content — then rebuild or optimise what you have. Clients regularly see major load-time reductions and better Core Web Vitals after a redesign with our team.'}},
    {'@type':'Question','name':'How does pricing work?','acceptedAnswer':{'@type':'Answer','text':'Choose a monthly growth plan (Launch $490, Growth $990 or Scale $1,990 — quarterly billing saves 10%) or request a one-off project quote. Every engagement starts with a free audit, and your final quote is based on your goals and market — never a copy-paste template.'}},
    {'@type':'Question','name':'What do I get in the free audit?','acceptedAnswer':{'@type':'Answer','text':"A detailed review of your website's SEO health, speed, design and tracking setup, with the exact issues we'd fix first and the growth opportunities we'd prioritise — whether you hire us or not."}},
    {'@type':'Question','name':'How do we start working together?','acceptedAnswer':{'@type':'Answer','text':'Send the project brief from the contact page or message us on WhatsApp. We reply within 1 business day, deliver the free audit, then agree the plan, timeline and quote before any work begins.'}},
    {'@type':'Question','name':'Do you offer one-off projects, or only monthly plans?','acceptedAnswer':{'@type':'Answer','text':'Both. Websites, audits, GA4 setups, ad rebuilds and brand kits work as fixed-scope projects. Ongoing growth works best as a monthly plan. We recommend the smallest option that hits your goal.'}},
  ]}),
  body: `<section class="page-hero"><div class="wrap">
    ${phCrumbs(['FAQ'])}
    <span class="badge">No jargon · No fine print</span>
    <h1 style="margin-top:18px">Questions, answered straight<span class="o">.</span></h1>
    <p class="lead">Everything about our services, timelines, pricing and how we work — before you spend a single dollar.</p>
  </div></section>

  <section class="sec"><div class="wrap">
    <div class="faq-list">
      <details class="faq"><summary>What services does All In One Digital Agency offer?</summary><p>We are a full-service agency: SEO (technical, local and e-commerce), web design and development, WordPress speed optimisation, UI/UX design, PPC and paid social advertising, social media and content marketing, branding and graphic design, GA4 analytics setup, and ongoing IT support — all from one team. Every service has its own <a href="services.html" style="font-weight:800;color:var(--orange-d)">dedicated page</a>.</p></details>
      <details class="faq"><summary>How long does SEO take to show results?</summary><p>Technical fixes and speed gains can lift performance within weeks. Meaningful ranking and traffic growth typically builds over 2–3 months — one client saw a 150% increase in organic traffic in three months. We report weekly, so you see progress long before the big numbers land.</p></details>
      <details class="faq"><summary>Do you work with businesses outside Bangladesh?</summary><p>Yes. Our clients include companies in the US and other international markets across technology, healthcare, education, logistics, retail and professional services. Communication, reporting and delivery are fully remote and timezone-friendly.</p></details>
      <details class="faq"><summary>Can you redesign my existing website?</summary><p>Absolutely. We start with a detailed audit — design, speed, SEO and content — then rebuild or optimise what you have. Clients regularly see major load-time reductions and better Core Web Vitals after a redesign with our team.</p></details>
      <details class="faq"><summary>How does pricing work?</summary><p>Choose a monthly growth plan (<a href="pricing.html" style="font-weight:800;color:var(--orange-d)">Launch, Growth or Scale</a>) or request a one-off project quote for a website, audit or campaign. Every engagement starts with a free audit, and your final quote is based on your goals and market — never a copy-paste template.</p></details>
      <details class="faq"><summary>What do I get in the free audit?</summary><p>A detailed review of your website's SEO health, speed, design and tracking setup, with the exact issues we'd fix first and the growth opportunities we'd prioritise — whether you hire us or not.</p></details>
      <details class="faq"><summary>How do we start working together?</summary><p>Send the project brief from the <a href="contact.html" style="font-weight:800;color:var(--orange-d)">contact page</a> or message us on WhatsApp. We reply within 1 business day, deliver the free audit, then agree the plan, timeline and quote before any work begins.</p></details>
      <details class="faq"><summary>Do you offer one-off projects, or only monthly plans?</summary><p>Both. Websites, audits, GA4 setups, ad rebuilds and brand kits work as fixed-scope projects. Ongoing growth works best as a monthly plan. We will always recommend the smallest option that hits your goal.</p></details>
    </div>
    <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:36px">
      <a class="btn btn-fire" href="growth-check.html">Run the Free Growth Check →</a>
      ${waBtn('Ask on WhatsApp')}
    </div>
  </div></section>

  ${ctaBand('Still have a question?','Message us on WhatsApp or send the brief — a human replies within 1 business day.')}
`,
};

/* ---------- GROWTH CHECK ---------- */
pages['growth-check.html'] = {
  path:'growth-check.html', active:'',
  title:'Free Growth Check — 60-Second Digital Presence Audit | All In One Digital Agency',
  desc:'Tick what your business already has in place and instantly see your growth score and the highest-impact gap to fix first. A free 60-second self-audit.',
  body: `<section class="page-hero"><div class="wrap">
    ${phCrumbs(['Free Growth Check'])}
    <span class="badge">Free tool</span>
    <h1 style="margin-top:18px">The 60-second growth check<span class="o">.</span></h1>
    <p class="lead">A quick self-audit of your digital presence. Tick what you already have in place and instantly see the highest-impact gap to fix first.</p>
  </div></section>

  <section class="sec"><div class="wrap">
    <div class="check-grid">
      <div id="checkList"></div>
      <aside class="score-card" aria-live="polite">
        <div class="mono" style="font-size:11px;letter-spacing:.18em;color:var(--dark-muted)">YOUR GROWTH SCORE</div>
        <div class="score-num"><span id="scoreNum">0</span><span style="font-size:30px;color:var(--dark-muted)">/100</span></div>
        <div class="score-bar"><i id="scoreBar"></i></div>
        <p id="scoreMsg">Tick the items on the left to see where your digital presence stands today.</p>
        <p class="rec" id="scoreRec"></p>
        <a class="btn btn-fire" href="contact.html" style="margin-top:10px;width:100%;justify-content:center">Fix My Gaps — Free Audit <span class="arr">→</span></a>
      </aside>
    </div>
  </div></section>

  <section class="sec sec-tint"><div class="wrap">
    <div class="sec-head"><div><p class="kicker">After the score</p><h2>What to do with your result</h2></div></div>
    <div class="who-grid" style="grid-template-columns:repeat(3,1fr)">
      <div class="who-card reveal"><div class="ic">📋</div><h3>Bring it to the free audit</h3><p>Send the brief with your score and goal — we verify the gaps with real data and give you a prioritised fix list.</p></div>
      <div class="who-card reveal"><div class="ic">🛠</div><h3>Fix the highest-impact gap first</h3><p>Speed, tracking and local presence usually move revenue fastest. One fix at a time, measured in GA4.</p></div>
      <div class="who-card reveal"><div class="ic">📈</div><h3>Systematise the rest</h3><p>A growth plan turns one-off fixes into a compounding system — weekly sprints, weekly reports.</p></div>
    </div>
  </div></section>

  ${ctaBand('Your score is step one. The audit is step two.','Free, honest and yours to keep — whether we work together or not.')}
`,
};

/* ---------- CONTACT ---------- */
pages['contact.html'] = {
  path:'contact.html', active:'contact.html',
  title:'Contact — Request a Free Audit | All In One Digital Agency',
  desc:'Talk to All In One Digital Agency: WhatsApp for the fastest reply, call, email, or send the project brief form — we reply within 1 business day.',
  jsonld:ORG_JSONLD,
  body: `<section class="page-hero"><div class="wrap">
    ${phCrumbs(['Contact'])}
    <span class="badge">Replies within 1 business day</span>
    <h1 style="margin-top:18px">Let's talk about your growth<span class="o">.</span></h1>
    <p class="lead">WhatsApp for the fastest reply, call us directly, send an email — or fill the brief below and your email app will do the work.</p>
    <div class="ph-btns">${waBtn('Chat on WhatsApp')}<a class="btn btn-light" href="tel:${PHONE_RAW}">Call ${PHONE}</a></div>
  </div></section>

  <section class="sec"><div class="wrap">
    <div class="contact-cards">
      <div class="contact-card reveal"><span>Office Address</span><b>${ADDRESS}</b><p>Serving clients worldwide, remotely and timezone-friendly.</p></div>
      <div class="contact-card reveal"><span>Phone / WhatsApp</span><a href="tel:${PHONE_RAW}">${PHONE}</a><p>Tap to call, or use the green WhatsApp button for instant chat.</p></div>
      <div class="contact-card reveal"><span>Email</span><a href="mailto:${EMAIL}">${EMAIL}</a><p>Send your project details — we reply within 1 business day.</p></div>
      <div class="contact-card reveal"><span>Free Audit Form</span><b>Request a Free Audit ↓</b><p>Use the brief form below and tell us your 90-day goal.</p></div>
    </div>

    <div style="margin-top:56px">
      <h2 style="font-size:clamp(26px,3.6vw,38px)">Request your free audit</h2>
      <p style="color:var(--ink2);margin:10px 0 22px;max-width:640px">Fill in the brief — submitting opens your email app with everything pre-filled. Nothing is sent until you press send there.</p>
      <form class="c-form" id="cForm" action="mailto:${EMAIL}" method="post" enctype="text/plain">
        <label for="fName">Your name</label>
        <input id="fName" name="Name" type="text" placeholder="e.g. Sarah Rahman" autocomplete="name" required />
        <label for="fBiz">Business / Website</label>
        <input id="fBiz" name="Business" type="text" placeholder="e.g. yourstore.com" />
        <label for="fEmail">Email</label>
        <input id="fEmail" name="Email" type="email" placeholder="you@company.com" autocomplete="email" required />
        <label>What do you need?</label>
        <div class="chips" id="svcChips">
          <button type="button" class="chip on">SEO</button><button type="button" class="chip">Website</button><button type="button" class="chip">Google Ads</button><button type="button" class="chip">Branding</button><button type="button" class="chip">Social Media</button><button type="button" class="chip">GA4 / Analytics</button><button type="button" class="chip">Full Growth Plan</button>
        </div>
        <label for="fGoal">Your 90-day goal</label>
        <textarea id="fGoal" name="Goal" placeholder="e.g. Double our organic leads and rebuild the website before our launch…"></textarea>
        <input type="text" name="company" id="fCompany" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;height:0;width:0;opacity:0" />
        <button class="btn btn-fire" type="submit" style="width:100%;justify-content:center">Send My Project Brief <span class="arr">→</span></button>
        <button class="btn" type="button" id="copyBrief" style="width:100%;justify-content:center;margin-top:10px;background:transparent;border:1px solid rgba(255,255,255,.3);color:#fff">Copy My Brief Instead</button>
        <p class="form-note" id="formNote">Submitting opens your email app with the brief pre-filled to ${EMAIL} — nothing is sent until you press send there.</p>
        <p class="form-note" id="mailFallback" hidden style="margin-top:10px">Email app didn't open? <a id="mailFallbackLink" href="mailto:${EMAIL}" style="color:var(--orange);font-weight:800">Tap here to open it with your brief →</a> or email us directly at ${EMAIL}.</p>
      </form>
    </div>
  </div></section>

  <section class="sec sec-tint"><div class="wrap">
    <div class="sec-head"><div><p class="kicker">Before you write</p><h2>What happens after you hit send</h2></div></div>
    <div class="steps" style="grid-template-columns:repeat(3,1fr)">
      <article class="step reveal"><span class="s-num">01</span><h3>We reply within 1 business day</h3><p>Usually much faster on WhatsApp. A real human reads your brief — no auto-responders.</p><span class="when">Step 01</span></article>
      <article class="step reveal"><span class="s-num">02</span><h3>Free audit within days</h3><p>Your site, SEO, ads and tracking reviewed. You get the gaps and opportunities — yours to keep.</p><span class="when">Step 02</span></article>
      <article class="step reveal"><span class="s-num">03</span><h3>Plan, quote, launch</h3><p>A prioritised 90-day roadmap with clear pricing. You decide — zero pressure, zero lock-in.</p><span class="when">Step 03</span></article>
    </div>
  </div></section>
`,
};

/* ---------- 404 ---------- */
pages['404.html'] = {
  path:'404.html', active:'',
  title:'Page Not Found — All In One Digital Agency',
  desc:'The page you are looking for has moved or never existed. Head back home or explore our services.',
  norobots:true,
  body: `<div class="nf">
    <b>404</b>
    <h1 style="font-size:clamp(24px,4vw,40px);margin-top:12px">This page didn't rank — or never existed<span style="color:var(--orange)">.</span></h1>
    <p style="color:var(--ink2);margin-top:14px;max-width:440px">The link is broken or the page moved. Everything important lives one click away:</p>
    <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-top:26px">
      <a class="btn btn-fire" href="index.html">Back to Home <span class="arr">→</span></a>
      <a class="btn btn-ghost" href="services.html">Browse Services →</a>
      ${waBtn('WhatsApp Us')}
    </div>
  </div>`,
};

/* ============================ WRITE ============================ */
mkdirSync('assets/css', {recursive:true});
mkdirSync('assets/js', {recursive:true});
mkdirSync('assets/img', {recursive:true});

writeFileSync('assets/css/style.css', CSS.trim() + '\n');
writeFileSync('assets/js/main.js', JS.trim() + '\n');
writeFileSync('assets/favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#ff5a36"/><text x="32" y="45" font-family="Arial, sans-serif" font-size="38" font-weight="900" fill="#fff" text-anchor="middle">a</text></svg>
`);

for (const [file, o] of Object.entries(pages)) {
  writeFileSync(file, page(o));
  console.log('✓', file);
}

/* sitemap */
const routePages = Object.entries(pages).filter(([f,o]) => !o.norobots && f !== '404.html');
const today = new Date().toISOString().slice(0,10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routePages.map(([f,o]) => `  <url><loc>${DOMAIN}/${o.path}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>${o.path === '' ? '1.0' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`;
writeFileSync('sitemap.xml', sitemap);

/* robots */
writeFileSync('robots.txt', `User-agent: *
Allow: /

Sitemap: ${DOMAIN}/sitemap.xml
`);

console.log('\nDone. Pages:', Object.keys(pages).length);
