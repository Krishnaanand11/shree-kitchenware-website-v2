import { useEffect } from 'react';
import { STORE_CONFIG } from '../config/storeConfig';

/**
 * Dynamically updates document title & meta description for SEO on every route.
 */
export function useDocumentMeta(title, description) {
  useEffect(() => {
    document.title = title
      ? `${title} | ${STORE_CONFIG.metaSuffix}`
      : `${STORE_CONFIG.brandName} — Upgrade Your Kitchen, Elevate Your Everyday.`;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'description';
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);
}
