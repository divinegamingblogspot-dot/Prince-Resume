# Facts below come ONLY from Prince Dixit's published resume/recruiter pages on this site.
P=[]
def add(slug,kind,kw,h1,intro,fit,bul,faq,rel,keys):
    P.append(dict(slug=slug,kind=kind,kw=kw,h1=h1,intro=intro,fit=fit,bul=bul,faq=faq,rel=rel,keys=keys))

# ---------- recruiter / HR intent ----------
add('ecommerce-executive-delhi','role','E-commerce Executive in Delhi','E-commerce executive in Delhi who also builds the systems behind the store.',
 'Prince Dixit is a Delhi-based e-commerce professional with four roles since 2024: orders and inventory at a saree business, telesales, e-commerce management at Crafts Banaras, and now e-commerce operations at Multybyte Marketing India.',
 'Most hiring teams split store operations and website or automation work across two people. Prince covers both: he can run the product data, stock and dispatch side, and also fix a website bug or automate a repeated spreadsheet task. That reduces hand-offs and waiting time.',
 [('Product and SKU data','Keeps SKU, product and listing data consistent for a wholesale e-commerce operation.'),('Inventory and purchasing','Coordinates stock levels and purchasing with vendors.'),('Dispatch','Works with the warehouse on packing and dispatch.'),('Website and app bugs','Reports and follows website and app bugs through to a fix.'),('Automation','Uses Google Sheets and Apps Script for repeatable tasks.')],
 [('Where is he based?','Delhi, India. The current role is at Multybyte Marketing India in the Jhilmil Industrial Area.'),('What roles has he held?','E-commerce Operations at Multybyte (May 2026 to present), E-commerce Manager at Crafts Banaras (March 2025 to 2026), Telesales Executive at Paraxion Management & Consultant (Nov 2024 to Feb 2025) and Orders & Inventory Manager at Unique Threads Sarees (May to Oct 2024).'),('How do I get his resume?','Open the resume page; it has recruiter, ATS and detailed views plus a print or PDF option.')],
 ['ecommerce-operations-executive-delhi','ecommerce-manager-delhi','inventory-executive-delhi'],'e-commerce executive Delhi, e-commerce jobs Delhi, e-commerce operations')

add('ecommerce-operations-executive-delhi','role','E-commerce Operations Executive Delhi','E-commerce operations executive in Delhi: from product data to dispatch.',
 'E-commerce operations is where listings, stock, vendor orders and shipments have to agree with each other. Prince works in that space for a wholesale e-commerce business in Delhi.',
 'Most operations errors come from data that drifted between places: a price in the sheet that no longer matches the site, or stock that was sold but never updated. The working habit is one source of truth, simple validation on every entry, and regular checks.',
 [('SKU and product data','Product, link and image data is validated before it is used for live purchasing.'),('Vendor workflows','Follows up vendor purchase needs and keeps the sheet in step.'),('Warehouse coordination','Packing and dispatch are coordinated with the warehouse team.'),('Troubleshooting','Digital workflow problems and website or app bugs are traced and reported clearly.'),('Automation','Repeated tasks are moved into Google Sheets with Apps Script, with locks, retries and backups.')],
 [('What does an operations executive do each day?','Typically product data, stock checks, purchasing follow-up and dispatch coordination. These are the areas listed for Prince at Multybyte.'),('Does he automate any of it?','Yes. A Google Sheets and Apps Script workflow handles SKU and product data, link handling, image discovery, validation, retries, caching, locks and backup sync for live purchasing work.'),('Is he open to other roles?','See the recruiter profile for the current focus and how to get in touch.')],
 ['ecommerce-executive-delhi','purchase-coordinator-ecommerce-delhi','order-dispatch-executive-delhi'],'e-commerce operations executive Delhi, ecommerce operations jobs')

add('ecommerce-manager-delhi','role','E-commerce Manager Delhi','E-commerce manager experience from a retail brand in Varanasi to wholesale in Delhi.',
 'Prince worked as E-commerce Manager at Crafts Banaras from March 2025 to 2026, handling day-to-day running of an online retail business, before moving to Multybyte in Delhi.',
 'A small brand needs one person across orders, stock and the website. That range is why the later move into structured wholesale operations came naturally. The resume does not state revenue or growth figures for that role, so neither does this page.',
 [('Order fulfilment','Managed order fulfilment and dispatch workflows.'),('Inventory','Handled inventory management and product availability.'),('Website support','Supported the online store’s website.'),('Digital marketing','Helped with digital marketing activities.'),('Earlier groundwork','Before that, managed customer orders and stock at Unique Threads Sarees (May to Oct 2024).')],
 [('How long was the Crafts Banaras role?','March 2025 to 2026.'),('Where did he study?','BA (Hons.) Economics at Banaras Hindu University; Class 12 in Commerce.'),('What came after?','E-commerce Operations at Multybyte Marketing India from May 2026.')],
 ['ecommerce-executive-delhi','ecommerce-operations-executive-delhi','digital-marketing-executive-delhi'],'e-commerce manager, online store manager, Crafts Banaras')

add('seo-executive-delhi','role','SEO Executive Delhi','SEO executive in Delhi: on-page work that is measured, not promised.',
 'Prince does on-page SEO for Multybyte and technical SEO for his own studio site.',
 'At Multybyte, the internal on-page SEO assessment went from about 45% when he joined in May 2026 to about 95% now. That is an internal checklist score, not a ranking claim. It reflects fixes to titles, headings, metadata and page structure.',
 [('On-page fixes','Titles, meta descriptions, headings and content structure.'),('Technical files','Sitemap, robots.txt and canonical tags.'),('Structured data','Schema that matches what is visible on the page.'),('Internal linking','Related pages linked so topics connect.'),('Reporting','A short list of fixes in priority order after each audit.')],
 [('Does he guarantee rankings?','No. No honest SEO can. He improves what the site owner controls and measures it.'),('Can he audit my site?','Yes, the free website audit is the starting point.'),('Does he know local SEO?','The blog has a practical note on local SEO for Delhi businesses.')],
 ['technical-seo-specialist-delhi','digital-marketing-executive-delhi','local-seo-delhi'],'SEO executive Delhi, on-page SEO executive, SEO jobs Delhi')

