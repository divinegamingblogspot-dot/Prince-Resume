# Changes made in this update (14 Dec 2026)

Nothing was removed. The 3D cube, Nova, resume, themes, loader, animations and all page content are unchanged.

## Bug fixes
- Hero headline: the rotating word "automation" now reads "automations" so the sentence is grammatical ("I build automations that make business move").
- Heading order: on About, Contact, Experience, Projects, Recruiter, Resume, Skills and Systems an H2 appeared before the page H1. The top box heading is now a styled div (`.pc-title`), so the H1 is first. Looks identical (pixel-compared).
- Projects page: the "VIEW PROJECTS" button linked to its own page; it now opens Work ("VIEW ALL WORK").
- Experience and Systems detail pages: added the missing favicon link (stopped a /favicon.ico 404).
- Duplicate stub pages (experience/paraxion.html, experience/unique-threads.html) now point their canonical to the full pages.
- Loader text ("MARKETERR.OS 00% / INITIALIZING") is marked `data-nosnippet` so it cannot appear in Google snippets.

## SEO
- New `images/og-image.png` (1200x630). SVG images are not shown by WhatsApp, LinkedIn, X or Facebook.
- Every page: one consistent set of Open Graph + Twitter tags (summary_large_image), robots directive with max-image-preview:large, og:locale en_IN.
- Rewritten titles/descriptions: Home, Career, Work, Profile, Start a Project, Nova, Now; shorter descriptions for About, Contact, Systems, Studio.
- Structured data: BlogPosting + BreadcrumbList on all 15 blog posts; BreadcrumbList/WebPage on Work, Career, Profile, Projects, Studio, Start a Project, Now, case studies; Home WebPage and richer Person (image, worksFor, address).
- Home page: new "What I do" section linking to the four service landing pages (they were only linked from Studio and Work) and a short "Quick answers" block. Section "NEXT MOVE" renumbered 12 -> 13.
- `sitemap.xml` rebuilt (53 canonical URLs, correct lastmod); stub pages excluded.
- `robots.txt`: search + AI crawlers explicitly allowed, sitemap listed.
- `llms.txt`: rewritten in the llms.txt format (summary, grouped links with descriptions, services, entity facts, guidance).
- `netlify.toml`: X-Content-Type-Options, Referrer-Policy, 1-day cache for images.
- `scripts/validate_site.py`: knows about the two intentional stub canonicals. Passes with 0 warnings, 0 errors.

## Not changed (your decision)
- The loader runs ~5 s before the page is revealed on desktop. It is part of the design, but a shorter intro helps bounce rate and Core Web Vitals.
- Contact email is still a personal Gmail address.
- Canonicals, sitemap and structured data use clean URLs (no `.html`), matching how Cloudflare serves pages. `_headers` replaces the netlify.toml headers.

## Off-page checklist (only you can do these)
1. Verify https://prince-resume.divinegamingblogspot.workers.dev in Google Search Console (URL-prefix property) and submit `sitemap.xml`; then "Request indexing" for the home page, About, Resume and Studio.
2. Bing Webmaster Tools: import from Search Console.
3. Link to the site from LinkedIn, GitHub profile + repo README, Naukri, Instagram, Behance/Medium, and any client or employer page you are allowed to.
4. Use the same name, headline and site URL everywhere ("marketerr - E-commerce Operations, SEO & Automation, Delhi").
5. Publish a new Blog/Insights post regularly; link back to the matching service page.
6. A custom domain (e.g. a .com/.in) is stronger for ranking and trust than a workers.dev address.

## Design revamp (Dec 2026)
- New ink-blue palette across all themes, Space Grotesk + Inter self-hosted in `/fonts` (no Google Fonts request).
- `design.css` (loaded last on every page): type scale, readable minimum text size (12px), buttons, cards, focus states, day-mode contrast.
- 3D cube, Nova, loader and layouts unchanged. Headings reworded where they were unclear.

## Merge, theme system v2 and Nova v2 (Dec 2026)
- Overlapping pages merged, old URLs 301-redirect via `_redirects` (nothing breaks): career + now -> /experience, insights -> /blog, profile -> /recruiter, projects -> /work, duplicate experience detail pages -> /experience/paraxion and /experience/unique-threads. Unique content (3D career orbit, current focus, field notes, recruiter cards, "how I show work") moved into the surviving pages. Internal links, nav labels, sitemap and llms.txt updated.
- Theme system rewritten: `themes.css` (all tokens, one block per theme) + `themes.js` (single controller, applied before first paint). Removed the old controller in script.js, the legacy block in pro-enhancements.js/css and the inline bootstrap in index.html. 9 themes (Violet default, Midnight, Aurora, Cyber, Obsidian Gold, Rose, Graphite, Pearl, Cream) plus Day/Night. Storage keys unchanged (`princeTheme`, `princeThemeMode`); old saved values migrate automatically.
- Nova redesigned as an original themed "glass spirit" (CSS skin in design.css; all expression/walk hooks and the chat logic are untouched).

## Metadata + layout pass (Dec 2026)
- Unique titles/descriptions for all 22 remaining detail pages (systems, experience, landing pages, blog, case studies); og/twitter tags added where missing; author meta on every page.
- BlogPosting JSON-LD on all 15 posts, RSS feed (feed.xml) linked from blog pages.
- Studio FAQ + FAQPage schema; unified footer with service links on every page.
- Home/inner card grids now fill the row; tighter section rhythm.

## Pass: fewer pages, stronger home
- Systems merged into Work (/systems -> /work#systems, 301); Work has a sub-nav.
- Home hero: status box replaced by a featured-work card; clear CTAs (See my work / Hire the studio / Resume).
- Proof strip on home using only documented facts (roles, case studies, articles, CUET percentile).
- Nova: neutral "marketerr" wording, fixed routing for "What does marketerr build?", quick buttons "View resume" and "Start a project".

## Pass: admin panel + live content
- New `/admin` (admin.html, admin.js, admin.css, vendor/supabase.js): dashboard, leads, site content, testimonials, updates, media, account.
- New `site-data.js` on public pages (with `supabase-config.js`): announcement bar, availability, booking and social links, featured card, testimonials, updates, privacy-friendly page views.
- `_headers`: `/admin` is noindex + no-store. See ADMIN-GUIDE.md.
