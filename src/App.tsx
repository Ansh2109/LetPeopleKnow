import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AppRoute, Category, Prompt } from './types';
import { CATEGORIES, CATEGORY_BY_ID, CATEGORY_BY_SLUG } from './data/categories';
import { PROMPT_BY_SLUG } from './data/prompts';
import { trackEvent } from './lib/analytics';
import { CinematicIntro } from './components/intro/CinematicIntro';
import { Navbar } from './components/layout/Navbar';
import { BreadcrumbBar, BreadcrumbSegment } from './components/layout/BreadcrumbBar';
import { PageTransitionCurtain } from './components/layout/PageTransitionCurtain';
import { Footer } from './components/layout/Footer';
import { FloatingUniverse } from './components/floating/FloatingUniverse';
import { PromptDetailModal } from './components/prompts/PromptDetailModal';
import { SearchDiscoveryModal } from './components/prompts/SearchDiscoveryModal';
import { NichesShowcase } from './components/community/NichesShowcase';
import { CommunityBand } from './components/community/CommunityBand';
import { NichesPage } from './components/pages/NichesPage';
import { AboutPage } from './components/pages/AboutPage';
import { ContactPage } from './components/pages/ContactPage';
import { NotFoundPage } from './components/pages/NotFoundPage';

const INTRO_SESSION_KEY = 'lpk_intro_seen_v1';

