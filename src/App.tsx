import { useEffect } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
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
      <div className="flex min-h-screen flex-col bg-[#09080D] text-[#F4F0FA]">
        <Navbar
          locale={locale}
          section={section}
          onNavigate={navigate}
          onSwitchLocale={switchLocale}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${locale}-${section}-${slug ?? ''}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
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