add('digital-marketing-executive-delhi','role','Digital Marketing Executive Delhi','Digital marketing executive in Delhi: SEO, Meta Ads and the site they land on.',
 'Prince completed a digital marketing course covering SEO, website building and social media marketing, and applies it at Multybyte through on-page SEO, digital marketing and Meta Ads.',
 'Campaigns and pages are usually handled by different people. Because Prince also builds and fixes pages, a weak landing page gets repaired instead of being blamed on the ad.',
 [('Meta Ads','Runs Meta Ads as part of digital marketing at Multybyte.'),('On-page SEO','Raises page quality for search.'),('Landing pages','Can build and adjust the page an ad points to.'),('Analytics','The studio site uses consent-based Google Analytics 4.'),('Content structure','Organises content and internal links.')],
 [('Does he design the creatives?','He has a design background as well; ask for examples.'),('Can he promise results?','No. Results depend on offer, budget and market.'),('What training does he have?','A digital marketing course in SEO, website building and social media marketing.')],
 ['seo-executive-delhi','meta-ads-executive-delhi','ecommerce-executive-delhi'],'digital marketing executive Delhi, digital marketing jobs')

add('inventory-executive-delhi','role','Inventory Executive Delhi','Inventory executive in Delhi: stock accuracy for online sales.',
 'For an online store, wrong stock numbers mean oversold orders or hidden products. Prince has handled inventory at three employers, most recently in wholesale e-commerce at Multybyte.',
 'The method is simple: a master sheet with clear columns, checks that stop bad values entering, and regular comparison against the warehouse.',
 [('Stock movement','Tracks stock in and out, including dispatch.'),('Product availability','Keeps availability aligned with what is really in stock.'),('Purchasing','Coordinates reorders with vendors.'),('Warehouse','Works with the warehouse on packing and dispatch.'),('Sheets','Operational spreadsheets with validation and backups.')],
 [('Which employers?','Unique Threads Sarees, Crafts Banaras and Multybyte Marketing India.'),('Can the sheet update itself?','Often, with Google Apps Script.'),('Is there a worked example?','The Multybyte automation project handles SKU data, validation, locks and backups.')],
 ['ecommerce-operations-executive-delhi','purchase-coordinator-ecommerce-delhi','inventory-management-sheet-india'],'inventory executive Delhi, inventory management jobs')

add('product-data-executive-delhi','role','Product Data Executive Delhi','Product and SKU data executive in Delhi.',
 'Clean product data drives search, filters and buyer trust. Prince maintains SKU and product data for a wholesale e-commerce operation.',
 'The Multybyte automation he built handles product-link handling, image discovery and validation, with retries and caching so a bad link does not stop the run.',
 [('Validation','Catches blank, duplicate and odd values before they spread.'),('Links and images','Finds and checks product links and images.'),('Retries and caching','Repeats failed lookups and avoids repeating finished ones.'),('Locks','Prevents two runs writing at once.'),('Backups','Keeps a backup to recover from.')],
 [('What is the tool built with?','Google Sheets and Google Apps Script.'),('Is it live?','Yes, it was built for live purchasing work.'),('Can he clean my product sheet?','Ask through the brief form with a sample of the data.')],
 ['inventory-executive-delhi','google-sheets-apps-script-specialist','ecommerce-operations-executive-delhi'],'product data executive, SKU data management')

add('google-sheets-apps-script-specialist','role','Google Sheets and Apps Script Specialist','Google Sheets and Apps Script automation specialist, Delhi.',
 'Many business processes live in a spreadsheet. Prince automates them with Google Sheets and Apps Script, adding the safeguards that keep an automation safe on live data.',
 'The safeguards are validation, retries, caching, locks and backup synchronisation. They matter because a script that works once is not enough when people depend on the sheet every day.',
 [('Validation','Rejects bad values at entry.'),('Retries','Tries again when a source is slow or fails.'),('Caching','Avoids repeating work already done.'),('Locks','One run at a time.'),('Backup sync','A recoverable copy of the data.')],
 [('Does he work with websites too?','Yes: Supabase, PostgreSQL, APIs and Cloudflare are on his skills list.'),('Is AI part of the workflow?','AI-assisted workflows are listed among his skills.'),('Where is the evidence?','The resume lists the Multybyte automation project.')],
 ['business-automation-delhi','apps-script-developer-india','inventory-executive-delhi'],'Google Apps Script developer, Google Sheets automation')

add('meta-ads-executive-delhi','role','Meta Ads Executive Delhi','Meta Ads executive in Delhi, working with SEO and the website.',
 'Meta Ads is part of the digital marketing Prince handles at Multybyte, next to on-page SEO and website fixes.',
 'Ads only pay off when the landing page is clear and quick. Handling both lets weak pages be found and fixed.',
 [('Campaigns','Set-up and monitoring on Meta platforms.'),('Landing pages','Checks that the page matches the ad.'),('Tracking','Consent-based Google Analytics 4 on the studio site.'),('Reports','Short plain-language summaries.'),('Budget sense','Aims to avoid waste, with no promised cost per lead.')],
 [('Does he guarantee leads?','No.'),('Can he build the landing page?','Yes, he is also a web developer.'),('Where is it listed?','On the resume under Multybyte and core skills.')],
 ['digital-marketing-executive-delhi','seo-executive-delhi','meta-ads-management-delhi'],'Meta Ads executive Delhi, Facebook ads specialist')

add('website-developer-delhi','role','Website Developer Delhi','Website developer in Delhi: fast static sites with a real backend.',
 'Prince builds with HTML, CSS, JavaScript and APIs, and uses Supabase (PostgreSQL, authentication, storage, Row Level Security) with Cloudflare hosting. The studio’s own site is built this way.',
 'The studio platform includes a lead pipeline, IST call booking, a cost estimator with PDF export, client portals, an admin panel, a blog and case-study CMS, and is installable as an offline-capable app.',
 [('Front end','Responsive HTML, CSS and JavaScript.'),('Backend','Supabase with Row Level Security.'),('Admin','Panels for leads, calls, clients, invoices and content.'),('Accessibility','Pages are accessibility-audited.'),('Performance','Fonts, images and scripts tuned and measured.')],
 [('Is there a live example?','Yes, this site.'),('Does he use frameworks?','The resume lists JavaScript, HTML/CSS and APIs; the process page mentions React where useful.'),('Another prototype?','AURELIA, an accessories storefront prototype with search, filters and demo checkout.')],
 ['freelance-web-developer-delhi','ecommerce-website-development-delhi','small-business-website-delhi'],'website developer Delhi, web developer jobs')

