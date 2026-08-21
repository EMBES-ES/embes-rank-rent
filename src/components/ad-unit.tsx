'use client';

import { useEffect, useRef } from 'react';

/**
 * Reusable Google AdSense ad unit.
 *
 * Usage:
 *   <AdUnit slot="1234567890" format="auto" />
 *
 * @param slot - Your AdSense ad-slot ID from the AdSense dashboard.
 *             If not provided, the ad will not render (placeholder shown).
 * @param format - Ad format: 'auto' (responsive) | 'rectangle' | 'horizontal' | 'vertical'
 * @param className - Optional wrapper className for layout control.
 */
export function AdUnit({
  slot,
  format = 'auto',
  className = '',
}: {
  slot: string;
  format?: 'auto' | 'rectangle' | 'horizontal' | 'vertical';
  className?: string;
}) {
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim();
  const cmpReady = process.env.NEXT_PUBLIC_ADSENSE_CMP_READY === 'true';
  const adRef = useRef<HTMLModElement>(null);
  const pushed = useRef(false);

  useEffect(() => {
    if (pushed.current || !clientId || !cmpReady || !slot || !adRef.current) return;

    try {
      const w = window as unknown as Record<string, unknown[]>;
      if (!w['adsbygoogle']) w['adsbygoogle'] = [];
      (w['adsbygoogle'] as { push: (o: object) => void }).push({});
      pushed.current = true;
    } catch {
      // AdSense not loaded (e.g. ad blocker, dev environment)
    }
  }, [clientId, cmpReady, slot]);

  // Don't render the ins element if no slot is configured
  if (!clientId || !cmpReady || !slot) {
    return null;
  }

  return (
    <div className={`ad-container flex justify-center my-8 ${className}`}>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={clientId}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
