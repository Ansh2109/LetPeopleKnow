import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Search, X } from 'lucide-react';
import { AppRoute } from '../../types';
import { LPKLogoBadge, LetPeopleKnowWordmark } from '../brand/LPKBrandMark';

interface NavbarProps {
  route: AppRoute;
  onNavigateUniverse: (mode?: 'special' | 'all-categories') => void;
  onNavigateNiches: () => void;
  onNavigateAbout: () => void;
  onNavigateContact: () => void;
  onOpenSearch: () => void;
}

/**
 * Aanstekelijk-inspired minimal 3-zone Top Bar with kinetic text-roll hover links
 * and shared-layout animated active underline.
 */
export function Navbar({
  route,
  onNavigateUniverse,
  onNavigateNiches,
  onNavigateAbout,
  onNavigateContact,
  onOpenSearch,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    {
      id: 'universe',
      label: 'Universe',
      href: '#/',
      active: route.page === 'universe',
      onClick: () => onNavigateUniverse('special'),
    },
    {
      id: 'niches',
      label: 'Niches',
      href: '#/niches',
      active: route.page === 'niches',
      onClick: onNavigateNiches,
    },
    {
      id: 'about',
      label: 'About',
      href: '#/about',
      active: route.page === 'about',
      onClick: onNavigateAbout,
    },
    {
      id: 'contact',
      label: 'Contact',
      href: '#/contact',
      active: route.page === 'contact',
      onClick: onNavigateContact,
    },
  ];

  const closeAndRun = (fn: () => void) => {
    setMobileMenuOpen(false);
    fn();
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#242424] bg-[#101010]/88 backdrop-blur-md">
      <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between gap-8 px-6 sm:px-10">
        {/* Zone 1: Official LPK Collage Logo + Single-line Let People Know® Lockup */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            closeAndRun(() => onNavigateUniverse('special'));
          }}
          className="group inline-flex items-center gap-3 whitespace-nowrap shrink-0"
          aria-label="Let People Know Home"
        >
          <LPKLogoBadge size="sm" />
          <LetPeopleKnowWordmark size="nav" />
        </a>

        {/* Zone 2: 4 Kinetic Rolling Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-9 text-sm font-medium md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                item.onClick();
              }}
              className={`relative py-2 transition-colors whitespace-nowrap shrink-0 ${
                item.active ? 'text-white' : 'text-[#A0A0A0] hover:text-white'
              }`}
            >
              <span className="lpk-roll-link">
                <span className="lpk-roll-primary">{item.label}</span>
                <span aria-hidden="true" className="lpk-roll-secondary">
                  {item.label}
                </span>
              </span>
              {item.active && (
                <motion.span
                  layoutId="lpk-nav-underline"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#C5FF45]"
                />
              )}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Search Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="group inline-flex items-center gap-2 rounded-full border border-[#303030] bg-[#181818] px-4 py-2 text-xs font-medium text-white transition-all duration-200 hover:border-[#C5FF45] hover:bg-[#C5FF45] hover:text-[#101010] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Search className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110" />
            <span>Search</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#303030] bg-[#181818] text-white md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-[#242424] bg-[#131313] md:hidden"
          >
            <div className="flex flex-col gap-1.5 px-6 py-5">
              {navItems.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.24 }}
                  onClick={() => closeAndRun(item.onClick)}
                  className={`flex min-h-[46px] items-center justify-between rounded-xl px-4 text-left font-display text-xl font-bold transition-colors cursor-pointer ${
                    item.active
                      ? 'bg-[#C5FF45] text-[#101010]'
                      : 'text-white hover:bg-[#1E1E1E]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs opacity-70 tabular-nums">
                    0{idx + 1}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
