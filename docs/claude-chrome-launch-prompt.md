# Launch prompt for Claude in Chrome

Paste everything below the line into Claude in Chrome. Before you start, sign in (in Chrome) to:
GitHub, Vercel, Supabase (or create a free account), your domain registrar, your old website's
hosting panel, Google Search Console and Bing Webmaster Tools.

---

You are helping me launch the new Remind Me Clothing website (a Next.js site in my GitHub repo
`customiseremindme-netizen/remindmeclothing`, branch `claude/new-session-0rlefw`) on Vercel, connect
its database, replace my old website at remindmeclothing.com, and set up Google and Bing.

## Ground rules (follow throughout)

1. STOP and ask me before anything that deletes, cancels, overwrites or changes DNS. Show me exactly
   what will change (old value → new value) and wait for my "yes".
2. Never type passwords, API keys or secret values into this chat or into any document. Copy them
   only between the browser fields where they belong. I will type my admin password myself.
3. Do not touch email. My email info@remindmeclothing.com must keep working: never edit or delete
   MX records, mail-related TXT records (SPF, DKIM, DMARC) or any email/workspace subscription.
4. Do not buy anything or change any plan or billing without asking me first.
5. If a page looks different from what I describe, tell me what you see. Don't guess.
6. After each part, give me a short report: done / skipped / needs me.

## Part 1. Save a copy of the old website (before anything changes)

1. Open https://remindmeclothing.com (and the www version). Work out where it's hosted (footer
   credits, the hosting panel I'm signed into, or the DNS records at my registrar). Tell me.
2. Visit every page of the old site (menu, footer, sitemap.xml if there is one). For each page,
   record the URL path, the page title and the main text, as a list in a Google Doc called
   "Old remindmeclothing.com – archive". Note any phone numbers, addresses, founder details,
   client names, certificates or other facts I may want on the new site.
3. List the old URL paths separately (for example /about-us, /products/t-shirts), so I can redirect them
   to the matching new pages: every address in the new site's sitemap.xml, for example /garments/t-shirts ,
   /private-label , /export , /faq , /blog , /contact . Suggest the best new page for each old path.
4. Do NOT delete or change anything on the old site yet.

## Part 2. Database (Supabase)

1. At https://supabase.com/dashboard, create a new project named `remindmeclothing`, region
   "South Asia (Mumbai)". Use the "Generate a password" button for the database password and ask me to
   save it in my password manager. Don't show it in chat.
2. When the project is ready, open GitHub → `customiseremindme-netizen/remindmeclothing` → branch
   `claude/new-session-0rlefw` → `docs/supabase-setup.sql` → "Raw". Copy the whole file.
3. In Supabase → SQL Editor → New query, paste it and click Run. It should finish with "Success".
4. Check: Table Editor shows the tables `enquiries` and `applications`. Storage shows the buckets
   `enquiry-references` and `applications`, both marked Private. Report what you see.
5. Go to Project Settings → API (or "API Keys"). You'll need the Project URL and the `service_role`
   secret key in Part 3. Copy them straight into Vercel when asked, never into chat.

## Part 3. Vercel project and settings

1. At https://vercel.com, check whether a project already uses the GitHub repo
   `customiseremindme-netizen/remindmeclothing`. If one exists, use it; don't create a second one.
   If none exists: Add New → Project → import that repo, Framework "Next.js", default build settings.
2. Settings → Git → Production Branch: set it to `claude/new-session-0rlefw` (ask me first if a
   different branch is set).
3. Settings → Environment Variables. Add each one for Production and Preview:
   - `SUPABASE_URL` = the Supabase Project URL
   - `SUPABASE_SERVICE_ROLE_KEY` = the Supabase `service_role` secret (mark it Sensitive)
   - `ADMIN_PASSWORD` = STOP and let me type it myself (at least 12 characters)
   - `ADMIN_SESSION_SECRET` = a random string of at least 40 letters and numbers. Ask me to generate
     it with my password manager and paste it myself. Mark it Sensitive.
   - `NEXT_PUBLIC_SITE_URL` = `https://www.remindmeclothing.com`
