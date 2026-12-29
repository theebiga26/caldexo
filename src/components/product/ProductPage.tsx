import { useEffect } from 'react';
import { SiteHeader } from '../site/SiteHeader';
import { SiteFooter } from '../site/SiteFooter';

export function ProductPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Product — Caldexo';

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const previousCanonical = canonical?.getAttribute('href') ?? null;
    if (canonical) {
      canonical.setAttribute('href', 'https://caldexo.net/product');
    }

    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    const previousOgUrl = ogUrl?.getAttribute('content') ?? null;
    if (ogUrl) {
      ogUrl.setAttribute('content', 'https://caldexo.net/product');
    }

    return () => {
      document.title = previousTitle;
      if (canonical && previousCanonical) {
        canonical.setAttribute('href', previousCanonical);
      }
      if (ogUrl && previousOgUrl) {
        ogUrl.setAttribute('content', previousOgUrl);
      }
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#172B4D]">
      <SiteHeader variant="product" />
      <main id="product" className="min-h-[50vh] flex-1 bg-white">
        <h1 className="sr-only">Product</h1>
        {/* Product page content goes here. */}
        <div data-product-content />
      </main>
      <SiteFooter variant="product" />
    </div>
  );
}
