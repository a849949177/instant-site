import type { Template, Site } from '@/types'

function render(site: Site): string {
  const { siteName, appDownloadUrl, appIcon, generatedContent: c } = site
  const [p1, p2, p3, p4] = c.dramaPosters
  const hasDl = !!(appDownloadUrl && String(appDownloadUrl).trim())
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${siteName} — Professional Short Drama Platform</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:#ffffff;color:#0f172a;line-height:1.6;-webkit-font-smoothing:antialiased}
img{max-width:100%;display:block}
a{text-decoration:none;color:inherit}
.wrap{max-width:1200px;margin:0 auto;padding:0 28px}
.nav{border-bottom:1px solid #e2e8f0;background:rgba(255,255,255,.8);backdrop-filter:blur(12px);position:sticky;top:0;z-index:50}
.nav-inner{display:flex;align-items:center;justify-content:space-between;height:72px}
.logo{display:flex;align-items:center;gap:10px;font-weight:700;font-size:18px;color:#0f172a;letter-spacing:-.01em}
.logo img{width:38px;height:38px;border-radius:10px;object-fit:cover;border:1px solid #e2e8f0;box-shadow:0 1px 2px rgba(15,23,42,.04)}
.btn{display:inline-flex;align-items:center;gap:8px;padding:11px 22px;border-radius:10px;font-weight:600;transition:.18s;cursor:pointer;border:1px solid transparent;font-size:14px;white-space:nowrap}
.btn-primary{background:#2563eb;color:#fff;box-shadow:0 1px 2px rgba(37,99,235,.15)}
.btn-primary:hover{background:#1d4ed8;box-shadow:0 6px 16px rgba(37,99,235,.22)}
.btn-ghost{background:#fff;color:#0f172a;border-color:#e2e8f0}
.btn-ghost:hover{border-color:#cbd5e1;background:#f8fafc}
.hero{padding:88px 0 72px;background:linear-gradient(180deg,#f8fafc 0%,#ffffff 100%)}
.hero-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:56px;align-items:center}
@media(max-width:900px){.hero-grid{grid-template-columns:1fr}}
.eyebrow{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;background:#eff6ff;color:#1d4ed8;border-radius:999px;font-size:12px;font-weight:600;letter-spacing:.02em;margin-bottom:22px;border:1px solid #dbeafe}
.eyebrow::before{content:'';display:inline-block;width:6px;height:6px;border-radius:50%;background:#16a34a}
.hero h1{font-size:52px;line-height:1.05;letter-spacing:-.03em;font-weight:800;margin-bottom:20px;color:#0f172a}
.hero h1 .accent{background:linear-gradient(135deg,#2563eb 0%,#7c3aed 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.hero .lead{font-size:18px;color:#475569;line-height:1.65;margin-bottom:30px;max-width:560px}
.hero-btns{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:36px}
.trust{display:flex;align-items:center;gap:24px;flex-wrap:wrap}
.trust .num{font-size:24px;font-weight:800;letter-spacing:-.02em;color:#0f172a;line-height:1}
.trust .num small{display:block;font-size:11px;font-weight:500;color:#64748b;letter-spacing:.03em;text-transform:uppercase;margin-top:5px}
.hero-mock{position:relative}
.hero-mock img{border-radius:18px;box-shadow:0 20px 50px rgba(15,23,42,.15),0 2px 8px rgba(15,23,42,.05);border:1px solid #e2e8f0}
.section{padding:88px 0}
.section h2{font-size:38px;letter-spacing:-.02em;font-weight:800;margin-bottom:14px;text-align:center;color:#0f172a}
.section .sub{text-align:center;color:#64748b;font-size:17px;max-width:600px;margin:0 auto 56px;line-height:1.6}
.features{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
@media(max-width:900px){.features{grid-template-columns:repeat(2,1fr)}}
.feat{padding:26px 22px;background:#fff;border:1px solid #e2e8f0;border-radius:14px;transition:.2s}
.feat:hover{transform:translateY(-3px);border-color:#cbd5e1;box-shadow:0 12px 28px rgba(15,23,42,.06)}
.feat .ic{width:40px;height:40px;border-radius:10px;background:#eff6ff;color:#2563eb;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:18px;margin-bottom:16px;border:1px solid #dbeafe}
.feat h3{font-size:15px;font-weight:700;margin-bottom:6px;color:#0f172a;letter-spacing:-.01em}
.feat p{font-size:13.5px;color:#475569;line-height:1.6}
.showcase{background:#f8fafc;border-top:1px solid #e2e8f0;border-bottom:1px solid #e2e8f0}
.showcase-inner{padding:88px 0}
.showcase-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
@media(max-width:900px){.showcase-grid{grid-template-columns:repeat(2,1fr)}}
.sc-card{background:#fff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;transition:.2s;cursor:pointer}
.sc-card:hover{transform:translateY(-4px);box-shadow:0 14px 32px rgba(15,23,42,.08)}
.sc-cover{aspect-ratio:3/4;overflow:hidden;background:#f1f5f9}
.sc-cover img{width:100%;height:100%;object-fit:cover;transition:.4s}
.sc-card:hover .sc-cover img{transform:scale(1.06)}
.sc-info{padding:14px 16px 16px}
.sc-info h4{font-size:14px;font-weight:700;color:#0f172a;margin-bottom:4px}
.sc-meta{font-size:12px;color:#64748b;display:flex;align-items:center;gap:8px}
.sc-meta .dot{width:4px;height:4px;border-radius:50%;background:#cbd5e1}
.sc-meta .rating{color:#f59e0b;font-weight:600}
.testimonials{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
@media(max-width:900px){.testimonials{grid-template-columns:1fr}}
.t-card{padding:28px 24px;background:#fff;border:1px solid #e2e8f0;border-radius:14px;position:relative}
.t-card::before{content:'"';position:absolute;top:8px;left:18px;font-size:58px;color:#e2e8f0;font-family:Georgia,serif;line-height:1;font-weight:700}
.t-card p{font-size:14.5px;color:#334155;margin-bottom:18px;line-height:1.7;padding-top:14px;position:relative;z-index:1}
.t-who{display:flex;align-items:center;gap:12px}
.t-av{width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#3b82f6,#6366f1);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px;flex-shrink:0}
.t-name{font-weight:600;font-size:13.5px;color:#0f172a}
.t-role{font-size:11.5px;color:#64748b;margin-top:2px;letter-spacing:.02em;text-transform:uppercase}
.ctabox{padding:72px 56px;text-align:center;background:linear-gradient(135deg,#1e40af 0%,#6d28d9 100%);border-radius:22px;position:relative;overflow:hidden;margin:40px 0 0}
.ctabox::before{content:'';position:absolute;inset:0;background:radial-gradient(circle at 20% 0%,rgba(255,255,255,.12),transparent 55%);pointer-events:none}
.ctabox > *{position:relative;z-index:1}
.ctabox h2{font-size:36px;font-weight:800;letter-spacing:-.02em;color:#fff;margin-bottom:12px}
.ctabox p{font-size:17px;color:rgba(255,255,255,.8);margin-bottom:28px}
.ctabox .btn-primary{background:#fff;color:#1e40af;box-shadow:0 10px 25px rgba(0,0,0,.2)}
.ctabox .btn-primary:hover{background:#f8fafc}
footer{padding:36px 0;text-align:center;color:#94a3b8;font-size:13px;border-top:1px solid #e2e8f0;margin-top:40px}
</style>
</head>
<body>
<nav class="nav"><div class="wrap nav-inner">
  <div class="logo"><img src="${appIcon}" alt=""><span>${siteName}</span></div>
  <div style="display:flex;align-items:center;gap:10px">
    <a href="#features" class="btn btn-ghost">Features</a>
    ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-primary">Get App</a>` : ''}
  </div>
</div></nav>

<section class="hero"><div class="wrap">
  <div class="hero-grid">
    <div>
      <span class="eyebrow">Trusted by 12M+ drama fans worldwide</span>
      <h1>The Professional Way to <span class="accent">Bite-Size Stories.</span></h1>
      <p class="lead">${c.description}</p>
      <div class="hero-btns">
        ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-primary">⬇ Download App — It's Free</a>` : ''}
        <a href="#features" class="btn btn-ghost">See Features</a>
      </div>
      <div class="trust">
        <div class="num">12M+<small>Installs</small></div>
        <div class="num">4.9★<small>Avg Rating</small></div>
        <div class="num">10K+<small>Shows</small></div>
      </div>
    </div>
    <div class="hero-mock"><img src="${p1}" alt=""></div>
  </div>
</div></section>

<section id="features" class="section"><div class="wrap">
  <h2>Built for Real Drama Lovers</h2>
  <p class="sub">Everything you need for a premium short-drama experience, in one elegant app.</p>
  <div class="features">
    ${c.highlights.map((h,i) => `<div class="feat"><div class="ic">${['▣','♡','◉','◈','▷','⇣','◎','★'][i]||'✓'}</div><h3>${h.split(':')[0].trim()}</h3><p>${h}</p></div>`).join('')}
  </div>
</div></section>

<section class="showcase"><div class="wrap showcase-inner">
  <h2>Trending Shows This Week</h2>
  <p class="sub">Fresh from the studio — all titles available to stream instantly on ${siteName}.</p>
  <div class="showcase-grid">
    ${[p1,p2,p3,p4].map(p => `<div class="sc-card"><div class="sc-cover"><img src="${p}" alt=""></div><div class="sc-info"><h4>Must-Watch Collection</h4><div class="sc-meta"><span class="rating">★ 4.9</span><span class="dot"></span><span>Romance · Drama</span><span class="dot"></span><span>80 eps</span></div></div></div>`).join('')}
  </div>
</div></section>

<section class="section" style="padding-top:88px"><div class="wrap">
  <h2>Loved by Thousands</h2>
  <p class="sub">Real reviews from real users on the App Store and Google Play.</p>
  <div class="testimonials">
    ${c.testimonials.map(t => `<div class="t-card"><p>${t.text}</p><div class="t-who"><div class="t-av">${t.name.charAt(0)}</div><div><div class="t-name">${t.name}</div><div class="t-role">Verified User</div></div></div></div>`).join('')}
  </div>
</div></section>

<section><div class="wrap">
  <div class="ctabox">
    <h2>Ready to Start Your First Binge?</h2>
    <p>Download ${siteName} now and get unlimited access to every show. Free forever.</p>
    ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-primary">⬇ Get ${siteName} — Free</a>` : ''}
  </div>
</div></section>

<footer>© ${new Date().getFullYear()} ${siteName}. All rights reserved.</footer>
</body>
</html>`
}

export const tpl11Business: Template = {
  id: 'tpl-11-business',
  name: '商务精英',
  description: '蓝紫色专业商务风，干净稳重高对比度，适合正式场合',
  category: 'Business',
  thumbnail: '',
  render
}
