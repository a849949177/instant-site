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
:root{--cream:#FFFBF5;--warm-1:#FBE7D6;--warm-2:#F7C8A2;--warm-3:#E89A6B;--warm-4:#C4784B;--brown:#5C4033;--brown-l:#8B6F5D}
body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',sans-serif;background:var(--cream);color:var(--brown);line-height:1.65}
img{max-width:100%;display:block}
a{text-decoration:none;color:inherit}
.wrap{max-width:1100px;margin:0 auto;padding:0 24px}
.nav{padding:18px 0}
.nav-inner{display:flex;align-items:center;justify-content:space-between;background:rgba(255,255,255,.7);backdrop-filter:blur(10px);padding:12px 20px;border-radius:999px;box-shadow:0 2px 16px rgba(196,120,75,.08)}
.logo{display:flex;align-items:center;gap:10px;font-weight:700;font-size:17px;color:var(--brown)}
.logo img{width:32px;height:32px;border-radius:10px;object-fit:cover;border:1.5px solid var(--warm-2)}
.btn{display:inline-flex;align-items:center;gap:8px;padding:11px 24px;border-radius:999px;font-weight:600;transition:.2s;cursor:pointer;border:none;font-size:14px}
.btn-warm{background:linear-gradient(135deg,#F0B27A,#E89A6B);color:#fff;box-shadow:0 6px 18px rgba(232,154,107,.28)}
.btn-warm:hover{transform:translateY(-2px);box-shadow:0 10px 26px rgba(232,154,107,.38)}
.btn-white{background:#fff;color:var(--brown);box-shadow:0 2px 10px rgba(196,120,75,.08);border:1px solid var(--warm-1)}
.hero{padding:70px 0 60px;text-align:center}
.hero .heart{font-size:28px;margin-bottom:18px;opacity:.7}
.hero h1{font-size:52px;font-weight:800;margin-bottom:16px;color:var(--brown);line-height:1.15}
.hero h1 .accent{color:var(--warm-4)}
.hero p{font-size:18px;color:var(--brown-l);max-width:600px;margin:0 auto 32px}
.family-row{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-bottom:32px}
.tag{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;background:#fff;border-radius:999px;font-size:13px;color:var(--brown-l);box-shadow:0 2px 10px rgba(196,120,75,.06);font-weight:500}
.section{padding:72px 0}
.tilt-bg{background:linear-gradient(180deg,transparent 0%,var(--warm-1) 50%,transparent 100%);margin:0 -9999px;padding:72px calc(9999px + 0px)}
.tilt-inner{max-width:1100px;margin:0 auto;padding:0 24px}
.section-head{text-align:center;margin-bottom:44px}
.section-head h2{font-size:34px;font-weight:800;margin-bottom:10px;color:var(--brown)}
.section-head p{color:var(--brown-l);font-size:16px;max-width:560px;margin:0 auto}
.features{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
@media(max-width:768px){.features{grid-template-columns:repeat(2,1fr)}.hero h1{font-size:32px}}
.feat{padding:26px 22px;background:#fff;border-radius:20px;text-align:center;box-shadow:0 4px 18px rgba(196,120,75,.07);transition:.25s;border:1px solid rgba(251,231,214,.4)}
.feat:hover{transform:translateY(-5px);box-shadow:0 12px 32px rgba(232,154,107,.18)}
.feat .ic{width:52px;height:52px;margin:0 auto 14px;border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:22px;background:linear-gradient(135deg,#FFF4E6,#FBE7D6)}
.feat h3{font-size:15px;font-weight:700;margin-bottom:6px;color:var(--brown)}
.feat p{font-size:13px;color:var(--brown-l);line-height:1.6}
.story-sec{display:grid;grid-template-columns:1.1fr 1fr;gap:50px;align-items:center}
.story-sec.rev{grid-template-columns:1fr 1.1fr}
@media(max-width:768px){.story-sec,.story-sec.rev{grid-template-columns:1fr;gap:24px}}
.story-img{border-radius:22px;overflow:hidden;box-shadow:0 16px 50px rgba(196,120,75,.22)}
.story-img img{width:100%}
.story-text h3{font-size:28px;margin-bottom:14px;font-weight:800;color:var(--brown);line-height:1.3}
.story-text p{color:var(--brown-l);font-size:16px;margin-bottom:16px;line-height:1.75}
.story-text .tick{display:flex;gap:10px;align-items:flex-start;margin-bottom:10px;font-size:14px;color:var(--brown)}
.story-text .tick::before{content:'✓';background:linear-gradient(135deg,#F0B27A,#E89A6B);color:#fff;width:20px;height:20px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;flex-shrink:0;margin-top:2px}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
@media(max-width:768px){.grid{grid-template-columns:repeat(2,1fr)}}
.card{background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 4px 18px rgba(196,120,75,.1);transition:.25s;cursor:pointer}
.card:hover{transform:translateY(-5px);box-shadow:0 14px 38px rgba(232,154,107,.22)}
.card .cv{aspect-ratio:3/4;overflow:hidden}
.card .cv img{width:100%;height:100%;object-fit:cover;transition:.45s}
.card:hover .cv img{transform:scale(1.06)}
.card .ci{padding:14px 14px 16px}
.card .ci h4{font-size:14px;font-weight:700;color:var(--brown);margin-bottom:4px}
.card .ci .m{font-size:12px;color:var(--brown-l);display:flex;gap:6px;align-items:center}
.card .ci .m .h{color:var(--warm-4);font-weight:600}
.testis{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
@media(max-width:768px){.testis{grid-template-columns:1fr}}
.t-card{padding:26px;background:#fff;border-radius:20px;box-shadow:0 4px 16px rgba(196,120,75,.08);position:relative}
.t-card::before{content:'💬';position:absolute;top:-12px;left:24px;background:var(--warm-1);padding:4px 10px;border-radius:999px;font-size:16px;box-shadow:0 2px 8px rgba(232,154,107,.15)}
.t-card .stars{color:var(--warm-4);margin-bottom:10px;letter-spacing:2px;font-size:13px}
.t-card p{font-size:14px;color:var(--brown);margin-bottom:14px;line-height:1.7}
.t-card .who{display:flex;align-items:center;gap:10px}
.t-card .who .av{width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#F7C8A2,#E89A6B);color:#fff;font-size:12px;font-weight:700;display:inline-flex;align-items:center;justify-content:center}
.t-card .who .n{font-size:13px;font-weight:600;color:var(--brown)}
.t-card .who .r{font-size:11px;color:var(--brown-l)}
.ctabox{padding:72px 40px;text-align:center;border-radius:28px;margin:40px 0;background:
radial-gradient(circle at 15% 15%,rgba(251,231,214,.8),transparent 60%),
radial-gradient(circle at 85% 85%,rgba(247,200,162,.6),transparent 60%),
#fff;box-shadow:0 20px 60px rgba(232,154,107,.15)}
.ctabox h2{font-size:36px;margin-bottom:12px;color:var(--brown);font-weight:800}
.ctabox p{color:var(--brown-l);font-size:17px;margin-bottom:28px}
footer{padding:40px 0;text-align:center;color:var(--brown-l);font-size:13px}
footer .d{width:30px;height:2px;background:var(--warm-3);margin:0 auto 14px;border-radius:2px;opacity:.6}
</style>
</head>
<body>
<div class="wrap">
  <nav class="nav"><div class="nav-inner">
    <div class="logo"><img src="${appIcon}" alt=""><span>${siteName}</span></div>
    ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-warm">⬇ Install</a>` : ''}
  </div></nav>

  <section class="hero">
    <div class="heart">🏡 💖 👨‍👩‍👧‍👦</div>
    <h1>Stories that Feel <span class="accent">Like Home.</span></h1>
    <p>${c.tagline}. Heartwarming dramas for you and your loved ones — cozy, wholesome, and unforgettable.</p>
    <div class="family-row">
      <span class="tag">👨‍👩‍👧 Family</span>
      <span class="tag">💕 Romance</span>
      <span class="tag">🌸 Slice of Life</span>
      <span class="tag">😭 Heartfelt</span>
    </div>
    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
      ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-warm">💛 Download Free</a>` : ''}
      <a href="#features" class="btn btn-white">Learn More</a>
    </div>
  </section>

  <section id="features" class="section">
    <div class="section-head">
      <h2>Made with 💛 for Families</h2>
      <p>${c.description}</p>
    </div>
    <div class="features">
      ${c.highlights.map((h,i) => `<div class="feat"><div class="ic">${['🏡','💗','🎬','😊','⭐','📚','☕','🌿'][i]||'✓'}</div><h3>${h.split('：')[0] || h.split(':')[0] || h}</h3><p>${h}</p></div>`).join('')}
    </div>
  </section>

  <section class="tilt-bg">
  <div class="tilt-inner">
    <div style="padding:32px 0" class="story-sec">
      <div class="story-img"><img src="${posters[0]}" alt=""></div>
      <div class="story-text">
        <h3>Cozy Nights, Great Stories.</h3>
        <p>Pour some tea, wrap yourself in a blanket, and dive into ${siteName}'s hand-picked collection of wholesome dramas. Perfect for sharing with loved ones or enjoying a quiet moment to yourself.</p>
        <span class="tick">Carefully curated — age-appropriate for everyone</span>
        <span class="tick">New heartfelt episodes added daily</span>
        <span class="tick">Download and watch offline on family trips</span>
      </div>
    </div>
  </div>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>🏡 Curated Collections</h2>
      <p>Heartwarming short dramas loved by thousands of families</p>
    </div>
    <div class="grid">
      ${posters.map(p => `<div class="card"><div class="cv"><img src="${p}" alt=""></div><div class="ci"><h4>Family Love Story</h4><div class="m"><span class="h">❤ Feel-Good</span><span>· 80 episodes</span></div></div></div>`).join('')}
    </div>
  </section>

  <section class="section" style="padding-top:0">
    <div class="section-head">
      <h2>💛 Warm Words from Users</h2>
      <p>Real families enjoying ${siteName} every single day</p>
    </div>
    <div class="testis">
      ${c.testimonials.map(t => `<div class="t-card"><div class="stars">★★★★★</div><p>${t.text}</p><div class="who"><span class="av">${t.name.charAt(0)}</span><div><div class="n">${t.name}</div><div class="r">Verified User</div></div></div></div>`).join('')}
    </div>
  </section>

  <section class="ctabox">
    <h2>Bring Your Family Closer 🏡</h2>
    <p>Start your cozy drama nights with ${siteName} — free, always.</p>
    ${hasDl ? `<a href="${appDownloadUrl}" class="btn btn-warm">💛 Download Now</a>` : ''}
  </section>

  <footer><div class="d"></div>© ${new Date().getFullYear()} ${siteName}. Made with 💛 for families everywhere.</footer>
</div>
</body>
</html>`
}

export const tpl10Warm: Template = {
  id: 'tpl-10-warm',
  name: 'Warm Family',
  description: 'Soft warm tones for family romance/healing/sweet themes',
  category: 'Cozy',
  thumbnail: '',
  render
}
