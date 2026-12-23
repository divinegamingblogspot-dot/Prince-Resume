# marketerr admin guide

Open `/admin` on your site (for example `https://marketerr.divinegamingblogspot.workers.dev/admin`) and sign in with the admin email.

## What you can do
- **Dashboard**: views today / 7 / 30 days, a 14-day chart, top pages, referrers, devices, newest enquiries.
- **Leads**: every enquiry from Start a project. Set status (new / contacted / won / lost / spam), add private notes, reply by email, search, delete.
- **Site content**: announcement bar, availability line, Book-a-call button, social links, and the home-page featured card. Changes appear on the public site within about 5 minutes (browsers cache for that long).
- **Testimonials** and **Updates**: add, edit, publish or hide, reorder, pin. Only publish real feedback with permission.
- **Media**: upload images (5 MB max) and copy their links.
- **Account**: optional password so you do not need an email link each time.

## How it is secured
- The site only holds the public Supabase key. All admin powers come from your login plus Row Level Security (`public.is_admin()` checks the `admins` table).
- To add or remove an admin, run in the Supabase SQL Editor: `insert into public.admins(email) values ('new@example.com');` or `delete from public.admins where email='old@example.com';`
- `/admin` is noindex, not in the sitemap, and sent with `no-store`.

## What stays in code
Blog posts, case studies and most page text stay as static files on purpose (fast, good for SEO). Changing them means editing the HTML in the repo.

## Email alerts for new enquiries
A database trigger calls the `lead-alert` Edge Function, which emails demonicspirit888@gmail.com through Resend. It needs the `RESEND_API_KEY` secret. Until it is set, enquiries are still saved and visible in /admin.

## v2 additions
- **Leads board:** drag cards between New / Contacted / Proposal / Won / Lost, or use List view (default on phones). Each lead has deal value, follow-up date, notes, lead source and one-click reply templates. "Convert to client" creates a client and marks the lead won.
- **Clients:** contacts, project, status, private notes and invoices (draft / sent / paid / overdue) with totals in INR, EUR, USD, GBP or AED.
- **Site content:** pricing packages and FAQ for the Studio page (FAQ also adds FAQ schema), reply templates, WhatsApp floating button.
- **Dashboard:** open pipeline, follow-ups due, invoices outstanding. Light/dark Theme toggle.
- Lead source records the website or campaign a visitor came from, kept in the visitor's tab and sent only if they submit an enquiry.

## Blog posts (new)

1. **One-time set-up:** open Supabase > SQL Editor, paste the contents of `supabase/blog-posts.sql` and press Run. It is safe to run twice.
2. In `/admin` open the **Blog** tab > **Add post**. Fill in the title, page address, summary (this is the Google description) and the article, tick **Published** and Save.
3. The post appears on the Blog page and at `/post?s=your-address`.
4. Article formatting: blank line = new paragraph, `## ` = heading, `### ` = small heading, `- ` = bullet list, `1. ` = numbered list, `**bold**`, `[text](https://link)`.

Note on SEO: posts written in the admin are loaded by the browser after the page opens. Google can read these, but they are slower to index than the fixed pages in the `blog/` folder and are not listed in `sitemap.xml` automatically. For your most important articles, ask to have them turned into fixed pages.

## Cost estimator prices (new)

`/admin` > **Site content** > **Cost estimator prices**: edit each service's lowest and highest price, the add-ons and the rush percentage. The public `/quote-estimator` page uses these numbers.

## 3D elements (new)
Admin → Website → **3D elements** lets you put 3D pieces on any page and take them off again.
1. Pick a page (or "Every page" / a group such as "All blog articles").
2. Choose from the library of 34 advanced, multi-part 3D models (search or filter by category). Hover a card to see it move, press **Add**.
3. Under "On this page now" set the placement (banner, bottom-left or bottom-right corner) and size, or **Remove** it.
4. Press **Save changes**. Live pages pick it up within a few minutes.

The "Built-in 3D already on the site" box switches the DNA helix, gyroscope, project cube and career orbit on or off site-wide. The home page cube is the site menu, so it always stays.

Speed: pages with no element added download none of the 3D code. Elements use only GPU-friendly transforms, stop moving when scrolled out of view, are static for visitors who prefer reduced motion, and are limited to 6 per page (3 on phones). No database change was needed: the choices are stored in the existing `site_settings` table under the key `three_d`.

## Added in December 2026

- **Weekly summary** (Overview): visits, enquiries, wins, follow-ups due, calls and unpaid invoices for the last 7 days. Copy it or email it to yourself.
- **Leads board**: drag cards between columns on a computer, or use the "Move to..." menu on each card on a phone.
- **3D elements**: "Preview on the real page" opens the live page with your current (even unsaved) choices. The library has 34 models.
- **Account > Restore from a backup**: pick a backup file. You see what is in it first. Content tables are restored as in the file; enquiries, calls, clients and invoices are only added if missing. Nothing is deleted.
- **Site content > Availability line**: tick the badge option to show a small green "available" badge on the main pages.
- **Testimonials**: "Ask a real client for feedback" gives a link and a ready message. Their answer arrives in Leads as "Testimonial submission". Open it and press "Save as testimonial draft". It stays unpublished until you publish it.
- **Case studies, before/after slider**: on its own line in the case study text write `[before-after] https://before-image | https://after-image | optional caption`. Images must be https links (upload them in Media first).
- **Blog**: long articles get a reading-progress bar, an "In this article" list (3 or more `##` headings) and related articles picked by category and tags.

## 3D elements: one dedicated page
- 3D pieces now live on a single page: /3d-elements. No other page can show them.
- In Admin -> 3D elements, add, remove, resize (Small / Medium / Large / Huge) and reorder pieces for that page. Every change saves automatically.
- "Preview" shows your choices on the real page before visitors see them; "Open the live page" opens it.
- The page is in the sitemap but not in the main menu. Link to it wherever you want.


## Members and one-time-code sign-in

- **Sign in:** the admin page asks for your email or mobile number, sends a one-time code, and you type it in. There is no password. (The email also contains a link that works.) Phone codes work only after an SMS service is connected in Supabase (Authentication > Providers > Phone).
- **Make emails show the code:** in Supabase > Authentication > Email Templates, edit the "Magic link" template and add `Your code is {{ .Token }}` to the body. Until then the email contains only the link.
- **Members tab (owner only):** Add member = name, email, optional mobile (with country code) and the sections they can open. Presets: Everything, Content editor, Sales inbox. You can change sections, block or unblock a member, or remove them at any time.
- **Permissions are enforced in the database:** a hidden section cannot be read or changed by that member even through the API. The owner row always has full access and cannot be edited or removed from the Members tab.
- **Technical:** edge function `admin-members` (owner only, uses the service role); SQL notes in `supabase/members.sql`.

## Site design (templates, fonts, colours)
Admin > Website > Site design. Pick one of the templates, fine-tune fonts, colours, corners, cards, buttons, header and spacing, check the live preview, then press **Publish to website**. Choose **Original** and publish to go back to the old design. Code: `site-look.js` (templates and options), `site-look.css` (styles), `admin-design.js` (admin screen).
