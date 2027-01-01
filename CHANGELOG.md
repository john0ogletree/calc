# Changelog

Notable changes to calc.jao.life. Dates and times are Eastern Time (Augusta, Georgia), newest first.

## 2027-01-01

### 17:30 ET

- Add the shared search box from `search.embed.js`. It highlights matching words on the page. Keep the search script in the worker cache, bump the saved copy to `calc-page-v26`, and update the README.

## 2026-12-31

### 15:17 ET

- Make the calculator fill the screen width by dropping the width cap in `calc.css`, update the README, and bump the cache to `calc-page-v25`.

## 2026-12-30

### 16:31 ET

- Move the share card and install screenshots into single-file repos, update links and manifest screenshots, and bump the page cache to `calc-page-v24`.

### 14:38 ET

- Update the remaining jao.life labels and description text to use the GitHub Pages addresses, and bump the saved copy to `calc-page-v23`.

### 13:51 ET

- Move the page to `https://john0ogletree.github.io/calc/`, remove the custom domain and CNAME file, update manifest links, and bump the saved copy to `calc-page-v22`.

### 12:47 ET

- Load icons from `icon.jao.life`, allow `icon.jao.life` in the content security policy image list, and bump the saved copy to `calc-page-v21`.
### 12:18 ET

- Replace utility classes on the calculator page with semantic component names and bump the saved copy to `calc-page-v20`.

### 10:01 ET

- Load the page style sheet `calc.css` from `css.jao.life` after `kernel.css`, keep it in the service worker, and bump the saved copy to `calc-page-v19`.

### 09:03 ET

- Restore the regular page markup, class names and cache name used with the regular style sheet, and drop the utility-only conversion fixes.

## 2026-12-29

### 23:11 ET

- Center the badge text in the calculator header.

### 18:10 ET

- Use utility classes only for the page styles, shared footer, work-in-progress notice and 404 page. Remove the old class hooks from the markup and script, load `site.js?v=2`, and bump the cache to `calc-page-v19`.

## 2026-12-27

### 09:50 ET

- Show the work in progress notice in the calculator card under the header and in the footer, bump the cache to `calc-page-v18` and update the README.

## 2026-12-24

### 18:20 ET

- Load the shared helper script from `js.jao.life` as `https://js.jao.life/site.js?v=1`, allow `https://js.jao.life` in the content security policy, bump the cache to `calc-page-v17` and update the README.

## 2026-12-22

### 01:12 ET

- Point the Updates link in the footer and `404.html` at `updates.jao.life`, and update the Updated date to December 22, 2026.
- Bump the page cache to `calc-page-v16`.

## 2026-12-20

### 22:05 ET

- Replace the footer with the shared one: an About note, the updated date, links to `jao.life`, Updates and the privacy policy, and the Auto, Light and Dark theme switch. The footer still hides on compact screens. Add the shared `404.html`.
- Load the shared helper script `https://css.jao.life/site.js` from the head and allow `https://css.jao.life` in the content security policy. The theme choice is saved in this browser only under `jao-theme`; calculations are still not saved.
- Keep `https://css.jao.life/site.js` in the service worker beside the stylesheet for offline use. Bump the cache to `calc-page-v15`.
- Update the README.

## 2026-12-19

### 23:48 ET

- Use colon responsive class names on the calculator page, such as `max-w-300:text-23`, `max-h-480:gap-4`, `compact:p-35rem`, `print:hidden`, `motion-reduce:transition-none-2` and `can-hover:hover-bg-key-hover`. The page looks the same. Bump the cache to `calc-page-v14`.

### 23:05 ET

- Share more duplicate utility classes in `css.jao.life/kernel.css`, so the calculator page uses fewer class names and the shared stylesheet is smaller. The page looks the same. Bump the cache to `calc-page-v13`.

### 22:08 ET

- Share duplicate utility classes in `css.jao.life/kernel.css`, so the calculator page uses fewer class names and the shared stylesheet is smaller. The page looks the same. Bump the cache to `calc-page-v12`.

