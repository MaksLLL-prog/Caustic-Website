import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  CircleDashed,
  Clock,
  Github,
  Info,
} from 'lucide-react';
import { roadmapItems } from '../data/roadmap';
import { GITHUB_ISSUES_URL, translations } from '../i18n/translations';
import type { Locale, RoadmapItem, RoadmapStatus } from '../types/site';

interface RoadmapPageProps {
  locale: Locale;
}

const STATUS_ORDER: readonly RoadmapStatus[] = [
  'in-progress',
  'planned',
  'completed',
];

function StatusIcon({ status }: { status: RoadmapStatus }) {
  switch (status) {
    case 'in-progress':
      return <Clock className="h-4 w-4 text-[#B69AFF]" aria-hidden="true" />;
    case 'planned':
      return (
        <CircleDashed className="h-4 w-4 text-[#A19AAD]" aria-hidden="true" />
      );
    case 'completed':
      return (
        <CheckCircle2 className="h-4 w-4 text-[#9B78F5]" aria-hidden="true" />
      );
  }
}

export const RoadmapPage: React.FC<RoadmapPageProps> = ({ locale }) => {
  const t = translations[locale];
  const [filter, setFilter] = useState<'all' | RoadmapStatus>('all');

  const counts = useMemo(() => {
    const grouped: Record<RoadmapStatus, RoadmapItem[]> = {
      'in-progress': [],
      planned: [],
      completed: [],
    };
    for (const item of roadmapItems) {
      grouped[item.status].push(item);
    }
    return {
      all: roadmapItems.length,
      'in-progress': grouped['in-progress'].length,
      planned: grouped.planned.length,
      completed: grouped.completed.length,
      grouped,
    };
  }, []);

  const visibleStatuses =
    filter === 'all' ? STATUS_ORDER : ([filter] as const);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header */}
      <header className="flex flex-col gap-6 border-b border-[#282333] pb-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-semibold tracking-tight text-[#F4F0FA] text-balance sm:text-4xl">
            {t.roadmap.title}
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#A19AAD]">
            {t.roadmap.subtitle}
          </p>
        </div>

        <a
          href={GITHUB_ISSUES_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] shrink-0 items-center gap-2 self-start rounded-lg border border-[#282333] bg-[#100E17] px-4 py-2 text-sm font-medium text-[#F4F0FA] transition-colors duration-150 hover:border-[#9B78F5]/60 hover:bg-[#171321] whitespace-nowrap md:self-auto"
        >
          <Github className="h-4 w-4 text-[#A19AAD]" aria-hidden="true" />
          <span>{t.roadmap.issuesCta}</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#706A7B]" aria-hidden="true" />
        </a>
      </header>

      {/* Early Stage Honest Context */}
      <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#282333] bg-[#100E17] px-4 py-3.5">
        <Info
          className="mt-0.5 h-4 w-4 shrink-0 text-[#B69AFF]"
          aria-hidden="true"
        />
        <p className="text-sm leading-relaxed text-[#A19AAD]">
          {t.roadmap.stageNotice}
        </p>
      </div>

      {/* Status Filter Tabs */}
      <div
        role="tablist"
        aria-label={t.roadmap.filterAria}
        className="mt-8 flex flex-wrap items-center gap-2"
      >
        {(['all', 'in-progress', 'planned', 'completed'] as const).map(
          (statusKey) => {
            const active = filter === statusKey;
            return (
              <button
                key={statusKey}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(statusKey)}
                className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  active
                    ? 'border border-[#9B78F5]/60 bg-[#171321] text-[#F4F0FA]'
                    : 'border border-[#282333] bg-[#100E17] text-[#A19AAD] hover:text-[#F4F0FA]'
                }`}
              >
                <span>{t.roadmap.filters[statusKey]}</span>
                <span className="font-mono text-[11px] text-[#706A7B] tabular-nums">
                  {counts[statusKey]}
                </span>
              </button>
            );
          }
        )}
      </div>

      {/* Status Sections */}
      <div
        className={`mt-8 grid gap-6 ${
          filter === 'all' ? 'grid-cols-1 lg:grid-cols-3' : 'grid-cols-1'
        }`}
      >
        {visibleStatuses.map((status) => {
          const items = counts.grouped[status];
          return (
            <div key={status} className="flex flex-col">
              <div className="flex items-center justify-between border-b border-[#282333] pb-3">
                <div className="flex items-center gap-2">
                  <StatusIcon status={status} />
                  <h2 className="text-sm font-semibold tracking-tight text-[#F4F0FA]">
                    {t.roadmap.statuses[status]}
                  </h2>
                </div>
                <span className="text-xs font-mono text-[#706A7B] tabular-nums">
                  {items.length}
                </span>
              </div>

              {items.length === 0 ? (
                <div className="mt-4 rounded-xl border border-dashed border-[#282333] bg-[#100E17]/50 p-5">
                  <p className="text-sm text-[#706A7B]">
                    {filter === 'all'
                      ? t.roadmap.emptyColumn
                      : t.roadmap.emptyFilter}
                  </p>
                </div>
              ) : (
                <div
                  className={`mt-4 grid gap-3.5 ${
                    filter === 'all'
                      ? 'grid-cols-1'
                      : 'grid-cols-1 md:grid-cols-2'
                  }`}
                >
                  {items.map((item) => (
                    <article
                      key={item.id}
                      className="rounded-xl border border-[#282333] bg-[#100E17] p-5 transition-colors duration-150 hover:border-[#9B78F5]/40"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#706A7B]">
                        <div className="flex items-center gap-2">
                          <span>{item.area[locale]}</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={
                              item.status === 'in-progress'
                                ? 'text-[#B69AFF]'
                                : 'text-[#A19AAD]'
                            }
                          >
                            {t.roadmap.statuses[item.status]}
                          </span>
                        </div>
                        {item.issueUrl && item.issueNumber && (
                          <a
                            href={item.issueUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#A19AAD] transition-colors hover:text-[#B69AFF]"
                          >
                            <span>#{item.issueNumber}</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                      <h3 className="mt-2 text-base font-semibold tracking-tight text-[#F4F0FA]">
                        {item.title[locale]}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#A19AAD]">
                        {item.description[locale]}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
