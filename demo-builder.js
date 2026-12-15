/* marketerr: free demo website builder (template-based, runs entirely in the browser).
   The visitor enters a brand and industry; a small multi-page sample site with a monogram logo is built in a
   sandboxed preview. Nothing is downloadable and every page carries a "demo preview" ribbon.
   The brief is saved as a lead (through lead-forms.js) so it appears in /admin > Leads. */
(function () {
  'use strict';

  /* ---------- industries: copy is deliberately generic and makes no claims about results ---------- */
  var P = ['Clear, friendly communication', 'Quality you can see', 'Easy to reach and quick to respond'];
  var IND = {
    restaurant: { label: 'Restaurant / Cafe', icon: '🍽️', hue: 14, what: 'fresh food and a warm place to enjoy it', tag: 'Good food, made with care', cta: 'Reserve a table', services: [['🥘', 'Dine-in', 'A welcoming space for family meals, friends and celebrations.'], ['🛵', 'Takeaway and delivery', 'Your favourites, packed well and brought to your door.'], ['🎉', 'Events and parties', 'Private bookings and set menus for groups of any size.'], ['📖', 'Our menu', 'Seasonal dishes, house specials and something for every taste.']] },
    bakery: { label: 'Bakery / Sweets', icon: '🧁', hue: 28, what: 'baked goods and sweets made fresh', tag: 'Baked fresh, every day', cta: 'Order now', services: [['🎂', 'Custom cakes', 'Designed for birthdays, weddings and every special day.'], ['🥐', 'Fresh bakes', 'Breads, pastries and snacks baked through the day.'], ['🍬', 'Sweets and gifting', 'Boxes and hampers ready for festivals and celebrations.'], ['📦', 'Bulk orders', 'Reliable supply for offices, events and retailers.']] },
    salon: { label: 'Salon / Spa / Beauty', icon: '💇', hue: 330, what: 'beauty and wellness care', tag: 'Look good. Feel better.', cta: 'Book an appointment', services: [['💇', 'Hair care', 'Cuts, colour and treatments by trained stylists.'], ['💆', 'Spa and massage', 'Relaxing treatments to unwind and recharge.'], ['💅', 'Skin and nails', 'Facials, manicures and pedicures with quality products.'], ['👰', 'Bridal and occasion', 'Complete looks for weddings and special events.']] },
    fitness: { label: 'Gym / Fitness / Yoga', icon: '🏋️', hue: 8, what: 'training that fits your goals', tag: 'Stronger every day', cta: 'Join today', services: [['🏋️', 'Strength and cardio', 'Well-kept equipment and space to train comfortably.'], ['🧘', 'Yoga and mobility', 'Guided classes for balance, flexibility and calm.'], ['🎯', 'Personal training', 'One-to-one plans built around your goals.'], ['👥', 'Group classes', 'Energetic sessions that keep you motivated.']] },
    clinic: { label: 'Clinic / Healthcare', icon: '🩺', hue: 190, what: 'caring, professional healthcare', tag: 'Care you can trust', cta: 'Book a visit', services: [['🩺', 'Consultations', 'Unhurried appointments with a doctor who listens.'], ['🧪', 'Tests and diagnostics', 'Clear guidance on the tests you need and why.'], ['💊', 'Follow-up care', 'Support and check-ins as you recover.'], ['📅', 'Easy appointments', 'Simple booking and reminders for every visit.']] },
    dental: { label: 'Dental Clinic', icon: '🦷', hue: 200, what: 'gentle, modern dental care', tag: 'Healthy smiles, gentle care', cta: 'Book a check-up', services: [['🦷', 'Check-ups and cleaning', 'Regular care to keep your smile healthy.'], ['✨', 'Cosmetic dentistry', 'Whitening and smile improvements, planned with you.'], ['🛠️', 'Treatments', 'Fillings, root canals and restorations explained clearly.'], ['👶', 'Family and kids', 'A comfortable environment for every age.']] },
    education: { label: 'Coaching / Education', icon: '🎓', hue: 245, what: 'learning that builds confidence', tag: 'Learn with clarity', cta: 'Enquire about a batch', services: [['📚', 'Classroom batches', 'Structured courses with regular practice and feedback.'], ['👩‍🏫', 'Small-group mentoring', 'Personal attention to help every student progress.'], ['📝', 'Tests and revision', 'Practice papers and review to build exam confidence.'], ['💻', 'Online learning', 'Flexible sessions you can join from anywhere.']] },
    school: { label: 'School / Preschool', icon: '🏫', hue: 215, what: 'a safe, encouraging place to grow', tag: 'Where curiosity grows', cta: 'Request admission info', services: [['🧸', 'Early learning', 'Play-based activities that build curiosity.'], ['📖', 'Academics', 'Clear curriculum with attention to each child.'], ['🎨', 'Activities and arts', 'Music, sport and creativity beyond the classroom.'], ['🚌', 'Safety and care', 'A secure campus and caring staff.']] },
    realestate: { label: 'Real Estate / Property', icon: '🏠', hue: 222, what: 'property guidance you can rely on', tag: 'Find the right property', cta: 'Enquire about a property', services: [['🏠', 'Buy and sell', 'Honest guidance through every step of a purchase or sale.'], ['🔑', 'Rentals', 'Verified listings for tenants and owners.'], ['🏢', 'Commercial space', 'Offices, shops and warehouses that suit your business.'], ['📄', 'Paperwork support', 'Help with documents so nothing is missed.']] },
    legal: { label: 'Law / Consulting', icon: '⚖️', hue: 226, what: 'clear, professional advice', tag: 'Advice you can act on', cta: 'Book a consultation', services: [['⚖️', 'Consultation', 'A focused first conversation to understand your situation.'], ['📄', 'Documentation', 'Careful drafting and review of important documents.'], ['🧭', 'Strategy and guidance', 'Practical next steps explained in plain language.'], ['🤝', 'Ongoing support', 'Reliable help as your needs change.']] },
    finance: { label: 'Accounting / Finance', icon: '📊', hue: 160, what: 'organised, dependable financial support', tag: 'Numbers made clear', cta: 'Talk to us', services: [['📊', 'Bookkeeping', 'Accurate, up-to-date records you can rely on.'], ['🧾', 'Tax and filings', 'On-time compliance with clear reminders.'], ['📈', 'Reports and planning', 'Simple reports that help you decide.'], ['🏦', 'Business set-up', 'Guidance when starting or restructuring.']] },
    it: { label: 'IT / Software Company', icon: '💻', hue: 255, what: 'technology that works for your business', tag: 'Technology, simplified', cta: 'Discuss your project', services: [['💻', 'Custom software', 'Applications built around the way you work.'], ['🌐', 'Websites and apps', 'Fast, reliable products your customers enjoy using.'], ['☁️', 'Cloud and support', 'Set-up, monitoring and help when you need it.'], ['🔒', 'Security basics', 'Sensible protection for your data and systems.']] },
    agency: { label: 'Marketing / Design Agency', icon: '📣', hue: 280, what: 'creative work that gets noticed', tag: 'Ideas that get noticed', cta: 'Start a project', services: [['📣', 'Digital marketing', 'Campaigns planned around your customers and goals.'], ['🎨', 'Branding and design', 'Logos, visuals and a look that feels like you.'], ['🔍', 'SEO and content', 'Content and structure that help people find you.'], ['📱', 'Social media', 'Consistent posting and community care.']] },
    retail: { label: 'Retail Shop / Online Store', icon: '🛍️', hue: 20, what: 'quality products at fair prices', tag: 'Shop with confidence', cta: 'Shop now', services: [['🛍️', 'Wide selection', 'Carefully chosen products for every need.'], ['🏷️', 'Fair pricing', 'Clear prices and offers with no surprises.'], ['🚚', 'Delivery', 'Careful packing and dependable shipping.'], ['↩️', 'Easy support', 'Friendly help with orders, exchanges and questions.']] },
    fashion: { label: 'Fashion / Boutique', icon: '👗', hue: 340, what: 'style that suits you', tag: 'Dress your story', cta: 'View the collection', services: [['👗', 'New collections', 'Fresh designs for every season and occasion.'], ['🧵', 'Custom tailoring', 'Fitted to you, with attention to detail.'], ['🎁', 'Gifting', 'Thoughtful pieces ready to present.'], ['💬', 'Personal styling', 'Help choosing looks that work for you.']] },
    jewellery: { label: 'Jewellery', icon: '💍', hue: 42, what: 'jewellery made to be treasured', tag: 'Made to be treasured', cta: 'Visit the showroom', services: [['💍', 'Collections', 'Classic and contemporary designs for every occasion.'], ['🛠️', 'Custom designs', 'Pieces made to your idea and budget.'], ['🎁', 'Gifts and occasions', 'Meaningful choices for weddings and celebrations.'], ['🔧', 'Care and repair', 'Cleaning, resizing and repair by experienced hands.']] },
    repair: { label: 'Electronics / Repair Services', icon: '🔧', hue: 210, what: 'dependable repairs and honest advice', tag: 'Fixed right, first time', cta: 'Request a repair', services: [['📱', 'Phones and tablets', 'Screens, batteries and common faults, handled carefully.'], ['💻', 'Computers', 'Diagnosis, repair and upgrades.'], ['🔌', 'Appliances', 'Home and office equipment, serviced properly.'], ['🧾', 'Clear quotes', 'You know the cost before any work begins.']] },
    travel: { label: 'Travel / Tours', icon: '✈️', hue: 188, what: 'trips planned with care', tag: 'Travel made simple', cta: 'Plan my trip', services: [['🗺️', 'Holiday packages', 'Well-planned trips for families, couples and groups.'], ['✈️', 'Tickets and visas', 'Help with bookings and paperwork.'], ['🏨', 'Stays and transport', 'Comfortable hotels and reliable local travel.'], ['🎒', 'Custom itineraries', 'Plans shaped around your time and budget.']] },
    hotel: { label: 'Hotel / Homestay', icon: '🏨', hue: 34, what: 'a comfortable stay and warm hospitality', tag: 'Stay comfortably', cta: 'Check availability', services: [['🛏️', 'Rooms', 'Clean, comfortable rooms for every kind of trip.'], ['🍳', 'Dining', 'Meals prepared fresh for guests.'], ['🚗', 'Local help', 'Directions, transport and tips for your stay.'], ['🎊', 'Events and groups', 'Space and service for gatherings and celebrations.']] },
    events: { label: 'Wedding / Event Planning', icon: '🎊', hue: 318, what: 'events planned and delivered smoothly', tag: 'Celebrate without stress', cta: 'Plan your event', services: [['💒', 'Weddings', 'Full planning and coordination from start to finish.'], ['🎉', 'Parties and celebrations', 'Themes, decor and entertainment arranged for you.'], ['🏢', 'Corporate events', 'Professional events that run on time.'], ['🍽️', 'Catering and decor', 'Trusted partners for food, flowers and setup.']] },
    photo: { label: 'Photography / Video', icon: '📷', hue: 268, what: 'photos and films that tell your story', tag: 'Moments, beautifully kept', cta: 'Check availability', services: [['📷', 'Portraits and family', 'Natural, relaxed sessions you will enjoy.'], ['💍', 'Weddings and events', 'Coverage that captures the day as it felt.'], ['🛍️', 'Product and brand', 'Clean visuals that present your work well.'], ['🎬', 'Video and reels', 'Short films and edits ready for sharing.']] },
    construction: { label: 'Construction / Interior Design', icon: '🏗️', hue: 24, what: 'spaces built and designed with care', tag: 'Spaces that work for you', cta: 'Request a quote', services: [['🏗️', 'Construction', 'Reliable building and renovation with clear timelines.'], ['🛋️', 'Interior design', 'Layouts and finishes planned around how you live.'], ['📐', 'Planning and drawings', 'Clear plans before work begins.'], ['🧰', 'Maintenance', 'Repairs and upkeep when you need them.']] },
    auto: { label: 'Garage / Car Services', icon: '🚗', hue: 354, what: 'honest, skilled vehicle care', tag: 'Keep moving with confidence', cta: 'Book a service', services: [['🛠️', 'Servicing', 'Regular maintenance to keep your vehicle reliable.'], ['🔍', 'Diagnosis and repair', 'Faults found and fixed, with clear explanations.'], ['🧼', 'Cleaning and detailing', 'Interiors and exteriors restored to a fresh finish.'], ['🛞', 'Tyres and parts', 'Quality parts fitted properly.']] },
    logistics: { label: 'Logistics / Courier', icon: '🚚', hue: 204, what: 'deliveries handled dependably', tag: 'Delivered with care', cta: 'Get a pickup', services: [['📦', 'Parcel delivery', 'Careful handling from pickup to doorstep.'], ['🚚', 'Freight and transport', 'Capacity and routes that fit your needs.'], ['🗺️', 'Tracking and updates', 'Clear status so you always know where things are.'], ['🏭', 'Business solutions', 'Regular pickups and tailored plans for companies.']] },
    ngo: { label: 'NGO / Non-profit', icon: '🤝', hue: 148, what: 'work that makes a difference', tag: 'Together, we can do more', cta: 'Get involved', services: [['🤝', 'Our programmes', 'Focused work on the causes we care about.'], ['🙋', 'Volunteer', 'Give your time and skills where they matter.'], ['💚', 'Support our work', 'Ways to contribute and help our mission continue.'], ['📰', 'Stories and updates', 'Transparent updates on what we are doing.']] },
    manufacturing: { label: 'Manufacturing / Wholesale', icon: '🏭', hue: 214, what: 'quality products supplied reliably', tag: 'Built to a standard', cta: 'Request a quote', services: [['🏭', 'Product range', 'Dependable products made to consistent standards.'], ['📦', 'Bulk supply', 'Steady supply with clear terms for dealers and businesses.'], ['🧪', 'Quality checks', 'Careful checks before anything is dispatched.'], ['🤝', 'Dealer enquiries', 'Straightforward support for partners.']] },
    agriculture: { label: 'Agriculture / Farm', icon: '🌾', hue: 104, what: 'produce grown with care', tag: 'From our fields to you', cta: 'Order produce', services: [['🌾', 'Fresh produce', 'Seasonal crops harvested and supplied with care.'], ['🚜', 'Farm supplies', 'Equipment and inputs for local farmers.'], ['📦', 'Bulk orders', 'Supply for shops, restaurants and distributors.'], ['🌱', 'Sustainable practices', 'Growing methods that look after the land.']] },
    other: { label: 'Other (type your own)', icon: '⭐', hue: 230, what: 'what we do best', tag: 'Welcome', cta: 'Get in touch', services: [['⭐', 'What we offer', 'A short description of your main service goes here.'], ['🤝', 'How we work', 'Explain your approach in a sentence or two.'], ['📍', 'Where we serve', 'Tell visitors who and where you help.'], ['💬', 'Talk to us', 'Make it easy for people to start a conversation.']] }
  };
  var STYLES = { modern: 'Modern and clean', classic: 'Classic and elegant', bold: 'Bold and strong' };
  var SWATCHES = ['#2f6df6', '#0e9f6e', '#e5484d', '#f59e0b', '#8b5cf6', '#0f172a', '#db2777', '#0891b2'];

  /* ---------- helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function esc(t) { return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  function clean(t, n) { return String(t == null ? '' : t).replace(/[\u0000-\u001f]+/g, ' ').trim().slice(0, n); }
  function hexToHsl(h) {
    var m = /^#?([0-9a-f]{6})$/i.exec(h) || [0, '2f6df6'], n = parseInt(m[1], 16), r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, s = 0, hh = 0, d = mx - mn;
    if (d) { s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); hh = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; hh *= 60; }
    return [Math.round(hh), Math.round(s * 100), Math.round(l * 100)];
  }
  function hsl(h, s, l) { return 'hsl(' + ((h % 360 + 360) % 360) + ',' + Math.max(0, Math.min(100, s)) + '%,' + Math.max(0, Math.min(100, l)) + '%)'; }
  function lum(h) { var m = /^#?([0-9a-f]{6})$/i.exec(h); if (!m) return 0; var n = parseInt(m[1], 16); function c(v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); } return .2126 * c(n >> 16 & 255) + .7152 * c(n >> 8 & 255) + .0722 * c(n & 255); }
  function initials(brand) {
    var w = clean(brand, 60).split(/\s+/).map(function (x) { var m = x.match(/[\p{L}\p{N}]/u); return m ? m[0] : ''; }).filter(Boolean);
    return ((w[0] || 'B') + (w[1] || '')).toUpperCase();
  }
  function slug(brand) { return clean(brand, 40).toLowerCase().replace(/[^a-z0-9]+/g, '') || 'yourbrand'; }

  function logoSVG(init, style, c1, c2, size) {
    var s = size || 64, t = esc(init), f = style === 'classic' ? 'Georgia,serif' : style === 'bold' ? 'Arial Black,Impact,sans-serif' : 'Inter,Segoe UI,Arial,sans-serif';
    var id = 'g' + Math.random().toString(36).slice(2, 7), shape;
    if (style === 'classic') shape = '<circle cx="32" cy="32" r="29" fill="none" stroke="' + c1 + '" stroke-width="3"/><circle cx="32" cy="32" r="24" fill="none" stroke="' + c1 + '" stroke-width="1" opacity=".5"/>';
    else if (style === 'bold') shape = '<polygon points="32,3 58,18 58,46 32,61 6,46 6,18" fill="' + c1 + '"/>';
    else shape = '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient></defs><rect x="3" y="3" width="58" height="58" rx="16" fill="url(#' + id + ')"/>';
    var tc = style === 'classic' ? c1 : '#fff', fs = t.length > 1 ? 24 : 30;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="' + s + '" height="' + s + '" role="img" aria-label="Sample logo">' + shape + '<text x="32" y="' + (t.length > 1 ? 41 : 43) + '" text-anchor="middle" font-family="' + f + '" font-weight="800" font-size="' + fs + '" fill="' + tc + '">' + t + '</text></svg>';
  }

  /* ---------- the sample site (rendered inside a sandboxed iframe) ---------- */
  function buildDoc(c) {
    var ind = IND[c.industry] || IND.other, brand = esc(c.brand), city = c.city ? esc(c.city) : '';
    var what = c.industry === 'other' && c.custom ? esc(c.custom) : ind.what;
    var tag = c.tagline ? esc(c.tagline) : ind.tag, cta = esc(ind.cta);
    var h = c.hue, s = c.sat, base = c.color;
    var c1 = base, c2 = hsl(h + 38, Math.min(s + 6, 90), 46), dark = hsl(h, Math.min(s, 55), 14), soft = hsl(h, Math.min(s, 70), 96), mid = hsl(h, Math.min(s, 60), 90);
    var onc1 = lum(base) > .42 ? '#111' : '#fff';
    var st = c.style, radius = st === 'classic' ? '4px' : st === 'bold' ? '0' : '16px';
    var hf = st === 'classic' ? 'Georgia,"Times New Roman",serif' : st === 'bold' ? '"Arial Black",Impact,Arial,sans-serif' : '"Inter","Segoe UI",system-ui,Arial,sans-serif';
    var bf = st === 'classic' ? 'Georgia,"Times New Roman",serif' : '"Inter","Segoe UI",system-ui,Arial,sans-serif';
    var bg = st === 'classic' ? '#fbf8f2' : '#ffffff', ink = st === 'classic' ? '#2b2420' : '#16181d';
    var heroBg = st === 'bold' ? dark : st === 'classic' ? soft : 'linear-gradient(135deg,' + soft + ',' + mid + ')';
    var heroInk = st === 'bold' ? '#fff' : ink;
    var email = 'hello@' + slug(c.brand) + '.com';
    var cards = ind.services.map(function (x) { return '<article class="card"><div class="ic">' + x[0] + '</div><h3>' + esc(x[1]) + '</h3><p>' + esc(x[2]) + '</p></article>'; }).join('');
    var cards3 = ind.services.slice(0, 3).map(function (x) { return '<article class="card"><div class="ic">' + x[0] + '</div><h3>' + esc(x[1]) + '</h3><p>' + esc(x[2]) + '</p></article>'; }).join('');
    var pts = P.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    var logo = logoSVG(initials(c.brand), st, c1, c2, 40);
    var css = ':root{--c1:' + c1 + ';--c2:' + c2 + ';--dark:' + dark + ';--soft:' + soft + ';--mid:' + mid + ';--on:' + onc1 + ';--r:' + radius + ';--ink:' + ink + '}' +
      '*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;font:16px/1.65 ' + bf + ';color:var(--ink);background:' + bg + '}' +
      'h1,h2,h3{font-family:' + hf + ';line-height:1.15;margin:0 0 .5em;letter-spacing:' + (st === 'bold' ? '-.01em' : '-.02em') + ';' + (st === 'bold' ? 'text-transform:uppercase;' : '') + '}' +
      'a{color:inherit}header{position:sticky;top:0;z-index:5;background:' + (st === 'bold' ? 'var(--dark)' : 'rgba(255,255,255,.92)') + ';' + (st === 'bold' ? 'color:#fff;' : '') + 'backdrop-filter:blur(8px);border-bottom:1px solid rgba(0,0,0,.08)}' +
      '.bar{max-width:1060px;margin:auto;display:flex;align-items:center;gap:14px;padding:10px 20px;flex-wrap:wrap}.brand{display:flex;align-items:center;gap:10px;font:800 18px ' + hf + ';text-decoration:none}nav{margin-left:auto;display:flex;gap:4px;flex-wrap:wrap}nav a{padding:8px 12px;border-radius:var(--r);text-decoration:none;font-size:14px;font-weight:600;cursor:pointer}nav a.on{background:var(--c1);color:var(--on)}' +
      '.wrap{max-width:1060px;margin:auto;padding:0 20px}.hero{background:' + heroBg + ';color:' + heroInk + ';padding:clamp(40px,8vw,90px) 0}.hero .wrap{display:grid;grid-template-columns:1.2fr .8fr;gap:30px;align-items:center}.hero h1{font-size:clamp(30px,5.5vw,56px)}.hero p{font-size:18px;max-width:46ch;opacity:.9}' +
      '.btn{display:inline-block;margin:6px 8px 0 0;padding:13px 22px;border-radius:var(--r);background:var(--c1);color:var(--on);font-weight:700;text-decoration:none;border:2px solid var(--c1);cursor:pointer}.btn.o{background:transparent;color:inherit;border-color:currentColor}' +
      '.art{aspect-ratio:1;max-width:340px;margin-left:auto;border-radius:' + (st === 'bold' ? '0' : '28px') + ';background:linear-gradient(135deg,var(--c1),var(--c2));display:grid;place-items:center;font-size:clamp(70px,14vw,130px);box-shadow:0 24px 60px rgba(0,0,0,.18)}' +
      'section.blk{padding:clamp(34px,6vw,64px) 0}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px}.card{border:1px solid rgba(0,0,0,.1);border-radius:var(--r);padding:22px;background:#fff}.card .ic{font-size:30px;margin-bottom:8px}.card h3{font-size:18px}.card p{margin:0;color:#555;font-size:15px}' +
      '.band{background:var(--c1);color:var(--on);text-align:center;padding:44px 20px}.band h2{margin-bottom:14px}.band .btn{background:var(--on);color:var(--c1);border-color:var(--on)}ul.pts{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin:0}ul.pts li{padding:14px 16px;border-left:4px solid var(--c1);background:var(--soft);border-radius:var(--r);font-weight:600}' +
      'form{display:grid;gap:12px;max-width:520px}input,textarea{font:inherit;padding:12px;border:1px solid #ccc;border-radius:var(--r);width:100%}footer{background:var(--dark);color:#fff;padding:30px 20px;text-align:center;font-size:14px;margin-bottom:46px}' +
      '.ribbon{position:fixed;left:0;right:0;bottom:0;z-index:20;background:#111;color:#fff;text-align:center;font:600 12px/1 system-ui,Arial;padding:14px 10px;letter-spacing:.02em}.ribbon b{color:#ffd166}' +
      '.pg{display:none}.pg.on{display:block}@media(max-width:700px){.hero .wrap{grid-template-columns:1fr}.art{margin:0 auto;max-width:220px}nav{margin-left:0;width:100%}}';
    var js = 'var pages=document.querySelectorAll(".pg"),links=document.querySelectorAll("nav a");function show(n){pages.forEach(function(p){p.classList.toggle("on",p.id==="p-"+n)});links.forEach(function(a){a.classList.toggle("on",a.dataset.p===n)});window.scrollTo(0,0)}' +
      'document.addEventListener("click",function(e){var a=e.target.closest("[data-p]");if(a){e.preventDefault();show(a.dataset.p);parent.postMessage({mkTab:a.dataset.p},"*")}else if(e.target.closest("a,button")){e.preventDefault()}});' +
      'window.addEventListener("message",function(e){if(e.data&&e.data.mkShow)show(e.data.mkShow)});show("' + esc(c.page || 'home') + '");';
    var nav = [['home', 'Home'], ['about', 'About'], ['services', 'Services'], ['contact', 'Contact']].map(function (x) { return '<a data-p="' + x[0] + '" href="#">' + x[1] + '</a>'; }).join('');
    var where = city ? ' in ' + city : '';
    return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + brand + ' (demo)</title><style>' + css + '</style></head><body>' +
      '<header><div class="bar"><a class="brand" data-p="home" href="#">' + logo + '<span>' + brand + '</span></a><nav>' + nav + '</nav></div></header>' +
      '<div class="pg" id="p-home"><section class="hero"><div class="wrap"><div><h1>' + tag + '</h1><p>' + brand + ' offers ' + what + where + '. Replace this line with your own welcome message.</p><a class="btn" data-p="contact" href="#">' + cta + '</a><a class="btn o" data-p="services" href="#">Our services</a></div><div class="art" aria-hidden="true">' + ind.icon + '</div></div></section>' +
      '<section class="blk"><div class="wrap"><h2>What we do</h2><div class="grid">' + cards3 + '</div></div></section>' +
      '<section class="blk" style="padding-top:0"><div class="wrap"><ul class="pts">' + pts + '</ul></div></section>' +
      '<div class="band"><h2>Ready to get started?</h2><a class="btn" data-p="contact" href="#">' + cta + '</a></div></div>' +
      '<div class="pg" id="p-about"><section class="hero"><div class="wrap"><div><h1>About ' + brand + '</h1><p>The story behind the brand, told simply.</p></div><div class="art" aria-hidden="true">' + ind.icon + '</div></div></section><section class="blk"><div class="wrap"><h2>Who we are</h2><p style="max-width:62ch">' + brand + ' is a ' + esc(ind.label.split(' / ')[0].toLowerCase()) + ' business' + where + ', focused on ' + what + '. This is sample text: your final website will carry your real story, team and values, written with you.</p><h2 style="margin-top:1.4em">What we stand for</h2><ul class="pts">' + pts + '</ul></div></section></div>' +
      '<div class="pg" id="p-services"><section class="hero"><div class="wrap"><div><h1>Our services</h1><p>Everything ' + brand + ' can do for you, in one place.</p></div><div class="art" aria-hidden="true">' + ind.icon + '</div></div></section><section class="blk"><div class="wrap"><div class="grid">' + cards + '</div></div></section><div class="band"><h2>Not sure what you need?</h2><a class="btn" data-p="contact" href="#">' + cta + '</a></div></div>' +
      '<div class="pg" id="p-contact"><section class="hero"><div class="wrap"><div><h1>Contact ' + brand + '</h1><p>' + (city ? 'Find us in ' + city + ' or send a message.' : 'Send us a message and we will reply.') + '</p></div><div class="art" aria-hidden="true">✉️</div></div></section><section class="blk"><div class="wrap grid"><div><h2>Get in touch</h2><p>📍 ' + (city || 'Your city') + ' (sample address)<br>📞 +91 00000 00000 (sample)<br>✉️ ' + esc(email) + ' (sample)<br>🕘 Mon to Sat, 10 am to 7 pm (sample)</p></div><form><input placeholder="Your name" aria-label="Your name"><input placeholder="Your email" aria-label="Your email"><textarea rows="4" placeholder="How can we help?" aria-label="Message"></textarea><button class="btn" type="button">Send message</button></form></div></section></div>' +
      '<footer>© ' + brand + ' · Sample website for preview</footer><div class="ribbon"><b>DEMO PREVIEW</b> by marketerr · sample content · not a final design</div><script>' + js + '</scr' + 'ipt></body></html>';
  }

  /* ---------- page wiring ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    var form = $('demoForm'); if (!form) return;
    var out = $('demoOut'), frame = $('demoFrame'), logoBox = $('demoLogo'), status = $('demoStatus'), page = 'home', made = false, color = '';
    var L = window.MKLeads || {};

    var sel = form.elements.industry;
    sel.innerHTML = '<option value="">Choose your industry</option>' + Object.keys(IND).map(function (k) { return '<option value="' + k + '">' + esc(IND[k].label) + '</option>'; }).join('');
    form.elements.style.innerHTML = Object.keys(STYLES).map(function (k) { return '<option value="' + k + '">' + STYLES[k] + '</option>'; }).join('');
    var sw = $('demoSwatches');
    sw.innerHTML = '<button type="button" class="sw auto on" data-c="" aria-pressed="true" title="Match my industry">Auto</button>' + SWATCHES.map(function (x) { return '<button type="button" class="sw" data-c="' + x + '" aria-pressed="false" style="background:' + x + '" aria-label="Colour ' + x + '"></button>'; }).join('') + '<label class="sw custom" title="Pick any colour">+<input type="color" id="demoCustom" value="#2f6df6"></label>';
    function pick(c, btn) { color = c; sw.querySelectorAll('.sw').forEach(function (b) { var on = b === btn; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }); if (made) render(); }
    sw.addEventListener('click', function (e) { var b = e.target.closest('button.sw'); if (b) pick(b.dataset.c, b); });
    $('demoCustom').addEventListener('input', function (e) { sw.querySelectorAll('.sw').forEach(function (b) { b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); }); e.target.parentNode.classList.add('on'); color = e.target.value; if (made) render(); });
    sel.addEventListener('change', function () { $('demoOtherWrap').hidden = sel.value !== 'other'; });

    function config() {
      var f = form.elements, key = f.industry.value, ind = IND[key] || IND.other;
      var base = color || (function () { var h = ind.hue; return hexFromHsl(h, 62, 42); })(), hs = hexToHsl(base);
      return { brand: clean(f.brand.value, 60), industry: key, custom: clean(f.custom.value, 80), city: clean(f.city.value, 40), tagline: clean(f.tagline.value, 80), style: f.style.value || 'modern', color: base, hue: hs[0], sat: Math.max(35, hs[1]), page: page };
    }
    function hexFromHsl(h, s, l) { s /= 100; l /= 100; var a = s * Math.min(l, 1 - l); function f(n) { var k = (n + h / 30) % 12, v = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); return Math.round(255 * v).toString(16).padStart(2, '0'); } return '#' + f(0) + f(8) + f(4); }
    function render() {
      var c = config(); if (!c.brand || !c.industry) return;
      frame.srcdoc = buildDoc(c);
      var hs = hexToHsl(c.color); logoBox.innerHTML = logoSVG(initials(c.brand), c.style, c.color, hsl(hs[0] + 38, Math.min(hs[1] + 6, 90), 46), 96);
      $('demoName').textContent = c.brand;
      $('demoBuild').href = 'start-a-project.html?service=' + encodeURIComponent('Website or landing page') + '&goal=' + encodeURIComponent('I tried the demo builder for "' + c.brand + '" (' + IND[c.industry].label + (c.city ? ', ' + c.city : '') + ', ' + STYLES[c.style] + '). I would like the real website built.');
    }
    function tabs(p) { page = p; document.querySelectorAll('#demoTabs button').forEach(function (b) { var on = b.dataset.p === p; b.setAttribute('aria-selected', String(on)); b.classList.toggle('on', on); }); }
    $('demoTabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; tabs(b.dataset.p); try { frame.contentWindow.postMessage({ mkShow: b.dataset.p }, '*'); } catch (_) {} });
    window.addEventListener('message', function (e) { if (e.source === frame.contentWindow && e.data && e.data.mkTab) tabs(e.data.mkTab); });
    $('demoDevice').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; document.querySelectorAll('#demoDevice button').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); }); $('demoFrameWrap').dataset.device = b.dataset.d; });
    ['style', 'tagline', 'city', 'custom'].forEach(function (n) { form.elements[n].addEventListener('change', function () { if (made) render(); }); });

    form.addEventListener('submit', function (e) {
      e.preventDefault(); if (form.elements.website && form.elements.website.value) return;
      var c = config(); if (!c.brand || !c.industry) { status.textContent = 'Please add your brand name and choose an industry.'; return; }
      page = 'home'; tabs('home'); render(); made = true; out.hidden = false; status.textContent = '';
      out.scrollIntoView({ behavior: 'smooth', block: 'start' });
      try { if (L.track) L.track('demo_generated', { industry: c.industry }); } catch (_) {}
      /* save as a lead once per brand + email in this tab */
      var email = clean(form.elements.email.value, 200), name = clean(form.elements.name.value, 120), sig = c.brand + '|' + email;
      var done = ''; try { done = sessionStorage.getItem('mk:demo-sig') || ''; } catch (_) {}
      if (!L.send || !L.live || done === sig || !email || !name) return;
      L.send({ name: name, email: email, service: 'Demo builder', timing: 'Flexible', budget: 'Not decided',
        message: L.clamp('Demo builder trial\nBrand: ' + c.brand + '\nIndustry: ' + IND[c.industry].label + (c.custom ? ' (' + c.custom + ')' : '') + '\nCity: ' + (c.city || '-') + '\nTagline: ' + (c.tagline || '-') + '\nStyle: ' + STYLES[c.style] + '\nColour: ' + c.color + '\n\nThey have seen a sample site. Follow up about the real build.', 4000) })
        .then(function () { try { sessionStorage.setItem('mk:demo-sig', sig); } catch (_) {} }).catch(function () {});
    });
    $('demoAgain').addEventListener('click', function () { var ks = Object.keys(STYLES), i = ks.indexOf(form.elements.style.value); form.elements.style.value = ks[(i + 1) % ks.length]; if (made) render(); });
  });
})();
