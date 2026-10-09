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
body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:#fff;color:#1a1a1a;line-height:1.6}
img{max-width:100%;display:block}
a{text-decoration:none;color:inherit}
.wrap{max-width:1200px;margin:0 auto;padding:0 24px}
.nav{display:flex;align-items:center;justify-content:space-between;padding:20px 0}
.logo{display:flex;align-items:center;gap:12px;font-weight:700;font-size:20px}
.logo img{width:40px;height:40px;border-radius:10px;object-fit:cover;border:1px solid #eee}
.btn{display:inline-flex;align-items:center;gap:8px;padding:12px 28px;border-radius:999px;font-weight:600;transition:transform .2s,box-shadow .2s;cursor:pointer;border:none}
.btn:hover{transform:translateY(-2px)}
.btn-primary{background:#000;color:#fff;box-shadow:0 8px 24px rgba(0,0,0,.15)}
.btn-outline{background:transparent;color:#000;border:1.5px solid #000}
.hero{padding:80px 0 60px;text-align:center}
.hero h1{font-size:56px;font-weight:800;letter-spacing:-1px;margin-bottom:20px}
.hero p{font-size:20px;color:#666;margin-bottom:36px;max-width:640px;margin-left:auto;margin-right:auto}
.hero-btns{display:flex;gap:16px;justify-content:center;flex-wrap:wrap}
.section{padding:80px 0}
.section h2{font-size:36px;font-weight:700;text-align:center;margin-bottom:16px}
.section .sub{text-align:center;color:#666;font-size:18px;margin-bottom:48px;max-width:560px;margin-left:auto;margin-right:auto}
.features{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px}
.feature{padding:32px;background:#f8f9fa;border-radius:20px}
.feature h3{font-size:18px;margin-bottom:8px;font-weight:700}
.feature p{color:#666;font-size:14px}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
@media(max-width:768px){.grid{grid-template-columns:repeat(2,1fr)}.hero h1{font-size:36px}}
.poster{border-radius:16px;overflow:hidden;aspect-ratio:3/4;position:relative}
.poster img{width:100%;height:100%;object-fit:cover}
.testimonials{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px}
.t-card{padding:28px;background:#fff;border:1px solid #eee;border-radius:16px}
.t-card p{color:#333;margin-bottom:16px;font-size:15px}
.t-card .who{font-weight:600;font-size:14px;color:#1a1a1a}
.cta{background:#000;color:#fff;padding:80px 0;text-align:center;border-radius:24px;margin:40px 0}
.cta h2{font-size:36px;margin-bottom:16px}
.cta p{color:#aaa;margin-bottom:28px;font-size:18px}
.cta .btn-primary{background:#fff;color:#000}
footer{padding:40px 0;text-align:center;color:#999;font-size:14px;border-top:1px solid #f0f0f0}
</style>
</head>
<body>
<div class="wrap">
  <nav class="nav">
    <div class="logo"><img src="${appIcon}" alt=""><span>${siteName}</span></div>
    ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-primary">Download</a>` : ''}
  </nav>

  <section class="hero">
    <h1>${siteName}</h1>
    <p>${c.tagline}</p>
    <div class="hero-btns">
      ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-primary">Download App</a>` : ''}
      <a href="#features" class="btn btn-outline">Learn More</a>
    </div>
  </section>

  <section id="features" class="section">
    <h2>Why Choose Us</h2>
    <p class="sub">${c.description}</p>
    <div class="features">
      ${c.highlights.map(h => `<div class="feature"><h3>✦ ${h.split('：')[0] || h.split(':')[0] || h}</h3><p>${h}</p></div>`).join('')}
    </div>
  </section>

  <section class="section">
    <h2>Hot Dramas</h2>
    <p class="sub">Trending short dramas you will love</p>
    <div class="grid">
      ${posters.map(p => `<div class="poster"><img src="${p}" alt=""></div>`).join('')}
    </div>
  </section>

  <section class="section">
    <h2>What Users Say</h2>
    <p class="sub">Real reviews from our users</p>
    <div class="testimonials">
      ${c.testimonials.map(t => `<div class="t-card"><p>"${t.text}"</p><div class="who">— ${t.name}</div></div>`).join('')}
    </div>
  </section>

  <section class="cta">
    <h2>Start Watching Now</h2>
    <p>Download ${siteName} and enjoy unlimited short dramas</p>
    ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-primary">Download Free</a>` : ''}
  </section>

  <footer>© ${new Date().getFullYear()} ${siteName}. All rights reserved.</footer>
</div>
</body>
</html>`
}

export const tpl01Minimal: Template = {
  id: 'tpl-01-minimal',
  name: 'Minimal White',
  description: 'Clean minimal white landing page, elegant and suitable for most scenarios',
  category: 'Minimalist',
  thumbnail: '',
  render
}
