// Everything the site says lives here. Edit text in this file; the layout updates itself.

export const site = {
  name: 'Harsimar Singh Toor',
  short: 'Simar',
  role: 'Full-Stack Developer',
  email: 'itsharsimartoor@gmail.com',
  location: 'Davao City, Philippines',
  github: 'https://github.com/HarsimarToor',
  linkedin: 'https://www.linkedin.com/in/simartoor',
  modeling: 'https://harsimar.vercel.app',
  resume: '/resume.pdf',
  status: 'Open to OJT · Summer 2027',
  tagline: 'I build web apps end to end, from the screens people touch to the database behind them.',
  description:
    'Harsimar Singh Toor (Simar), full-stack developer and Computer Science student at Ateneo de Davao University. Next.js, React, TypeScript, PostgreSQL and Supabase.',
};

export const roles = ['Full-stack developer.', 'Problem solver.', 'Hustler.', 'Travel enthusiast.'];

export const nav = [
  { label: 'About', href: '/#story' },
  { label: 'Projects', href: '/#work' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Achievements', href: '/#awards' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Contact', href: '/#contact' },
];

export const highlights = [
  { big: '2nd', small: ' / 20', text: 'Region XI IT Olympiad · Programming Contest' },
  { big: 'Fastest', accent: true, text: 'Fastest Solver award · same contest' },
  { big: '1st RU', text: 'Best Start-Up · LIFTOFF SBG Expo 2026' },
];

export const paths = [
  { k: 'A', title: "I'm hiring an intern or OJT trainee", cta: 'Experience, education & résumé →', href: '#experience' },
  { k: 'B', title: 'I need a website or app built', cta: "See what I've shipped →", href: '#work' },
  { k: 'C', title: 'Just looking around', cta: 'Get to know me →', href: '#story' },
];

export const about = {
  title: 'Based in Davao.',
  accent: 'Building for anywhere.',
  paragraphs: [
    "I'm Harsimar, though everyone calls me Simar. I'm a Computer Science student at Ateneo de Davao University, and I build web apps end to end: the interface people enjoy using, and the database, logins and emails that make it work. Two of them run my own fitness-coaching business.",
    'I care about the details people feel but rarely notice: an error that tells you exactly what went wrong, a button right where your thumb expects it, a page that loads before you blink. Modeling sharpened that eye. When presentation is part of the job, you learn that every detail counts.',
    "Away from the screen, I'm at the gym, planning the next trip, or switching between five languages in one conversation.",
  ],
  facts: [
    { label: 'Based in', value: 'Davao City, PH' },
    { label: 'Roots', value: 'Indian, born in the Philippines' },
    { label: 'Speaks', value: 'English, Hindi, Punjabi, Filipino, Bisaya' },
    { label: 'Off-screen', value: 'Gym · travel · modeling' },
  ],
};

export type Project = {
  n: string;
  name: string;
  line: string;
  tags: string;
  action: string;
  href: string;
  external?: boolean;
};

export const projects: Project[] = [
  {
    n: '01',
    name: 'Track It',
    line: 'Members-only fitness tracker for my coaching clients: food, AI label scan, workouts and progress, built solo',
    tags: 'Next.js · Drizzle · Gemini · 2026',
    action: 'Live site ↗',
    href: 'https://track-it-simar.netlify.app',
    external: true,
  },
  {
    n: '02',
    name: 'Fit with Simar',
    line: 'Coaching site where clients book sessions with automatic Google Meet links and email confirmations, built solo',
    tags: 'Next.js · Supabase · Better Auth · 2026',
    action: 'Live site ↗',
    href: 'https://fit-with-simar.vercel.app',
    external: true,
  },
  {
    n: '03',
    name: 'Aral',
    line: 'AI study planner, built solo · 1st Runner-Up, Best Start-Up',
    tags: 'Next.js · Gemini · 2026',
    action: 'Live site ↗',
    href: 'https://aral-all-in-one.vercel.app/',
    external: true,
  },
  {
    n: '04',
    name: 'BoltSync',
    line: 'Took a hardware store off pen and paper: POS, inventory & suppliers · frontend + testing, team of 7',
    tags: 'Next.js · NestJS · Playwright · 2026',
    action: 'Case study →',
    href: '/projects/boltsync',
  },
  {
    n: '05',
    name: 'Compatibility Matcher',
    line: 'Matchmaking with linear algebra written from scratch',
    tags: 'Python · 2026',
    action: 'GitHub ↗',
    href: 'https://github.com/HarsimarToor/compatibility-matcher',
    external: true,
  },
  {
    n: '06',
    name: 'Modeling Portfolio',
    line: 'Fast, image-heavy site for my modeling work',
    tags: 'Next.js · Vercel',
    action: 'Live site ↗',
    href: 'https://harsimar.vercel.app',
    external: true,
  },
];

export const experience = [
  {
    meta: 'Education · 2024 – present',
    title: 'BS Computer Science',
    text: 'Ateneo de Davao University · third-year student, Davao City · graduating 2028',
  },
  {
    meta: 'Business · 2026 – present',
    title: 'Fitness Coach & Developer',
    text: 'Coach clients 1-on-1 through Fit with Simar, on a booking site and tracker app I built and run myself.',
    link: { label: 'fit-with-simar.vercel.app →', href: 'https://fit-with-simar.vercel.app' },
  },
  {
    meta: 'Freelance',
    title: 'Freelance Model',
    text: 'Shoots for clients and brands, managed through my own portfolio site.',
    link: { label: 'harsimar.vercel.app →', href: 'https://harsimar.vercel.app' },
  },
];

export const wins = [
  {
    title: '1st Runner-Up & Fastest Solver',
    text: 'Computer Programming Competition, region-wide IT Olympiad · CHED & CDITE Region XI · Ateneo de Davao University · Oct 16, 2026',
    image: '/images/it-olympiad.jpg',
    alt: 'Simar with his two teammates holding their certificates and medals at the IT Olympiad',
    tag: 'img · it-olympiad-2026.jpg',
    position: 'center 38%',
    thumbs: [
      { src: '/images/cert-1st-runner-up.jpg', alt: 'Certificate: 1st Runner-Up', label: '1st Runner-Up' },
      { src: '/images/cert-fastest-solver.jpg', alt: 'Certificate: Fastest Solver', label: 'Fastest Solver' },
      { src: '/images/it-olympiad-group.jpg', alt: 'The team with the IT Olympiad organizers', label: 'With the organizers' },
    ],
  },
  {
    title: '1st Runner-Up, Best Start-Up',
    text: 'LIFTOFF: The SBG Expo 2026 · Ateneo Start-up Hub · Ateneo de Davao University · Nov 13, 2026 · for Aral',
    image: '/images/sbg-expo.jpg',
    alt: 'Simar and teammates at the Aral booth with the Aral poster',
    tag: 'img · liftoff-sbg-expo.jpg',
    position: 'center 40%',
    thumbs: [
      { src: '/images/sbg-expo-team.jpg', alt: 'The Aral team at the expo booth', label: 'The Aral team' },
      // Add your certificate photo to /public/images and replace null below, e.g.
      // { src: '/images/cert-sbg-expo.jpg', alt: 'Certificate: Best Start-Up', label: 'Certificate' },
      null,
    ],
    demo: 'https://aral-all-in-one.vercel.app/',
  },
];

export const skills = [
  { label: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'shadcn/ui', 'HTML', 'CSS'] },
  { label: 'Backend', items: ['NestJS', 'Node.js', 'PostgreSQL', 'Supabase', 'Drizzle', 'Prisma', 'Better Auth', 'REST APIs', 'Resend', 'Gemini API'] },
  { label: 'Testing', items: ['Playwright', 'Manual QA', 'Unit testing'] },
  { label: 'Tools', items: ['Git', 'GitHub', 'pnpm', 'Docker', 'Vercel', 'Netlify', 'Swagger'] },
  { label: 'Languages', items: ['Java', 'C++', 'Python'] },
];

