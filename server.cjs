const path = require('path')
const fs = require('fs')
const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')
const { nanoid } = require('nanoid')

const app = express()
const PORT = process.env.PORT || 3001
const DIST_DIR = path.join(__dirname, 'dist')
const SITES_DIR = path.join(__dirname, 'sites')
const ADMIN_USER = 'admin'
const ADMIN_PASS = 'xmsj6688'
const SESSIONS = new Map()

if (!fs.existsSync(SITES_DIR)) fs.mkdirSync(SITES_DIR, { recursive: true })
if (!fs.existsSync(DIST_DIR)) fs.mkdirSync(DIST_DIR, { recursive: true })

app.use(cors({ origin: true, credentials: true }))
app.use(express.json({ limit: '250mb' }))
app.use(cookieParser())

function requireAuth(req, res, next) {
  const token = req.cookies.__inst_site_tok
  if (!token || !SESSIONS.has(token)) return res.status(401).json({ error: 'Unauthorized' })
  next()
}

function safeSlug(s) {
  return String(s).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 64) || 'invalid'
}

function listAllSites() {
  const files = fs.readdirSync(SITES_DIR).filter(f => f.endsWith('.json'))
  const sites = []
  for (const f of files) {
    try {
      const raw = fs.readFileSync(path.join(SITES_DIR, f), 'utf-8')
      sites.push(JSON.parse(raw))
    } catch {}
  }
  return sites.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
}

function findSiteBySlug(slug) {
  try {
    const p = path.join(SITES_DIR, safeSlug(slug) + '.json')
    if (fs.existsSync(p)) return JSON.parse(fs.readFileSync(p, 'utf-8'))
  } catch {}
  return null
}

function writeSite(site) {
  if (!site || !site.slug) return
  const p = path.join(SITES_DIR, safeSlug(site.slug) + '.json')
  fs.writeFileSync(p, JSON.stringify(site, null, 0), 'utf-8')
  const publicDir = path.join(DIST_DIR, 'sites')
  if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true })
  fs.writeFileSync(path.join(publicDir, safeSlug(site.slug) + '.json'), JSON.stringify(site, null, 0), 'utf-8')
}

function deleteSiteFiles(slug) {
  const s = safeSlug(slug)
  const p1 = path.join(SITES_DIR, s + '.json')
  const p2 = path.join(DIST_DIR, 'sites', s + '.json')
  try { if (fs.existsSync(p1)) fs.unlinkSync(p1) } catch {}
  try { if (fs.existsSync(p2)) fs.unlinkSync(p2) } catch {}
}

