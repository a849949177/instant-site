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
html,body{margin:0;padding:0;background:#0a0118;color:#fff}
body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;line-height:1.6;-webkit-font-smoothing:antialiased}
img{max-width:100%;display:block}
a{text-decoration:none;color:inherit}
.neon-shell{
  min-height:100vh;
  width:100%;
  background-color:#0a0118;
  background-image:
    radial-gradient(800px 400px at 10% 0%, rgba(255,0,122,.25), transparent 60%),
    radial-gradient(900px 500px at 100% 100%, rgba(0,229,255,.2), transparent 60%),
    linear-gradient(180deg,#0a0118 0%, #0b0220 100%);
  color:#ffffff;
  position:relative;
  overflow:hidden
}
.neon-shell::before{
  content:'';
  position:absolute;inset:0;
  background-image:
    linear-gradient(rgba(0,229,255,.05) 1px,transparent 1px),
    linear-gradient(90deg,rgba(0,229,255,.05) 1px,transparent 1px);
  background-size:60px 60px;
  pointer-events:none;
  mask-image:linear-gradient(180deg,transparent,rgba(0,0,0,.3) 10%,rgba(0,0,0,.6) 50%,rgba(0,0,0,.3) 90%,transparent)
}
.wrap{max-width:1200px;margin:0 auto;padding:0 24px;position:relative;z-index:1}
.nav{display:flex;align-items:center;justify-content:space-between;padding:22px 0}
.logo{display:flex;align-items:center;gap:12px;font-weight:900;font-size:19px;letter-spacing:.5px;color:#ffffff}
.logo img{width:40px;height:40px;border-radius:10px;object-fit:cover;border:1.5px solid rgba(255,0,122,.45);box-shadow:0 0 18px rgba(255,0,122,.25)}
.btn{display:inline-flex;align-items:center;gap:8px;padding:13px 28px;border-radius:10px;font-weight:800;transition:.2s;cursor:pointer;border:none;font-size:14.5px;letter-spacing:.3px}
.btn-pink{background:#ff007a;color:#ffffff;box-shadow:0 0 0 1px rgba(255,255,255,.08) inset, 0 10px 28px rgba(255,0,122,.35)}
.btn-pink:hover{background:#ff1f8a;box-shadow:0 14px 40px rgba(255,0,122,.5)}
.btn-outline{background:transparent;color:#ffffff;border:1.5px solid #00e5ff;box-shadow:0 0 0 3px rgba(0,229,255,.08),0 0 22px rgba(0,229,255,.18) inset}
.btn-outline:hover{background:rgba(0,229,255,.10);box-shadow:0 0 0 3px rgba(0,229,255,.16),0 0 30px rgba(0,229,255,.28) inset}
.hero{padding:80px 0 64px;text-align:center}
.chip{display:inline-block;padding:7px 18px;border:1.5px solid #00e5ff;color:#a0f4ff;border-radius:999px;font-size:11.5px;font-weight:900;letter-spacing:3px;margin-bottom:26px;text-transform:uppercase;background:rgba(0,229,255,.08);box-shadow:0 0 22px rgba(0,229,255,.18)}
.hero h1{font-size:66px;font-weight:900;letter-spacing:-1.5px;line-height:1.02;margin-bottom:18px}
.hero h1 .grad{
  background:linear-gradient(90deg,#ffffff 0%,#ff007a 45%,#00e5ff 100%);
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text
}
.hero .lead{font-size:19px;color:#e6e0ff;line-height:1.75;font-weight:600;max-width:700px;margin:0 auto 34px}
.hero-btns{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
.stats{display:flex;justify-content:center;gap:44px;flex-wrap:wrap;margin-top:54px}
.stats .it{text-align:center}
.stats .it b{display:block;font-size:28px;font-weight:900;color:#ffffff;letter-spacing:-.5px}
.stats .it b .ac{color:#ff4d9e}
.stats .it span{display:block;font-size:11px;font-weight:700;letter-spacing:2px;color:#8be9ff;margin-top:6px;text-transform:uppercase}
.section{padding:72px 0}
.section h2{font-size:40px;font-weight:900;text-align:center;letter-spacing:-.5px;margin-bottom:12px;color:#ffffff}
.section h2 .ac{background:linear-gradient(90deg,#ff007a,#00e5ff);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.section .sub{text-align:center;color:#d6cfff;font-size:16.5px;max-width:620px;margin:0 auto 44px;line-height:1.7;font-weight:600}
.feats{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}
.feat{
  padding:26px 28px;border-radius:16px;
  background:linear-gradient(160deg,rgba(255,0,122,.14) 0%,rgba(0,229,255,.10) 100%);
  border:1.5px solid rgba(255,255,255,.14);
  box-shadow:0 10px 32px rgba(0,0,0,.45),0 0 0 1px rgba(255,0,122,.08) inset;
  transition:.22s
}
.feat:hover{transform:translateY(-4px);border-color:#00e5ff;box-shadow:0 20px 44px rgba(0,0,0,.55),0 0 0 1px rgba(0,229,255,.25) inset}
.feat h3{font-size:18px;color:#ffffff;font-weight:800;margin-bottom:8px;letter-spacing:.2px}
.feat h3::before{content:'◆ ';color:#ff007a;margin-right:4px}
.feat p{font-size:14.5px;color:#ffffff;line-height:1.75;font-weight:600}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
@media(max-width:768px){.grid{grid-template-columns:repeat(2,1fr)}.hero h1{font-size:40px}.feats{grid-template-columns:1fr}.stats{gap:22px}}
.card{border-radius:14px;overflow:hidden;position:relative;transition:.28s;border:1.5px solid rgba(255,255,255,.14);box-shadow:0 12px 30px rgba(0,0,0,.45)}
.card::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,rgba(10,1,24,.98) 100%)}
.card:hover{transform:translateY(-6px);box-shadow:0 20px 48px rgba(255,0,122,.25);border-color:#ff007a}
.card .cv{aspect-ratio:3/4;overflow:hidden;background:#1a0a2e}
.card .cv img{width:100%;height:100%;object-fit:cover}
.card .meta{position:absolute;inset:auto 14px 14px 14px;z-index:2}
.card .meta .t{font-size:11.5px;color:#00e5ff;font-weight:900;letter-spacing:1.2px;background:rgba(0,0,0,.55);padding:4px 9px;border-radius:6px;display:inline-block}
.card .meta h4{color:#ffffff;font-size:14px;font-weight:800;margin-top:8px;text-shadow:0 2px 8px rgba(0,0,0,.8)}
.testi{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
@media(max-width:768px){.testi{grid-template-columns:1fr}}
.tcard{
  padding:26px 24px;border-radius:16px;position:relative;
  background:#1a062e;
  border:1.5px solid rgba(255,0,122,.4);
  box-shadow:0 14px 36px rgba(0,0,0,.45)
}
.tcard .qt{position:absolute;top:10px;left:14px;font-size:54px;line-height:1;color:#ff007a;opacity:.45;font-family:Georgia,serif;font-weight:900}
.tcard p{position:relative;z-index:1;padding-left:18px;color:#ffffff;font-size:14.5px;line-height:1.8;font-weight:600;margin-bottom:18px}
.tcard .who{padding-left:18px;color:#00e5ff;font-weight:800;font-size:13.5px;letter-spacing:.3px}
.cta{
  margin:30px 0 0;padding:72px 44px;border-radius:24px;text-align:center;position:relative;overflow:hidden;
  background:linear-gradient(135deg,#1a062e 0%,#001e2a 100%);
  border:1.5px solid rgba(0,229,255,.5);
  box-shadow:0 24px 60px rgba(0,0,0,.5),0 0 0 1px rgba(255,0,122,.2) inset
}
.cta::before,.cta::after{content:'';position:absolute;width:360px;height:360px;border-radius:50%;filter:blur(100px)}
.cta::before{background:#ff007a;top:-160px;left:-100px;opacity:.5}
.cta::after{background:#00e5ff;bottom:-160px;right:-100px;opacity:.45}
.cta > *{position:relative;z-index:1}
.cta h2{font-size:38px;font-weight:900;color:#ffffff;letter-spacing:-.5px;margin-bottom:14px}
.cta p{font-size:17px;color:#f2ecff;max-width:540px;margin:0 auto 30px;line-height:1.7;font-weight:600}
.footer{padding:40px 0;text-align:center;color:#b9b0de;font-size:13px;font-weight:600;margin-top:40px;border-top:1.5px solid rgba(255,255,255,.12);letter-spacing:.3px}
</style>
</head>
<body>
<div class="neon-shell">
<div class="wrap">
  <nav class="nav">
    <div class="logo"><img src="${appIcon}" alt=""><span>${siteName}</span></div>
    ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-pink">⬇ Get App</a>` : ''}
  </nav>

  <section class="hero">
    <span class="chip">◆ The Future of Drama ◆</span>
    <h1><span class="grad">${siteName}</span></h1>
    <p class="lead">${c.tagline}. Dive into a cyberpunk universe of endless short stories, streamed in stunning HD quality — every single day.</p>
    <div class="hero-btns">
      ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-pink">⚡ Enter ${siteName}</a>` : ''}
      <a href="#features" class="btn btn-outline">Explore Now ›</a>
    </div>
    <div class="stats">
      <div class="it"><b>12<span class="ac">M+</span></b><span>Installs</span></div>
      <div class="it"><b>4.9<span class="ac">★</span></b><span>Avg Rating</span></div>
      <div class="it"><b>10<span class="ac">K+</span></b><span>Shows</span></div>
      <div class="it"><b>24<span class="ac">/7</span></b><span>Updates</span></div>
    </div>
  </section>

  <section id="features" class="section">
    <h2>Powered by <span class="ac">NEON</span> Features</h2>
    <p class="sub">${c.description}</p>
    <div class="feats">
      ${c.highlights.map(h => {
        const title = (h.split(':')[0] || h.split('：')[0] || h).trim()
        return `<div class="feat"><h3>${title}</h3><p>${h}</p></div>`
      }).join('')}
    </div>
  </section>

  <section class="section">
    <h2>Trending <span class="ac">Dramas</span></h2>
    <p class="sub">What millions are binge-watching right now on ${siteName}</p>
    <div class="grid">
      ${posters.map((p,i) => `<div class="card"><div class="cv"><img src="${p}" alt=""></div><div class="meta"><span class="t">▶ EPISODE ${String(i+1).padStart(2,'0')}01</span><h4>Viral Series Collection</h4></div></div>`).join('')}
    </div>
  </section>

  <section class="section">
    <h2>Real <span class="ac">User Vibes</span></h2>
    <p class="sub">Unfiltered reviews from short-drama addicts on the App Store &amp; Google Play</p>
    <div class="testi">
      ${c.testimonials.map(t => `<div class="tcard"><div class="qt">"</div><p>${t.text}</p><div class="who">— ${t.name}</div></div>`).join('')}
    </div>
  </section>

  <section>
    <div class="cta">
      <h2>Ready for the Next Episode?</h2>
      <p>Download ${siteName} and join millions of drama lovers — 100% free, forever.</p>
      ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-pink">🎬 Download ${siteName} Now</a>` : ''}
    </div>
  </section>

  <div class="footer">© ${new Date().getFullYear()} ${siteName}. All rights reserved.</div>
</div>
</div>
</body>
</html>`
}

export const tpl06Neon: Template = {
  id: 'tpl-06-neon',
  name: 'Neon City',
  description: 'Cyberpunk neon color palette, perfect for modern urban/mystery dramas',
  category: 'Trendy',
  thumbnail: '',
  render
}
