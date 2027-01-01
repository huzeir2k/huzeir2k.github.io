// Each page is one copy of a carbonless form set, and carries that copy's paper colour.
export const pages = [
  {
    path: '/',
    name: 'home',
    label: 'Home',
    copy: 'White',
    title: 'Huzeir Kurpejovic, React Native developer',
    description:
      'Huzeir Kurpejovic is a React Native mobile developer in Windsor, Ontario, building offline-first apps with Expo and TypeScript.',
  },
  {
    path: '/about',
    name: 'about',
    label: 'About',
    copy: 'Canary',
    title: 'About Huzeir Kurpejovic',
    description: 'Background, history, résumé and a checklist of skills matched to the projects that use them.',
  },
  {
    path: '/projects',
    name: 'projects',
    label: 'Projects',
    copy: 'Pink',
    title: 'Projects by Huzeir Kurpejovic',
    description: 'React Native, Flutter and web projects: what each one is for, how it works and what it is built with.',
  },
  {
    path: '/contact',
    name: 'contact',
    label: 'Contact',
    copy: 'Goldenrod',
    title: 'Contact Huzeir Kurpejovic',
    description: 'Email, LinkedIn, phone and WhatsApp for Huzeir Kurpejovic.',
  },
]

export const resume = `${import.meta.env?.BASE_URL ?? '/'}huzeir-kurpejovic-resume.pdf`
