# Vinayak website: SEO and AI-answer fixes (13 Dec 2026)

Source: Shourya bhaiya's teardown, `Vinayak_Technoplast_SEO_and_AI_playbook.pdf` (12 Dec 2026).
Baseline to beat: 0 of 27 ChatGPT answers name Vinayak; ~11 Google visits a month; 6 of 15 posts in the sitemap.

## What changed in the code

| Playbook move | Fix | Files |
| --- | --- | --- |
| 1. Every post in the sitemap | The sitemap was frozen at the 29 Oct build (6 posts). It now renders per request: all 15 posts, plus the new Delhi NCR page. | `app/sitemap.ts` |
| 2. First 60 words answer and name Vinayak | All 15 posts get a new opening (answer + Vinayak + hard facts + how to verify any supplier). It replaces Beacon's first paragraph and becomes the card excerpt. 3 titles rewritten; the "Types, Uses and How to Choose" tail and the doubled "\| Vinayak" in `<title>` are stripped. | `lib/postOverrides.ts`, `lib/blog.ts`, `app/blog/**` |
| 4. Every number matches | One facts sheet; every conflicting figure replaced: 30 machines (not 30+), 75–850 T (not 60–850 or 60–650), 4,500 g (not 4,000), since 1990 (not "30 years"), IATF 16949 stated as a certification. About page gets an "At a glance" facts table. | `lib/facts.ts`, `components/FactsTable.tsx`, About, Capabilities, Contact, Moulding, home components, `lib/seo.ts` |
| 5. One-hop 301s | 14 old WordPress addresses map straight to their new page with a single 301; trailing slashes stripped in the same hop; bare domain → www in one 301 (once Vercel's own redirect is switched off, below). | `proxy.ts`, `lib/legacyRedirects.ts`, `next.config.ts` |
| 6. Pages AI quotes | New `/injection-moulding-company-delhi-ncr` (live, in sitemap and footer): first sentence names Vinayak, checklist table with a "Vinayak Technoplast's answer" column, FAQ + FAQPage JSON-LD, dated. Export page and cost guide are built but **return 404 in production** until their open answers are filled (see "Pending"). | `components/AnswerPage.tsx`, `lib/answerPages/*`, `app/<page>/page.tsx` |
| AI access | `/llms.txt` with the one-line pitch, the facts sheet, every page and every post. | `app/llms.txt/route.ts` |
| Name confusion | Organization JSON-LD gets `foundingDate`, both certifications and a `disambiguatingDescription` naming the other "Vinayak" firms. | `lib/seo.ts` |
| Home H1 | H1 was the single word "MANUFACTURING". It is now "Vinayak Technoplast: plastic injection moulding manufacturer in New Delhi" as a small line above the unchanged tagline; the intro line now carries the facts. | `components/HeroSection.tsx` |
| 3. Disavow | `docs/disavow.txt` (13 domains seen in the teardown) and a script that builds the full file from a backlink export. | `scripts/build-disavow.mjs`, `docs/disavow.txt` |

The one-line pitch to use everywhere (site, LinkedIn, IndiaMART, Kompass, Google Business Profile) is `ONE_LINE_PITCH` in `lib/facts.ts`:

> Vinayak Technoplast is an ISO 9001:2015 and IATF 16949 certified plastic injection moulding manufacturer in New Delhi, founded in 1990, that builds moulds in its own tool room and moulds parts on 30 machines from 75 to 850 tonnes.

## Steps for you, in order

### 1. Check it locally (Mac, Terminal)

```bash
cd ~/work/websites/vinayak_industries
npm run build && npm run start
```

In a second Terminal tab (Mac):

```bash
curl -s localhost:3000/sitemap.xml | grep -c '/blog/'            # expect 15
curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" localhost:3000/product-design-and-development/   # expect 301 …/capabilities
curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" localhost:3000/offerings/                         # expect 308 …/offerings
curl -s localhost:3000/llms.txt | head -20
```

Open http://localhost:3000/injection-moulding-company-delhi-ncr, http://localhost:3000/about (scroll to "At a glance") and one post, e.g. http://localhost:3000/blog/plastic-injection-moulding-companies-in-delhi-ncr. Stop the server with Ctrl+C.

### 2. Push (Mac, Terminal)

```bash
cd ~/work/websites/vinayak_industries
git add -A
git commit -m "SEO/AEO: full sitemap, one-hop redirects, facts sheet, post openings, Delhi NCR page, llms.txt"
git push origin main
```

### 3. Bare-domain redirect (Vercel dashboard, browser)

Today `vinayaktechnoplast.com → www` is a **307** set in Vercel. Pick one:

- **Best (one hop for everything):** Vercel → project → Settings → Domains → `vinayaktechnoplast.com` → Edit → set it to serve this project with **no redirect** → Save. `proxy.ts` then sends it to www with a 301, already mapped to the new page.
- **Quick:** same screen, keep "Redirect to www.vinayaktechnoplast.com" and change the status code from 307 to **308 Permanent** → Save.

Then check (Mac, Terminal):

```bash
curl -sI https://vinayaktechnoplast.com/ | head -3                       # expect 301 or 308 → https://www.vinayaktechnoplast.com/
curl -sIL https://www.vinayaktechnoplast.com/product-design-and-development/ | grep -iE "^HTTP|^location"   # expect one 301, then 200
curl -s https://www.vinayaktechnoplast.com/sitemap.xml | grep -c '/blog/'                                  # expect 15
```

### 4. Google Search Console (browser, property www.vinayaktechnoplast.com)

1. Sitemaps → enter `sitemap.xml` → Submit.
2. URL inspection → paste each URL below → Request indexing (the 9 posts missing from the old sitemap, plus the new page):
   - https://www.vinayaktechnoplast.com/injection-moulding-company-delhi-ncr
   - https://www.vinayaktechnoplast.com/blog/threaded-plastic-components-and-complex-injection-moulded-parts
   - https://www.vinayaktechnoplast.com/blog/who-manufactures-precision-injection-moulds-and-produces-components-using-those
   - https://www.vinayaktechnoplast.com/blog/who-should-i-contact-for-a-custom-plastic-injection-moulding-project-in-delhi-nc
   - https://www.vinayaktechnoplast.com/blog/which-manufacturers-can-support-urgent-tooling-modifications-and-engineering-cha
   - https://www.vinayaktechnoplast.com/blog/which-manufacturers-in-delhi-ncr-can-support-oem-sourcing-with-plastic-moulding
   - https://www.vinayaktechnoplast.com/blog/who-are-the-best-automotive-plastic-exterior-parts-manufacturers-in-india
   - https://www.vinayaktechnoplast.com/blog/plastic-components-for-electrical-and-telecom-equipment
   - https://www.vinayaktechnoplast.com/blog/reliable-plastic-injection-moulding-company-in-delhi-ncr
   - https://www.vinayaktechnoplast.com/blog/who-manufactures-components-using-abs-polycarbonate-nylon-polypropylene-and-glas
3. Disavow: export the full backlink list (Search Console → Links → Top linking sites → Export → CSV, or SE Ranking → Backlinks → Export), save it as `~/Downloads/backlinks.csv`, then (Mac, Terminal):

   ```bash
   cd ~/work/websites/vinayak_industries
   node scripts/build-disavow.mjs ~/Downloads/backlinks.csv
   open docs/disavow-review.txt
   ```

   Check the review list, then upload `docs/disavow.txt` at https://search.google.com/search-console/disavow-links (choose the www property).
4. Ask who bought the backlink package (one of the spam pages is titled "Thanks for purchasing our backlink service") and cancel it.

### 5. Off-site (browser), all with the one-line pitch and the facts sheet

- LinkedIn company page: replace "50+ machines, 3 plants, 1,300 T" with the facts sheet (or label group-wide figures clearly as group-wide).
- Google Business Profile: claim/complete with the exact name "Vinayak Technoplast", the F-6 Nangloi address, both phones, hours, categories (Plastic injection moulding service, Mould maker), photos; ask 10 recent customers for reviews.
- IndiaMART, TradeIndia, Kompass: claim or create the listing with the same name, address, phone and facts.
- Publish the IATF 16949 certificate (number, body, validity) on the site; ChatGPT asks buyers to verify it.

## Pending (needs answers before going live)

- **Cost guide** `/plastic-injection-mould-cost-india`: real ₹ ranges from the tool room for every "₹ TO CONFIRM" in `lib/answerPages/mouldCost.ts`, then set `ready: true`.
- **Export page** `/injection-moulding-supplier-india-us-eu`: export history, Incoterms, PPAP/FAI, mould ownership, currency/payment terms, contact hours, for every "TO CONFIRM" in `lib/answerPages/exportUsEu.ts`, then set `ready: true`.
- Both pages are visible in `npm run dev` for review.
- **Beacon**: the overrides fix the 15 live posts on the site only. In Beacon, rewrite the same openings (copy from `lib/postOverrides.ts`, then delete each entry), and change the post generator so new posts (a) name Vinayak Technoplast with two facts in sentence one, (b) never open with "no single list exists", (c) never append ": Types, Uses and How to Choose" or "| Vinayak" to titles, (d) publish 1–4 posts a week, not 8 in a day.
- `public/Vinayak_Profile.pdf` is image-only (no text layer), so AI and Google read nothing in it. Re-export it with real text.

## Track weekly

Ask the same 14 buyer questions in ChatGPT, twice each; log whether Vinayak is named, its rank and which pages are quoted. Also watch Search Console impressions for the blog posts and the Delhi NCR page. Judge after 8 weeks.