4. Deployments → latest → Redeploy (untick "use existing build cache"). Wait until it says Ready.
5. Open the deployment's `.vercel.app` address and check:
   - the home page loads, with the founder section and the navy-and-yellow design
   - `/careers` shows the online application form (this proves the database is connected)
   - `/admin` asks for a password. Let me log in, then confirm the dashboard opens.
   - On `/contact`, send a test enquiry named "Launch test". Confirm it appears under Enquiries in
     `/admin`, then set its stage to "Lost" with the note "test".

## Part 4. Point remindmeclothing.com to the new site

1. Vercel → project → Settings → Domains: add `www.remindmeclothing.com` (primary) and
   `remindmeclothing.com`, with remindmeclothing.com redirecting to www.remindmeclothing.com. Vercel will show the DNS records it needs.
2. At my domain registrar's DNS page, show me a table of ALL current records first. Then propose only
   these changes and wait for my "yes":
   - the `@`/apex A (or ALIAS) record → the value Vercel shows
   - the `www` CNAME → the value Vercel shows
   - remove only the old website records that conflict with these two (old A/CNAME for @ and www)
   - leave every MX, TXT, SPF, DKIM, DMARC and other record exactly as it is
3. Wait until Vercel shows both domains as "Valid Configuration" (this can take minutes to hours).
   Then check that https://www.remindmeclothing.com opens the new site with a padlock, and that
   https://remindmeclothing.com redirects to it.
4. If I also own `moonmistclothing.com` (printed on my packaging QR codes), add it to the same Vercel
   project and set it to redirect to `www.remindmeclothing.com`. Then test
   `https://moonmistclothing.com/https:/moonmistclothing.com/`: it should end on the new home page.

## Part 5. Retire the old website (only after Part 4 works)

1. Confirm with me that the new site is live on remindmeclothing.com.
2. In the old hosting panel, show me what the plan includes (website, email, domain). Ask me before
   unpublishing, deleting or cancelling anything, and never cancel email or the domain itself.
3. Give me the old→new URL list from Part 1 so the redirects can be added to the site's code.

## Part 6. Google Search Console (SEO)

1. At https://search.google.com/search-console, add a "Domain" property for `remindmeclothing.com`.
   Verify it with the TXT record Google gives. Show me the record before adding it at the registrar.
   It's a new TXT record and doesn't replace any existing one.
2. Sitemaps → submit `https://www.remindmeclothing.com/sitemap.xml`. Report the status.
3. URL Inspection → request indexing for: https://www.remindmeclothing.com/ , /garments , /fabrics ,
   /printing , /moq-terms , /process , /contact , /careers
   Google allows only about ten requests a day. On the next days, continue with:
   /garment-factory-palladam-tiruppur , /garment-manufacturer-india , /private-label , /export ,
   /garments/t-shirts , /garments/oversized-t-shirts , /garments/hoodies-sweatshirts ,
   /garments/corporate-uniforms , /garments/school-uniforms , /blog , /faq , then /export/uk ,
   /export/usa , /export/uae , /export/europe , /export/australia and the articles linked on /blog .
4. If there was an older property for the old site, tell me what Pages/Indexing reports show for old
   URLs. Don't use the Removals tool unless I ask.

## Part 7. Bing Webmaster Tools (feeds ChatGPT search and Copilot)

1. At https://www.bing.com/webmasters, choose "Import from Google Search Console" (or add the site
   and verify the same way). Submit `https://www.remindmeclothing.com/sitemap.xml`.
2. In URL Submission, submit the same 8 URLs as above.

## Part 8. Google Business Profile (local search, optional)

If I have a Google Business Profile for Remind Me Clothing, show me its current details and suggest
updates: website `https://www.remindmeclothing.com`, phone +91 96009 08127, primary category
"Clothing manufacturer" (or the closest match). Make changes only after I approve.

## Final report

Give me a table: each part, what was done, anything waiting on DNS or verification, and anything
I still need to do. Don't include passwords or secret keys.