function contentGenerate(siteName) {
  const TAGLINES = ['Stream 10,000+ Hit Short Dramas','Where Stories Come Alive in Minutes','Binge-Worthy Dramas, Anytime Anywhere','Your Pocket-Sized Entertainment Hub','One Episode a Minute, Joy Nonstop','Unlimited Short Dramas, Zero Limits','Premium Dramas. Free to Watch Forever.','The Ultimate Short Drama Experience']
  const DESCRIPTIONS = ['Discover thousands of viral short dramas across every genre — urban romance, costume fantasy, sweet love stories, thrilling revenge plots, mysteries and more. Fresh episodes daily, HD streaming, ultra-smooth playback, and smart recommendations tailored for you.','Your go-to app for addictive short dramas. From billionaire CEOs and reborn queens to heroic comebacks and nail-biting crime thrillers — if it\'s trending, it\'s here. 100% free to stream with instant loading.','A handpicked universe of top-rated mini series. Watch on any device, save your favorites, download for offline, and enjoy premium quality, zero lag playback. The best stories now fit your lifestyle.']
  const HIGHLIGHTS = ['10,000+ Shows: Massive library of curated short dramas','Daily Drops: Fresh trending episodes every single day','HD Quality: Crystal-clear 1080p streaming always','Offline Mode: Download and watch anywhere, no Wi-Fi needed','Smart Picks: AI-powered recommendations you\'ll actually love','Instant Play: Zero buffering, lightning-fast load times','All Devices: Seamless sync across phone, tablet and TV','100% Free: All premium shows unlocked — no paywall']
  const TESTIMONIALS = [
    {name:'Jessica W.',text:'I\'m officially addicted! I watch 3-4 episodes every day on my commute. The recommendations are on point — I haven\'t found a dud yet!'},
    {name:'Michael T.',text:'As a serious short-drama fan, this app beats every other one hands down. More shows, faster updates, and zero annoying pop-up ads. Perfect!'},
    {name:'Sophia L.',text:'The video quality is insane and it plays so smoothly even on slow data. All my favorite costume series are here! I\'ve already recommended to 5 girlfriends.'},
    {name:'David K.',text:'Incredibly convenient! I finish a mini-series on my lunch break then pick up right where I left off at night. My new daily must-have app.'},
    {name:'Emma R.',text:'I thought I\'d run out of things to watch but nope — new dramas drop every single day. Everything is organized so nicely, finding my next binge is effortless.'},
    {name:'James P.',text:'Honestly the best short-drama app I\'ve tried. Fewer ads, way better player, and the cast quality is a cut above. Installed on my whole family\'s phones!'}
  ]
  const rnd = (a) => a[Math.floor(Math.random()*a.length)]
  const pickN = (a,n) => [...a].sort(()=>Math.random()-.5).slice(0,n)
  const posters = [
    'Short drama poster, modern urban romance, handsome CEO and beautiful woman, cinematic lighting, dramatic composition, movie poster style, photorealistic, 4k',
    'Short drama poster, ancient Chinese costume romance, elegant prince and princess in hanfu, traditional palace background, beautiful colors, cinematic poster, photorealistic',
    'Short drama poster, suspense thriller crime, detective in raincoat, dark moody atmosphere, neon city lights, cinematic poster style, photorealistic',
    'Short drama poster, sweet youth romance, college couple, cherry blossoms spring, warm sunlight, dreamy pastel colors, movie poster, photorealistic',
    'Short drama poster, family comeback revenge drama, powerful woman in suit, dramatic lighting, luxury mansion background, cinematic poster, photorealistic',
    'Short drama poster, fantasy wuxia xianxia, immortal cultivator with sword, misty mountains, magical glowing effects, epic cinematic poster, photorealistic'
  ]
  const screenshots = [
    'mobile app screenshot showing short drama video player interface, modern UI design, dark theme, video playing, progress bar, buttons, clean interface',
    'mobile app UI showing short drama category selection page, beautiful card layout with drama posters, modern colorful design, user profile top bar',
    'mobile app homepage UI screenshot, personalized short drama recommendations, trending now section, banner carousel, elegant user interface'
  ]
  const img = (p,s='landscape_16_9') => 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt='+encodeURIComponent(p)+'&image_size='+s
  return {
    tagline: rnd(TAGLINES),
    description: rnd(DESCRIPTIONS),
    highlights: pickN(HIGHLIGHTS,4),
    dramaPosters: posters.map(p => img(p,'portrait_4_3')),
    dramaScreenshots: screenshots.map(p => img(p,'portrait_4_3')),
    testimonials: pickN(TESTIMONIALS,3)
  }
}

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body || {}
  if (username === ADMIN_USER && password === ADMIN_PASS) {
    const token = nanoid(32)
    SESSIONS.set(token, { username, at: Date.now() })
    res.cookie('__inst_site_tok', token, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 3600 * 1000
    })
    return res.json({ ok: true, username })
  }
  res.status(401).json({ error: '账号或密码错误' })
})

app.post('/api/auth/logout', (req, res) => {
  const t = req.cookies.__inst_site_tok
  if (t) SESSIONS.delete(t)
  res.clearCookie('__inst_site_tok', { path: '/' })
  res.json({ ok: true })
})

