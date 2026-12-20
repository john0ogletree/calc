# calc.jao.life

A private calculator at [calc.jao.life](https://calc.jao.life).

## What this is

Four files: `index.html`, `page.css`, `sw.js` and `manifest.webmanifest`. The calculator script sits inside the page. Its styles come from the shared stylesheet at [css.jao.life/kernel.css](https://css.jao.life/kernel.css), like the other sites, plus its own `page.css` for the calculator page styles (`.page-calc`). A service worker keeps the page and both stylesheets in the browser, so the calculator opens and works with no network. It has no build step, no npm, no cookies, no tracking and no saved calculation history. The only requests to another site are for that stylesheet, the tab icon and the app icons, and a strict content security policy allows those, the page's own stylesheet, inline code and the page's own worker and manifest only. Footer links go to `jao.life` and the privacy policy at `privacy.jao.life`. The tab icon, app icons and share card are in the `media` repo, served at `media.jao.life`, at `calc/favicon.svg`, `calc/icon-192.png`, `calc/icon-512.png`, `calc/apple-touch-icon.png` and `calc/og.png`. The SVG tab icon follows the light or dark setting of the device; the app icons stay black on white. A web manifest lets a visitor add the calculator to a phone home screen and open it full screen, with a preview of the page in the install prompt.

The calculator uses standard operator precedence. It also supports decimals, percent, sign change, backspace, repeated equals and keyboard input. It follows the light or dark setting of the device and scales from smartwatch screens to TVs.

## Share card

<img src="https://media.jao.life/calc/og.png" width="520" alt="The share card for the page">

This is `calc/og.png` in the `media` repo, 1200 × 630. It is the image that other sites show when a link to calc.jao.life is shared.

## Files

- `index.html` — the calculator page.
- `page.css` — the calculator page styles (`.page-calc`).
- `sw.js` — keeps the page, its page stylesheet and the shared stylesheet for offline use. The cache is named `calc-page-v10`; change that name when the page changes in a way the old copy must not keep.
- `manifest.webmanifest` — the name, colours, app icons and screenshots used when the page is added to a home screen.
- `CNAME` — the subdomain name for GitHub Pages.

The sites have no build step and no npm.
