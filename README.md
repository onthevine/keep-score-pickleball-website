# Keep Score: Pickleball - Website

Marketing and deep-link website for the **Keep Score: Pickleball** mobile app,
deployed on Cloudflare Pages.

## Pages

- `/` - home / marketing page.
- `/ratings` - how the Glicko-2 skill ratings work.
- `/stickers` - request free court stickers with custom QR codes, via an
  embedded Tally form. Shows an example sticker.
- `/privacy` - privacy policy.

## Smart app links

Share one URL and it does the right thing on every device:

| Link | Behavior |
| --- | --- |
| `/app` | Generic link. Opens the app if installed, otherwise sends the visitor to the App Store (iOS) or Google Play (Android). Desktop shows a landing page with both store badges. |
| `/court/:code` | Same behavior, tied to a specific court code (shown on the desktop landing page). |
| `/join-game?code=ABCD` | Same behavior for a live game's join QR. |
| `/claim/:code` | Same behavior for a recorded game's Connect Players QR. |

### How it works

1. **App installed:** iOS Universal Links and Android App Links let the OS open
   the app directly. The claimed paths are declared in
   `.well-known/apple-app-site-association` (iOS) and
   `.well-known/assetlinks.json` (Android).
2. **App not installed:** a Cloudflare Pages Function (one per link under
   `functions/`, all rendering the shared `lib/store-page.js`) serves a page
   that detects the platform and redirects to the correct store.

The app emits HTTPS join and claim QRs (`USE_UNIVERSAL_LINKS` is on in its
`lib/links.ts`), so all four routes carry real traffic. Deploy this site
before shipping an app build that depends on a newly added path: iOS reads
`apple-app-site-association` at install time, not at scan time.

### Enabling app-open for `/app`

The `/app` store redirect works immediately. For an installed app to open `/app`
directly, the mobile app must also register the path:

- **iOS:** add the site domain to the app's Associated Domains
  (`applinks:<domain>`) and handle the `/app` route.
- **Android:** add an `intent-filter` (with `android:autoVerify="true"`) for the
  domain and `/app` path.

The website side already lists `/app` in the AASA file, so once the app update
ships, the link opens the installed app on both platforms.

## Local development

Serve with the Cloudflare Pages dev server so the Functions run:

```sh
npx wrangler pages dev .
```

Then open `http://localhost:8788/app`.
