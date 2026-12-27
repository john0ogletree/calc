# calc.jao.life

A private calculator at [calc.jao.life](https://calc.jao.life).

## What this is

Three files: `index.html`, `sw.js` and `manifest.webmanifest`. The calculator script sits inside the page. Its styles come from the shared stylesheet at [css.jao.life/kernel.css](https://css.jao.life/kernel.css), like the other sites, with the calculator page styles (`.page-calc`) as utility classes on the page elements. A service worker keeps the page, the shared stylesheet and the shared helper script in the browser, so the calculator opens and works with no network. It has no build step, no npm, no cookies, no tracking and no saved calculation history. The only saved value is the theme choice, kept in this browser only in local storage under `jao-theme` and never sent anywhere. The only requests to another site are for that stylesheet, the shared helper script at `js.jao.life/site.js?v=1`, the tab icon and the app icons, and a strict content security policy allows those, inline code and the page's own worker and manifest only. The helper script adds an Auto, Light and Dark switch to the footer. The footer has an About note, the updated date and links to `jao.life`, Updates and the privacy policy at `privacy.jao.life`. The tab icon, app icons and share card are in the `media` repo, served at `media.jao.life`, at `calc/favicon.svg`, `calc/icon-192.png`, `calc/icon-512.png`, `calc/apple-touch-icon.png` and `calc/og.png`. The SVG tab icon follows the light or dark setting of the device; the app icons stay black on white. A web manifest lets a visitor add the calculator to a phone home screen and open it full screen, with a preview of the page in the install prompt.

The calculator uses standard operator precedence. It also supports decimals, percent, sign change, backspace, repeated equals and keyboard input. It follows the light or dark setting of the device, or the choice from the footer switch (Auto, Light or Dark), and scales from smartwatch screens to TVs.

## Share card

<img src="https://media.jao.life/calc/og.png" width="520" alt="The share card for the page">

This is `calc/og.png` in the `media` repo, 1200 × 630. It is the image that other sites show when a link to calc.jao.life is shared.

## Files

- `index.html` — the calculator page.
- `sw.js` — keeps the page, the shared stylesheet and the shared helper script for offline use. The page shows the work in progress notice in the calculator card under the header and in the footer. The cache is named `calc-page-v18`; change that name when the page changes in a way the old copy must not keep.
- `404.html` — the shared not-found page.
- `manifest.webmanifest` — the name, colours, app icons and screenshots used when the page is added to a home screen.
- `CNAME` — the subdomain name for GitHub Pages.

The sites have no build step and no npm.
