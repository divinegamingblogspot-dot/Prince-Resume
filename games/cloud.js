/* Player accounts and cloud save for Aiko's Quest (Supabase Auth + save_game()).
   Uses its own session key, so signing in here never touches the admin sign-in.
   The panel stays hidden until supabase/player-accounts.sql has been run. */
(function(){'use strict';
var GAME='aikos-quest',KEY='mk:w3:quest',META='mk:cloud:meta',BACK='mk:w3:quest:backup';
var sb=null,user=null,box=null,running=false,busy=false,blocked=false,timer=0,ready=null,flight=null;
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function meta(){try{return JSON.parse(get(META))||{}}catch(e){return {}}}
function parse(s){try{var o=JSON.parse(s);return o&&typeof o==='object'?o:null}catch(e){return null}}
function canon(o){return Array.isArray(o)?'['+o.map(canon).join()+']':o&&typeof o==='object'?'{'+Object.keys(o).sort().map(function(k){return JSON.stringify(k)+':'+canon(o[k])}).join()+'}':JSON.stringify(o)}
function hash(o){var s=canon(o),h=5381,i=s.length;while(i)h=(h*33^s.charCodeAt(--i))>>>0;return h}
function h(tag,attrs){var e=document.createElement(tag),a=attrs||{},i;for(i in a){if(i==='text')e.textContent=a[i];else if(i.slice(0,2)==='on')e[i]=a[i];else e.setAttribute(i,a[i])}for(i=2;i<arguments.length;i++)if(arguments[i])e.append(arguments[i]);return e}
function script(src){return new Promise(function(ok,no){var s=h('script',{src:src});s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function client(){
  if(ready)return ready;
  var cfg=window.MARKETERR_SUPABASE;
  ready=(window.supabase?Promise.resolve():script('/vendor/supabase.js')).then(function(){
    sb=window.supabase.createClient(cfg.url,cfg.anonKey,{auth:{storageKey:'mk:player-auth',detectSessionInUrl:true,persistSession:true}});
    /* is the database ready? a missing table answers PGRST205 or 42P01 */
    return sb.from('game_saves').select('rev').limit(1).then(function(r){var c=r.error&&r.error.code;if(c==='PGRST205'||c==='42P01')throw new Error('off')});
  }).then(function(){return sb.auth.getSession()}).then(function(r){user=r.data.session&&r.data.session.user;
    sb.auth.onAuthStateChange(function(ev,s){var u=s&&s.user,was=user&&user.id;user=u||null;if((u&&u.id)!==was)setTimeout(function(){blocked=false;panel();if(user&&!running)sync()},0)});
  });
  return ready;
}
function status(t){var s=box&&box.querySelector('.g-cloud-status');if(s)s.textContent=t}
function write(row,m){
  var cur=get(KEY);if(cur&&hash(parse(cur))!==hash(row.data))put(BACK,cur);
  put(KEY,JSON.stringify(row.data));m.uid=user.id;m.rev=row.rev;m.hash=hash(row.data);m.at=row.updated_at;put(META,JSON.stringify(m));
}
function push(data,base){
  return sb.rpc('save_game',{p_game:GAME,p_data:data,p_base:base}).then(function(r){
    if(r.error)throw r.error;var d=r.data;
    if(!d.ok)return d;
    put(META,JSON.stringify({uid:user.id,rev:d.rev,hash:hash(data),at:d.updated_at}));status('Saved '+new Date(d.updated_at).toLocaleTimeString());return d;
  });
}
function describe(d){return 'Level '+(d.level||1)+', story chapter '+((d.quest||0)+1)+', '+Object.keys((d.gacha&&d.gacha.roster)||{}).length+' companions'}
/* two different saves: the player picks, nothing is overwritten silently */
function conflict(local,row){
  blocked=true;status('Two different saves found. Choose one.');
  if(!box)return Promise.resolve();
  return new Promise(function(done){
    function pick(fn){ask.remove();blocked=false;Promise.resolve(fn()).then(done,function(){status('Save failed. Try again.');done()})}
    var ask=h('div',{class:'g-cloud-ask'},
      h('p',{text:'This device: '+describe(local)}),h('p',{text:'Cloud ('+new Date(row.updated_at).toLocaleString()+'): '+describe(row.data)}),
      h('button',{type:'button',class:'g-btn',text:'Use the cloud save',onclick:function(){pick(function(){write(row,{});status('Cloud save loaded.')})}}),
      h('button',{type:'button',class:'g-btn g-alt',text:'Keep this device',onclick:function(){pick(function(){return push(local,row.rev)})}}));
    box.appendChild(ask);
  });
}
function sync(){
  if(busy)return flight;
  if(!user||blocked)return Promise.resolve();
  busy=true;status(navigator.onLine===false?'Offline. Progress is kept on this device.':'Saving…');
  var local=parse(get(KEY)),m=meta(),mine=m.uid===user.id;
  return flight=sb.from('game_saves').select('data,rev,updated_at').eq('game',GAME).maybeSingle().then(function(r){
    if(r.error)throw r.error;var row=r.data;
    if(!row){if(local)return push(local,0);status('Signed in. Your progress will be saved.');return}
    var same=local&&hash(local)===hash(row.data),changed=local&&(!mine||hash(local)!==m.hash);
    if(!local||same){write(row,{});status('Synced.');return}
    if(mine&&row.rev===m.rev){if(changed)return push(local,row.rev);status('Synced.');return}
    if(!running&&!changed){write(row,{});status('Newer cloud save loaded.');return}
    if(running){blocked=true;status('Another device saved newer progress. Close the game to choose.');return}
    return conflict(local,row);
  }).then(function(d){if(d&&d.ok===false){blocked=true;status('Another device saved at the same time. Close the game to choose.')}})
  .catch(function(){status(navigator.onLine===false?'Offline. It will sync when you reconnect.':'Save failed. It will retry.')})
  .then(function(){busy=false});
}
function panel(){
  if(!box)return;box.replaceChildren();
  var msg=h('p',{class:'g-info g-cloud-status',role:'status'});
  if(user){
    box.append(h('h3',{text:'Cloud save'}),h('p',{class:'g-info',text:'Signed in as '+(user.user_metadata&&user.user_metadata.name||user.email)}),msg,
      h('div',{class:'g-row'},
        h('button',{type:'button',class:'g-btn',text:'Sync now',onclick:function(){blocked=false;sync()}}),
        h('button',{type:'button',class:'g-btn g-alt',text:'Sign out',onclick:function(){sync().then(function(){return sb.auth.signOut({scope:'local'})})}}),
        h('button',{type:'button',class:'g-btn g-alt',text:'Sign out everywhere',onclick:function(){sb.auth.signOut({scope:'global'})}})),
      h('div',{class:'g-row'},
        h('button',{type:'button',class:'g-del',text:'Download my data',onclick:download}),
        h('button',{type:'button',class:'g-del',text:'Delete my account',onclick:function(){if(!confirm('Delete your account and cloud save? This cannot be undone.'))return;sb.rpc('delete_my_account').then(function(r){if(r.error){status(r.error.message);return}sb.auth.signOut({scope:'local'})})}})));
  }else form('in');
}
function download(){
  sb.from('game_saves').select('data,rev,updated_at').then(function(r){
    var blob=new Blob([JSON.stringify({email:user.email,name:user.user_metadata&&user.user_metadata.name,joined:user.created_at,saves:r.data||[]},null,2)],{type:'application/json'});
    var a=h('a',{href:URL.createObjectURL(blob),download:'my-aiko-data.json'});a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},1000)});
}
function field(label,type,auto,extra){var i=h('input',Object.assign({class:'g-type',type:type,autocomplete:auto,'aria-label':label,placeholder:label,required:''},extra||{}));return i}
function form(mode){
  box.replaceChildren();
  var msg=h('p',{class:'g-info g-cloud-status',role:'status'}),mail=field('Email','email','email'),pass=field(mode==='reset'?'New password':'Password','password',mode==='in'?'current-password':'new-password',{minlength:'8'});
  var name=field('Display name','text','nickname',{maxlength:'40'}),again=field('Repeat password','password','new-password'),code=field('Code from the email','text','one-time-code',{inputmode:'numeric',maxlength:'10'});
  var agree=h('input',{type:'checkbox',required:''}),terms=h('label',{class:'g-info'},agree,' I accept the ',h('a',{href:'/privacy',target:'_blank',text:'privacy policy'}));
  var titles={in:'Sign in to keep your progress',up:'Create an account',verify:'Check your email',forgot:'Reset your password',reset:'Set a new password'};
  var buttons={in:'Sign in',up:'Create account',verify:'Verify',forgot:'Send reset code',reset:'Save password'};
  var go=h('button',{class:'g-btn',type:'submit',text:buttons[mode]});
  var parts={in:[mail,pass],up:[name,mail,pass,again,terms],verify:[code],forgot:[mail],reset:[code,pass]}[mode];
  var link=function(t,m){return h('button',{type:'button',class:'g-del',text:t,onclick:function(){form(m)}})};
  var here=location.origin+location.pathname+'#'+GAME;
  var f=h('form',{class:'g-cloud-form'});parts.forEach(function(p){f.appendChild(p)});f.appendChild(go);
  f.onsubmit=function(e){
    e.preventDefault();var email=(mail.value||box.dataset.email||'').trim().toLowerCase();
    if(mode==='up'&&pass.value!==again.value){status('The two passwords do not match.');return}
    go.disabled=true;status('Please wait…');box.dataset.email=email;
    var call=mode==='in'?sb.auth.signInWithPassword({email:email,password:pass.value})
      :mode==='up'?sb.auth.signUp({email:email,password:pass.value,options:{data:{name:name.value.trim()},emailRedirectTo:here}})
      :mode==='verify'?sb.auth.verifyOtp({email:email,token:code.value.trim(),type:'signup'})
      :mode==='forgot'?sb.auth.resetPasswordForEmail(email,{redirectTo:here})
      :sb.auth.verifyOtp({email:email,token:code.value.trim(),type:'recovery'}).then(function(r){return r.error?r:sb.auth.updateUser({password:pass.value})});
    call.then(function(r){
      go.disabled=false;var err=r.error;
      /* same wording whether or not an address has an account */
      if(err){status(mode==='in'?'That email and password did not work. New accounts must be verified first.':/rate|limit|seconds/i.test(err.message)?'Too many tries. Wait a few minutes.':/password/i.test(err.message)?err.message:'That did not work. Check the details and try again.');return}
      if(mode==='up'&&!r.data.session){form('verify');status('If this address can be registered, we sent it a code.')}
      else if(mode==='forgot'){form('reset');status('If that address has an account, we sent it a code.')}
    },function(){go.disabled=false;status('No connection. Try again.')});
  };
  box.append(h('h3',{text:titles[mode]}),f,msg);
  if(mode==='in')box.append(h('div',{class:'g-row'},link('Create account','up'),link('Forgot password','forgot')));
  else{if(mode==='verify')box.append(h('button',{type:'button',class:'g-del',text:'Resend the email',onclick:function(){sb.auth.resend({type:'signup',email:box.dataset.email,options:{emailRedirectTo:here}}).then(function(r){status(r.error?'Wait a minute before asking again.':'Sent again.')})}}));box.append(link('Back to sign in','in'))}
}
function tick(){if(user&&running&&!blocked){var local=parse(get(KEY));if(local&&hash(local)!==meta().hash)sync()}}
addEventListener('online',function(){sync()});
addEventListener('pagehide',tick);
document.addEventListener('visibilitychange',function(){if(document.hidden)tick()});
/* calls that know who is signed in, and work without signing in too */
function rpc(name,args){
  return (ready?ready.catch(function(){}):Promise.resolve()).then(function(){
    if(user&&sb)return sb.rpc(name,args||{}).then(function(r){if(r.error)throw r.error;return r.data});
    var c=window.MARKETERR_SUPABASE;if(!c)throw new Error('offline');
    return fetch(c.url+'/rest/v1/rpc/'+name,{method:'POST',headers:{apikey:c.anonKey,'Content-Type':'application/json'},body:JSON.stringify(args||{})}).then(function(r){if(!r.ok)throw new Error(String(r.status));return r.status===204?null:r.json()});
  });
}
window.MKCloud={
  rpc:rpc,
  signedIn:function(){return !!user},
  /* the same account box, shown over the running game; call what it returns to put the box back */
  overlay:function(host){
    if(!box){host.appendChild(h('p',{text:'Accounts cannot be reached right now.'}));return function(){}}
    var home=box.parentNode,next=box.nextSibling,was=box.hidden,mine=box;box.hidden=false;host.appendChild(box);
    return function(){mine.hidden=was;if(home&&home.isConnected)home.insertBefore(mine,next&&next.parentNode===home?next:null)};
  },
  mount:function(parent){
    if(!window.MARKETERR_SUPABASE)return;
    box=h('section',{class:'g-box g-cloud'});box.hidden=true;parent.appendChild(box);
    var mine=box;
    client().then(function(){if(mine!==box)return;box.hidden=false;panel();if(user&&!running)sync()}).catch(function(e){if(!e||e.message!=='off')ready=null});
  },
  /* the game keeps its save in memory, so the cloud copy is only applied before it starts */
  before:function(){var work=ready?ready.then(function(){return sync()}).catch(function(){}):Promise.resolve();
    /* a slow network must not hold up the game, but an open choice between two saves does */
    return Promise.race([work,new Promise(function(r){setTimeout(function(){if(!(box&&box.querySelector('.g-cloud-ask')))r()},8000)})])},
  start:function(){running=true;clearInterval(timer);timer=setInterval(tick,20000)},
  stop:function(){if(!running)return;clearInterval(timer);setTimeout(function(){running=false;blocked=false;sync()},0)}
};
})();
