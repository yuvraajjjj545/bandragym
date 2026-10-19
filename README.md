# Wide Room Therapy

A small therapy practice's site: the care team with a bio for each therapist, ways to work together and their fees, an about page, and a contact form to book a free first call.

## Pages

- `/`: Home
- `/team`: Team
- `/offerings`: Offerings
- `/about`: About
- `/contact`: Contact


## Change the words

Every page's words are in `src/pages/site/wide-room.tsx`. The home page is `hero` and `after` (either may be empty); each other page is an entry under `pages`, with its `title` and `content`. The header and footer links are in the same file, under `header` and `footer`.

## Change the photos

Photos are listed in `src/pages/site/media.ts`, each with a `src` and an `alt`. Point `src` at your own image, and keep `alt` describing what the photo shows. Use images at least twice as wide as they appear on screen, so they stay sharp on high-resolution displays.

## Change the look

Colours, fonts and type sizes live in one file: `src/style-packs/wide-room.ts`. Change them there and most of the site follows. Some sections also set colours of their own: 6 colour values are typed straight into the files in `src/pages/site/` (search them for `#`); change those there too. See [docs/design.md](docs/design.md).

## Add a page

Add an entry under `pages` in `src/pages/site/wide-room.tsx`, with a `title` and its `content`, built from the components in [docs/components.md](docs/components.md). It appears at `/<its name>`. Add a link to it in the header or footer in the same file.

## Messages from the contact form

The contact form saves each message to the `contact_messages` table. Sign in at `/sign-in` and read them at `/admin/messages`.
