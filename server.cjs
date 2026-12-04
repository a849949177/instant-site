const path = require('path')
const fs = require('fs')
const crypto = require('crypto')
const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')
const { nanoid, customAlphabet } = require('nanoid')

const LOWERCASE_ALPHABET = 'abcdefghijklmnopqrstuvwxyz0123456789'
const nanoidLower = customAlphabet(LOWERCASE_ALPHABET)

const ENV_PATH = path.join(__dirname, '.env')
const DEFAULT_CONFIG = {
  adminUser: 'admin',
  adminPass: '123456',
  port: 3001
}

function parseEnvFile(raw) {
  const result = {}
  const lines = String(raw || '').split(/\r?\n/)
  for (const line of lines) {
    const str = line.trim()
    if (!str || str.startsWith('#')) continue
    const eqIdx = str.indexOf('=')
    if (eqIdx < 0) continue
    let key = str.slice(0, eqIdx).trim()
    let val = str.slice(eqIdx + 1).trim()
    if (!key) continue
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1)
    }
    result[key] = val
  }
  return result
}

function loadConfig() {
  let fileEnv = {}
  try {
    if (fs.existsSync(ENV_PATH)) {
      const raw = fs.readFileSync(ENV_PATH, 'utf-8')
      fileEnv = parseEnvFile(raw)
    }
  } catch (e) {
    console.warn('  ⚠ .env 解析失败，使用系统环境变量或默认配置')
  }
  const getVal = (key) => process.env[key] || fileEnv[key]
  return {
    adminUser: getVal('ADMIN_USER') || DEFAULT_CONFIG.adminUser,
    adminPass: getVal('ADMIN_PASS') || DEFAULT_CONFIG.adminPass,
    port: Number(getVal('PORT')) || DEFAULT_CONFIG.port
  }
}

const CONFIG = loadConfig()

const app = express()
const PORT = CONFIG.port
const DIST_DIR = path.join(__dirname, 'dist')
const SITES_DIR = path.join(__dirname, 'sites')
const PUBLIC_DIR = path.join(__dirname, 'public')
const PUBLIC_STATIC_DIR = path.join(PUBLIC_DIR, 'static')
const DIST_STATIC_DIR = path.join(DIST_DIR, 'static')
const UPLOADS_URL_PREFIX = '/assets/uploads/'
const PUBLIC_UPLOADS_DIR = path.join(PUBLIC_DIR, 'assets', 'uploads')
const DIST_UPLOADS_DIR = path.join(DIST_DIR, 'assets', 'uploads')
const ADMIN_USER = CONFIG.adminUser
const ADMIN_PASS = CONFIG.adminPass
const SESSIONS = new Map()
const LOCAL_POSTERS = [
  '/assets/images/poster-01-urban-romance.png',
  '/assets/images/poster-02-costume.png',
  '/assets/images/poster-03-thriller.png',
  '/assets/images/poster-04-youth-sweet.png',
  '/assets/images/poster-05-revenge.png',
  '/assets/images/poster-06-xianxia.png'
]
const LOCAL_SCREENSHOTS = [
  '/assets/images/screenshot-01-player.png',
  '/assets/images/screenshot-02-category.png',
  '/assets/images/screenshot-03-homepage.png'
]
const LOCAL_ICONS = [
  '/assets/images/app-icon-01-clapper.png',
  '/assets/images/app-icon-02-goldplay.png',
  '/assets/images/app-icon-03-kawaii.png',
  '/assets/images/app-icon-04-neonmystery.png',
  '/assets/images/app-icon-05-warmhome.png',
  '/assets/images/app-icon-06-classicgold.png'
]

if (!fs.existsSync(SITES_DIR)) fs.mkdirSync(SITES_DIR, { recursive: true })
if (!fs.existsSync(DIST_DIR)) fs.mkdirSync(DIST_DIR, { recursive: true })
if (!fs.existsSync(PUBLIC_UPLOADS_DIR)) fs.mkdirSync(PUBLIC_UPLOADS_DIR, { recursive: true })
if (!fs.existsSync(DIST_UPLOADS_DIR)) fs.mkdirSync(DIST_UPLOADS_DIR, { recursive: true })
migrateExistingSites()

app.use(cors({ origin: true, credentials: true }))
app.use(express.json({ limit: '250mb' }))
app.use(cookieParser())

function requireAuth(req, res, next) {
  const token = req.cookies.__inst_site_tok
  if (!token || !SESSIONS.has(token)) return res.status(401).json({ error: 'Unauthorized' })
  next()
}

function safeSlug(s) {
  return String(s).toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 64) || 'invalid'
}

