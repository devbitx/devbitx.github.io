# Sagar Nayal — Portfolio

A single-screen static portfolio for Sagar Nayal. No build step, no dependencies, no framework.

## What's on the page

Everything fits in one viewport on desktop (it stacks gently on phones, ~1.5 screens):

- **Intro** — name, one-line role, a two-line pitch, email/CV buttons and three stats
- **Quick facts** — current role, focus areas and contact details with copy buttons
- **Contact** — general email `sagar.nayal@zohomail.in`; technical textiles / narrow fabric enquiries go to `sales13@texassociates.com`
- **Theme** — light mode by default; sun/moon toggle in the nav (choice saved in `localStorage` under `sagar-theme`, shared with `links.html`)
- **Links page** — `links.html`, a linktree-style page for all social/contact links
- **Header quote** — a small Sanskrit strip ("कृष्णः सदा सहायते") above the menu; edit `.quote-bar` in `index.html`
- **Loading screen** — a short branded preloader, shared by both pages (`css/preloader.css`, `js/preloader.js`)

Company is shown as **Textrades Associates && Texmax Ventures** (same owners).

## Structure

```text
portfolio/
├── index.html              # Landing page (single screen)
├── links.html              # Linktree-style social links page
├── css/
│   ├── base.css            # Theme tokens, reset, shared utilities
│   ├── landing.css         # Landing page layout (header, hero, cards, footer)
│   ├── links.css           # Links page styles (self-contained theme)
│   └── preloader.css       # Shared loading screen
├── js/
│   ├── app.js              # Theme, copy buttons, footer year, toast
│   ├── links.js            # Theme, share, placeholder link handling
│   └── preloader.js        # Shared loading screen logic
├── assets/
│   ├── docs/
│   │   └── Sagar_Nayal_CV.pdf   # Downloadable CV
│   └── images/             # Favicon, Apple touch icon, social preview
└── README.md
```

## Run locally

This is a static site, so `index.html` opens directly in a browser. For correct path behaviour, serve it:

```bash
# from the portfolio/ directory
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Customize

- **Content**: edit `index.html` — the hero copy, the three stat figures and the three fact cards are all plain markup.
- **Styles**: colours live as CSS variables at the top of `css/base.css` (dark and light blocks). Page layout and breakpoints are in `css/landing.css`.
- **Behaviour**: `js/app.js` handles the theme toggle, copy buttons and footer year — about 80 lines, no dependencies.
- **Social links**: edit the cards in `links.html`. For each placeholder, replace `href="#"` with the real URL and remove the `is-placeholder` class (and the `edit-badge` if you like).
- **CV**: replace `assets/docs/Sagar_Nayal_CV.pdf` (keep the same name, or update the links in `index.html`).

## SEO

- Descriptive `<title>`, meta description, keywords, author and robots directives
- Canonical URL, Open Graph and Twitter/X card tags
- `Person` + `WebSite` JSON-LD structured data
- `robots.txt`, `sitemap.xml`, SVG favicon, Apple touch icon and a 1200×630 social preview (`assets/images/og-image.png`)

**Live site:** `https://devbitx.github.io/` — GitHub Pages, repo `devbitx.github.io`, branch `main`, served from root. If you move to a custom domain, update the URL in `index.html`, `links.html` (canonical, OG/Twitter URLs and JSON-LD), `robots.txt` and `sitemap.xml`.

## Deploy

Upload the contents of `portfolio/` to any static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages, or any web server). No build step required.
