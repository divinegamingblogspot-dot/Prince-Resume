/* marketerr: Nova assistant for pages that do not load script.js. Same code as the Nova blocks in script.js, kept standalone. */
/* ===== NOVA AI ASSISTANT ===== */
(()=> {
  const root=document.getElementById('pageBot'),orb=document.getElementById('botOrb'),chat=document.getElementById('botChat'),close=document.getElementById('botClose'),reaction=document.getElementById('botReaction'),messages=document.getElementById('botMessages'),form=document.getElementById('botForm'),input=document.getElementById('botInput');
  if(!root||!orb) return;
  const moods=['happy','wink','surprised','love'];
  const reactions=['Ooo, nice choice ✦','I saw that click!','Hehe, exploring?','Good eye 👀','That part matters.','Boop! ✨','Okayyy, I like that.'];
  let reactionTimer;
  function mood(m,txt){
    root.dataset.mood=m||'happy';
    if(txt){reaction.textContent=txt;reaction.classList.add('show');clearTimeout(reactionTimer);reactionTimer=setTimeout(()=>reaction.classList.remove('show'),2300);}
  }
  function toggle(open){
    root.classList.toggle('nova-open',open);
    chat.classList.toggle('open',open);
    chat.setAttribute('aria-hidden',String(!open));
    orb.setAttribute('aria-expanded',String(open));
    if(open){
      mood('happy','Ask me about marketerr ✦');
      setTimeout(()=>input?.focus(),180);
    }else{
      root.classList.remove('walking');
    }
  }
  orb.addEventListener('click',()=>toggle(!chat.classList.contains('open')));
  close?.addEventListener('click',()=>toggle(false));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
  document.addEventListener('click',e=>{
    if(e.target.closest('#pageBot')) return;
    const el=e.target.closest('a,button,.system-card,.job-card,.range-card,.skill,.process-card,.training-card');
    if(!el) return;
    const label=(el.innerText||el.getAttribute('aria-label')||'that').replace(/\s+/g,' ').trim().slice(0,42);
    mood(moods[Math.floor(Math.random()*moods.length)],reactions[Math.floor(Math.random()*reactions.length)]+' · '+label);
  });
  let lastX=innerWidth*.75,lastY=innerHeight*.8;
  document.addEventListener('pointermove',e=>{
    lastX=e.clientX;lastY=e.clientY;
    const r=orb.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height*.4);
    if(Math.abs(dx)<260&&Math.abs(dy)<230){
      const eyes=root.querySelectorAll('.bot-eye');
      eyes.forEach(eye=>{const lim=2.2;eye.style.transform='translate('+Math.max(-lim,Math.min(lim,dx/70))+'px,'+Math.max(-lim,Math.min(lim,dy/80))+'px)'});
    }
  });
  const replies=[
    [/who is prince|about prince|tell me about prince/i,'marketerr is 22 and based in Delhi, India. marketerr works at the intersection of e-commerce operations, digital work, automation and practical software.'],
    [/name|full name/i,'marketerr’s name is marketerr.'],
    [/age|how old/i,'marketerr is 22 years old.'],
    [/where.*(from|live)|location|delhi/i,'marketerr is based in Delhi, India.'],
    [/why|purpose|motivation|what drives/i,'marketerr likes building useful things that solve real problems. marketerr moved toward Delhi for personal and career reasons and has focused on turning business work into better systems, automation and digital workflows.'],
    [/experience|work|job|career/i,'marketerr has worked across e-commerce operations, management, telesales, orders and inventory — including Multybyte, Crafts Banaras, Paraxion and Unique Threads.'],
    [/multybyte|current job|current work/i,'At Multybyte, marketerr works around wholesale e-commerce operations, product and SKU data, inventory, purchasing coordination, vendor workflows, warehouse coordination, packing/dispatch and website/data issues.'],
    [/crafts|banaras/i,'At Crafts Banaras, marketerr handled e-commerce management, daily operations, team coordination, customer service, digital marketing, social media, orders, inventory and website work.'],
    [/education|bhu|degree|study|college|school/i,'marketerr studied BA (Hons.) Economics at BHU and completed Class 12 in Commerce. marketerr’s CUET Reasoning percentile was 99.43%. marketerr also completed training in SEO, website building and social media marketing.'],
    [/skill|stack|technology|tech|know/i,'marketerr’s toolkit includes Google Sheets, Google Apps Script, JavaScript, HTML/CSS, APIs, SEO, social media marketing, e-commerce operations, inventory, fulfillment, website management, AI workflows and business automation.'],
    [/project|system|build|portfolio/i,'marketerr’s main systems include Multybyte automation, EyeNav → Doc, the private ME N U companion, and this portfolio/resume website.'],
    [/multybyte.*automation|automation|sheet|apps script/i,'marketerr builds practical automation with Google Sheets, Apps Script, JavaScript and APIs — especially for product, image, purchasing, inventory and vendor workflows.'],
    [/eyenav|doc|voice|android/i,'EyeNav evolved into Doc, an Android voice-assistant experiment focused on voice commands and hands-free interaction.'],
    [/me n u|relationship companion|spreadsheet/i,'ME N U is a private relationship companion system marketerr built as a zero-cost personal project, with memories, tasks, coins, questions and an AI-style assistant.'],
    [/ai|artificial intelligence|assistant|nova/i,'marketerr is interested in practical AI and software experiments. Nova is the portfolio assistant built to explain marketerr’s work, personality, skills, projects and background.'],
    [/like|likes|favorite|hobby|interests|enjoy/i,'marketerr likes technology, automation, AI experiments, building websites and useful systems, gaming, bikes and creative digital projects. marketerr also enjoys Brawl Stars, Mortal Kombat and exploring games and anime-style entertainment.'],
    [/bike|gt650|royal enfield/i,'One of marketerr’s bike goals is a Royal Enfield GT 650. marketerr has tied that goal to growing marketerr’s monthly income and savings.'],
    [/gaming|game|games/i,'marketerr plays games including Brawl Stars and Mortal Kombat, and has also played Genshin Impact.'],
    [/relationship|girlfriend|love|partner/i,'marketerr values close relationships and has built personal digital projects around memories, tasks and shared experiences. Nova keeps personal relationship details intentionally general rather than exposing private conversations.'],
    [/personality|kind of person|character/i,'marketerr tends to be hands-on, ambitious and systems-focused. marketerr likes turning an idea into something working instead of stopping at a concept.'],
    [/contact|email|hire|reach/i,'You can reach marketerr at demonicspirit888@gmail.com or use the Contact section.'],
    [/hello|hi|hey|hii/i,'Heyyy ✦ I’m Nova. Ask me about marketerr, what marketerr likes, what marketerr builds, marketerr’s work, education, skills, projects or goals.']
  ];
  function answer(q){
    const raw=String(q||'').trim();
    if(/^(?:hi|hello|hey|hii|heyy)\\s+nova[?!., ]*$/i.test(raw)) return 'Hey! I’m Nova ✦ My name is Nova, I’m the AI assistant built into marketerr’s portfolio, and I’m here with you. You can talk to me directly — ask about me, what I can do, how I work, or anything about marketerr’s portfolio.';
    const s=raw.toLowerCase().replace(/marketerr/g,'prince').replace(/^(?:and|also|okay|ok|so|hey|hi|hello)\\s+/i,'').replace(/\\s+/g,' ').trim();
    // Nova self-identity must be checked before marketerr/topic rules.
    if(/^(?:who are you|who r u|what are you|what is your identity|what's your identity|whats your identity|tell me about yourself|introduce yourself|about yourself|who is nova|who's nova|whos nova|what is nova|nova identity|nova kaun|nova kon|nova kya|tum kaun ho|tum kon ho|aap kaun ho|aap kon ho|tumhara naam kya hai|tumhari identity kya hai|tumhara role kya hai)(?:\\s+nova)?[?!., ]*$/i.test(s)){
      return 'I’m Nova — the AI assistant built into marketerr’s portfolio. My name is Nova, and my role is to help visitors understand marketerr, marketerr’s resume, experience, skills, systems, projects and this website through conversation. You can also ask me about my own identity, purpose, capabilities and how I work.';
    }
    if(/^(are you an ai|are you real|are you a bot|are you conscious|are you sentient)$/i.test(s)){
      return 'I’m Nova, an AI software assistant inside marketerr’s portfolio. I’m not a biological or sentient being and I don’t have private feelings or a human inner experience, but I maintain a consistent identity and conversational context.';
    }
    for(const [re,ans] of replies) if(re.test(q)) return ans;
    return 'I’m still learning that one 😅 Try asking about marketerr’s experience, skills, projects, automation, AI, education or contact details.';
  }
  function addMsg(textValue,type){
    const div=document.createElement('div');div.className='bot-msg '+type;div.textContent=textValue;messages.appendChild(div);messages.scrollTop=messages.scrollHeight;
  }
  function ask(q){
    if(!q.trim())return;
    addMsg(q.trim(),'user');mood(q.length>28?'surprised':'happy');
    setTimeout(()=>{const directNovaGreeting=/^(?:hi|hello|hey|hii|heyy)\\s+nova[?!., ]*$/i.test(String(q||'').trim());const novaReply=directNovaGreeting?'Hey! I’m Nova ✦ My name is Nova, and I’m the AI assistant built into marketerr’s portfolio. I’m here with you — you can talk to me directly, ask about me, what I can do, how I work, or anything about marketerr’s portfolio.':(window.NovaAI&&typeof window.NovaAI.answer==='function'?window.NovaAI.answer(q):answer(q));addMsg(novaReply,'bot');mood(['happy','wink','love'][Math.floor(Math.random()*3)],'There you go ✦')},350);
  }
  form?.addEventListener('submit',e=>{e.preventDefault();const q=input.value;input.value='';ask(q)});
  messages?.addEventListener('click',e=>{const b=e.target.closest('[data-bot-q]');if(b)ask(b.dataset.botQ)});
  let scrollTimer,lastLeft=-99;
  function positionNova(){
    const max=document.documentElement.scrollHeight-innerHeight;
    const p=max>0?Math.max(0,Math.min(1,scrollY/max)):0;
    const edge=24,botWidth=104;
    /* the chat always opens on her left, so she never walks closer to the left edge than the chat is wide */
    const maxX=innerWidth-botWidth-edge,minX=innerWidth>700?Math.min(maxX,350+92+16):edge;
    const x=minX+(maxX-minX)*(1-p);
    const left=Math.round(Math.max(8,x));
    if(Math.abs(left-lastLeft)<3)return p;
    lastLeft=left;
    root.style.right='auto';
    root.style.left=left+'px';
    root.style.transition='left .7s cubic-bezier(.22,.7,.2,1)';
    root.classList.toggle('nova-at-bottom',p>=.5);
    root.classList.toggle('nova-at-top',p<.5);
    return p;
  }
  /* she walks to her new place once scrolling rests: moving her on every step made the whole page recalculate */
  let atEnd=false;
  window.addEventListener('scroll',()=>{
    clearTimeout(scrollTimer);scrollTimer=setTimeout(()=>{
      const before=lastLeft,p=positionNova();
      if(lastLeft!==before){root.classList.add('walking');setTimeout(()=>root.classList.remove('walking'),700);}
      const end=p>.93;if(end&&!atEnd)mood('happy','We made it to the end! ✦');atEnd=end;
    },140);
  },{passive:true});
  window.addEventListener('resize',positionNova,{passive:true});
  positionNova();
  setTimeout(()=>mood('happy','Hi! I’m Nova ✦'),1200);
})();

