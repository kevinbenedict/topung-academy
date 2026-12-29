# TEMPLATE_CONTEXT.md

Instructions and context for Claude (or any developer) when building or changing a client site from this template.
Paste this file at the start of a new conversation, then add the client intake (section 11).

---

## 1. What this is
- A reusable **one-page website template** for small wellness / therapy practices in Indonesia (first client: Topung Akademi, totok punggung).
- **Language of the site: Indonesian**, clinical and professional, plain words. Conversation with the owner can be in English.
- **Contact is WhatsApp-first.** No forms, no backend, no database.
- Goal of the site: help potential clients understand the benefits of the therapy and contact the practice.
- Static output, deployed to GitHub Pages (or Cloudflare Pages / Netlify).

## 2. Stack and commands
- Astro 5 (static), plain CSS in `src/styles/global.css`, about 60 lines of vanilla JS in `src/scripts/site.js`. No UI framework, no Tailwind.
- Node 18.20.8+ (20 or 22 recommended).
- `npm install`, `npm run dev`, `npm run build`, `npm run preview`.
- **Claude's sandbox usually has no internet**, so Claude cannot run `npm install` or `npm run build`. When that is the case: say clearly that the change is untested, re-read the code for syntax errors, and ask the owner to run `npm run build` and report errors.

## 3. Project map
```
src/config/client.ts     Client facts: brand, contact, hours, stats, sections on/off, menu, theme colors
src/config/content.ts    All page copy (headings, benefits, caution, FAQ, testimonials, footer)
src/config/images.ts     Image imports + alt text
src/assets/images/       hero.jpg, practitioner.jpg, gallery-1..3.jpg
src/assets/fonts/        Inter 400/600/700, Newsreader Display 700 (Latin subset, woff)
src/components/          One component per section + Header, Footer, FloatingWhatsApp, Icon, Band
src/layouts/Base.astro   <head>: title, description, robots, canonical, Open Graph, Twitter card, JSON-LD, preloads, build-time SEO warnings; theme variables; header/footer; script
src/pages/index.astro    Section ORDER and automatic band colors
src/pages/404.astro      "Page not found" page (GitHub Pages serves it automatically)
src/pages/robots.txt.ts  Generates robots.txt (adds the sitemap line when SITE_URL is set)
src/pages/sitemap.xml.ts Generates sitemap.xml (one URL)
src/lib/wa.ts            waLink(): WhatsApp link with prefilled message
src/styles/global.css    Whole design system (tokens, layout, dark mode)
src/scripts/site.js      Mobile menu, anchor scrolling, photo carousel
public/                  favicon.svg
.github/workflows/       GitHub Pages deployment
```
**Rule: client-specific changes go in `src/config/*`, `src/assets/images/` and `public/`. Layout/CSS/components change only when the owner asks for a design change that should apply to all future clients.**

## 4. How Claude should work
- Read the owner's request, change **only what is requested**, keep everything else as is.
- After each change, list briefly: what changed, and what is still a placeholder.
- Ask at most one clarifying question, and only when the answer changes what gets built. Otherwise state the assumption and build.
- **Never invent** facts, credentials, prices, addresses, phone numbers, statistics, awards or testimonials. Use clearly marked placeholders in `[square brackets]` until the client confirms.
- If the owner asks for sample content (for example sample testimonials), add a code comment `// SAMPLE. Replace before launch.` and remind the owner in the reply.
- Keep file names, config keys and section ids stable so every client site stays easy to compare and update.
- When the owner reports a bug, find the cause before changing code, and fix the cause rather than adding overrides.
- Give the owner commands in plain steps they can copy.

