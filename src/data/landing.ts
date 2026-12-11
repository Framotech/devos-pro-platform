/**
 * Centralized, strongly typed landing page data, navigation structure,
 * social defaults, and studio film chapter media mappings for Willfort Labs.
 *
 * Media mapping (`public/media/`):
 * - `/media/hero-showcase.mp4`: Hero centerpiece visual intro.
 * - `/media/lab-expo.mp4`: Studio reel Chapter 1 (`Lab Expo`, 0%–100%).
 * - `/media/about-lab.mp4`: Studio reel Chapter 2 (`Clinical Lab`, 0%–50%)
 *   and Chapter 3 (`Bedside Systems`, 50%–100%).
 */

export type PaletteKey = 'cobalt' | 'indigo' | 'teal';

export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export interface StudioBrand {
  readonly name: string;
  readonly logoSrc: string;
  readonly tagline: string;
  readonly defaultEmail: string;
  readonly defaultGithubUrl: string;
  readonly defaultLinkedinUrl: string;
}

export interface StudioChapter {
  readonly id: 'expo' | 'clinical' | 'bedside';
  readonly label: string;
  readonly src: '/media/lab-expo.mp4' | '/media/about-lab.mp4';
  readonly startFraction: number;
  readonly endFraction: number;
}

export interface FocusPortalItem {
  readonly id: 'clinical' | 'research' | 'academy';
  readonly title: string;
  readonly description: string;
  readonly kicker: string;
  readonly href: string;
  readonly stageClassName: string;
}

export interface SpotlightSlide {
  readonly id: string;
  readonly badge: string;
  readonly title: string;
  readonly description: string;
  readonly ctaLabel: string;
  readonly href: string;
  readonly palette: PaletteKey;
  readonly image?: string;
}

export interface ResearchArticle {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly readMinutes: number;
  readonly excerpt: string;
  readonly href: string;
  readonly image?: string;
  readonly palette: PaletteKey;
}

export interface EcosystemPartner {
  readonly id: string;
  readonly label: string;
  readonly detail: string;
  readonly logoSrc?: string;
  readonly icon: 'clinical' | 'publicHealth' | 'enterprise' | 'research';
}

export const STUDIO_BRAND: StudioBrand = {
  name: 'Willfort Labs',
  logoSrc: '/logo.png',
  tagline: 'Clinical Intelligence & Systems Engineering',
  defaultEmail: 'hello@willfortlabs.com',
  defaultGithubUrl: 'https://github.com/Framotech',
  defaultLinkedinUrl: 'https://www.linkedin.com/in/francisamoako',
};

export const NAV_LINKS: readonly NavItem[] = [
  { label: 'Explore', href: '/projects' },
  { label: 'Research', href: '/blog' },
  { label: 'Academy', href: '/academy' },
];

export const FOOTER_NAVIGATION = {
  explore: [
    { label: 'Our Focus', href: '/#focus' },
    { label: 'Solutions', href: '/projects' },
    { label: 'Academy', href: '/academy' },
  ] satisfies readonly NavItem[],
  research: [
    { label: 'DeepMinds', href: '/blog' },
    { label: 'The Studio', href: '/#studio' },
    { label: 'Collaborate', href: '/contact' },
  ] satisfies readonly NavItem[],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Use', href: '/terms' },
  ] satisfies readonly NavItem[],
} as const;

export const HERO_CONTENT = {
  headlineLead: 'Smart tools for',
  headlineAccent: 'better health and scientific discovery.',
  subtitle:
    'Combining artificial intelligence, data science and software engineering to improve patient care and accelerate research.',
  primaryCta: { label: 'View solutions', href: '/projects' } satisfies NavItem,
  secondaryCta: { label: 'Talk to us', href: '/contact' } satisfies NavItem,
  videoSrc: '/media/hero-showcase.mp4',
} as const;

