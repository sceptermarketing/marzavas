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
- Fonts: headings Cormorant Garamond Bold (`font-serif`, `.heading-xl` = 48px); body/UI Helvetica (`font-sans`, system font);
  Arimo (`font-arimo`) and Gilda Display (`font-gilda`) where Figma uses them. Loaded via `next/font` in `layout.tsx`
- Colors/tokens live in `src/app/globals.css` (`@theme inline`): surface #f6f6f6, neutral-100 #f5f5f5, charcoal #1d1c1c
- Layout: content max width 1440, side padding 80px (header 56px, footer 120px), buttons 24/16 padding + 12px radius

## Components
- `src/components/Header.tsx`, `Footer.tsx` (footer includes the CTA banner, visit-us block, subscribe and link columns)
- `src/components/home/*`: one file per Home section, composed in `src/app/page.tsx`
- `Icon.tsx`: Figma "Xnix" line icons (vector + inset/bleed from Figma). `Button.tsx`: dark/light primary button
- Images exported from Figma live in `public/images` (`icons/`, `rings/`). Some are sprite sheets cropped with CSS
  offsets copied from Figma (`sprite-*.png`, `bridal-1/3.png`); keep those offsets if you touch them
