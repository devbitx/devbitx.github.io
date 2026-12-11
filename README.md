# Sagar Nayal — Interactive Portfolio

A playful, interactive, static portfolio for Sagar Nayal. No build step, no dependencies.

## Things to try

- **Hero** — animated orbiting icons, rotating "I'm into…" phrases, count-up stats
- **About** — skill bars animate when scrolled into view
- **Expertise** — clickable tabs with animated panels (arrow keys work too)
- **Journey** — accordion timeline; tap a role to unfold it
- **Skills** — move your cursor through the constellation; pills repel and reconnect with lines
- **Highlights** — flip cards (click or Enter/Space)
- **Gallery** — a horizontal Polaroid reel you can drag, scroll sideways, or nudge with the left/right arrows and keyboard. It stops cleanly at the first and last frame (arrows disable at the ends, with a position counter) and keeps a lightbox (arrow keys / Esc). Placeholder SVGs live in `assets/images/`; replace them with your own photos by updating the `data-src` / `src` attributes on `.gallery-item` elements in `index.html`.
- **Playground** — a mini terminal: try `help`, `skills`, `experience`, `contact`, `theme`, `hire`
- **Contact** — real `mailto:`, LinkedIn and Google Maps hyperlinks, with separate copy buttons. General email is `sagar.nayal@zohomail.in`; technical textiles / narrow fabric inquiries go to `sales13@texassociates.com`. The About, Journey and terminal copy refer to **Textrades Associates && Texmax Ventures** (same owners).
- **Theme** — light mode by default, sun/moon toggle in the nav (choice saved in `localStorage` under `sagar-theme` and shared by `index.html`/`links.html`)
- **Links page** — `links.html`, a linktree-style page for all social/contact links
- **Header quote** — a small Sanskrit strip ("कृष्णः सदा सहायते") tucked above the main menu; edit it in `index.html` under `.quote-bar`
- **Loading screen** — a short branded preloader with the same Sanskrit line and a progress bar; shared by both pages (`css/preloader.css`, `js/preloader.js`)

Responsive on mobile, custom cursor on desktop, reduced-motion friendly.

## Structure

```text
portfolio/
├── index.html              # Main single-page site
├── links.html              # Linktree-style social links page
├── css/
│   ├── base.css            # Theme tokens, reset, global utilities
│   ├── layout.css          # Header, hero, section frames, contact, footer
│   ├── components.css      # Buttons, tabs, accordion, constellation, cards, terminal
│   ├── gallery.css         # Polaroid reel, frame styling and lightbox
│   ├── responsive.css      # Media queries and overrides (load last)
│   ├── links.css           # Links page styles
│   └── preloader.css       # Shared loading screen
├── js/
│   ├── core.js             # Shared helpers, theme, toast, cursor, footer
│   ├── nav.js              # Scroll progress, sticky header, active nav, mobile menu
│   ├── hero.js             # Reveal, counters, typing, magnetic buttons
│   ├── interactions.js     # Tabs, accordion, constellation, flip cards, copy buttons
│   ├── gallery.js          # Reel drag/arrows/bounded scroll, filters, lightbox
│   ├── terminal.js         # Playground commands
│   ├── links.js            # Theme, share, placeholder link handling
│   └── preloader.js        # Shared loading screen logic
├── assets/
│   ├── docs/
│   │   └── Sagar_Nayal_CV.pdf   # Downloadable CV
│   └── images/             # Place images/photos here
└── README.md
```

## Run locally

Because this is a static site, you can open `index.html` directly in a browser. For best results (and correct path behavior), serve it with a local server:

```bash
# from the portfolio/ directory
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Customize

- **Content**: edit `index.html` — sections are clearly marked (`About`, `Experience`, `Skills`, `Highlights`, `Contact`).
- **Styles**: theme colors are CSS variables at the top of `css/base.css`. Layout lives in `css/layout.css`, widgets in `css/components.css`, the gallery in `css/gallery.css`, and all breakpoints in `css/responsive.css`.
- **Behavior**: `js/core.js` holds shared helpers, theme and toast. Navigation is in `js/nav.js`, hero effects in `js/hero.js`, section widgets in `js/interactions.js`, the gallery in `js/gallery.js`, and terminal commands in `js/terminal.js`.
- **Social links**: edit the cards in `links.html`. For each placeholder, replace `href="#"` with your real URL and remove the `is-placeholder` class (and the `edit-badge` if you like). Then update the title/subtitle text to match.
- **CV**: replace `assets/docs/Sagar_Nayal_CV.pdf` with an updated file (keep the same name, or update the links in `index.html`).
- **Photo**: add an image to `assets/images/` and replace the `.profile-avatar` block in `index.html` with an `<img>`.

## SEO

Included out of the box:

- Descriptive `<title>`, meta description, keywords, author and robots directives
- Canonical URL, Open Graph and Twitter/X card tags
- `Person` + `WebSite` JSON-LD structured data
- `robots.txt`, `sitemap.xml`, SVG favicon, Apple touch icon and a 1200×630 social preview (`assets/images/og-image.png`)
- Semantic section labels, `<time>` elements, descriptive image `alt` text and image dimensions to reduce layout shift

**Live site:** `https://devbitx.github.io/` — GitHub Pages, repo `devbitx.github.io`, branch `main`, served from root. If you move to a custom domain, update the URL in `index.html`, `links.html` (canonical, OG/Twitter URLs and JSON-LD), `robots.txt` and `sitemap.xml`. If you change the OG image, update `og:image`, `twitter:image` and its dimensions.

## Deploy

Upload the entire `portfolio/` folder to any static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages, or any web server). No build step required.