add('freelance-web-developer-delhi','role','Freelance Web Developer Delhi','Freelance web developer in Delhi, with a free first step.',
 'The marketerr studio takes small projects directly, led by Prince, with no agency layers between you and the person building.',
 'Before any commitment you can get a free website audit, a rough price range from the cost estimator, and a free sample website.',
 [('Audit','A short written review of your site.'),('Estimate','A rough range with a downloadable PDF.'),('Sample','A free sample site to react to.'),('Portal','A private client portal for files and approvals.'),('Process','A six-step process documented on how-i-work.')],
 [('Is the first step free?','The audit, the estimator and the sample site are.'),('How do I begin?','Use the start-a-project form.'),('Where is he based?','Delhi, India.')],
 ['website-developer-delhi','small-business-website-delhi','website-redesign-delhi'],'freelance web developer Delhi, hire web developer')

add('business-automation-delhi','role','Business Automation Delhi','Business automation for small teams in Delhi.',
 'Automation here means removing repeated manual steps from processes a team already runs, starting with spreadsheets.',
 'Start with the task done most often with the fewest decisions. Build a small, safe automation for it, then widen.',
 [('Mapping','Write down the steps first.'),('Sheets automation','Apps Script on the data you already keep.'),('Internal tools','Supabase-backed tools when sheets are not enough.'),('Alerts','Reminders when something needs attention.'),('Hand-over','Short documentation for the team.')],
 [('Example?','The Multybyte workflow described on the resume.'),('Cost?','Use the cost estimator for a range.'),('Does it replace people?','The aim is to remove copy-paste work.')],
 ['google-sheets-apps-script-specialist','apps-script-developer-india','google-sheets-automation-india'],'business automation consultant Delhi')

add('purchase-coordinator-ecommerce-delhi','role','Purchase Coordinator E-commerce Delhi','Purchasing and vendor coordination for e-commerce, Delhi.',
 'Purchasing for an online store means knowing what is in stock, what is selling and what the vendor can supply. Prince coordinates purchasing and vendor workflows at Multybyte.',
 'His Apps Script workflow was built for live purchasing work, so product and link data are checked before decisions are made.',
 [('Vendor workflows','Follow-up and coordination with vendors.'),('Product data','Accurate SKU and link data for buyers.'),('Stock context','Knows current inventory.'),('Sheets','Operational spreadsheets for tracking.'),('Warehouse','Links purchasing to stock-in and dispatch.')],
 [('Does he negotiate?','The resume lists coordination, not negotiation.'),('Which company?','Multybyte Marketing India.'),('Evidence?','See the resume experience section.')],
 ['inventory-executive-delhi','ecommerce-operations-executive-delhi','order-dispatch-executive-delhi'],'purchase coordinator, vendor coordinator e-commerce')

add('order-dispatch-executive-delhi','role','Order Dispatch Executive Delhi','Order fulfilment and dispatch coordination, Delhi.',
 'Fulfilment is the step customers notice most. Prince has handled dispatch workflows at Crafts Banaras and Unique Threads Sarees, and coordinates packing and dispatch with the warehouse at Multybyte.',
 'Good dispatch is about clear order status, correct stock and quick handling of problems.',
 [('Orders','Customer orders tracked to dispatch.'),('Packing','Coordinates packing with the warehouse.'),('Stock','Checks availability before promising.'),('Queries','Handles customer requirements.'),('Process','Keeps each step repeatable.')],
 [('How many roles include dispatch?','Three: Unique Threads Sarees, Crafts Banaras and Multybyte.'),('Is he based in Delhi?','Yes.'),('How to contact?','Use the contact page.')],
 ['ecommerce-operations-executive-delhi','purchase-coordinator-ecommerce-delhi','ecommerce-executive-delhi'],'order dispatch executive, fulfilment executive')

add('technical-seo-specialist-delhi','role','Technical SEO Specialist Delhi','Technical SEO specialist in Delhi: crawl, speed and structure.',
 'Technical SEO makes sure search engines can reach, read and trust a site’s pages.',
 'This portfolio is the working example: validated sitemap and canonical tags, structured data, llms.txt for AI assistants, long caching and measured page weights.',
 [('Crawl and index','sitemap, robots.txt, canonicals.'),('Speed','Core Web Vitals work.'),('Schema','Structured data that matches the page.'),('Links','Internal links and no broken targets.'),('Quality checks','Scripts that validate before release.')],
 [('Can he audit my site?','Start with the free audit.'),('Does he fix issues?','Yes, he is a developer as well.'),('Rankings?','Never guaranteed.')],
 ['seo-executive-delhi','technical-seo-audit-india','website-speed-optimization-india'],'technical SEO specialist Delhi')

# ---------- client intent ----------
add('small-business-website-delhi','svc','Small Business Website Delhi','A website for a small business in Delhi, built to be found and to bring enquiries.',
 'A small-business site should say what you sell, where you work and how to reach you, quickly, on a phone.',
 'Start with the free audit or a free sample site so you see the direction before you pay.',
 [('Clear pages','Home, services, about and contact in plain language.'),('Click to call','Phone and WhatsApp buttons.'),('Local signals','Delhi address and service-area wording.'),('Speed','Light pages for mobile data.'),('Editing','An admin so you can update content.')],
 [('How much does it cost?','The cost estimator gives a rough range; the written quote is the number that counts.'),('Can you redo my old site?','Yes, see website redesign.'),('Who builds it?','Prince, directly.')],
 ['website-redesign-delhi','local-seo-delhi','free-demo-website-delhi'],'small business website Delhi, website design Delhi')

add('ecommerce-website-development-delhi','svc','E-commerce Website Development Delhi','E-commerce website development in Delhi, by someone who has run store operations.',
 'An online store needs product pages, a basket or enquiry flow, and a back office a team can use daily.',
 'Prince has handled orders, inventory and dispatch in four roles, so the admin is built around real work. The AURELIA prototype shows a storefront with search, filters, wishlist and a demo checkout.',
 [('Catalogue','Product and category pages.'),('Search and filters','Find items fast.'),('Delivery','A PIN check, as in the prototype.'),('Back office','Orders and stock management.'),('SEO','Clean URLs and schema.')],
 [('Is AURELIA a live store?','No, it is a prototype and labelled as one.'),('Payments?','Planned during scoping.'),('Hosting?','Cloudflare with a Supabase backend.')],
 ['website-developer-delhi','small-business-website-delhi','product-data-cleanup-ecommerce'],'ecommerce website development Delhi')

