# marketerr — Portfolio

Premium static portfolio focused on e-commerce operations, digital marketing, SEO, spreadsheet automation, AI workflows, GitHub projects and business systems.

Includes responsive dark UI, animated loader/reveals, recruiter mode, interactive terminal, project case-study section, detailed experience timeline, training section, skills toolkit, spotlight cursor, reduced-motion support, SEO metadata, canonical URL, Person JSON-LD, Open Graph/Twitter metadata, favicon, robots.txt, sitemap.xml, printable resume and custom 404 page.

Projects:
- https://github.com/divinegamingblogspot-dot/multybyte-china-purchase
- https://github.com/divinegamingblogspot-dot/EyeNav

Live URL:
https://marketerr.divinegamingblogspot.workers.dev/

Deployment:
Cloudflare (Workers static assets) deploys the static site from the connected GitHub repository. No build step is required. Live address: https://marketerr.divinegamingblogspot.workers.dev/ (clean URLs, no `.html`). Headers live in `_headers`.

Experience included:
- Multybyte Marketing India — E-commerce Operations, Jhilmil Industrial Area, Delhi — joined 13 May 2026; product data, inventory, purchasing, warehouse, packing/dispatch and automation.
- Crafts Banaras / Unique Threads Sarees — Manager — March 2025–2026; order fulfillment, inventory, customer requirements, website/digital marketing and daily operations.

Training:
- Digital Marketing course — SEO, website building and social media marketing.

Earlier experience:
- Paraxion Management & Consultant Pvt. Ltd. — Telesales Executive — November 2024–February 2025; client communication, lead conversion and sales targets.
- Unique Threads Sarees — Orders & Inventory Manager — May–October 2024; order fulfillment, inventory monitoring, stock availability and accurate/on-time dispatch.


## Portfolio + studio
- **marketerr Digital Systems Studio** — independent, marketerr-led service positioning for practical websites, technical SEO, e-commerce experiences and workflow automation.
- **Project enquiry** — client-reviewed email brief; no server-side collection or CRM submission is implied.
- **Case studies** — AURELIA storefront, Multybyte operations automation, marketerr.OS, image synchronisation, product-data workflow and AI/software prototyping. Each describes scope and constraints without inventing business-impact metrics.

## Expanded systems portfolio
- **Multybyte China Purchase / Image Automation** — Google Sheets + Apps Script workflow for SKU/product data, vendor purchasing, URL extraction, image discovery, retries, caching, locks and backup sync.
- **Operational spreadsheet systems** — product, SKU, inventory, purchasing and vendor data workflows.
- **AI & software experiments** — EyeNav / Doc Android accessibility and voice-command work, APIs and JavaScript workflows.
- **ME N U** — private AI-assisted Google Sheets companion system with memory, tasks, coins/shop logic and voice interaction.
- **Portfolio / Resume engineering** — responsive static site, recruiter mode, terminal interaction, structured metadata, sitemap, robots rules and printable resume.

The portfolio uses local SVG artwork plus relevant remote editorial/technology imagery in experience and systems sections. Images use descriptive alt text and lazy loading where appropriate. Structured data and crawlable metadata are included to help search engines understand the site; they do not guarantee rankings.

## SEO update (December 2026)
- Social preview image is now a PNG (`images/og-image.png`, 1200x630); Open Graph/Twitter tags unified on every page.
- BlogPosting, BreadcrumbList and WebPage structured data added where missing; every JSON-LD block validated.
- `sitemap.xml`, `robots.txt` and `llms.txt` rebuilt; `netlify.toml` gained safe headers.
- Duplicate stub pages `experience/paraxion.html` and `experience/unique-threads.html` now canonicalise to their full pages.
- See `CHANGES-SEO.md` for the full list and the off-page checklist.

## Header menu
- The menu lives in one file, `src/nav-menu.json`. `python3 scripts/bust_cache.py` writes it into every page, so the first header a visitor sees is the final one.
- `nav-plus.js` only adds behaviour (dropdowns, search, language). It must not rebuild the header.
- Link to `/page`, not `page.html`: the server redirects `.html` addresses, which loads the page twice.
