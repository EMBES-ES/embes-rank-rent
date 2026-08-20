/**
 * Google AdSense Configuration
 *
 * Slot IDs from the AdSense dashboard.
 * Leave a slot as empty string '' to hide that ad unit.
 *
 * NOTE: Using a single ad-slot ID for all placements is valid.
 *       AdSense will serve different ads based on the page context.
 *       To create more ad units for better reporting, go to:
 *       https://www.google.com/adsense → Unidades de anuncios
 */

export const AD_SLOTS = {
  /** Homepage — below hero image */
  HOME_HERO: '4372045724',

  /** Homepage — between services and locations sections */
  HOME_MID: '4372045724',

  /** Service-Location page — after benefits section */
  SERVICE_BENEFITS: '4372045724',

  /** Service-Location page — after FAQ section */
  SERVICE_FAQ: '4372045724',

  /** Location Hub page — after services grid */
  LOCATION_SERVICES: '4372045724',
} as const;
