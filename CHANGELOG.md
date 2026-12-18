# Changelog

Notable changes to calc.jao.life. Dates and times are UTC, newest first.

## 2026-12-18

### 16:49 UTC

- Switch the SVG tab icon to a dark tile with white art in dark mode.

### 08:16 UTC

- Use the new John Ogletree branded favicon, ICO fallback and app icons.
- Mark the 192 px app icon as maskable too.

### 01:55 UTC

- Add a small ICO favicon fallback for old browsers, bookmarks and crawlers.
- Bump the page cache to v9.

### 01:04 UTC

- Match the home screen and Apple touch icons to the new black J mark favicon.

### 00:29 UTC

- Remove the noindex tag, so search engines can list the calculator.
- Allow the page to fetch its own files in the content security policy.
- Set a 12px floor on the small text, so the title, badge, note and footer stay legible on phones.
- Bump the page cache to v8.

### 00:18 UTC

- Darken the muted text in light mode, so the function keys meet the contrast rule.

### 00:05 UTC

- The calculator panel now scales with the screen at every size, and its parts size from the panel width.

## 2026-12-17

### 23:42 UTC

- Add phone and desktop screenshots to the web manifest, so the install prompt shows a preview of the calculator.

### 23:34 UTC

- Add a web manifest and app icons, so the calculator can be added to a phone home screen and open full screen.
- Allow the manifest in the content security policy and set the browser bar colour for light and dark mode.
- Bump the page cache to v7.

### 23:24 UTC

- Add a jao.life link to the footer.
- Bump the page cache to v6.

### 19:40 UTC

- Load the tab icon from `media.jao.life/calc/favicon.svg` instead of an inline data URL.
- Allow `media.jao.life` in the content security policy for images.
- Bump the page cache to v5.

### 19:28 UTC

- Add a local Privacy policy footer link below the calculator.
- Hide the footer on very short or narrow screens and in print.
- Bump the page cache to v4.

### 19:15 UTC

- Remove the data repo and its shared script. Remove data.jao.life from the content security policy and stop caching the shared data files.
- Bump the page cache to v3.

### 18:32 UTC

- Add the global footer from data.jao.life and allow data.jao.life in the content security policy.
- Keep the shared data script and data file in the service worker cache for offline use.
- Bump the page cache to v2.

### 18:10 UTC

- Remove the workflow that moved this repo's pointer in the root repo.
- Remove the workflow note from the README.

## 2026-12-16

### 15:40 UTC

- Show a share card from `media.jao.life/calc/og.png` when the calculator is shared.
- Add the canonical link and the Open Graph and Twitter card tags.
- Add the share card to the README.

### 02:00 UTC

- Add a service worker so the calculator opens and works offline.
- Keep the shared stylesheet in the service worker cache for offline use.
- Allow the page's own worker in the content security policy.
- Update the privacy note, meta description and README for offline use.

### 01:20 UTC

- Move the calculator styles into the shared stylesheet at `css.jao.life/kernel.css` and remove the inline style block from the page.
- Use the `page-calc` class on the body so the shared stylesheet applies to the page.

### 01:16 UTC

- Load the shared stylesheet from `https://css.jao.life/kernel.css` and allow it in the content security policy.
- Update the privacy note, meta description and README for the shared stylesheet.

### 01:06 UTC

- Add a workflow that moves this repo's pointer in the root repo when `main` changes.
- Note the workflow in the README.

### 00:59 UTC

- Add the private calculator page with inline styles and script, keyboard support and a layout for smartwatch to TV screens.
- Add the `CNAME` file for `calc.jao.life`.
- Add the README.
