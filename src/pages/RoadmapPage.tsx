import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  CircleDashed,
  Clock,
  Github,
  Info,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CrystalDivider } from '../components/CrystalDivider';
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
        <CheckCircle2 className="h-4 w-4 text-[#7DD3FC]" aria-hidden="true" />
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
      {/* Centered Header */}
      <header className="mx-auto max-w-3xl pb-4 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="bg-gradient-to-b from-[#F4F0FA] to-[#C8C0D8] bg-clip-text text-4xl font-semibold tracking-tight text-transparent text-balance sm:text-5xl"
        >
          {t.roadmap.title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[#A19AAD]"
        >
          {t.roadmap.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, delay: 0.09, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 flex justify-center"
        >
          <a
            href={GITHUB_ISSUES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#282333] bg-[#100E17] px-4 py-2 text-sm font-medium text-[#F4F0FA] transition-colors duration-150 hover:border-[#9B78F5]/60 hover:bg-[#171321] whitespace-nowrap"
          >
            <Github className="h-4 w-4 text-[#A19AAD]" aria-hidden="true" />
            <span>{t.roadmap.issuesCta}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#706A7B]" aria-hidden="true" />
          </a>
        </motion.div>

        <CrystalDivider className="mt-8" />
      </header>

      {/* Centered Early Stage Notice */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto mt-4 flex max-w-3xl items-center justify-center gap-3 rounded-xl border border-[#282333] bg-[#100E17]/80 px-5 py-3.5 text-center backdrop-blur-sm sm:text-left"
      >
        <Info
          className="hidden h-4 w-4 shrink-0 text-[#B69AFF] sm:block"
          aria-hidden="true"
        />
        <p className="text-sm leading-relaxed text-[#A19AAD]">
          {t.roadmap.stageNotice}
        </p>
      </motion.div>

      {/* Centered Status Filter Tabs */}
      <div
        role="tablist"
        aria-label={t.roadmap.filterAria}
        className="mt-7 flex flex-wrap items-center justify-center gap-2"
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
                className={`relative inline-flex min-h-[38px] items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  active
                    ? 'text-[#F4F0FA]'
                    : 'border border-[#282333] bg-[#100E17]/80 text-[#A19AAD] hover:border-[#9B78F5]/40 hover:text-[#F4F0FA]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="roadmap-filter-active"
                    transition={{
                      type: 'spring',
                      stiffness: 460,
                      damping: 36,
                    }}
                    className="absolute inset-0 rounded-lg border border-[#9B78F5]/60 bg-[#171321]"
                  />
                )}
                <span className="relative z-10">{t.roadmap.filters[statusKey]}</span>
                <span className="relative z-10 font-mono text-[11px] text-[#706A7B] tabular-nums">
                  {counts[statusKey]}
                </span>
              </button>
            );
          }
        )}
      </div>

      {/* Status Sections */}
      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className={`mx-auto mt-9 grid gap-6 ${
            filter === 'all' ? 'grid-cols-1 lg:grid-cols-3' : 'max-w-4xl grid-cols-1'
          }`}
        >
        {visibleStatuses.map((status) => {
          const items = counts.grouped[status];
          const headerAccent =
            status === 'in-progress'
              ? 'via-[#9B78F5]/60'
              : status === 'completed'
                ? 'via-[#7DD3FC]/55'
                : 'via-[#706A7B]/40';

          return (
            <div key={status} className="flex flex-col">
              <div className="relative flex items-center justify-between border-b border-[#282333] pb-3.5">
                <div className="flex items-center gap-2">
                  <StatusIcon status={status} />
                  <h2 className="text-sm font-semibold tracking-tight text-[#F4F0FA]">
                    {t.roadmap.statuses[status]}
                  </h2>
                </div>
                <span className="text-xs font-mono text-[#706A7B] tabular-nums">
                  {items.length}
                </span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent ${headerAccent} to-transparent`}
                />
              </div>

              {items.length === 0 ? (
                <div className="mt-4 rounded-xl border border-dashed border-[#282333] bg-[#100E17]/50 p-5 text-center">
                  <p className="text-sm text-[#706A7B]">
                    {filter === 'all'
                      ? t.roadmap.emptyColumn
                      : t.roadmap.emptyFilter}
                  </p>
                </div>
              ) : (
                <div
                  className={`mt-4 grid gap-4 ${
                    filter === 'all'
                      ? 'grid-cols-1'
                      : 'grid-cols-1 md:grid-cols-2'
                  }`}
                >
                  {items.map((item, idx) => (
                    <motion.article
                      key={item.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.22,
                        delay: idx * 0.04,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      whileHover={{ y: -2 }}
                      className="group relative overflow-hidden rounded-xl border border-[#282333] bg-gradient-to-b from-[#171321]/65 to-[#100E17]/95 p-5 shadow-[0_16px_40px_-24px_rgba(0,0,0,0.85)] transition-colors duration-150 hover:border-[#9B78F5]/50"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#9B78F5]/30 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      />
                      <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#706A7B]">
                        <div className="flex items-center gap-2">
                          <span>{item.area[locale]}</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={
                              item.status === 'in-progress'
                                ? 'text-[#B69AFF]'
                                : item.status === 'completed'
                                  ? 'text-[#7DD3FC]'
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
                      <h3 className="mt-2.5 text-base font-semibold tracking-tight text-[#F4F0FA] transition-colors group-hover:text-white">
                        {item.title[locale]}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#A19AAD]">
                        {item.description[locale]}
                      </p>
                    </motion.article>
                  ))}
                </div>
              )}
            </div>
          );
        })}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};
