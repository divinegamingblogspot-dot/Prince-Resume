/* Nova and Aiko: instant "where do I find it" answers for new visitors. Wraps NovaBrain (nova-brain.js).
   Add a row to TOPICS when a new section is added to the site. */
(function () {
  'use strict';
  var TOPICS = [
    [/game|play|khel|leaderboard|quest|dungeon|ludo/, 'Free games, including 3D worlds with Aiko, puzzles and a leaderboard. No sign-up.', [['/play', 'Play free games']]],
    [/price|pricing|cost|quote|estimate|budget|charge|kitna|paisa/, 'For a price range use the cost estimator. A written quote follows a short brief.', [['/quote-estimator', 'Cost estimator'], ['/studio', 'Services and pricing guide'], ['/start-a-project', 'Send a brief']]],
    [/audit|seo check|review my (site|website)/, 'You can ask for a free website and SEO audit.', [['/free-audit', 'Free audit']]],
    [/demo|sample|mock ?up|preview my/, 'The free demo builder shows a sample website for your brand.', [['/demo-builder', 'Demo builder']]],
    [/book|call|meeting|appointment|slot/, 'Pick a time for a free call.', [['/book', 'Book a call']]],
    [/contact|email|phone|whatsapp|reach|sampark/, 'All contact routes are on the contact page.', [['/contact', 'Contact'], ['/start-a-project', 'Start a project']]],
    [/start|hire (you|him|prince)|new project|brief/, 'To start a project, send a short brief. You get a written scope before any work begins.', [['/start-a-project', 'Start a project'], ['/studio', 'How projects run']]],
    [/service|offer|website|automation|e ?commerce|marketing|ads|seo/, 'Services cover websites, SEO, e-commerce operations, marketing and automation.', [['/studio', 'Studio and services'], ['/hire/', 'All hire and service pages']]],
    [/resume|cv|recruit|experience|education|job|career|skill/, 'The resume has experience, skills and education in one place.', [['/resume', 'Resume'], ['/experience', 'Experience']]],
    [/work|project|case stud|portfolio/, 'Projects and written case studies are on the Work page.', [['/work', 'Work and case studies']]],
    [/blog|article|guide|learn|read/, 'Practical articles are on the blog.', [['/blog', 'Blog']]],
    [/3d|model|helix|dna/, 'There are interactive 3D models and a full 3D DNA scene.', [['/3d-elements', '3D elements'], ['/helix', 'Helix']]],
    [/privacy|cookie|data/, 'The privacy page says what is stored and why.', [['/privacy', 'Privacy']]],
    [/feedback|testimonial/, 'Past clients can leave feedback here.', [['/share-feedback', 'Share feedback']]],
    [/client portal|my project status|invoice/, 'Clients get a private portal through a secret link sent to them. If you lost it, contact Prince.', [['/contact', 'Contact']]],
    [/theme|colou?r|dark|light mode/, 'Use the colour button at the bottom left to change the theme. The Motion button turns animations off.', []]
  ];
  var NEW = /^(hi |hello )?((i ?a?m|im) new\b.*|new here.*|start here|where (do|should) i (start|begin).*|show me around|guide me|site ?map|what('?s| is| all is)( there)? (on|in) (this|the) (site|website).*|how (do|can) i (use|explore) (this|the) (site|website).*|(main )?naya hoo?n.*|kaha(n)? se shuru.*)$/;
  var ASK = /\b(where|how (do|can) i (find|get|see|open)|find|looking for|kaha(n)?|kidhar)\b/;
  function links(a) { return a.map(function (x) { return { u: x[0], t: x[1] }; }); }
  function answer(q) {
    var t = String(q || '').toLowerCase().replace(/[?!.]+/g, ' ').replace(/['’]/g, '').trim();
    if (NEW.test(t)) return { text: 'Welcome! Pick what you came for:\n• Hiring or a project: Studio, cost estimator, free audit\n• Checking the background: Resume and Work\n• Just looking around: Blog, free games and 3D\nOr ask me "where is …" for anything.', links: links([['/studio', 'Services'], ['/resume', 'Resume'], ['/work', 'Work'], ['/play', 'Free games'], ['/blog', 'Blog'], ['/contact', 'Contact']]), chips: ['Where is the cost estimator?', 'Where are the games?', 'How do I start a project?'] };
    if (!ASK.test(t)) return null;
    for (var i = 0; i < TOPICS.length; i++) if (TOPICS[i][0].test(t)) return { text: TOPICS[i][1], links: links(TOPICS[i][2]), chips: ['I’m new here'] };
    return null;
  }
  var tries = 0;
  (function wrap() {
    var b = window.NovaBrain;
    if (!b) { if (++tries < 40) setTimeout(wrap, 250); return; }
    var pre = b.pre, start = b.starters;
    b.pre = function (q) { return answer(q) || pre(q); };
    b.starters = function () { return ['I’m new here'].concat(start().slice(0, 3)); };
  })();
})();
