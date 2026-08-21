'use client';

import { useEffect } from 'react';

/**
 * Loads the Google AdSense script on the client after hydration.
 * Prevents hydration mismatch caused by AdSense modifying <head> on the client.
 */
export function AdSenseScript() {
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim();
  const cmpReady = process.env.NEXT_PUBLIC_ADSENSE_CMP_READY === 'true';

  useEffect(() => {
    if (!clientId || !cmpReady) return;

    // Avoid duplicate if already loaded
    if (document.querySelector('script[src*="adsbygoogle"]')) return;

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${clientId}`;
    script.crossOrigin = 'anonymous';
    document.head.appendChild(script);
  }, [clientId, cmpReady]);

  return null;
}
