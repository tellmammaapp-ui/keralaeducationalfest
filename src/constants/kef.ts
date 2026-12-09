export const KEF_TICKETS_URL = 'https://keralastartupfest.com/tickets' as const

/**
 * Confirmed Kerala Startup Fest Edition 02 / Kerala Education Fest opening date & time:
 * January 6, 2027 at 09:00 AM IST (+05:30).
 */
export const KEF_EVENT_START_ISO = '2027-01-06T09:00:00+05:30' as const

export type KefPage = 'home' | 'about' | 'why' | 'contact' | 'register'

export const KEF_PALETTE = {
  paddyGreen: '#03943D',
  lateriteRed: '#EA3C3D',
  turmericYellow: '#FEB447',
  backwaterBlue: '#0476BF',
  paper: '#F5F4F0',
  white: '#FFFFFF',
  ink: '#141414',
  charcoal: '#383838',
} as const

export interface NavItem {
  id: KefPage
  label: string
  href: string
}

/**
 * Exactly five primary navigation tabs:
 * Home | About Us | Why Education Fest? | Contact Us | Register
 * Register opens the Entry Notice page before ticketing.
 */
export const KEF_NAV_ITEMS: readonly NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'why', label: 'Why Education Fest?', href: '#why' },
  { id: 'contact', label: 'Contact Us', href: '#contact' },
  { id: 'register', label: 'Register', href: KEF_TICKETS_URL },
] as const

export const KEF_HERO_CONTENT = {
  headlineMl: 'പഠിച്ചിട്ടെന്തിനാ?',
  leadHeading: 'Where Education Meets Opportunity.',
} as const

export const KEF_ABOUT_CONTENT = {
  heading: 'About Kerala Education Fest',
  paragraphs: [
    "Kerala Education Fest is a pioneering education platform organised by the Kerala Economic Forum (KEF) in association with Caliph Life School, India's first Life School, as a dedicated student arena at Kerala Startup Fest.",
    'More than a conventional education fair, it is a knowledge-driven, future-oriented platform exploring education, careers, skills, entrepreneurship, technology, values and emerging trends.',
    'Through expert sessions, panel discussions, workshops and interactive conversations, the fest enables students to engage directly with industry leaders, entrepreneurs, educators and career professionals, explore diverse career pathways and discover opportunities in a rapidly evolving world.',
    'An initiative of Kerala Economic Forum, a statewide non-profit organisation registered with the Ministry of Corporate Affairs, Government of India, and committed to economic development, entrepreneurship and innovation, Kerala Education Fest aims to bridge the gap between academia and industry, preparing the younger generation not just for careers, but for life.',
  ],
} as const

export const KEF_WHY_CONTENT = {
  heading: 'Why Kerala Education Fest?',
  paragraphs: [
    'The Kerala Economic Forum believes that building a progressive economy and a strong entrepreneurial ecosystem begins with education. By organising Kerala Education Fest alongside Kerala Startup Fest, KEF aims to integrate entrepreneurial thinking, innovation, a startup mindset and industry exposure into education and skill development.',
    'Not everyone needs to become an entrepreneur, and startups may not be the right path for everyone. However, every individual should have the opportunity to discover their potential, transform their skills into meaningful careers and develop the ability to identify opportunities, solve problems and create value.',
    'Kerala Education Fest aims to nurture a generation of creative thinkers, skilled professionals, innovators and opportunity creators who can make informed career choices and thrive in a rapidly evolving world.',
  ],
} as const

export const KEF_CONTACT_CONTENT = {
  heading: 'CONTACT US',
  supportingText:
    "Let's Connect! Have questions about Kerala Educational Fest? We'd love to hear from you. For enquiries, event information, collaborations, and other assistance, please get in touch with our team.",
  organiser: 'Kerala Economic Forum',
  association: 'Caliph Life School',
  email: 'keralastartupfest@gmail.com',
  phone: '+91 9072344431',
  placeholders: {
    address: 'Kerala Startup Fest Arena, Kozhikode, Kerala (Editable placeholder)',
    socials: [
      { label: 'Instagram', href: '#contact-social-instagram' },
      { label: 'LinkedIn', href: '#contact-social-linkedin' },
      { label: 'YouTube', href: '#contact-social-youtube' },
    ],
  },
} as const

export const KEF_REGISTER_CONTENT = {
  headline: 'FREE ENTRY FOR KERALA STARTUP FEST TICKET HOLDERS!',
  subheadline: 'No separate registration is required for the Education Fest.',
  note: 'Present your valid Kerala Startup Fest ticket for direct access to the Kerala Education Fest student arena.',
} as const

export interface ZoneHighlight {
  id: string
  index: string
  color: string
  zone: string
  title: string
  description: string
}

/**
 * Brand Kit 05.3 & 08.3: Zone entries in exact logo order
 * (Green -> Red -> Yellow -> Blue), each carrying its zone colour as a crisp side stripe.
 */
export const KEF_HIGHLIGHTS: readonly ZoneHighlight[] = [
  {
    id: 'exhibition',
    index: '01',
    color: KEF_PALETTE.paddyGreen,
    zone: 'Exhibition · Ideas',
    title: 'Education, skills & career pathways',
    description:
      'Explore institutions, learning pathways, and skill-development initiatives across a dedicated student arena.',
  },
  {
    id: 'main-stage',
    index: '02',
    color: KEF_PALETTE.lateriteRed,
    zone: 'Main stage · Discovery',
    title: 'Expert sessions & panel discussions',
    description:
      'Engage directly with industry leaders, entrepreneurs, educators, and career professionals.',
  },
  {
    id: 'workshops',
    index: '03',
    color: KEF_PALETTE.turmericYellow,
    zone: 'Workshops · Community',
    title: 'Hands-on workshops & conversations',
    description:
      'Interactive dialogues and practical learning sessions for students, teachers, parents, and institutions.',
  },
  {
    id: 'science-future',
    index: '04',
    color: KEF_PALETTE.backwaterBlue,
    zone: 'Science & future',
    title: 'Entrepreneurship, tech & emerging trends',
    description:
      'Integrate entrepreneurial thinking, problem-solving, and industry exposure alongside Kerala Startup Fest.',
  },
] as const

export interface GallerySlot {
  id: string
  title: string
  caption: string
  accentColor: string
  tileShape: 'leaf' | 'square' | 'u'
  tileRotation: 0 | 90 | 180 | 270
  imageSrc?: string
  imageAlt?: string
}

export const KEF_GALLERY_SLOTS: readonly GallerySlot[] = [
  {
    id: 'gallery-1',
    title: 'Main stage & keynotes',
    caption: 'Supplied event photo slot (add path in src/constants/kef.ts)',
    accentColor: KEF_PALETTE.paddyGreen,
    tileShape: 'leaf',
    tileRotation: 0,
  },
  {
    id: 'gallery-2',
    title: 'Panel discussions',
    caption: 'Supplied event photo slot (add path in src/constants/kef.ts)',
    accentColor: KEF_PALETTE.lateriteRed,
    tileShape: 'square',
    tileRotation: 0,
  },
  {
    id: 'gallery-3',
    title: 'Workshops & interactive dialogues',
    caption: 'Supplied event photo slot (add path in src/constants/kef.ts)',
    accentColor: KEF_PALETTE.turmericYellow,
    tileShape: 'square',
    tileRotation: 0,
  },
  {
    id: 'gallery-4',
    title: 'Student arena & exhibition',
    caption: 'Supplied event photo slot (add path in src/constants/kef.ts)',
    accentColor: KEF_PALETTE.backwaterBlue,
    tileShape: 'u',
    tileRotation: 0,
  },
] as const