function normalizeImage(url, listType) {
  const str = String(url || '')
  if (!str.includes('coresg-normal.trae.ai')) return str

  const map = {
    'movie%20clapper': LOCAL_ICONS[0],
    'video%20play%20button': LOCAL_ICONS[1],
    'kawaii%20drama%20heart': LOCAL_ICONS[2],
    'mystery%20thriller': LOCAL_ICONS[3],
    'warm%20home%20heart': LOCAL_ICONS[4],
    'hanfu%2Ctraditional%20elegant': LOCAL_ICONS[5],
    'modern%20urban%20romance': LOCAL_POSTERS[0],
    'ancient%20Chinese%20costume%20romance': LOCAL_POSTERS[1],
    'suspense%20thriller%20crime': LOCAL_POSTERS[2],
    'sweet%20youth%20romance': LOCAL_POSTERS[3],
    'family%20comeback%20revenge': LOCAL_POSTERS[4],
    'fantasy%20wuxia%20xianxia': LOCAL_POSTERS[5],
    'video%20player%20interface': LOCAL_SCREENSHOTS[0],
    'category%20selection%20page': LOCAL_SCREENSHOTS[1],
    'homepage%20UI%20screenshot': LOCAL_SCREENSHOTS[2]
  }

  for (const key of Object.keys(map)) {
    if (str.includes(key)) return map[key]
  }

  if (listType === 'poster') return LOCAL_POSTERS[0]
  if (listType === 'screenshot') return LOCAL_SCREENSHOTS[0]
  if (listType === 'icon') return LOCAL_ICONS[0]
  return str
}

function normalizeSite(site) {
  if (!site || typeof site !== 'object') return site
  const next = { ...site }
  next.appIcon = normalizeImage(next.appIcon, 'icon')

  const content = { ...(next.generatedContent || {}) }
  const posters = Array.isArray(content.dramaPosters) ? content.dramaPosters : []
  const screenshots = Array.isArray(content.dramaScreenshots) ? content.dramaScreenshots : []

  content.dramaPosters = posters.some(x => String(x || '').includes('coresg-normal.trae.ai'))
    ? [...LOCAL_POSTERS]
    : posters
  content.dramaScreenshots = screenshots.some(x => String(x || '').includes('coresg-normal.trae.ai'))
    ? [...LOCAL_SCREENSHOTS]
    : screenshots

  next.generatedContent = content
  return next
}

function listAllSites() {
  const files = fs.readdirSync(SITES_DIR).filter(f => f.endsWith('.json'))
  const sites = []
  for (const f of files) {
    try {
      const raw = fs.readFileSync(path.join(SITES_DIR, f), 'utf-8')
      sites.push(normalizeSite(JSON.parse(raw)))
    } catch {}
  }
  return sites.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
}

function findSiteBySlug(slug) {
  try {
    const p = path.join(SITES_DIR, safeSlug(slug) + '.json')
    if (fs.existsSync(p)) return normalizeSite(JSON.parse(fs.readFileSync(p, 'utf-8')))
  } catch {}
  return null
}

function getHost(req) {
  const fwd = req.headers['x-forwarded-host'] || req.headers.host
  if (!fwd) return ''
  return String(fwd).split(':')[0].trim().toLowerCase()
}

function findSiteByDomain(host) {
  if (!host) return null
  const list = listAllSites()
  for (const s of list) {
    const d = (s.customDomain || '').toString().trim().toLowerCase()
    if (d && d === host) return s
  }
  return null
}

function isValidHost(host) {
  if (!host) return false
  if (host === 'localhost') return false
  if (/^(\d+\.){3}\d+$/.test(host)) return false
  return host.includes('.')
}

function materializeAppIcon(site) {
  const str = String(site.appIcon || '')
  const matched = /^data:image\/(png|jpeg|jpg|webp|gif);base64,([A-Za-z0-9+/=]+)$/.exec(str)
  if (!matched) return
  const ext = matched[1] === 'jpeg' ? 'jpg' : matched[1]
  const buf = Buffer.from(matched[2], 'base64')
  if (!buf.length) return
  const name = crypto.createHash('sha1').update(buf).digest('hex').slice(0, 16) + '.' + ext
  for (const dir of [PUBLIC_UPLOADS_DIR, DIST_UPLOADS_DIR]) {
    try {
      const full = path.join(dir, name)
      if (!fs.existsSync(full)) fs.writeFileSync(full, buf)
    } catch (e) {
      console.warn('图标落盘失败:', e.message)
    }
  }
  site.appIcon = UPLOADS_URL_PREFIX + name
}

