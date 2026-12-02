import React, { useState } from 'react';
import { Github, Menu, X } from 'lucide-react';
import { GITHUB_URL, translations } from '../i18n/translations';
import { buildPath } from '../lib/router';
import type { Locale, Section } from '../types/site';
import { CausticLogo } from './CausticLogo';

interface NavbarProps {
  locale: Locale;
  section: Section;
  onNavigate: (path: string) => void;
  onSwitchLocale: (locale: Locale) => void;
}

const SECTIONS: readonly Section[] = ['devlog', 'roadmap', 'documentation'];

export const Navbar: React.FC<NavbarProps> = ({
  locale,
  section,
  onNavigate,
  onSwitchLocale,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = translations[locale];

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#282333] bg-[#09080D]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Left: Caustic Logo */}
        <a
          href={buildPath(locale, 'devlog')}
          onClick={(e) => handleLinkClick(e, buildPath(locale, 'devlog'))}
          aria-label="caustic"
          className="inline-flex shrink-0 items-center transition-opacity duration-150 hover:opacity-90 whitespace-nowrap"
        >
          <CausticLogo className="h-8 w-auto translate-y-[2px]" />
        </a>

        {/* Center: Primary Navigation */}
        <nav
          aria-label={t.nav.primaryAria}
          className="hidden md:flex items-center gap-7"
        >
          {SECTIONS.map((item) => {
            const isActive = section === item;
            const href = buildPath(locale, item);
            return (
              <a
                key={item}
                href={href}
                onClick={(e) => handleLinkClick(e, href)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative inline-flex h-16 items-center text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#F4F0FA]'
                    : 'text-[#A19AAD] hover:text-[#F4F0FA]'
                }`}
              >
                <span>{t.nav[item]}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#9B78F5]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Language Switcher + GitHub */}
        <div className="flex shrink-0 items-center gap-3">
          <div
            role="group"
            aria-label={t.nav.languageLabel}
            className="inline-flex items-center rounded-lg border border-[#282333] bg-[#100E17] p-0.5"
          >
            {(['en', 'ru'] as const).map((lang) => {
              const active = locale === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onSwitchLocale(lang)}
                  aria-pressed={active}
                  className={`min-h-[32px] px-2.5 text-xs font-mono uppercase tracking-wider rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#171321] text-[#B69AFF] border border-[#282333]'
                      : 'text-[#706A7B] hover:text-[#F4F0FA] border border-transparent'
                  }`}
                >
                  {lang}
                </button>
              );
            })}
          </div>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex min-h-[36px] items-center gap-2 rounded-lg border border-[#282333] bg-[#100E17] px-3 py-1.5 text-xs font-medium text-[#F4F0FA] transition-colors duration-150 hover:border-[#9B78F5]/60 hover:bg-[#171321] whitespace-nowrap shrink-0"
          >
            <Github className="h-3.5 w-3.5 text-[#A19AAD]" aria-hidden="true" />
            <span>{t.nav.github}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#282333] bg-[#100E17] text-[#A19AAD] transition-colors hover:text-[#F4F0FA] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#282333] bg-[#100E17] px-4 py-3 md:hidden">
          <nav aria-label={t.nav.mobileAria} className="flex flex-col gap-1">
            {SECTIONS.map((item) => {
              const isActive = section === item;
              const href = buildPath(locale, item);
              return (
                <a
                  key={item}
                  href={href}
                  onClick={(e) => handleLinkClick(e, href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#171321] text-[#F4F0FA] border border-[#282333]'
                      : 'text-[#A19AAD] hover:bg-[#171321]/60 hover:text-[#F4F0FA]'
                  }`}
                >
                  <span>{t.nav[item]}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#9B78F5]" />
                  )}
                </a>
              );
            })}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 flex min-h-[44px] items-center gap-2.5 rounded-lg border border-[#282333] px-3 text-sm font-medium text-[#A19AAD] transition-colors hover:text-[#F4F0FA]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>{t.nav.github}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
