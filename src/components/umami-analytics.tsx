import Script from "next/script";

const scriptUrl = process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL?.trim();
const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID?.trim();
const domains = process.env.NEXT_PUBLIC_UMAMI_DOMAINS?.trim();

export function UmamiAnalytics() {
  if (!scriptUrl || !websiteId) return null;

  return (
    <Script
      id="umami-analytics"
      src={scriptUrl}
      data-website-id={websiteId}
      data-domains={domains || undefined}
      strategy="afterInteractive"
    />
  );
}
