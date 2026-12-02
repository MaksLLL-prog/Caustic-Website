import React from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { GITHUB_ISSUES_URL, GITHUB_URL, translations } from '../i18n/translations';
import { buildPath } from '../lib/router';
import type { Locale, Section } from '../types/site';
import { CausticLogo } from './CausticLogo';

interface FooterProps {
  locale: Locale;
  onNavigate: (path: string) => void;
}

const SECTIONS: readonly Section[] = ['devlog', 'roadmap', 'documentation'];

export const Footer: React.FC<FooterProps> = ({ locale, onNavigate }) => {
  const t = translations[locale];

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <footer className="mt-auto border-t border-[#282333]/90 bg-[#09080D]">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-2 sm:text-left md:grid-cols-4">
          <div className="sm:col-span-2 flex flex-col items-center sm:items-start">
            <a
              href={buildPath(locale, 'devlog')}
              onClick={(e) => handleLinkClick(e, buildPath(locale, 'devlog'))}
              aria-label="caustic"
              className="inline-flex items-center transition-opacity duration-150 hover:opacity-90"
            >
              <CausticLogo className="h-7 w-auto" />
            </a>
            <p className="mt-3 text-sm font-medium text-[#B69AFF]">
              {t.footer.tagline}
            </p>
            <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[#706A7B]">
              {t.footer.stage}
            </p>
          </div>

          <div>
            <h2 className="text-xs font-medium text-[#F4F0FA]">
              {t.footer.sectionsHeading}
            </h2>
            <ul className="mt-3 space-y-2.5">
              {SECTIONS.map((item) => {
                const href = buildPath(locale, item);
                return (
                  <li key={item}>
                    <a
                      href={href}
                      onClick={(e) => handleLinkClick(e, href)}
                      className="text-sm text-[#A19AAD] transition-colors hover:text-[#F4F0FA]"
                    >
                      {t.nav[item]}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-medium text-[#F4F0FA]">
              {t.footer.projectHeading}
            </h2>
            <ul className="mt-3 space-y-2.5 flex flex-col items-center sm:items-start">
              <li>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-[#A19AAD] transition-colors hover:text-[#F4F0FA]"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.footer.repository}</span>
                  <ArrowUpRight className="h-3 w-3 text-[#706A7B]" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={GITHUB_ISSUES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-[#A19AAD] transition-colors hover:text-[#F4F0FA]"
                >
                  <span>{t.footer.issues}</span>
                  <ArrowUpRight className="h-3 w-3 text-[#706A7B]" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};
