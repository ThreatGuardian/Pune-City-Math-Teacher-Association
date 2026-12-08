import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { FullScreenMenu } from './components/FullScreenMenu';
import { Footer } from './components/Footer';
import {
  OPENING_SESSION_KEY,
  OpeningAnimation,
} from './components/OpeningAnimation';
import { getRouteMeta } from './content/navigation';
import { LenisContext, useLenis } from './hooks/useLenis';
import { usePageMeta } from './hooks/usePageMeta';
import { useReducedMotion } from './hooks/useReducedMotion';
import { PageTransition } from './motion/primitives';
import { ScrollThemeProvider, useScrollTheme } from './theme/scrollTheme';

const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ActivitiesPage = lazy(() => import('./pages/ActivitiesPage'));
const ExaminationsPage = lazy(() => import('./pages/ExaminationsPage'));
const CommitteePage = lazy(() => import('./pages/CommitteePage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const NewsPage = lazy(() => import('./pages/NewsPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

function hasCompletedOpeningThisSession(): boolean {
  try {
    return window.sessionStorage.getItem(OPENING_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function markOpeningCompletedThisSession(): void {
  try {
    window.sessionStorage.setItem(OPENING_SESSION_KEY, '1');
  } catch {
    // Ignore storage unavailability in restricted contexts
  }
}

function AppShell() {
  const location = useLocation();
  const reducedMotion = useReducedMotion();
  const { setIsDarkTheme } = useScrollTheme();
  const menuTriggerRef = useRef<HTMLButtonElement | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // Play opening animation ONLY on initial site entry to `/` when unseen in current session
  const [openingActive, setOpeningActive] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return location.pathname === '/' && !hasCompletedOpeningThisSession();
  });

  const currentRoute = getRouteMeta(location.pathname);
  usePageMeta(currentRoute);

  // Smooth scrolling via Lenis; pauses cleanly while opening animation or full-screen menu is active
  const lenisRef = useLenis(openingActive || menuOpen, reducedMotion);

  // Reset scroll and scroll-theme cleanly on route transitions
  useEffect(() => {
    setIsDarkTheme(false);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, lenisRef, setIsDarkTheme]);

  // If user enters directly on an internal route, record session so navigating to `/` skips intro
  useEffect(() => {
    if (location.pathname !== '/') {
      markOpeningCompletedThisSession();
    }
  }, [location.pathname]);

  const handleOpeningComplete = useCallback(() => {
    markOpeningCompletedThisSession();
    setOpeningActive(false);
  }, []);

  const handleToggleMenu = useCallback(() => {
    setMenuOpen((prev) => !prev);
  }, []);

  const handleCloseMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  const isHomeRoute = location.pathname === '/';

  return (
    <LenisContext.Provider value={lenisRef}>
      <div className="flex min-h-screen flex-col bg-[var(--color-canvas)] text-[var(--color-ink-primary)]">
      {/* Skip-to-content accessibility link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[var(--color-ink-primary)] focus:px-4 focus:py-2 focus:text-[var(--color-canvas)]"
      >
        मुख्य मजकुरावर जा
      </a>

      {/* Signature Opening Animation (First-Entry Only + Session Gated) */}
      <OpeningAnimation
        active={openingActive}
        reducedMotion={reducedMotion}
        onComplete={handleOpeningComplete}
      />

      {/* Floating Apple-Grade Liquid Glass Navigation Bar (No Blue Progress Bar) */}
      <Header
        menuOpen={menuOpen}
        onToggleMenu={handleToggleMenu}
        menuTriggerRef={menuTriggerRef}
      />

      {/* Full-Screen 8-Route Editorial Navigation Menu */}
      <FullScreenMenu
        open={menuOpen}
        onClose={handleCloseMenu}
        triggerRef={menuTriggerRef}
        reducedMotion={reducedMotion}
      />

      {/* Route-Split Editorial Pages (Top clearance for floating nav on inner pages) */}
      <div
        id="main-content"
        className={`flex-1 ${isHomeRoute ? '' : 'pt-20 sm:pt-24'}`}
      >
        <Suspense
          fallback={
            <div className="editorial-container py-28 text-[0.95rem] text-[var(--color-ink-muted)]">
              लोड होत आहे…
            </div>
          }
        >
          <PageTransition routeKey={location.pathname}>
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/activities" element={<ActivitiesPage />} />
              <Route path="/examinations" element={<ExaminationsPage />} />
              <Route path="/committee" element={<CommitteePage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/news" element={<NewsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </PageTransition>
        </Suspense>
      </div>

        <Footer />
      </div>
    </LenisContext.Provider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollThemeProvider>
        <AppShell />
      </ScrollThemeProvider>
    </BrowserRouter>
  );
}
