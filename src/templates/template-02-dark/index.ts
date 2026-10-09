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
body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:#0a0a0f;color:#fff;line-height:1.6}
img{max-width:100%;display:block}
a{text-decoration:none;color:inherit}
.wrap{max-width:1200px;margin:0 auto;padding:0 24px}
.nav{display:flex;align-items:center;justify-content:space-between;padding:20px 0}
.logo{display:flex;align-items:center;gap:12px;font-weight:700;font-size:20px}
.logo img{width:40px;height:40px;border-radius:10px;object-fit:cover}
.btn{display:inline-flex;align-items:center;gap:8px;padding:13px 30px;border-radius:12px;font-weight:600;transition:.2s;cursor:pointer;border:none;font-size:15px}
.btn-primary{background:linear-gradient(135deg,#667eea 0%,#764ba2 100%);color:#fff;box-shadow:0 10px 30px rgba(102,126,234,.4)}
.btn:hover{transform:translateY(-2px)}
.hero{padding:100px 0 80px;text-align:center;position:relative}
.hero::before{content:'';position:absolute;top:-200px;left:50%;transform:translateX(-50%);width:800px;height:600px;background:radial-gradient(ellipse,rgba(102,126,234,.25) 0%,transparent 60%);pointer-events:none}
.hero h1{font-size:60px;font-weight:800;margin-bottom:20px;background:linear-gradient(135deg,#fff 0%,#a78bfa 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.hero p{font-size:19px;color:#9ca3af;margin-bottom:40px}
.section{padding:80px 0}
.section h2{font-size:38px;font-weight:700;text-align:center;margin-bottom:16px}
.section .sub{text-align:center;color:#888;font-size:17px;margin-bottom:48px;max-width:600px;margin:0 auto 48px}
.features{display:grid;grid-template-columns:repeat(2,1fr);gap:20px}
.feature{padding:28px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:16px;backdrop-filter:blur(10px)}
.feature h3{font-size:17px;margin-bottom:8px;color:#ffffff}
.feature p{color:#c4c4c4;font-size:14px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
@media(max-width:768px){.grid{grid-template-columns:repeat(2,1fr)}.features{grid-template-columns:1fr}.hero h1{font-size:36px}}
.poster{border-radius:14px;overflow:hidden;aspect-ratio:3/4;position:relative;transition:.3s}
.poster:hover{transform:scale(1.04)}
.poster img{width:100%;height:100%;object-fit:cover}
.testimonials{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
@media(max-width:768px){.testimonials{grid-template-columns:1fr}}
.t-card{padding:28px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:16px}
.t-card p{color:#ccc;margin-bottom:16px;font-size:14px}
.t-card .who{font-weight:600;font-size:13px;color:#a78bfa}
.cta-wrap{background:linear-gradient(135deg,#1e1b4b 0%,#4c1d95 100%);padding:80px 0;text-align:center;border-radius:24px;margin:40px 0}
.cta-wrap h2{font-size:36px;margin-bottom:16px}
.cta-wrap p{color:#c4b5fd;margin-bottom:32px;font-size:17px}
footer{padding:40px 0;text-align:center;color:#555;font-size:13px;border-top:1px solid #1a1a1a}
</style>
</head>
<body>
<div class="wrap">
  <nav class="nav">
    <div class="logo"><img src="${appIcon}" alt=""><span>${siteName}</span></div>
    ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-primary">Get App</a>` : ''}
  </nav>
  <section class="hero">
    <h1>${siteName}</h1>
    <p>${c.tagline}</p>
    ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-primary">⬇ Download Now</a>` : ''}
  </section>
  <section class="section">
    <h2>Powerful Features</h2>
    <p class="sub">${c.description}</p>
    <div class="features">
      ${c.highlights.map(h => `<div class="feature"><h3>◆ ${h.split('：')[0] || h.split(':')[0] || h}</h3><p>${h}</p></div>`).join('')}
    </div>
  </section>
  <section class="section">
    <h2>Trending Now</h2>
    <p class="sub">Most-watched short dramas this week</p>
    <div class="grid">
      ${posters.map(p => `<div class="poster"><img src="${p}" alt=""></div>`).join('')}
    </div>
  </section>
  <section class="section">
    <h2>User Love</h2>
    <p class="sub">Real feedback from real people</p>
    <div class="testimonials">
      ${c.testimonials.map(t => `<div class="t-card"><p>"${t.text}"</p><div class="who">— ${t.name}</div></div>`).join('')}
    </div>
  </section>
  <section class="cta-wrap">
    <h2>Ready to Binge?</h2>
    <p>Install ${siteName} today and unlock 10,000+ hit dramas</p>
    ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-primary">Download Free</a>` : ''}
  </section>
  <footer>© ${new Date().getFullYear()} ${siteName}. All rights reserved.</footer>
</div>
</body>
</html>`
}

export const tpl02Dark: Template = {
  id: 'tpl-02-dark',
  name: 'Deep Tech',
  description: 'Purple gradient dark tech style with premium feel',
  category: 'Dark',
  thumbnail: '',
  render
}
