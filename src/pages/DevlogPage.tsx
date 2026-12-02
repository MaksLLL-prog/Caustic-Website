import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  FileText,
  Github,
} from 'lucide-react';
import { ContentRenderer } from '../components/ContentRenderer';
import { devlogPosts } from '../data/devlog';
import { GITHUB_URL, translations } from '../i18n/translations';
import { buildPath } from '../lib/router';
import type { DevlogCategory, DevlogPost, Locale } from '../types/site';

interface DevlogPageProps {
  locale: Locale;
  slug?: string;
  onNavigate: (path: string) => void;
}

const PLANNED_TOPICS: Record<Locale, Array<{ title: string; detail: string }>> = {
  en: [
    {
      title: 'Development Updates',
      detail: 'Progress reports as core Wayland subsystems take shape.',
    },
    {
      title: 'New Features',
      detail: 'Window management, workspace interaction, and desktop utilities.',
    },
    {
      title: 'Bug Fixes',
      detail: 'Resolutions discovered during hardware and compositor testing.',
    },
    {
      title: 'Architectural Changes',
      detail: 'Rust crate structure, protocol choices, and pure Wayland design.',
    },
    {
      title: 'Technical Experiments',
      detail: 'Rendering, input latency, and low-level compositor prototypes.',
    },
    {
      title: 'Interface Updates',
      detail: 'Visual system refinements, layout polish, and UI components.',
    },
  ],
  ru: [
    {
      title: 'Обновления разработки',
      detail: 'Отчёты о прогрессе по мере развития ключевых подсистем Wayland.',
    },
    {
      title: 'Новые функции',
      detail: 'Управление окнами, работа с рабочими пространствами и утилиты среды.',
    },
    {
      title: 'Исправления ошибок',
      detail: 'Устранение проблем, выявленных при тестировании на реальном железе.',
    },
    {
      title: 'Архитектурные изменения',
      detail: 'Структура модулей на Rust, решения по протоколам и чистый Wayland.',
    },
    {
      title: 'Технические эксперименты',
      detail: 'Прототипы отрисовки, снижения задержек ввода и работы композитора.',
    },
    {
      title: 'Изменения интерфейса',
      detail: 'Развитие визуальной системы, компоновки и компонентов интерфейса.',
    },
  ],
};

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
        <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <a
            href={buildPath(locale, 'devlog')}
            onClick={(e) => handleLink(e, buildPath(locale, 'devlog'))}
            className="inline-flex items-center gap-2 text-sm text-[#A19AAD] transition-colors hover:text-[#F4F0FA]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.devlog.backToList}</span>
          </a>

          <div className="mt-8 rounded-xl border border-[#282333] bg-[#100E17] p-8 sm:p-10">
            <h1 className="text-2xl font-semibold tracking-tight text-[#F4F0FA]">
              {t.devlog.notFoundTitle}
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#A19AAD]">
              {t.devlog.notFoundDescription}
            </p>
          </div>
        </section>
      );
    }

    return (
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <a
          href={buildPath(locale, 'devlog')}
          onClick={(e) => handleLink(e, buildPath(locale, 'devlog'))}
          className="inline-flex items-center gap-2 text-sm text-[#A19AAD] transition-colors hover:text-[#F4F0FA]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.devlog.backToList}</span>
        </a>

        <header className="mt-8 border-b border-[#282333] pb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#A19AAD]">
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
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#F4F0FA] text-balance sm:text-4xl">
            {activePost.title[locale]}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#A19AAD]">
            {activePost.summary[locale]}
          </p>
        </header>

        <div className="mt-8">
          <ContentRenderer blocks={activePost.content} locale={locale} />
        </div>
      </article>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Page Header */}
      <header className="border-b border-[#282333] pb-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#A19AAD]">
          <span className="text-[#B69AFF]">{t.heroStrip.philosophy}</span>
          <span aria-hidden="true" className="text-[#706A7B]">
            /
          </span>
          <span>{t.heroStrip.stack}</span>
        </div>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#F4F0FA] text-balance sm:text-4xl">
          {t.devlog.title}
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#A19AAD]">
          {t.devlog.subtitle}
        </p>
      </header>

      {/* Empty State when no devlog entries exist yet */}
      {devlogPosts.length === 0 ? (
        <div className="mt-10 space-y-10">
          <div className="relative overflow-hidden rounded-xl border border-[#282333] bg-[#100E17] p-8 sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 left-1/2 h-56 w-[420px] -translate-x-1/2 rounded-full bg-[#9B78F5]/10 blur-3xl"
            />
            <div className="relative mx-auto max-w-xl text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg border border-[#282333] bg-[#171321] text-[#B69AFF]">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>

              <h2 className="mt-5 text-xl font-semibold tracking-tight text-[#F4F0FA]">
                {t.devlog.emptyTitle}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A19AAD]">
                {t.devlog.emptyDescription}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#706A7B]">
                {t.devlog.emptySecondary}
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

          {/* Honest Scope Overview of Devlog Categories */}
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 border-t border-[#282333] pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {PLANNED_TOPICS[locale].map((topic, index) => (
              <div key={topic.title} className="space-y-1.5">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-xs font-mono text-[#706A7B] tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-sm font-medium text-[#F4F0FA]">
                    {topic.title}
                  </h3>
                </div>
                <p className="pl-6 text-sm leading-relaxed text-[#A19AAD]">
                  {topic.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Populated Devlog List View (activates automatically when entries are added) */
        <div className="mt-8 space-y-8">
          <div
            role="tablist"
            aria-label={t.devlog.categoriesAria}
            className="flex flex-wrap items-center gap-1.5"
          >
            {(
              ['all', 'release', 'architecture', 'ui', 'fix', 'experiment'] as const
            ).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    active
                      ? 'border border-[#9B78F5]/50 bg-[#171321] text-[#F4F0FA]'
                      : 'border border-[#282333] bg-[#100E17] text-[#A19AAD] hover:text-[#F4F0FA]'
                  }`}
                >
                  {t.devlog.categories[cat]}
                </button>
              );
            })}
          </div>

          <div className="divide-y divide-[#282333] border-y border-[#282333]">
            {filteredPosts.map((post) => {
              const href = buildPath(locale, 'devlog', post.slug);
              return (
                <article key={post.slug} className="py-7">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#A19AAD]">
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

                  <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#F4F0FA]">
                    <a
                      href={href}
                      onClick={(e) => handleLink(e, href)}
                      className="transition-colors hover:text-[#B69AFF]"
                    >
                      {post.title[locale]}
                    </a>
                  </h2>

                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#A19AAD]">
                    {post.summary[locale]}
                  </p>

                  <a
                    href={href}
                    onClick={(e) => handleLink(e, href)}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#B69AFF] transition-colors hover:text-[#F4F0FA]"
                  >
                    <span>{t.devlog.readMore}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