## 5. Content and compliance rules (health and wellness)
Allowed wording: helps with **relaxation, muscle tension, stiffness, stress, restful sleep**.
Never write: cure, treat, heal, therapy for a named disease, guaranteed results, before/after promises, "doctor recommended", or any claim about illnesses (for example hypertension, diabetes, hernia, stroke).
Always keep on the page:
1. "Hasil dapat berbeda pada setiap orang." (results vary)
2. "Tidak menggantikan diagnosis maupun pengobatan medis." (does not replace medical care)
3. "Jangan menghentikan obat tanpa anjuran dokter."
4. The "Perhatikan sebelum terapi" card: consult a doctor first for pregnancy, older age, osteoporosis, heart disease, bleeding disorders or blood thinners, spinal injury or surgery, wounds or infection on the back, fever. Plus the emergency line (chest pain, shortness of breath, limb weakness, sudden severe pain → go to a health facility).
Testimonials: only real ones, with the person's permission, initials and city, and no health claims beyond relaxation.
For a different service (not totok punggung), keep the same structure and rewrite the claims to the same standard, and ask the owner for the client's own disclaimers.

## 6. Design system (defaults carried over from client 1)
**Mood:** calm, natural, earthy, orderly enough to feel clinical.
**Colors (light):** deep green `#2F4F3E` (buttons, stats card, headings), sage `#8FA68E`, cream `#F7F3EA` (page), clay `#8F5532` (accents, floating WhatsApp button), text `#26302B`. Band tones: light green `#E7ECE2` (b1), light brown `#F3EBDD` (b3), darker brown `#EFE4D3` (b2, contact only).
**Contrast:** text and background ≥ 4.5:1. White text on clay or deep green only. Do not put sage text on cream. Dark-mode colors are in `global.css`; update them when the palette changes.
**Fonts:** Newsreader Display (700) for headings H1–H3, the header logo and the footer brand name only. Inter for everything else (body, buttons, menu, labels, numbers). Fonts are self-hosted from `src/assets/fonts`; do not link Google Fonts.
**Headings:** one H1 per section title (the hero headline is also an H1; this is the owner's choice). Sub-headings inside a section are H2 (for example the practitioner name, "Peta lokasi"), deeper items H3.
**Layout:** mobile first (design at 380 px), one breakpoint at 760 px, container `.wrap` max-width 1280 px with 20 px side padding. Nothing may scroll sideways on a phone.
**Spacing:** each section sits in a full-width `.band` with vertical padding `clamp(64px, 8vw, 96px)`. Sections inside one band are 40 px apart (80 px between the practitioner block and the gallery). No other vertical margins between bands.
**Band colors:** alternate light green and light brown, counting back from the contact band, which is always the darker brown. This is automatic in `index.astro`; do not hard-code tones.
**Hero:** full-width background photo with a semi-transparent cream gradient (strong on the left, clear on the right on desktop; strong at the top on mobile) so text is always readable. Text stays in the left half. Hero photo: landscape, subject on the right.
**Components:** soft rounded cards (18 px), pill buttons (primary deep green, secondary outlined sage), simple 1.6 px line icons, practitioner photo full height with rounded corners, carousel for the gallery (swipe, arrows, dots).
**Statistics card:** deep green, centered text, 4 columns on desktop and 2 on mobile, note line spans full width.
**Footer:** three columns (brand name large, menu links same as header, address + phone + email with icons), then disclaimer and copyright inside `.wrap`.
**Floating WhatsApp button:** round icon button, bottom right, on every screen.
**Navigation:** menu links scroll to sections on the one page (Beranda, Manfaat, Tentang, Kontak). Collapsible menu on mobile.

## 7. Configuration reference
`client.ts`
- `brand.name`, `site.title`, `site.description` (SEO title and description, under about 160 characters).
- `seo.noindex` (true for demos), `seo.businessType` (schema.org type; use `HealthAndBeautyBusiness`, `DaySpa` or similar; avoid `MedicalBusiness`/`Physician` unless the client is a licensed medical practice), `seo.country`, `seo.locale` (`id_ID`), `seo.sameAs` (list of the client's social and Google Business Profile URLs).
- `contact.addressParts` (street, city, region, postal code), `contact.geo` (latitude, longitude), `contact.hoursSpec` (opening hours in machine-readable form). These feed Google's local business data and **must match** `address` and `hours` exactly.
- `images.og`: optional dedicated 1200x630 social-sharing image; otherwise the hero photo is cropped.
- `contact.whatsapp` digits only with country code (62…). `whatsappMessage` is the prefilled text and must mention the brand name.
- `contact.mapsEmbedUrl`: only the `src` value of the Google Maps embed. `mapsUrl`: the share link.
- `stats`: 2–4 items; only confirmed figures. `statsNote`: optional line.
- `sections`: switch sections on/off. `stats` shows inside Benefits, `gallery` inside About, `map` inside Contact.
- `nav`: must match enabled sections (ids: `manfaat`, `perhatian`, `tentang`, `testimoni`, `faq`, `kontak`, `apa-itu`).
- `theme`: light-mode colors.
`content.ts`: every visible sentence. Names are interpolated from `client.ts` where possible.
`images.ts`: image files and alt text (describe the photo, no keyword stuffing).

## 8. Build a new client site (workflow)
1. Create a new repository from this template (GitHub: **Use this template**) named after the client.
2. Collect the intake (section 11). Mark anything missing as a `[placeholder]`.
3. Edit `client.ts`, then `content.ts` (reword only where the practice differs), then replace images and alt text, favicon, and palette if the brand has its own.
4. Set `seo.noindex: true` while in review. Fill the SEO fields too: title (≤ 65 characters, brand + main service + city), description (≤ 160 characters), `addressParts`, `geo`, `hoursSpec`, `sameAs`.
5. `npm run build`; open `npm run preview` and check the Definition of Done (section 12).
6. Deploy (README). Send the client the link, collect feedback, revise.
7. At launch: replace stock photos and sample testimonials, set `noindex: false`, set the real domain (`SITE_URL`, `BASE_PATH=/`), then run the SEO launch steps (section 10).
8. If something had to be hard-coded for this client, move it into the config and update this file.

## 9. Deployment
- GitHub Pages via Actions (`.github/workflows/deploy.yml`): Settings → Pages → Source: GitHub Actions.
- Default address `https://<owner>.github.io/<repo>/`; the workflow sets `SITE_URL` and `BASE_PATH` automatically.
- Custom domain or `<owner>.github.io` repo: repository variables `SITE_URL` and `BASE_PATH=/`.
- GitHub Pages sites are public even from private repositories (except Enterprise). Use `noindex` for demos.
- Cloudflare Pages / Netlify: build `npm run build`, output `dist`, same two variables.

## 10. Checklists
**SEO: what the template already does**
- Unique `<title>` and meta description from `client.ts`; `lang="id"`; `robots` meta (`index, follow, max-image-preview:large`, or `noindex, nofollow` when `seo.noindex` is true).
- Canonical URL, Open Graph (title, description, url, site name, locale, 1200x630 image with alt) and Twitter large-image card. These need `SITE_URL` (set by the workflow).
- JSON-LD local business data (name, address parts, phone, email, coordinates, opening hours, map link, practitioner, social profiles) generated from `client.ts`.
- `sitemap.xml` and `robots.txt` generated at build; custom 404 page with `noindex`.
- Performance signals: hero image preloaded (it is the largest element on mobile), two key fonts preloaded, images converted to WebP with width/height set (no layout shift), only Latin font subsets, almost no JavaScript.
- Semantic structure: `<header>`, `<nav>`, `<main>`, `<footer>`, one H1 per section by design, descriptive alt text, links with text, external links `rel="noopener"`.
- Build log prints `[SEO check]` warnings: missing `SITE_URL`, `noindex` still on, title over 65 or description over 160 characters, `[placeholders]` left.

**SEO: manual steps the template cannot do (do them at every launch)**
1. Set the real domain: `SITE_URL` = full address, `BASE_PATH` = `/`. Without a domain, `robots.txt` has no effect (crawlers only read it at the domain root).
2. Create or claim the **Google Business Profile** (same name, address, phone, hours, category and photos as the site; add the site address). This matters more for local ranking than anything on the page.
3. Verify the site in **Google Search Console** (DNS or HTML tag), submit `sitemap.xml`, and request indexing of the home page.
4. Keep **NAP consistent** (name, address, phone) across the site, Google Business Profile, Instagram/Facebook and directories.
5. Add the client's social profile URLs to `seo.sameAs`.
6. Test the link in WhatsApp/Facebook (Open Graph preview) and run Google's Rich Results Test on the live address for the structured data.
7. Write the title and description for people: brand + service + city, for example "Nama Praktik: Totok Punggung di Surabaya". Mention the city only if the client really serves it.
8. Make real photos small before upload; add a dedicated 1200x630 `images.og` if the cropped hero looks wrong when shared.
9. Ask for backlinks that are real: the client's other sites, Topung Academy / partner pages, local directories.
10. Check mobile speed with PageSpeed Insights after launch and fix what it flags.

**Accessibility:** contrast ≥ 4.5:1; visible focus; buttons and links have text or `aria-label`; carousel works with arrows keys; icons are decorative (`aria-hidden`); map iframe has a title; language set to `id`.
**Performance:** hero ≤ 150 KB source, other photos ≤ 100 KB each before upload; only Latin font subsets; no extra JS libraries; images lazy-loaded except the first gallery photo.
**Privacy:** no analytics or cookies by default. If the client wants analytics, prefer Umami or Plausible and tell the owner a cookie notice may be needed.

## 11. Client intake (fill in and paste with this file)
```
Brand name:
Practitioner name and role:
Practicing since (year):
Real statistics to show (only confirmed):
WhatsApp number (62…):
Phone (if different):
Email:
Full address:
Google Maps share link:
Google Maps embed code (src only):
Opening days and hours:
Services (what is offered, no disease claims):
Preferred colors / logo (or "use defaults"):
Photos available (hero, practitioner, 3 gallery) or "use stock for now":
Real testimonials with permission (or "none yet"):
Doctor-consult list and disclaimers from the client (or "use defaults"):
Domain (or "use github.io for now"):
Anything to remove or add (sections):
```

## 12. Definition of done
- All menu links scroll to the right section and every button does something (WhatsApp opens with the prefilled message).
- No horizontal scroll at 380 px.
- No placeholder in `[square brackets]` left, no sample testimonials, no stock photos, `noindex` false.
- Health wording follows section 5; disclaimers and the caution card are present.
- `npm run build` succeeds with no errors and no `[SEO check]` warnings in the build log.
- SEO launch steps in section 10 are done (domain, Google Business Profile, Search Console, sitemap submitted, social preview tested).
- Contact details in header/footer/contact section/JSON-LD are identical.
- The owner has seen the live link and approved.

## 13. Known limits and decisions
- Single page by design. If a client needs several pages, add pages under `src/pages/` and convert the menu links to real routes (ask the owner first; it changes the template).
- Google Maps embeds do not load in Claude's artifact preview (sandboxed); they work on real hosting. Use the "Buka di Google Maps" button as fallback.
- Claude can still make a quick single-file HTML mockup in chat for client approval before touching this template.
- Testimonials and statistics are content risks: always confirm with the client.
- **One-page SEO limit:** all keywords compete on one address, and Google does not index `#sections` separately. This is fine for a local practice that is found by name or by "totok punggung + city". If the client wants to rank for several services or cities, discuss adding real pages (for example `/manfaat`, `/layanan`) with the owner.
- Several H1s on one page are valid HTML and were chosen by the owner for design reasons; keep one H1 per section and do not add more.
- FAQ structured data is not added: Google shows FAQ rich results only for well-known government and health authorities, so it gives no benefit here.
- The hero photo is a CSS background, so it is not read as content by search engines; important text is always real text, never inside images. The hero section must not have `role="img"` (it would hide the headline from screen readers).
- The version built in conversation (single HTML file) was the design reference for this template; keep the Astro output visually identical unless the owner asks for changes.
