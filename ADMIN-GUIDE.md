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
