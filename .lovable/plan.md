# Wide Room Therapy — Feature and Capability Analysis

No board docs exist (`docs/plans/` is absent). Reference docs used: `docs/design.md`, `docs/typography.md`, `docs/components.md`, reconciled with live code.

## Key discrepancy
- The meta description promises "specialty-filtered team bios". `TeamGrid` supports specialty filter chips (`role="group"`, `aria-pressed`, `aria-live` count), and every therapist has tags (anxiety, identity, couples, grief), but no page passes the `filters` prop, so no filter chips appear. Either add filters to /team or reword the copy.

## 1. UI/UX
- Pages: Home, /team, /offerings, /about, /contact (one content file, chosen by URL; unknown slugs show 404). Hidden admin: /sign-in, /admin/messages.
- BreathingHero: h1, lede, call-to-action link, photo, decorative animated "breathing" circle.
- EmblemBand: moss-green band with title, lede and links.
- SplitBlock: full-width photo and text panels in peach, sage and butter, with left/right alternation and 18px photo corners.
- TeamGrid: 4:5 portrait cards, photo zooms 1.03 on hover. Home and About open bios in a Radix Dialog (focus is restored on close). /team shows 7 bios inline with deep-link anchors (`/team#amara`) and a booking link.
- MenuList: groups with name, price and description, expanding with a "+" that rotates. Used for Sessions ($180 / $220 / $60 / from $900), FAQ (6 items) and Fees (including a $60–120 sliding scale).
- ValueColumns: three coloured value cards. QuoteRow: three testimonials at display size.
- Header: overlay header that adapts to the section beneath it, primary/secondary navigation, full-screen menu sheet on mobile, "Book a call" button.
- Footer: contact call-to-action, address and email, three-photo strip, social links, copyright.
- Scroll-reveal animations (`Reveal`, IntersectionObserver, "rise" variant, staggered order).

## 2. Typography
- Headings use Coconat at weight 400 (Regular, Demi and Bold are self-hosted woff2), line-height 1.06em, letter-spacing -0.01em.
- Body text uses Apfel Grotezk at weight 400 (Regular, Mittel, Satt and Fett woff2), line-height 1.4em. Labels use weight 500, uppercase, 0.06em tracking.
- Seven styles on a 16px base: h1 6.1rem (~98px), h2 4.24rem (~68px), h3 2.39rem, h4 1.75rem, large 1.5rem, body 1rem, small 0.88rem.
- Fluid root size: `max(base, 16px + 6.4*(100vw-1440px)/1440)`, which scales up above 1440px. On small screens, h1 drops to the h2 size.

## 3. Colour
- Moss #263a2e (primary and text), Oat #f4eee4 (background), Peach #f4c4a6, Sage #cdd8c1 (secondary), Butter #ead9a0, Accent #e78b62, Muted #ebe3d6.
- Borders and inputs are moss mixed at 22% and 30% (`color-mix`). Destructive is oklch(0.577 0.245 27.3).
- The pack is applied at runtime to `:root` CSS variables. A `.dark` scale exists in index.css, but the site never switches to it.

## 4. Spacing and layout
- 6-column grid with 1.25rem margin and gutter, changing to 12 columns with a 1.875rem margin at 1024px or wider.
- Header height 3.5rem, maximum page width 1440px, "soft" corners (18px on photos and dialogs, 0.5rem radius token).
- Easing: cubic-bezier(.165,.84,.44,1).

## 5. Responsive
- Tailwind breakpoints (sm, md, lg 1024px). Hamburger menu sheet below lg. Heroes use svh heights. SplitBlocks stack on mobile.

## 6. Performance
- WebP photos bundled through Vite. Fonts are self-hosted. TanStack Query uses a 30s staleTime, 1 retry and no refetch on focus.
- Lazy loading and responsive srcset are not implemented. Images use a plain `<img>`.

## 7. Accessibility
- Every photo has descriptive alt text. Each page has a single h1. Navigation is landmarked (Primary, Secondary, Menu).
- Decorative elements use `aria-hidden`. Dialogs use Radix focus trapping.
- Form fields use `aria-invalid` and `aria-describedby` for errors, and a `role="status"` success message.
- Animations respect `prefers-reduced-motion` (Reveal, hover zoom, menu plus).

## 8. SEO
- Title "Therapist Website Template | Lovable", plus description, og:type/title/description/site_name and twitter:card "summary".
- robots.txt is present. There is no JSON-LD, canonical, sitemap or per-route head.

## 9. Content
- 7 therapists (name, pronouns, credential, tags, bio), 4 offerings, 6 FAQs, 4 fees, 3 testimonials, visit hours and a crisis notice (988).
- Content is grouped by type in MenuList. Tag-based filtering is supported but not enabled (see discrepancy).

## 10. Theming
- Swappable style pack (`src/style-packs/*`) applied by `applySitePack`, which is restored when you leave the page.
- No user-facing dark-mode toggle (`next-themes` is installed but not used on the site).

## 11. Integrations and Cloud
- Contact form: required name, email and message. It inserts into `contact_messages` with subject "First call" and inquiry type "General Question".
- RLS: anonymous and signed-in users can insert, with database-level length and email-regex checks. Only the owner can select, update or delete.
- `profiles` table, `handle_new_user` trigger and `claim_site()` (the first signed-in user claims ownership of messages).
- Auth: Google and Apple OAuth through Lovable Cloud auth. A protected route guards /admin/messages (inbox table and detail panel).
- No storage, Realtime, deployed edge functions (only a `_shared/cron-auth.ts` helper), analytics or payments.

## 12. Developer experience
- TypeScript 5, ESLint 9 (react-hooks, react-refresh), Vitest + Testing Library + jsdom (tests for sequence, the type system, fonts and utils), lovable-tagger. No Prettier.

## 13. Name and slug
- Wide Room - Warm Therapy Practice Website
- `wide-room-warm-therapy-practice-website`

## 14. Stack
- Base: React 18.3, TypeScript 5.8, Vite 5.4 (SWC), Tailwind 3.4 + tailwindcss-animate, shadcn/ui on Radix, React Router 6.30.
- State and data: TanStack Query 5, React context (Auth, Filter, DataProvider).
- UI: Radix Dialog (others installed), lucide-react, @tabler/icons-react, sonner toasts, class-variance-authority, clsx, tailwind-merge, date-fns. No animation library; motion is done with custom CSS and IntersectionObserver.
- Forms: custom validated form. react-hook-form, @hookform/resolvers and zod are installed but not used by the contact form.
- Backend: Lovable Cloud (Postgres with RLS, Auth with Google and Apple OAuth) via @supabase/supabase-js and @lovable.dev/cloud-auth-js.

## Optional next step
If approved, save this analysis as a document in Files and/or turn on specialty filter chips on /team so the site matches the marketing copy.
