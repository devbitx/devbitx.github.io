# Sagar Nayal — Portfolio

A static portfolio for Sagar Nayal. No build step, no dependencies, no framework.

## What's on the page

- **Hero** — "HELLO, I'M SAGAR NAYAL" intro, headline "Research. Build. Explore.", the positioning paragraph, and CTAs *Explore My Work*, *Download CV*, *Let's Collaborate*; fills the first viewport
- **Quick facts** — current role, focus areas and contact details with copy buttons
- **Work** — six cards: sourcing/trade-data pipeline, VR dinosaur, Flood Fighter simulation, robotics and Technovation coaching, STEAM workshops, and this site itself
- **Experience** — a five-role timeline (2016 → present) with outcomes, plus education and languages
- **Contact** — a closing panel with email, LinkedIn and CV actions (`#contact`, linked from `links.html`)
- **Contact details** — general email `sagar.nayal@zohomail.in`; technical textiles / narrow fabric enquiries go to `sales13@texassociates.com`
- **Theme** — light mode by default; sun/moon toggle in the nav (choice saved in `localStorage` under `sagar-theme`, shared with `links.html`)
- **Links page** — `links.html`, a linktree-style page for all social/contact links
- **DevbitX Journal** — `journal.html` loads published posts from `articles/` automatically (GitHub API, jsDelivr fallback), with native share, LinkedIn and X sharing per article
- **Header quote** — a small Sanskrit strip ("कृष्णः सदा सहायते") above the menu; edit `.quote-bar` in `index.html`
- **Loading screen** — a short branded preloader, shared by both pages (`css/preloader.css`, `js/preloader.js`)

All section content comes from `assets/docs/Sagar_Nayal_CV.pdf`, so the page and the CV stay in sync.

Company is shown as **Textrades Associates && Texmax Ventures** (same owners).

## Structure

```text
.
├── 404.html                 # GitHub Pages custom 404 (served at https://devbitx.github.io/anything-missing)
├── index.html              # Landing page (hero, work, experience, contact)
├── journal.html            # DevbitX Journal listing (microblogs + articles)
├── links.html              # Linktree-style social links page
├── admin/
│   ├── index.html          # Decap CMS entry (also an installable web app)
│   ├── manifest.json       # Web app manifest (standalone install)
│   ├── icons/              # Home-screen icons (192, 512)
│   └── config.yml          # Decap config (GitHub backend, editorial workflow)
├── articles/               # Journal posts (markdown + front matter); listed automatically
├── css/
│   ├── base.css            # Theme tokens, reset, shared utilities
│   ├── landing.css         # Landing layout, work grid, timeline, contact, journal styles
│   ├── links.css           # Links page styles (self-contained theme)
│   └── preloader.css       # Shared loading screen
├── js/
│   ├── app.js              # Theme, copy, year, toast, reveal, scroll-spy
│   ├── links.js            # Theme, share, placeholder link handling
│   └── preloader.js        # Shared loading screen logic
├── cv/
│   ├── cv.html             # CV source (A4 print layout)
│   ├── cv.css              # CV print stylesheet
│   └── build.sh            # Regenerates the PDF with headless Chrome
├── assets/
│   ├── docs/
│   │   └── Sagar_Nayal_CV.pdf   # Downloadable CV (generated from cv/)
│   ├── images/
│   │   ├── work/           # Work card placeholders (01-trade-data.png … 06-stem-workshops.png)
│   │   └── images/        # Favicon, Apple touch icon, social preview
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

- **Content**: edit `index.html` — the hero copy, stats, work cards, timeline entries and contact panel are all plain markup.
- **Styles**: colours live as CSS variables at the top of `css/base.css` (dark and light blocks). Page layout, timeline, work grid and breakpoints are in `css/landing.css`.
- **Behaviour**: `js/app.js` handles the theme toggle, copy buttons, footer year, scroll reveal and nav scroll-spy — no dependencies.
- **Social links**: edit the cards in `links.html`. Create a new `.link-card` anchor for any profile you want to add, and mirror it in the `sameAs` array of the JSON-LD block.
- **CV**: edit `cv/cv.html` and run `bash cv/build.sh` to regenerate `assets/docs/Sagar_Nayal_CV.pdf`. It renders a single A4 page with headless Chrome using the local DejaVu Sans font; the result is real selectable text with clickable links, so it stays readable to applicant-tracking systems. Requires Chromium (`CHROME_PATH` overrides the binary).
- **Journal**: edit `articles/*.md` (front matter: `title`, `date`, `category`, `tags`) or use the Decap CMS at `admin/index.html`. `journal.html` reads the `articles/` folder from the repo on page load, so anything merged into `main` appears automatically — no HTML editing needed. Items with `draft: true` are hidden; with `publish_mode: editorial_workflow`, new items stay as pull requests until published. Each journal card and article view has a **Share** button (native share sheet on mobile, link copy as fallback) plus LinkedIn and X buttons.
- **Journal admin**: `admin/index.html` runs Decap CMS. Authentication uses Decap Turbo (hosted). Setup: (1) sign up at https://turbo.decapcms.org/signup and create an organization; (2) connect GitHub from the organization's **Git connection** page by installing the **Decap Turbo** GitHub App (slug `decap-turbo`) on the GitHub account that owns the repo (`devbitx`) — direct link: https://github.com/apps/decap-turbo; (3) create a site for this repo (repo `devbitx/devbitx.github.io`, branch `main`, config path `admin/config.yml`, admin URL `https://devbitx.github.io/admin`); (4) copy the `Site ID` (a UUID) from the site's Overview tab and set it in `admin/config.yml`:
  ```yaml
  backend:
    name: turbo-github
    turbo_site_id: <the site id>
  ```
- **Admin as an app**: open `https://devbitx.github.io/admin/` in Chrome on Android and choose **⋮ → Add to Home screen / Install app**. The manifest (`admin/manifest.json`) makes it launch standalone with the DevbitX icon, like a native app. No service worker or build step is involved; it is still the same Decap CMS.

## SEO

- Descriptive `<title>`, meta description, keywords, author and robots directives
- Canonical URL, Open Graph and Twitter/X card tags
- `Person` + `WebSite` JSON-LD structured data
- `robots.txt`, `sitemap.xml`, SVG favicon, Apple touch icon and a 1200×630 social preview (`assets/images/og-image.png`)

**Live site:** `https://devbitx.github.io/` — GitHub Pages, repo `devbitx.github.io`, branch `main`, served from root. If you move to a custom domain, update the URL in `index.html`, `links.html` (canonical, OG/Twitter URLs and JSON-LD), `robots.txt` and `sitemap.xml`.

## Deploy

The site is fully static (GitHub Pages, legacy build from `main`, no build step). The only build step is the CV PDF (`bash cv/build.sh`).