/* ===== NOVA GENERIC KNOWLEDGE + REASONING LAYER ===== */
(()=> {
  const root=document.getElementById('pageBot'), messages=document.getElementById('botMessages');
  if(!root||!messages) return;
  const form=document.getElementById('botForm'), input=document.getElementById('botInput');
  const generic=[
    [/what is ai|what is artificial intelligence/i,'AI (artificial intelligence) is software designed to perform tasks that normally require human-like capabilities such as pattern recognition, language understanding, prediction or decision support.'],
    [/what is machine learning|define machine learning/i,'Machine learning is a branch of AI where systems learn patterns from data rather than being explicitly programmed with every rule.'],
    [/what is javascript|what is html|what is css/i,'JavaScript adds behavior and logic to web pages; HTML structures content; CSS controls presentation and layout.'],
    [/what is api|define api/i,'An API is a defined way for software systems to communicate, request data or trigger actions from another system.'],
    [/what is seo|define seo/i,'SEO means search engine optimization: improving a website so search engines can understand, index and surface its useful content.'],
    [/what is a database|define database/i,'A database is an organized system for storing and retrieving structured information efficiently.'],
    [/capital of india|capital of india/i,'New Delhi is the capital of India.'],
    [/largest planet/i,'Jupiter is the largest planet in our Solar System.'],
    [/red planet/i,'Mars is commonly called the Red Planet because iron minerals on its surface give it a reddish appearance.'],
    [/how many continents/i,'There are seven commonly recognized continents: Africa, Antarctica, Asia, Europe, North America, South America and Australia.'],
    [/speed of light/i,'The speed of light in vacuum is approximately 299,792,458 metres per second.'],
    [/water.*boil|boiling point/i,'At standard atmospheric pressure, water boils at 100°C (212°F). Boiling temperature changes with pressure and altitude.'],
    [/photosynthesis/i,'Photosynthesis is the process by which plants, algae and some microorganisms use light energy to convert carbon dioxide and water into chemical energy, releasing oxygen in the process.'],
    [/difference.*ram.*storage|ram vs storage/i,'RAM is fast working memory used while programs run; storage such as SSDs keeps data persistently when the device is powered off.'],
    [/what is iq|meaning of iq/i,'IQ stands for intelligence quotient. Traditional IQ tests measure selected reasoning and problem-solving abilities; they do not capture every aspect of intelligence or human capability.'],
    [/prime number/i,'A prime number is a whole number greater than 1 that has exactly two positive divisors: 1 and itself.'],
    [/gravity/i,'Gravity is the attractive interaction associated with mass and energy. Near Earth’s surface it gives objects an acceleration of about 9.8 m/s² downward.'],
    [/why is sky blue/i,'Earth’s sky appears blue mainly because air molecules scatter shorter blue wavelengths of sunlight more strongly than longer red wavelengths.'],
    [/difference.*http.*https|http vs https/i,'HTTPS is HTTP protected by TLS encryption and authentication, helping protect data in transit between a browser and server.']
  ];
  const original=window.__novaOriginalAnswer;
  function genericAnswer(q){
    for(const [re,ans] of generic) if(re.test(q)) return ans;
    const m=q.match(/(?:what is|calculate|solve|how much is)\s+(-?\d+(?:\.\d+)?)\s*([+\-*x×÷/])\s*(-?\d+(?:\.\d+)?)/i);
    if(m){
      const a=Number(m[1]),b=Number(m[3]),op=m[2];
      let v=null;
      if(op==='+')v=a+b; else if(op==='-')v=a-b; else if(op==='*'||op.toLowerCase()==='x'||op==='×')v=a*b; else if(op==='/'||op==='÷')v=b===0?null:a/b;
      if(v!==null) return 'The answer is '+v+'.';
      return 'Division by zero is undefined.';
    }
    return null;
  }
  function princeContext(q){
    if(!/prince|dixit/i.test(q)) return '';
    return ' If you mean marketerr specifically, I can also connect the answer to marketerr’s work, skills, projects or portfolio.';
  }
  function enhance(){
    const originalForm=form; if(!originalForm)return;
    originalForm.addEventListener('submit',e=>{
      const q=input?.value?.trim(); if(!q)return;
      const ans=genericAnswer(q);
      if(!ans)return;
      e.preventDefault();
      const oldInput=input.value; input.value='';
      const u=document.createElement('div');u.className='bot-msg user';u.textContent=oldInput;messages.appendChild(u);
      setTimeout(()=>{const b=document.createElement('div');b.className='bot-msg bot';b.textContent=ans+princeContext(q);messages.appendChild(b);messages.scrollTop=messages.scrollHeight;},220);
    },true);
  }
  enhance();
})();
