# FLOW — brand site

A static landing page for FLOW (@flowbolivia), the Bolivian party drink. No build step and no dependencies.

The visual direction borrows MANA yerba mate's approach (cream background, oversized wide type, sparkles, full-bleed flavor tiles, a spinning sticker). It is rebuilt in FLOW's own colors: neon green, black, purple, watermelon pink and Aqua Splash. The media comes from FLOW's official Instagram.

## Run locally
```bash
python3 -m http.server 8000
```
Then open http://localhost:8000. Serve it over HTTP: opening the file directly blocks the self-hosted fonts.

## What's inside
- **Age gate** (18+, Bolivian legal age). It is remembered in `localStorage`.
- **Hero flavor switcher.** Arrow buttons or ← → keys change the flavor. The background and can change together, and the can follows the pointer.
- **Flavor tiles and detail panel.** Choosing a tile updates the specs panel.
- **Campaign block.** The official reel autoplays muted while it is on screen.
- **Instagram feed.** Six official posts, each linking to its original.
- **Lead form** for stores and fans, with validation. Set `ENDPOINT` in `app.js` to a backend such as Formspree or your own API.
- **ES / EN toggle.** Spanish (Bolivia, voseo) is the default.
- **Responsible-drinking section.** The legal notice from FLOW's own posts appears on the gate and in the footer.

## Needs brand confirmation (TODO)
- The flavor names and notes for *Verde* and *Morado* are inferred from the can colors in posts. *Sandía* and *Chuflay Aqua Splash 5%* are confirmed in posts.
- The cans are drawn as SVG. Replace them with real product renders when available.
- The 2 L bottle format is taken from the September post.
- The cities list is a placeholder for a real store locator.
- Usage rights: two feed posts and the reel show a partner influencer, and one post is the Karol G giveaway. Confirm the talent contracts cover web use.

## Files
`index.html` · `styles.css` · `app.js` · `assets/fonts` (Archivo variable, self-hosted) · `assets/ig` (scraped media, WebP and MP4)

## Deployment (Cloudflare)
Live at **https://flow-bolivia.marvinmcv.workers.dev**. It runs as the Cloudflare Worker `flow-bolivia` (source: `cloudflare/worker.js`).

The Worker serves files from a pinned commit of this public repo and caches them at Cloudflare's edge. To publish changes, push them, update the commit SHA in `ORIGIN`, then redeploy the Worker. Making the repo private will take the site down.
