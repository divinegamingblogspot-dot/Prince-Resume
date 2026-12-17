(()=>{"use strict";if(window.__novaExpressiveLayer)return;window.__novaExpressiveLayer=!0;const r=document.getElementById("pageBot"),m=document.getElementById("botOrb"),u=document.getElementById("botChat"),s=document.getElementById("botMessages"),T=document.getElementById("botForm"),E=document.getElementById("botInput");if(!r||!m||!s)return;const L=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=document.createElement("style");l.id="nova-expressive-style",l.textContent=`
    /* Expressive states \u2014 intentionally scoped to #pageBot */
    #pageBot.nova-expressive{--nova-expression-duration:${L?"0s":"280ms"}}
    #pageBot .bot-character{transform-origin:50% 82%;transition:transform var(--nova-expression-duration) cubic-bezier(.22,1,.36,1),filter var(--nova-expression-duration) ease}
    #pageBot .bot-head{transform-origin:50% 70%;transition:transform var(--nova-expression-duration) cubic-bezier(.22,1,.36,1)}
    #pageBot .bot-eye{transition:transform 120ms ease,opacity 180ms ease}
    #pageBot .bot-mouth{transition:transform 180ms ease,width 180ms ease,height 180ms ease,border-radius 180ms ease}
    #pageBot .bot-blush{transition:opacity 180ms ease,transform 180ms ease}
    #pageBot .bot-arm{transform-origin:50% 8%;transition:transform 260ms cubic-bezier(.22,1,.36,1)}
    #pageBot .bot-reaction{transition:opacity .2s ease,transform .25s ease}

    /* Idle */
    #pageBot[data-expression="idle"] .bot-character{animation:novaIdleFloat 4.2s ease-in-out infinite}
    /* Listening */
    #pageBot[data-expression="listening"] .bot-head{transform:rotate(-4deg) translateY(-2px)}
    #pageBot[data-expression="listening"] .bot-eye{transform:scaleY(1.08)!important}
    #pageBot[data-expression="listening"] .bot-arm.left{transform:rotate(-7deg) translateY(-3px)}
    /* Thinking */
    #pageBot[data-expression="thinking"] .bot-head{transform:rotate(3deg) translateY(-2px)}
    #pageBot[data-expression="thinking"] .bot-eye{transform:translateY(-1px) scaleY(.82)!important}
    #pageBot[data-expression="thinking"] .bot-mouth{width:9px!important;height:9px!important;border-radius:50%!important;transform:translateY(1px)}
    #pageBot[data-expression="thinking"] .bot-character{filter:saturate(.92) brightness(1.04)}
    /* Speaking */
    #pageBot[data-expression="speaking"] .bot-mouth{width:13px!important;height:7px!important;border-radius:0 0 12px 12px!important;animation:novaTalk 180ms ease-in-out infinite alternate}
    #pageBot[data-expression="speaking"] .bot-head{transform:translateY(-1px)}
    /* Happy */
    #pageBot[data-expression="happy"] .bot-mouth{width:13px!important;height:7px!important;border-radius:0 0 14px 14px!important}
    #pageBot[data-expression="happy"] .bot-blush{opacity:.9!important}
    /* Excited */
    #pageBot[data-expression="excited"] .bot-character{transform:translateY(-5px) scale(1.015);filter:brightness(1.08) saturate(1.1)}
    #pageBot[data-expression="excited"] .bot-arm.left{transform:rotate(-18deg) translateY(-4px)}
    #pageBot[data-expression="excited"] .bot-arm.right{transform:rotate(18deg) translateY(-4px)}
    /* Surprised */
    #pageBot[data-expression="surprised"] .bot-eye{transform:scale(1.12)!important}
    #pageBot[data-expression="surprised"] .bot-mouth{width:9px!important;height:12px!important;border-radius:50%!important}
    /* Love */
    #pageBot[data-expression="love"] .bot-character{filter:saturate(1.16) brightness(1.04)}
    #pageBot[data-expression="love"] .bot-blush{opacity:1!important;transform:scale(1.25)}
    /* Confused / concerned */
    #pageBot[data-expression="confused"] .bot-head{transform:rotate(4deg)}
    #pageBot[data-expression="confused"] .bot-mouth{transform:translateX(2px)}
    #pageBot[data-expression="concerned"] .bot-head{transform:rotate(-2deg) translateY(1px)}
    #pageBot[data-expression="concerned"] .bot-character{filter:saturate(.82)}
    /* Wink */
    #pageBot[data-expression="wink"] .bot-eye.right{transform:scaleY(.12)!important}
    #pageBot[data-expression="wink"] .bot-mouth{width:13px!important;height:6px!important;border-radius:0 0 12px 12px!important}

    .nova-think-panel{display:flex;align-items:center;gap:10px;margin:4px 0 9px;padding:9px 11px;border:1px solid rgba(106,166,255,.14);border-radius:10px;background:linear-gradient(135deg,rgba(106,166,255,.045),rgba(139,124,255,.055));color:#9da5b0;font:600 9px/1.4 Inter,system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;opacity:0;transform:translateY(5px);transition:opacity .18s ease,transform .18s ease}
    .nova-think-panel.show{opacity:1;transform:none}
    .nova-think-orbit{position:relative;width:22px;height:22px;flex:0 0 22px;border:1px solid rgba(106,166,255,.32);border-radius:50%}
    .nova-think-orbit:before,.nova-think-orbit:after{content:"";position:absolute;inset:5px;border:1px solid rgba(32,230,213,.42);border-radius:50%;animation:novaThinkSpin 1.5s linear infinite}
    .nova-think-orbit:after{inset:8px;border-color:rgba(184,108,255,.6);animation-duration:1s;animation-direction:reverse}
    .nova-think-copy{min-width:0}
    .nova-think-title{display:block;color:#dce2e9;font-size:9px}
    .nova-think-sub{display:block;margin-top:2px;color:#7e8793;font-size:8px;text-transform:none;letter-spacing:0}
    .nova-expression-badge{position:absolute;right:10px;bottom:8px;padding:3px 6px;border:1px solid rgba(106,166,255,.14);border-radius:999px;background:rgba(7,9,13,.72);color:#727b87;font:700 7px Inter,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;pointer-events:none;opacity:0;transition:opacity .2s ease}
    #pageBot.nova-open .nova-expression-badge{opacity:.72}
    @keyframes novaIdleFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
    @keyframes novaTalk{from{transform:scaleY(.75)}to{transform:scaleY(1.15)}}
    @keyframes novaThinkSpin{to{transform:rotate(360deg)}}
    @media(prefers-reduced-motion:reduce){
      #pageBot .bot-character,#pageBot .bot-head,#pageBot .bot-eye,#pageBot .bot-mouth,#pageBot .bot-blush,#pageBot .bot-arm,.nova-think-panel{animation:none!important;transition:none!important}
    }
  `,document.head.appendChild(l),r.classList.add("nova-expressive");const o=document.createElement("div");o.className="nova-think-panel",o.setAttribute("aria-live","polite"),o.setAttribute("aria-hidden","true"),o.innerHTML='<span class="nova-think-orbit" aria-hidden="true"></span><span class="nova-think-copy"><b class="nova-think-title">Nova is thinking\u2026</b><small class="nova-think-sub">Understanding your request</small></span>';const c=u?.querySelector(".bot-chat-input");c?c.parentNode.insertBefore(o,c):u?.appendChild(o);const i=document.createElement("span");i.className="nova-expression-badge",i.textContent="IDLE",m.appendChild(i);const g={idle:"Idle",listening:"Listening",thinking:"Thinking",speaking:"Speaking",happy:"Happy",excited:"Excited",surprised:"Surprised",love:"Warm",confused:"Curious",concerned:"Concerned",wink:"Playful"};let b=0,p=0,h=s.querySelectorAll(".bot-msg.bot").length,a=function(t,e){const n=g[t]?t:"idle";r.dataset.expression=n,r.dataset.mood=n,i.textContent=g[n].toUpperCase(),clearTimeout(b),e&&(b=setTimeout(()=>a("idle"),e))};function x(){clearTimeout(p),o.classList.add("show"),o.setAttribute("aria-hidden","false"),a("thinking");const t=o.querySelector(".nova-think-title"),e=o.querySelector(".nova-think-sub"),n=[["Nova is thinking\u2026","Understanding your request"],["Nova is thinking\u2026","Checking relevant context"],["Nova is thinking\u2026","Preparing a response"]];let d=0;t.textContent=n[0][0],e.textContent=n[0][1];const w=()=>{o.classList.contains("show")&&(d=(d+1)%n.length,t.textContent=n[d][0],e.textContent=n[d][1],p=setTimeout(w,520))};p=setTimeout(w,520)}function f(){clearTimeout(p),o.classList.remove("show"),o.setAttribute("aria-hidden","true")}function v(t){const e=String(t||"").toLowerCase();return/love|beautiful|cute|amazing|thank|thanks|good job|proud/.test(e)?"love":/wow|really|seriously|crazy|awesome|damn/.test(e)?"excited":/help|problem|broken|error|wrong|issue|fix/.test(e)?"concerned":/why|how|explain|difference|what if/.test(e)?"curious":/who are you|who is nova|introduce|your identity/.test(e)?"happy":"listening"}const C=a;a=(t,e)=>{t==="curious"&&(t="confused"),C(t,e)},T?.addEventListener("submit",()=>{const t=E?.value?.trim();t&&(a(v(t)),window.setTimeout(x,70))},!0),s.addEventListener("click",t=>{const e=t.target.closest("[data-bot-q]");e&&(a(v(e.dataset.botQ)),window.setTimeout(x,70))},!0),new MutationObserver(()=>{const t=s.querySelectorAll(".bot-msg.bot");if(t.length>h){h=t.length,f(),a("speaking");const e=t[t.length-1].textContent||"";/still learning|try asking|not sure|can't help/i.test(e)?a("confused",900):a(/love|thank|glad|happy/i.test(e)?"happy":"speaking",900)}}).observe(s,{childList:!0});const y=()=>{r.classList.contains("nova-open")?(!r.dataset.expression||r.dataset.expression==="idle")&&a("happy",900):(f(),a("idle"))};new MutationObserver(y).observe(r,{attributes:!0,attributeFilter:["class"]}),y(),document.addEventListener("click",t=>{if(t.target.closest("#pageBot"))return;const e=t.target.closest("a,button,.system-card,.job-card,.range-card,.skill,.process-card,.training-card");if(!e)return;const n=(e.innerText||e.getAttribute("aria-label")||"").toLowerCase();/contact|email|hire/.test(n)?a("happy",1100):/resume|download/.test(n)?a("excited",900):a("curious",750)},{passive:!0});let k=0;const B=()=>{clearTimeout(k),k=setTimeout(()=>{r.classList.contains("nova-open")?!o.classList.contains("show")&&r.dataset.expression!=="speaking"&&a("idle"):a("idle")},3200)};["pointermove","pointerdown","touchstart"].forEach(t=>document.addEventListener(t,B,{passive:!0})),B()})();
