# Lumière — Luxury Restaurant Website Template

A visually stunning, production-ready restaurant website template with exceptional UI/UX, smooth animations, reusable components, and clean code. Designed to feel comparable to Michelin-star restaurants and luxury hospitality brands.

## Quick Start

```bash
npm install
npm run dev      # Start dev server
npm run build    # Production build
npm run preview  # Preview production build
```

## Customization

### All content lives in one file

Every piece of text, every image, every menu item, and every setting is defined in a single file:

```
src/lib/site.config.ts
```

Open that file to customize:
- **Brand** — name, tagline, established year, location
- **Navigation** — links and call-to-action button
- **Hero** — background image, badge text, title, subtitle, description, buttons
- **Philosophy** — image, caption, heading, and three pillars of text
- **Menu** — course categories, dishes, descriptions, and wine pairings
- **Gallery** — images, alt text, and grid layout spans
- **Chef** — portrait, name, role, quote, biography, and credential stats
- **Experience** — ambiance image, and detail cards (hours, location, contact, reservations)
- **Testimonials** — press quotes, sources, and star rating
- **Reservations** — time slots, max party size, success/error messages
- **Footer** — address, phone, email, social links, accreditation

You should not need to edit any component files for normal content changes.

### Title formatting

In the config, titles use `{braces}` to mark words that render in italic gold. For example:

```ts
title: 'A reverence for the {ephemeral}'
```

renders as: "A reverence for the *ephemeral*" with the word "ephemeral" in gold italic.

### Images

All images use Pexels placeholder URLs. Replace them with your own hosted images by updating the `image` fields in `site.config.ts`. Recommended sizes are noted as comments inline.

### Icons

Icons are referenced by name (string) in the config and mapped to components in:

```
src/lib/icons.ts
```

To use a new icon, add it to the `icons` map in that file, then reference it by name in the config.

### Colors

The color system is defined in `tailwind.config.js` with six ramps: `ink` (neutral), `gold` (primary), `wine` (accent), `forest` (secondary), plus success/warning/error. Adjust the hex values there to re-theme the entire site.

### Fonts

Loaded via Google Fonts in `src/index.css`:
- **Cormorant Garamond** — display/headings (serif)
- **Inter** — body/UI (sans-serif)
- **Pinyon Script** — decorative accents

Replace the `@import` URL in `src/index.css` and the `fontFamily` entries in `tailwind.config.js` to change fonts.

## Reservations (Database)

The reservation form saves submissions to a Supabase database. The connection is pre-configured via environment variables — no setup required in this environment.

The `reservations` table schema:
- `name`, `email`, `phone` — guest contact
- `reservation_date`, `reservation_time`, `party_size` — booking details
- `special_requests` — optional dietary/occasion notes
- `status` — defaults to `pending`

Row-level security is enabled with policies allowing public insert (for the booking form) and select.

## Project Structure

```
src/
├── lib/
│   ├── site.config.ts    # All site content (single source of truth)
│   ├── icons.ts          # Icon name → component registry
│   ├── parseTitle.ts     # {italic} title parser
│   └── supabase.ts       # Supabase client
├── hooks/
│   ├── useReveal.ts        # Intersection Observer scroll reveal
│   ├── useScrolled.ts      # Scroll threshold detection
│   └── useScrollProgress.ts  # Page scroll progress
├── components/
│   ├── Navbar.tsx         # Scroll-aware nav + mobile menu
│   ├── Hero.tsx           # Cinematic full-screen hero
│   ├── Philosophy.tsx    # Three-pillar ethos section
│   ├── Menu.tsx           # Interactive tasting menu
│   ├── Gallery.tsx        # Masonry image grid
│   ├── Chef.tsx           # Chef profile + credentials
│   ├── Experience.tsx     # Hours/location/contact cards
│   ├── Testimonials.tsx   # Press quotes
│   ├── Reservations.tsx   # Booking form → Supabase
│   ├── Footer.tsx         # Contact + social + accreditation
│   ├── Reveal.tsx         # Scroll-reveal wrapper
│   ├── SectionHeading.tsx # Reusable section header
│   └── ScrollProgress.tsx # Top progress bar
└── App.tsx                # Page assembly
```

## Tech Stack

- React 18 + TypeScript
- Vite 5
- Tailwind CSS 3
- Lucide React (icons)
- Supabase (reservations database)

## License

This template is ready for commercial use and resale on template marketplaces.