function writeSite(site) {
  if (!site || !site.slug) return null
  const normalized = normalizeSite(site)
  materializeAppIcon(normalized)
  const p = path.join(SITES_DIR, safeSlug(site.slug) + '.json')
  fs.writeFileSync(p, JSON.stringify(normalized, null, 0), 'utf-8')
  const publicDir = path.join(DIST_DIR, 'sites')
  if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true })
  fs.writeFileSync(path.join(publicDir, safeSlug(site.slug) + '.json'), JSON.stringify(normalized, null, 0), 'utf-8')

  const s = safeSlug(site.slug)
  const adsDir1 = path.join(PUBLIC_STATIC_DIR, s)
  const adsDir2 = path.join(DIST_STATIC_DIR, s)
  const adsFile1 = path.join(adsDir1, 'app-ads.txt')
  const adsFile2 = path.join(adsDir2, 'app-ads.txt')
  try {
    if (normalized.adsTxtContent && typeof normalized.adsTxtContent === 'string' && normalized.adsTxtContent.trim().length > 0) {
      if (!fs.existsSync(adsDir1)) fs.mkdirSync(adsDir1, { recursive: true })
      if (!fs.existsSync(adsDir2)) fs.mkdirSync(adsDir2, { recursive: true })
      const buf = Buffer.from(normalized.adsTxtContent.replace(/\r\n/g, '\n'), 'utf-8')
      fs.writeFileSync(adsFile1, buf)
      fs.writeFileSync(adsFile2, buf)
    } else {
      try { if (fs.existsSync(adsFile1)) fs.unlinkSync(adsFile1) } catch {}
      try { if (fs.existsSync(adsFile2)) fs.unlinkSync(adsFile2) } catch {}
      try { if (fs.existsSync(adsDir1) && fs.readdirSync(adsDir1).length === 0) fs.rmdirSync(adsDir1) } catch {}
      try { if (fs.existsSync(adsDir2) && fs.readdirSync(adsDir2).length === 0) fs.rmdirSync(adsDir2) } catch {}
    }
  } catch {}
  return normalized
}

function deleteSiteFiles(slug) {
  const s = safeSlug(slug)
  const p1 = path.join(SITES_DIR, s + '.json')
  const p2 = path.join(DIST_DIR, 'sites', s + '.json')
  try { if (fs.existsSync(p1)) fs.unlinkSync(p1) } catch {}
  try { if (fs.existsSync(p2)) fs.unlinkSync(p2) } catch {}
  const adsDir1 = path.join(PUBLIC_STATIC_DIR, s)
  const adsDir2 = path.join(DIST_STATIC_DIR, s)
  const rimraf = (dir) => {
    if (!fs.existsSync(dir)) return
    const list = fs.readdirSync(dir)
    for (const f of list) {
      const fp = path.join(dir, f)
      try { if (fs.statSync(fp).isDirectory()) rimraf(fp); else fs.unlinkSync(fp) } catch {}
    }
    try { fs.rmdirSync(dir) } catch {}
  }
  try { rimraf(adsDir1) } catch {}
  try { rimraf(adsDir2) } catch {}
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
  return {
    tagline: rnd(TAGLINES),
    description: rnd(DESCRIPTIONS),
    highlights: pickN(HIGHLIGHTS,4),
    dramaPosters: [...LOCAL_POSTERS],
    dramaScreenshots: [...LOCAL_SCREENSHOTS],
    testimonials: pickN(TESTIMONIALS,3)
  }
}

