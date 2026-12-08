import { useEffect } from 'react';
import type { RouteNavItem } from '../content/types';

/**
 * Keeps document title, meta description, OpenGraph metadata, and canonical URL
 * synchronized per route for Marathi-first SEO.
 */
export function usePageMeta(route: RouteNavItem) {
  useEffect(() => {
    document.title = route.pageTitleMarathi;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', route.metaDescriptionMarathi);
    setMeta('meta[property="og:title"]', route.pageTitleMarathi);
    setMeta('meta[property="og:description"]', route.metaDescriptionMarathi);
    setMeta('meta[name="twitter:title"]', route.pageTitleMarathi);
    setMeta('meta[name="twitter:description"]', route.metaDescriptionMarathi);

    const canonicalUrl = `${window.location.origin}${route.path}`;
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);
  }, [route]);
}
