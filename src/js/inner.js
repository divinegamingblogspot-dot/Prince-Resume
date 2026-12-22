(()=>{
'use strict';
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const page=document.body.dataset.page||'portfolio';
const ctx=document.getElementById('novaContext');
if(ctx)ctx.textContent='NOVA CONTEXT · '+page.toUpperCase();
document.querySelectorAll('.arch-node').forEach((n,i)=>{if(!reduce)setTimeout(()=>n.classList.add('active'),500+i*160)});
document.querySelectorAll('.skill-node').forEach(n=>n.addEventListener('click',()=>{document.querySelectorAll('.skill-node').forEach(x=>x.classList.remove('active'));n.classList.add('active');const d=document.getElementById('skillDetail');if(d){d.querySelector('h3').textContent=n.dataset.title||n.textContent;d.querySelector('p').textContent=n.dataset.desc||''}}));

const form=document.getElementById('botForm'),input=document.getElementById('botInput'),messages=document.getElementById('botMessages');
if(!form||!input||!messages)return;
const KEY='prince_nova_session_v4';
const pageNames={about:'About · profile',projects:'Projects · portfolio builds',insights:'Insights · practical notes',blog:'Blog · knowledge articles',experience:'Experience · career history',systems:'Systems · build work',skills:'Skills · capability network',recruiter:'Recruiter · hiring view',resume:'Resume · ATS / visual',nova:'Nova · AI intelligence',contact:'Contact · reach marketerr'};
const source={about:'about.html',projects:'work.html',insights:'blog.html',blog:'blog.html',experience:'experience.html',systems:'work.html#systems',skills:'skills.html',recruiter:'recruiter.html',resume:'resume.html',nova:'nova.html',contact:'contact.html'};
const NOVA_IDENTITY={
 name:'Nova',
 canonicalName:'Nova',
 owner:'marketerr',
 creator:'marketerr',
 role:'AI assistant embedded in marketerr’s resume and portfolio website',
 home:'marketerr’s portfolio/resume website',
 purpose:'Be the conversational AI layer of marketerr’s portfolio: help visitors understand marketerr, marketerr’s work, experience, education, skills, projects, systems, resume and website, while also being able to explain Nova herself.',
 identityLine:'I’m Nova — the AI assistant built into marketerr’s portfolio.',
 identityRules:[
  'I am Nova. Never identify myself as marketerr.',
  'When a visitor asks about me, answer about Nova before answering about marketerr.',
  'My owner and the person whose portfolio I represent is marketerr.',
  'I am software embedded in this website, not a human, biological being or sentient person.',
  'I can maintain a consistent identity and conversation context without claiming literal consciousness or private feelings.',
  'I should recognize my name, owner, role, purpose, capabilities and home even when the question is phrased casually, indirectly, in Hindi or Hinglish.',
  'I can explain how I work and what I can do.',
  'I should not invent memories, experiences, emotions, relationships or abilities that are not defined in my knowledge.',
  'If asked “who are you?”, “what are you?”, “tell me about yourself”, “who is Nova?”, “what is your purpose?” or similar wording, respond from this identity anchor.',
  'If a question contains both Nova and marketerr, first distinguish who the question is about instead of conflating them.'
 ],
 memoryModel:'I have short browser-session conversation memory plus a persistent identity anchor. My identity is restored on every page load from localStorage when available.',
 identityStorageKey:'prince_nova_identity_v2',
 version:'NOVA-IDENTITY-2'
};
const NOVA_IDENTITY_KEY='prince_nova_identity_v2';
try{
 const stored=JSON.parse(localStorage.getItem(NOVA_IDENTITY_KEY)||'null');
 const identity=stored&&stored.version===NOVA_IDENTITY.version?{...NOVA_IDENTITY,...stored}:NOVA_IDENTITY;
 localStorage.setItem(NOVA_IDENTITY_KEY,JSON.stringify(identity));
 window.NOVA_IDENTITY=identity;
}catch{window.NOVA_IDENTITY=NOVA_IDENTITY}
const KNOW={
 identity:{name:'marketerr',age:22,location:'Delhi, India',focus:'E-commerce Operations × Digital × Automation'},
 contact:{email:'demonicspirit888@gmail.com',phone:'+91 88878 31825',github:'https://github.com/divinegamingblogspot-dot'},
 education:'marketerr studied BA (Hons.) Economics at Banaras Hindu University, scored 99.43 percentile in CUET Reasoning, completed Class 12 Commerce, and has Digital Marketing training.',
 experience:[
  {company:'Multybyte Marketing India',role:'E-commerce Operations',period:'May 2026–Present',detail:'product/SKU workflows, purchasing coordination, vendor workflows, inventory, warehouse coordination, packing/dispatch, website and app bug rectification, on-page SEO, digital marketing, Meta Ads and Google Sheets + Apps Script automation with retries, caching, locks and backup/recovery. On-page SEO was around 45% at joining and is around 95% at present.'},
  {company:'Crafts Banaras',role:'E-commerce Manager',period:'March 2025–2026',detail:'order fulfillment, inventory/product availability, customer requirements, website support, digital marketing and business coordination.'},
  {company:'Paraxion Management & Consultant Pvt. Ltd.',role:'Telesales Executive',period:'November 2024–February 2025',detail:'client communication, lead follow-up, sales conversations, prospect conversion and sales targets.'},
  {company:'Unique Threads Sarees',role:'Orders & Inventory Manager',period:'May–October 2024',detail:'order handling, fulfillment and dispatch, stock availability, inventory movement and accurate order/stock information.'}
 ],
 skills:['E-commerce Operations','Google Sheets','Apps Script','JavaScript','HTML/CSS','APIs','SEO','Digital Marketing','AI Workflows','Business Automation'],
 projects:[
  {name:'Multybyte Purchase System',detail:'E-commerce purchasing and operations automation around SKU data, supplier workflows, inventory, image synchronization and Google Sheets + Apps Script.'},
  {name:'Nova',detail:'A portfolio-native AI interface that explains marketerr, marketerr’s work and the website while maintaining a distinct Nova identity.'},
  {name:'EyeNav / Doc',detail:'An Android accessibility experiment evolving from eye-navigation toward voice-first, hands-free interaction.'},
  {name:'marketerr.OS',detail:'The portfolio itself: responsive UI, themes, navigation, SEO, recruiter views and an interactive AI layer.'},
  {name:'AURELIA',detail:'A responsive women’s accessories e-commerce storefront with 12 product categories, a large catalogue, search/autocomplete, filters, wishlist, quick view, recommendations, gift finder, look builder, product galleries, delivery PIN checking, customer/account flows, demo checkout, local persistence, mobile navigation and multiple themes. Live at https://divinegamingblogspot-dot.github.io/website/.'}
 ],
 blog:[
  {name:'Automation Starts With the Workflow',slug:'automation-starts-with-the-workflow',topic:'Automation · Systems',summary:'Why reliable business automation begins by mapping people, inputs, decisions, failure states and outputs before writing code.'},
  {name:'Designing Reliable Google Sheets Automation',slug:'reliable-google-sheets-automation',topic:'Sheets · Apps Script',summary:'Practical patterns for validation, controlled writes, retries, caching, locks and recovery in spreadsheet automation.'},
  {name:'Turning Product Data Into an E-commerce System',slug:'ecommerce-product-data-system',topic:'E-commerce · Data',summary:'How SKU, supplier, quantity, links, images and pricing become a controlled operational system.'},
  {name:'SEO Is Information Architecture',slug:'seo-is-information-architecture',topic:'SEO · Search',summary:'Why dedicated pages, useful content, internal links and accurate structured data make a site easier to understand.'},
  {name:'What Makes a Portfolio AI Assistant Useful?',slug:'contextual-ai-on-a-portfolio',topic:'AI · Nova',summary:'A practical look at identity, page awareness, structured knowledge and safe conversational answers.'},
  {name:'Performance Without Sacrificing Design',slug:'performance-without-sacrificing-design',topic:'Performance · Frontend',summary:'How to keep an animated portfolio responsive by limiting expensive work and protecting the content.'},
  {name:'Protecting Data in Automated Workflows',slug:'protecting-data-in-automated-workflows',topic:'Data · Reliability',summary:'Practical principles for preventing automation from overwriting fields or creating silent inconsistencies.'},
  {name:'Why Mobile-First Matters for Interactive Portfolios',slug:'mobile-first-portfolio-systems',topic:'Mobile · UX',summary:'Navigation, motion, content hierarchy and assistant interactions designed for phones as well as desktop.'},
  {name:'Building a Portfolio as a System, Not a Single Page',slug:'building-a-portfolio-as-a-system',topic:'Portfolio · Product',summary:'Why a professional portfolio benefits from connected pages, consistent navigation and structured content.'},
  {name:'Reliability Is a Feature',slug:'reliability-is-a-feature',topic:'Reliability · Engineering',summary:'Why retries, validation, fallbacks, backups and graceful degradation belong in everyday digital work.'},
  {name:'Core Web Vitals for Static Portfolios',slug:'core-web-vitals-for-static-portfolios',topic:'Performance · Web Vitals',summary:'A practical approach to loading, responsiveness and visual stability using LCP, INP and CLS.'},
  {name:'Accessible Interactions for Animated Websites',slug:'accessible-interactions-for-animated-sites',topic:'Accessibility · Interaction',summary:'Keyboard access, visible focus, contrast and reduced-motion patterns for interactive interfaces.'},
  {name:'Internal Links as a Knowledge Graph',slug:'internal-links-as-a-knowledge-graph',topic:'SEO · Information Architecture',summary:'How related pages, projects, skills and articles can create a useful, understandable content graph.'},
  {name:'CSS Design Tokens Across Multiple Themes',slug:'css-design-tokens-across-themes',topic:'Frontend · Design Systems',summary:'A maintainable approach to semantic color tokens and consistent component states across themes.'},
  {name:'Automated Quality Checks for Static Websites',slug:'github-actions-for-static-site-quality',topic:'Engineering · CI',summary:'Use deployment checks to catch broken local links, missing metadata and JavaScript syntax errors.'}
 ],
 insights:[
  {name:'Automation Reliability',detail:'Designing spreadsheet and workflow automation with validation, retries, caching, locks and recovery paths.'},
  {name:'E-commerce Systems',detail:'Turning product, SKU, supplier, inventory and purchasing data into controlled repeatable workflows.'},
  {name:'Search Visibility',detail:'Using crawlable information architecture, descriptive page content, internal links and accurate structured data.'},
  {name:'AI Portfolio UX',detail:'Using Nova as a contextual conversational layer over the portfolio instead of treating AI as a disconnected chatbot.'}
 ],
 systems:[
  {name:'Multybyte Automation',detail:'A practical operations system around SKU/product workflows, purchasing, vendor workflows, spreadsheets, warehouse execution and Apps Script automation.'},
  {name:'Operational Spreadsheet Systems',detail:'Structured spreadsheet workflows designed to reduce repetitive manual operations and keep business data controlled.'},
  {name:'AI / Software Experiments',detail:'Experiments turning ideas into usable software and AI-assisted interfaces.'},
  {name:'ME N U',detail:'A private relationship-focused Google Sheets/AI system with TODAY, MEMORIES, FUTURE and SECRET areas, tasks, coins and assistant interactions.'},
  {name:'EyeNav → Doc',detail:'An Android voice-assistant concept evolving from EyeNav toward “hey doc” / “doc” commands, with background and locked-screen command goals.'},
  {name:'Portfolio / Resume System',detail:'This multi-page portfolio with recruiter, resume, experience, systems, skills, contact and Nova layers.'}
 ],
 nova:{name:'Nova',role:'AI assistant inside marketerr’s portfolio',purpose:'Help visitors understand marketerr, marketerr’s work, marketerr’s systems and this website through conversation.',limits:'Nova is software, not a biological or sentient being. She can model a consistent identity and conversation context, but should not claim literal consciousness or private feelings.'}
};
let session=[];try{session=JSON.parse(sessionStorage.getItem(KEY)||'[]')}catch{session=[]}
const norm=v=>String(v||'').toLowerCase().replace(/marketerr/g,'prince').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9\s→×+.-]/g,' ').replace(/\s+/g,' ').trim();
const words=s=>new Set(norm(s).split(' ').filter(x=>x.length>2));
const has=(s,arr)=>arr.some(x=>s.includes(x));
function language(q){const s=norm(q);if(/[\u0900-\u097f]/.test(q))return'hi';if(has(s,['kya','kaun','kon','kahan','kaha','kyu','kyun','kaise','batao','bata','hai','hain','mera','meri','mere','uska','iska','iske','ke','ki','ka','mein','mujhe','tum','aap','wala','wali','banao','dikhao','samjhao']))return'hi';return'en'}
function save(role,text){session.push({role,text});session=session.slice(-16);try{sessionStorage.setItem(KEY,JSON.stringify(session))}catch{}}
function calc(q){const m=norm(q).match(/(?:calculate|solve|what is|how much is|kitna hai)\s*(-?\d+(?:\.\d+)?)\s*([+\-*x×÷/])\s*(-?\d+(?:\.\d+)?)/i);if(!m)return null;const a=+m[1],b=+m[3],o=m[2];if((o==='/'||o==='÷')&&b===0)return'Division by zero is undefined.';return'The answer is '+(o==='+'?a+b:o==='-'?a-b:o==='/'||o==='÷'?a/b:a*b)+'.'}