export const boltsync = {
  title: 'BoltSync',
  lede: 'Taking a Davao hardware store off pen and paper,',
  ledeAccent: 'one screen at a time.',
  meta: [
    { label: 'Client', value: 'Chris Unli Bolts and Nuts Center Inc.' },
    { label: 'My role', value: 'Frontend developer & QA' },
    { label: 'Team', value: '7 developers · Software Engineering, AdDU' },
    { label: 'Status', value: 'Being prepared for the client' },
  ],
  problem:
    'The owner ran the whole shop by hand. Every sale, stock count and order went into a physical notebook, and reordering came down to gut feeling. With more than 8,000 items across hundreds of categories, things slipped through.',
  pains: [
    'Lost track of inventory, so stock ran out without warning',
    'Sales logged by hand, with no way to see what actually sells',
    'Suppliers, deliveries and expenses tracked in memory and paper',
  ],
  modules: [
    { title: 'Point of sale', text: 'Category tiles and SKU search, retail and wholesale pricing, and keyboard shortcuts for fast checkout.', src: '/images/boltsync-pos.jpg', alt: 'POS terminal screen' },
    { title: 'Products & inventory', text: 'Specs, stock levels, low-stock flags and alternate units like boxes and sacks for every item.', src: '/images/boltsync-products.jpg', alt: 'Products list with specifications and stock' },
    { title: 'Suppliers & purchasing', text: 'Supplier profiles, lead times and status, feeding purchase orders and deliveries.', src: '/images/boltsync-suppliers.jpg', alt: 'Suppliers list with lead times' },
    { title: 'Executive analytics', text: 'Revenue, profit, operating expenses and receivables in one dashboard for the owner.', src: '/images/boltsync-analytics.jpg', alt: 'Analytics dashboard with KPI cards and chart' },
    { title: 'Expenses', text: 'Every operating cost logged by category, payment method and staff member.', src: '/images/boltsync-expenses.jpg', alt: 'Expense history table' },
  ],
  role: [
    { tag: 'frontend', title: 'Almost every screen', text: 'Built and refined the interface across nearly every page in Next.js and shadcn/ui, applying HCI principles so counter staff can sell fast without mistakes.' },
    { tag: 'ux', title: 'Errors that explain themselves', text: 'Every failed action shows a clear banner that says what went wrong and what to do next, instead of failing silently.' },
    { tag: 'qa', title: 'Manual + Playwright testing', text: 'Tested sales, inventory and procurement flows by hand, then wrote automated end-to-end tests with Playwright to catch regressions before client reviews.' },
  ],
  stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'NestJS', 'PostgreSQL', 'Prisma', 'Docker', 'JWT + roles', 'Playwright'],
  numbers: [
    { big: '8,000+', text: 'products organized' },
    { big: '6', text: 'connected modules' },
    { big: '4', text: 'payment methods: cash, GCash, bank, credit', accent: true },
    { big: '0', text: 'notebooks needed' },
  ],
};