### 21:49 ET

- Go back to one global utility-first stylesheet. Remove the local `page.css` file, put the calculator page styles in `css.jao.life/kernel.css` as utility classes, and load only the shared stylesheet. Remove the page's own stylesheet from the content security policy and the service worker cache. Bump the cache to `calc-page-v11`.

### 20:47 ET

- Move the calculator page styles (`.page-calc`) into a local `page.css` file loaded after `kernel.css`. Allow the page's own stylesheet in the content security policy and keep it in the service worker cache. Bump the cache to `calc-page-v10`. The page looks the same.

## 2026-12-18

### 11:49 ET

- Switch the SVG tab icon to a dark tile with white art in dark mode.

### 03:16 ET

- Use the new John Ogletree branded favicon, ICO fallback and app icons.
- Mark the 192 px app icon as maskable too.

## 2026-12-17

### 20:55 ET

- Add a small ICO favicon fallback for old browsers, bookmarks and crawlers.
- Bump the page cache to v9.

### 20:04 ET

- Match the home screen and Apple touch icons to the new black J mark favicon.

### 19:29 ET

- Remove the noindex tag, so search engines can list the calculator.
- Allow the page to fetch its own files in the content security policy.
- Set a 12px floor on the small text, so the title, badge, note and footer stay legible on phones.
- Bump the page cache to v8.

### 19:18 ET

- Darken the muted text in light mode, so the function keys meet the contrast rule.

### 19:05 ET

- The calculator panel now scales with the screen at every size, and its parts size from the panel width.

### 18:42 ET

- Add phone and desktop screenshots to the web manifest, so the install prompt shows a preview of the calculator.

### 18:34 ET

- Add a web manifest and app icons, so the calculator can be added to a phone home screen and open full screen.
- Allow the manifest in the content security policy and set the browser bar colour for light and dark mode.
- Bump the page cache to v7.

### 18:24 ET

- Add a jao.life link to the footer.
- Bump the page cache to v6.

### 14:40 ET

- Load the tab icon from `media.jao.life/calc/favicon.svg` instead of an inline data URL.
- Allow `media.jao.life` in the content security policy for images.
- Bump the page cache to v5.

### 14:28 ET

- Add a local Privacy policy footer link below the calculator.
- Hide the footer on very short or narrow screens and in print.
- Bump the page cache to v4.

### 14:15 ET

- Remove the data repo and its shared script. Remove data.jao.life from the content security policy and stop caching the shared data files.
- Bump the page cache to v3.

### 13:32 ET

- Add the global footer from data.jao.life and allow data.jao.life in the content security policy.
- Keep the shared data script and data file in the service worker cache for offline use.
- Bump the page cache to v2.

### 13:10 ET

- Remove the workflow that moved this repo's pointer in the root repo.
- Remove the workflow note from the README.

## 2026-12-16

### 10:40 ET

- Show a share card from `media.jao.life/calc/og.png` when the calculator is shared.
- Add the canonical link and the Open Graph and Twitter card tags.
- Add the share card to the README.

## 2026-12-15

### 21:00 ET

- Add a service worker so the calculator opens and works offline.
- Keep the shared stylesheet in the service worker cache for offline use.
- Allow the page's own worker in the content security policy.
- Update the privacy note, meta description and README for offline use.

### 20:20 ET

- Move the calculator styles into the shared stylesheet at `css.jao.life/kernel.css` and remove the inline style block from the page.
- Use the `page-calc` class on the body so the shared stylesheet applies to the page.

### 20:16 ET

- Load the shared stylesheet from `https://css.jao.life/kernel.css` and allow it in the content security policy.
- Update the privacy note, meta description and README for the shared stylesheet.

### 20:06 ET

- Add a workflow that moves this repo's pointer in the root repo when `main` changes.
- Note the workflow in the README.

### 19:59 ET

- Add the private calculator page with inline styles and script, keyboard support and a layout for smartwatch to TV screens.
- Add the `CNAME` file for `calc.jao.life`.
- Add the README.