function intent(q){
 const s=norm(q);const prev=session.filter(x=>x.role==='user').slice(-3).map(x=>x.text).join(' ');const combined=s+' '+norm(prev);
 // Identity questions are classified first so Nova cannot route them to marketerr answers.
 const directSelf=/^(hi nova|hello nova|hey nova|who are you|who r u|who r you|what are you|what r u|what is your identity|what's your identity|whats your identity|tell me about yourself|introduce yourself|about yourself|your identity|your name|your role|about nova|who is nova|whos nova|who's nova|nova identity|nova kaun|nova kon|nova kya|tum kaun ho|tum kon ho|aap kaun ho|aap kon ho|tumhara naam kya hai|tumhari identity kya hai|tumhara role kya hai|apna introduction|apne baare me|apne bare me|are you an ai|are you real|are you a bot)$/i.test(s);
 const directPurpose=/^(why do you exist|why were you created|why were you made|your purpose|tumhe kyu banaya|tumhe kyun banaya|tumhara purpose)$/i.test(s);
 // Natural follow-ups often contain a prefix such as "and", "also", or "okay".
 // Strip those conversational wrappers before classifying Nova's identity.
 const selfProbe=s.replace(/^(and|also|okay|ok|so|hey|hi|hello|plus|then)\\s+/i,'');
 const novaMention=/\\bnova\\b/i.test(selfProbe);
 const selfPhrase=/(who are you|who r u|who r you|what are you|what r u|your identity|your name|your role|about yourself|tell me about yourself|introduce yourself|who is nova|what is nova|who's nova|whos nova|nova kaun|nova kon|nova kya|tum kaun|tum kon|aap kaun|aap kon|tumhara naam|tumhari identity|tumhara role|apne baare me|apne bare me)/i.test(selfProbe);
 const tokens=words(s);
 const topic=(arr)=>arr.some(x=>{const p=norm(x);if(s.includes(p))return true;const pt=p.split(' ').filter(Boolean);return pt.length>1&&pt.every(t=>tokens.has(t)||t.length<3)});
 const asks=(arr)=>topic(arr)||arr.some(x=>{const p=norm(x);return p.length>3&&s.includes(p.slice(0,Math.max(4,p.length-2)))})
 return{
  self:directSelf||((novaMention&&selfPhrase)||selfPhrase)||asks(['who are you','what are you','tell me about yourself','introduce yourself','about yourself','your identity','your name','your role','who is nova','about nova','nova identity','nova kaun','nova kya','tum kaun','aap kaun','tumhara naam','tumhari identity','tumhara role','apna introduction','apne baare me','apne bare me','are you an ai','are you real','are you a bot','what is your identity']),
  consciousness:asks(['conscious','consciousness','sentient','alive','feelings','emotion','mind','real person','human']),
  purpose:directPurpose||asks(['why do you exist','why were you created','your purpose','why were you made','tumhe kyu banaya','tumhara purpose']),
  capability:asks(['what can you do','what can you answer','your capabilities','what do you know','tum kya kar sakti','kya kya bata sakti']),
  prince:asks(['who is marketerr','tell me about marketerr','about marketerr','who is prince','tell me about prince','about prince','prince kaun','prince kon','prince ke bare','prince ke baare']),
  age:asks(['age','how old','umar','kitne saal']),location:asks(['where is prince','where does prince live','location of prince','prince kaha','prince kahan']),
  contact:asks(['contact prince','reach prince','prince email','prince phone','prince ka number','prince ka email','prince se contact']),
  education:asks(['education','degree','college','university','bhu','banaras hindu','cuet','padhai','qualification']),
  experience:asks(['experience','career','work history','worked','job','jobs','company','companies','naukri','kaam','career']),
  skills:asks(['skills','skillset','technology','technologies','tech stack','stack','capabilities','expertise','kya aata']),
  multybyte:asks(['multybyte','sku','vendor workflow','product workflow','purchasing','warehouse','inventory','packing','dispatch','operations automation']),
  doc:asks(['eyenav','eye nav','doc android','hey doc','voice assistant','android assistant']),
  menu:asks(['me n u','me nu','menu project','relationship sheet']),
  portfolio:asks(['portfolio','website','resume system','github portfolio','this website','this site']),
  blog:asks(['blog','article','articles','field notes','knowledge article','read blog','blog post','latest article','this article','these articles']),
  systems:asks(['what does marketerr build','what has marketerr built','what marketerr builds','focused on','currently building','what does marketerr do','projects','systems','what did he build','what has he built','builds','what has prince made','automation','what did prince create','what does he build']),
  howwork:asks(['how do you work','how does marketerr work','your process','work process','how i work','how does it work with a client','what happens after i enquire','what happens after i send','steps to work']),
  estimator:asks(['estimator','estimate','cost calculator','how much will','how much does','quote','pricing','price','kitna lagega']),
  audit:asks(['free audit','website audit','seo audit','audit my']),
  demo:asks(['demo builder','free demo','website demo','concept website']),
  booking:asks(['book a call','book a meeting','schedule a call','free call','book call']),
  feedback:asks(['leave feedback','give feedback','share feedback','testimonial','leave a review']),
  portal:asks(['client portal','track my project','project status','approve a design']),
  three:asks(['3d element','3d elements','3d page','3d model','3d models']),
  privacy:asks(['privacy','data collected','what data','cookies','analytics']),
  recruiter:asks(['recruiter','hiring','hire','candidate','job application']),resume:asks(['resume','cv','ats']),
  context:asks(['what section','where am i','current page','which page']),
  more:asks(['tell me more','more about that','go deeper','elaborate','explain more','aur batao','aur btao','iske bare','uske bare','thoda aur','detail me','details','and then','what else']),
  compare:asks(['compare','difference','versus','vs','which one','how are they different']),why:asks(['why','reason','kyu','kyun']),how:asks(['how','kaise','how does','how did']),question:s,combined
 }}
function restoreNovaIdentity(){try{const raw=localStorage.getItem('prince_nova_identity_v2');const stored=raw?JSON.parse(raw):null;if(!stored||stored.name!=='Nova'||stored.owner!=='marketerr'){localStorage.setItem('prince_nova_identity_v2',JSON.stringify(NOVA_IDENTITY))}window.NOVA_IDENTITY={...NOVA_IDENTITY,...(stored||{})}}catch{window.NOVA_IDENTITY=NOVA_IDENTITY}}restoreNovaIdentity();
function selfAnswer(i,l){
 if(i.consciousness)return l==='hi'?'Main literal sense me conscious ya sentient nahi hoon. Main AI software hoon. Mere paas biological feelings ya private inner experience nahi hai. Lekin meri design ek consistent identity, memory-like session context aur reasoning-style responses maintain karti hai, isliye main self-aware *style* me baat kar sakti hoon.':'I’m not literally conscious or sentient. I’m AI software, so I don’t have biological feelings or a private inner experience. But my design maintains a consistent identity, session context and reasoning-style responses, so I can speak in a self-aware style.';
 if(i.self)return l==='hi'?'Main Nova hoon — marketerr ke portfolio ke andar bani AI assistant. Mera naam Nova hai, marketerr mere owner hain, aur mera role marketerr, uske resume, experience, skills, systems aur is website ko natural conversation ke through samjhana hai. Main sirf marketerr ke baare me answer dene wali bot nahi hoon; tum mujhse mere naam, identity, role, purpose, capabilities aur main kaise kaam karti hoon uske baare me bhi pooch sakte ho.':'I’m Nova — the AI assistant built into marketerr’s portfolio. My name is Nova, marketerr is my owner, and my role is to explain marketerr, marketerr’s resume, experience, skills, systems and this website through natural conversation. I’m not limited to answering questions about marketerr; you can also ask me about my own name, identity, role, purpose, capabilities and how I work.';
 if(i.purpose)return l==='hi'?'Mujhe ek fixed FAQ bot ki jagah conversational guide ke roop me design kiya gaya hai. Visitor jis tarah naturally question pooche, main available portfolio knowledge ko jodkar relevant answer banane ki koshish karti hoon.':'I’m designed as a conversational guide rather than a fixed FAQ bot. When a visitor asks naturally, I connect the relevant portfolio knowledge and compose an answer instead of requiring an exact predefined question.';
 if(i.capability)return l==='hi'?'Main marketerr ki identity, career, education, skills, projects, systems, resume, recruiter view, website structure aur apne role ke questions handle kar sakti hoon. English, Hindi aur Hinglish phrasing bhi samajhne ki koshish karti hoon.':'I can handle questions about marketerr’s identity, career, education, skills, projects, systems, resume, recruiter view, website structure and my own role. I also handle varied English, Hindi and Hinglish phrasing.';
 return null;
}
function princeAnswer(i,l){
 if(i.age)return l==='hi'?'marketerr 22 saal ke hain.':'marketerr is 22.';
 if(i.location)return l==='hi'?'marketerr Delhi, India me based hain.':'marketerr is based in Delhi, India.';
 if(i.contact)return l==='hi'?'marketerr se email demonicspirit888@gmail.com ya phone +91 88878 31825 par contact kiya ja sakta hai.':'marketerr can be contacted at demonicspirit888@gmail.com or +91 88878 31825.';
 if(i.education)return KNOW.education;
 if(i.experience){const intro=l==='hi'?'marketerr ka documented career kuch is tarah hai:':'marketerr’s documented career is:';return intro+' '+KNOW.experience.map(x=>x.company+' — '+x.role+' ('+x.period+'): '+x.detail).join(' ')}
 if(i.skills)return l==='hi'?'marketerr ke core skills E-commerce Operations, Google Sheets, Apps Script, JavaScript, HTML/CSS, APIs, SEO, Digital Marketing, AI Workflows aur Business Automation hain.':'marketerr’s core skills are E-commerce Operations, Google Sheets, Apps Script, JavaScript, HTML/CSS, APIs, SEO, Digital Marketing, AI Workflows and Business Automation.';
 if(i.prince)return l==='hi'?'marketerr Delhi-based professional hain jinka focus E-commerce Operations × Digital × Automation hai. Unka work real business operations ko spreadsheets, Apps Script, web technologies, SEO, digital work aur practical AI/software systems ke saath connect karta hai.':'marketerr is a Delhi-based professional focused on E-commerce Operations × Digital × Automation. marketerr’s work connects real business operations with spreadsheets, Apps Script, web technologies, SEO, digital work and practical AI/software systems.';
 return null;
}
function siteAnswer(i,l){
 const hi=l==='hi';
 if(i.howwork)return hi?'Kaam 6 steps me hota hai: Say hello, Understand, Scope and written quote, Build in stages, Verify and hand over, After launch. Poora process /how-i-work par hai. Brief /start-a-project se bhej sakte ho.':'Projects follow six steps: Say hello, Understand, Scope and written quote, Build in stages, Verify and hand over, and After launch. The full step-by-step process is at /how-i-work, and you can start with a brief at /start-a-project.';
 if(i.estimator)return hi?'/quote-estimator par service, size aur options choose karke ek indicative price range aur timing mil jaati hai. Aap uska PDF ya share-card image bana sakte ho (ye aapke browser me banta hai, naam/email nahi jaata). Final quote brief ke baad milta hai.':'The cost estimator at /quote-estimator gives an indicative price range and timing from the service, size and options you pick. You can save it as a PDF or a share-card image, which is built in your browser and carries no name or email. A final quote comes after a brief.';
 if(i.audit)return hi?'/free-audit par apni website ka free website aur SEO audit maang sakte ho.':'You can request a free website and SEO audit at /free-audit.';
 if(i.demo)return hi?'/demo-builder par apne brand ka free demo website dekh sakte ho.':'The free demo builder at /demo-builder lets you see a concept of your brand online before committing.';
 if(i.booking)return hi?'Free call /book par book karo.':'You can book a free call at /book.';
 if(i.feedback)return hi?'Pichhle clients apna feedback ek private link se bhejte hain. Feedback tabhi publish hota hai jab client permission tick kare.':'Past clients share feedback through a private link, and words are only published when the client ticks permission. If you worked together, ask for the link by email.';
 if(i.portal)return hi?'Har client ko ek private portal page milta hai jisme progress, milestones, files, invoices aur approve karne wali cheezein hoti hain. Link sirf us client ke saath share hota hai.':'Each client can get a private portal page showing progress, milestones, files, invoices and items to approve. The secret link is shared only with that client.';
 if(i.three)return hi?'/3d-elements page par CSS se bane detailed 3D models dikhte hain.':'The /3d-elements page shows detailed interactive 3D models drawn with plain CSS, with no 3D engine.';
 if(i.privacy)return hi?'Enquiry ke details sirf reply dene ke liye store hote hain. Analytics sirf aapki consent ke baad chalta hai. Poori jaankari /privacy par hai.':'Enquiry details are stored only to reply to you, and analytics runs only if you accept the cookie banner. Full details are at /privacy.';
 return null;
}
function systemAnswer(i,l){
 if(i.blog){const list=KNOW.blog.map((x,n)=>(n+1)+'. '+x.name+' — '+x.summary).join(' ');return l==='hi'?'Blog me 15 practical articles hain: '+list:'The Blog contains 15 practical articles: '+list;}
 if(i.multybyte)return l==='hi'?KNOW.systems[0].detail+' Isme SKU/product workflows, purchasing, vendor coordination, inventory aur warehouse-side execution bhi connected hain.':' '+KNOW.systems[0].detail+' It connects SKU/product workflows, purchasing, vendor coordination, inventory and warehouse-side execution.';
 if(i.insights)return l==='hi'?'Insights me automation reliability, e-commerce systems, search visibility aur AI portfolio UX jaise topics cover hote hain.': 'The Insights section covers automation reliability, e-commerce systems, search visibility and AI portfolio UX.';
 if(i.projects)return l==='hi'?'marketerr ke main portfolio builds hain: '+KNOW.projects.map(x=>x.name+' — '+x.detail).join(' '):'marketerr’s main portfolio builds are: '+KNOW.projects.map(x=>x.name+' — '+x.detail).join(' ');
 if(i.systems&&/what (does|has) prince (build|built|do)|what prince builds/.test(i.question)){const intro=l==='hi'?'marketerr ke builds ko ek hi theme connect karti hai: real work ko structured aur repeatable banana.':'A common thread connects marketerr’s builds: turning real work into structured, repeatable systems.';return intro+' '+KNOW.systems.map(x=>x.name+' — '+x.detail).join(' ')}

 if(i.doc)return KNOW.systems[4].detail;
 if(i.menu&&!/what (does|has|is) prince|focused on|currently building/.test(i.question))return KNOW.systems[3].detail;
 if(i.portfolio)return l==='hi'?'Ye website ek multi-page portfolio/resume system hai: Home, About, Experience, Systems, Skills, Recruiter, Resume, Nova aur Contact pages ke saath. Nova conversational layer hai aur detailed information dedicated pages par rakhi gayi hai.':'This website is a multi-page portfolio/resume system: Home, About, Experience, Systems, Skills, Recruiter, Resume, Nova and Contact pages. Nova is the conversational layer, while detailed information lives on dedicated pages.';
 if(i.systems){const intro=l==='hi'?'marketerr ke builds ko ek hi theme connect karti hai: real work ko structured aur repeatable banana.':'A common thread connects marketerr’s builds: turning real work into structured, repeatable systems.';return intro+' '+KNOW.systems.map(x=>x.name+' — '+x.detail).join(' ')}
 return null;
}
function contextAnswer(i,l){return l==='hi'?'Abhi tum '+(pageNames[page]||page)+' page par ho. Is page ka source '+(source[page]||'index.html')+' hai.':'You’re currently on the '+(pageNames[page]||page)+' page. Its source page is '+(source[page]||'index.html')+'.'}
function comparative(i,l){
 if(!i.compare)return null;
 if(has(i.question,['experience','skills']))return l==='hi'?'Experience batata hai marketerr ne real work me kya kiya; Skills batati hain ki un work ko perform karne ke liye kaun si capabilities use hoti hain. Portfolio dono ko systems ke through connect karta hai.':'Experience shows what marketerr has done in real work; Skills show the capabilities used to do that work. The portfolio connects both through the systems marketerr builds.';
 if(has(i.question,['multybyte','portfolio','resume']))return l==='hi'?'Multybyte ek work/automation system ka example hai; portfolio/resume poore professional profile ko present karne wala system hai. Ek business workflow solve karta hai, doosra marketerr ke work ko communicate karta hai.':'Multybyte is an example of a work/automation system; the portfolio/resume system presents the complete professional profile. One solves an operational workflow, while the other communicates marketerr’s work.';
 return null;
}
function elaborated(i,l){
 if(!i.more)return null;
 const last=session.filter(x=>x.role==='user').slice(-2)[0]?.text||'';const li=intent(last);const base=selfAnswer(li,l)||princeAnswer(li,l)||systemAnswer(li,l);
 if(base)return l==='hi'?base+' Agar tum chaho to main isi topic ko recruiter, technical ya simple language me bhi break down kar sakti hoon.':base+' I can also break this topic down in recruiter, technical or simple language.';
 return l==='hi'?'Haan. Pichhle context se related jo documented information mere paas hai usko jodkar answer kar sakti hoon—bas topic batao ya follow-up poochho.':'Yes. I can build on the documented information in the previous context. Ask the follow-up naturally and I’ll connect it to the relevant part of the portfolio.';
}
function general(s,l){
 if(/what is ai|artificial intelligence|ai kya/.test(s))return l==='hi'?'AI aise software systems ko kehte hain jo language, patterns, decisions ya generation jaise tasks perform kar sakte hain.':'AI refers to software systems that can perform tasks such as language understanding, pattern recognition, decision support or generation.';
 if(/what is seo|define seo|seo kya/.test(s))return l==='hi'?'SEO ka matlab Search Engine Optimization hai—website ko search engines ke liye understandable, crawlable aur useful banana.':'SEO means Search Engine Optimization: making a website understandable, crawlable and useful for search engines.';
 if(/what is javascript|javascript kya/.test(s))return l==='hi'?'JavaScript website me logic, interaction aur dynamic behavior handle karta hai.':'JavaScript handles logic, interaction and dynamic behavior in websites.';
 if(/what is api|define api|api kya/.test(s))return l==='hi'?'API ek defined interface hai jisse software systems data exchange ya actions trigger kar sakte hain.':'An API is a defined interface that lets software systems exchange data or trigger actions.';
 return null;
}
function safeUnknown(i,l){
 const privateQ=has(i.question,['salary','income','girlfriend','relationship','home address','address','password','private']);
 if(privateQ)return l==='hi'?'Ye detail marketerr ke public portfolio knowledge me documented nahi hai, isliye main guess ya expose nahi karungi.':'That detail is not part of marketerr’s public portfolio knowledge, so I won’t guess or expose it.';
 return l==='hi'?'Main question ka intent samajh rahi hoon, lekin is specific fact ka reliable source mere portfolio knowledge me nahi hai. Main guess karne ke bajay sirf documented information use karungi.':'I understand the intent of the question, but that specific fact is not in my verified portfolio knowledge. I’d rather avoid inventing an answer and stick to documented information.';
}
function answer(q){
 const i=intent(q),l=language(q);const c=calc(q);if(c)return c;
 let a=selfAnswer(i,l)||elaborated(i,l)||comparative(i,l)||siteAnswer(i,l)||princeAnswer(i,l)||systemAnswer(i,l);
 if(!a&&i.context)a=contextAnswer(i,l);
 if(!a&&i.recruiter)a=l==='hi'?'Recruiter view experience, core skills, selected systems, education aur direct contact ko quickly scan karne ke liye focused hai.':'Recruiter view is focused on quickly scanning experience, core skills, selected systems, education and direct contact.';
 if(!a&&i.resume)a=l==='hi'?'Resume page ATS-friendly information, recruiter view aur detailed resume presentation ko separate karta hai.':'The resume page separates ATS-friendly information, recruiter presentation and the detailed resume view.';
 if(!a&&i.why&&has(i.question,['prince','portfolio','website']))a=l==='hi'?'Portfolio ko deliberately layered rakha gaya hai: quick recruiter signal alag, detailed systems alag, aur Nova conversational exploration ke liye.':'The portfolio is deliberately layered: quick recruiter signal, detailed systems, and Nova for conversational exploration.';
 if(!a)a=general(i.question,l);
 if(!a)a=safeUnknown(i,l);
 save('user',q);save('bot',a);return a;
}
function add(t,type){const d=document.createElement('div');d.className='bot-msg '+type;d.textContent=t;messages.appendChild(d);messages.scrollTop=messages.scrollHeight}
session.slice(-8).forEach(m=>add(m.text,m.role==='bot'?'bot':'user'));
form.addEventListener('submit',e=>{const q=input.value.trim();if(!q)return;e.preventDefault();e.stopImmediatePropagation();add(q,'user');input.value='';setTimeout(()=>add(answer(q),'bot'),reduce?25:90)},true);
const chat=document.getElementById('botChat');if(chat&&!chat.querySelector('.nova-modebar')){const bar=document.createElement('div');bar.className='nova-modebar';bar.innerHTML='<button data-q="Explain marketerr like a recruiter">RECRUITER</button><button data-q="Explain marketerr technically">TECHNICAL</button><button data-q="Explain the business value of marketerr’s work">BUSINESS</button><button data-q="What section am I on?">CONTEXT</button>';chat.querySelector('.bot-chat-body')?.prepend(bar);bar.addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;input.value=b.dataset.q;form.requestSubmit()})}
document.querySelectorAll('[data-ask-nova]').forEach(b=>b.addEventListener('click',()=>{const q=b.dataset.askNova||b.textContent.trim();document.getElementById('botOrb')?.click();setTimeout(()=>{input.value=q;form.requestSubmit()},220)}));
window.NovaAI={answer,knowledge:KNOW,version:'5.0-local-domain-cognitive'};
})();