add('seo-services-small-business-delhi','svc','SEO Services for Small Business Delhi','SEO services for small businesses in Delhi: fundamentals done well.',
 'Small-business SEO is mostly fundamentals: clear pages, honest titles and a quick site.',
 'Start with the free audit; it ends with a short list of fixes in priority order.',
 [('Audit','What blocks search visibility.'),('On-page','Titles, descriptions, headings.'),('Local','Delhi service-area signals.'),('Content','Pages answering real questions.'),('Tracking','Consent-based analytics.')],
 [('Guaranteed first page?','No one can promise that.'),('How soon will I see change?','Search changes take weeks to months.'),('Do you buy links?','No.')],
 ['local-seo-delhi','technical-seo-audit-india','free-website-audit-delhi'],'SEO services Delhi, SEO for small business')

add('local-seo-delhi','svc','Local SEO Delhi','Local SEO for Delhi and NCR businesses.',
 'Local SEO connects your business to people searching nearby.',
 'It combines consistent business details, a Google Business Profile and a website with clear local pages, covered in the blog note on local SEO for Delhi businesses.',
 [('Profile','Google Business Profile.'),('Consistency','Same name, address and phone everywhere.'),('Local pages','Useful, not copied.'),('Reviews','A polite way to ask real customers.'),('Schema','LocalBusiness markup.')],
 [('Which area?','Delhi and the wider NCR.'),('Fake reviews?','Never.'),('Where to read more?','The blog note on local SEO.')],
 ['seo-services-small-business-delhi','small-business-website-delhi','technical-seo-audit-india'],'local SEO Delhi, local SEO NCR')

add('technical-seo-audit-india','svc','Technical SEO Audit India','Technical SEO audit for websites in India.',
 'An audit lists what blocks search engines and visitors, ordered by impact.',
 'The free version is a short written review, with a deeper audit possible afterwards.',
 [('Crawl','Indexing and blocked pages.'),('Speed','Mobile loading.'),('Structure','Headings and internal links.'),('Data','Schema and metadata.'),('Plan','Fix list in order.')],
 [('Is it free?','The first audit is.'),('What do you need?','Your site address.'),('Do you implement?','If you want.')],
 ['free-website-audit-delhi','website-speed-optimization-india','seo-services-small-business-delhi'],'technical SEO audit India')

add('google-sheets-automation-india','svc','Google Sheets Automation India','Google Sheets automation for businesses in India.',
 'Turn a manual spreadsheet routine into one that checks itself.',
 'Built on the same approach as the Multybyte workflow: validation, retries, caching, locks and backups.',
 [('Validation','Bad data stopped early.'),('Triggers','Runs when needed.'),('Imports','Bring in outside data.'),('Summaries','Short regular reports.'),('Backups','Always a way back.')],
 [('Is my data safe?','Scripts can run in your own Google account.'),('Minimum size?','Small jobs are fine.'),('Training?','A short guide is part of hand-over.')],
 ['apps-script-developer-india','inventory-management-sheet-india','business-automation-delhi'],'Google Sheets automation India')

add('apps-script-developer-india','svc','Apps Script Developer India','Google Apps Script developer in India.',
 'Apps Script runs inside Google Workspace, so it suits teams already on Sheets, Gmail and Drive.',
 'Scripts are kept small, with locks and error handling.',
 [('Menus','Custom menu items.'),('Triggers','Timed or event-based runs.'),('Mail and Drive','Routine tasks automated.'),('Web apps','Simple internal tools.'),('Logs','Clear records of what ran.')],
 [('Secure?','Keep access limited to what is needed.'),('Limits?','Google quotas apply.'),('Maintenance?','Documented for hand-over.')],
 ['google-sheets-automation-india','business-automation-delhi','inventory-management-sheet-india'],'Apps Script developer India')

add('website-speed-optimization-india','svc','Website Speed Optimization India','Website speed optimization for sites in India.',
 'Slow pages lose visitors, especially on mobile networks.',
 'This portfolio is the worked example: fonts subset, images sized, scripts deferred and results measured.',
 [('Images','Right size and format.'),('Fonts','Preloaded and trimmed.'),('Scripts','Deferred when not needed first.'),('Caching','Long caching for static files.'),('Layout','No jumping content.')],
 [('How fast?','Depends on the start; we measure first.'),('Design change?','Not unless needed.'),('Which sites?','Static and custom sites suit best.')],
 ['technical-seo-audit-india','small-business-website-delhi','website-redesign-delhi'],'website speed optimization India')

add('inventory-management-sheet-india','svc','Inventory Management Sheet India','Inventory management in Google Sheets for small businesses in India.',
 'You may not need software yet: a well-built sheet can run stock for a small shop.',
 'Prince has managed inventory and product availability in several roles and builds sheets the way he would want to use them.',
 [('Item list','One master list.'),('Movements','Stock in and out.'),('Alerts','Low-stock flags.'),('Suppliers','Vendor list.'),('Reports','Simple summaries.')],
 [('GST?','Fields can be added; confirm tax treatment with an accountant.'),('Barcodes?','Possible with add-ons.'),('Several locations?','Yes.')],
 ['google-sheets-automation-india','apps-script-developer-india','product-data-cleanup-ecommerce'],'inventory management Google Sheets India')

add('meta-ads-management-delhi','svc','Meta Ads Management Delhi','Meta Ads management for Delhi businesses.',
 'Facebook and Instagram ads work best with a clear offer and a quick landing page.',
 'Campaigns are built with the page in mind.',
 [('Set-up','Audience and budget.'),('Creative','Ad images and copy.'),('Landing page','Fixed if needed.'),('Tracking','Consent-based.'),('Reports','Plain language.')],
 [('Budget?','Chosen by you.'),('Results?','No guarantees.'),('Landing page?','Can be built too.')],
 ['meta-ads-executive-delhi','small-business-website-delhi','local-seo-delhi'],'Meta Ads management Delhi')

add('website-redesign-delhi','svc','Website Redesign Delhi','Website redesign for Delhi businesses.',
 'A redesign should keep what already works and fix what does not.',
 'Old addresses are mapped to new ones so visitors and search engines are not lost.',
 [('Audit','What to keep.'),('URL map','Redirects planned.'),('Layout','Mobile first.'),('Content','Clearer wording.'),('Launch check','Verified before going live.')],
 [('Will I lose rankings?','Done carefully, the risk is lowered; no outcome is guaranteed.'),('Same domain?','Yes.'),('Timeline?','In the quote.')],
 ['small-business-website-delhi','website-speed-optimization-india','free-demo-website-delhi'],'website redesign Delhi')

