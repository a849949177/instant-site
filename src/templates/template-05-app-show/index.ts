import type { Template, Site } from '@/types'

function render(site: Site): string {
  const { siteName, appDownloadUrl, appIcon, generatedContent: c } = site
  const shots = c.dramaScreenshots
  const [p1] = c.dramaPosters
  const hasDl = !!(appDownloadUrl && String(appDownloadUrl).trim())
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${siteName}</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:-apple-system,BlinkMacSystemFont,'SF Pro Display',Roboto,sans-serif;background:#fbfbfd;color:#1d1d1f;line-height:1.5}
img{max-width:100%;display:block}
a{text-decoration:none;color:inherit}
.wrap{max-width:1100px;margin:0 auto;padding:0 24px}
.nav{display:flex;align-items:center;justify-content:space-between;padding:18px 0;font-size:14px}
.logo{display:flex;align-items:center;gap:10px;font-weight:600}
.logo img{width:32px;height:32px;border-radius:8px;object-fit:cover}
.btn{display:inline-flex;align-items:center;gap:8px;padding:11px 22px;border-radius:999px;font-weight:500;transition:.2s;cursor:pointer;border:none;font-size:14px}
.btn-blue{background:#0071e3;color:#fff}
.btn-blue:hover{background:#0077ed}
.btn-ghost{background:rgba(0,0,0,.05);color:#1d1d1f}
.hero{padding:60px 0 40px;text-align:center;overflow:hidden}
.hero h1{font-size:56px;font-weight:700;letter-spacing:-.02em;margin-bottom:8px}
.hero .sub{font-size:28px;font-weight:400;color:#6e6e73;margin-bottom:20px}
.hero .desc{font-size:17px;color:#86868b;max-width:560px;margin:0 auto 28px}
.hero-btns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-bottom:56px}
.phone-stage{position:relative;height:620px;display:flex;align-items:center;justify-content:center}
.phone{width:280px;height:580px;border-radius:46px;background:#000;padding:12px;box-shadow:0 30px 80px rgba(0,0,0,.18),inset 0 0 0 1px #333;position:relative;z-index:3}
.phone::after{content:'';position:absolute;top:14px;left:50%;transform:translateX(-50%);width:90px;height:26px;background:#000;border-radius:0 0 20px 20px;z-index:2}
.phone-screen{width:100%;height:100%;background:#fff;border-radius:34px;overflow:hidden;position:relative}
.phone-screen img{width:100%;height:100%;object-fit:cover}
.phone-screen::after{content:'';position:absolute;top:0;left:0;right:0;bottom:0;background:linear-gradient(180deg,rgba(0,0,0,.04) 0%,transparent 30%,transparent 70%,rgba(0,0,0,.04) 100%);pointer-events:none}
.phone-shadow{position:absolute;bottom:-30px;width:320px;height:60px;background:radial-gradient(ellipse,rgba(0,0,0,.2) 0%,transparent 70%)}
.section{padding:96px 0}
.section h2{font-size:48px;font-weight:700;text-align:center;margin-bottom:12px;letter-spacing:-.02em}
.section .lead{text-align:center;color:#6e6e73;font-size:22px;margin-bottom:64px;max-width:640px;margin-left:auto;margin-right:auto}
.feat-row{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center;margin-bottom:96px}
.feat-row:last-child{margin-bottom:0}
.feat-row.reverse{direction:rtl}
.feat-row.reverse > *{direction:ltr}
.feat-text h3{font-size:32px;font-weight:600;margin-bottom:16px;letter-spacing:-.01em}
.feat-text p{font-size:17px;color:#6e6e73;line-height:1.6}
.feat-img{border-radius:24px;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,.1)}
.feat-img img{width:100%}
@media(max-width:768px){.hero h1{font-size:36px}.hero .sub{font-size:20px}.feat-row,.feat-row.reverse{grid-template-columns:1fr;direction:ltr}.section h2{font-size:32px}}
.cards{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
@media(max-width:768px){.cards{grid-template-columns:repeat(2,1fr)}}
.card{padding:24px;background:#fff;border-radius:20px;box-shadow:0 4px 20px rgba(0,0,0,.04)}
.card h4{font-size:15px;margin-bottom:6px;font-weight:600}
.card p{font-size:13px;color:#86868b;line-height:1.5}
.card .ic{width:40px;height:40px;border-radius:10px;background:#e8f0fe;color:#0071e3;display:flex;align-items:center;justify-content:center;font-size:18px;margin-bottom:12px;font-weight:700}
.testis{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
@media(max-width:768px){.testis{grid-template-columns:1fr}}
.t-card{padding:28px;background:#fff;border-radius:18px;box-shadow:0 4px 20px rgba(0,0,0,.04)}
.stars{color:#f59e0b;margin-bottom:12px;font-size:14px}
.t-card p{font-size:15px;color:#1d1d1f;margin-bottom:16px;line-height:1.6}
.t-card .who{font-size:13px;color:#86868b;font-weight:500}
.cta{background:#000;color:#fff;border-radius:32px;padding:80px 40px;text-align:center;margin:40px 0}
.cta h2{font-size:44px;margin-bottom:12px}
.cta p{font-size:19px;color:#a1a1a6;margin-bottom:32px}
.cta .btn-blue{background:#fff;color:#000}
footer{padding:40px 0;text-align:center;color:#86868b;font-size:12px;border-top:1px solid #d2d2d7}
</style>
</head>
<body>
<div class="wrap">
  <nav class="nav">
    <div class="logo"><img src="${appIcon}" alt=""><span>${siteName}</span></div>
    ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-blue">Download</a>` : ''}
  </nav>

  <section class="hero">
    <h1>${siteName}</h1>
    <div class="sub">${c.tagline}</div>
    <p class="desc">${c.description}</p>
    <div class="hero-btns">
      ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-blue">⬇ Download Now</a>` : ''}
      <a href="#features" class="btn btn-ghost">Learn more ›</a>
    </div>
    <div class="phone-stage">
      <div class="phone">
        <div class="phone-screen"><img src="${shots[0]}" alt="App Screenshot"></div>
      </div>
      <div class="phone-shadow"></div>
    </div>
  </section>

  <section id="features" class="section">
    <h2>Designed for Drama Lovers.</h2>
    <p class="lead">Every detail of ${siteName} is crafted to give you the best short-drama experience possible.</p>
    <div class="feat-row">
      <div class="feat-text">
        <h3>Your Pocket Theater.</h3>
        <p>Over 10,000 hand-picked episodes, all optimized for mobile. Binge on the bus, at lunch, or whenever you need a little escape.</p>
      </div>
      <div class="feat-img"><img src="${shots[1]}" alt=""></div>
    </div>
    <div class="feat-row reverse">
      <div class="feat-text">
        <h3>Fresh Content Daily.</h3>
        <p>Our editors curate new dramas every single day — from trending blockbusters to hidden gems, ${siteName} always has something for you.</p>
      </div>
      <div class="feat-img"><img src="${p1}" alt=""></div>
    </div>
  </section>

  <section class="section" style="padding-top:0">
    <h2>Everything You Need.</h2>
    <p class="lead">A complete drama experience in one beautiful app.</p>
    <div class="cards">
      ${c.highlights.map((h,i) => `<div class="card"><div class="ic">${['▣','▶','⤓','◎','☉','♡'][i]||'✓'}</div><h4>${h.split('：')[0] || h.split(':')[0] || h}</h4><p>${h}</p></div>`).join('')}
    </div>
  </section>

  <section class="section" style="padding-top:0">
    <h2>Loved by Millions.</h2>
    <p class="lead">See what our users are saying.</p>
    <div class="testis">
      ${c.testimonials.map(t => `<div class="t-card"><div class="stars">★★★★★</div><p>${t.text}</p><div class="who">— ${t.name}</div></div>`).join('')}
    </div>
  </section>

  <section class="cta">
    <h2>Get started today.</h2>
    <p>Download ${siteName} and start watching in seconds.</p>
    ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-blue">⬇ Download Free</a>` : ''}
  </section>

  <footer>© ${new Date().getFullYear()} ${siteName}. All rights reserved.</footer>
</div>
</body>
</html>`
}

export const tpl05AppShow: Template = {
  id: 'tpl-05-app-show',
  name: 'App Showcase',
  description: 'Apple-style page highlighting mobile mockup app interface display',
  category: 'Product',
  thumbnail: '',
  render
}
