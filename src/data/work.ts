export type Accent = 'volt' | 'ice' | 'ember' | 'heat'

export type Work = {
  id: string
  index: string
  name: string
  kicker: string
  status: string
  accent: Accent
  href?: string
  hrefLabel?: string
  playHref?: string
  screenshot?: string
  lede: string
  facts: string[]
}

export const works: Work[] = [
  {
    id: 'quotidian',
    index: '01',
    name: 'Quotidian',
    kicker: 'Daily games',
    status: 'App Store',
    accent: 'ember',
    href: 'https://apps.apple.com/us/app/quotidian-games/id6823852813',
    hrefLabel: 'App Store',
    screenshot: '/shots/quotidian.jpg',
    lede: 'An iOS app for sharing daily puzzle scores. Share Wordle, Connections or any of 13 other games to Quotidian, and your friends see it on one feed with per-game standings, stats and custom avatars.',
    facts: ['SwiftUI', 'Supabase', 'Postgres RLS', 'Share Extension'],
  },
  {
    id: 'beers',
    index: '02',
    name: '1 Million Beers',
    kicker: 'Group tally',
    status: 'Live',
    accent: 'ice',
    playHref: 'https://onemillionbeers.onrender.com/',
    screenshot: '/shots/beers.jpg',
    href: 'https://onemillionbeers.onrender.com/',
    hrefLabel: 'Open',
    lede: 'A dashboard for an iMessage group counting its way to one million beers, with the running total, rankings and pace.',
    facts: ['React', 'Node', 'SQLite', 'iMessage'],
  },
  {
    id: 'citysnipe',
    index: '03',
    name: 'CitySnipe',
    kicker: 'Geo game',
    status: 'Playable',
    accent: 'ember',
    playHref: 'https://citytap.onrender.com',
    screenshot: '/shots/citysnipe.jpg',
    href: 'https://github.com/207/cityTap',
    hrefLabel: 'Source',
    lede: 'A pin drops on a globe and you name the nearest city. Daily challenges at three difficulty levels let you compete with friends.',
    facts: ['React', 'Mapbox', '3D globe'],
  },
  {
    id: 'buzzbowl',
    index: '04',
    name: 'BuzzBowl',
    kicker: 'Quiz bowl',
    status: 'Playable',
    accent: 'heat',
    playHref: 'https://buzzbowl.onrender.com',
    screenshot: '/shots/buzzbowl.jpg',
    href: 'https://github.com/207/BuzzBowl',
    hrefLabel: 'Source',
    lede: 'A quiz bowl party game. The host puts questions on a TV, players buzz in from their phones, and live Socket.io rooms keep every buzz in sync.',
    facts: ['React', 'Node', 'Socket.io'],
  },
  // BirdsEye stays out until the feeder is further along.
  // {
  //   id: 'birdseye',
  //   name: 'BirdsEye',
  //   kicker: 'Bird feeder',
  //   status: 'WIP',
  //   accent: 'ice',
  //   lede: 'Local Bird Buddy clone. Feeder cam and species IDs on your machine.',
  //   facts: ['Local', 'Camera', 'WIP'],
  // },
]
