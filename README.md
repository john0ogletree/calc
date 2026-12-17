# calc.jao.life

A private calculator at [calc.jao.life](https://calc.jao.life).

## What this is

Two page files: `index.html` and `sw.js`. The calculator script sits inside the page. Its styles come from the shared stylesheet at [css.jao.life/kernel.css](https://css.jao.life/kernel.css), like the other sites. It also loads the shared data script at `data.jao.life`, which adds the global footer. A service worker keeps the page, that stylesheet, the shared data script and the shared data file in the browser, so the calculator opens and works with no network. It has no build step, no npm, no cookies, no tracking and no saved calculation history. Requests to other sites go only to the shared stylesheet and the shared data files, and a strict content security policy allows those, inline code and the page's own worker only. The share card is in the `media` repo, served at `media.jao.life`, at `calc/og.png`.

The calculator uses standard operator precedence. It also supports decimals, percent, sign change, backspace, repeated equals and keyboard input. It follows the light or dark setting of the device and scales from smartwatch screens to TVs.

## Share card

<img src="https://media.jao.life/calc/og.png" width="520" alt="The share card for the page">

This is `calc/og.png` in the `media` repo, 1200 × 630. It is the image that other sites show when a link to calc.jao.life is shared.

## Files

- `index.html` — the calculator page.
- `sw.js` — keeps the page, its shared stylesheet and the shared data files for offline use. The cache is named `calc-page-v2`; change that name when the page changes in a way the old copy must not keep.
- `CNAME` — the subdomain name for GitHub Pages.

The sites have no build step and no npm.
