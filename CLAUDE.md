# Marzavas website

Guidance for Claude when working in this repo.

## Stack
- Next.js 15 (App Router) with TypeScript, React 19, Tailwind CSS v4
- Hosted on Vercel; repo: https://github.com/sceptermarketing/marzavas (default branch `main`)

## Layout
- `src/app/`: routes. Each page is `src/app/<route>/page.tsx`
- `src/app/layout.tsx`: root layout, fonts and default metadata
- `src/app/globals.css`: Tailwind import and theme tokens (`@theme inline`)
- `src/components/`: shared components (header, footer, sections)
- `public/`: static images and icons

## Conventions
- Use Tailwind utility classes; add theme colors and fonts as tokens in `globals.css`
- Use `next/image` for images and `next/link` for internal links
- Give each page its own `export const metadata` (title and description)
- Make every page responsive down to 375px width

## Before pushing
- `npm run lint` and `npm run build` must both pass

## Design source
- Figma file `7V9OIjUmsv2i20WHDyr6sy`, page "Marzawa"; Home = frame "Marzava V4 – Refined" (node 1113:1397), 1440px wide
- Fonts: headings Cormorant Garamond Bold (`font-serif`, `.heading-xl` = 48px); all body/UI text Helvetica
  (Figma "Text" style: 16px, 400, 150% line height, set on `body`); Gilda Display (`font-gilda`) for the "1957".
  Google fonts load via `next/font` in `layout.tsx`; Helvetica is a system font (Arial fallback on Windows/Android)
- Colors/tokens live in `src/app/globals.css` (`@theme inline`): surface #f6f6f6, neutral-100 #f5f5f5, charcoal #1d1c1c
- Layout: section backgrounds full width; content is fluid up to a 1920px column with Figma's side padding (80px sections, 56px header, 120px footer; 40px tablet, 20px phone). Fixed Figma columns become % of the section's content box (e.g. custom-process right column 597/1280 = 46.64%, bridal photo 519/1360 = 38.16%). Collections cards: 4 full + 32px of the 5th at any desktop width.

## Components
- `src/components/Header.tsx`, `Footer.tsx` (footer includes the CTA banner, visit-us block, subscribe and link columns)
- `src/components/home/*`: one file per Home section, composed in `src/app/page.tsx`
- `useLoopCarousel.tsx`: infinite carousel (arrows, swipe/drag, keyboard) used by Collections, Bridal and Testimonials;
  the hero slider lives in `home/Hero.tsx` (cross-fade, autoplay, dots)
- `Icon.tsx`: Figma "Xnix" line icons (vector + inset/bleed from Figma). `Button.tsx`: dark/light primary button
- Images exported from Figma live in `public/images` (`icons/`, `rings/`). Some are sprite sheets cropped with CSS
  offsets copied from Figma (`sprite-*.png`, `bridal-1/3.png`); keep those offsets if you touch them

## Scope (2026-12-01)
- Only the Home page is built for now (client request). Inner pages were built once and removed; a copy is in
  `~/Desktop/Marzava-other-pages-backup/src` (routes, page components, catalog data) to restore when asked.
- Menu and footer links point to future page URLs (`src/lib/site.ts`) and show the 404 page until those pages exist.
- Home features: hero slider, looping carousels, Design Your Ring panel (`components/design/DesignPanel.tsx`),
  footer newsletter, forms emailed via `/api/forms` (Resend; see `.env.example`), SEO/JSON-LD in `layout.tsx`.
