# Wide Room Therapy

A small therapy practice's site: the care team with a bio for each therapist, ways to work together and their fees, an about page, and a contact form to book a free first call.

## Where things are

- Pages: `src/pages/site/wide-room.tsx` holds every page's content: home, /team, /offerings, /about, /contact. `src/pages/site/index.tsx` picks the page from the address.
- Photos: `src/pages/site/media.ts`, one entry per photo with its alt text.
- Look: `src/style-packs/wide-room.ts` sets the colours, fonts and type sizes. Change them there, not in components.
- Sections: `breathing-hero`, `contact-details`, `emblem-band`, `menu-list`, `quote-row`, `site-footer`, `site-header`, `split-block`, `statement-section`, `team-grid`, `value-columns` in `src/components/`.
- Contact form: saves to the `contact_messages` table; the admin pages read it.

## Rules

- Type comes from the pack's seven styles: `text-h1` to `text-h4`, `text-large`, body, `text-small`. Never set a font size or a font family in a component.
- Keep every page's single h1, and words people can read in its first screen.
- New database tables go through a migration, not by editing `supabase/migrations/` by hand.
