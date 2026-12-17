import { useState } from 'react';
import { ACCENTS, type AccentKey } from '../../lib/accents';
import type { EducationEntry, LanguageEntry } from '../../lib/site';

export interface ProductItem {
  slug: string;
  title: string;
  shortLabel: string;
  tagline: string;
  summary: string;
  year: string;
  status: 'Live' | 'Open source' | 'Active lab';
  impact: string;
  accent: AccentKey;
  highlights: string[];
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface ExperienceProject {
  name: string;
  outcome: string;
  detail: string;
}

export interface ExperienceItem {
  slug: string;
  company: string;
  companyDesc: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  accent: AccentKey;
  projects: ExperienceProject[];
  stack: string[];
}

export interface StrengthItem {
  id: string;
  name: string;
  domain: string;
  accent: AccentKey;
  metric: string;
  summary: string;
  proofPoints: string[];
}

export interface TechStackItem {
  id: string;
  name: string;
  category: string;
  accent: AccentKey;
  years: string;
  summary: string;
  skills: string[];
  usedIn: string[];
}

export interface WritingItem {
  slug: string;
  title: string;
  description: string;
  dateLabel: string;
  accent: AccentKey;
  tags: string[];
}

interface EsotericFolioProps {
  products: ProductItem[];
  experience: ExperienceItem[];
  strengths: StrengthItem[];
  techstack: TechStackItem[];
  writing: WritingItem[];
  education: EducationEntry;
  languages: LanguageEntry[];
}

const ACCENT_HEX: Record<AccentKey, string> = {
  teal: '#1CD4B8',
  vermilion: '#EE5336',
  ochre: '#E6B43C',
  cobalt: '#3D7BF2',
};

export default function EsotericFolio({
  products,
  experience,
  strengths,
  techstack,
  writing,
  education,
  languages,
}: EsotericFolioProps) {
  const [selectedProdSlug, setSelectedProdSlug] = useState(
    products[0]?.slug ?? ''
  );
  const [selectedExpSlug, setSelectedExpSlug] = useState(
    experience[0]?.slug ?? ''
  );
  const [selectedStackId, setSelectedStackId] = useState(
    techstack[0]?.id ?? ''
  );

  const activeProd =
    products.find((p) => p.slug === selectedProdSlug) ?? products[0];
  const activeExp =
    experience.find((e) => e.slug === selectedExpSlug) ?? experience[0];
  const activeStack =
    techstack.find((t) => t.id === selectedStackId) ?? techstack[0];

  if (!activeProd || !activeExp || !activeStack) {
    return null;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 space-y-6">
      {/* Row 1: Highlighted Personal Products + Interactive Tech Stack Map */}
      <section
        id="products"
        className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-12"
      >
        <div className="ebb-panel-vermilion flex flex-col justify-between gap-4 p-6 md:col-span-7">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="bg-vermilion px-2.5 py-1 text-xs font-bold text-white">
                Highlighted personal products
              </span>
              <div
                className="flex flex-wrap gap-1.5"
                role="tablist"
                aria-label="Personal projects"
              >
                {products.map((product) => {
                  const active = product.slug === activeProd.slug;
                  return (
                    <button
                      key={product.slug}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedProdSlug(product.slug)}
                      className="cursor-pointer border-2 border-ink-dark px-2.5 py-1 text-xs font-bold transition-colors"
                      style={{
                        backgroundColor: active
                          ? 'var(--bg-folio)'
                          : 'var(--bg-norvik)',
                        color: active
                          ? 'var(--ink-folio)'
                          : 'var(--ink-cream)',
                      }}
                    >
                      {product.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="font-display text-2xl font-bold leading-tight text-ink-bright sm:text-3xl">
                {activeProd.title}
              </h2>
              <div className="tabular text-xs font-bold text-ochre">
                {activeProd.status} &middot; {activeProd.year} &middot;{' '}
                {activeProd.impact}
              </div>
              <p className="text-sm leading-relaxed text-ink-muted">
                {activeProd.summary}
              </p>
            </div>

            <ul className="space-y-1.5 border-t border-subtle pt-3 text-xs leading-relaxed text-ink-muted">
              {activeProd.highlights.slice(0, 3).map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-subtle pt-3">
            <div className="flex flex-wrap gap-1.5">
              {activeProd.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-teal/50 bg-norvik px-2.5 py-0.5 text-xs font-semibold text-teal"
                >
                  {tech}
                </span>
              ))}
            </div>
            <a
              href={`/products/${activeProd.slug}`}
              className="ebb-link shrink-0 text-xs"
            >
              Read architecture notes &rarr;
            </a>
          </div>
        </div>

        {/* Interactive Folio Cream Tech Stack Map */}
        <aside
          id="stack"
          className="ebb-folio flex flex-col justify-between gap-3 p-5 md:col-span-5"
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2 border-b border-ink-folio/20 pb-2">
              <h2 className="font-display text-base font-bold text-ink-folio">
                Tech stack map
              </h2>
              <span className="tabular text-xs font-bold text-[#B83B24]">
                {activeStack.name} &middot; {activeStack.years}
              </span>
            </div>

            <div
              role="listbox"
              aria-label="Production technology clusters"
              className="space-y-1.5"
            >
              {techstack.map((node) => {
                const active = node.id === activeStack.id;
                const flashHex = ACCENT_HEX[node.accent];
                return (
                  <button
                    key={node.id}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => setSelectedStackId(node.id)}
                    className="flex w-full cursor-pointer items-center justify-between border-2 border-ink-folio px-3 py-1.5 text-left text-xs font-bold transition-colors"
                    style={{
                      backgroundColor: active
                        ? 'var(--bg-norvik)'
                        : 'var(--bg-folio-paper)',
                      color: active ? 'var(--ink-cream)' : 'var(--ink-folio)',
                      boxShadow: active ? `3px 3px 0 ${flashHex}` : 'none',
                    }}
                  >
                    <span>{node.name}</span>
                    <span className="opacity-75">{node.category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2 border-t border-ink-folio/20 pt-2.5">
            <p className="text-xs leading-relaxed text-ink-folio-muted">
              {activeStack.summary}
            </p>
            <div className="flex flex-wrap gap-1">
              {activeStack.skills.map((skill) => (
                <span
                  key={skill}
                  className="border border-ink-folio/35 bg-folio-paper px-1.5 py-0.5 text-[11px] font-semibold text-ink-folio"
                >
                  {skill}
                </span>
              ))}
            </div>
            <div className="text-[11px] font-bold text-[#B83B24]">
              Used in: {activeStack.usedIn.join(' · ')}
            </div>
          </div>
        </aside>
      </section>

      {/* Row 2: Company Project Experience */}
      <section
        id="experience"
        className="grid grid-cols-1 items-start gap-5 md:grid-cols-12"
      >
        <div
          className="space-y-2.5 md:col-span-4"
          role="listbox"
          aria-label="Professional experience roles"
        >
          {experience.map((item) => {
            const active = item.slug === activeExp.slug;
            return (
              <button
                key={item.slug}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => setSelectedExpSlug(item.slug)}
                className="w-full cursor-pointer border-2 border-ink-dark p-4 text-left transition-colors"
                style={{
                  backgroundColor: active
                    ? 'var(--bg-folio)'
                    : 'var(--bg-clay)',
                  color: active ? 'var(--ink-folio)' : 'var(--ink-cream)',
                  boxShadow: active
                    ? '4px 4px 0 var(--accent-ochre)'
                    : '4px 4px 0 var(--ink-dark)',
                }}
              >
                <div className="font-display text-lg font-bold leading-snug">
                  {item.company}
                </div>
                <div className="text-xs font-bold opacity-90">{item.role}</div>
                <div className="tabular mt-0.5 text-xs opacity-75">
                  {item.period}
                </div>
              </button>
            );
          })}
        </div>

        <div className="ebb-panel space-y-4 p-5 sm:p-6 md:col-span-8">
          <div className="space-y-1 border-b border-subtle pb-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-2xl font-bold text-ink-bright">
                {activeExp.company} &mdash; {activeExp.role}
              </h2>
              <span className="tabular text-xs font-bold text-ochre">
                {activeExp.period}
              </span>
            </div>
            <p className="text-xs text-ink-soft">{activeExp.companyDesc}</p>
          </div>

          <p className="text-sm leading-relaxed text-ink-muted">
            {activeExp.summary}
          </p>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {activeExp.projects.map((project) => (
              <div
                key={project.name}
                className="space-y-1 border border-subtle bg-norvik p-3.5"
              >
                <div className="text-sm font-bold text-ink-bright">
                  {project.name}
                </div>
                <div className="text-xs font-bold text-teal">
                  {project.outcome}
                </div>
                <p className="text-xs leading-relaxed text-ink-muted">
                  {project.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-subtle pt-3">
            <div className="flex flex-wrap gap-1.5">
              {activeExp.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-subtle bg-norvik px-2 py-0.5 text-xs font-semibold text-ink-cream"
                >
                  {tech}
                </span>
              ))}
            </div>
            <a
              href={`/experience/${activeExp.slug}`}
              className="ebb-link shrink-0 text-xs"
            >
              Read role breakdown &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* Row 3: Core Strengths + Engineering Writing & Education */}
      <section
        id="strengths"
        className="grid grid-cols-1 items-start gap-5 md:grid-cols-12"
      >
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:col-span-7">
          {strengths.map((strength) => {
            const token = ACCENTS[strength.accent];
            return (
              <article
                key={strength.id}
                className="ebb-panel-sm space-y-2 p-4"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h2
                    className="text-sm font-bold"
                    style={{ color: token.onDark }}
                  >
                    {strength.name}
                  </h2>
                  <span className="tabular shrink-0 text-xs font-bold text-ochre">
                    {strength.metric}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-ink-muted">
                  {strength.summary}
                </p>
                <ul className="space-y-1 border-t border-subtle pt-2 text-[11px] leading-relaxed text-ink-soft">
                  {strength.proofPoints.map((point) => (
                    <li key={point} className="flex items-start gap-1.5">
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                        style={{ backgroundColor: token.solid }}
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="space-y-4 md:col-span-5">
          <div id="writing" className="ebb-panel-sm space-y-3 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xs font-bold text-vermilion">
                Engineering writing
              </h2>
              <a href="/writing" className="ebb-link text-xs">
                All notes &rarr;
              </a>
            </div>
            <div className="divide-y divide-subtle">
              {writing.map((post) => (
                <a
                  key={post.slug}
                  href={`/writing/${post.slug}`}
                  className="group block py-2.5 first:pt-0 last:pb-0 no-underline"
                >
                  <div className="text-xs font-bold text-ink-bright transition-colors group-hover:text-teal">
                    {post.title}
                  </div>
                  <div className="tabular mt-0.5 text-[11px] font-semibold text-ochre">
                    {post.dateLabel}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {post.description}
                  </p>
                </a>
              ))}
            </div>
          </div>

          <div className="ebb-panel-sm space-y-2.5 p-4 sm:p-5">
            <h2 className="text-xs font-bold text-teal">
              Education &amp; Languages
            </h2>
            <div>
              <div className="font-display text-base font-bold text-ink-bright">
                {education.institution}
              </div>
              <div className="text-xs font-semibold text-ink-cream">
                {education.degree} ({education.focus})
              </div>
              <div className="tabular mt-0.5 text-[11px] text-ink-soft">
                {education.period}
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 border-t border-subtle pt-2.5">
              {languages.map((lang) => (
                <span
                  key={lang.name}
                  className="border border-subtle bg-norvik px-2.5 py-1 text-[11px] font-semibold text-ink-muted"
                >
                  <strong className="text-ink-bright">{lang.name}:</strong>{' '}
                  {lang.level}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
