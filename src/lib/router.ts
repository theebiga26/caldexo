import { useEffect, useState } from 'react';

export const PRODUCT_PATH = '/product';

const LOCATION_EVENT = 'caldexo:location-change';

/**
 * Minimal client-side navigation that keeps the browser URL in sync.
 * The app is served as a single page, so this avoids a full reload while
 * still exposing real paths such as `/product`.
 */
export function navigate(path: string) {
  const next = path.startsWith('/') ? path : `/${path}`;
  if (window.location.pathname === next) {
    return;
  }
  window.history.pushState({}, '', next);
  window.dispatchEvent(new Event(LOCATION_EVENT));
  window.scrollTo(0, 0);
}

/** Reads the current pathname and re-renders when it changes. */
export function usePathname(): string {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);

  useEffect(() => {
    const sync = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', sync);
    window.addEventListener(LOCATION_EVENT, sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener(LOCATION_EVENT, sync);
    };
  }, []);

  return pathname;
}

export function isProductPath(pathname: string): boolean {
  return pathname.replace(/\/+$/, '') === PRODUCT_PATH;
}

/**
 * Smoothly scrolls to a landing page section by id without putting `#` into the URL.
 * Navigates back to `/` first if currently on another route (such as `/product`).
 */
export function scrollToSection(id: string) {
  const performScroll = () => {
    if (window.location.hash) {
      window.history.replaceState({}, '', window.location.pathname || '/');
    }
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (isProductPath(window.location.pathname)) {
    navigate('/');
    requestAnimationFrame(() => requestAnimationFrame(performScroll));
    return;
  }

  performScroll();
}
