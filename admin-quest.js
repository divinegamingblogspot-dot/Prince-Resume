/* Admin > Aiko's Quest: wishes and pity, resin, resets, bosses and characters. Saved inside the game's own row
   (games.config.quest); access is enforced by RLS. A value left as shown is the game's default. */
(function(){'use strict';
const GROUPS=[
  ['Wishes and pity',[['pity5','★5 guaranteed by wish number',60,1,200],['soft','★5 odds start rising at wish',45,1,200],['rate5','★5 base chance (%)',.8,0,100],['pity4','★4 guaranteed every',10,1,50],['rate4','★4 base chance (%)',6,0,100],['cost','Stardust per wish',160,0,100000]]],
  ['Stardust income',[['startDust','New player starts with',1600,0,10000000],['dailyDust','Daily visit',160,0,1000000],['chapterDust','Per story chapter',320,0,1000000],['bossDust','World boss defeat',400,0,1000000],['rushReward','Weekly Abyss reward',1600,0,10000000]]],
  ['Resin, drops and levels',[['resinMax','Resin cap',160,10,2000],['resinMinutes','Minutes per resin',8,.1,120],['resinCost','Resin per domain claim',40,0,500],['dropRate5','★5 artifact chance (%)',25,0,100],['maxLevel','Highest character level',90,20,90],['resetHour','Daily reset hour (0 to 23, player time)',4,0,23]]],
  ['Companion offers',[['offersOn','Offers on (1) or off (0)',1,0,1],['offerScale','Offer size (×)',1,.1,10],['offerCap','Offers per day',3,0,20]]],
  ['Romance',[['romanceNeed','How much closeness interactions need (×)',1,.2,2],['romanceInvites','Companion invitations on (1) or off (0)',1,0,1],['offerDance','Offer: dance (Stardust)',60,0,100000],['offerHug','Offer: embrace',50,0,100000],['offerDate','Offer: evening walk',120,0,100000],['offerKiss','Offer: kiss',90,0,100000],['offerCuddle','Offer: cuddle',110,0,100000]]],
  ['AI chat with companions',[['aiChat','AI replies on (1) or off (0)',1,0,1]]],
  ['Difficulty',[['bossHp','World boss health (×)',1,.1,20],['enemyHp','All enemy health (×)',1,.1,20]]]
];
const FIVE={sora:'Sora',ashen:'Ashen',lumi:'Lumi',orin:'Orin',zia:'Zia',marisol:'Captain Marisol',kazan:'Kazan',rhea:'Rhea'};
const BUILT=Object.assign({kael:'Kael',rin:'Rin',vex:'Vex',mira:'Elder Mira',taro:'Taro',nila:'Nila',bram:'Bram',dorian:'Dorian',mei:'Mei',suri:'Suri'},FIVE);
const BOSSES=[['cove','Pirate Cove','Drowned Admiral','#2f8f8a',2400],['sand','Sandhaven City','Dune Colossus','#b9772f',1400],['frost','Frostpeak Town','Rime Wyrm','#59a9e0',1800],['neon','Neon Harbor','Signal Eater','#ff3d9a',2200],['ember','Ember Caldera','Cinder Tyrant','#ff5a1f',2800],['grove','Whisperwood Grove','Thorn Matriarch','#5a8f2f',2600],['skyreach','Skyreach Ruins','Storm Regent','#7c6cff',3200]];
const ELEMS=['Fire','Ice','Lightning','Water','Wind','Stone'],ROLES=[['hit','Damage'],['heal','Healer'],['shield','Shield'],['buff','Buff'],['freeze','Freeze'],['turret','Turret']];
window.MKQuestAdmin={async render(ctx){
  const {sb,el,view,header,toast}=ctx;
  const r=await sb.from('games').select('slug,config').eq('slug','aikos-quest').maybeSingle();
  if(!view())return;
  if(r.error||!r.data)return view().replaceChildren(header("Aiko's Quest"),el('p',{class:'empty'},'Could not load the game: '+((r.error&&r.error.message)||'not found')));
  const config=r.data.config||{},q=JSON.parse(JSON.stringify(config.quest||{}));q.bosses=q.bosses||{};q.off=q.off||[];q.chars=q.chars||[];
  const note=el('span',{class:'sub'},'');
  const players=el('div',{class:'card',hidden:true});
  sb.rpc('admin_players').then((p)=>{if(p.error)return;players.hidden=false;players.append(el('h2',{},'Player accounts'),p.data.length?el('ul',{class:'list'},p.data.map((u)=>el('li',{},el('span',{},(u.name||'No name')+' · '+u.email+(u.verified?'':' (not verified)')),el('span',{},(u.level?'Level '+u.level+' · ':'')+(u.saved_at?'saved '+new Date(u.saved_at).toLocaleDateString():'no cloud save'))))):el('p',{class:'empty'},'No players yet.'))});
  async function save(){
    const next=Object.assign({},config,{quest:q});
    const s=await sb.from('games').update({config:next}).eq('slug','aikos-quest').select('slug');
    if(s.error||!s.data||!s.data.length){note.textContent='Not saved: '+((s.error&&s.error.message)||'you do not have permission');return}
    config.quest=q;note.textContent='Saved. Players get it the next time they open the game.';toast('Saved.');
  }
  const field=(label,input)=>el('label',{},label,input);
  const number=(obj,key,label,def,min,max)=>field(label,el('input',{type:'number',step:'any',min,max,value:obj[key]??def,onchange:(e)=>{const n=Number(e.target.value);if(e.target.value===''){delete obj[key];e.target.value=def;return}if(n<min||n>max){alert(label+' must be between '+min+' and '+max);e.target.value=obj[key]??def;return}obj[key]=n}}));
  const select=(value,options,onchange)=>el('select',{onchange:(e)=>onchange(e.target.value)},options.map(([v,l])=>el('option',{value:v,selected:String(value)===String(v)},l)));
  const text=(value,max,onchange,placeholder)=>el('input',{type:'text',maxlength:max,value:value||'',placeholder:placeholder||'',onchange:(e)=>onchange(e.target.value.trim())});
  const color=(value,onchange)=>el('input',{type:'color',value,onchange:(e)=>onchange(e.target.value)});
  const card=(title,...kids)=>el('div',{class:'card'},el('h2',{},title),...kids);
  const numbers=GROUPS.map(([title,list])=>card(title,el('div',{class:'row gm-fields'},list.map(([k,l,d,min,max])=>number(q,k,l,d,min,max)))));
  const allFive=()=>Object.entries(FIVE).concat(q.chars.filter(c=>Number(c.rare)===5).map(c=>[c.id,c.name]));
  const banner=card('Banner and roster',field('Featured ★5 character',select(q.featured||'',[['','Change every week (automatic)']].concat(allFive()),v=>{q.featured=v})),
    el('p',{class:'sub'},'Untick a character to remove them from new wishes. Players who already have them keep them.'),
    el('div',{class:'row gm-checks'},Object.entries(BUILT).map(([id,name])=>el('label',{class:'row',style:'gap:6px'},el('input',{type:'checkbox',checked:!q.off.includes(id),onchange:(e)=>{q.off=q.off.filter(x=>x!==id);if(!e.target.checked)q.off.push(id)}}),name))));
  const bosses=card('World bosses',BOSSES.map(([id,place,name,tint,hp])=>{const b=q.bosses[id]=q.bosses[id]||{};return el('div',{class:'row gm-fields'},el('strong',{style:'min-width:130px'},place),field('Boss name',text(b.name,30,v=>{b.name=v},name)),field('Colour',color(b.color||tint,v=>{b.color=v})),number(b,'hp','Health',hp,100,1000000))}));
  const list=el('div');
  function chars(){
    list.replaceChildren(q.chars.length?el('div',{},q.chars.map((c,i)=>el('div',{class:'row gm-fields',style:'border-top:1px solid rgba(127,127,127,.25);padding-top:10px'},
      field('Name',text(c.name,24,v=>{c.name=v})),field('Stars',select(c.rare,[[5,'★5'],[4,'★4']],v=>{c.rare=Number(v)})),field('Element',select(c.elem,ELEMS.map((n,k)=>[k,n]),v=>{c.elem=Number(v)})),field('Role',select(c.role,ROLES,v=>{c.role=v})),
      field('3D body',select(c.body,Object.entries(BUILT),v=>{c.body=v})),field('Outfit colour',color(c.tint||'#6d3fb8',v=>{c.tint=v})),field('Skill name and description',text(c.skill,90,v=>{c.skill=v})),number(c,'cd','Skill cooldown (s)',12,3,60),number(c,'power','Strength (×)',1,.2,5),
      el('button',{class:'btn danger sm',type:'button',onclick:()=>{if(!confirm('Remove '+c.name+'? Press Save to make it final.'))return;q.chars.splice(i,1);chars()}},'Remove')))):el('p',{class:'empty'},'No custom characters yet.'));
  }
  const add=el('button',{class:'btn ghost sm',type:'button',onclick:()=>{if(q.chars.length>=40)return alert('40 is the limit.');q.chars.push({id:'c-'+Date.now().toString(36),name:'New character',rare:5,elem:0,role:'hit',body:'sora',tint:'#6d3fb8',skill:'Star Cut: heavy damage around you',cd:10,power:1});chars()}},'Add character');
  chars();
  const actions=el('div',{class:'qa-actions'},el('button',{class:'btn',type:'button',onclick:save},'Save changes'),
    el('button',{class:'btn ghost sm',type:'button',onclick:async()=>{if(!confirm("Reset every Aiko's Quest setting to the default, including custom characters?"))return;Object.keys(q).forEach(k=>delete q[k]);q.bosses={};q.off=[];q.chars=[];await save();window.MKQuestAdmin.render(ctx)}},'Reset to defaults'));
  const [wishes,income,resin,offers,romanceCard,aiChat,difficulty]=numbers;
  const ADULTS={kael:'Kael',rin:'Rin',vex:'Vex',taro:'Taro',nila:'Nila',bram:'Bram',sora:'Sora',ashen:'Ashen',lumi:'Lumi',orin:'Orin',marisol:'Captain Marisol',kazan:'Kazan',rhea:'Rhea',dorian:'Dorian',mei:'Mei',suri:'Suri',zia:'Zia',mira:'Elder Mira',caspian:'Caspian',isolde:'Isolde',nyx:'Nyx',ren:'Ren',nadim:'Nadim',elin:'Elin',juno:'Juno',garron:'Garron',willow:'Willow',oriel:'Oriel',samir:'Samir',hale:'Hale',rook:'Rook',brisa:'Brisa',tamsin:'Tamsin',finch:'Finch'};
  q.romanceOff=q.romanceOff||[];
  const who=card('Who can be romanced',el('p',{class:'sub'},'Only the built-in adult characters are listed. New or custom characters cannot be added here.'),el('div',{class:'row',style:'flex-wrap:wrap;gap:10px'},Object.entries(ADULTS).map(([id,name])=>el('label',{class:'gm-switch'},el('input',{type:'checkbox',checked:!q.romanceOff.includes(id),onchange:(e)=>{q.romanceOff=q.romanceOff.filter(v=>v!==id);if(!e.target.checked)q.romanceOff.push(id)}}),el('span',{},name)))));
  const noPlayers=el('p',{class:'empty qa-none'},'Player accounts appear here for the site owner.');
  const PAGES=[['economy','Economy','Wishes, Stardust and resin',[wishes,income,resin]],['roster','Characters','Banner, roster and your own characters',[banner,card('Your own characters',el('p',{class:'sub'},'They join the wish pool with a built-in 3D body in your colour.'),list,add)]],
    ['world','World','Difficulty and world bosses',[difficulty,bosses]],['friends','Companions','Romance, offers and AI chat',[who,romanceCard,offers,aiChat]],['players','Players','Accounts and cloud saves',[players,noPlayers]]];
  const panes=PAGES.map(([id,title,sub,cards])=>el('section',{class:'qa-pane','data-pane':id},el('header',{},el('h2',{},title),el('p',{},sub)),el('div',{class:'qa-cards'},cards)));
  const tabs=PAGES.map(([id,title])=>el('button',{type:'button',class:'gm-chip','data-pane':id,onclick:()=>show(id)},title));
  function show(id){window.MKQuestAdmin.tab=id;panes.forEach(p=>{p.hidden=p.dataset.pane!==id});tabs.forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.pane===id)))}
  view().replaceChildren(header("Aiko's Quest",'Choose a section, change what you need, then press Save.'),el('div',{class:'qa-bar'},el('div',{class:'gm-chips'},tabs),actions),note,...panes);
  show(window.MKQuestAdmin.tab||'economy');
}};
})();
