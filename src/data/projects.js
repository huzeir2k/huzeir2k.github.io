import eastStarHome from '../assets/projects/east-star-home.webp'
import eastStarPractice from '../assets/projects/east-star-practice.webp'
import eastStarResult from '../assets/projects/east-star-mock-result.webp'
import ctpatSignoff from '../assets/projects/ctpat-signoff.webp'
import ctpatOffline from '../assets/projects/ctpat-offline.webp'
import ctpatSaved from '../assets/projects/ctpat-saved.webp'
import ctpatSent from '../assets/projects/ctpat-sent.webp'
import ctpatVideo from '../assets/projects/ctpat-offline.mp4'
import enciklopedijaHome from '../assets/projects/enciklopedija-home.webp'
import enciklopedijaPerson from '../assets/projects/enciklopedija-person.webp'
import groupsplitAdd from '../assets/projects/groupsplit-add.webp'
import groupsplitBalances from '../assets/projects/groupsplit-balances.webp'
import groupsplitSettle from '../assets/projects/groupsplit-settle.webp'
import istanbulHome from '../assets/projects/istanbul-home.webp'
import istanbulShelves from '../assets/projects/istanbul-shelves.webp'

const github = (repo) => `https://github.com/huzeir2k/${repo}`

// To add screenshots to a project, import them above and list them under `images`.
// Optional: `video` plays before the images, `attachment` is one wide picture under the
// text, `demo` is a path in `public` that visitors can open.
export const projects = [
  {
    id: 'ctpat',
    name: 'CTPAT Inspection',
    line: 'Truck and trailer security inspections that survive a dead zone.',
    kinds: ['Mobile', 'Backend'],
    purpose:
      'Inspectors fill in one of five official forms, sign it on the phone and get the finished PDF, ready to email.',
    part: 'Sole developer. I designed the screens, built the app and its API, and wrote the browser tests.',
    notes: [
      'An inspection submitted without signal waits in an outbox on the phone and sends itself when the connection returns.',
      'Every submission carries a key, so a retry never files the same inspection twice.',
      'Browser tests run the real app against the real API and read the PDF it produces.',
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'Express', 'MongoDB', 'Supabase'],
    source: github('ctpat-inspection-app'),
    images: [
      { src: ctpatOffline, width: 600, height: 1200, alt: 'CTPAT home screen with no connection and one inspection waiting to send' },
      { src: ctpatSent, width: 600, height: 1200, alt: 'Inspection history after the signal returned, with the inspection uploaded' },
    ],
    video: {
      src: ctpatVideo,
      poster: ctpatSaved,
      width: 600,
      height: 1200,
      label: 'Recording of the app, 22 seconds, no sound: an inspection is submitted offline, saved on the device, then sent when the signal returns',
    },
    caption: 'Play the recording to see an inspection saved offline, then sent. Real app, sample data.',
    attachment: { src: ctpatSignoff, width: 860, height: 300, alt: 'Sign-off section of a generated inspection PDF, filled in with sample data and two signatures' },
  },
  {
    id: 'east-star',
    name: 'East Star G1 Practice',
    line: 'Practice for Ontario’s G1 test, with a coach that answers from the handbook.',
    kinds: ['Mobile', 'AI'],
    purpose:
      'Students of East Star Driving School drill road signs and rules, take a mock test, and ask the AI coach about the driver’s handbook.',
    part: 'Sole developer. I built the Flutter app, the coach’s server and the handbook search behind it.',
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
    id: 'groupsplit',
    name: 'GroupSplit',
    line: 'Works out who owes whom, with no account needed.',
    kinds: ['Mobile'],
    purpose: 'Splits shared expenses equally, by amount or by percentage, and suggests the payments that settle up.',
    part: 'Sole developer. I built the app, the balance calculations and the optional server for shared groups.',
    notes: [
      'Works fully offline. Sharing a group so everyone can edit it is optional.',
      'Server rules are tested against an in-memory Postgres.',
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'Supabase'],
    source: github('groupsplit-app'),
    images: [
      { src: groupsplitBalances, width: 600, height: 1200, alt: 'GroupSplit dashboard with the total spent and what each member owes' },
      { src: groupsplitSettle, width: 600, height: 1200, alt: 'Suggested payments that settle the group' },
      { src: groupsplitAdd, width: 600, height: 1200, alt: 'Adding an expense, split equally between four people' },
    ],
    demo: 'demos/groupsplit/',
  },
  {
    id: 'enciklopedija',
    name: 'Kurpejovica Enciklopedija',
    line: 'A private family wiki in nine languages.',
    kinds: ['Web'],
    purpose:
      'A page for every person in the family, with biography, photos and relatives, plus articles about the family.',
    part: 'Sole developer. I built the site, the API, the database and the Docker setup.',
    notes: [
      'Viewers read, editors manage people and photos, admins write biographies and translations.',
      'Page history and references work the way they do on a classic wiki.',
      'Nobody without an account sees more than the login page.',
    ],
    stack: ['Vue', 'Express', 'PostgreSQL', 'Docker'],
    source: github('kurpejovica-enciklopedija'),
    images: [
      { src: enciklopedijaPerson, width: 1280, height: 800, alt: 'A person’s page with biography, contents list and relatives, filled with invented sample data' },
    ],
    caption: 'Shown with invented people. The real one is private.',
    attachment: { src: enciklopedijaHome, width: 1280, height: 429, alt: 'The wiki’s main page with a featured person and recent changes, filled with invented sample data' },
  },
  {
    id: 'istanbul',
    name: 'Istanbul Gourmet Market',
    line: 'The website of a Turkish and Balkan grocery in Windsor, in four languages.',
    kinds: ['Web'],
    purpose: 'Shows what the store carries, tells its story, and gets people there or on the phone.',
    part: 'Sole developer. I built the storefront pages and the Laravel backend.',
    notes: [
      'The shelves and their departments come from the store’s own product API.',
      'Every page reads in English, French, Turkish or Bosnian.',
      'The bazaar arch moves with GSAP, and holds still for visitors who prefer less motion.',
    ],
    stack: ['Laravel', 'PHP', 'Vue', 'GSAP'],
    source: github('istanbul-gourmet-website'),
    images: [
      { src: istanbulHome, width: 1280, height: 800, alt: 'Istanbul Gourmet Market home page, with a patterned bazaar arch looking out on the Bosphorus' },
    ],
    attachment: { src: istanbulShelves, width: 1280, height: 505, alt: 'The shelves page, with each product drawn inside a coloured arch and buttons for each department' },
  },
  {
    id: 'pricematch',
    name: 'PriceMatch',
    line: 'The API for a grocery deals app, with coupons that save to a phone’s wallet.',
    kinds: ['Backend'],
    purpose:
      'Collects grocery deals, finds the ones close to the shopper, and turns coupons into Apple and Google Wallet passes.',
    part: 'Sole developer. The API and its tests are written. The phone app that will use it is not built yet.',
    notes: [
      'Each store is an adapter, so a new chain plugs in without touching the rest. Food Basics came first.',
      'The scraper reads both web pages and PDF flyers, and throttles itself.',
      'Coupon codes are hashed, and redemptions are counted per user.',
    ],
    stack: ['Node.js', 'Express', 'MongoDB', 'Jest'],
    source: github('pricematch-app'),
    images: [],
  },
  {
    id: 'radar',
    name: 'Sonar Radar Emulator',
    line: 'Live aircraft near you, on a sweeping radar screen.',
    kinds: ['Desktop'],
    purpose: 'Plots real aircraft around your location, with callsign, altitude, speed and heading on hover.',
    part: 'Sole developer.',
    notes: ['Range and sweep speed are adjustable, from a default of 100 nautical miles.'],
    stack: ['Python', 'PyQt6'],
    source: github('sonar-radar-emulator'),
    images: [],
  },
]

export const kinds = ['Mobile', 'Web', 'AI', 'Backend', 'Desktop']
export const byId = (id) => projects.find((p) => p.id === id)

// The About checklist. Every tick is backed by a public repository.
export const skills = [
  ['React Native and Expo', ['ctpat', 'groupsplit']],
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
