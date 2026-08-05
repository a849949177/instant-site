import type { GeneratedContent } from '@/types'

const TAGLINES = [
  'Stream 10,000+ Hit Short Dramas',
  'Where Stories Come Alive in Minutes',
  'Binge-Worthy Dramas, Anytime Anywhere',
  'Your Pocket-Sized Entertainment Hub',
  'One Episode a Minute, Joy Nonstop',
  'Unlimited Short Dramas, Zero Limits',
  'Premium Dramas. Free to Watch Forever.',
  'The Ultimate Short Drama Experience'
]

const DESCRIPTIONS = [
  'Discover thousands of viral short dramas across every genre — urban romance, costume fantasy, sweet love stories, thrilling revenge plots, mysteries and more. Fresh episodes daily, HD streaming, ultra-smooth playback, and smart recommendations tailored for you.',
  'Your go-to app for addictive short dramas. From billionaire CEOs and reborn queens to heroic comebacks and nail-biting crime thrillers — if it\'s trending, it\'s here. 100% free to stream with instant loading.',
  'A handpicked universe of top-rated mini series. Watch on any device, save your favorites, download for offline, and enjoy premium quality, zero lag playback. The best stories now fit your lifestyle.'
]

const HIGHLIGHTS_POOL = [
  '10,000+ Shows: Massive library of curated short dramas',
  'Daily Drops: Fresh trending episodes every single day',
  'HD Quality: Crystal-clear 1080p streaming always',
  'Offline Mode: Download and watch anywhere, no Wi-Fi needed',
  'Smart Picks: AI-powered recommendations you\'ll actually love',
  'Instant Play: Zero buffering, lightning-fast load times',
  'All Devices: Seamless sync across phone, tablet and TV',
  '100% Free: All premium shows unlocked — no paywall'
]

const TESTIMONIALS_POOL = [
  { name: 'Jessica W.', text: 'I\'m officially addicted! I watch 3-4 episodes every day on my commute. The recommendations are on point — I haven\'t found a dud yet!' },
  { name: 'Michael T.', text: 'As a serious short-drama fan, this app beats every other one hands down. More shows, faster updates, and zero annoying pop-up ads. Perfect!' },
  { name: 'Sophia L.', text: 'The video quality is insane and it plays so smoothly even on slow data. All my favorite costume series are here! I\'ve already recommended to 5 girlfriends.' },
  { name: 'David K.', text: 'Incredibly convenient! I finish a mini-series on my lunch break then pick up right where I left off at night. My new daily must-have app.' },
  { name: 'Emma R.', text: 'I thought I\'d run out of things to watch but nope — new dramas drop every single day. Everything is organized so nicely, finding my next binge is effortless.' },
  { name: 'James P.', text: 'Honestly the best short-drama app I\'ve tried. Fewer ads, way better player, and the cast quality is a cut above. Installed on my whole family\'s phones!' }
]

function pickRandom<T>(arr: T[], n: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, n)
}

function makeImageUrl(prompt: string, size: 'landscape_16_9' | 'portrait_4_3' | 'square' = 'landscape_16_9') {
  const encoded = encodeURIComponent(prompt)
  return `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encoded}&image_size=${size}`
}

export function generateContent(siteName: string): GeneratedContent {
  const tagline = TAGLINES[Math.floor(Math.random() * TAGLINES.length)]
  const description = DESCRIPTIONS_PREFIX[Math.floor(Math.random() * DESCRIPTIONS_PREFIX.length)]
  const highlights = pickRandom(HIGHLIGHTS_POOL, 4)
  const testimonials = pickRandom(TESTIMONIALS_POOL, 3)

  const posterPrompts = [
    `Short drama poster, modern urban romance, handsome CEO and beautiful woman, cinematic lighting, dramatic composition, movie poster style, photorealistic, 4k`,
    `Short drama poster, ancient Chinese costume romance, elegant prince and princess in hanfu, traditional palace background, beautiful colors, cinematic poster, photorealistic`,
    `Short drama poster, suspense thriller crime, detective in raincoat, dark moody atmosphere, neon city lights, cinematic poster style, photorealistic`,
    `Short drama poster, sweet youth romance, college couple, cherry blossoms spring, warm sunlight, dreamy pastel colors, movie poster, photorealistic`,
    `Short drama poster, family comeback revenge drama, powerful woman in suit, dramatic lighting, luxury mansion background, cinematic poster, photorealistic`,
    `Short drama poster, fantasy wuxia xianxia, immortal cultivator with sword, misty mountains, magical glowing effects, epic cinematic poster, photorealistic`
  ]

  const screenshotPrompts = [
    `mobile app screenshot showing short drama video player interface, modern UI design, dark theme, video playing, progress bar, buttons, clean interface`,
    `mobile app UI showing short drama category selection page, beautiful card layout with drama posters, modern colorful design, user profile top bar`,
    `mobile app homepage UI screenshot, personalized short drama recommendations, trending now section, banner carousel, elegant user interface`
  ]

  const dramaPosters = posterPrompts.map(p => makeImageUrl(p, 'portrait_4_3'))
  const dramaScreenshots = screenshotPrompts.map(p => makeImageUrl(p, 'portrait_4_3'))

  return {
    tagline: tagline,
    description,
    highlights,
    dramaPosters,
    dramaScreenshots,
    testimonials
  }
}

const DESCRIPTIONS_PREFIX = DESCRIPTIONS
