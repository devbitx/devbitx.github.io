# Sagar Nayal — Portfolio

Hey there 👋  
This is the code behind my personal portfolio — a small, static site where I share who I am, the work I’ve done, and what I’m exploring.

It’s built with plain **HTML, CSS, and JavaScript**. No frameworks, no build tools, no heavy setup. Just open it up and it works.

**Live site:** https://devbitx.github.io/

## What’s inside

- **Home (`index.html`)** — A quick intro, selected work, experience timeline, and contact details.
- **Journal (`journal.html`)** — Short thoughts and longer write-ups, loaded from the `articles/` folder.
- **Links (`links.html`)** — A simple link-in-bio style page for my main profiles and contact links.
- **404 page (`404.html`)** — A friendly “page not found” page for broken links.
- **CV (`cv/`)** — The source for my CV and a script to generate the PDF.

## Run it locally

You can open `index.html` directly in a browser, but using a small local server is the smoothest way.

From the project folder:

```bash
python -m http.server 8000
```

Then visit: `http://localhost:8000`

> On some systems you may need `python3` instead of `python`, or `py -m http.server 8000` on Windows.

## Make changes

Here’s where to look when you want to update something:

- **Page content:** edit `index.html`, `journal.html`, or `links.html`.
- **Styles & colors:** `css/base.css` holds the theme tokens (colors, fonts, shared basics). Page-specific styles live in `css/landing.css` and `css/links.css`.
- **Behavior:** `js/app.js` handles things like the theme toggle, copy buttons, scroll reveal, and active nav state. `js/links.js` handles the links page.
- **Images & CV PDF:** stored in `assets/`.
- **Journal posts:** add or edit Markdown files in `articles/`. Each post uses front matter like `title`, `date`, `category`, and `tags`. Posts with `draft: true` stay hidden.

## Project map

```text
.
├── index.html          # Main portfolio page
├── journal.html        # Journal page
├── links.html          # Links page
├── 404.html            # Custom not-found page
├── articles/           # Journal posts (Markdown)
├── admin/              # Decap CMS admin (for writing journal posts)
├── assets/             # Images, icons, and documents
├── css/                # Styles
├── js/                 # Small scripts
├── cv/                 # CV source + PDF build script
├── TODO.md             # Notes for future improvements
└── README.md
```

## Journal notes

The journal reads posts from the `articles/` folder in the GitHub repo, so anything published to `main` shows up automatically.

If you prefer a writing UI, the admin panel is available at:

`https://devbitx.github.io/admin/`

It uses Decap CMS. If you’re setting it up fresh, you’ll need to connect the site in Decap Turbo and add the `turbo_site_id` in `admin/config.yml`.

## CV PDF

The CV is kept as a real, selectable PDF (good for sharing and ATS-friendly).

To regenerate it after editing `cv/cv.html`:

```bash
bash cv/build.sh
```

This uses headless Chrome/Chromium. If Chrome is in a custom location, set `CHROME_PATH` before running the script.

## Deploy

This site is deployed with **GitHub Pages** from the `main` branch (root folder).  
Push changes to `main`, and GitHub Pages takes care of the rest.

## A small note

This portfolio is meant to feel personal, simple, and easy to maintain. If something feels confusing or could be better, that’s probably a good next thing to improve.
