import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { ARTIST_PROFILE } from '../data/artistData';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Music', to: '/music' },
  { label: 'About', to: '/about' },
  { label: 'Connect', to: '/connect' },
];

export const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#A078FF]/18 bg-[#0B0910]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <Link
          to="/"
          className="font-display text-sm sm:text-base font-bold tracking-tight text-white whitespace-nowrap shrink-0 transition-colors hover:text-[#A078FF]"
        >
          {ARTIST_PROFILE.wordmark}
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-[#FB4D9A]'
                    : 'text-[#C7BFE0] hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/connect#booking"
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#FB4D9A] px-4 py-2 font-display text-xs font-semibold tracking-wider text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#FB4D9A]/90 hover:-translate-y-0.5"
          >
            BOOKING
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-[#A078FF]/25 bg-[#13101C] text-white transition-colors hover:border-[#A078FF]/60"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden border-t border-[#A078FF]/18 bg-[#0B0910] px-4 py-5"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#1A1527] text-white'
                      : 'text-[#C7BFE0] hover:bg-[#13101C] hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/connect#booking"
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-[#FB4D9A] px-4 py-2.5 font-display text-xs font-semibold tracking-wider text-white transition-colors hover:bg-[#FB4D9A]/90"
            >
              BOOKING
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};
