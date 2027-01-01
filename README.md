# john0ogletree.github.io/calc

A private calculator at [john0ogletree.github.io/calc](https://john0ogletree.github.io/calc).

## In plain words

This is a simple calculator that runs only in your browser.
Your numbers are not sent anywhere. They are not saved.
It works on a watch, a phone, a tablet, a computer, or a TV.

## Words used here

- **Style sheet:** a file that tells web pages how to look.
- **Helper script:** a small set of instructions that the browser runs.
- **Service worker:** a small helper that saves copies of a page and its files in the browser for offline use.
- **Web manifest:** a small setup file. It gives a page a name, colours, and icons, and lets a visitor add the page to a phone home screen.
- **Tab icon:** the small picture in a browser tab. **Home-screen icons:** the pictures on a phone's main screen. **Share card:** the picture shown when a link is shared.
- **Local storage (`localStorage`):** a small storage box inside the browser. It keeps data on this device only, not on a server.
- **Cookie:** a small file a website can ask your browser to store so it can remember you later. **Tracking:** tools that follow what you do across sites.
- **Install prompt:** the question a device shows when you choose to add a page to the home screen.
- **GitHub Pages:** the service that keeps the site's files online.

## What it does

The calculator uses the usual order of operations: multiplication and division come before addition and subtraction.
It also handles decimals, percent, sign change, backspace, repeated equals, and keyboard input.
It follows the light or dark setting of the device, or the choice from the footer switch: Auto, Light, or Dark.
The page loads the shared search box from `john0ogletree.github.io/search/search.embed.js`. It highlights the words that match on the page.

## Privacy and offline use

The site sets no cookies, has no tracking, and saves no calculation history.
The only saved choice is the theme, kept in this browser only, in local storage under `jao-theme`. It is never sent anywhere.

A service worker saves the page, the shared and page style sheets, the shared helper script, and the search box script in your browser.
The calculator then opens and works with no network.

The only requests to another site are for the shared and page style sheets at `john0ogletree.github.io/css`, the shared helper script at `john0ogletree.github.io/js`, the search box script at `john0ogletree.github.io/search`, the tab icon and home-screen icons, and the install screenshots when the install prompt asks for them.
A safety rule on the page allows only those requests, code written inside the page, and the page's own worker and web manifest.

The helper script adds the **Auto**, **Light**, and **Dark** buttons to the footer.
The footer has an About note, the updated date, and links to `john0ogletree.github.io/Link-in-bio`, Updates, and the privacy policy at `john0ogletree.github.io/privacy`.

## Pictures

The tab icon and home-screen icons are in the `icon` repo at `john0ogletree.github.io/icon/calc/`. The share card is in the `calc-og` repo at `john0ogletree.github.io/calc-og/og.png`.
The tab icon follows the light or dark setting of the device. The home-screen icons stay black on white.
The web manifest lets a visitor add the calculator to a phone home screen and open it full screen. The install prompt shows a preview of the page.

<img src="https://john0ogletree.github.io/calc-og/og.png" width="520" alt="The share card for the page">

This is `og.png` in the `calc-og` repo, 1200 × 630. It is the picture that other sites show when a link to john0ogletree.github.io/calc is shared.

## Files

- `index.html` — the calculator page. The calculator script sits inside the page.
- `sw.js` — the offline helper. The saved copy is named `calc-page-v25`. Change that name when the page changes in a way the old copy must not keep.
- `404.html` — the shared not-found page.
- `manifest.webmanifest` — the web manifest. It gives the page its name, colours, icons, and screenshots for the home screen.

The site has no build step, no ready-made code packages, and no server.