add('free-website-audit-delhi','svc','Free Website Audit Delhi','Free website audit for Delhi businesses.',
 'A short written review of your site: search visibility, speed, structure and enquiry paths.',
 'No obligation; you get a priority list.',
 [('Search','Can pages be found?'),('Speed','Mobile loading.'),('Structure','Clear pages.'),('Actions','Contact paths.'),('Next steps','What to fix first.')],
 [('Cost?','Free.'),('What is needed?','Your site address.'),('Follow-up?','Optional.')],
 ['technical-seo-audit-india','seo-services-small-business-delhi','free-demo-website-delhi'],'free website audit Delhi')

add('free-demo-website-delhi','svc','Free Demo Website Delhi','A free sample website before you commit.',
 'See a working sample for your business first.',
 'The sample is a concept, labelled as a sample, with no invented testimonials.',
 [('Concept','Homepage direction.'),('Sections','Typical content blocks.'),('Brand','Your colours.'),('Live link','Open on any phone.'),('Scope','Written if you go ahead.')],
 [('Truly free?','Yes.'),('Can I keep it?','If you hire the studio.'),('Start where?','The demo builder page.')],
 ['small-business-website-delhi','website-redesign-delhi','free-website-audit-delhi'],'free demo website Delhi')

add('product-data-cleanup-ecommerce','svc','Product Data Cleanup E-commerce','Product data cleanup for e-commerce catalogues.',
 'Messy titles, duplicate SKUs and missing images cost sales.',
 'Cleaned data imports well and searches well.',
 [('Duplicates','Found and listed.'),('Titles','Consistent rules.'),('Attributes','Standard values.'),('Images','Missing ones flagged.'),('Import file','Ready to upload.')],
 [('File type?','CSV or Sheets.'),('Size?','Ask with a sample.'),('Process?','Report first, then fixes.')],
 ['inventory-management-sheet-india','ecommerce-website-development-delhi','google-sheets-automation-india'],'product data cleanup')

# ================= batch 2 =================
add('vendor-coordinator-delhi','role','Vendor Coordinator Delhi','Vendor coordination for e-commerce purchasing, Delhi.',
 'Vendor coordination keeps purchasing moving: knowing what to reorder, who supplies it and where the order stands. Prince handles vendor workflows as part of e-commerce operations at Multybyte Marketing India.',
 'The Apps Script workflow he built supports live purchasing work, so buyers start from checked product and link data instead of retyping it. That cuts avoidable mistakes before an order is placed.',
 [('Follow-up','Keeps track of open vendor requests so none is forgotten.'),('Clean data','Product, link and image details are validated before they are used.'),('Sheets','Purchase and stock sheets with clear columns and safeguards.'),('Warehouse link','Connects what was ordered to what arrives and what ships.'),('Hand-over','Writes steps down so a colleague can continue the work.')],
 [('Does this role involve negotiation?','The resume lists vendor coordination and purchasing coordination, not price negotiation.'),('Which employer?','Multybyte Marketing India, since May 2026.'),('Where can I read the full background?','On the resume and recruiter pages.')],
 ['purchase-coordinator-ecommerce-delhi','inventory-executive-delhi','ecommerce-operations-executive-delhi'],'vendor coordinator Delhi, vendor management e-commerce')

add('warehouse-coordinator-ecommerce-delhi','role','Warehouse Coordination E-commerce Delhi','Warehouse coordination for an online store: packing and dispatch.',
 'Online sales only work if the warehouse can pick, pack and dispatch what the site shows. Prince coordinates packing and dispatch with the warehouse team at Multybyte.',
 'Earlier roles at Crafts Banaras and Unique Threads Sarees also covered stock movement and dispatch, so the work is familiar at both small and wholesale scale.',
 [('Packing','Coordinates packing priorities with the warehouse.'),('Dispatch','Follows orders through to dispatch.'),('Stock checks','Keeps availability on the site honest.'),('Issues','Raises damaged, missing or delayed items early.'),('Records','Keeps simple logs so problems can be traced.')],
 [('Is this a warehouse labour role?','No. It is coordination between operations, purchasing and the warehouse.'),('How many employers?','Three have included dispatch or stock movement.'),('Location?','Delhi.')],
 ['order-dispatch-executive-delhi','inventory-executive-delhi','ecommerce-operations-executive-delhi'],'warehouse coordinator e-commerce, dispatch coordination')

add('website-bug-fixing-executive-delhi','role','Website and App Bug Rectification','Website and app bug rectification for an e-commerce team.',
 'In a live store, small bugs cost orders: a wrong price, a broken link, a missing image. Prince handles website and app bug rectification and digital workflow troubleshooting at Multybyte.',
 'Because he also builds sites, he can describe a bug precisely, test the fix and check that nothing else broke. That saves a lot of back-and-forth with developers.',
 [('Clear reports','Steps to reproduce, what was expected and what happened.'),('Testing','Checks the fix on desktop and phone.'),('Workflow issues','Traces problems between the sheet, the site and the order flow.'),('Regression checks','Looks for side effects before closing an issue.'),('Documentation','Notes the cause so it is not repeated.')],
 [('Does he write code?','Yes: JavaScript, HTML/CSS, APIs and Supabase appear on the resume.'),('Is it a full-time developer role?','His profile is operations plus automation plus web; see the recruiter page.'),('Example of validation work?','The Multybyte automation validates product data with retries and locks.')],
 ['website-developer-delhi','ecommerce-operations-executive-delhi','google-sheets-apps-script-specialist'],'website bug fixing, app bug rectification, e-commerce support')

add('operations-analyst-google-sheets-delhi','role','Operations Analyst Google Sheets Delhi','Operations analyst skills: Google Sheets that people can trust.',
 'Operational spreadsheets are only useful if the data in them is right and the formulas survive daily edits. Prince builds and maintains them for purchasing and stock work.',
 'His approach adds validation, locks and backups, so a sheet used by several people stays reliable. BA (Hons.) Economics training helps him read the numbers behind a process.',
 [('Structure','One master sheet with clear columns.'),('Validation','Rules that stop bad entries.'),('Formulas','Readable formulas that others can follow.'),('Automation','Apps Script for repeated steps.'),('Summaries','Short summaries for decisions.')],
 [('Is he an analyst by title?','His titles are operations and e-commerce roles; the analysis is part of the work.'),('Education?','BA (Hons.) Economics, Banaras Hindu University.'),('Tools?','Google Sheets and Google Apps Script.')],
 ['google-sheets-apps-script-specialist','ecommerce-operations-executive-delhi','inventory-executive-delhi'],'operations analyst Google Sheets, MIS executive Delhi')

