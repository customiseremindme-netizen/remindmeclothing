# Remind Me — Knitted Garment Manufacturing Website

The website for **Remind Me** (Remind Me Clothing), a knitted garment manufacturer in Tiruppur, Tamil Nadu: babywear to oversized streetwear tees and corporate uniforms. *Experience the Difference.*

Built with Next.js (App Router), TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Lenis smooth scrolling and Lucide icons.

---

## Everyday edits (no coding needed)

| What you want to change | File |
| --- | --- |
| Phone, WhatsApp, email, founder, street address, business hours, Instagram, LinkedIn, directions link, website address, SEO title/description | `src/config/site.ts` |
| Any heading, paragraph, list, product category, process step, form dropdown options, image choices | `src/data/content.ts` |
| Images | `public/images/` (replace a file with a new one **using the same file name**) |
| Picture shown when the link is shared on WhatsApp, LinkedIn, etc. | `public/images/rm-share-1200x630.jpg` (exactly 1200 × 630, under 300 KB) |
| Logos | `public/brand/` (the white logo is shown dark automatically on light backgrounds); favicon in `src/app/favicon.ico`, `icon.png`, `apple-icon.png` |
| Colours (light + dark mode) | `src/app/globals.css`, top of the file |
| Garment types, fabrics & GSM, printing options, MOQ table, order timeline, terms | `src/data/guides.ts` (MOQ, lead times and terms are indicative — confirm before launch) |
| Product pages: T-shirts, oversized, polos, hoodies, joggers, babywear, kidswear, jerseys, uniforms, private label | `src/data/topics/products.ts` |
| Pages for buyers by place: Palladam factory, India, export, UK, USA, UAE, Europe, Australia | `src/data/topics/markets.ts` (⚠ check duties and label rules every few months, see [Product, export and blog pages](#product-export-and-blog-pages)) |
| Blog articles | `src/data/blog/fabric.ts`, `ordering.ts`, `export-tiruppur.ts` |
| Questions & answers page | `src/data/faq-page.ts` |
| Garment drawings (technical flats) | `public/flats/` — one SVG per garment; replace with black line art using the same file name and a 1000 × 1000 artboard. The prompts and steps are in `docs/garment-flats.md` |

Placeholders such as `[ADD PHONE]`, `[ADD WHATSAPP]` and `[ADD EMAIL]` appear on the site until you fill them in `src/config/site.ts`.
While a value is still a placeholder, its buttons open the contact page instead of a broken link.

- **WhatsApp**: digits only, with country code, e.g. `919876543210`.
- **Instagram, LinkedIn**: the full profile URL. Leave it `""` to hide the link.
- **Get Directions**: opens the Google Business Profile (`directionsUrl`).

You can also ask Claude: *"Update the phone number to …"* or *"Change the hero heading to …"*.

---

## Run it locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (must pass before deploying)
npm run lint     # code checks
```

---

## Product, export and blog pages

Their text lives in the data files above, as simple blocks: `p` (paragraph), `h2` (heading), `ul` / `ol` (lists), `table`, `note` and `figure` (one of the diagrams in `src/components/figures`). Inside text, `**bold**` makes bold words and `[words](/fabrics)` makes a link. The breadcrumb, contents list, search data, sitemap and `/llms.txt` are made from the same files.

**Add an article.** Copy one in `src/data/blog/fabric.ts`, `ordering.ts` or `export-tiruppur.ts`, give it a new `slug` (its web address) and change the text and dates. It appears on `/blog` and in the sitemap by itself. You can also ask Claude: *"Write a blog article about …"*.

**Keep figures current.** Import duties, taxes and label rules change, sometimes within weeks. Every few months, open the links under "Sources" on `/export` and the five country pages, correct the text in `markets.ts` and `export-tiruppur.ts`, and set `updated` to the day you checked. The pages show that month to visitors.

**What helps in search.** One page answers one question, with the short answer first. Don't copy a page and only swap the city or product name: search engines treat such pages as spam.

---

## Enquiry form

The form validates every field in the browser and again on the server (`src/app/api/enquiry/route.ts`).

**Without a database.** The form checks everything, then tells the visitor plainly that it can't deliver messages yet and offers two buttons, **Send on WhatsApp** and **Send by email**, with their enquiry already written out. The same buttons appear if saving ever fails, so an enquiry is never lost. The wording is under `enquiry` in `src/data/content.ts`.

**Saving enquiries:** connect the free Supabase database described in [Admin dashboard](#admin-dashboard) below. Enquiries (and any reference files) are then stored privately and appear in the dashboard.

**Links that choose the garment.** Every "Get a quote" button opens the form with that garment already selected. You can use the same links in Instagram, WhatsApp or ads: `/contact?garment=` followed by the garment's name in lower case with hyphens, e.g. `/contact?garment=hoodie`, `/contact?garment=corporate-uniforms`, `/contact?garment=oversized-streetwear-tees`. Any form option (`enquiry.garmentTypes` in `content.ts`) or garment on the Garments page (`garments.items` in `guides.ts`) works.

## Admin dashboard

A private, password-protected dashboard at **`/admin`** for everything that arrives through the website.

- **Overview** — enquiries this month (vs last month), awaiting reply, in progress and orders won; enquiries per week for the last 12 weeks; breakdowns by garment type and order size; the latest enquiries.
- **Enquiries** — search; filter by stage (New → Contacted → Quoted → Sampling → Order won / Lost); open one to call, WhatsApp or email the customer, open their reference file, set the stage and keep internal notes; download as CSV (opens in Excel or Google Sheets).
- **Applications** — CVs and details from the Careers page, with stages (New → Shortlisted → Interview → Hired / Not selected), notes and CSV download.

It works on phones too.

### Set it up (about 10 minutes)

1. **Database (free):** create a project at [supabase.com](https://supabase.com). Open **SQL Editor**, paste the whole of [`docs/supabase-setup.sql`](docs/supabase-setup.sql) and click **Run**. It creates the tables and two private file buckets, and is safe to run again later.
2. In Supabase **Project Settings → API**, copy the **Project URL** and the **`service_role`** key.
3. In **Vercel → your project → Settings → Environment Variables**, add:

   | Name | Value |
   | --- | --- |
   | `SUPABASE_URL` | the Project URL |
   | `SUPABASE_SERVICE_ROLE_KEY` | the `service_role` key |
   | `ADMIN_PASSWORD` | the password you will log in with — at least 12 characters |
   | `ADMIN_SESSION_SECRET` | a long random string of at least 32 characters (use a password generator); never share it |

4. **Redeploy** (Vercel → Deployments → ⋯ → Redeploy), then open `https://your-domain/admin`.

Good to know:

- Once the database is connected, the Careers page shows the online application form; before that it offers email and WhatsApp.
- Sessions last 12 hours. Changing `ADMIN_PASSWORD` (and redeploying) logs every device out.
- Five wrong passwords lock that device out of the login for 15 minutes.
- The dashboard is never indexed by search engines (robots.txt, a `noindex` header and meta tag).
- The `service_role` key is only used on the server and never reaches the browser. The tables have row-level security on with no public access, so the public `anon` key can read nothing.
- Local development: put the same four variables in `.env.local`.

---

## Push to GitHub and deploy on Vercel

To do the launch, database and Google setup with Claude in Chrome, paste `docs/claude-chrome-launch-prompt.md` into it.


1. **GitHub.** The code lives in `customiseremindme-netizen/remindmeclothing`. Its default branch is `claude/new-session-0rlefw`, and that is the branch Vercel publishes.
2. **Vercel.** Sign in at [vercel.com](https://vercel.com) with GitHub → **Add New… → Project** → import `remindmeclothing`. Vercel detects Next.js automatically, so keep the default settings.
3. **Environment variables** (Project → Settings → Environment Variables):
   - `NEXT_PUBLIC_SITE_URL`: your live address, `https://www.remindmeclothing.com` (used for canonical links, sitemap and social previews)
   - `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`: see [Admin dashboard](#admin-dashboard)
4. Click **Deploy**. Every later push to that branch goes live automatically.
5. **Custom domain.** Project → Settings → Domains → add your domain and follow the DNS instructions.

---

## Project structure

Pages: `/` (overview), `/garments` and one page per garment (`/garments/t-shirts`, …), `/private-label`, `/fabrics`, `/printing`, `/moq-terms`, `/process`, `/faq`, `/blog` and its articles, `/garment-factory-palladam-tiruppur`, `/garment-manufacturer-india`, `/export` and one page per market (`/export/uk`, …), `/careers`, `/contact`.

```text
src/
  app/
    layout.tsx           fonts, metadata (SEO, Open Graph, Twitter)
    page.tsx             page order — sections are listed here
    globals.css          design tokens (colours, type), shared styles
    api/enquiry/route.ts enquiry endpoint
    api/apply/route.ts   job application endpoint
    admin/               admin dashboard (login, overview, enquiries, applications)
    sitemap.ts, robots.ts, icon.svg
  components/
    navigation/          fixed header + full-screen mobile menu
    sections/            one file per page section
    content/             layout of the product, market and blog pages (text, tables, questions, contents list)
    figures/             diagrams used in those pages
    motion/              preloader, smooth scroll + reveal system
    ui/                  small shared pieces (image frame, labels, buttons)
    StructuredData.tsx   Organization / LocalBusiness / WebSite schema
  config/site.ts         ← business details
  data/content.ts        ← home page copy, footer links and image choices
  data/guides.ts         ← garment types, fabrics, printing, MOQ and terms
  data/topics/, blog/    ← product, market and blog pages
  lib/                   gsap, lenis, validation, Supabase client, enquiry + application storage
  lib/admin/             dashboard sessions, data access, stages, CSV
  proxy.ts               route guard for /admin
public/images/           supplied photography (do not rename)
public/brand/            Remind Me logo (SVG traced from the master artwork) and icon
public/flats/            garment technical flats (SVG line art, coloured by the theme)
docs/                    briefs, asset notes, database setup (supabase-setup.sql), drawing prompts
```

### Dark mode

- The sun/moon button in the navigation switches themes. The choice is saved in the browser (`localStorage`, key `remindme-theme-v2`).
- The site always opens in the normal (light) theme; dark mode applies only once a visitor turns it on.
- A tiny script in `layout.tsx` applies the theme before the page paints, so there is no flash.
- Colours are CSS variables in `globals.css`: `:root` holds light mode, `[data-theme="dark"]` holds dark mode, and `.scheme-dark` marks sections that stay dark in both modes.

### Motion notes

- Sections opt into animation with `data-reveal="lines" | "fade" | "stagger" | "clip" | "draw" | "bars" | "dots"`, and `data-counter`. This is handled once in `components/motion/MotionProvider.tsx`, which gets each animation ready in the quiet moments after a page opens and plays it when its section comes into view.
- Page headers (`PageHero.tsx`) animate with plain CSS (`.rise`, `.rise-mask` in `globals.css`), so their text appears with the first paint.
- If the scripts never arrive (lost connection), a timer in `layout.tsx` shows the whole page after 6 seconds. Printing a page shows everything too.
- Inside `data-reveal="draw"`, garment flats (`data-sketch`) wipe in from top to bottom, SVG lines marked `data-stroke` draw along their length, and `data-fill` details fade in after.
- Heavy effects (hero framing, the products row that travels sideways) run on desktop only. Phones get light, cheap motion.
- The products row is held in place by CSS (`.travel`, `position: sticky`); the script only moves the cards. The slow drift of photos is CSS too (`data-drift`, `parallax` on `MediaFrame`) and runs only on sharp desktop screens, because on ordinary screens a photo that moves by fractions of a pixel trembles.
- `html` always reserves the width of the scrollbar (`scrollbar-gutter: stable`), so nothing jumps sideways when the loading screen or a photo viewer hides it.
- Lenis runs for mouse and trackpad only. Phones and tablets keep their own scrolling, which is smoother there.
- To keep scrolling smooth, avoid `backdrop-blur`, blend modes and CSS filters on anything that stays on screen or moves while scrolling, and never let an animation change the height of the page.
- Visitors with *reduce motion* switched on get a static site with every element visible.
- The hero image layer is isolated in `sections/Hero.tsx`, so a future 3D (React Three Fiber) scene could replace it without touching the rest of the site.

---

## Content honesty

Before launch, check that every photo accurately represents the real factory, staff and products, and replace any that don't with approved photography (same file name). Don't add capacity numbers, certifications, client names or export claims unless they are real.

## Security

- Security headers (HSTS, no framing, no MIME sniffing, strict referrer, locked-down browser permissions) and a Content-Security-Policy are set in `next.config.ts`. The policy only allows scripts, styles, images, fonts and network requests from the site itself. **If you add a third-party service** (analytics, maps, chat widget), add its domain to the matching line in `next.config.ts`, or it will be blocked.
- The enquiry and job application endpoints accept posts only from this site, rate-limit each visitor, cap uploads at 4 MB and check that files really are what they claim (JPG, PNG, WEBP or PDF for references; PDF or Word for CVs).
- The admin dashboard uses a signed, HttpOnly, SameSite=Strict session cookie; every admin page, action and download checks it on the server. Uploaded files sit in private storage and open through 10-minute links.
- Uploaded files are stored with a random prefix and the extension of their checked type, never the uploader's own. CSV downloads neutralise spreadsheet formulas, including in Excel set to semicolon separators, and email buttons appear only for plain addresses. Logging out ends the session in that browser; to cut off every session at once (for example after a lost laptop), change `ADMIN_PASSWORD` in Vercel and redeploy.
- Run `npm audit` before each release; update with `npm update` and rebuild.

## Redirects

`vercel.json` sends misprinted QR paths (anything starting `/https:` or `/http:`) to the homepage with a temporary (302) redirect.
