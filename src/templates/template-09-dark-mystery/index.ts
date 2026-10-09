import type { Template, Site } from '@/types'

function render(site: Site): string {
  const { siteName, appDownloadUrl, appIcon, generatedContent: c } = site
  const posters = c.dramaPosters.slice(0, 6)
  const hasDl = !!(appDownloadUrl && String(appDownloadUrl).trim())
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${siteName}</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Georgia','Times New Roman',serif;background:#000;color:#e5e5e5;line-height:1.65;overflow-x:hidden}
img{max-width:100%;display:block}
a{text-decoration:none;color:inherit}
body::before{content:'';position:fixed;inset:0;background:
radial-gradient(circle at 10% 90%,rgba(120,53,15,.2),transparent 55%),
radial-gradient(circle at 90% 10%,rgba(88,28,135,.15),transparent 55%);pointer-events:none;z-index:0}
.wrap{max-width:1180px;margin:0 auto;padding:0 24px;position:relative;z-index:1}
.nav{padding:22px 0;border-bottom:1px solid rgba(255,255,255,.06)}
.nav-inner{display:flex;align-items:center;justify-content:space-between}
.logo{display:flex;align-items:center;gap:12px;font-weight:700;font-size:18px;letter-spacing:2px}
.logo img{width:36px;height:36px;border-radius:4px;object-fit:cover;filter:grayscale(.2)}
.btn{display:inline-flex;align-items:center;gap:8px;padding:12px 26px;border-radius:2px;font-weight:600;transition:.25s;cursor:pointer;font-size:13px;letter-spacing:2px;text-transform:uppercase}
.btn-red{background:#dc2626;color:#fff;border:1px solid #dc2626}
.btn-red:hover{background:#b91c1c;border-color:#b91c1c;box-shadow:0 0 30px rgba(220,38,38,.35)}
.btn-line{background:transparent;color:#e5e5e5;border:1px solid rgba(255,255,255,.2)}
.btn-line:hover{border-color:#dc2626;color:#fff}
.hero{padding:100px 0 80px;text-align:center;position:relative}
.grain{position:absolute;inset:0;opacity:.03;background-image:url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"200\"><filter id=\"n\"><feTurbulence baseFrequency=\"0.9\" numOctaves=\"2\"/></filter><rect width=\"200\" height=\"200\" filter=\"url(%23n)\" opacity=\"0.6\"/></svg>');pointer-events:none}
.hero .warn{display:inline-block;padding:6px 18px;border:1px solid #7f1d1d;color:#fca5a5;border-radius:2px;font-size:11px;letter-spacing:4px;margin-bottom:34px;text-transform:uppercase}
.hero h1{font-size:68px;font-weight:400;letter-spacing:8px;margin-bottom:24px;position:relative;display:inline-block}
.hero h1::before,.hero h1::after{content:'"';position:absolute;font-size:40px;color:#7f1d1d;top:-10px}
.hero h1::before{left:-40px}
.hero h1::after{right:-40px}
.hero h1 em{font-style:normal;color:#dc2626}
.hero .tagline{font-size:15px;color:#737373;letter-spacing:4px;text-transform:uppercase;margin-bottom:28px}
.hero p{font-size:17px;color:#a3a3a3;max-width:580px;margin:0 auto 36px;font-style:italic}
.section{padding:80px 0;position:relative;border-top:1px solid rgba(255,255,255,.04)}
.section-head{text-align:center;margin-bottom:52px}
.section-head .k{font-size:11px;letter-spacing:6px;color:#dc2626;text-transform:uppercase;margin-bottom:14px}
.section-head h2{font-size:38px;font-weight:400;letter-spacing:4px;color:#f5f5f5;margin-bottom:14px}
.section-head p{color:#737373;font-size:16px;max-width:600px;margin:0 auto;font-style:italic}
.features{display:grid;grid-template-columns:repeat(2,1fr);gap:1px;background:rgba(255,255,255,.05)}
.feature{padding:36px 30px;background:#0a0a0a;transition:.25s;position:relative;overflow:hidden}
.feature::after{content:'';position:absolute;top:0;left:0;width:100%;height:2px;background:linear-gradient(90deg,transparent,#dc2626,transparent);transform:translateX(-100%);transition:.5s}
.feature:hover::after{transform:translateX(100%)}
.feature:hover{background:#0f0f0f}
.feature h3{font-size:18px;letter-spacing:2px;margin-bottom:10px;color:#ffffff;font-weight:500}
.feature h3::before{content:'◆ ';color:#fff}
.feature p{color:#bfbfbf;font-size:14px;line-height:1.8}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
@media(max-width:768px){.grid{grid-template-columns:repeat(2,1fr)}.hero h1{font-size:32px;letter-spacing:3px}.features{grid-template-columns:1fr}}
.poster{aspect-ratio:3/4;position:relative;overflow:hidden;border-radius:2px;cursor:pointer}
.poster::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.2) 0%,rgba(0,0,0,.1) 40%,rgba(0,0,0,.95) 100%);z-index:1}
.poster::after{content:'';position:absolute;inset:0;border:1px solid rgba(220,38,38,.3);opacity:0;transition:.3s;z-index:2}
.poster:hover::after{opacity:1;border-color:#dc2626}
.poster img{width:100%;height:100%;object-fit:cover;transition:.5s;filter:contrast(1.05) brightness(.85)}
.poster:hover img{transform:scale(1.06);filter:contrast(1.1) brightness(1)}
.poster .meta{position:absolute;bottom:14px;left:14px;right:14px;z-index:2}
.poster .meta .t{font-size:13px;letter-spacing:2px;color:#fff;margin-bottom:4px;font-weight:500}
.poster .meta .s{font-size:10px;letter-spacing:3px;color:#dc2626;text-transform:uppercase}
.testis{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
@media(max-width:768px){.testis{grid-template-columns:1fr}}
.t-card{padding:30px;background:#0a0a0a;border:1px solid rgba(255,255,255,.05);border-radius:2px;position:relative}
.t-card::before{content:'❝';position:absolute;top:6px;left:12px;font-size:56px;color:#7f1d1d;line-height:1;opacity:.5;font-family:Georgia,serif}
.t-card p{font-size:14px;color:#a3a3a3;margin-bottom:16px;font-style:italic;line-height:1.8;padding-top:16px}
.t-card .who{font-size:12px;color:#737373;letter-spacing:2px;text-align:right;text-transform:uppercase}
.ctabox{padding:90px 40px;text-align:center;margin:40px 0;border:1px solid rgba(220,38,38,.2);position:relative;background:linear-gradient(180deg,rgba(127,29,29,.08),transparent)}
.ctabox::before,.ctabox::after{content:'';position:absolute;width:40px;height:1px;background:#dc2626}
.ctabox::before{top:0;left:0}
.ctabox::after{bottom:0;right:0}
.ctabox h2{font-size:40px;letter-spacing:6px;font-weight:400;margin-bottom:16px;color:#fafafa}
.ctabox p{color:#737373;margin-bottom:32px;font-size:16px;font-style:italic;letter-spacing:1px}
footer{padding:48px 0;text-align:center;color:#525252;font-size:12px;letter-spacing:3px;border-top:1px solid rgba(255,255,255,.04)}
footer .l{width:30px;height:1px;background:#7f1d1d;margin:0 auto 16px}
</style>
</head>
<body>
<div class="wrap">
  <nav class="nav"><div class="nav-inner">
    <div class="logo"><img src="${appIcon}" alt=""><span>${siteName}</span></div>
    ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-red">ENTER</a>` : ''}
  </div></nav>

  <section class="hero">
    <div class="grain"></div>
    <span class="warn">⚠ Viewer Discretion Advised</span>
    <h1><em>${siteName}</em></h1>
    <div class="tagline">${c.tagline}</div>
    <p>Some doors were never meant to be opened. Some stories were never meant to be told. Dare to uncover the truth beneath every whisper.</p>
    ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-red">Unlock the Truth →</a>` : ''}
  </section>

  <section class="section">
    <div class="section-head">
      <div class="k">◆ Revelations ◆</div>
      <h2>FEATURES BELOW THE SURFACE</h2>
      <p>${c.description}</p>
    </div>
    <div class="features">
      ${c.highlights.map(h => `<div class="feature"><h3>${h.split('：')[0] || h.split(':')[0] || h}</h3><p>${h}</p></div>`).join('')}
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <div class="k">◆ Case Files ◆</div>
      <h2>MYSTERIES TO UNRAVEL</h2>
      <p>Each drama is a puzzle. Every episode a clue. Are you ready to discover what's hidden in the shadows?</p>
    </div>
    <div class="grid">
      ${posters.map(p => `<div class="poster"><img src="${p}" alt=""><div class="meta"><div class="t">The Unspoken Truth</div><div class="s">Crime · Thriller · Mini Series</div></div></div>`).join('')}
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <div class="k">◆ Witnesses ◆</div>
      <h2>THEY CAN'T FORGET</h2>
      <p>Testimonials from those who've ventured in and lived to tell the tale</p>
    </div>
    <div class="testis">
      ${c.testimonials.map(t => `<div class="t-card"><p>${t.text}</p><div class="who">— ${t.name}</div></div>`).join('')}
    </div>
  </section>

  <section class="ctabox">
    <h2>ENTER IF YOU DARE.</h2>
    <p>The truth waits for no one. Download ${siteName} tonight.</p>
    ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-red">Begin the Mystery</a>` : ''}
  </section>

  <footer><div class="l"></div>© ${new Date().getFullYear()} ${siteName}. THE TRUTH IS OUT THERE.</footer>
</div>
</body>
</html>`
}

export const tpl09DarkMystery: Template = {
  id: 'tpl-09-dark-mystery',
  name: 'Dark Mystery',
  description: 'Pure black + blood red suspense style for crime/thriller/revenge themes',
  category: 'Mystery',
  thumbnail: '',
  render
}
