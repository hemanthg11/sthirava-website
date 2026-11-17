# Sthirava — AI Trust & Assurance

Unpublished customer-facing marketing website, built with TanStack Start, React, TypeScript and Tailwind CSS. No backend, accounts, payments or assessment execution are connected.

## Pages

`/`, `/platform`, `/use-cases`, `/methodology`, `/resources`, `/book-a-walkthrough` share the site header and footer. `/brand-studio` is internal, unlinked and marked `noindex, nofollow` (not access-protected).

The walkthrough form validates locally and shows an honest confirmation: details are not sent or stored. Resources are sample editorial concepts, not published articles.

## Brand assets

- The header is already wired to `/images/sthirava-logo-light.webp`; the dark footer to `/images/sthirava-logo-dark.webp`, via `src/components/site/logo-assets.ts`.
- **Pending:** neither official image is accessible in this checkout or the available upload mounts. Do not redraw the official artwork. Supply the exact compressed files at those paths (or upload through Lovable Assets and update the module).
- `public/favicon.svg`: three stacked flat diamonds in Muted Blue, Coral and Harbour Ink, on Blue Mist.
- `src/assets/sthirava-trust-assurance.jpg.asset.json`: restrained 1200×630 sharing image with “AI Trust & Assurance”, referenced in each marketing page's metadata. Its absolute URL currently uses the unpublished preview origin.

## Development and checks

```sh
bun install
bun run dev
bun run test
bun run lint
```

2026-11-17 verification: all 28 tests pass; lint passes with seven non-blocking fast-refresh warnings; preview build reports OK. The previously reported two failing tests were not reproducible and required no test-logic changes. Formatting-only lint errors were corrected without changing layout or copy.

Browser verification covered all six pages on direct load, page metadata, desktop links, resource filtering/outlines, no horizontal overflow at 390px, mobile menu navigation/Escape, keyboard focus, required-form validation and local demo submission without a POST. No page exceptions occurred. Official header/footer images remain missing and visibly broken; they are the remaining asset blocker.

Nothing has been published.
