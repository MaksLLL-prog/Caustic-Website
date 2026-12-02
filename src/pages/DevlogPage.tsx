import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  FileText,
  Github,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ContentRenderer } from '../components/ContentRenderer';
import { CrystalDivider } from '../components/CrystalDivider';
import { devlogPosts } from '../data/devlog';
import { GITHUB_URL, translations } from '../i18n/translations';
import { buildPath } from '../lib/router';
import type { DevlogCategory, DevlogPost, Locale } from '../types/site';

interface DevlogPageProps {
  locale: Locale;
  slug?: string;
  onNavigate: (path: string) => void;
}

function formatDate(isoDate: string, locale: Locale): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat(locale === 'ru' ? 'ru-RU' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(parsed);
}

export const DevlogPage: React.FC<DevlogPageProps> = ({
  locale,
  slug,
  onNavigate,
}) => {
  const t = translations[locale];
  const [selectedCategory, setSelectedCategory] = useState<'all' | DevlogCategory>('all');

  const categoryCounts = useMemo(() => {
    const counts: Record<'all' | DevlogCategory, number> = {
      all: devlogPosts.length,
      release: 0,
      architecture: 0,
      ui: 0,
      fix: 0,
      experiment: 0,
    };
    for (const post of devlogPosts) {
      counts[post.category] += 1;
    }
    return counts;
  }, []);

  const filteredPosts = useMemo(() => {
    if (selectedCategory === 'all') return devlogPosts;
    return devlogPosts.filter((post) => post.category === selectedCategory);
  }, [selectedCategory]);

  const activePost: DevlogPost | undefined = useMemo(() => {
    if (!slug) return undefined;
    return devlogPosts.find((post) => post.slug === slug);
  }, [slug]);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  // Single post view when a slug is present
  if (slug) {
    if (!activePost) {
      return (
        <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex justify-center">
            <a
              href={buildPath(locale, 'devlog')}
              onClick={(e) => handleLink(e, buildPath(locale, 'devlog'))}
              className="inline-flex items-center gap-2 rounded-lg border border-[#282333] bg-[#100E17] px-3.5 py-1.5 text-xs font-medium text-[#A19AAD] transition-colors hover:border-[#9B78F5]/50 hover:text-[#F4F0FA]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.devlog.backToList}</span>
            </a>
          </div>

          <div className="mt-8 rounded-2xl border border-[#282333] bg-[#100E17] p-8 text-center sm:p-10">
            <h1 className="text-2xl font-semibold tracking-tight text-[#F4F0FA]">
              {t.devlog.notFoundTitle}
            </h1>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#A19AAD]">
              {t.devlog.notFoundDescription}
            </p>
          </div>
        </section>
      );
    }

    return (
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex justify-center">
          <a
            href={buildPath(locale, 'devlog')}
            onClick={(e) => handleLink(e, buildPath(locale, 'devlog'))}
            className="inline-flex items-center gap-2 rounded-lg border border-[#282333] bg-[#100E17] px-3.5 py-1.5 text-xs font-medium text-[#A19AAD] transition-colors hover:border-[#9B78F5]/50 hover:text-[#F4F0FA]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.devlog.backToList}</span>
          </a>
        </div>

        <header className="mt-8 pb-8 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono text-[#A19AAD]">
            <time dateTime={activePost.date} className="tabular-nums">
              {formatDate(activePost.date, locale)}
            </time>
            <span aria-hidden="true" className="text-[#706A7B]">
              ·
            </span>
            <span className="text-[#B69AFF]">
              {t.devlog.categories[activePost.category]}
            </span>
          </div>
          <h1 className="mt-3.5 text-3xl font-semibold tracking-tight text-[#F4F0FA] text-balance sm:text-4xl">
            {activePost.title[locale]}
          </h1>
          <p className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-[#A19AAD]">
            {activePost.summary[locale]}
          </p>
          <CrystalDivider className="mt-8" />
        </header>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-[#282333]/90 bg-[#100E17]/75 p-6 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.85)] backdrop-blur-sm sm:p-10"
        >
          <ContentRenderer blocks={activePost.content} locale={locale} />
        </motion.div>
      </article>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Centered Page Header */}
      <header className="mx-auto max-w-3xl pb-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-mono text-[#A19AAD]"
        >
          <span className="bg-gradient-to-r from-[#7DD3FC] via-[#B69AFF] to-[#9B78F5] bg-clip-text text-transparent font-medium">
            {t.heroStrip.philosophy}
          </span>
          <span aria-hidden="true" className="text-[#706A7B]">
            /
          </span>
          <span>{t.heroStrip.stack}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.26, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 bg-gradient-to-b from-[#F4F0FA] to-[#C8C0D8] bg-clip-text text-4xl font-semibold tracking-tight text-transparent text-balance sm:text-5xl"
        >
          {t.devlog.title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.26, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[#A19AAD]"
        >
          {t.devlog.subtitle}
        </motion.p>

        <CrystalDivider className="mt-8" />
      </header>

      {/* Empty State fallback */}
      {devlogPosts.length === 0 ? (
        <div className="mx-auto mt-8 max-w-2xl">
          <div className="relative overflow-hidden rounded-2xl border border-[#282333] bg-[#100E17] p-8 text-center sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 left-1/2 h-56 w-[420px] -translate-x-1/2 rounded-full bg-[#9B78F5]/10 blur-3xl"
            />
            <div className="relative mx-auto max-w-xl">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg border border-[#282333] bg-[#171321] text-[#B69AFF]">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>

              <h2 className="mt-5 text-xl font-semibold tracking-tight text-[#F4F0FA]">
                {t.devlog.emptyTitle}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A19AAD]">
                {t.devlog.emptyDescription}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#9B78F5] px-4 py-2 text-sm font-medium text-[#09080D] transition-colors duration-150 hover:bg-[#B69AFF] whitespace-nowrap"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>{t.devlog.emptyCtaGithub}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={buildPath(locale, 'roadmap')}
                  onClick={(e) => handleLink(e, buildPath(locale, 'roadmap'))}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#282333] bg-[#171321] px-4 py-2 text-sm font-medium text-[#F4F0FA] transition-colors duration-150 hover:border-[#9B78F5]/60 whitespace-nowrap"
                >
                  <span>{t.devlog.emptyCtaRoadmap}</span>
                  <ArrowRight className="h-4 w-4 text-[#A19AAD]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mx-auto mt-6 max-w-3xl space-y-8">
          {/* Centered Category Filter */}
          <div
            role="tablist"
            aria-label={t.devlog.categoriesAria}
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {(
              ['all', 'release', 'architecture', 'ui', 'fix', 'experiment'] as const
            ).map((cat) => {
              const active = selectedCategory === cat;
              const count = categoryCounts[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative inline-flex min-h-[36px] items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    active
                      ? 'text-[#F4F0FA]'
                      : 'border border-[#282333] bg-[#100E17]/80 text-[#A19AAD] hover:border-[#9B78F5]/40 hover:text-[#F4F0FA]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="devlog-filter-active"
                      transition={{
                        type: 'spring',
                        stiffness: 460,
                        damping: 36,
                      }}
                      className="absolute inset-0 rounded-lg border border-[#9B78F5]/60 bg-[#171321]"
                    />
                  )}
                  <span className="relative z-10">{t.devlog.categories[cat]}</span>
                  <span className="relative z-10 font-mono text-[11px] text-[#706A7B] tabular-nums">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Centered Feed of Devlog Cards */}
          <AnimatePresence mode="wait">
            {filteredPosts.length === 0 ? (
              <motion.div
                key={`empty-${selectedCategory}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="rounded-2xl border border-dashed border-[#282333] bg-[#100E17]/60 p-8 text-center"
              >
                <p className="text-sm text-[#706A7B]">
                  {t.devlog.noEntriesInCategory}
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={`list-${selectedCategory}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="space-y-6"
              >
              {filteredPosts.map((post, idx) => {
                const href = buildPath(locale, 'devlog', post.slug);
                const isLead = idx === 0 && selectedCategory === 'all';
                return (
                  <motion.article
                    key={post.slug}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.24,
                      delay: idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{ y: -3 }}
                    className={`group relative overflow-hidden rounded-2xl border p-6 text-center shadow-[0_22px_55px_-28px_rgba(0,0,0,0.9)] backdrop-blur-sm transition-colors duration-200 sm:p-9 ${
                      isLead
                        ? 'border-[#372D4B] bg-gradient-to-b from-[#1C162B]/90 via-[#120F1C]/95 to-[#100E17] hover:border-[#9B78F5]/65'
                        : 'border-[#282333] bg-gradient-to-b from-[#171321]/65 to-[#100E17]/95 hover:border-[#9B78F5]/50'
                    }`}
                  >
                    {/* Top refractive shimmer line */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent to-transparent transition-opacity duration-200 ${
                        isLead
                          ? 'via-[#B69AFF]/55 opacity-100'
                          : 'via-[#9B78F5]/35 opacity-60 group-hover:opacity-100'
                      }`}
                    />

                    <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono text-[#A19AAD]">
                      <time dateTime={post.date} className="tabular-nums">
                        {formatDate(post.date, locale)}
                      </time>
                      <span aria-hidden="true" className="text-[#706A7B]">
                        ·
                      </span>
                      <span className="text-[#B69AFF]">
                        {t.devlog.categories[post.category]}
                      </span>
                    </div>

                    <h2
                      className={`mt-3 font-semibold tracking-tight text-[#F4F0FA] text-balance ${
                        isLead ? 'text-2xl sm:text-[28px]' : 'text-xl sm:text-2xl'
                      }`}
                    >
                      <a
                        href={href}
                        onClick={(e) => handleLink(e, href)}
                        className="transition-colors duration-150 group-hover:text-[#B69AFF]"
                      >
                        {post.title[locale]}
                      </a>
                    </h2>

                    <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#A19AAD]">
                      {post.summary[locale]}
                    </p>

                    <div className="mt-6 flex justify-center">
                      <a
                        href={href}
                        onClick={(e) => handleLink(e, href)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#282333] bg-[#171321]/90 px-4 py-2 text-xs font-medium text-[#B69AFF] transition-all duration-150 group-hover:border-[#9B78F5]/55 group-hover:bg-[#1E192B] group-hover:text-[#F4F0FA]"
                      >
                        <span>{t.devlog.readMore}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </motion.article>
                );
              })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </section>
  );
};
