/* Nova brain: instant answers for services, pricing route, process and policy; page and site actions (open, scroll, summarise,
   theme, search); follow-up memory; fuzzy matching; lazy page-content retrieval from nova-deep.json.
   Used by nova-live.js: NovaBrain.pre(q) runs before the live AI, NovaBrain.answer(q) is the offline fallback. */
(function () {
  'use strict';
  var EMAIL = 'demonicspirit888@gmail.com';
  var STOP = ' the a an and or of to for in on is are do does you your me my i what how can with about it this that which who where when why be at as by from have has not tell show please nova hey hi hello ok okay will would could should there their any some get got want need like just also so if then than more'.split(' ');

  /* ---------- text helpers ---------- */
  function norm(s) { return String(s || '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9\u0900-\u097f ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  function toks(s) { return norm(s).split(' ').filter(function (w) { return w.length > 1 && STOP.indexOf(w) < 0; }); }
  function lev(a, b) {
    if (a === b) return 0; if (Math.abs(a.length - b.length) > 2) return 3;
    var p = [], i, j; for (j = 0; j <= b.length; j++) p[j] = j;
    for (i = 1; i <= a.length; i++) { var c = [i]; for (j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
    return p[b.length];
  }
  function tokHit(w, set) { /* exact, prefix or one-typo match */
    for (var i = 0; i < set.length; i++) { var x = set[i]; if (x === w) return 1; if (w.length > 4 && x.length > 4 && (x.indexOf(w) === 0 || w.indexOf(x) === 0)) return 0.8; if (w.length > 4 && lev(w, x) <= 1) return 0.7; }
    return 0;
  }
  var CUR = location.pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';

  /* ---------- curated knowledge (matches the live pages; no invented claims) ---------- */
  var L = {
    audit: { u: '/free-audit', t: 'Free website audit' }, est: { u: '/quote-estimator', t: 'Cost estimator' }, proj: { u: '/start-a-project', t: 'Start a project' },
    how: { u: '/studio', t: 'How I work' }, contact: { u: '/contact', t: 'Contact' }, book: { u: '/book', t: 'Book a free call' }, demo: { u: '/demo-builder', t: 'Free demo builder' },
    studio: { u: '/studio', t: 'Studio overview' }, meta: { u: '/landing-pages/meta-ads-ecommerce', t: 'Meta Ads for e-commerce' }, gads: { u: '/landing-pages/google-ads-ecommerce', t: 'Google Ads for e-commerce' },
    seo: { u: '/landing-pages/ecommerce-seo', t: 'E-commerce SEO' }, shop: { u: '/landing-pages/shopify-woocommerce-seo', t: 'Shopify and WooCommerce SEO' }, mkt: { u: '/landing-pages/marketplace-listing-optimisation', t: 'Marketplace listings' },
    speed: { u: '/hire/website-speed-optimization-india', t: 'Site speed' }, listing: { u: '/landing-pages/product-listing-optimisation', t: 'Product listing optimisation' }, metrics: { u: '/landing-pages/ecommerce-metrics-reporting', t: 'Metrics and ROAS reporting' },
    tech: { u: '/hire/seo-services-small-business-delhi', t: 'Technical SEO' }, auto: { u: '/landing-pages/automation', t: 'Automation' }, ops: { u: '/landing-pages/ecommerce-operations', t: 'E-commerce operations' },
    roas: { u: '/blog/break-even-roas-for-indian-online-stores', t: 'Break-even ROAS guide' }, vs: { u: '/blog/shopify-vs-woocommerce-seo', t: 'Shopify vs WooCommerce SEO' }, blog: { u: '/blog', t: 'Blog' },
    work: { u: '/work', t: 'Work and case studies' }, resume: { u: '/resume', t: 'Resume' }, recruiter: { u: '/resume', t: 'Recruiter profile' }, privacy: { u: '/privacy', t: 'Privacy' }
  };
  var T = [
    { id: 'services', kw: ['services', 'what do you offer', 'what services', 'what can you do for my business', 'offerings', 'kya kaam', 'kya services', 'hire you', 'work with you'],
      a: 'marketerr’s service areas: e-commerce SEO (including Shopify and WooCommerce), Meta Ads and Google Ads planning, marketplace listing optimisation, product listing and catalogue work, site speed, metrics and ROAS reporting, automation with Google Sheets and Apps Script, e-commerce operations, and website builds. Each has its own page that explains the working method.',
      more: 'A good first step is the free website audit: a short written review of what to fix first. Or send a project brief and you will get a written scope and quote.', ln: ['studio', 'audit', 'proj'], fu: ['How much does it cost?', 'What is your process?', 'Do you guarantee results?'] },
    { id: 'gads', kw: ['google ads', 'google shopping', 'merchant center', 'performance max', 'search ads', 'shopping ads', 'adwords', 'ppc'],
      a: 'Google Ads for online stores starts from the product feed and tracking, then campaign structure: Search, Shopping and retargeting kept apart so each is judged on its own numbers. Campaigns are judged against break-even ROAS from your margin. No returns are promised.',
      more: 'The usual order is a tracking check, then feed and Merchant Center fixes, then Search and Shopping structure, then landing-page match and weekly reporting.', ln: ['gads', 'roas', 'metrics'], fu: ['What is break-even ROAS?', 'What do you need from me?', 'Meta Ads or Google Ads first?'] },
    { id: 'meta', kw: ['meta ads', 'facebook ads', 'instagram ads', 'fb ads', 'insta ads', 'creative testing', 'ad creatives'],
      a: 'Meta Ads planning covers funnel structure, audiences, budgets and creative testing, with results read against your break-even numbers. It is a working method, not a promise of results.',
      more: 'The ad-run playbook on the homepage walks through structure, testing one variable at a time and reading ROAS honestly (chart numbers there are labelled as example data).', ln: ['meta', 'roas', 'metrics'], fu: ['What is break-even ROAS?', 'Google Ads for e-commerce', 'Do you guarantee results?'] },
    { id: 'shop', kw: ['shopify', 'woocommerce', 'woo commerce', 'wordpress store', 'online store seo', 'store seo', 'platform seo'],
      a: 'Shopify and WooCommerce SEO focuses on platform-level problems: duplicate product URLs and canonicals, thin collection pages, theme and app weight, product schema, and redirect maps for migrations. Template-level fixes come first because one fix can correct thousands of pages.',
      more: 'Both platforms can rank well. Shopify gives a managed base with some fixed behaviour; WooCommerce gives more control and more responsibility for speed and plugins. The blog post “Shopify vs WooCommerce SEO” compares them.', ln: ['shop', 'vs', 'speed'], fu: ['Shopify vs WooCommerce for SEO?', 'Can you speed up my store?', 'Get a free audit'] },
    { id: 'seo', kw: ['seo', 'ecommerce seo', 'e commerce seo', 'search engine', 'ranking', 'rank', 'google ranking', 'keywords', 'organic traffic', 'schema', 'sitemap', 'indexing', 'crawl'],
      a: 'E-commerce SEO covers product and category page structure, titles and descriptions, structured data, internal links, crawl and index checks, and page speed. Rankings depend on competition, content and time, so no position or traffic figure is promised.',
      more: 'Technical fixes come before content work because crawl and index problems block everything else. Technical SEO has its own page, and the audit gives a short written list of what to fix first.', ln: ['seo', 'tech', 'audit'], fu: ['Shopify and WooCommerce SEO', 'Do you guarantee rankings?', 'Get a free audit'] },
    { id: 'mkt', kw: ['marketplace', 'amazon', 'flipkart', 'meesho', 'myntra', 'amazon listing', 'flipkart listing', 'listing optimisation marketplace', 'marketplace seo'],
      a: 'Marketplace listing optimisation covers title patterns, filled attributes, image briefs, size charts, bulk upload sheets and catalogue consistency across channels, following each marketplace’s published guidelines. Rank and sales also depend on price, reviews, stock and advertising, so none are promised.',
      more: 'The method keeps one master product sheet so every channel is filled from the same verified data, which also keeps price and size information consistent.', ln: ['mkt', 'listing', 'ops'], fu: ['What is product listing optimisation?', 'How do you keep catalogues consistent?', 'Start a project'] },
    { id: 'listing', kw: ['product listing', 'catalogue', 'catalog', 'product data', 'sku', 'attributes', 'product titles', 'product descriptions', 'bulk upload'],
      a: 'Product listing and catalogue optimisation means accurate titles, attributes, images and descriptions built from one verified product sheet, instead of copied supplier text. It supports both your own store and marketplace channels.',
      more: 'The blog has a product data checklist and a post on turning product data into an e-commerce system.', ln: ['listing', 'mkt', 'ops'], fu: ['Marketplace listings', 'E-commerce operations', 'Get a free audit'] },
    { id: 'speed', kw: ['speed', 'slow', 'fast', 'page speed', 'core web vitals', 'lcp', 'cls', 'inp', 'pagespeed', 'performance', 'loading', 'site speed', 'lighthouse'],
      a: 'Site speed work measures key templates first (home, collection, product, cart), then fixes the biggest causes: image weight, third-party scripts and unused apps, CSS and font loading, and caching. A before and after report shows the change. Scores are reported as measured, not promised.',
      more: 'Most shoppers arrive on phones, so mobile is tested first. Speed helps conversion as well as search performance.', ln: ['speed', 'tech', 'audit'], fu: ['Can you speed up Shopify?', 'What are Core Web Vitals?', 'Get a free audit'] },
    { id: 'roas', kw: ['roas', 'break even', 'breakeven', 'return on ad spend', 'ad profitability', 'cod returns', 'contribution margin', 'is my ad profitable', 'profit'],
      a: 'Break-even ROAS is 1 divided by your margin. With a 40 percent margin it is 2.5 (an example, use your own). Use contribution margin after product cost, shipping, payment fees and cash-on-delivery returns, not gross margin, because that changes the target a lot.',
      more: 'If a campaign is below break-even, check the landing page and checkout first, then test one variable at a time against a control. If it still fails, the margin or price may need to change rather than the ad.', ln: ['roas', 'metrics', 'gads'], fu: ['Google Ads for e-commerce', 'Meta Ads for e-commerce', 'Metrics and reporting'] },
    { id: 'metrics', kw: ['metrics', 'reporting', 'report', 'kpi', 'dashboard', 'analytics', 'ctr', 'cpc', 'cpm', 'aov', 'conversion rate', 'cac', 'ltv'],
      a: 'Metrics and ROAS reporting turns ad and store numbers into plain weekly summaries: spend, orders, conversion rate, AOV and ROAS against break-even, plus the next test. The homepage has a glossary of the main e-commerce metrics, with example charts clearly labelled as example data.',
      more: 'The aim is one short report you can act on, not a wall of dashboards.', ln: ['metrics', 'roas'], fu: ['What is break-even ROAS?', 'Meta Ads for e-commerce', 'Get a free audit'] },
    { id: 'auto', kw: ['automation', 'automate', 'google sheets', 'apps script', 'spreadsheet', 'workflow', 'macro', 'api', 'script'],
      a: 'Automation uses Google Sheets, Apps Script, JavaScript and APIs to remove repetitive work, especially product, image, purchasing, inventory and vendor workflows. The Multybyte automation system is the main example.',
      more: 'The blog covers when Google Sheets is enough and when custom software makes sense, and how to protect data in automated workflows.', ln: ['auto', 'ops', 'work'], fu: ['Show the Multybyte automation', 'Sheets or custom software?', 'Start a project'] },
    { id: 'ops', kw: ['operations', 'inventory', 'orders', 'dispatch', 'warehouse', 'fulfilment', 'fulfillment', 'purchasing', 'vendor'],
      a: 'E-commerce operations work covers product data, inventory, orders, purchasing coordination, vendor workflows and dispatch. It is the day-to-day side of running an online business, documented from real roles.',
      more: 'This is where the automation and data work come from: making repeated operations structured and repeatable.', ln: ['ops', 'auto', 'work'], fu: ['Show the case studies', 'What is automation?', 'Start a project'] },
    { id: 'web', kw: ['website', 'websites', 'build websites', 'web design', 'web development', 'build a site', 'landing page', 'react', 'next js', 'nextjs', 'web app', 'redesign', 'site banwana', 'website banwani'],
      a: 'Website builds are fast, search-ready sites for small businesses and stores: clean structure, mobile-first layouts, proper metadata and schema, and forms that reach you. You can see a concept of your brand first with the free demo builder before committing.',
      more: 'Scope and price come from a written quote after a short brief. The cost estimator gives an indicative range in a minute.', ln: ['studio', 'demo', 'est'], fu: ['How much does a website cost?', 'What is your process?', 'Try the free demo'] },
    { id: 'price', kw: ['price', 'pricing', 'cost', 'quote', 'budget', 'how much', 'charges', 'rates', 'fees', 'kitna', 'kharcha', 'kitne', 'paisa', 'rate card', 'estimate'],
      a: 'Price depends on scope, so there is no fixed rate card here. The cost estimator gives an indicative range and timing from your choices, and a written quote follows after a short brief. There is no obligation, and the free audit costs nothing.',
      more: 'The estimator can also produce a PDF or share card of the estimate, built in your browser.', ln: ['est', 'proj', 'audit'], fu: ['What is your process?', 'Get a free audit', 'Book a free call'] },
    { id: 'process', kw: ['process', 'how do you work', 'how does it work', 'steps', 'workflow with clients', 'timeline', 'turnaround', 'how long', 'delivery time', 'kab tak', 'kitna time'],
      a: 'The work runs in six steps: say hello, understand your goals, scope and written quote, build in stages, verify and hand over, then support after launch. Timing depends on scope and is stated in the written quote.',
      more: 'The full process is on the How I work page, and the project brief form starts it.', ln: ['how', 'proj', 'book'], fu: ['How much does it cost?', 'Book a free call', 'Do you guarantee results?'] },
    { id: 'audit', kw: ['audit', 'free audit', 'review my site', 'check my website', 'website review', 'seo audit', 'what is wrong with my site'],
      a: 'The free website and SEO audit is a short written review of what is holding your site back and what to fix first. Send your site address through the audit form.',
      more: 'It covers structure, speed, metadata and search basics. It is a review, not a pitch, and carries no obligation.', ln: ['audit', 'est', 'book'], fu: ['What does the audit cover?', 'How much does a project cost?', 'Book a free call'] },
    { id: 'demo', kw: ['demo', 'free demo', 'sample website', 'concept website', 'free sample', 'preview'],
      a: 'The free demo builder lets you see a concept of your brand online before committing, so you can judge the direction first.',
      more: 'If you like the direction, the next step is a brief and a written quote.', ln: ['demo', 'proj'], fu: ['How much does it cost?', 'What is your process?'] },
    { id: 'guarantee', kw: ['guarantee', 'guaranteed', 'promise', 'assure', 'first page', 'number 1', 'top rank', 'results guaranteed', 'sure shot'],
      a: 'No. Nobody can honestly guarantee rankings, traffic or sales, and this site does not. The work targets clear, measurable improvements and reports them as measured. Service pages describe a working method and documented experience, not guaranteed results.',
      more: 'That is also why chart numbers on the site are labelled as example data.', ln: ['audit', 'how'], fu: ['What is your process?', 'Get a free audit'] },
    { id: 'contact', kw: ['contact', 'email', 'phone', 'call', 'whatsapp', 'reach', 'talk to', 'speak to', 'number', 'address', 'location', 'delhi', 'where are you based', 'kahan', 'baat'],
      a: 'marketerr is based in Delhi, India. You can email ' + EMAIL + ', use the contact page, or book a free call. The project brief form is the fastest way to start.',
      more: 'Replies come from the owner, not a bot. Nova can’t send messages for you, so use the forms or email.', ln: ['contact', 'book', 'proj'], fu: ['Book a free call', 'Start a project'] },
    { id: 'portfolio', kw: ['portfolio', 'case study', 'case studies', 'projects', 'past work', 'examples', 'multybyte', 'work samples'],
      a: 'The Work page has the documented projects and case studies, including Multybyte purchase automation, a storefront build, Nova itself and product data workflows, each with the decisions behind it.',
      more: 'The Experience page lists the roles the work comes from.', ln: ['work', 'resume'], fu: ['Show the experience', 'What skills do you have?'] },
    { id: 'skills', kw: ['skills', 'skill set', 'skillset', 'what skills', 'expertise', 'capabilities', 'tech stack', 'strengths', 'what do you know', 'what can marketerr do', 'good at', 'specialise', 'specialize'],
      a: 'The skills on this site are e-commerce operations (orders, inventory, purchasing, dispatch), Google Sheets and Apps Script automation, JavaScript, SEO and on-page work, Meta Ads and Google Ads for online stores, website building and bug fixing, Supabase backends, and AI and voice experiments.',
      more: 'Each skill links to real work: the Skills page maps every capability to the project that proves it, and the case studies show the decisions behind them. No percentage ratings are shown, because evidence says more than a bar.', ln: ['work', 'resume', 'recruiter'], fu: ['Tell me about Meta Ads', 'Tell me about SEO', 'Tell me about Supabase', 'Show the case studies'] },
    { id: 'sheets', kw: ['google sheets skill', 'sheets skill', 'spreadsheet skill', 'sheets formulas', 'sku data', 'structured data sheet', 'apps script skill', 'appsscript', 'apps script retries', 'script backup'],
      a: 'Google Sheets work here means structured product, SKU, inventory and vendor data with formulas and controlled workflows. Apps Script sits on top as the automation layer: spreadsheet workflows, URL and image handling, retries, caching, locks and backup logic.',
      more: 'This is the bridge between day-to-day e-commerce operations and automation: operations show the repetitive work, the sheet gives it a reliable data layer, and the script handles the repeatable steps.', ln: ['auto', 'ops', 'work'], fu: ['What is automation?', 'Show the case studies', 'Start a project'] },
    { id: 'js', kw: ['javascript', 'java script', 'js skill', 'coding skill', 'programming', 'software experiments', 'can you code', 'developer'],
      a: 'JavaScript is used for the portfolio interface itself, automation logic, API work and small software experiments, including Nova on this site.',
      more: 'The website stack also includes React and Next.js for larger builds, with Supabase behind them where a backend is needed.', ln: ['work', 'web'], fu: ['Tell me about Supabase', 'Show the case studies', 'Start a project'] },
    { id: 'supabase', kw: ['supabase', 'backend', 'postgres', 'postgresql', 'row level security', 'rls', 'authentication', 'admin panel', 'admin workflow'],
      a: 'Supabase is the backend skill: authentication, PostgreSQL data, Storage and Row Level Security, built and integrated for a private media-driven website and its admin workflow. This site\'s own admin panel and forms run on the same approach.',
      more: 'Row Level Security matters because it lets public pages read or insert only what they should, while the admin side stays locked to signed-in admins.', ln: ['web', 'work'], fu: ['Do you build websites?', 'Show the case studies', 'Start a project'] },
    { id: 'aivoice', kw: ['ai skills', 'ai voice', 'voice command', 'voice commands', 'ai assistant', 'ai memory', 'android voice', 'artificial intelligence', 'chatbot'],
      a: 'The AI and voice work covers AI assistants, AI-assisted memory and Android voice-command experiments. Nova, the assistant on this site, is one of the live examples.',
      more: 'The accessibility experiments such as EyeNav and Doc explore hands-free Android interaction.', ln: ['work', 'nova'], fu: ['What skills do you have?', 'Show the case studies'] },
    { id: 'hire', kw: ['job', 'hiring', 'recruiter', 'resume', 'cv', 'candidate', 'full time', 'employment', 'interview', 'vacancy'],
      a: 'For hiring, the Recruiter profile summarises role fit, skills, education and experience for e-commerce operations, automation and SEO roles in Delhi NCR, and the resume page has the full CV.',
      more: 'For work enquiries from businesses, the project brief form is better.', ln: ['recruiter', 'resume', 'contact'], fu: ['What skills do you have?', 'Show the experience'] },
    { id: 'privacy', kw: ['privacy', 'cookies', 'my data', 'data safe', 'gdpr', 'tracking'],
      a: 'Enquiry details are stored only to reply to you. Analytics runs only after you accept, and the privacy page explains what is collected.',
      more: 'You can change your analytics choice from the footer link on any page.', ln: ['privacy'], fu: [] },
    { id: 'nova', kw: ['nova', 'who are you', 'what are you', 'are you ai', 'your name', 'how do you work nova', 'chatgpt', 'language', 'languages', 'capabilities', 'what can you do', 'help', 'features'],
      a: '', cap: true }
  ];
  var CAP = 'I’m Nova, the AI assistant built into this site. I can:\n• Answer questions about services, process, pricing route and policies\n• Open any page (“open the blog”, “take me to Google Ads”)\n• Summarise the page you are on and list its sections, or scroll to one (“scroll to FAQ”)\n• Change the theme (“dark mode”, “cream theme”), open site search, stop animations, copy the email\n• Answer in the language you write in, including Hinglish\nTry /help, /services, /page or just ask.';

  /* ---------- state ---------- */
  var S = { last: null, deep: null, deepLoading: null };
  try { var st = JSON.parse(sessionStorage.getItem('nova:brain') || '{}'); S.last = st.last || null; } catch (_) {}
  function remember(id) { S.last = id; try { sessionStorage.setItem('nova:brain', JSON.stringify({ last: id })); } catch (_) {} }
  function link(k) { return L[k] ? { u: L[k].u, t: L[k].t } : null; }
  function out(text, o) { o = o || {}; return { text: text, links: (o.ln || []).map(link).filter(Boolean), chips: o.fu || [], run: o.run || null }; }

  /* ---------- topic scoring ---------- */
  function scoreTopic(t, qn, qt) {
    var sc = 0, i;
    for (i = 0; i < t.kw.length; i++) {
      var k = norm(t.kw[i]);
      if (k.indexOf(' ') > 0) { if (qn.indexOf(k) >= 0) sc += 4 + k.split(' ').length; }
      else { var re = new RegExp('(^| )' + k + '( |$)'); if (re.test(qn)) sc += 3; else if (k.length > 4 && tokHit(k, qt)) sc += 1.5; }
    }
    return sc;
  }
  function topic(q) {
    var qn = norm(q), qt = toks(q), best = null, top = 0, i;
    for (i = 0; i < T.length; i++) { var s = scoreTopic(T[i], qn, qt); if (s > top) { top = s; best = T[i]; } }
    return top >= 3 ? best : null;
  }
  function byId(id) { for (var i = 0; i < T.length; i++) if (T[i].id === id) return T[i]; return null; }

  /* ---------- page helpers ---------- */
  function pageInfo() {
    var h1 = document.querySelector('main h1, h1'), md = document.querySelector('meta[name="description"]');
    var hs = [].slice.call(document.querySelectorAll('main h2')).filter(function (h) { return h.offsetParent !== null || true; }).map(function (h) { return h; });
    return { title: h1 ? h1.textContent.replace(/\s+/g, ' ').trim() : document.title, desc: md ? md.content : '', heads: hs };
  }
  function summarise() {
    var p = pageInfo(), hs = p.heads.map(function (h) { return h.textContent.replace(/\s+/g, ' ').trim(); }).filter(function (x) { return x.length < 90; }).slice(0, 8);
    var t = 'You are on “' + p.title.replace(/[.!?]+$/, '') + '”.' + (p.desc ? ' ' + p.desc : '');
    if (hs.length) t += '\nSections: ' + hs.join(' · ') + '.';
    return t;
  }
  function scrollTo(qn) {
    var words = toks(qn), best = null, top = 0;
    [].slice.call(document.querySelectorAll('main h2, main h3, section[id] h2, summary')).forEach(function (h) {
      var ht = toks(h.textContent), sc = 0; words.forEach(function (w) { sc += tokHit(w, ht); });
      if (/faq|question/.test(qn) && /question|faq/i.test(h.textContent)) sc += 3;
      if (sc > top) { top = sc; best = h; }
    });
    if (best && top >= 1) { return { el: best, name: best.textContent.replace(/\s+/g, ' ').trim() }; }
    return null;
  }

  /* ---------- site actions ---------- */
  function clickTheme(id) { var b = document.querySelector('.theme-option[data-theme="' + id + '"]'); if (b) { b.click(); return true; } return false; }
  var THEMES = { violet: ['violet', 'purple'], midnight: ['midnight', 'dark blue', 'night'], aurora: ['aurora', 'teal', 'green'], cyber: ['cyber', 'neon'], gold: ['gold', 'obsidian', 'black gold'], rose: ['rose', 'pink'], graphite: ['graphite', 'grey', 'gray'], pearl: ['pearl', 'white', 'light mode', 'light theme', 'light'], cream: ['cream', 'default', 'beige', 'original'] };
  function themeIntent(qn) {
    if (!/\b(theme|mode|colou?r|dark|light|night|midnight|cream|pearl|aurora|violet|cyber|rose|graphite|gold|obsidian)\b/.test(qn)) return null;
    if (/\b(dark mode|dark theme|go dark|make it dark|night mode|dark)\b/.test(qn)) return 'midnight';
    var id, i; for (id in THEMES) for (i = 0; i < THEMES[id].length; i++) if (qn.indexOf(THEMES[id][i]) >= 0 && /theme|mode|colou?r|switch|change|use|set|make|go/.test(qn)) return id;
    return null;
  }
  var NAVV = /^(?:please |nova )?(?:open|go to|goto|take me to|navigate to|visit|show me the|show me|bring up|jao|kholo|khol do|le chalo)\s+(?:the |my |your )?(.+?)(?: page| section)?[.!? ]*$/;
  var ALIAS = [
    [/helix|dna|double helix|3d dna/, '/helix'], [/home|homepage|main page|start/, '/'], [/blog|articles|posts/, '/blog'], [/contact/, '/contact'], [/resume|cv/, '/resume'], [/resume/, '/resume'], [/studio/, '/studio'], [/work|case stud/, '/work'], [/about/, '/about'],
    [/audit/, '/free-audit'], [/estimat|quote|cost calc|pricing/, '/quote-estimator'], [/start a project|project brief|brief/, '/start-a-project'], [/book|call/, '/book'], [/demo/, '/demo-builder'], [/how i work|process/, '/studio'],
    [/google ads|shopping ads/, '/landing-pages/google-ads-ecommerce'], [/meta ads|facebook ads/, '/landing-pages/meta-ads-ecommerce'], [/shopify|woocommerce/, '/landing-pages/shopify-woocommerce-seo'], [/marketplace|amazon|flipkart|meesho/, '/landing-pages/marketplace-listing-optimisation'],
    [/speed|core web/, '/hire/website-speed-optimization-india'], [/ecommerce seo|e commerce seo/, '/landing-pages/ecommerce-seo'], [/technical seo|seo/, '/hire/seo-services-small-business-delhi'], [/automation/, '/landing-pages/automation'], [/privacy/, '/privacy'], [/resume/, '/resume'], [/experience/, '/experience'], [/3d/, '/3d-elements']
  ];
  function resolvePage(name) {
    var qn = norm(name), i; for (i = 0; i < ALIAS.length; i++) if (ALIAS[i][0].test(qn)) return { u: ALIAS[i][1], t: name };
    return null;
  }
  function go(u) { setTimeout(function () { location.href = u; }, 650); }

  /* ---------- deep retrieval (lazy) ---------- */
  function loadDeep() {
    if (S.deep) return Promise.resolve(S.deep);
    if (S.deepLoading) return S.deepLoading;
    S.deepLoading = fetch('/nova-deep.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : []; }).then(function (j) { S.deep = Array.isArray(j) ? j : []; return S.deep; }).catch(function () { S.deep = []; return S.deep; });
    return S.deepLoading;
  }
  function deepFind(q, D) {
    var qt = toks(q); if (!qt.length || !D) return null;
    var best = null, top = 0, faqBest = null, faqTop = 0;
    D.forEach(function (p) {
      if (p.u === '/' || p.u === CUR) return;
      var tt = toks(p.t), ht = toks(p.h.join(' ')), sc = 0, hits = 0;
      qt.forEach(function (w) { var a = tokHit(w, tt), b = tokHit(w, ht); if (a || b) hits++; sc += 3 * a + 1.2 * b; });
      if (sc > top && (hits >= 2 || qt.length === 1)) { top = sc; best = p; }
      (p.f || []).forEach(function (f) {
        if (/\bthis page\b/i.test(f[1])) return;
        var ft = toks(f[0]), m = 0; qt.forEach(function (w) { m += tokHit(w, ft); });
        var cov = m / Math.max(qt.length, 1), prec = m / Math.max(ft.length, 1), s = cov * 0.7 + prec * 0.3;
        if (s > faqTop) { faqTop = s; faqBest = { p: p, f: f }; }
      });
    });
    return { page: top >= 4.5 ? best : null, faq: faqTop >= 0.62 ? faqBest : null };
  }
  function deepAnswer(q, D) {
    var r = deepFind(q, D); if (!r) return null;
    if (r.faq) return { text: r.faq.f[1], links: [{ u: r.faq.p.u, t: r.faq.p.t }], chips: [] };
    if (r.page) {
      var t = '“' + r.page.t + '” looks like the best match.' + (r.page.p && r.page.p[0] ? ' ' + r.page.p[0] : '');
      return { text: t, links: [{ u: r.page.u, t: r.page.t }], chips: [] };
    }
    return null;
  }

  /* ---------- main entry: instant intents ---------- */
  function pre(q) {
    var raw = String(q || '').trim(), qn = norm(raw), m;
    if (!qn) return null;
    // commands
    if (/^\/(help|\?)$|^(help|what can you do|capabilities|features|nova help)$/.test(raw.toLowerCase()) || /^what can you (do|help)/.test(qn) || /^(show )?(your )?(capabilities|commands)$/.test(qn)) return out(CAP, { fu: ['Summarise this page', 'What services do you offer?', 'Open the blog', 'Dark mode'] });
    if (/^\/services?$/.test(raw)) return out(byId('services').a, { ln: byId('services').ln, fu: byId('services').fu });
    if (/^\/page$|^(summari[sz]e|sum up|tldr|explain) (this|the) (page|site)|^what('?s| is) (this|on this) page|^is page (ka|me kya)/.test(raw.toLowerCase().replace('’', "'")) || /^(summari[sz]e|sum up) (this|it)$/.test(qn)) return out(summarise(), { fu: ['List sections', 'Related services', 'How do I start?'] });
    if (/^\/(contact|email)$/.test(raw)) return out(byId('contact').a, { ln: byId('contact').ln });
    if (/^\/blog$/.test(raw)) return out('The blog has practical articles on SEO, e-commerce data, automation, performance and break-even ROAS.', { ln: ['blog', 'roas', 'vs'] });
    // page structure
    if (/\b(sections?|table of contents|toc|outline|what is on this page|whats on this page)\b/.test(qn) && /\b(list|show|this page|page|what)\b/.test(qn)) {
      var p = pageInfo(), hs = p.heads.map(function (h) { return h.textContent.replace(/\s+/g, ' ').trim(); }).filter(function (x) { return x.length < 90; });
      return out(hs.length ? 'Sections on this page: ' + hs.join(' · ') + '. Say “scroll to …” and I will jump there.' : 'This page has no separate sections to list.', { fu: ['Summarise this page'] });
    }
    if (/^(scroll )?(to )?(the )?(top|back to top)$|^go to top$/.test(qn)) return { text: 'Back to the top.', links: [], chips: [], run: function () { window.scrollTo({ top: 0, behavior: 'smooth' }); } };
    if (/^(scroll )?(to )?(the )?(bottom|footer|end)$/.test(qn)) return { text: 'Down to the footer.', links: [], chips: [], run: function () { window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }); } };
    if ((m = qn.match(/^(?:scroll|jump) (?:down )?(?:to )?(?:the )?(.+?)(?: section| part)?$/)) && !/^(top|bottom|end|footer)$/.test(m[1])) {
      var hit = scrollTo(m[1]);
      if (hit) return { text: 'Jumping to “' + hit.name + '”.', links: [], chips: [], run: function () { hit.el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start' }); } };
      return out('I could not find that section on this page. Say “list sections” to see what is here.', {});
    }
    // site controls
    var th = themeIntent(qn);
    if (th && /theme|mode|colou?r|dark|light|switch|change/.test(qn)) { if (document.querySelector('.theme-option[data-theme="' + th + '"]')) return { text: 'Switched to the ' + th + ' theme. You can pick any theme from the Theme button.', links: [], chips: ['Cream theme', 'Dark mode'], run: function () { clickTheme(th); } }; }
    if (/^(open |start |use )?(the )?(site )?search$|^search (the )?(site|website|pages)$|^find a page$/.test(qn)) return { text: 'Opening site search. You can also press / on any page.', links: [], chips: [], run: function () { var b = document.querySelector('[data-find]'); if (b) b.click(); } };
    if (/\b(stop|turn off|disable|reduce) (the )?(animations?|motion)\b/.test(qn)) return { text: 'Animations are now off.', links: [], chips: [], run: function () { var b = [].slice.call(document.querySelectorAll('button')).filter(function (x) { return /animations off/i.test(x.getAttribute('aria-label') || x.textContent); })[0]; if (b) b.click(); } };
    if (/\bcopy (the |your |his |her )?(email|mail)\b/.test(qn)) return { text: 'Copied ' + EMAIL + ' to your clipboard (if your browser allowed it).', links: [], chips: [], run: function () { try { navigator.clipboard.writeText(EMAIL); } catch (_) {} } };
    // navigation
    if ((m = raw.toLowerCase().replace(/[’']/g, '').match(NAVV))) {
      var pg = resolvePage(m[1]);
      if (pg && pg.u !== CUR) return { text: 'Opening ' + pg.t + '…', links: [{ u: pg.u, t: 'Open ' + pg.t }], chips: [], run: function () { go(pg.u); } };
      if (pg && pg.u === CUR) return out('You are already on that page.', {});
    }
    // follow-ups on the last topic
    if (S.last && /^(tell me more|more|more details|go on|continue|elaborate|and|what else|explain more|aur batao|aur|details|thoda aur)\b/.test(qn) && qn.split(' ').length <= 4) {
      var lt = byId(S.last); if (lt && lt.more) return out(lt.more, { ln: lt.ln, fu: lt.fu });
    }
    if (/\b(kitna|kitne)\b.*\b(lagega|lagta|lagenge|lagegi|paisa|paise|charge|hoga)\b|\bkitne (ka|mein|me)\b|\bkharcha\b/.test(qn)) return out('Price scope par depend karta hai, isliye koi fixed rate card nahi hai. Cost estimator aapki choices se approx range aur timing batata hai, aur ek short brief ke baad written quote milta hai. Koi obligation nahi, aur free audit ka koi charge nahi hai.', { ln: byId('price').ln, fu: byId('price').fu });
    if (S.last && /^(and )?(how much|what about (the )?(price|cost)|pricing|cost|kitna|price)( for (that|it|this))?$/.test(qn)) return out(byId('price').a, { ln: byId('price').ln, fu: byId('price').fu });
    if (S.last && /^(how do i start|how to start|get started|start|kaise shuru)(\b.*)?$/.test(qn)) return out('Send a short project brief through the Start a project form, or request the free audit first. You will get a written scope and quote, with no obligation.', { ln: ['proj', 'audit', 'book'], fu: ['How much does it cost?', 'What is your process?'] });
    // topic match
    var tp = topic(raw);
    if (tp) {
      if (tp.cap) return out(CAP, { fu: ['Summarise this page', 'What services do you offer?', 'Open the blog'] });
      remember(tp.id);
      return out(tp.a, { ln: tp.ln, fu: tp.fu });
    }
    return null;
  }

  /* ---------- offline fallback (after live AI fails) ---------- */
  function answer(q) { var r = pre(q); return r ? r.text : null; }
  function fallback(q) {
    return loadDeep().then(function (D) { return deepAnswer(q, D); });
  }

  /* ---------- UI helpers: starter chips per page ---------- */
  function starters() {
    var u = CUR;
    if (/^\/landing-pages\//.test(u)) return ['What does this include?', 'Do you guarantee results?', 'How much does it cost?', 'Summarise this page'];
    if (/^\/blog\//.test(u)) return ['Summarise this page', 'Related services', 'Open the blog', 'How do I start?'];
    if (u === '/' || u === '/index') return ['What services do you offer?', 'How much does it cost?', 'Open the blog', 'What can you do?'];
    if (/quote|audit|start-a-project|book|contact/.test(u)) return ['What happens after I send this?', 'Do you guarantee results?', 'How long does it take?', 'What can you do?'];
    return ['Summarise this page', 'What services do you offer?', 'How do I start?', 'What can you do?'];
  }
  var PERSONAL = /\b(prince|marketerr|owner|age|old|education|bhu|study|college|skills?|stack|tech|experience|career|jobs?|work|multybyte|crafts|paraxion|resume|cv|recruiter|projects?|systems?|build|doc|eyenav|menu|bike|games?|gaming|hobby|likes?|love|personality|live|delhi|contact|email|phone|yourself|portfolio)\b/i;
  function unknown(q) {
    return out('I don’t have a specific answer to that on this site yet. I can explain the services, pricing route, process and policies, summarise or navigate pages, or you can ask the owner directly at ' + EMAIL + '.', { ln: ['audit', 'proj', 'contact'], fu: ['What services do you offer?', 'How much does it cost?', 'What can you do?'] });
  }
  window.NovaBrain = { personal: function (q) { return PERSONAL.test(q); }, unknown: unknown, pre: pre, answer: answer, fallback: fallback, loadDeep: loadDeep, deepSync: function (q) { return S.deep ? deepFind(q, S.deep) : null; }, starters: starters, version: '2.0' };
})();
