# Keep Score: Pickleball - Website

Marketing and deep-link site for the "Keep Score: Pickleball" mobile app. Static
site deployed on **Cloudflare Pages**, with **Pages Functions** for dynamic
smart links.

## App identifiers

- iOS App Store: `https://apps.apple.com/app/id6763817681`
- Google Play: `https://play.google.com/store/apps/details?id=com.onthevinemedia.keepscorepickleball`
- iOS appID (Team plus bundle): `2A76QQ868A.com.onthevinemedia.keepscorepickleball`
- Android package: `com.onthevinemedia.keepscorepickleball`

## Layout

- `index.html`, `privacy.html`, `ratings.html`, `stickers.html`: static
  marketing pages. `stickers.html` (served at `/stickers`) embeds a Tally form
  (`https://tally.so/r/5BgXzd`) for requesting court stickers and shows an
  example sticker image (`keep-score-sticker-JJ-Byrne.jpg`). The Tally embed
  script is loaded from `https://tally.so/widgets/embed.js` with a direct-src
  fallback. "Stickers" is linked in the nav, drawer, and footer of every page.
- `functions/`: Cloudflare Pages Functions (file path maps to URL path).
  - `functions/app.js` serves `/app`: generic smart app link (no code). See below.
  - `functions/court/[code].js` serves `/court/:code`: per-court smart link. Same
    redirect logic, plus it shows the court code on the desktop landing page.
- `.well-known/apple-app-site-association`: iOS Universal Links. Lists the URL
  paths the app is allowed to open (`/app`, `/app/*`, `/court/*`).
- `.well-known/assetlinks.json`: Android App Links domain verification
  (delegates all URLs on the domain to the app via SHA-256 cert fingerprint).
- `_headers`: forces `Content-Type: application/json` on the two `.well-known`
  files (Cloudflare Pages otherwise serves them as text).

## Smart links (open app if installed, else send to the right store)

Two layers work together:

1. **OS interception (app installed).** iOS Universal Links and Android App Links
   let the OS open the app directly when the shared URL matches a path the app
   claims. The website advertises these paths in the `.well-known` files; the
   **app must also register the same paths** (iOS Associated Domains entitlement,
   Android manifest `intent-filter`). Without the matching app-side registration
   the OS will not intercept, and the URL just loads the web page below.
2. **Web fallback (app not installed).** The Function returns an HTML page whose
   inline script sniffs the User-Agent and calls `location.replace()` to the App
   Store (iOS) or Play Store (Android). Desktop falls through to a landing page
   with both store badges.

### `/app`: generic link

Single shareable URL with no court code. Store-redirect works immediately.
"Open the installed app" starts working once the app ships an update that
registers the `/app` path (the AASA file already lists it on the web side).

### `/court/:code`: per-court link

Already claimed by the app (`/court/*`), so app-open works today. Shows the
court code on the desktop landing page.

## Conventions

- **No em dashes or en dashes** anywhere in source (enforced by a global commit
  hook). Use hyphens, commas, or reworded sentences.
- Function HTML pages inline all CSS and JS and share the same Barlow-based
  visual style. When editing one smart-link page, keep the other visually in sync.
