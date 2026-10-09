import type { Template, Site } from '@/types'

function render(site: Site): string {
  const { siteName, appDownloadUrl, appIcon, generatedContent: c } = site
  const posters = c.dramaPosters
  const names = ['The Billionaire CEO', 'Reincarnated Queen', 'Fatal Attraction', 'Lost Identity', 'Phoenix Rising', 'Hidden Truth']
  const hasDl = !!(appDownloadUrl && String(appDownloadUrl).trim())
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${siteName} - Watch Dramas Online</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:#f6f5f2;color:#111;line-height:1.5}
img{max-width:100%;display:block}
a{text-decoration:none;color:inherit}
.wrap{max-width:1280px;margin:0 auto;padding:0 24px}
.topbar{background:#111;color:#fff;padding:12px 0;font-size:13px;text-align:center}
.nav{background:#fff;border-bottom:1px solid #eee;position:sticky;top:0;z-index:50}
.nav-inner{display:flex;align-items:center;justify-content:space-between;height:64px}
.logo{display:flex;align-items:center;gap:10px;font-weight:800;font-size:18px}
.logo img{width:36px;height:36px;border-radius:8px;object-fit:cover}
.btn{display:inline-flex;align-items:center;gap:6px;padding:10px 22px;border-radius:8px;font-weight:600;transition:.15s;cursor:pointer;border:none;font-size:14px}
.btn-primary{background:#e11d48;color:#fff}
.btn-primary:hover{background:#be123c}
.btn-outline{background:transparent;color:#e11d48;border:1.5px solid #e11d48}
.hero{padding:56px 0 32px;background:linear-gradient(180deg,#fff 0%,#f6f5f2 100%)}
.hero h1{font-size:40px;font-weight:800;margin-bottom:10px}
.hero p{color:#666;font-size:17px;margin-bottom:24px}
.badge{display:inline-block;padding:4px 12px;background:#fef3c7;color:#92400e;border-radius:999px;font-size:12px;font-weight:600;margin-bottom:16px}
.section{padding:48px 0}
.section h2{font-size:26px;font-weight:700;margin-bottom:24px;display:flex;align-items:center;gap:10px}
.section h2::before{content:'';display:inline-block;width:4px;height:22px;background:#e11d48;border-radius:2px}
.drama-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:16px}
@media(max-width:1024px){.drama-grid{grid-template-columns:repeat(3,1fr)}}
@media(max-width:640px){.drama-grid{grid-template-columns:repeat(2,1fr)}.hero h1{font-size:28px}}
.drama-card{border-radius:12px;overflow:hidden;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.08);cursor:pointer;transition:.2s}
.drama-card:hover{transform:translateY(-4px);box-shadow:0 12px 24px rgba(0,0,0,.12)}
.drama-cover{aspect-ratio:3/4;overflow:hidden}
.drama-cover img{width:100%;height:100%;object-fit:cover;transition:.3s}
.drama-card:hover .drama-cover img{transform:scale(1.08)}
.drama-info{padding:10px 12px}
.drama-title{font-size:14px;font-weight:600;margin-bottom:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.drama-meta{font-size:12px;color:#888;display:flex;align-items:center;gap:6px}
.hot{color:#e11d48;font-weight:600}
.feat-sec{background:#fff;border-radius:16px;padding:32px;margin-bottom:32px}
.feat-list{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
@media(max-width:768px){.feat-list{grid-template-columns:repeat(2,1fr)}}
.feat-item{display:flex;gap:12px;padding:16px;background:#fafafa;border-radius:10px}
.feat-ic{width:36px;height:36px;border-radius:8px;background:#fce7f3;display:flex;align-items:center;justify-content:center;color:#e11d48;font-weight:700;flex-shrink:0}
.feat-item h4{font-size:14px;margin-bottom:2px}
.feat-item p{font-size:12px;color:#777;line-height:1.4}
.download-bar{position:fixed;bottom:0;left:0;right:0;background:#fff;border-top:1px solid #eee;padding:14px 24px;z-index:100;box-shadow:0 -4px 12px rgba(0,0,0,.06)}
.dl-inner{max-width:1280px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:16px}
.dl-info{display:flex;align-items:center;gap:12px;flex:1}
.dl-info img{width:44px;height:44px;border-radius:10px;object-fit:cover}
.dl-info h4{font-size:15px;margin-bottom:2px}
.dl-info p{font-size:12px;color:#777}
footer{padding:40px 0 100px;text-align:center;color:#999;font-size:13px}
</style>
</head>
<body>
<div class="topbar">🔥 Limited Time: All Premium Dramas FREE This Week!</div>
<nav class="nav"><div class="wrap nav-inner">
  <div class="logo"><img src="${appIcon}" alt=""><span>${siteName}</span></div>
  ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-primary">⬇ Install App</a>` : ''}
</div></nav>
<div class="wrap">
  <section class="hero">
    <span class="badge">⭐ #1 Drama App in 2026</span>
    <h1>Watch 10,000+ Hit Short Dramas</h1>
    <p>${c.tagline}. ${c.description}</p>
    <div style="display:flex;gap:12px;flex-wrap:wrap">
      ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-primary">Download App (FREE)</a>` : ''}
      <a href="#trending" class="btn btn-outline">Browse Dramas →</a>
    </div>
  </section>
  <section class="feat-sec">
    <h2>Why ${siteName}</h2>
    <div class="feat-list">
      ${c.highlights.map((h,i) => `<div class="feat-item"><div class="feat-ic">${i+1}</div><div><h4>${h.split('：')[0] || h.split(':')[0] || h}</h4><p>${h}</p></div></div>`).join('')}
    </div>
  </section>
  <section id="trending" class="section">
    <h2>🔥 Trending This Week</h2>
    <div class="drama-grid">
      ${posters.map((p,i) => `<div class="drama-card"><div class="drama-cover"><img src="${p}" alt=""></div><div class="drama-info"><div class="drama-title">${names[i] || 'Hit Drama '+(i+1)}</div><div class="drama-meta"><span class="hot">HOT</span><span>· ${(80+Math.floor(Math.random()*200))} episodes</span></div></div></div>`).join('')}
    </div>
  </section>
  <section class="section">
    <h2>💬 User Reviews</h2>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px" class="tgrid">
      ${c.testimonials.map(t => `<div style="background:#fff;padding:20px;border-radius:12px;border:1px solid #eee"><p style="color:#333;font-size:14px;margin-bottom:12px">${t.text}</p><div style="font-weight:600;font-size:13px;color:#e11d48">★★★★★ — ${t.name}</div></div>`).join('')}
    </div>
    <style>@media(max-width:768px){.tgrid{grid-template-columns:1fr!important}}</style>
  </section>
  <footer>© ${new Date().getFullYear()} ${siteName}. All rights reserved.</footer>
</div>
${hasDl ? `<div class="download-bar"><div class="dl-inner">
  <div class="dl-info"><img src="${appIcon}" alt=""><div><h4>Get ${siteName} App</h4><p>Watch all dramas offline, free forever</p></div></div>
  <a href="${appDownloadUrl}" class="btn btn-primary">Download</a>
</div></div>` : ''}
</body>
</html>`
}

export const tpl03DramaList: Template = {
  id: 'tpl-03-drama-list',
  name: 'Drama List',
  description: 'Video platform style highlighting drama cover display',
  category: 'Platform',
  thumbnail: '',
  render
}