add('supabase-developer-delhi','role','Supabase Developer Delhi','Supabase developer in Delhi: database, auth and Row Level Security.',
 'Prince builds with Supabase: PostgreSQL, authentication, storage and Row Level Security. The marketerr studio platform is the working example.',
 'The platform has an admin panel for leads, calls, clients, invoices, blog and case studies, private client portals, and now member accounts with per-section permissions enforced in the database.',
 [('PostgreSQL','Tables, policies and functions for real features.'),('Authentication','Email one-time codes (phone codes once an SMS service is connected), with members invited by the owner.'),('Row Level Security','Access rules enforced in the database, not only in the interface.'),('Storage','Image and file upload for content.'),('Edge functions','Server-side code for tasks that need secrets.')],
 [('Is it production?','Yes, the studio site runs on it.'),('Does he use ORMs?','The resume lists direct Supabase and PostgreSQL work.'),('Hosting?','Cloudflare for the site.')],
 ['website-developer-delhi','admin-panel-development-india','supabase-backend-development-india'],'Supabase developer, PostgreSQL Row Level Security')

add('ai-workflow-specialist-delhi','role','AI Workflow Specialist Delhi','AI workflows for small teams: practical, not hype.',
 'AI-assisted workflows are listed among Prince’s skills. The practical examples are Nova, the site assistant, and AI-assisted drafting and checking inside his automation work.',
 'The rule is to use AI where it saves time and a person can verify the result, and to keep private data out of prompts.',
 [('Assistants','A website assistant that answers from published facts.'),('Drafting','AI-assisted first drafts that a person edits.'),('Checks','Validation steps that catch AI mistakes.'),('Privacy','No sensitive details in prompts.'),('Limits','Clear notes on what the AI cannot know.')],
 [('Does he train models?','No. He builds workflows around existing models.'),('Example?','Nova AI on this site.'),('Does AI replace his judgement?','He says openly that he uses AI to help with his work.')],
 ['business-automation-delhi','google-sheets-apps-script-specialist','supabase-developer-delhi'],'AI workflow specialist, AI automation Delhi')

add('sales-lead-follow-up-executive-delhi','role','Lead Follow-up and Telesales Experience','Lead follow-up and sales conversation experience.',
 'Before moving into e-commerce operations, Prince worked as a Telesales Executive at Paraxion Management & Consultant Pvt. Ltd. (Nov 2024 to Feb 2025).',
 'That role covered client communication, lead follow-up, sales conversations and prospect conversion. It now helps him run the studio’s enquiry pipeline calmly and reply clearly.',
 [('Communication','Clear, polite client calls and messages.'),('Follow-up','Keeps leads moving instead of lost.'),('Conversations','Understands what a prospect needs.'),('Conversion','Turns interest into a next step.'),('Pipeline','The studio admin tracks leads and follow-ups.')],
 [('How long?','November 2024 to February 2025.'),('Is he looking for telesales roles?','See the recruiter profile for the focus.'),('Why list it?','It is part of an honest four-role history.')],
 ['ecommerce-executive-delhi','digital-marketing-executive-delhi','freelance-web-developer-delhi'],'telesales executive experience, lead follow-up')

add('economics-graduate-ecommerce-delhi','role','Economics Graduate E-commerce Delhi','Economics graduate working in e-commerce, SEO and automation.',
 'Prince holds a BA (Hons.) Economics from Banaras Hindu University and scored in the 99.43 percentile in CUET Reasoning. He studied Commerce in Class 12.',
 'The training shows up in how he reads stock, pricing and demand: with numbers first, then action. It pairs with hands-on e-commerce operations and web skills.',
 [('Analytical base','Economics training for reading data.'),('Reasoning','99.43 percentile in CUET Reasoning.'),('Commerce','Class 12 in Commerce.'),('Practice','Four roles since 2024.'),('Skills','SEO, Sheets, Apps Script and Supabase.')],
 [('Which university?','Banaras Hindu University.'),('Any extra training?','A digital marketing course covering SEO, website building and social media marketing.'),('Where to see all details?','The resume page.')],
 ['ecommerce-executive-delhi','operations-analyst-google-sheets-delhi','seo-executive-delhi'],'economics graduate e-commerce jobs, BHU graduate')

add('ecommerce-seo-india','svc','E-commerce SEO India','E-commerce SEO for online stores in India.',
 'Online stores have different SEO problems from brochure sites: many similar pages, filters, thin product text and slow images.',
 'Prince combines on-page SEO work at Multybyte with e-commerce operations, so fixes respect how products are really managed.',
 [('Product pages','Unique titles, clear specifications and useful descriptions.'),('Categories','Headings and copy that explain what each group contains.'),('Duplicates','Clean-up of near-identical listings and variant URLs.'),('Schema','Product-style structured data that matches the page.'),('Speed','Image sizes and loading that suit mobile buyers.')],
 [('Do you guarantee rankings?','No.'),('Do you need store access?','A crawl and the product export are usually enough to start.'),('How do I begin?','Ask for the free audit.')],
 ['seo-services-small-business-delhi','product-data-cleanup-ecommerce','technical-seo-audit-india'],'e-commerce SEO India, online store SEO')

add('on-page-seo-services-india','svc','On-page SEO Services India','On-page SEO services for Indian websites.',
 'On-page SEO covers what is on each page: titles, headings, copy, images and internal links.',
 'At Multybyte the internal on-page assessment rose from about 45% to about 95% through steady page-by-page fixes. That is a checklist score, not a ranking promise.',
 [('Titles and descriptions','Unique and clear for each page.'),('Headings','One main heading and a logical outline.'),('Copy','Plain wording that answers real questions.'),('Images','Descriptive alt text and sensible file sizes.'),('Internal links','Helpful links between related pages.')],
 [('How long does it take?','It depends on page count; the quote states it.'),('Do you rewrite content?','Yes, when it helps.'),('Can I see priorities first?','The free audit lists them.')],
 ['seo-services-small-business-delhi','technical-seo-audit-india','ecommerce-seo-india'],'on-page SEO services India')

add('structured-data-schema-markup-service','svc','Schema Markup and Structured Data Service','Schema markup and structured data for small business sites.',
 'Structured data tells search engines what a page is about, such as an organisation, an article, a FAQ or a breadcrumb trail.',
 'It must describe what visitors can really see. It helps understanding but does not guarantee rich results.',
 [('Organisation and person','Who you are and how to reach you.'),('Articles and FAQs','Marked up only when visible on the page.'),('Breadcrumbs','A clear path for search results.'),('Local business','Address and service area for Delhi businesses.'),('Testing','Validation before release.')],
 [('Will it make me rank first?','No.'),('Is it risky?','Wrong markup can be ignored or penalised, so accuracy matters.'),('Do you add it to existing sites?','Yes.')],
 ['technical-seo-audit-india','local-seo-delhi','on-page-seo-services-india'],'schema markup service, structured data')

