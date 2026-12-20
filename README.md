# bghri-genesis

Redesigned website for **Bangladesh Global Health and Research Institute (BGHRI)**, a platform of [GENESIS](https://genesisedu.info/). It is a fast, responsive static site with no build step, ready for GitHub Pages.

## Brand & theme

- **Indigo & Teal** theme anchored on the GENESIS brand indigo `#343D90`, with violet gradients and teal highlights. All colours are CSS variables at the top of `assets/css/styles.css`.
- Fonts: Sora for headings, Inter for body text, and Hind Siliguri for Bangla text, all loaded from Google Fonts.
- GENESIS branding appears in:
  - the top ecosystem bar
  - the header lockup ("A platform of GENESIS")
  - the hero badge
  - the *GENESIS family* section on the home page
  - the About page
  - the footer strip, which links to the GENESIS website, social pages and apps

## Pages

| File | Page |
|---|---|
| `index.html` | Home: hero, programs, featured courses, how it works, workshops, consultants, GENESIS family, FAQ |
| `courses.html` | All courses with GP / USG filter tabs and search (`courses.html?type=gp` or `?type=usg`) |
| `workshops.html` | Upcoming workshops with topic filter and search |
| `about.html` | Mission, vision, what we do, programs, future focus |
| `contact.html` | Contact details, message form, map |
| `verify.html` | Certificate verification |
| `join.html` | Doctor registration form |
| `404.html` | Not-found page |

Shared assets:

- `assets/css/styles.css`: all styles. Brand colours are CSS variables at the top of the file.
- `assets/js/main.js`: mobile menu, filters, form validation, certificate lookup.
- `assets/img/`: BGHRI logo, favicon and the GENESIS logos (`genesis-logo.png` and `genesis-logo-white.png`).

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Deploy on GitHub Pages

1. Push to the `main` branch.
2. In the repository, go to **Settings → Pages**, then under **Build and deployment** choose **Deploy from a branch**, select `main` and `/ (root)`, and save.
3. The site will be published at `https://<username>.github.io/bghri-genesis/`.
4. Optional custom domain: add it under **Settings → Pages → Custom domain**. GitHub creates a `CNAME` file for you.

All links are relative, so the site works both at a sub-path and on a custom domain.

## Before going live

- **Courses & workshops:** the listings in `courses.html`, `workshops.html` and `index.html` are sample entries. Replace the titles, durations, dates, venues and seat counts with real data.
- **Consultants:** replace the placeholder names in `index.html` with real profiles and photos.
- **Join form** (`join.html`) and **contact form** (`contact.html`): there is no server on GitHub Pages.
  - The contact form opens the visitor's email app with the message pre-filled.
  - The join form needs to be connected to a form service (e.g. Formspree, Google Forms) or your own API.
- **Certificate verification** (`verify.html`): replace the `lookupCertificate` function in `assets/js/main.js` with a call to the real certificate database. Remove the demo ID notice from `verify.html`.
- **GENESIS logos:** the GENESIS logos in `assets/img/` are small (170×36). Replace them with high-resolution or SVG versions from the GENESIS team for sharper display.
- **Legal pages:** Privacy Policy, Terms of Service and Disclaimer links in the footer currently point to `#`.
