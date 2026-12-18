import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { NAV_LINKS } from '../data/siteConfig';
import { useScrolled } from '../hooks/useScrolled';
import { cn } from '../utils/cn';

export const Navbar = () => {
  const [openPath, setOpenPath] = useState(null);
  const scrolled = useScrolled(16);
  const { pathname } = useLocation();
  const isOpen = openPath === pathname;

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpenPath(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-300',
        scrolled || isOpen ? 'py-3.5 nav-scrolled' : 'py-5 bg-bg-primary/60 backdrop-blur-sm border-b border-white/[0.04]'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6">
          <Link
            to="/"
            className="inline-flex items-center shrink-0 rounded-lg"
          >
            <BrandLogo size="md" />
            <span className="sr-only"> Home</span>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'px-3.5 py-2 rounded-lg text-sm font-medium transition-colors relative',
                    isActive
                      ? 'text-text-primary bg-white/[0.06]'
                      : 'text-text-secondary hover:text-text-primary hover:bg-white/[0.03]'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-accent-secondary"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-accent-primary hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm"
            >
              Start a Project <ArrowRight size={15} />
            </Link>
          </div>

          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              className="text-text-secondary hover:text-text-primary p-2 rounded-lg border border-white/10 bg-surface"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <m.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="md:hidden overflow-hidden border-t border-white/[0.08] bg-bg-primary/95 backdrop-blur-xl mt-3"
          >
            <nav aria-label="Mobile Navigation" className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'block px-4 py-3 rounded-lg text-base font-medium transition-colors',
                      isActive
                        ? 'bg-surface text-accent-secondary border border-white/10'
                        : 'text-text-secondary hover:text-text-primary hover:bg-surface/60'
                    )
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              <div className="pt-3">
                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 bg-accent-primary hover:bg-blue-500 text-white px-5 py-3 rounded-lg text-base font-semibold transition-colors"
                >
                  Start a Project <ArrowRight size={16} />
                </Link>
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
};