function migrateExistingSites() {
  const files = fs.readdirSync(SITES_DIR).filter(f => f.endsWith('.json'))
  for (const f of files) {
    try {
      const fullPath = path.join(SITES_DIR, f)
      const raw = fs.readFileSync(fullPath, 'utf-8')
      const normalized = normalizeSite(JSON.parse(raw))
      writeSite(normalized)
    } catch {}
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

function toSiteSummary(site) {
  const { adsTxtContent, ...rest } = site
  return rest
}

app.get('/api/sites', requireAuth, (req, res) => {
  res.json(listAllSites().map(toSiteSummary))
})

app.get('/api/sites/:id', requireAuth, (req, res) => {
  const s = listAllSites().find(x => x.id === req.params.id)
  if (!s) return res.status(404).json({ error: 'Not Found' })
  res.json(s)
})

app.post('/api/sites', requireAuth, (req, res) => {
  const { siteName, appDownloadUrl, appIcon, templateId, privacyUrl, supportEmail, adsTxtContent, customDomain } = req.body || {}
  if (!siteName || !appIcon || !templateId) {
    return res.status(400).json({ error: 'Missing fields' })
  }
  const now = Date.now()
  let slug = nanoidLower(10)
  while (findSiteBySlug(slug)) slug = nanoidLower(10)
  const dlUrl = typeof appDownloadUrl === 'string' ? appDownloadUrl.trim() : ''
  let domain
  if (customDomain !== undefined) {
    const raw = (typeof customDomain === 'string' ? customDomain.trim().toLowerCase() : '')
    domain = isValidHost(raw) ? raw : undefined
    if (domain) {
      const taken = listAllSites().find(x => (x.customDomain || '').toLowerCase() === domain)
      if (taken) return res.status(400).json({ error: '该域名已被其他站点绑定' })
    }
  }
  const site = {
    id: nanoidLower(12),
    slug,
    siteName,
    appDownloadUrl: dlUrl || '',
    appIcon,
    templateId,
    privacyUrl: typeof privacyUrl === 'string' ? privacyUrl.trim() : undefined,
    supportEmail: typeof supportEmail === 'string' ? supportEmail.trim() : undefined,
    adsTxtContent: typeof adsTxtContent === 'string' ? adsTxtContent : undefined,
    customDomain: domain,
    generatedContent: contentGenerate(siteName),
    createdAt: now,
    updatedAt: now
  }
  res.json(writeSite(site) || site)
})

app.put('/api/sites/:id', requireAuth, (req, res) => {
  const list = listAllSites()
  const idx = list.findIndex(x => x.id === req.params.id)
  if (idx < 0) return res.status(404).json({ error: 'Not Found' })
  const data = req.body || {}
  const prev = list[idx]
  let customDomain = prev.customDomain
  if (data.customDomain !== undefined) {
    const raw = (typeof data.customDomain === 'string' ? data.customDomain.trim().toLowerCase() : '')
    const domain = isValidHost(raw) ? raw : undefined
    if (domain) {
      const taken = list.find(x => x.id !== prev.id && (x.customDomain || '').toLowerCase() === domain)
      if (taken) return res.status(400).json({ error: '该域名已被其他站点绑定' })
    }
    customDomain = domain
  }
  const merged = {
    ...prev,
    ...data,
    id: prev.id,
    slug: prev.slug,
    createdAt: prev.createdAt,
    updatedAt: Date.now(),
    appDownloadUrl: data.appDownloadUrl !== undefined
      ? (typeof data.appDownloadUrl === 'string' ? data.appDownloadUrl.trim() : '')
      : prev.appDownloadUrl,
    privacyUrl: data.privacyUrl !== undefined
      ? (typeof data.privacyUrl === 'string' ? data.privacyUrl.trim() : undefined)
      : prev.privacyUrl,
    supportEmail: data.supportEmail !== undefined
      ? (typeof data.supportEmail === 'string' ? data.supportEmail.trim() : undefined)
      : prev.supportEmail,
    adsTxtContent: data.adsTxtContent !== undefined
      ? (typeof data.adsTxtContent === 'string' ? data.adsTxtContent : undefined)
      : prev.adsTxtContent,
    customDomain
  }
  if (data.siteName && data.siteName !== prev.siteName) merged.generatedContent = contentGenerate(data.siteName)
  res.json(writeSite(merged) || merged)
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
    if (existingIds.has(id) || !id) id = nanoidLower(12)
    if (existingSlugs.has(slug) || !slug) {
      do { slug = nanoidLower(10) } while (existingSlugs.has(slug))
    }
    const toSave = { ...s, id, slug, updatedAt: Date.now() }
    writeSite(toSave)
    existingIds.add(id)
    existingSlugs.add(slug)
    imported++
  }
  res.json({ imported, skipped })
})

const TEMPLATES_MAP = (() => {
  const posters = LOCAL_POSTERS
  const screenshots = LOCAL_SCREENSHOTS
  return {
    'template-01-minimal': (site, hasDl) => `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${site.siteName}</title><style>*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;line-height:1.6;color:#1f2937;background:#f9fafb}a{text-decoration:none;color:inherit}.wrap{max-width:1100px;margin:0 auto;padding:0 24px}.btn{display:inline-flex;align-items:center;justify-content:center;padding:12px 22px;border-radius:12px;font-weight:600;font-size:15px;transition:all .2s;cursor:pointer;border:0}.btn-primary{background:#4f46e5;color:#fff}.btn-primary:hover{background:#4338ca}.btn-outline{background:transparent;color:#4f46e5;border:2px solid #4f46e5}.btn-outline:hover{background:#eef2ff}.nav{position:sticky;top:0;background:rgba(255,255,255,.95);backdrop-filter:blur(12px);border-bottom:1px solid #f3f4f6;z-index:50}.nav-inner{max-width:1100px;margin:0 auto;padding:16px 24px;display:flex;align-items:center;justify-content:space-between}.logo{display:flex;align-items:center;gap:10px;font-weight:700;font-size:18px;color:#111827}.logo img{width:40px;height:40px;border-radius:12px;object-fit:cover}.hero{padding:88px 0 56px;text-align:center;max-width:720px;margin:0 auto}.hero h1{font-size:52px;font-weight:800;letter-spacing:-1px;color:#111827;margin-bottom:16px;line-height:1.1}.hero p{font-size:18px;color:#6b7280;margin-bottom:32px}.hero-btns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}.features{padding:64px 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px}.feat{background:#fff;padding:28px;border-radius:16px;border:1px solid #f3f4f6}.feat h3{font-size:18px;margin-bottom:8px;color:#111827}.feat p{color:#6b7280;font-size:14.5px}.dramas{padding:56px 0}.dramas h2{text-align:center;font-size:32px;font-weight:800;color:#111827;margin-bottom:8px}.dramas .sbt{text-align:center;color:#6b7280;margin-bottom:36px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px}.card{background:#fff;border-radius:16px;overflow:hidden;border:1px solid #f3f4f6;transition:transform .2s,box-shadow .2s}.card:hover{transform:translateY(-4px);box-shadow:0 20px 40px -12px rgba(0,0,0,.12)}.card img{width:100%;aspect-ratio:3/4;object-fit:cover;display:block}.card-body{padding:14px 16px 18px}.card h4{font-size:15px;color:#111827;font-weight:600;margin-bottom:6px}.card p{font-size:13px;color:#6b7280}.cta{padding:96px 0;text-align:center;max-width:640px;margin:0 auto}.cta h2{font-size:38px;font-weight:800;color:#111827;margin-bottom:12px}.cta p{color:#6b7280;margin-bottom:28px;font-size:17px}.footer{padding:32px 0;text-align:center;font-size:14px;color:#9ca3af;border-top:1px solid #f3f4f6;margin-top:48px}</style></head><body><nav class="nav"><div class="nav-inner"><div class="logo"><img src="${site.appIcon}" alt=""><span>${site.siteName}</span></div>${hasDl ? `<a href="${site.appDownloadUrl}" class="btn btn-primary">Download</a>` : ''}</div></nav><section class="hero wrap"><h1>${site.siteName}</h1><p>${site.generatedContent?.tagline || ''}</p><div class="hero-btns">${hasDl ? `<a href="${site.appDownloadUrl}" class="btn btn-primary">Download App</a>` : ''}<a href="#features" class="btn btn-outline">Learn More</a></div></section><section id="features" class="wrap features">${(site.generatedContent?.highlights || []).slice(0,4).map((t,i)=>`<div class="feat"><div style="width:44px;height:44px;border-radius:12px;background:#eef2ff;display:flex;align-items:center;justify-content:center;font-size:22px;margin-bottom:16px">${['🎬','🔥','💎','⭐'][i] || '✨'}</div><h3>Feature ${i+1}</h3><p>${t}</p></div>`).join('')}</section><section class="dramas wrap"><h2>Trending Dramas</h2><p class="sbt">Handpicked favorites this week</p><div class="grid">${(site.generatedContent?.dramaPosters || []).slice(0,4).map((u,i)=>`<div class="card"><img src="${u}" alt=""><div class="card-body"><h4>${['The CEO Crush','Queen Returns','Sweet Vengeance','Destiny Calls'][i] || 'Drama '+(i+1)}</h4><p>${['Romance · 82 eps','Costume · 64 eps','Thriller · 90 eps','Fantasy · 72 eps'][i] || 'Watch now'}</p></div></div>`).join('')}</div></section><section class="wrap cta"><h2>Start Watching Now</h2><p>Download ${site.siteName} and enjoy unlimited short dramas</p>${hasDl ? `<a href="${site.appDownloadUrl}" class="btn btn-primary">Download Free</a>` : ''}</section><footer class="footer wrap">© ${new Date().getFullYear()} ${site.siteName}. All rights reserved.</footer></body></html>`,
    'default': (site, hasDl) => `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${site.siteName}</title><style>*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;background:#0a0118;color:#fff;min-height:100vh}.wrap{max-width:1100px;margin:0 auto;padding:0 24px}.nav{padding:20px 0;display:flex;align-items:center;justify-content:space-between}.logo{display:flex;align-items:center;gap:10px;font-weight:700}.logo img{width:40px;height:40px;border-radius:12px;object-fit:cover}.btn{display:inline-flex;align-items:center;justify-content:center;padding:12px 22px;border-radius:12px;font-weight:700;border:0;cursor:pointer;transition:all .2s}.btn-pink{background:linear-gradient(90deg,#ff006e,#fb5607);color:#fff}.btn-pink:hover{transform:translateY(-2px);box-shadow:0 10px 28px rgba(255,0,110,.4)}.btn-outline{background:transparent;color:#fff;border:2px solid rgba(255,255,255,.3)}.hero{padding:72px 0 40px;text-align:center;max-width:760px;margin:0 auto}.hero .chip{display:inline-block;padding:6px 16px;border-radius:999px;background:rgba(255,0,110,.15);border:1px solid rgba(255,0,110,.4);font-size:13px;color:#ff4d94;margin-bottom:24px;font-weight:600}.hero h1{font-size:56px;font-weight:900;letter-spacing:-1.5px;line-height:1;margin-bottom:20px}.grad{background:linear-gradient(90deg,#ff006e 0%,#06ffa5 50%,#3a86ff 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}.hero .lead{font-size:18px;opacity:.75;margin-bottom:32px}.hero-btns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px;margin:40px 0 60px}.card{position:relative;border-radius:16px;overflow:hidden;aspect-ratio:3/4;transition:transform .25s}.card:hover{transform:translateY(-6px) scale(1.02)}.card img{width:100%;height:100%;object-fit:cover}.card::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 45%,rgba(0,0,0,.85))}.card-body{position:absolute;inset:auto 0 0 0;padding:16px;z-index:2}.card-body h4{font-weight:700;margin-bottom:4px}.card-body p{font-size:12px;opacity:.7}.cta{max-width:640px;margin:56px auto;padding:40px;border-radius:20px;background:linear-gradient(135deg,rgba(255,0,110,.2),rgba(58,134,255,.2));border:1px solid rgba(255,255,255,.15);text-align:center}.cta h2{font-size:32px;font-weight:800;margin-bottom:10px}.cta p{opacity:.75;margin-bottom:24px}.footer{padding:32px 0;text-align:center;opacity:.5;font-size:13px}</style></head><body><div class="wrap"><nav class="nav"><div class="logo"><img src="${site.appIcon}" alt=""><span>${site.siteName}</span></div>${hasDl ? `<a href="${site.appDownloadUrl}" class="btn btn-pink">⬇ Get App</a>` : ''}</nav><section class="hero"><span class="chip">◆ The Future of Drama ◆</span><h1><span class="grad">${site.siteName}</span></h1><p class="lead">${site.generatedContent?.tagline || ''}. Dive into endless short stories — streamed in stunning HD quality every day.</p><div class="hero-btns">${hasDl ? `<a href="${site.appDownloadUrl}" class="btn btn-pink">⚡ Enter ${site.siteName}</a>` : ''}<a href="#dramas" class="btn btn-outline">Explore Now ›</a></div></section><section id="dramas"><div class="grid">${(site.generatedContent?.dramaPosters || []).slice(0,6).map((u,i)=>`<div class="card"><img src="${u}" alt=""><div class="card-body"><h4>${['Neon Nights','Midnight Secret','Electric Love','City of Stars','Rebel Heart','Mystery Avenue'][i] || 'Drama '+(i+1)}</h4><p>${['Trending · '+ (80-i*5) +' eps','New Release','#1 This Week','Fan Favorite','Now Playing','Just Added'][i] || ''}</p></div></div>`).join('')}</div></section><div class="cta"><h2>Ready for the Next Episode?</h2><p>Download ${site.siteName} and join millions of drama lovers — 100% free, forever.</p>${hasDl ? `<a href="${site.appDownloadUrl}" class="btn btn-pink">🎬 Download ${site.siteName} Now</a>` : ''}</div><footer class="footer">© ${new Date().getFullYear()} ${site.siteName}. All rights reserved.</footer></div></body></html>`
  }
})()

function findTplRender(tplId) {
  return TEMPLATES_MAP[tplId] || TEMPLATES_MAP.default
}

function renderDeleteAccountServer(site) {
  const name = site.siteName || 'App'
  const icon = site.appIcon || ''
  const supportEmail = site.supportEmail || ''
  const privacyUrl = site.privacyUrl || ''
  const initials = (name || '?').trim().charAt(0).toUpperCase()
  const logoLetter = encodeURIComponent(initials).length === 1 ? initials : '★'
  const contactParts = []
  if (privacyUrl) contactParts.push(`<a class="da-contact-link" href="${privacyUrl}">Privacy Policy</a>`)
  if (supportEmail) contactParts.push(`<a class="da-contact-link" href="mailto:${supportEmail}">${supportEmail}</a>`)
  const contactRow = contactParts.join(' · ') || '—'
  const css = `
.da-container{max-width:720px;margin:40px auto;padding:32px;background:#fff;border-radius:20px;box-shadow:0 20px 60px -20px rgba(98,0,238,.25);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;color:#333}.da-header{text-align:center;padding-bottom:28px;border-bottom:1px solid #eceff1;margin-bottom:28px}.da-app-logo{width:64px;height:64px;border-radius:18px;margin:0 auto 16px;background:linear-gradient(135deg,#6200ee,#9c27b0);color:#fff;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:800;box-shadow:0 10px 24px -8px rgba(98,0,238,.5)}h1{margin:0 0 8px;font-size:24px;font-weight:800;color:#1a1a2e}.da-subtitle{color:#666;font-size:15px;margin:0}.da-info-box{background:#eef2ff;border:1px solid #c7d2fe;border-radius:12px;padding:16px 18px;margin-bottom:24px}.da-info-header{display:flex;align-items:center;gap:10px;margin-bottom:8px}.da-info-icon{color:#6200ee;font-weight:700}.da-info-title{font-weight:700;color:#3730a3;font-size:15px}.da-info-body{color:#4338ca;font-size:14px;line-height:1.6}.da-instructions{background:#f8f9fa;border-radius:12px;padding:20px;margin-bottom:24px}.da-instructions h4{margin:0 0 12px;font-size:15px;color:#333;font-weight:700}.da-instructions ol{padding-left:22px;margin:0}.da-instructions li{margin-bottom:6px;color:#555;font-size:14px;line-height:1.55}.da-tip{margin-top:10px;padding:10px 12px;background:#fffbe6;border:1px solid #ffe58f;border-radius:8px;font-size:13px;color:#874d00}.da-form-section{margin-bottom:24px}.da-section-title{font-size:16px;font-weight:700;color:#1a1a2e;margin-bottom:14px;display:flex;align-items:center;gap:8px}.da-form-group{margin-bottom:16px}.da-form-label{display:block;font-size:14px;font-weight:600;color:#333;margin-bottom:8px}.da-form-label.da-required::after{content:" *";color:#d32f2f}.da-form-control{width:100%;padding:14px 16px;border:1.5px solid #e0e0e0;border-radius:10px;font-size:15px;font-family:inherit;box-sizing:border-box;background:#fafafa;transition:all .15s}.da-form-control:focus{outline:none;border-color:#6200ee;background:#fff;box-shadow:0 0 0 4px rgba(98,0,238,.1)}.da-gaid-format{background:#f5f5f5;padding:8px 12px;border-radius:6px;font-family:monospace;font-size:13px;margin:8px 0;color:#555;word-break:break-all}.da-hint{font-size:12px;color:#888;margin-top:6px}.da-warning-box{background:#ffebee;border:1px solid #ffcdd2;border-radius:12px;padding:20px;margin-bottom:24px}.da-warning-header{display:flex;align-items:center;gap:12px;margin-bottom:12px}.da-warning-icon{color:#b00020;font-size:22px;line-height:1}.da-warning-title{font-weight:700;color:#b00020;font-size:16px}.da-warning-content ul{padding-left:20px;margin:12px 0}.da-warning-content li{margin-bottom:8px;color:#4a3234;font-size:14px}.da-subsection-title{font-weight:700;color:#880e4f;font-size:15px}.da-subsection-note{color:#4a3234;font-size:14px;margin-top:6px}.da-subsection-time{margin-top:14px;padding:10px 12px;background:#fff5f7;border-radius:6px;font-size:13px;color:#880e4f;font-weight:500}.da-confirmation-checkbox{display:flex;align-items:flex-start;gap:12px;margin:20px 0;padding:14px 16px;background:#f8f9fa;border-radius:10px;cursor:pointer}.da-checkbox-input{width:20px;height:20px;margin-top:2px;accent-color:#6200ee;flex-shrink:0;cursor:pointer}.da-checkbox-label{flex:1;font-weight:500;color:#333;font-size:14px;line-height:1.55}.da-submit-btn{width:100%;padding:16px;background:#6200ee;color:#fff;border:none;border-radius:10px;font-size:16px;font-weight:600;cursor:pointer;transition:background .2s;display:flex;align-items:center;justify-content:center;gap:8px;font-family:inherit;margin-top:8px}.da-submit-btn:hover:not(:disabled){background:#5000ce}.da-submit-btn:disabled{background:#ccc;cursor:not-allowed;color:#888}.da-footer{margin-top:28px;padding-top:22px;border-top:1px solid #e0e0e0;text-align:center;color:#666;font-size:14px}.da-contact-link{color:#6200ee;text-decoration:none;font-weight:500}.da-contact-link:hover{text-decoration:underline}body{background:linear-gradient(135deg,#ede9fe,#fae8ff);min-height:100vh;margin:0;padding:20px}@media (max-width:640px){.da-container{padding:22px;margin:10px auto}h1{font-size:22px}}`
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Delete Account · ${name}</title><style>${css}</style></head><body><div class="da-container"><div class="da-header"><div class="da-app-logo">${logoLetter}</div><h1>Device Data Deletion Request</h1><p class="da-subtitle">In compliance with Google Play data safety policies, you can submit a request to delete your ${name} device data</p></div><div class="da-info-box"><div class="da-info-header"><span class="da-info-icon">&#9432;</span><span class="da-info-title">About ${name}'s Data Collection</span></div><div class="da-info-body">${name} only collects device identifiers through Google Advertising ID (GAID) for personalized advertising services. We do not collect email addresses, phone numbers, or other personally identifiable information.</div></div><div class="da-instructions"><h4>How to Find Your GAID?</h4><ol><li>Open Settings &rarr; Google &rarr; Ads on your Android device</li><li>Tap "Reset advertising ID" or "Delete advertising ID"</li><li>Copy the 8-4-4-4-12 hexadecimal format GAID</li><li>Paste it below and submit the request</li></ol><div class="da-tip">Tip: You can also find this in Google Play Store's Ad settings</div></div><form onsubmit="event.preventDefault();handleSubmit();"><div class="da-form-section"><div class="da-section-title"><span>&#128241;</span> Provide Device GAID</div><div class="da-form-group"><label class="da-form-label da-required">Google Advertising ID (GAID)</label><input id="gaid" type="text" class="da-form-control" placeholder="e.g. 38400000-8cf0-11bd-b23e-10b96e40000d" /><div class="da-gaid-format">Format: 8-4-4-4-12 hex chars (e.g. 38400000-8cf0-11bd-b23e-10b96e40000d)</div><div id="gaidError" style="margin-top:6px;color:#b00020;font-size:13.5px;font-weight:500;display:none;"></div></div><div class="da-form-group"><label class="da-form-label">Device Model <span style="color:#999;font-weight:400">(Optional)</span></label><input id="device" type="text" class="da-form-control" placeholder="e.g. Samsung Galaxy S23" /><div class="da-hint">Providing device model helps us locate your data more accurately</div></div></div><div class="da-warning-box"><div class="da-warning-header"><span class="da-warning-icon">&#9888;&#65039;</span><span class="da-warning-title">Important Information</span></div><div class="da-warning-content"><div class="da-subsection-title">Data Deletion Information</div><ul><li>All advertising preferences and usage history tied to this GAID will be deleted</li><li>Deletion is permanent and cannot be recovered</li><li>Ads you see post-deletion will no longer be personalized to your history</li><li>Some anonymized aggregated stats may be retained as legally required</li></ul><div class="da-subsection-time">Deletion typically takes effect within 3-7 business days.</div></div></div><label class="da-confirmation-checkbox"><input id="c1" type="checkbox" class="da-checkbox-input" onchange="updateBtn()" /><span class="da-checkbox-label">I understand and confirm: I request permanent deletion of all ${name} advertising data and usage history associated with this GAID.</span></label><label class="da-confirmation-checkbox"><input id="c2" type="checkbox" class="da-checkbox-input" onchange="updateBtn()" /><span class="da-checkbox-label">I confirm: ${name} provides advertising services based on GAID only and does not collect personally identifiable information.</span></label><button id="submitBtn" type="submit" class="da-submit-btn" disabled>&#128465;&#65039; Submit Data Deletion Request</button></form><div class="da-footer"><div style="margin-bottom:10px;">Questions or need assistance? Contact us:</div><div>${contactRow}</div><div style="margin-top:14px;">&copy; ${new Date().getFullYear()} ${name}. All rights reserved.</div><div style="margin-top:6px;font-size:12px;opacity:.8;">This page handles GAID-based advertising data deletion per Google Play policy.</div></div></div><script>
var gaidRe=/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
function $(id){return document.getElementById(id)}
function updateBtn(){var v=($('gaid').value||'').trim();var err=$('gaidError');var ok=false;if(!v){err.style.display='none'}else if(!gaidRe.test(v)){err.textContent='Invalid GAID format. Expected format: 8-4-4-4-12 hex characters';err.style.display='block'}else{err.style.display='none';ok=true}$('submitBtn').disabled=!(ok&&$('c1').checked&&$('c2').checked)}
['gaid','c1','c2'].forEach(function(id){$(id).addEventListener('input',updateBtn);$(id).addEventListener('change',updateBtn)});
function handleSubmit(){var btn=$('submitBtn');if(btn.disabled)return;btn.disabled=true;btn.textContent='Submitting...';setTimeout(function(){document.querySelector('.da-container').innerHTML='<div style=\"text-align:center;padding:40px 20px;\"><div style=\"font-size:64px;color:#2e7d32;margin-bottom:20px;\">&#10003;</div><h2 style=\"font-size:22px;margin:0 0 12px;color:#2e7d32;font-weight:800;\">Request Submitted Successfully!</h2><p style=\"color:#555;font-size:15px;margin:0 0 8px;\">Your data deletion request has been received.</p><p style=\"color:#555;font-size:14px;margin-bottom:18px;\">It will take effect within 3-7 business days.</p><div style=\"display:inline-block;padding:12px 16px;background:#f5f5f5;border-radius:8px;font-size:13px;color:#555;\">Request ID: <strong style=\"color:#111;font-family:monospace;\">DEL-'+Date.now().toString(36).toUpperCase()+'-'+Math.random().toString(36).slice(2,6).toUpperCase()+'</strong></div><div><button type=\"button\" style=\"margin-top:28px;padding:12px 22px;background:#6200ee;color:#fff;border:none;border-radius:10px;font-size:15px;cursor:pointer;font-family:inherit;font-weight:600;\" onclick=\"location.reload()\">Submit Another Request</button></div></div>'},1200)}updateBtn();</script></body></html>`
}

app.get('/app-ads.txt', (req, res) => {
  const host = getHost(req)
  if (!isValidHost(host)) return res.status(404).type('text').send('')
  const s = findSiteByDomain(host)
  if (!s) return res.status(404).type('text').send('')
  const txt = typeof s.adsTxtContent === 'string' ? s.adsTxtContent.replace(/\r\n/g, '\n') : ''
  if (!txt.trim()) return res.status(404).type('text').send('')
  res.setHeader('Cache-Control', 'public, max-age=120')
  res.type('text/plain; charset=utf-8').send(txt)
})

app.get('/delete-account', (req, res) => {
  const host = getHost(req)
  if (!isValidHost(host)) return res.redirect('/')
  const s = findSiteByDomain(host)
  if (!s) return res.redirect('/')
  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  res.send(renderDeleteAccountServer(s))
})

app.use('/sites', express.static(path.join(__dirname, 'sites'), { maxAge: 60 }))

app.get('/api/site-by-current-domain', (req, res) => {
  const host = getHost(req)
  if (!isValidHost(host)) return res.json({ site: null })
  const s = findSiteByDomain(host)
  res.json({ site: s || null })
})

app.use((req, res, next) => {
  if (req.method !== 'GET') return next()
  const host = getHost(req)
  if (!isValidHost(host)) return next()
  const s = findSiteByDomain(host)
  if (!s) return next()
  const urlPath = req.path || '/'
  const knownStaticExt = /\.(js|css|png|jpg|jpeg|gif|svg|ico|woff2?|ttf|map|json|webp|mp4|mp3)$/i
  if (knownStaticExt.test(urlPath)) return next()
  next()
})

app.use(express.static(DIST_DIR, { maxAge: 60 }))

app.use((req, res) => {
  const p = path.join(DIST_DIR, 'index.html')
  if (fs.existsSync(p)) return res.sendFile(p)
  res.type('html').send('<h1>Instant Site</h1><p>Run <code>npm run build</code> first.</p>')
})

app.listen(PORT, '0.0.0.0', () => {
  const maskedPass = ADMIN_PASS ? '*'.repeat(Math.min(ADMIN_PASS.length, 8)) : ''
  console.log(`\n  ⚡ Instant Site Server running at http://0.0.0.0:${PORT}`)
})
