# astutus.ai

A static Astro site for **astutus.ai**, a calm and practical guide to smarter AI judgment.

The site is designed for Cloudflare Pages: mostly static content, optional Pages Function
support for newsletter capture, and no database/server requirement for V1.

## Local Development

```sh
npm install
npm run dev:local
```

Then open <http://127.0.0.1:4321/>.

## Commands

| Command | Action |
| :-- | :-- |
| `npm run dev` | Start the local development server |
| `npm run dev:local` | Start the local server at `127.0.0.1:4321` |
| `npm run build` | Build the static production site to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run preview:local` | Preview the production build at `127.0.0.1:4321` |

## Weekly Picks

Quinn's pick and Professor Tutus' pick are managed in `src/data/weeklyPicks.ts`.
Update that file to change the homepage picks without editing the page layout.

## Cloudflare Pages

This site is static and ready for Cloudflare Pages.

- Build command: `npm run build`
- Output directory: `dist`
- Node version: `22.12.0` or newer
- Production branch: `main`

### Optional Newsletter Capture

The newsletter form posts to `/api/newsletter`, implemented as a Cloudflare Pages
Function in `functions/api/newsletter.js`.

To capture emails in Cloudflare, add one of these environment variables:

- `BUTTONDOWN_API_KEY` for Buttondown
- `NEWSLETTER_WEBHOOK_URL` for a generic webhook

Without either variable, the endpoint stays live but returns a “not configured” response.

### Deployment Checklist

1. Push this repo to GitHub.
2. In Cloudflare, create a new Pages project from the GitHub repo.
3. Use the Astro preset or set:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Node version: `22.12.0`
4. Deploy the `main` branch.
5. Add the custom domain when ready.
