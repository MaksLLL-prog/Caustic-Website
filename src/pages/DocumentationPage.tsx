import React, { useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  Clock,
  Cpu,
  Download,
  Github,
  Sliders,
  Terminal,
  Wrench,
} from 'lucide-react';
import { ContentRenderer } from '../components/ContentRenderer';
import { documentationSections } from '../data/documentation';
import {
  GITHUB_ISSUES_URL,
  GITHUB_URL,
  translations,
} from '../i18n/translations';
import { buildPath } from '../lib/router';
import type { DocCategoryId, Locale } from '../types/site';

interface DocumentationPageProps {
  locale: Locale;
  slug?: string;
  onNavigate: (path: string) => void;
}

function CategoryIcon({ id }: { id: DocCategoryId }) {
  const className = 'h-4 w-4 shrink-0';
  switch (id) {
    case 'getting-started':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'installation':
      return <Download className={className} aria-hidden="true" />;
    case 'build-run':
      return <Terminal className={className} aria-hidden="true" />;
    case 'configuration':
      return <Sliders className={className} aria-hidden="true" />;
    case 'architecture':
      return <Cpu className={className} aria-hidden="true" />;
    case 'troubleshooting':
      return <Wrench className={className} aria-hidden="true" />;
  }
}

export const DocumentationPage: React.FC<DocumentationPageProps> = ({
  locale,
  slug,
  onNavigate,
}) => {
  const t = translations[locale];

  const activeIndex = useMemo(() => {
    if (!slug) return 0;
    const found = documentationSections.findIndex((item) => item.id === slug);
    return found >= 0 ? found : 0;
  }, [slug]);

  const activeDoc = documentationSections[activeIndex];
  const prevDoc = activeIndex > 0 ? documentationSections[activeIndex - 1] : null;
  const nextDoc =
    activeIndex < documentationSections.length - 1
      ? documentationSections[activeIndex + 1]
      : null;

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header */}
      <header className="border-b border-[#282333] pb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-[#F4F0FA] text-balance sm:text-4xl">
          {t.documentation.title}
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#A19AAD]">
          {t.documentation.subtitle}
        </p>
      </header>

      {/* Mobile Category Selector */}
      <div className="mt-6 lg:hidden">
        <p className="mb-2.5 text-xs font-mono text-[#706A7B]">
          {t.documentation.sidebarLabel}
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {documentationSections.map((item) => {
            const active = item.id === activeDoc.id;
            const href = buildPath(locale, 'documentation', item.id);
            return (
              <a
                key={item.id}
                href={href}
                onClick={(e) => handleLink(e, href)}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-[42px] items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[#9B78F5]/60 bg-[#171321] text-[#F4F0FA]'
                    : 'border-[#282333] bg-[#100E17] text-[#A19AAD] hover:text-[#F4F0FA]'
                }`}
              >
                <span className="truncate">{item.title[locale]}</span>
                {item.status === 'coming-soon' && (
                  <span className="shrink-0 font-mono text-[10px] text-[#706A7B]">
                    {t.documentation.soonLabel}
                  </span>
                )}
              </a>
            );
          })}
        </div>
      </div>

      {/* 3-Column Documentation Layout */}
      <div className="mt-8 flex flex-col gap-10 lg:flex-row lg:items-start">
        {/* Left Sidebar Navigation */}
        <aside
          aria-label={t.documentation.sidebarLabel}
          className="hidden lg:sticky lg:top-24 lg:block lg:w-60 lg:shrink-0"
        >
          <p className="mb-3 px-3 text-xs font-mono text-[#706A7B]">
            {t.documentation.sidebarLabel}
          </p>
          <nav className="space-y-1">
            {documentationSections.map((item) => {
              const active = item.id === activeDoc.id;
              const href = buildPath(locale, 'documentation', item.id);
              return (
                <a
                  key={item.id}
                  href={href}
                  onClick={(e) => handleLink(e, href)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-[40px] items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm transition-colors duration-150 ${
                    active
                      ? 'border border-[#282333] bg-[#171321] font-medium text-[#F4F0FA]'
                      : 'border border-transparent text-[#A19AAD] hover:bg-[#100E17] hover:text-[#F4F0FA]'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={active ? 'text-[#B69AFF]' : 'text-[#706A7B]'}
                    >
                      <CategoryIcon id={item.id} />
                    </span>
                    <span className="truncate">{item.title[locale]}</span>
                  </span>
                  {item.status === 'coming-soon' && (
                    <span className="shrink-0 font-mono text-[11px] text-[#706A7B]">
                      {t.documentation.soonLabel}
                    </span>
                  )}
                </a>
              );
            })}
          </nav>
        </aside>

        {/* Main Reading Column */}
        <article className="min-w-0 flex-1">
          <div className="max-w-[68ch]">
            {/* Breadcrumb */}
            <div className="flex items-center gap-1.5 text-xs font-mono text-[#706A7B]">
              <span>{t.documentation.title}</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="text-[#B69AFF]">
                {activeDoc.title[locale]}
              </span>
            </div>

            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#F4F0FA] sm:text-3xl">
              {activeDoc.title[locale]}
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#A19AAD]">
              {activeDoc.description[locale]}
            </p>

            <div className="mt-8 border-t border-[#282333] pt-8">
              {activeDoc.status === 'available' ? (
                <ContentRenderer blocks={activeDoc.blocks} locale={locale} />
              ) : (
                <div className="rounded-xl border border-[#282333] bg-[#100E17] p-6 sm:p-8">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#282333] bg-[#171321] text-[#B69AFF]">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-[#F4F0FA]">
                    {t.documentation.comingSoonTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A19AAD]">
                    {t.documentation.comingSoonDescription}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#706A7B]">
                    {t.documentation.comingSoonNote}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#282333] bg-[#171321] px-3.5 py-2 text-xs font-medium text-[#F4F0FA] transition-colors hover:border-[#9B78F5]/60 whitespace-nowrap"
                    >
                      <Github className="h-3.5 w-3.5 text-[#A19AAD]" aria-hidden="true" />
                      <span>{t.documentation.viewRepo}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#706A7B]" aria-hidden="true" />
                    </a>
                    <a
                      href={GITHUB_ISSUES_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#282333] bg-[#09080D] px-3.5 py-2 text-xs font-medium text-[#A19AAD] transition-colors hover:border-[#9B78F5]/60 hover:text-[#F4F0FA] whitespace-nowrap"
                    >
                      <span>{t.documentation.reportIssue}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#706A7B]" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Previous / Next Documentation Pagination */}
            <nav
              aria-label={t.documentation.paginationAria}
              className="mt-12 grid grid-cols-1 gap-4 border-t border-[#282333] pt-6 sm:grid-cols-2"
            >
              {prevDoc ? (
                <a
                  href={buildPath(locale, 'documentation', prevDoc.id)}
                  onClick={(e) =>
                    handleLink(
                      e,
                      buildPath(locale, 'documentation', prevDoc.id)
                    )
                  }
                  className="group flex flex-col rounded-xl border border-[#282333] bg-[#100E17] p-4 transition-colors hover:border-[#9B78F5]/50"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#706A7B]">
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.documentation.previous}</span>
                  </span>
                  <span className="mt-1.5 text-sm font-medium text-[#F4F0FA] transition-colors group-hover:text-[#B69AFF]">
                    {prevDoc.title[locale]}
                  </span>
                </a>
              ) : (
                <div className="hidden sm:block" />
              )}

              {nextDoc && (
                <a
                  href={buildPath(locale, 'documentation', nextDoc.id)}
                  onClick={(e) =>
                    handleLink(
                      e,
                      buildPath(locale, 'documentation', nextDoc.id)
                    )
                  }
                  className="group flex flex-col items-end rounded-xl border border-[#282333] bg-[#100E17] p-4 text-right transition-colors hover:border-[#9B78F5]/50"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#706A7B]">
                    <span>{t.documentation.next}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="mt-1.5 text-sm font-medium text-[#F4F0FA] transition-colors group-hover:text-[#B69AFF]">
                    {nextDoc.title[locale]}
                  </span>
                </a>
              )}
            </nav>
          </div>
        </article>

        {/* Right Table of Contents */}
        {activeDoc.headings.length > 0 && (
          <aside
            aria-label={t.documentation.onThisPage}
            className="hidden xl:sticky xl:top-24 xl:block xl:w-52 xl:shrink-0"
          >
            <p className="mb-3 text-xs font-mono text-[#706A7B]">
              {t.documentation.onThisPage}
            </p>
            <ul className="space-y-2 border-l border-[#282333] pl-3.5">
              {activeDoc.headings.map((heading) => (
                <li key={heading.id}>
                  <a
                    href={`#${heading.id}`}
                    className="block text-xs leading-relaxed text-[#A19AAD] transition-colors hover:text-[#F4F0FA]"
                  >
                    {heading.title[locale]}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </section>
  );
};
