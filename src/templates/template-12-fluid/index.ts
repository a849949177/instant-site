import type { Template, Site } from '@/types'

function render(site: Site): string {
  const { siteName, appDownloadUrl, appIcon, generatedContent: c } = site
  const [p1, p2, p3, p4, p5, p6] = c.dramaPosters
  const hasDl = !!(appDownloadUrl && String(appDownloadUrl).trim())
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${siteName} — Watch Short Dramas in Color</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:#ffffff;color:#18181b;line-height:1.6;overflow-x:hidden}
img{max-width:100%;display:block}
a{text-decoration:none;color:inherit}
.wrap{max-width:1180px;margin:0 auto;padding:0 24px;position:relative;z-index:1}
.fluid-bg{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none}
.fluid-bg .blob{position:absolute;border-radius:50%;filter:blur(80px);opacity:.5;will-change:transform;animation:float 22s ease-in-out infinite}
.fluid-bg .b1{width:520px;height:520px;background:radial-gradient(circle,#a78bfa 0%,transparent 70%);top:-120px;left:-120px}
.fluid-bg .b2{width:460px;height:460px;background:radial-gradient(circle,#f0abfc 0%,transparent 70%);top:30%;right:-120px;animation-delay:-6s}
.fluid-bg .b3{width:480px;height:480px;background:radial-gradient(circle,#93c5fd 0%,transparent 70%);bottom:-140px;left:25%;animation-delay:-12s}
@keyframes float{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(30px,-40px) scale(1.06)}66%{transform:translate(-20px,30px) scale(.96)}}
.nav{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.65);backdrop-filter:saturate(180%) blur(20px);-webkit-backdrop-filter:saturate(180%) blur(20px);border-bottom:1px solid rgba(255,255,255,.6)}
.nav-inner{display:flex;align-items:center;justify-content:space-between;height:68px}
.logo{display:flex;align-items:center;gap:10px;font-weight:800;font-size:18px;letter-spacing:-.01em;background:linear-gradient(135deg,#7c3aed 0%,#ec4899 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.logo img{width:36px;height:36px;border-radius:11px;object-fit:cover;border:2px solid #fff;box-shadow:0 4px 12px rgba(124,58,237,.2);-webkit-text-fill-color:initial}
.btn{display:inline-flex;align-items:center;gap:8px;padding:12px 24px;border-radius:999px;font-weight:700;transition:.22s;cursor:pointer;border:none;font-size:14px}
.btn-grad{background:linear-gradient(135deg,#7c3aed 0%,#ec4899 50%,#f59e0b 100%);color:#fff;background-size:200% 200%;animation:shift 6s ease infinite;box-shadow:0 10px 30px rgba(236,72,153,.28)}
.btn-grad:hover{transform:translateY(-2px);box-shadow:0 14px 40px rgba(236,72,153,.38)}
@keyframes shift{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
.btn-white{background:rgba(255,255,255,.7);color:#18181b;backdrop-filter:blur(8px);border:1px solid rgba(124,58,237,.14);box-shadow:0 4px 14px rgba(124,58,237,.06)}
.btn-white:hover{background:#fff;border-color:rgba(124,58,237,.25)}
.hero{padding:96px 0 80px;text-align:center;position:relative}
.hero .pill{display:inline-flex;align-items:center;gap:8px;padding:7px 16px;background:rgba(255,255,255,.7);backdrop-filter:blur(12px);border:1px solid rgba(124,58,237,.15);border-radius:999px;font-size:12.5px;font-weight:600;color:#7c3aed;margin-bottom:26px}
.hero h1{font-size:62px;font-weight:900;letter-spacing:-.04em;line-height:1.02;margin-bottom:22px;max-width:820px;margin-left:auto;margin-right:auto;background:linear-gradient(135deg,#18181b 0%,#7c3aed 45%,#ec4899 80%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.hero .lead{font-size:19px;color:#52525b;max-width:620px;margin:0 auto 34px;line-height:1.7}
.hero-cta{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin-bottom:56px}
.stats-row{display:inline-flex;gap:40px;background:rgba(255,255,255,.72);backdrop-filter:blur(14px);padding:18px 34px;border-radius:20px;border:1px solid rgba(255,255,255,.8);box-shadow:0 10px 34px rgba(124,58,237,.1)}
.stats-row .s{text-align:center}
.stats-row .s b{display:block;font-size:26px;font-weight:900;letter-spacing:-.02em;background:linear-gradient(135deg,#7c3aed,#ec4899);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;line-height:1}
.stats-row .s span{font-size:11px;color:#71717a;font-weight:600;letter-spacing:.08em;text-transform:uppercase;margin-top:5px;display:block}
.section{padding:80px 0;position:relative;z-index:1}
.section h2{font-size:42px;font-weight:900;letter-spacing:-.03em;text-align:center;margin-bottom:12px;color:#18181b}
.section h2 .rainbow{background:linear-gradient(135deg,#7c3aed,#ec4899,#f59e0b);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.section .sub{text-align:center;color:#71717a;font-size:17px;max-width:580px;margin:0 auto 48px}
.feats{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}
@media(max-width:780px){.feats{grid-template-columns:1fr}.hero h1{font-size:40px}}
.feat{padding:28px;background:rgba(255,255,255,.75);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.8);border-radius:20px;transition:.25s;position:relative;overflow:hidden}
.feat::after{content:'';position:absolute;top:0;right:0;width:120px;height:120px;background:radial-gradient(circle at 100% 0%,rgba(236,72,153,.14),transparent 70%);pointer-events:none}
.feat:hover{transform:translateY(-5px);box-shadow:0 22px 50px rgba(124,58,237,.12);border-color:rgba(124,58,237,.18)}
.feat-head{display:flex;align-items:flex-start;gap:14px;margin-bottom:10px}
.feat .ic{width:46px;height:46px;border-radius:14px;flex-shrink:0;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:18px;background:linear-gradient(135deg,#a78bfa,#f472b6);box-shadow:0 6px 16px rgba(167,139,250,.35)}
.feat h3{font-size:17px;font-weight:800;color:#18181b;letter-spacing:-.01em;margin-top:6px}
.feat p{font-size:14.5px;color:#52525b;line-height:1.7;padding-left:60px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
@media(max-width:780px){.grid{grid-template-columns:repeat(2,1fr)}}
.card{background:rgba(255,255,255,.8);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.9);border-radius:18px;overflow:hidden;transition:.25s;cursor:pointer;position:relative}
.card:hover{transform:translateY(-6px);box-shadow:0 22px 50px rgba(124,58,237,.16)}
.card .cv{aspect-ratio:3/4;overflow:hidden;position:relative}
.card .cv img{width:100%;height:100%;object-fit:cover;transition:.45s}
.card:hover .cv img{transform:scale(1.08)}
.card .cv::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 55%,rgba(124,58,237,.35) 100%)}
.card .hot{position:absolute;top:12px;left:12px;z-index:2;padding:4px 10px;border-radius:999px;background:rgba(255,255,255,.92);color:#ec4899;font-size:10.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;box-shadow:0 2px 8px rgba(236,72,153,.16)}
.card .meta{padding:14px 16px 16px}
.card .meta h4{font-size:14.5px;font-weight:800;color:#18181b;margin-bottom:4px}
.card .meta .m{font-size:12.5px;color:#71717a;display:flex;align-items:center;gap:6px}
.card .meta .m .r{color:#f59e0b;font-weight:700}
.testis{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
@media(max-width:780px){.testis{grid-template-columns:1fr}}
.tcard{padding:26px;background:rgba(255,255,255,.75);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.88);border-radius:20px;position:relative}
.tcard .stars{color:#f59e0b;font-size:13px;letter-spacing:3px;margin-bottom:12px}
.tcard p{font-size:14.5px;color:#3f3f46;line-height:1.75;margin-bottom:16px}
.tcard .by{display:flex;align-items:center;gap:11px}
.tcard .av{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#a78bfa,#f472b6);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:13px}
.tcard .by .n{font-weight:700;font-size:13.5px;color:#18181b}
.tcard .by .v{font-size:11px;color:#a1a1aa;margin-top:2px}
.ctabox{padding:84px 40px;text-align:center;margin:40px 0;border-radius:32px;position:relative;overflow:hidden;background:linear-gradient(135deg,rgba(167,139,250,.2) 0%,rgba(244,114,182,.2) 50%,rgba(251,191,36,.18) 100%);border:1px solid rgba(255,255,255,.9);backdrop-filter:blur(18px);box-shadow:0 30px 80px rgba(124,58,237,.15)}
.ctabox h2{font-size:40px;font-weight:900;letter-spacing:-.03em;margin-bottom:12px;color:#18181b}
.ctabox p{font-size:17px;color:#52525b;margin-bottom:28px}
footer{padding:36px 0;text-align:center;color:#a1a1aa;font-size:13px;position:relative;z-index:1}
</style>
</head>
<body>
<div class="fluid-bg"><div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div></div>

<nav class="nav"><div class="wrap nav-inner">
  <div class="logo"><img src="${appIcon}" alt="logo"><span>${siteName}</span></div>
  <div style="display:flex;align-items:center;gap:10px">
    <a href="#shows" class="btn btn-white">Browse</a>
    ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-grad">⬇ Get App</a>` : ''}
  </div>
</div></nav>

<section class="hero"><div class="wrap">
  <span class="pill">✨ NEW · 500+ shows added this week</span>
  <h1>Endless Stories,<br/>Colored with Joy.</h1>
  <p class="lead">${c.description}</p>
  <div class="hero-cta">
    ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-grad">⬇ Download — It's Free</a>` : ''}
    <a href="#features" class="btn btn-white">See Why →</a>
  </div>
  <div class="stats-row">
    <div class="s"><b>12M+</b><span>Installs</span></div>
    <div class="s"><b>4.9★</b><span>Rated</span></div>
    <div class="s"><b>10K+</b><span>Shows</span></div>
    <div class="s"><b>Daily</b><span>Updates</span></div>
  </div>
</div></section>

<section id="features" class="section"><div class="wrap">
  <h2>Everything. <span class="rainbow">Beautifully Crafted.</span></h2>
  <p class="sub">Packed with features that make every episode feel like a celebration.</p>
  <div class="feats">
    ${c.highlights.map((h,i) => `<div class="feat"><div class="feat-head"><div class="ic">${['▣','♡','◉','◈','▷','⇣','◎','★'][i]||'✓'}</div><h3>${h.split(':')[0].trim()}</h3></div><p>${h}</p></div>`).join('')}
  </div>
</div></section>

<section id="shows" class="section"><div class="wrap">
  <h2>Trending <span class="rainbow">Right Now.</span></h2>
  <p class="sub">The hottest short dramas everyone is talking about today.</p>
  <div class="grid">
    ${[p1,p2,p3,p4,p5,p6].map(p => `<div class="card"><div class="cv"><span class="hot">🔥 HOT</span><img src="${p}" alt=""></div><div class="meta"><h4>Viral Mini Series</h4><div class="m"><span class="r">★ 4.9</span><span>· Romance · Thriller</span></div></div></div>`).join('')}
  </div>
</div></section>

<section class="section"><div class="wrap">
  <h2>Millions of <span class="rainbow">Happy Fans.</span></h2>
  <p class="sub">Don't take our word for it — hear from drama lovers everywhere.</p>
  <div class="testis">
    ${c.testimonials.map(t => `<div class="tcard"><div class="stars">★★★★★</div><p>${t.text}</p><div class="by"><div class="av">${t.name.charAt(0)}</div><div><div class="n">${t.name}</div><div class="v">Verified User</div></div></div></div>`).join('')}
  </div>
</div></section>

<section><div class="wrap">
  <div class="ctabox">
    <h2>Ready to Dive In? 💖</h2>
    <p>Join 12M+ viewers watching their favorite short dramas on ${siteName}.</p>
    ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-grad">🎬 Install ${siteName} — Free</a>` : ''}
  </div>
</div></section>

<footer>© ${new Date().getFullYear()} ${siteName}. All rights reserved.</footer>
</body>
</html>`
}

export const tpl12Fluid: Template = {
  id: 'tpl-12-fluid',
  name: '渐变流体',
  description: '流动渐变磨砂玻璃风，紫粉橙配色，柔和活泼高质感',
  category: 'Modern',
  thumbnail: '',
  render
}
