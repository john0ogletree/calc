# calc.jao.life

A private calculator at [calc.jao.life](https://calc.jao.life).

## What this is

Two page files: `index.html` and `sw.js`. The calculator script sits inside the page. Its styles come from the shared stylesheet at [css.jao.life/kernel.css](https://css.jao.life/kernel.css), like the other sites. A service worker keeps the page and that stylesheet in the browser, so the calculator opens and works with no network. It has no build step, no npm, no cookies, no tracking and no saved calculation history. The only requests to another site are for that stylesheet and the tab icon, and a strict content security policy allows those, inline code and the page's own worker only. Footer links go to `jao.life` and the privacy policy at `privacy.jao.life`. The tab icon and share card are in the `media` repo, served at `media.jao.life`, at `calc/favicon.svg` and `calc/og.png`.

The calculator uses standard operator precedence. It also supports decimals, percent, sign change, backspace, repeated equals and keyboard input. It follows the light or dark setting of the device and scales from smartwatch screens to TVs.

## Share card

<img src="https://media.jao.life/calc/og.png" width="520" alt="The share card for the page">

This is `calc/og.png` in the `media` repo, 1200 × 630. It is the image that other sites show when a link to calc.jao.life is shared.

## Files

- `index.html` — the calculator page.
- `sw.js` — keeps the page and its shared stylesheet for offline use. The cache is named `calc-page-v6`; change that name when the page changes in a way the old copy must not keep.
- `CNAME` — the subdomain name for GitHub Pages.

The sites have no build step and no npm.
