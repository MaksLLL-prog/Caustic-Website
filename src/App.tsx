import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { CrystalPreloader } from './components/CrystalPreloader';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { translations } from './i18n/translations';
import { buildPath, useRouter } from './lib/router';
import { DevlogPage } from './pages/DevlogPage';
import { DocumentationPage } from './pages/DocumentationPage';
import { RoadmapPage } from './pages/RoadmapPage';

function updateMetaTag(
  selector: string,
  attribute: 'content' | 'href',
  value: string
) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute(attribute, value);
  }
}

export default function App() {
  const { route, navigate, switchLocale } = useRouter();
  const { locale, section, slug } = route;
  const [showLoader, setShowLoader] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!showLoader) return;
    const timer = window.setTimeout(() => {
      setShowLoader(false);
    }, 950);
    return () => window.clearTimeout(timer);
  }, [showLoader]);

  useEffect(() => {
    const seo = translations[locale].seo[section];
    const currentUrl =
      window.location.origin + buildPath(locale, section, slug);

    document.documentElement.lang = locale;
    document.title = seo.title;
    updateMetaTag('meta[name="description"]', 'content', seo.description);
    updateMetaTag('meta[property="og:title"]', 'content', seo.title);
    updateMetaTag('meta[property="og:description"]', 'content', seo.description);
    updateMetaTag('meta[name="twitter:title"]', 'content', seo.title);
    updateMetaTag(
      'meta[name="twitter:description"]',
      'content',
      seo.description
    );

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', currentUrl);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', currentUrl);
  }, [locale, section, slug]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{showLoader && <CrystalPreloader />}</AnimatePresence>

      <div className="flex min-h-screen flex-col bg-[#09080D] text-[#F4F0FA]">
        <Navbar
          locale={locale}
          section={section}
          onNavigate={navigate}
          onSwitchLocale={switchLocale}
        />

        <main className="relative flex-1 overflow-x-clip">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px]"
          >
            <div className="caustic-grid-bg absolute inset-0" />
            <motion.div
              animate={{
                opacity: [0.8, 1, 0.8],
                scale: [1, 1.04, 1],
              }}
              transition={{
                duration: 9,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute inset-0 bg-[radial-gradient(ellipse_55%_48%_at_50%_-5%,rgba(155,120,245,0.17),rgba(56,189,248,0.06)_42%,transparent_78%)]"
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${locale}-${section}-${slug ?? ''}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {section === 'devlog' && (
                <DevlogPage
                  locale={locale}
                  slug={slug}
                  onNavigate={navigate}
                />
              )}
              {section === 'roadmap' && <RoadmapPage locale={locale} />}
              {section === 'documentation' && (
                <DocumentationPage
                  locale={locale}
                  slug={slug}
                  onNavigate={navigate}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer locale={locale} onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}
