# calc.jao.life

A private calculator at [calc.jao.life](https://calc.jao.life).

## What this is

One self-contained `index.html` file. The styles and script sit inside the page. It has no build step, no npm, no network requests, no cookies and no saved data. It loads no outside files, and a strict content security policy blocks outside content.

The calculator uses standard operator precedence. It also supports decimals, percent, sign change, backspace, repeated equals and keyboard input. It follows the light or dark setting of the device and scales from smartwatch screens to TVs.

## Files

- `index.html` — the calculator page.
- `CNAME` — the subdomain name for GitHub Pages.

The workflow in `.github/workflows/update-root-submodule.yml` moves this repo's pointer in [Link-in-bio](https://github.com/john0ogletree/Link-in-bio) when `main` changes.

The sites have no build step and no npm.
