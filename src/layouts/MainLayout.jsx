import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from 'framer-motion';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { pageTransition } from '../utils/animations';

function ScrollRestoration() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export const MainLayout = () => {
  const { pathname } = useLocation();

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <ScrollRestoration />
        <div className="min-h-screen bg-bg-primary text-text-primary selection:bg-accent-primary/30 font-sans flex flex-col relative overflow-x-clip">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-accent-primary focus:text-white focus:text-sm focus:font-semibold"
          >
            Skip to main content
          </a>

          <Navbar />

          <AnimatePresence mode="wait" initial={false}>
            <m.main
              id="main-content"
              key={pathname}
              initial={pageTransition.initial}
              animate={pageTransition.animate}
              className="flex-grow pt-20"
            >
              <Outlet />
            </m.main>
          </AnimatePresence>

          <Footer />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
};
