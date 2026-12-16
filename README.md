# calc.jao.life

A private calculator at [calc.jao.life](https://calc.jao.life).

## What this is

One `index.html` file with the calculator script inside the page. Its styles come from the shared stylesheet at [css.jao.life/kernel.css](https://css.jao.life/kernel.css), like the other sites. It has no build step, no npm, no cookies and no saved data. The only request to another site is for that stylesheet, and a strict content security policy blocks all other outside content.

The calculator uses standard operator precedence. It also supports decimals, percent, sign change, backspace, repeated equals and keyboard input. It follows the light or dark setting of the device and scales from smartwatch screens to TVs.

## Files

- `index.html` — the calculator page.
- `CNAME` — the subdomain name for GitHub Pages.

The workflow in `.github/workflows/update-root-submodule.yml` moves this repo's pointer in [Link-in-bio](https://github.com/john0ogletree/Link-in-bio) when `main` changes.

The sites have no build step and no npm.
