# Setup guide (things only the site owner can do)

## A. Connect the enquiry form to Supabase (about 10 minutes, free)
1. Go to https://supabase.com/dashboard and open your account. Click **New project**. Name it `marketerr`, set a database password (save it in a password manager), pick the region **Mumbai (ap-south-1)** if shown, and wait about 2 minutes.
2. In the left menu open **SQL Editor** > **New query**. Open `supabase/schema.sql` from this repo, copy everything, paste it, and press **Run**. It should say "Success". This creates the `leads` table and makes it insert-only for visitors.
3. Open **Project Settings > API**. Copy two things:
   - **Project URL** (looks like `https://abcdxyz.supabase.co`)
   - The **anon public** key (a long text starting `eyJ`)
   Do NOT use the `service_role` key anywhere on the site.
4. Open `supabase-config.js` in GitHub (click the file > pencil icon), paste the URL and the anon key between the quotes, and **Commit changes**. Cloudflare redeploys in about a minute.
   Or just send me the URL and anon key in chat and I will commit it for you. Both values are safe to share, because Row Level Security stops visitors from reading anything.
5. Test: open `/start-a-project`, send an enquiry, then check **Table Editor > leads** in Supabase. The new row appears there.

Optional later: get an email for each new lead with **Database > Webhooks** (point it at a free Make.com or Zapier email step), or ask me to build a Supabase Edge Function with Resend.

## B. Google Search Console (about 5 minutes, free)
1. Go to https://search.google.com/search-console and sign in with your Google account.
2. Click **Add property** > **URL prefix** and enter `https://prince-resume.divinegamingblogspot.workers.dev/` (or your custom domain later; adding a domain means doing this again).
3. Choose the **HTML tag** verification method. Copy the line that looks like `<meta name="google-site-verification" content="XXXX">`. Send me that code and I will add it to the home page, or paste it inside `<head>` of `index.html` yourself. After it is live, click **Verify**.
4. Open **Sitemaps**, type `sitemap.xml`, and press **Submit**.
5. Open **URL inspection**, paste the home page URL, and press **Request indexing**. Repeat for `/about`, `/work` and `/resume`.
6. Check back in 3 to 7 days under **Pages** to see what is indexed.

## C. Bing Webmaster Tools (2 minutes)
Go to https://www.bing.com/webmasters, choose **Import from Google Search Console**, and approve. This also covers DuckDuckGo and Copilot answers.

## D. Cloudflare Web Analytics (free, no cookie banner)
Cloudflare dashboard > **Analytics & Logs > Web Analytics > Add a site** > choose your `workers.dev` hostname. Copy the small script it gives you and send it to me, and I will add it to every page.

## E. Later: a custom domain
Buy a domain, then in Cloudflare open your project > **Settings > Domains & Routes > Add custom domain**. Tell me the new domain and I will update every canonical, the sitemap, robots.txt, llms.txt and the preview image in one go. Do this before submitting to Search Console.