add('llms-txt-ai-search-optimization','svc','llms.txt and AI Search Optimization','Make your site readable to AI assistants and search engines.',
 'AI assistants and search tools increasingly read websites. A clear structure, an llms.txt file and plain, accurate content help them describe your business correctly.',
 'This site publishes llms.txt and a fuller llms-full.txt as the worked example, plus structured data and consistent facts across pages.',
 [('llms.txt','A short guide to your key pages.'),('Full index','A longer text index for deeper reading.'),('Consistent facts','The same business details everywhere.'),('Structured data','Machine-readable page meaning.'),('Crawl access','robots.txt that does not block useful pages.')],
 [('Does llms.txt guarantee AI mentions?','No. It is a helpful signal, not a promise.'),('Is it safe?','It only lists public pages.'),('Can you add it to my site?','Yes.')],
 ['structured-data-schema-markup-service','technical-seo-audit-india','seo-services-small-business-delhi'],'llms.txt, AI search optimization, GEO')

add('website-maintenance-small-business-india','svc','Website Maintenance for Small Business','Website maintenance for small businesses in India.',
 'A site needs small, regular care: content updates, link checks, speed checks and fixes after changes.',
 'The studio runs scripts that validate links, sitemap and syntax before each release, and applies the same habit to client sites.',
 [('Content updates','Text, images and offers kept current.'),('Link checks','Broken links found and fixed.'),('Speed','Regular checks of page weight.'),('Backups','Safe copies before changes.'),('Support','A clear way to ask for help.')],
 [('Is there a monthly plan?','Scope is agreed in the quote.'),('Can you maintain a site you did not build?','Often yes, after a look.'),('Emergency fixes?','Ask in the brief.')],
 ['website-redesign-delhi','website-speed-optimization-india','small-business-website-delhi'],'website maintenance India')

add('landing-page-design-delhi','svc','Landing Page Design Delhi','Landing page design for campaigns in Delhi.',
 'A landing page has one job: help a visitor take one action, such as calling, booking or sending an enquiry.',
 'The studio builds fast static pages with clear headings, trust-building facts (never invented) and forms that save securely.',
 [('One goal','A single clear action.'),('Message match','Wording that matches the ad or search.'),('Mobile first','Thumb-friendly buttons.'),('Forms','Short forms that save to a database.'),('Tracking','Consent-based analytics.')],
 [('How fast can it be live?','The quote gives timing.'),('Can it connect to Meta Ads?','Yes, as a destination page.'),('Can I edit it later?','Yes, with an admin.')],
 ['meta-ads-management-delhi','small-business-website-delhi','lead-generation-website-india'],'landing page design Delhi')

add('lead-generation-website-india','svc','Lead Generation Website India','A website that collects and tracks enquiries.',
 'A lead website needs a clear offer, an easy form and a way to follow up. The studio platform includes a lead pipeline with follow-ups and call booking.',
 'You can see every enquiry in one admin, mark its status and set a follow-up date.',
 [('Enquiry form','Short, clear and secure.'),('Pipeline','Statuses from new to won.'),('Follow-ups','Dates and reminders.'),('Call booking','IST slots on a booking page.'),('Source tracking','Which page brought each enquiry.')],
 [('Do I get an admin?','Yes, if included in the scope.'),('Will it bring leads by itself?','It captures them; traffic comes from SEO, ads and referrals.'),('Can Nova help visitors?','Yes, an on-site assistant is available.')],
 ['landing-page-design-delhi','booking-system-website-india','small-business-website-delhi'],'lead generation website India')

add('booking-system-website-india','svc','Booking System for Website India','Call and appointment booking built into your website.',
 'The studio site has a booking page with IST time slots. The same approach can be built for another business.',
 'Slots are stored in the database, cancelling frees the slot and the admin shows upcoming and past calls.',
 [('Time slots','Hours you choose, in IST.'),('Taken slots','Booked slots are hidden from the list.'),('Cancellations','Freed slots return to the list.'),('Admin view','Upcoming and past calls.'),('Your hours','Change available hours in the admin.')],
 [('Does it sync with Google Calendar?','Ask during scoping.'),('Payments?','Not included by default.'),('Where can I see it?','The /book page.')],
 ['lead-generation-website-india','supabase-backend-development-india','small-business-website-delhi'],'booking system website, appointment booking India')

add('supabase-backend-development-india','svc','Supabase Backend Development India','Supabase backend development for websites and tools.',
 'Supabase gives a site a real database, sign-in, file storage and server functions without running servers.',
 'Security is designed in: Row Level Security rules decide who can read or change each table.',
 [('Database','Tables designed around your data.'),('Sign-in','Email and phone codes, invite-only if needed.'),('Permissions','Row Level Security for each table.'),('Storage','Uploads for images and files.'),('Functions','Server code for secrets and integrations.')],
 [('Is it secure?','Only if rules are written and tested; that is part of the work.'),('Hosting?','Supabase plus Cloudflare for the site.'),('Can you move my sheet to a database?','Yes, when a sheet is no longer enough.')],
 ['admin-panel-development-india','supabase-developer-delhi','lead-generation-website-india'],'Supabase backend development India')

add('admin-panel-development-india','svc','Admin Panel Development India','A custom admin panel so you can edit your own site.',
 'An admin panel lets you manage content, leads and clients without touching code.',
 'The marketerr admin covers leads, calls, clients, invoices, blog, case studies, site content and media, and now supports invited members with limited access.',
 [('Content editing','Blog, pages and settings.'),('Leads and clients','A simple pipeline.'),('Invoices','Track sent and paid invoices.'),('Members','Invite helpers and choose what they can open.'),('Backups','Export and restore.')],
 [('Do I need coding skills?','No.'),('Can staff have limited access?','Yes.'),('Is it mobile friendly?','Yes.')],
 ['supabase-backend-development-india','website-maintenance-small-business-india','lead-generation-website-india'],'admin panel development India')

