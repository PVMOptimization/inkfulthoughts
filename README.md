# Inkful Thoughts Tattoos — Website

Custom-designed React + TypeScript + Vite website for Inkful Thoughts Tattoos, Fort Worth TX.

## Local Development

```bash
npm install
npm run dev
```

## Deploy to Cloudflare Pages

### Option A — GitHub + Cloudflare Pages (recommended)

1. Push this repo to GitHub
2. Go to [Cloudflare Pages](https://pages.cloudflare.com/) → Create a project
3. Connect your GitHub repo
4. Use these build settings:
   - **Framework preset**: Vite
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Node.js version**: 18+
5. Deploy — Cloudflare gives you a free `*.pages.dev` URL instantly

### Option B — GitHub Codespaces

1. Open repo in Codespaces
2. Run `npm install && npm run dev`
3. Port 5173 auto-forwards for preview

### Option C — Wrangler CLI

```bash
npm install -g wrangler
wrangler login
npm run build
wrangler pages deploy dist --project-name=inkful-thoughts
```

## Customization Checklist

- [ ] Replace SVG placeholders in `Gallery.tsx` with real tattoo photos
- [ ] Update hours in `Location.tsx` when schedule is set
- [ ] Connect booking form to a real backend (Formspree, Netlify Forms, or custom API)
- [ ] Add Instagram/social links in `Nav.tsx` and `Footer`
- [ ] Update meta description in `index.html`

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** for build tooling
- **Cormorant Garamond** + **Syne** (Google Fonts)
- Zero external UI libraries — all custom components
- ~183kb JS bundle (55kb gzipped)
