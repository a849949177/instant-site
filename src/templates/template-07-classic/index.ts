import type { Template, Site } from '@/types'

function render(site: Site): string {
  const { siteName, appDownloadUrl, appIcon, generatedContent: c } = site
  const posters = c.dramaPosters.slice(0, 4)
  const hasDl = !!(appDownloadUrl && String(appDownloadUrl).trim())
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${siteName}</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
:root{--cream:#faf6ef;--cream2:#f5efe4;--gold:#c9a962;--gold-d:#a8884a;--ink:#2d2a24;--ink-s:#625c52}
body{font-family:'Georgia','Times New Roman','Source Han Serif SC',serif;background:var(--cream);color:var(--ink);line-height:1.7}
img{max-width:100%;display:block}
a{text-decoration:none;color:inherit}
.wrap{max-width:1140px;margin:0 auto;padding:0 24px}
.nav{background:var(--cream);border-bottom:1px solid #e8dfc9;padding:18px 0;position:sticky;top:0;z-index:50;backdrop-filter:blur(8px)}
.nav-inner{display:flex;align-items:center;justify-content:space-between}
.logo{display:flex;align-items:center;gap:12px}
.logo img{width:38px;height:38px;border-radius:6px;object-fit:cover;border:1px solid var(--gold)}
.logo span{font-weight:700;font-size:19px;letter-spacing:2px;color:var(--ink)}
.btn{display:inline-flex;align-items:center;gap:8px;padding:11px 24px;border-radius:2px;font-weight:600;transition:.25s;cursor:pointer;border:1px solid var(--gold);font-size:13px;letter-spacing:2px;text-transform:uppercase}
.btn-primary{background:var(--gold);color:#fff}
.btn-primary:hover{background:var(--gold-d);border-color:var(--gold-d)}
.btn-line{background:transparent;color:var(--ink)}
.btn-line:hover{background:var(--gold);color:#fff}
.hero{padding:90px 0 70px;text-align:center;position:relative}
.hero::before{content:'';position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:640px;height:480px;background:radial-gradient(ellipse,rgba(201,169,98,.12) 0%,transparent 65%);pointer-events:none}
.hero .orn{font-family:Georgia,serif;color:var(--gold);letter-spacing:12px;margin-bottom:22px;font-size:14px}
.hero h1{font-size:64px;font-weight:700;letter-spacing:8px;margin-bottom:20px;color:var(--ink);position:relative;padding-bottom:24px}
.hero h1::after{content:'';position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:80px;height:2px;background:var(--gold)}
.hero .eng{font-size:14px;letter-spacing:6px;color:var(--ink-s);text-transform:uppercase;margin-top:16px;margin-bottom:28px}
.hero p{font-size:18px;color:var(--ink-s);max-width:600px;margin:0 auto 36px;font-style:italic}
.section{padding:80px 0}
.section-head{text-align:center;margin-bottom:52px}
.section-head .kicker{font-size:12px;letter-spacing:6px;color:var(--gold);text-transform:uppercase;margin-bottom:10px}
.section-head h2{font-size:38px;font-weight:700;letter-spacing:4px;color:var(--ink);padding-bottom:16px;position:relative;display:inline-block}
.section-head h2::after{content:'';position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:50px;height:1.5px;background:var(--gold)}
.section-head p{font-size:16px;color:#5c4033;margin-top:18px;font-style:italic;max-width:580px;margin-left:auto;margin-right:auto}
.features{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;text-align:center}
@media(max-width:768px){.features{grid-template-columns:repeat(2,1fr)}.hero h1{font-size:36px;letter-spacing:4px}}
.feat{padding:36px 20px;background:var(--cream2);border:1px solid #eadfc4;border-radius:2px;position:relative}
.feat::before,.feat::after{content:'';position:absolute;width:12px;height:12px;border:1px solid var(--gold)}
.feat::before{top:8px;left:8px;border-right:none;border-bottom:none}
.feat::after{bottom:8px;right:8px;border-left:none;border-top:none}
.feat .n{font-family:Georgia,serif;font-size:30px;color:var(--gold);margin-bottom:14px;display:block;font-style:italic}
.feat h3{font-size:16px;letter-spacing:1px;margin-bottom:8px;color:var(--ink)}
.feat p{font-size:13px;color:#5c4033;line-height:1.7}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
@media(max-width:768px){.grid{grid-template-columns:repeat(2,1fr)}}
.drama-wrap{position:relative;border:1px solid #eadfc4;padding:8px;background:var(--cream2);transition:.3s}
.drama-wrap:hover{transform:translateY(-6px);box-shadow:0 15px 35px rgba(45,42,36,.12)}
.drama-wrap .poster{aspect-ratio:3/4;overflow:hidden}
.drama-wrap .poster img{width:100%;height:100%;object-fit:cover;transition:.5s}
.drama-wrap:hover .poster img{transform:scale(1.06)}
.drama-wrap .caption{padding:14px 8px 8px;text-align:center}
.drama-wrap .caption .t{font-size:14px;font-weight:600;color:var(--ink);margin-bottom:4px;letter-spacing:1px}
.drama-wrap .caption .s{font-size:11px;letter-spacing:2px;color:var(--gold);text-transform:uppercase}
.testis{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
@media(max-width:768px){.testis{grid-template-columns:1fr}}
.t-card{padding:32px;background:#fff;border:1px solid #eadfc4;position:relative}
.t-card::before{content:'❝';position:absolute;top:8px;left:14px;font-size:48px;color:var(--gold);font-family:Georgia,serif;line-height:1;opacity:.4}
.t-card p{font-size:15px;color:var(--ink);margin-bottom:18px;font-style:italic;line-height:1.8;padding-top:14px}
.t-card .by{font-size:13px;color:var(--ink-s);text-align:right;letter-spacing:1px}
.t-card .by::before{content:'— ';color:var(--gold)}
.ctabox{padding:80px;text-align:center;background:var(--cream2);border-top:1px solid #eadfc4;border-bottom:1px solid #eadfc4;margin:40px 0;position:relative}
.ctabox::before,.ctabox::after{content:'✦';position:absolute;color:var(--gold);font-size:16px}
.ctabox::before{top:16px;left:50%;transform:translateX(-50%)}
.ctabox::after{bottom:16px;left:50%;transform:translateX(-50%)}
.ctabox h2{font-size:36px;letter-spacing:6px;margin-bottom:14px;color:var(--ink)}
.ctabox p{font-size:16px;color:var(--ink-s);margin-bottom:32px;font-style:italic}
footer{padding:40px 0;text-align:center;color:var(--ink-s);font-size:12px;letter-spacing:3px;background:var(--cream)}
footer .divider{width:40px;height:1px;background:var(--gold);margin:0 auto 16px}
</style>
</head>
<body>
<nav class="nav"><div class="wrap nav-inner">
  <div class="logo"><img src="${appIcon}" alt=""><span>${siteName}</span></div>
  ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-primary">⬇ Download</a>` : ''}
</div></nav>
<div class="wrap">
  <section class="hero">
    <div class="orn">✦ ✦ ✦</div>
    <h1>${siteName}</h1>
    <div class="eng">An Elegant Collection of Timeless Stories</div>
    <p>${c.tagline}. A refined sanctuary for connoisseurs of classic romance and period dramas.</p>
    <div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap">
      ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-primary">Begin Your Journey</a>` : ''}
      <a href="#features" class="btn btn-line">Discover More</a>
    </div>
  </section>

  <section id="features" class="section">
    <div class="section-head">
      <div class="kicker">Our Philosophy</div>
      <h2>ELEGANT FEATURES</h2>
      <p>${c.description}</p>
    </div>
    <div class="features">
      ${c.highlights.map((h,i) => `<div class="feat"><span class="n">${['I','II','III','IV'][i]}</span><h3>${h.split('：')[0] || h.split(':')[0] || h}</h3><p>${h}</p></div>`).join('')}
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <div class="kicker">Featured Collection</div>
      <h2>TIMLESS DRAMAS</h2>
      <p>Cherished stories that speak to the heart through every era</p>
    </div>
    <div class="grid">
      ${posters.map(p => `<div class="drama-wrap"><div class="poster"><img src="${p}" alt=""></div><div class="caption"><div class="t">A Timeless Tale</div><div class="s">Classic Collection</div></div></div>`).join('')}
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <div class="kicker">Words of Praise</div>
      <h2>READERS' VOICES</h2>
      <p>Kind words from our cherished members</p>
    </div>
    <div class="testis">
      ${c.testimonials.map(t => `<div class="t-card"><p>${t.text}</p><div class="by">${t.name}</div></div>`).join('')}
    </div>
  </section>
</div>
  <section class="ctabox">
    <h2>JOIN OUR WORLD</h2>
    <p>Download ${siteName} and embrace the beauty of timeless storytelling</p>
    ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-primary">Download Now</a>` : ''}
  </section>
<div class="wrap">
  <footer><div class="divider"></div>© ${new Date().getFullYear()} ${siteName}. ALL RIGHTS RESERVED.</footer>
</div>
</body>
</html>`
}

export const tpl07Classic: Template = {
  id: 'tpl-07-classic',
  name: 'Classic Elegance',
  description: 'Beige with gold trim classic style, ideal for costume/period/Republican era themes',
  category: 'Classic',
  thumbnail: '',
  render
}
