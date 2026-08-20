'use client';

import { useEffect } from 'react';

/**
 * Loads the Google AdSense script on the client after hydration.
 * Prevents hydration mismatch caused by AdSense modifying <head> on the client.
 */
export function AdSenseScript() {
  useEffect(() => {
    // Avoid duplicate if already loaded
    if (document.querySelector('script[src*="adsbygoogle"]')) return;

    const script = document.createElement('script');
    script.async = true;
    script.src =
      'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9454248532693119';
    script.crossOrigin = 'anonymous';
    document.head.appendChild(script);
  }, []);

  return null;
}
