# Totok Site Template (Astro)

One-page, mobile-first website template for wellness / therapy practices in Indonesia.
Static output, WhatsApp-first contact, no backend. Built with [Astro](https://astro.build).

## Run locally
Requires Node.js 18.20.8 or newer (Node 20 or 22 recommended).

```bash
npm install
npm run dev      # http://localhost:4321/
npm run build    # outputs to dist/
npm run preview  # serves dist/ locally
```

## Edit a client site (in this order)
1. `src/config/client.ts`: brand, WhatsApp number, phone, email, address, map links, hours, statistics, sections on/off, menu, brand colors.
2. `src/config/content.ts`: all page text (headings, benefits, FAQ, testimonials, disclaimers).
3. `src/assets/images/`: replace the 5 photos (same file names) and update alt text in `src/config/images.ts`.
4. `public/favicon.svg`: replace with the client's icon.
5. `npm run build` and fix any error before pushing.

Read `TEMPLATE_CONTEXT.md` for the full rules, design system and checklists.

## Deploy to GitHub Pages
1. Create a repository from this template (or push this folder to a new repository on branch `main`).
2. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and publishes the site.
4. The site appears at `https://<owner>.github.io/<repository>/`.

**Repository named `<owner>.github.io`, or a custom domain:** open **Settings → Secrets and variables → Actions → Variables** and add
`BASE_PATH` = `/` and `SITE_URL` = your full address (for example `https://www.example.com`). Then add the domain under **Settings → Pages → Custom domain**.

**Other hosts (Cloudflare Pages, Netlify):** build command `npm run build`, output folder `dist`, environment variables `SITE_URL` = the final address and `BASE_PATH` = `/`.

## SEO
The template includes title/description, canonical, Open Graph and Twitter tags, local-business structured data, sitemap, robots.txt and a 404 page. Fill the SEO fields in `src/config/client.ts` and follow the launch steps in `TEMPLATE_CONTEXT.md` (section 10): real domain, Google Business Profile, Search Console.

## Before sending the link to a client for review
Set `seo.noindex: true` in `src/config/client.ts` so search engines don't list a demo. Set it back to `false` at launch.