function parseHashRoute(rawHash: string): AppRoute {
  const cleaned = rawHash.replace(/^#/, '').replace(/\/+$/, '') || '/';
  if (cleaned === '/' || cleaned === '/home' || cleaned === '/lpk-special') {
    return { page: 'universe', mode: 'special' };
  }
  if (cleaned === '/categories') {
    return { page: 'universe', mode: 'all-categories' };
  }
  if (cleaned === '/niches') {
    return { page: 'niches' };
  }
  if (cleaned === '/about') {
    return { page: 'about' };
  }
  if (cleaned === '/contact') {
    return { page: 'contact' };
  }
  if (cleaned.startsWith('/categories/')) {
    const slug = cleaned.slice('/categories/'.length);
    if (slug === 'lpk-special') {
      return { page: 'universe', mode: 'special' };
    }
    if (CATEGORY_BY_SLUG[slug]) {
      return { page: 'universe', mode: 'category', categorySlug: slug };
    }
    return { page: 'not-found', path: cleaned };
  }
  if (cleaned.startsWith('/prompts/')) {
    const slug = cleaned.slice('/prompts/'.length);
    const matched = PROMPT_BY_SLUG[slug];
    if (matched) {
      const matchedCategorySlug = CATEGORY_BY_ID[matched.categoryId]?.slug;
      return {
        page: 'universe',
        mode: matched.isSpecial ? 'special' : 'category',
        categorySlug: matched.isSpecial ? undefined : matchedCategorySlug,
        promptSlug: matched.slug,
      };
    }
    return { page: 'not-found', path: cleaned };
  }
  return { page: 'not-found', path: cleaned };
}

function buildHashForRoute(route: AppRoute): string {
  if (route.page === 'niches') return '#/niches';
  if (route.page === 'about') return '#/about';
  if (route.page === 'contact') return '#/contact';
  if (route.page === 'not-found') return `#${route.path}`;
  if (route.promptSlug) return `#/prompts/${route.promptSlug}`;
  if (route.mode === 'all-categories') return '#/categories';
  if (route.mode === 'category' && route.categorySlug) {
    return `#/categories/${route.categorySlug}`;
  }
  return '#/';
}

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(INTRO_SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const [route, setRoute] = useState<AppRoute>(() =>
    parseHashRoute(window.location.hash)
  );
  const [centeredCategory, setCenteredCategory] = useState<Category>(CATEGORIES[0]);
  const [transitionLabel, setTransitionLabel] = useState<string | null>(null);
  const transitionTimersRef = useRef<number[]>([]);

  const [lastUniverseState, setLastUniverseState] = useState<{
    mode: 'special' | 'all-categories' | 'category';
    categorySlug?: string;
  }>({ mode: 'special' });
  const [searchOpen, setSearchOpen] = useState(false);

  const clearTransitionTimers = () => {
    for (const id of transitionTimersRef.current) {
      window.clearTimeout(id);
    }
    transitionTimersRef.current = [];
  };

  useEffect(() => () => clearTransitionTimers(), []);

  const commitRoute = useCallback((next: AppRoute) => {
    setRoute(next);
    if (next.page === 'universe') {
      setLastUniverseState({ mode: next.mode, categorySlug: next.categorySlug });
    }
    const targetHash = buildHashForRoute(next);
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    trackEvent('page_view', {
      page: next.page,
      mode: next.page === 'universe' ? next.mode : next.page,
    });
  }, []);

  // Studio curtain transition when switching top-level pages
  const transitionToPage = useCallback(
    (next: AppRoute, label: string) => {
      const samePage = next.page === route.page && next.page !== 'universe';
      if (samePage) return;

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || next.page === route.page) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        commitRoute(next);
        return;
      }

      clearTransitionTimers();
      setTransitionLabel(label);

      const swapTimer = window.setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        commitRoute(next);
      }, 210);

      const clearTimer = window.setTimeout(() => {
        setTransitionLabel(null);
      }, 470);

      transitionTimersRef.current = [swapTimer, clearTimer];
    },
    [route.page, commitRoute]
  );

  // Sync browser Back / Forward navigation
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute(window.location.hash);
      setRoute(parsed);
      if (parsed.page === 'universe' && !parsed.promptSlug) {
        setLastUniverseState({
          mode: parsed.mode,
          categorySlug: parsed.categorySlug,
        });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Global Cmd/Ctrl + K search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleIntroComplete = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setShowIntro(true);
  }, []);

  const handleSelectUniverseMode = useCallback(
    (mode: 'special' | 'all-categories' | 'category', categorySlug?: string) => {
      if (mode === 'category' && categorySlug) {
        trackEvent('category_view', { slug: categorySlug });
      }
      commitRoute({ page: 'universe', mode, categorySlug });
    },
    [commitRoute]
  );

  const handleOpenPrompt = useCallback(
    (prompt: Prompt) => {
      trackEvent('prompt_view', { promptId: prompt.id, slug: prompt.slug });
      commitRoute({
        page: 'universe',
        mode: lastUniverseState.mode,
        categorySlug: lastUniverseState.categorySlug,
        promptSlug: prompt.slug,
      });
    },
    [commitRoute, lastUniverseState]
  );

  const handleClosePrompt = useCallback(() => {
    commitRoute({
      page: 'universe',
      mode: lastUniverseState.mode,
      categorySlug: lastUniverseState.categorySlug,
    });
  }, [commitRoute, lastUniverseState]);

  const activePrompt: Prompt | null = useMemo(() => {
    if (route.page === 'universe' && route.promptSlug) {
      return PROMPT_BY_SLUG[route.promptSlug] ?? null;
    }
    return null;
  }, [route]);

  const navigateUniverse = useCallback(
    (mode: 'special' | 'all-categories' = 'special') => {
      transitionToPage({ page: 'universe', mode }, 'LPK Universe');
    },
    [transitionToPage]
  );

  const navigateNiches = useCallback(() => {
    transitionToPage({ page: 'niches' }, '6 Community Niches');
  }, [transitionToPage]);

  const navigateAbout = useCallback(() => {
    transitionToPage({ page: 'about' }, 'About LPK®');
  }, [transitionToPage]);

  const navigateContact = useCallback(() => {
    transitionToPage({ page: 'contact' }, 'Contact & Links');
  }, [transitionToPage]);

  const jumpToCategoryInUniverse = useCallback(
    (slug: string) => {
      const next: AppRoute =
        slug === 'lpk-special'
          ? { page: 'universe', mode: 'special' }
          : { page: 'universe', mode: 'category', categorySlug: slug };
      const label = CATEGORY_BY_SLUG[slug]?.title ?? 'LPK Universe';
      if (route.page !== 'universe') {
        transitionToPage(next, label);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        commitRoute(next);
      }
    },
    [route.page, transitionToPage, commitRoute]
  );

  const scrollToNichesOnHome = useCallback(() => {
    const target = document.getElementById('lpk-niches');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Live animated Breadcrumb segments synced to page & centered floating category
  const breadcrumbSegments: BreadcrumbSegment[] = useMemo(() => {
    const root: BreadcrumbSegment = {
      label: 'LPK®',
      onClick: () => navigateUniverse('special'),
    };
    if (route.page === 'niches') {
      return [root, { label: '6 Community Niches', accent: true }];
    }
    if (route.page === 'about') {
      return [root, { label: 'About', accent: true }];
    }
    if (route.page === 'contact') {
      return [root, { label: 'Contact', accent: true }];
    }
    if (route.page === 'not-found') {
      return [root, { label: '404 · Not Found', accent: true }];
    }
    return [
      root,
      {
        label: 'Universe',
        onClick: () => handleSelectUniverseMode('special'),
      },
      {
        label: centeredCategory.title,
        accent: true,
      },
    ];
  }, [route.page, centeredCategory.title, navigateUniverse, handleSelectUniverseMode]);

  const breadcrumbHint = useMemo(() => {
    if (route.page === 'universe') {
      return `Orbit ${centeredCategory.indexLabel} of ${String(CATEGORIES.length).padStart(
        2,
        '0'
      )}`;
    }
    if (route.page === 'niches') return '6 Official WhatsApp & Instagram Groups';
    if (route.page === 'about') return 'Discover · Explore · Create';
    if (route.page === 'contact') return 'Instagram · WhatsApp · Email';
    return undefined;
  }, [route.page, centeredCategory.indexLabel]);

  return (
    <div className="min-h-screen bg-[#101010] text-white">
      <CinematicIntro visible={showIntro} onComplete={handleIntroComplete} />
      <PageTransitionCurtain transitionLabel={transitionLabel} />

      <Navbar
        route={route}
        onNavigateUniverse={navigateUniverse}
        onNavigateNiches={navigateNiches}
        onNavigateAbout={navigateAbout}
        onNavigateContact={navigateContact}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <BreadcrumbBar segments={breadcrumbSegments} rightHint={breadcrumbHint} />

      <main>
        <AnimatePresence mode="wait">
          {route.page === 'universe' && (
            <motion.div
              key="page-universe"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <FloatingUniverse
                mode={route.mode}
                activeCategorySlug={route.categorySlug}
                onSelectMode={handleSelectUniverseMode}
                onCenteredCategoryChange={setCenteredCategory}
                onOpenPrompt={handleOpenPrompt}
                onOpenSearch={() => setSearchOpen(true)}
                onScrollToNiches={scrollToNichesOnHome}
              />
              {/* Scroll-down Full-Page 6 Niches Showcase + Instagram & WhatsApp Community Hub */}
              <NichesShowcase onSelectCategory={jumpToCategoryInUniverse} />
              <CommunityBand />
            </motion.div>
          )}

          {route.page === 'niches' && (
            <motion.div
              key="page-niches"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
            >
              <NichesPage
                onSelectCategory={jumpToCategoryInUniverse}
                onBackToUniverse={() => navigateUniverse('special')}
              />
            </motion.div>
          )}

          {route.page === 'about' && (
            <motion.div
              key="page-about"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
            >
              <AboutPage
                onSelectCategory={jumpToCategoryInUniverse}
                onNavigateUniverse={navigateUniverse}
              />
            </motion.div>
          )}

          {route.page === 'contact' && (
            <motion.div
              key="page-contact"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
            >
              <ContactPage />
            </motion.div>
          )}

          {route.page === 'not-found' && (
            <motion.div
              key="page-not-found"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
            >
              <NotFoundPage
                missingPath={route.path}
                onReturnHome={() => navigateUniverse('special')}
                onOpenSearch={() => setSearchOpen(true)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer
        onNavigateUniverse={navigateUniverse}
        onNavigateNiches={navigateNiches}
        onNavigateAbout={navigateAbout}
        onNavigateContact={navigateContact}
        onOpenSearch={() => setSearchOpen(true)}
        onReplayIntro={handleReplayIntro}
      />

      <PromptDetailModal
        prompt={activePrompt}
        onClose={handleClosePrompt}
        onSelectPrompt={handleOpenPrompt}
        onSelectCategory={jumpToCategoryInUniverse}
      />

      <SearchDiscoveryModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectPrompt={handleOpenPrompt}
      />
    </div>
  );
}
