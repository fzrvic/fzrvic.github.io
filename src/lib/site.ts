import type { AccentKey } from './accents';

export interface HeroTier {
  label: string;
  accent: AccentKey;
  text: string;
}

export interface EducationEntry {
  degree: string;
  focus: string;
  institution: string;
  period: string;
}

export interface LanguageEntry {
  name: string;
  level: string;
}

/**
 * Single source of truth for Vicky Fazlurrahman's CV profile, hero tiers,
 * education, languages, navigation, and contact links.
 */
export const SITE = {
  url: 'https://fzrvic.github.io',
  author: 'Vicky Fazlurrahman',
  wordmark: 'Vicky Fazlurrahman',
  role: 'Senior Software & Data Engineer',
  title: 'Vicky Fazlurrahman — Senior Software & Data Engineer',
  description:
    'Senior Software & Data Engineer in Jakarta, Indonesia. Designing and scaling custom data platforms, batch/streaming pipelines, terabyte-scale data warehouses, and local-first AI tools.',
  location: 'Jakarta, Indonesia',
  email: 'vicky.fazlurrahman@gmail.com',
  summary:
    'Well-rounded Senior Software & Data Engineer with extensive experience designing, developing, and scaling custom data platforms, batch/streaming pipelines, and terabyte-scale data warehouses. Proficient in Java, Go, Python, SQL, and GCP cloud infrastructure, with a strong track record of leading engineering initiatives and delivering high-throughput applications in logistics, ride-hailing, and public digital infrastructure.',
  navLinks: [
    { label: 'Products', href: '/#products' },
    { label: 'Experience', href: '/#experience' },
    { label: 'Strengths', href: '/#strengths' },
    { label: 'Stack', href: '/#stack' },
    { label: 'Writing', href: '/writing' },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/fzrvic' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/vicknite' },
    { label: 'Email', href: 'mailto:vicky.fazlurrahman@gmail.com' },
    { label: 'RSS', href: '/rss.xml' },
  ],
  heroTiers: [
    {
      label: 'Direct',
      accent: 'teal',
      text: 'Senior Software & Data Engineer based in Jakarta with 10+ years across Govtech Indonesia and Gojek, building custom data platforms, batch/streaming pipelines, and terabyte-scale warehouses.',
    },
    {
      label: 'Design',
      accent: 'ochre',
      text: 'Java, Go, Python, SQL, and GCP cloud infrastructure paired with open lakehouse engines (DuckLake, DuckDB, Delta/Iceberg), Kubernetes orchestration, and local-first RAG/MCP tooling.',
    },
    {
      label: 'Action',
      accent: 'vermilion',
      text: 'Scaled Airflow on Kubernetes, sustained Data APIs serving millions of daily requests (>1 TB/day), refactored hundreds of Kafka ESB pipelines, and shipped open personal tools like Portia and Memoar.',
    },
  ] satisfies HeroTier[],
  education: {
    degree: 'Bachelor of Electrical Engineering',
    focus: 'Focus on Information Technology',
    institution: 'University of Gadjah Mada',
    period: 'September 2008 – August 2013',
  } satisfies EducationEntry,
  languages: [
    { name: 'English', level: 'Professional Working Proficiency' },
    { name: 'Indonesian', level: 'Native or Bilingual Proficiency' },
  ] satisfies LanguageEntry[],
} as const;
