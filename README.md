# Developer KS Portfolio

<h3 align="center">Abedin Hyseni | Full-Stack Developer</h3>

<p align="center">
  <img src="https://github.com/developerksportfolio/portfolio/blob/main/cover.png?raw=true" alt="DeveloperKSPortfolio" />
</p>

## Overview

Static personal portfolio website deployed to GitHub Pages. Built with plain HTML, CSS/SCSS, and vanilla JavaScript — no build tools or package managers required.

**Live:** [https://www.developerks.website](https://www.developerks.website)

## Pages

| File | Description |
|------|-------------|
| `index.html` | Landing/hero page with navigation toolbar, contact info, and image gallery |
| `portfolio.html` | Skills and work portfolio detail page |
| `links.html` | Curated developer resource links organized by category |

## Local Development

```bash
# Python
python3 -m http.server 8080

# or Node.js
npx serve .
```

Open `http://localhost:8080` in a browser, or open the HTML files directly from the filesystem.

## Deployment

Pushing to `main` automatically deploys the site via GitHub Actions to GitHub Pages.

## Stack

- HTML5, CSS3 (SCSS source compiled to CSS)
- Vanilla JavaScript
- Font Awesome 5 (icons)
- Google Fonts – Poppins
- FsLightbox (vendored, image gallery)
- Google Analytics / Google Tag Manager
- Cookiebot (consent management)

## Contact

- **Email:** info@developerks.website
- **Website:** [https://www.developerks.website](https://www.developerks.website)

## Design and styles

All three pages load `css/style.css` for the shared layout, colors, navigation and responsive rules. `css/style.scss` is the matching source (currently plain CSS, which is valid SCSS); keep both files synchronized when editing. `css/portfolio.css` adds the gallery and resource-library layouts. The legacy `css/social.css` is no longer loaded.

Technology categories use native `<details>` elements, so they also work without JavaScript. `js/index.js` filters the resource library and reveals linked resource sections. Gallery images still open with FsLightbox. Local changes are not published until deployment.
