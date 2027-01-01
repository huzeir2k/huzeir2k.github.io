import eastStarHome from '../assets/projects/east-star-home.webp'
import eastStarPractice from '../assets/projects/east-star-practice.webp'
import eastStarResult from '../assets/projects/east-star-mock-result.webp'
import ctpatSignoff from '../assets/projects/ctpat-signoff.webp'

const github = (repo) => `https://github.com/huzeir2k/${repo}`

// To add screenshots to a project, import them above and list them under `images`.
export const projects = [
  {
    id: 'ctpat',
    name: 'CTPAT Inspection',
    line: 'Truck and trailer security inspections that survive a dead zone.',
    kinds: ['Mobile'],
    purpose:
      'Inspectors fill in one of five official forms, sign it on the phone and get the finished PDF, ready to email.',
    notes: [
      'An inspection submitted without signal waits in an outbox on the phone and sends itself when the connection returns.',
      'Every submission carries a key, so a retry never files the same inspection twice.',
      'Browser tests run the real app against the real API and read the PDF it produces.',
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'Express', 'MongoDB', 'Supabase'],
    source: github('ctpat-inspection-app'),
    images: [
      { src: ctpatSignoff, width: 860, height: 300, alt: 'Sign-off section of a generated inspection PDF, filled in with sample data and two signatures' },
    ],
  },
  {
    id: 'east-star',
    name: 'East Star G1 Practice',
    line: 'Practice for Ontario’s G1 test, with a coach that answers from the handbook.',
    kinds: ['Mobile', 'AI'],
    purpose:
      'Students of East Star Driving School drill road signs and rules, take a mock test, and ask the AI coach about the driver’s handbook.',
    notes: [
      'The coach finds the closest handbook passages first, and the model is told to answer only from those.',
      'It replies in the language the student writes in.',
      'Missed questions collect into their own quiz until the student gets them right.',
    ],
    stack: ['Flutter', 'Dart', 'Gemini API', 'Retrieval (RAG)'],
    source: github('east-star-g1-test-app'),
    images: [
      { src: eastStarHome, width: 540, height: 1169, alt: 'East Star home screen with the mock G1 test and practice topics' },
      { src: eastStarPractice, width: 540, height: 960, alt: 'A practice question showing a wrong answer, the right one and the reason' },
      { src: eastStarResult, width: 540, height: 960, alt: 'Mock test result with a score for each section' },
    ],
  },
  {
    id: 'pricematch',
    name: 'PriceMatch',
    line: 'Grocery deals near you, saved as coupons in your phone’s wallet.',
    kinds: ['Mobile'],
    purpose:
      'Collects grocery deals, shows the ones close to the shopper, and turns coupons into Apple and Google Wallet passes.',
    notes: [
      'Each store is an adapter, so a new chain plugs in without touching the rest. Food Basics came first.',
      'The scraper reads both web pages and PDF flyers, and throttles itself.',
      'Coupon codes are hashed, and redemptions are counted per user.',
    ],
    stack: ['React Native', 'Expo', 'Node.js', 'Express', 'MongoDB', 'Jest'],
    source: github('pricematch-app'),
    images: [],
  },
  {
    id: 'enciklopedija',
    name: 'Kurpejovica Enciklopedija',
    line: 'A private family wiki in nine languages.',
    kinds: ['Web'],
    purpose:
      'A page for every person in the family, with biography, photos and relatives, plus articles about the family.',
    notes: [
      'Viewers read, editors manage people and photos, admins write biographies and translations.',
      'Page history and references work the way they do on a classic wiki.',
      'Nobody without an account sees more than the login page.',
    ],
    stack: ['Vue', 'Express', 'PostgreSQL', 'Docker'],
    source: github('kurpejovica-enciklopedija'),
    images: [],
  },
  {
    id: 'istanbul',
    name: 'Istanbul Gourmet Market',
    line: 'The website of a Turkish specialty food store.',
    kinds: ['Web'],
    purpose: 'Presents the store and its products, both imported from Turkey and sourced locally.',
    notes: ['Vue components handle the shop, product and contact pages on a Laravel backend.'],
    stack: ['Laravel', 'PHP', 'Vue'],
    source: github('istanbul-gourmet-website'),
    images: [],
  },
  {
    id: 'groupsplit',
    name: 'GroupSplit',
    line: 'Works out who owes whom, with no account needed.',
    kinds: ['Mobile'],
    purpose: 'Splits shared expenses equally, by amount or by percentage, and suggests the payments that settle up.',
    notes: [
      'Works fully offline. Sharing a group so everyone can edit it is optional.',
      'Server rules are tested against an in-memory Postgres.',
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'Supabase'],
    source: github('groupsplit-app'),
    images: [],
  },
  {
    id: 'radar',
    name: 'Sonar Radar Emulator',
    line: 'Live aircraft near you, on a sweeping radar screen.',
    kinds: ['Desktop'],
    purpose: 'Plots real aircraft around your location, with callsign, altitude, speed and heading on hover.',
    notes: ['Range and sweep speed are adjustable, from a default of 100 nautical miles.'],
    stack: ['Python', 'PyQt6'],
    source: github('sonar-radar-emulator'),
    images: [],
  },
]

export const kinds = ['Mobile', 'Web', 'AI', 'Desktop']
export const byId = (id) => projects.find((p) => p.id === id)

// The About checklist. Every tick is backed by a public repository.
export const skills = [
  ['React Native and Expo', ['ctpat', 'pricematch', 'groupsplit']],
  ['Flutter and Dart', ['east-star']],
  ['TypeScript', ['ctpat', 'groupsplit']],
  ['Vue', ['enciklopedija', 'istanbul']],
  ['Express', ['ctpat', 'pricematch', 'enciklopedija']],
  ['Laravel and PHP', ['istanbul']],
  ['MongoDB', ['ctpat', 'pricematch']],
  ['PostgreSQL', ['enciklopedija', 'groupsplit']],
  ['AI retrieval (RAG)', ['east-star']],
  ['Works offline', ['ctpat', 'east-star', 'groupsplit']],
  ['Python', ['radar']],
]
