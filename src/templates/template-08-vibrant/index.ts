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
body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:linear-gradient(135deg,#fff7ed 0%,#fdf2f8 50%,#eff6ff 100%);color:#1f2937;line-height:1.6;min-height:100vh}
img{max-width:100%;display:block}
a{text-decoration:none;color:inherit}
.wrap{max-width:1180px;margin:0 auto;padding:0 24px}
.nav{padding:18px 0}
.nav-inner{display:flex;align-items:center;justify-content:space-between;background:rgba(255,255,255,.8);backdrop-filter:blur(12px);padding:12px 20px;border-radius:18px;box-shadow:0 4px 20px rgba(0,0,0,.04)}
.logo{display:flex;align-items:center;gap:10px;font-weight:800;font-size:18px}
.logo img{width:34px;height:34px;border-radius:10px;object-fit:cover}
.btn{display:inline-flex;align-items:center;gap:8px;padding:12px 24px;border-radius:14px;font-weight:700;transition:.2s;cursor:pointer;border:none;font-size:14px}
.btn-primary{background:linear-gradient(135deg,#f97316 0%,#ec4899 50%,#8b5cf6 100%);color:#fff;box-shadow:0 8px 22px rgba(236,72,153,.28)}
.btn-primary:hover{transform:translateY(-2px);box-shadow:0 14px 30px rgba(236,72,153,.38)}
.btn-white{background:#fff;color:#1f2937;box-shadow:0 4px 14px rgba(0,0,0,.06);border:1px solid #f3f4f6}
.hero{padding:70px 0 50px;text-align:center}
.chips{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:26px}
.chip{padding:6px 14px;background:#fff;border-radius:999px;font-size:12px;font-weight:600;box-shadow:0 2px 10px rgba(0,0,0,.04);color:#f97316}
.chip.purple{color:#8b5cf6}
.chip.pink{color:#ec4899}
.hero h1{font-size:58px;font-weight:900;letter-spacing:-.02em;margin-bottom:18px}
.hero h1 .grad{background:linear-gradient(135deg,#f97316,#ec4899,#8b5cf6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.hero p{font-size:19px;color:#6b7280;margin-bottom:32px;max-width:620px;margin-left:auto;margin-right:auto}
.hero-btns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-bottom:48px}
.stats{display:inline-flex;gap:32px;background:rgba(255,255,255,.7);padding:18px 32px;border-radius:18px;box-shadow:0 6px 20px rgba(0,0,0,.04);backdrop-filter:blur(8px)}
.stat{text-align:center}
.stat b{display:block;font-size:24px;font-weight:900;background:linear-gradient(135deg,#f97316,#ec4899);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.stat span{font-size:11px;color:#9ca3af;font-weight:600;letter-spacing:1px;text-transform:uppercase}
.section{padding:70px 0}
.section-head{text-align:center;margin-bottom:42px}
.section-head h2{font-size:38px;font-weight:800;margin-bottom:12px;letter-spacing:-.01em}
.section-head p{color:#6b7280;font-size:17px;max-width:560px;margin:0 auto}
.features{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}
@media(max-width:768px){.features{grid-template-columns:1fr}.hero h1{font-size:34px}.stats{gap:20px;padding:14px 18px}}
.feat{padding:26px;background:#fff;border-radius:18px;box-shadow:0 4px 18px rgba(0,0,0,.04);transition:.2s;border:1px solid #f9fafb}
.feat:hover{transform:translateY(-4px);box-shadow:0 14px 30px rgba(0,0,0,.08)}
.feat .ic{width:46px;height:46px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:22px;margin-bottom:14px;font-weight:700}
.feat:nth-child(4n+1) .ic{background:linear-gradient(135deg,#fed7aa,#fdba74);color:#c2410c}
.feat:nth-child(4n+2) .ic{background:linear-gradient(135deg,#fbcfe8,#f9a8d4);color:#be185d}
.feat:nth-child(4n+3) .ic{background:linear-gradient(135deg,#ddd6fe,#c4b5fd);color:#6d28d9}
.feat:nth-child(4n+4) .ic{background:linear-gradient(135deg,#bfdbfe,#93c5fd);color:#1d4ed8}
.feat h3{font-size:17px;margin-bottom:6px;font-weight:700}
.feat p{color:#6b7280;font-size:14px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
@media(max-width:768px){.grid{grid-template-columns:repeat(2,1fr)}}
.card{background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 4px 16px rgba(0,0,0,.05);transition:.25s;cursor:pointer}
.card:hover{transform:translateY(-6px);box-shadow:0 18px 40px rgba(0,0,0,.12)}
.card .cv{aspect-ratio:3/4;overflow:hidden;position:relative}
.card .cv img{width:100%;height:100%;object-fit:cover;transition:.4s}
.card:hover .cv img{transform:scale(1.08)}
.card .badge{position:absolute;top:10px;left:10px;padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700;background:linear-gradient(135deg,#f97316,#ec4899);color:#fff}
.card .info{padding:14px}
.card .info h4{font-size:14px;font-weight:700;margin-bottom:4px}
.card .info .m{font-size:12px;color:#9ca3af;display:flex;align-items:center;gap:6px}
.card .info .m .star{color:#f59e0b}
.testis{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
@media(max-width:768px){.testis{grid-template-columns:1fr}}
.t-card{padding:24px;background:#fff;border-radius:18px;box-shadow:0 4px 16px rgba(0,0,0,.04)}
.stars{color:#f59e0b;margin-bottom:10px;font-size:13px;letter-spacing:2px}
.t-card p{font-size:14px;color:#374151;margin-bottom:14px}
.t-card .who{font-size:13px;font-weight:700;color:#6b7280;display:flex;align-items:center;gap:8px}
.t-card .who .av{width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#f97316,#ec4899);display:inline-flex;align-items:center;justify-content:center;color:#fff;font-size:11px;font-weight:800}
.ctabox{padding:72px 40px;text-align:center;border-radius:28px;margin:40px 0;background:
radial-gradient(circle at 20% 20%,rgba(249,115,22,.18),transparent 50%),
radial-gradient(circle at 80% 80%,rgba(139,92,246,.18),transparent 50%),
radial-gradient(circle at 50% 50%,rgba(236,72,153,.12),transparent 55%),
#fff;box-shadow:0 20px 60px rgba(236,72,153,.15);border:1px solid #fdf2f8}
.ctabox h2{font-size:38px;margin-bottom:12px;font-weight:800}
.ctabox p{color:#6b7280;font-size:17px;margin-bottom:28px}
footer{padding:36px 0;text-align:center;color:#9ca3af;font-size:13px}
</style>
</head>
<body>
<div class="wrap">
  <nav class="nav"><div class="nav-inner">
    <div class="logo"><img src="${appIcon}" alt=""><span>${siteName}</span></div>
    ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-primary">⬇ Install</a>` : ''}
  </div></nav>

  <section class="hero">
    <div class="chips">
      <span class="chip">🔥 #1 Trending</span>
      <span class="chip purple">🎬 10,000+ Dramas</span>
      <span class="chip pink">✨ 4.9★ Rated</span>
    </div>
    <h1>Short Dramas,<br/><span class="grad">Big Emotions.</span></h1>
    <p>${c.tagline}. ${c.description}</p>
    <div class="hero-btns">
      ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-primary">🎉 Get it Free</a>` : ''}
      <a href="#trending" class="btn btn-white">Browse Dramas →</a>
    </div>
    <div class="stats">
      <div class="stat"><b>10M+</b><span>Downloads</span></div>
      <div class="stat"><b>500K+</b><span>5★ Reviews</span></div>
      <div class="stat"><b>Daily</b><span>New Episodes</span></div>
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Powerful, Simple, <span style="background:linear-gradient(135deg,#f97316,#ec4899);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">Delightful.</span></h2>
      <p>Everything you need for the perfect drama experience</p>
    </div>
    <div class="features">
      ${c.highlights.map((h,i) => `<div class="feat"><div class="ic">${['🎥','💎','⬇️','🎯','⭐','🔔','📱','💫'][i]||'✓'}</div><h3>${h.split('：')[0] || h.split(':')[0] || h}</h3><p>${h}</p></div>`).join('')}
    </div>
  </section>

  <section id="trending" class="section">
    <div class="section-head">
      <h2>🔥 Trending Dramas</h2>
      <p>The hottest short dramas everyone's obsessing over</p>
    </div>
    <div class="grid">
      ${posters.map(p => `<div class="card"><div class="cv"><span class="badge">HOT</span><img src="${p}" alt=""></div><div class="info"><h4>Must-Watch Series</h4><div class="m"><span class="star">★★★★★</span><span>4.9 (12.8K reviews)</span></div></div></div>`).join('')}
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>💖 Loved by Drama Fans</h2>
      <p>Real stories from our amazing community</p>
    </div>
    <div class="testis">
      ${c.testimonials.map(t => `<div class="t-card"><div class="stars">★★★★★</div><p>${t.text}</p><div class="who"><span class="av">${t.name.charAt(0)}</span>${t.name}</div></div>`).join('')}
    </div>
  </section>

  <section class="ctabox">
    <h2>Ready to Start Binging? 🎉</h2>
    <p>Download ${siteName} now — free forever, drama always.</p>
    ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-primary">⬇ Download ${siteName}</a>` : ''}
  </section>

  <footer>© ${new Date().getFullYear()} ${siteName}. Made with 💖 for drama lovers.</footer>
</div>
</body>
</html>`
}

export const tpl08Vibrant: Template = {
  id: 'tpl-08-vibrant',
  name: 'Vibrant Youth',
  description: 'Bright gradient colorful palette for youth campus/romantic themes',
  category: 'Youth',
  thumbnail: '',
  render
}