app.get('/api/auth/check', (req, res) => {
  const t = req.cookies.__inst_site_tok
  if (t && SESSIONS.has(t)) return res.json({ ok: true, username: SESSIONS.get(t).username })
  res.json({ ok: false })
})

app.get('/api/sites', requireAuth, (req, res) => {
  res.json(listAllSites())
})

app.get('/api/sites/:id', requireAuth, (req, res) => {
  const s = listAllSites().find(x => x.id === req.params.id)
  if (!s) return res.status(404).json({ error: 'Not Found' })
  res.json(s)
})

app.post('/api/sites', requireAuth, (req, res) => {
  const { siteName, appDownloadUrl, appIcon, templateId } = req.body || {}
  if (!siteName || !appDownloadUrl || !appIcon || !templateId) {
    return res.status(400).json({ error: 'Missing fields' })
  }
  const now = Date.now()
  let slug = nanoid(10)
  while (findSiteBySlug(slug)) slug = nanoid(10)
  const site = {
    id: nanoid(12),
    slug,
    siteName,
    appDownloadUrl,
    appIcon,
    templateId,
    generatedContent: contentGenerate(siteName),
    createdAt: now,
    updatedAt: now
  }
  writeSite(site)
  res.json(site)
})

app.put('/api/sites/:id', requireAuth, (req, res) => {
  const list = listAllSites()
  const idx = list.findIndex(x => x.id === req.params.id)
  if (idx < 0) return res.status(404).json({ error: 'Not Found' })
  const data = req.body || {}
  const prev = list[idx]
  const merged = { ...prev, ...data, id: prev.id, slug: prev.slug, createdAt: prev.createdAt, updatedAt: Date.now() }
  if (data.siteName && data.siteName !== prev.siteName) merged.generatedContent = contentGenerate(data.siteName)
  writeSite(merged)
  res.json(merged)
})

app.delete('/api/sites/:id', requireAuth, (req, res) => {
  const list = listAllSites()
  const s = list.find(x => x.id === req.params.id)
  if (!s) return res.status(404).json({ error: 'Not Found' })
  deleteSiteFiles(s.slug)
  res.json({ ok: true })
})

app.post('/api/sites/export', requireAuth, async (req, res) => {
  res.json({
    version: 1,
    exportedAt: Date.now(),
    count: listAllSites().length,
    sites: listAllSites()
  })
})

app.post('/api/sites/import', requireAuth, (req, res) => {
  const payload = req.body || {}
  if (!Array.isArray(payload.sites)) return res.status(400).json({ error: 'bad format' })
  let imported = 0, skipped = 0
  const existing = listAllSites()
  const existingSlugs = new Set(existing.map(s => s.slug))
  const existingIds = new Set(existing.map(s => s.id))
  for (const s of payload.sites) {
    if (!s || typeof s !== 'object' || !s.siteName) { skipped++; continue }
    let id = s.id
    let slug = s.slug
    if (existingIds.has(id) || !id) id = nanoid(12)
    if (existingSlugs.has(slug) || !slug) {
      do { slug = nanoid(10) } while (existingSlugs.has(slug))
    }
    const toSave = { ...s, id, slug, updatedAt: Date.now() }
    writeSite(toSave)
    existingIds.add(id)
    existingSlugs.add(slug)
    imported++
  }
  res.json({ imported, skipped })
})

app.use('/sites', express.static(path.join(__dirname, 'sites'), { maxAge: 60 }))
app.use(express.static(DIST_DIR, { maxAge: 60 }))

app.use((req, res) => {
  const p = path.join(DIST_DIR, 'index.html')
  if (fs.existsSync(p)) return res.sendFile(p)
  res.type('html').send('<h1>Instant Site</h1><p>Run <code>npm run build</code> first.</p>')
})

app.listen(PORT, () => {
  console.log(`\n  ⚡ Instant Site Server running at http://localhost:${PORT}\n`)
})
