import { useCallback, useEffect, useState } from 'react';
import type { DocCategoryId, Locale, Section } from '../types/site';

export interface RouteState {
  locale: Locale;
  section: Section;
  slug?: string;
}

const VALID_LOCALES: readonly Locale[] = ['en', 'ru'];
const VALID_SECTIONS: readonly Section[] = ['devlog', 'roadmap', 'documentation'];
const VALID_DOC_SLUGS: readonly DocCategoryId[] = [
  'getting-started',
  'installation',
  'build-run',
  'configuration',
  'architecture',
  'troubleshooting',
];

export function parseRoute(pathname: string): {
  route: RouteState;
  needsRedirect: boolean;
  canonicalPath: string;
} {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') {
    return {
      route: { locale: 'en', section: 'devlog' },
      needsRedirect: true,
      canonicalPath: '/en/devlog',
    };
  }

  const segments = clean.split('/').filter(Boolean);
  const rawLocale = segments[0]?.toLowerCase();
  const rawSection = segments[1]?.toLowerCase();
  const rawSlug = segments[2];

  const locale: Locale = VALID_LOCALES.includes(rawLocale as Locale)
    ? (rawLocale as Locale)
    : 'en';

  const section: Section = VALID_SECTIONS.includes(rawSection as Section)
    ? (rawSection as Section)
    : 'devlog';

  let slug: string | undefined = rawSlug;
  if (section === 'roadmap') {
    slug = undefined;
  } else if (section === 'documentation') {
    if (slug && !VALID_DOC_SLUGS.includes(slug as DocCategoryId)) {
      slug = 'getting-started';
    }
  }

  const canonicalPath = buildPath(locale, section, slug);
  const needsRedirect = clean !== canonicalPath;

  return {
    route: { locale, section, slug },
    needsRedirect,
    canonicalPath,
  };
}

export function buildPath(
  locale: Locale,
  section: Section,
  slug?: string
): string {
  if (slug && (section === 'devlog' || section === 'documentation')) {
    return `/${locale}/${section}/${slug}`;
  }
  return `/${locale}/${section}`;
}

export function useRouter() {
  const [route, setRoute] = useState<RouteState>(() => {
    const parsed = parseRoute(window.location.pathname);
    if (parsed.needsRedirect) {
      window.history.replaceState(null, '', parsed.canonicalPath);
    }
    return parsed.route;
  });

  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseRoute(window.location.pathname);
      if (parsed.needsRedirect) {
        window.history.replaceState(null, '', parsed.canonicalPath);
      }
      setRoute(parsed.route);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((path: string, replace = false) => {
    const parsed = parseRoute(path);
    const target = parsed.canonicalPath;
    if (window.location.pathname !== target) {
      if (replace) {
        window.history.replaceState(null, '', target);
      } else {
        window.history.pushState(null, '', target);
      }
    }
    setRoute(parsed.route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const switchLocale = useCallback(
    (nextLocale: Locale) => {
      if (nextLocale === route.locale) return;
      const target = buildPath(nextLocale, route.section, route.slug);
      window.history.pushState(null, '', target);
      setRoute({
        locale: nextLocale,
        section: route.section,
        slug: route.slug,
      });
    },
    [route]
  );

  return { route, navigate, switchLocale };
}
