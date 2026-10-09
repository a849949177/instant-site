import type { Template, Site } from '@/types'

function render(site: Site): string {
  const { siteName, appDownloadUrl, appIcon, generatedContent: c } = site
  const [img1, img2, img3] = c.dramaScreenshots
  const [p1, p2] = c.dramaPosters
  const hasDl = !!(appDownloadUrl && String(appDownloadUrl).trim())
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${siteName}</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Georgia','Times New Roman',serif;background:#fff;color:#1c1917;line-height:1.7}
img{max-width:100%;display:block;border-radius:8px}
a{text-decoration:none;color:inherit}
.wrap{max-width:880px;margin:0 auto;padding:0 24px}
.nav{display:flex;align-items:center;justify-content:space-between;padding:24px 0}
.logo{display:flex;align-items:center;gap:10px;font-weight:700;font-size:18px;letter-spacing:.5px}
.logo img{width:36px;height:36px;border-radius:8px;object-fit:cover}
.btn{display:inline-flex;align-items:center;gap:8px;padding:13px 26px;border-radius:6px;font-weight:600;transition:.2s;cursor:pointer;border:none;font-size:14px;letter-spacing:.3px}
.btn-primary{background:#1c1917;color:#fff}
.btn-primary:hover{background:#0c0a09}
.hero{padding:80px 0 60px;text-align:center;border-bottom:1px solid #e7e5e4}
.hero .kicker{font-size:13px;text-transform:uppercase;letter-spacing:3px;color:#a8a29e;margin-bottom:24px}
.hero h1{font-size:54px;line-height:1.15;margin-bottom:28px;font-weight:700}
.hero p{font-size:20px;color:#57534e;max-width:600px;margin:0 auto 36px}
.chapter{padding:96px 0;border-bottom:1px solid #f5f5f4}
.chapter h2{font-size:32px;margin-bottom:24px;line-height:1.2}
.chapter p{font-size:17px;color:#44403c;margin-bottom:20px}
.chapter img{margin:32px 0;box-shadow:0 20px 60px rgba(0,0,0,.12)}
.chapter .num{font-size:13px;letter-spacing:2px;text-transform:uppercase;color:#a8a29e;margin-bottom:12px;display:block}
.quote{padding:40px;border-left:3px solid #1c1917;margin:40px 0;background:#fafaf9;font-size:20px;line-height:1.7;color:#292524;font-style:italic}
.quote::before{content:'"';font-size:60px;color:#e7e5e4;display:block;margin-bottom:-20px;line-height:1}
.grid-2{display:grid;grid-template-columns:1fr 1fr;gap:32px;align-items:center;margin:40px 0}
@media(max-width:720px){.hero h1{font-size:36px}.grid-2{grid-template-columns:1fr}.chapter{padding:64px 0}}
.features-block{background:#fafaf9;padding:72px 0;margin:40px -9999px;padding-left:calc(9999px + 0px);padding-right:calc(9999px + 0px)}
.features-wrap{max-width:880px;margin:0 auto;padding:0 24px}
.features-wrap h2{font-size:32px;margin-bottom:14px;text-align:center}
.features-wrap > p{text-align:center;color:#57534e;margin-bottom:48px;font-size:17px}
.feat-list{display:grid;grid-template-columns:repeat(2,1fr);gap:24px}
.feat{padding:24px 0;border-top:1px solid #e7e5e4}
.feat h3{font-size:18px;margin-bottom:8px}
.feat p{color:#57534e;font-size:15px}
.testis{display:grid;gap:20px;margin-top:40px}
.t-card{padding:28px;background:#fff;border:1px solid #e7e5e4;border-radius:10px}
.t-card p{font-size:16px;color:#292524;margin-bottom:14px}
.t-card .by{font-size:14px;font-weight:600;color:#78716c}
.final{padding:96px 0;text-align:center}
.final h2{font-size:40px;margin-bottom:20px}
.final p{font-size:19px;color:#57534e;margin-bottom:36px}
footer{padding:40px 0;text-align:center;color:#a8a29e;font-size:13px;border-top:1px solid #e7e5e4}
</style>
</head>
<body>
<div class="wrap">
  <nav class="nav">
    <div class="logo"><img src="${appIcon}" alt=""><span>${siteName}</span></div>
    ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-primary">Get App</a>` : ''}
  </nav>
  <section class="hero">
    <div class="kicker">A New Way to Experience Stories</div>
    <h1>Every Minute,<br/>A Story Unfolds.</h1>
    <p>${c.tagline}. A curated world of bite-sized drama, crafted for the way you live today.</p>
    ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-primary">Begin Your Journey →</a>` : ''}
  </section>

  <section class="chapter">
    <span class="num">Chapter One</span>
    <h2>Discover the Unseen</h2>
    <p>From bustling boardrooms to ancient palaces, ${siteName} brings you the most captivating stories ever told in short-form. Each episode is a carefully crafted moment, designed to grip you from the first frame.</p>
    <p>Our collection spans genres — romance, thriller, fantasy, family drama and beyond — all united by world-class production and unforgettable characters.</p>
    <img src="${p1}" alt="Featured Drama">
    <div class="quote">${c.testimonials[0].text}</div>
  </section>

  <section class="chapter">
    <div class="grid-2">
      <img src="${img2}" alt="App Screenshot">
      <div>
        <span class="num">Chapter Two</span>
        <h2>Made for Your Life</h2>
        <p>On your morning commute. Waiting for coffee. During lunch. ${siteName} fits perfectly into life's little pauses, turning them into thrilling adventures and heartfelt moments.</p>
        <p>Save your favorites, resume across devices, and download for offline viewing — uninterrupted storytelling, wherever you are.</p>
      </div>
    </div>
  </section>

  <section class="features-block">
    <div class="features-wrap">
      <h2>The ${siteName} Difference</h2>
      <p>${c.description}</p>
      <div class="feat-list">
        ${c.highlights.map(h => `<div class="feat"><h3>✦ ${h.split('：')[0] || h.split(':')[0] || h}</h3><p>${h}</p></div>`).join('')}
      </div>
    </div>
  </section>

  <section class="chapter">
    <span class="num">Chapter Three</span>
    <h2>What Readers Say</h2>
    <div class="testis">
      ${c.testimonials.map(t => `<div class="t-card"><p>“${t.text}”</p><div class="by">— ${t.name}</div></div>`).join('')}
    </div>
  </section>

  <section class="chapter" style="border-bottom:none">
    <div class="grid-2">
      <div>
        <span class="num">Chapter Final</span>
        <h2>Your Next Story<br/>Awaits.</h2>
        <p>With thousands of stories already live — and dozens more added each week — the only question is: where will ${siteName} take you first?</p>
      </div>
      <img src="${img3}" alt="App Preview">
    </div>
  </section>

  <section class="final">
    <h2>Start Watching Today.</h2>
    <p>Free to download. Free to enjoy. Your first episode is one tap away.</p>
    ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-primary">Download ${siteName}</a>` : ''}
  </section>

  <footer>© ${new Date().getFullYear()} ${siteName}. All rights reserved.</footer>
</div>
</body>
</html>`
}

export const tpl04Story: Template = {
  id: 'tpl-04-story',
  name: 'Story Narrative',
  description: 'Elegant narrative long page with immersive image and text experience',
  category: 'Narrative',
  thumbnail: '',
  render
}
