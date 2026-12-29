import { useCallback, useEffect, useState, type MouseEvent } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { CaldexoBrandMark } from '../ui/SharedUI';
import { navigate, scrollToSection } from '../../lib/router';

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'platform', label: 'Platform' },
  { id: 'features', label: 'Features' },
  { id: 'use-cases', label: 'Use Cases' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'contact', label: 'Contact' },
] as const;

type SiteHeaderProps = {
  variant?: 'landing' | 'product';
  revealOnScroll?: boolean;
};

export function SiteHeader({ variant = 'landing', revealOnScroll = false }: SiteHeaderProps) {
  const isProductPage = variant === 'product';
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  // Header "activates" (solid surface + shadow) as soon as the page scrolls.
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      setPastHero(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the nav item that matches the section currently in view.
  useEffect(() => {
    if (isProductPage) {
      return;
    }

    const onScroll = () => {
      const probe = window.scrollY + 120;
      let current = 'home';
      for (const item of NAV_ITEMS) {
        const section = document.getElementById(item.id);
        if (section && section.offsetTop <= probe) {
          current = item.id;
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = 'contact';
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isProductPage]);

  // Collapse the drawer when the viewport grows into the desktop nav layout.
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const onChange = () => {
      if (query.matches) {
        setMenuOpen(false);
      }
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  // Give keyboard users a quick way out of the mobile drawer.
  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const goToSection = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, id: string) => {
      event.preventDefault();
      setMenuOpen(false);
      scrollToSection(id);
    },
    []
  );

  const goToProduct = useCallback((event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setMenuOpen(false);
    navigate('/product');
  }, []);

  const headerSurface = scrolled
    ? 'bg-white/95 border-[#DDE5EE] shadow-[0_2px_16px_rgba(16,42,67,0.08)]'
    : 'bg-white/80 border-[#DDE5EE]/60 shadow-none';

  const visibilityClasses = revealOnScroll
    ? `fixed top-0 inset-x-0 transition-[background-color,box-shadow,border-color,transform,opacity] duration-300 ${
        pastHero
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : '-translate-y-full opacity-0 pointer-events-none'
      }`
    : 'sticky top-0 transition-[background-color,box-shadow,border-color] duration-300';

  return (
    <header
      className={`z-40 border-b backdrop-blur-md ${visibilityClasses} ${headerSurface}`}
    >
      <div className="mx-auto flex h-16 min-w-0 w-full items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand wordmark */}
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault();
            setMenuOpen(false);
            if (isProductPage) {
              navigate('/');
              requestAnimationFrame(() =>
                window.scrollTo({ top: 0, behavior: 'smooth' })
              );
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              window.history.replaceState({}, '', '/');
            }
          }}
          aria-label="Caldexo home"
          className="inline-flex shrink-0 items-center whitespace-nowrap rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
        >
          <CaldexoBrandMark />
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden min-w-0 items-center justify-center gap-6 xl:gap-8 text-xs xl:text-sm font-medium text-[#526075] lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = !isProductPage && activeSection === item.id;
            return (
              <a
                key={item.id}
                href="/"
                onClick={(event) => goToSection(event, item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`shrink-0 whitespace-nowrap border-b-2 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B] ${
                  isActive
                    ? 'border-[#087E8B] font-semibold text-[#102A43]'
                    : 'border-transparent hover:border-[#DDE5EE] hover:text-[#102A43]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Primary action pill + circular arrow + mobile drawer toggle (matches Hero top-right notch) */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href="/product"
            onClick={goToProduct}
            aria-current={isProductPage ? 'page' : undefined}
            className={`inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
              isProductPage
                ? 'bg-[#087E8B] text-white hover:bg-[#066671]'
                : 'bg-[#102A43] text-white hover:bg-[#087E8B]'
            }`}
          >
            Product
          </a>
          <a
            href="/product"
            onClick={goToProduct}
            aria-label="Open Product Page"
            title="Product Page"
            className={`hidden sm:flex w-8 h-8 sm:w-9 sm:h-9 rounded-full text-white items-center justify-center transition-colors ${
              isProductPage
                ? 'bg-[#087E8B] hover:bg-[#066671]'
                : 'bg-[#102A43] hover:bg-[#087E8B]'
            }`}
          >
            <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="lg:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#F4F7FA] border border-[#DDE5EE] text-[#102A43] hover:bg-[#087E8B] hover:text-white transition-colors flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile & tablet drawer (matches Hero mobile menu) */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-[#DDE5EE] bg-white/95 backdrop-blur-md px-4 pb-4 pt-3 shadow-xl sm:px-6 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = !isProductPage && activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href="/"
                  onClick={(event) => goToSection(event, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F4F7FA] text-[#087E8B]'
                      : 'text-[#102A43] hover:bg-[#F4F7FA] hover:text-[#087E8B]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="mt-3 pt-3 border-t border-[#DDE5EE] flex items-center gap-2">
            <a
              href="/"
              onClick={(event) => goToSection(event, 'contact')}
              className="flex-1 text-center py-2 rounded-full bg-[#102A43] text-white text-xs font-semibold"
            >
              Contact Us
            </a>
            <a
              href="/product"
              onClick={goToProduct}
              aria-current={isProductPage ? 'page' : undefined}
              className="flex-1 text-center py-2 rounded-full bg-[#087E8B] text-white text-xs font-semibold"
            >
              Product
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