add('purchase-order-tracking-google-sheets','svc','Purchase Order Tracking in Google Sheets','Track purchase requests and vendor orders in Google Sheets.',
 'A purchase tracker answers three questions: what is needed, who is supplying it and where the order stands.',
 'The structure follows the purchasing workflow Prince supports at Multybyte, with checks that stop wrong entries.',
 [('Requests','Item, quantity, reason and date.'),('Vendors','Contact and last price noted.'),('Status','Requested, ordered, received.'),('Alerts','Items waiting too long.'),('History','A record you can search.')],
 [('Can several people use it?','Yes, with locks to avoid clashes.'),('Can it email me?','Apps Script can send summaries.'),('Is data safe?','It stays in your Google account.')],
 ['inventory-management-sheet-india','google-sheets-automation-india','vendor-coordinator-delhi'],'purchase order tracking Google Sheets')

add('order-management-sheet-ecommerce','svc','Order Management Sheet for E-commerce','An order management sheet for a small online business.',
 'Before software, many small stores run orders from a sheet. A good one prevents missed orders and late dispatch.',
 'Built from experience handling order fulfilment and dispatch at Crafts Banaras and Unique Threads Sarees.',
 [('Order log','Customer, items, amount, date.'),('Status','New, packed, dispatched, delivered.'),('Stock link','Quantity checked against inventory.'),('Follow-ups','Pending payments and returns.'),('Daily view','What needs action today.')],
 [('Can it import from my website?','Often yes, from an export.'),('When should I move to software?','When volume or staff outgrow the sheet.'),('Cost?','Use the estimator.')],
 ['inventory-management-sheet-india','purchase-order-tracking-google-sheets','google-sheets-automation-india'],'order management sheet, order tracking sheet')

add('accessibility-audit-website-india','svc','Website Accessibility Audit India','Website accessibility review for businesses in India.',
 'Accessible sites work for more people and are usually easier to use for everyone. The studio site pages are accessibility-audited.',
 'A review checks keyboard use, focus, contrast, labels and reduced-motion support, then lists fixes in order.',
 [('Keyboard','Every control reachable and visible.'),('Contrast','Readable text in every theme.'),('Labels','Forms and buttons named properly.'),('Motion','Respects reduced motion.'),('Structure','Headings and landmarks that make sense.')],
 [('Is it a legal certificate?','No, it is a practical review, not legal advice.'),('Can you fix issues?','Yes.'),('Standard used?','WCAG AA is the usual target.')],
 ['website-speed-optimization-india','website-redesign-delhi','technical-seo-audit-india'],'website accessibility audit India')

add('pwa-offline-website-development','svc','Installable Offline Website (PWA)','An installable, offline-capable website.',
 'A progressive web app lets visitors install your site like an app, and view pages they already opened without a connection.',
 'The studio site works this way, with a service worker that caches visited pages.',
 [('Install','Add to home screen.'),('Offline pages','Previously visited pages still open.'),('Fast repeat visits','Files cached with safe versioning.'),('Updates','New versions replace old ones cleanly.'),('Limits','Forms still need a connection.')],
 [('Is it for every business?','Best for frequent-use sites.'),('Does it work on iPhone?','Basic install works; features vary.'),('Extra cost?','Ask via the estimator.')],
 ['website-speed-optimization-india','small-business-website-delhi','supabase-backend-development-india'],'PWA development, offline website')

add('website-for-service-business-delhi','svc','Website for Service Business Delhi','A website for service businesses in Delhi.',
 'Service businesses win work through trust and clarity: what you do, where, how you work and how to reach you.',
 'The studio’s own process page and FAQ are an example of explaining a service clearly.',
 [('Service pages','One clear page per service.'),('Process','How a job runs from first call to finish.'),('FAQ','Answers to common questions.'),('Contact','Call, WhatsApp and form.'),('Local signals','Delhi service-area wording.')],
 [('Can I show reviews?','Only real ones with permission.'),('Do you write the text?','Help is available.'),('How long does it take?','Quoted per project.')],
 ['small-business-website-delhi','local-seo-delhi','lead-generation-website-india'],'website for service business Delhi')

add('website-cost-delhi-india','svc','Website Cost in Delhi and India','What decides the cost of a website in India.',
 'Website prices vary because projects vary. The main drivers are page count, features, content and how fast you need it.',
 'Use the cost estimator for a rough range, then a written quote after a brief. The blog post on website cost in India explains the factors in detail.',
 [('Pages','More pages mean more design and content.'),('Features','Forms, booking, admin and payments add work.'),('Content','Writing and images take time.'),('Speed','Rush work raises the range.'),('Support','Maintenance after launch is separate.')],
 [('Is the estimator a fixed price?','No, it is a guide.'),('Do you quote before work?','Yes, in writing.'),('Any free first step?','A free audit and a free sample site.')],
 ['small-business-website-delhi','website-redesign-delhi','free-demo-website-delhi'],'website cost India, website price Delhi')

# ---- Dec 2026: merge pages that targeted the same search intent (old URLs 301 to the survivor via _redirects) ----
MERGED = {
 'apps-script-developer-india':'google-sheets-automation-india',
 'google-sheets-apps-script-specialist':'google-sheets-automation-india',
 'order-dispatch-executive-delhi':'ecommerce-operations-executive-delhi',
 'freelance-web-developer-delhi':'website-developer-delhi',
 'meta-ads-executive-delhi':'meta-ads-management-delhi',
 'supabase-developer-delhi':'supabase-backend-development-india',
 'technical-seo-specialist-delhi':'technical-seo-audit-india',
 'warehouse-coordinator-ecommerce-delhi':'inventory-executive-delhi',
 'vendor-coordinator-delhi':'purchase-coordinator-ecommerce-delhi',
}
def _merge():
    by={p['slug']:p for p in P}
    for old,new in MERGED.items():
        o,n=by[old],by[new]
        have={b[0].lower() for b in n['bul']}
        n['bul']=list(n['bul'])+[b for b in o['bul'] if b[0].lower() not in have]
        hq={q[0].lower() for q in n['faq']}
        n['faq']=list(n['faq'])+[q for q in o['faq'] if q[0].lower() not in hq]
        ks=[k.strip() for k in n['keys'].split(',')]
        for k in o['keys'].split(','):
            if k.strip().lower() not in [x.lower() for x in ks]: ks.append(k.strip())
        n['keys']=', '.join(ks)
        n['bul']=n['bul'][:8]; n['faq']=n['faq'][:5]
    P[:]=[p for p in P if p['slug'] not in MERGED]
    for p in P:
        r=[]
        for s in p['rel']:
            s=MERGED.get(s,s)
            if s!=p['slug'] and s not in r: r.append(s)
        p['rel']=r
_merge()
