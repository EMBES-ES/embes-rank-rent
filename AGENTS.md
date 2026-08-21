# EMBES Rank & Rent — Agent Instructions

## Project overview

This repository contains the public EMBES directory. Its priorities are accurate
local SEO pages, fast static delivery, accessible navigation, truthful privacy
copy, and low-maintenance deployment.

## Stack and commands

- Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Radix UI.
- Bun is the only supported package manager. Do not add another lockfile.
- Run `bun run lint`, `bun run typecheck`, and `bun run build` before handoff.
- Keep `next.config.ts` type checking enabled. Do not hide build errors.

## Repository map

- `src/app/`: routes, metadata, root layout, and legal pages.
- `src/app/[...slug]/page.tsx`: service/location and location-hub SSG routes.
- `src/components/`: shared UI and page views.
- `src/lib/data.ts`: service and location source data.
- `src/lib/seo.ts`: local landing-page content and structured data.
- `src/lib/professional-availability.ts`: confirmed service/location capacity.
- `public/`: assets served by the application.
- `docs/`: operational documentation that must stay aligned with the code.

## Language and content

- Write code, identifiers, and code comments in English.
- Public UI and legal copy are Spanish unless localization is explicitly added.
- Do not invent legal identity, registration, service-verification, or professional
  profile claims. Use confirmed project data or request the missing information.
- Keep metadata, visible claims, structured data, and legal pages consistent.

## Routing and SEO

- One slug represents a location hub; two slugs represent a service/location page.
- Add reserved static routes under `src/app/<route>/page.tsx`; never dispatch them
  through the catch-all route.
- Preserve canonical URLs, breadcrumbs, semantic heading order, and JSON-LD.
- Generated copy must be deterministic and must not create unsupported claims.
- Do not create keyword-location pages unless EMBES genuinely handles requests
  for that combination. Avoid scaled pages with no user value.
- Keep every indexable URL in the sitemap, self-canonical metadata, and internal
  HTML links consistent.

## Privacy and analytics invariants

- Umami is the analytics source of truth. It runs without cookies, persistent
  identifiers, fingerprinting, or cross-site tracking.
- Do not gate the Umami tracker behind cookie consent while that configuration
  remains true. Do not label it as an optional analytics cookie.
- Never send names, email addresses, phone numbers, free-form messages, or other
  personal data in Umami URLs, event names, or event properties.
- Lead form data must be server-validated, rate-limited, excluded from logs and
  analytics, and sent only to the documented processor and recipient.
- Umami is enabled only when both public Umami variables are configured.
- AdSense is independent from Umami. Keep it disabled without
  `NEXT_PUBLIC_ADSENSE_CLIENT_ID` and `NEXT_PUBLIC_ADSENSE_CMP_READY=true`.
  Require a Google-certified CMP before enabling it for regulated regions.
- Any tracking, advertising, storage, or data-flow change must update
  `docs/analytics.md`, the privacy notice, and the legal pages in the same change.

## Engineering rules

- Prefer Server Components. Add `"use client"` only for browser state or effects.
- Validate untrusted server input before use and do not expose internal errors.
- Keep environment-specific values in environment variables and document them in
  `.env.example`; never commit `.env` or credentials.
- Reuse existing components and helpers before creating another abstraction.
- Preserve accessibility: keyboard operation, focus visibility, labels, semantic
  landmarks, and reduced-motion behavior.
- Do not commit `.next`, `node_modules`, PID files, logs, or tool output.

## Documentation and handoff

- Keep the README concise and use `docs/` for detailed operational topics.
- Document build-time versus runtime configuration explicitly.
- When behavior changes, update the nearest source-of-truth document.
- Report validation commands and any known limitation in the handoff.