export const FOCUS_SECTION_META = {
  eyebrow: 'Our Focus',
  headline: 'Where clinical reality meets research and practical learning.',
  subheadline:
    'Every breakthrough starts with a real problem—in a clinic, a lab, or a growing team. Explore how we turn insight into impact.',
} as const;

export const FOCUS_PORTALS: readonly FocusPortalItem[] = [
  {
    id: 'clinical',
    title: 'Built for the bedside',
    description:
      'Tools that help care teams spot risk early and focus on the person in front of them.',
    kicker: 'Clinical Care',
    href: '/projects',
    stageClassName: 'bg-gradient-to-br from-blue-100 via-sky-50 to-white',
  },
  {
    id: 'research',
    title: 'Grounded in evidence',
    description:
      'Original studies and clear insights that turn raw observations into confident answers.',
    kicker: 'Scientific Research',
    href: '/blog',
    stageClassName: 'bg-gradient-to-br from-indigo-100 via-violet-50 to-white',
  },
  {
    id: 'academy',
    title: 'Made to be shared',
    description:
      'Practical learning and thoughtful systems that help people work, grow, and solve problems faster.',
    kicker: 'Open Academy',
    href: '/academy',
    stageClassName: 'bg-gradient-to-br from-teal-100 via-cyan-50 to-white',
  },
];

export const PALETTE_ORDER: readonly PaletteKey[] = ['cobalt', 'indigo', 'teal'];

export const PALETTE_STYLES: Record<
  PaletteKey,
  {
    readonly stageGradient: string;
    readonly badgeClass: string;
    readonly ctaClass: string;
  }
> = {
  cobalt: {
    stageGradient: 'bg-gradient-to-br from-blue-100/90 via-sky-50 to-indigo-50/70',
    badgeClass: 'bg-blue-50 text-[var(--accent)] ring-1 ring-blue-200/70',
    ctaClass:
      'bg-[var(--accent)] text-white hover:bg-[#1D4ED8] shadow-[0_10px_24px_-10px_rgba(37,99,235,0.55)]',
  },
  indigo: {
    stageGradient: 'bg-gradient-to-br from-indigo-100/90 via-violet-50 to-purple-50/60',
    badgeClass: 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200/70',
    ctaClass:
      'bg-indigo-600 text-white hover:bg-indigo-700 shadow-[0_10px_24px_-10px_rgba(79,70,229,0.5)]',
  },
  teal: {
    stageGradient: 'bg-gradient-to-br from-teal-100/85 via-cyan-50 to-sky-50/70',
    badgeClass: 'bg-teal-50 text-teal-700 ring-1 ring-teal-200/70',
    ctaClass:
      'bg-teal-600 text-white hover:bg-teal-700 shadow-[0_10px_24px_-10px_rgba(13,148,136,0.5)]',
  },
};

export const EXPLORE_SECTION_META = {
  eyebrow: 'EXPLORE',
  action: { label: 'View all solutions', href: '/projects' } satisfies NavItem,
} as const;

export const STUDIO_SPOTLIGHT_SLIDES: readonly SpotlightSlide[] = [
  {
    id: 'studio-clinical-decision',
    badge: 'In Active Development',
    title: 'Clinical Decision Support',
    description:
      'Thoughtful consultation tools that surface relevant context and timely health insights so care teams can decide with confidence.',
    ctaLabel: 'Explore solutions',
    href: '/projects',
    palette: 'cobalt',
  },
  {
    id: 'studio-operations',
    badge: 'Studio Pipeline',
    title: 'Operations & Care Systems',
    description:
      'Calm, dependable software crafted with frontline teams to remove daily bottlenecks and keep workflows moving.',
    ctaLabel: 'Partner with us',
    href: '/contact',
    palette: 'indigo',
  },
  {
    id: 'studio-clinical-intelligence',
    badge: 'Clinical Intelligence',
    title: 'Clinical Risk Insights',
    description:
      'Clear predictive models and early warning indicators designed to support confident care at every stage.',
    ctaLabel: 'View research',
    href: '/blog',
    palette: 'teal',
  },
];