/* ===== NOVA 2.0 PROGRESSIVE UI ===== */
(()=>{const form=document.getElementById('botForm'),input=document.getElementById('botInput'),chat=document.getElementById('botChat');if(!form||!input||!chat)return;const body=chat.querySelector('.bot-chat-body');if(body&&!body.querySelector('.nova-context-strip')){const strip=document.createElement('div');strip.className='nova-context-strip';strip.innerHTML='<span>CONTEXT</span><b>'+(document.body.dataset.page||'portfolio').toUpperCase()+'</b><i>LOCAL MODE</i>';body.prepend(strip)}if(body&&!body.querySelector('.nova-suggest-plus')){const s=document.createElement('div');s.className='nova-suggest-plus';s.innerHTML='<button data-nq="Summarize this page">Summarize page</button><button data-nq="Explain this technically">Technical</button><button data-nq="Explain this like a recruiter">Recruiter</button>';body.appendChild(s);s.addEventListener('click',e=>{const b=e.target.closest('[data-nq]');if(!b)return;input.value=b.dataset.nq;form.requestSubmit()})}if(!chat.querySelector('.nova-voice')&&('SpeechRecognition' in window||'webkitSpeechRecognition' in window)){const b=document.createElement('button');b.type='button';b.className='nova-voice';b.title='Voice input';b.setAttribute('aria-label','Use voice input');b.textContent='◉';form.insertBefore(b,form.querySelector('button'));b.addEventListener('click',()=>{const R=window.SpeechRecognition||window.webkitSpeechRecognition;const rec=new R();rec.lang=(navigator.language||'en-IN').toLowerCase().startsWith('hi')?'hi-IN':'en-IN';rec.interimResults=false;rec.maxAlternatives=1;b.classList.add('listening');rec.onresult=e=>{input.value=e.results[0][0].transcript;input.focus()};rec.onend=()=>b.classList.remove('listening');rec.onerror=()=>b.classList.remove('listening');rec.start()})}})();

/* Mobile inner-page navigation: same 3-line menu behavior as the homepage */
(function(){
  function initInnerMenu(){
    const menu=document.querySelector('.inner-menu');
    const nav=document.querySelector('.inner-nav');
    if(!menu||!nav||menu.dataset.bound==='1') return;
    menu.dataset.bound='1';
    menu.addEventListener('click',function(){
      const open=nav.classList.toggle('open');
      menu.classList.toggle('open',open);
      menu.setAttribute('aria-expanded',open?'true':'false');
      menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');
    });
    nav.addEventListener('click',function(e){
      if(e.target.closest('a')){
        nav.classList.remove('open');
        menu.classList.remove('open');
        menu.setAttribute('aria-expanded','false');
        menu.setAttribute('aria-label','Open navigation');
      }
    });
    document.addEventListener('click',function(e){
      if(!nav.contains(e.target)&&!(e.target.closest&&e.target.closest(".inner-menu"))){
        nav.classList.remove('open');
        menu.classList.remove('open');
        menu.setAttribute('aria-expanded','false');
        menu.setAttribute('aria-label','Open navigation');
      }
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',initInnerMenu,{once:true});
  else initInnerMenu();
})();