export const DEEPMINDS_SECTION_META = {
  heading: 'DeepMinds',
  action: { label: 'Read all essays', href: '/blog' } satisfies NavItem,
} as const;

export const STUDIO_RESEARCH_NOTES: readonly ResearchArticle[] = [
  {
    id: 'note-early-clinical-signal',
    title: 'Early Clinical Signal Detection',
    category: 'Clinical Care',
    readMinutes: 4,
    excerpt:
      'How structured intake context and lightweight risk indicators help clinicians catch subtle changes before they escalate at the bedside.',
    href: '/blog',
    palette: 'cobalt',
  },
  {
    id: 'note-calm-triage-workflows',
    title: 'Designing Calm Triage Workflows',
    category: 'Practice',
    readMinutes: 6,
    excerpt:
      'Reducing alert fatigue and cognitive load during high-volume consultations through clearer visual hierarchy.',
    href: '/blog',
    palette: 'cobalt',
  },
  {
    id: 'note-bridging-local-data',
    title: 'Bridging Local Data & Care Decisions',
    category: 'Research',
    readMinutes: 5,
    excerpt:
      'Turning fragmented regional health observations into timely, dependable context for everyday clinical teams.',
    href: '/blog',
    palette: 'indigo',
  },
  {
    id: 'note-measuring-bedside',
    title: 'Measuring What Matters at the Bedside',
    category: 'Methodology',
    readMinutes: 5,
    excerpt:
      'Why real-world usability, response time, and clinician trust belong alongside model accuracy in every study.',
    href: '/blog',
    palette: 'teal',
  },
  {
    id: 'note-context-over-complexity',
    title: 'Context Over Complexity in Care Tools',
    category: 'Clinical Design',
    readMinutes: 4,
    excerpt:
      'Why surfacing the right patient question at the right moment beats dense dashboards in busy clinics.',
    href: '/blog',
    palette: 'cobalt',
  },
  {
    id: 'note-open-learning-builders',
    title: 'Open Learning for Emerging Builders',
    category: 'Academy',
    readMinutes: 5,
    excerpt:
      'Lessons from turning everyday engineering habits into clear, approachable study paths for growing teams.',
    href: '/blog',
    palette: 'indigo',
  },
];

export const STUDIO_CHAPTERS: readonly StudioChapter[] = [
  {
    id: 'expo',
    label: 'Lab Expo',
    src: '/media/lab-expo.mp4',
    startFraction: 0,
    endFraction: 1,
  },
  {
    id: 'clinical',
    label: 'Clinical Lab',
    src: '/media/about-lab.mp4',
    startFraction: 0,
    endFraction: 0.5,
  },
  {
    id: 'bedside',
    label: 'Bedside Systems',
    src: '/media/about-lab.mp4',
    startFraction: 0.5,
    endFraction: 1,
  },
];

export const ECOSYSTEM_META = {
  heading: 'Ecosystem & Domains',
} as const;

export const ECOSYSTEM_PARTNERS: readonly EcosystemPartner[] = [
  {
    id: 'clinical-care-teams',
    label: 'Clinical Care Teams',
    detail: 'Bedside decision support',
    icon: 'clinical',
  },
  {
    id: 'public-health-networks',
    label: 'Public Health Networks',
    detail: 'Population signal tracking',
    icon: 'publicHealth',
  },
  {
    id: 'enterprise-operations',
    label: 'Enterprise Operations',
    detail: 'Resilient daily workflows',
    icon: 'enterprise',
  },
  {
    id: 'applied-research-labs',
    label: 'Applied Research Labs',
    detail: 'Evidence-led discovery',
    icon: 'research',
  },
];

export const COLLABORATE_CTA = {
  eyebrow: 'COLLABORATE',
  headline: 'Building something that needs clinical clarity or thoughtful engineering?',
  primaryAction: { label: 'Start a conversation', href: '/contact' } satisfies NavItem,
  secondaryAction: { label: 'Explore our work', href: '/projects' } satisfies NavItem,
} as const;
