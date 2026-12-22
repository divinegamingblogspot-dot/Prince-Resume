/* Admin > Games: switch games on or off, tune them, moderate the leaderboard, see plays. Access is enforced by RLS. */
(function(){'use strict';
window.MKGamesAdmin={async render(ctx){
  const {sb,el,view,header,toast,part='games'}=ctx,again=()=>window.MKGamesAdmin.render(ctx);
  const since=new Date(Date.now()-29*864e5).toISOString().slice(0,10),week=new Date(Date.now()-6*864e5).toISOString().slice(0,10);
  const [g,p]=await Promise.all([sb.from('games').select('*').order('sort'),sb.from('game_plays').select('game,day,plays').gte('day',since).limit(5000)]);
  if(!view())return;
  if(g.error)return view().replaceChildren(header('Games'),el('p',{class:'empty'},'Could not load games: '+g.error.message));
  const sum=(slug,from)=>(p.data||[]).filter(r=>(!slug||r.game===slug)&&r.day>=from).reduce((a,r)=>a+r.plays,0);
  const must=(r)=>{if(r.error){alert(r.error.message);throw r.error}return r};
  const set=async(slug,patch)=>{must(await sb.from('games').update(patch).eq('slug',slug));toast('Saved.')};
  const check=(row,key,label)=>el('label',{class:'row',style:'gap:6px'},el('input',{type:'checkbox',checked:row[key],onchange:(e)=>set(row.slug,{[key]:e.target.checked})}),label);
  const num=(row,key,label,min,max,step)=>el('label',{},label,el('input',{type:'number',min,max,step,value:row[key],style:'width:90px',onchange:(e)=>{const n=Number(e.target.value);if(e.target.value===''||n<min||n>max)return alert(label+' must be between '+min+' and '+max);set(row.slug,{[key]:n})}}));
  const CATS=[['3d','3D worlds'],['arcade','Arcade and action'],['puzzle','Puzzle and board']];
  const card=(row)=>el('div',{class:'card gm-card'},el('img',{class:'gm-img',src:'/images/games/'+row.slug+'.webp',alt:'',loading:'lazy'}),
    el('h3',{},row.title),el('p',{class:'sub'},sum(row.slug,week)+' plays in 7 days · '+sum(row.slug,since)+' in 30 days'),
    el('div',{class:'row gm-checks'},check(row,'enabled','Show on site'),check(row,'featured','Featured'),check(row,'coming_soon','Coming soon')),
    el('details',{},el('summary',{},'Category, order and limits'),el('div',{class:'row gm-fields'},
      el('label',{},'Category',el('select',{onchange:async(e)=>{await set(row.slug,{category:e.target.value});row.category=e.target.value;again()}},CATS.map(([v,l])=>el('option',{value:v,selected:row.category===v},l)))),
      num(row,'sort','Order',0,999,1),num(row,'speed','Speed',0.5,2,0.1),num(row,'max_score','Max score',1,1000000,1))));
  const pick=el('select',{'aria-label':'Game',onchange:()=>scores()},g.data.filter(r=>!r.coming_soon).map(r=>el('option',{value:r.slug},r.title))),box=el('div');
  async function scores(){
    const r=await sb.from('game_scores').select('*').eq('game',pick.value).order('score',{ascending:false}).limit(50);
    if(r.error)return box.replaceChildren(el('p',{class:'empty'},r.error.message));
    box.replaceChildren(r.data.length?el('ul',{class:'list'},r.data.map(s=>el('li',{},el('span',{},s.name+' · '+s.score+(s.hidden?' · hidden':'')),
      el('span',{class:'row'},el('button',{class:'btn ghost sm',type:'button',onclick:async()=>{must(await sb.from('game_scores').update({hidden:!s.hidden}).eq('id',s.id));scores()}},s.hidden?'Show':'Hide'),
        el('button',{class:'btn ghost sm',type:'button',onclick:async()=>{if(!confirm('Delete this score for good?'))return;must(await sb.from('game_scores').delete().eq('id',s.id));scores()}},'Delete'))))):el('p',{class:'empty'},'No scores yet'));
  }
  const reset=el('button',{class:'btn ghost sm',type:'button',onclick:async()=>{if(!confirm('Hide every score for this game? The leaderboard starts fresh.'))return;must(await sb.from('game_scores').update({hidden:true}).eq('game',pick.value));toast('Leaderboard reset.');scores()}},'Reset leaderboard');
  const refresh=el('button',{class:'btn ghost sm',type:'button',onclick:again},'Refresh');
  if(part==='scores'){view().replaceChildren(header('Leaderboards','Hide, delete or reset scores.',refresh),el('div',{class:'card'},el('div',{class:'row',style:'gap:10px;flex-wrap:wrap'},pick,reset),box));return scores()}
  if(part==='settings'){
    const FIELDS=[['difficulty','Enemy strength (0.5 to 3)',.5,3,.1,1],['quest_kills','Enemies in first quest',1,50,1,6],['boss_hp','Boss health (0.5 to 4)',.5,4,.1,1]];
    const three=g.data.filter(r=>['aikos-quest','dungeon-raider','survival-island','city-drive','arena-battle'].includes(r.slug));
    return view().replaceChildren(header('3D game settings','Changes apply the next time a player opens the game.',refresh),el('div',{class:'grid g2'},three.map(row=>el('div',{class:'card'},el('h2',{},row.title),
      FIELDS.filter(f=>f[0]==='difficulty'||row.slug==='aikos-quest').map(([key,label,min,max,step,def])=>el('label',{},label,el('input',{type:'number',min,max,step,value:(row.config||{})[key]??def,onchange:(e)=>{const n=Number(e.target.value);if(e.target.value===''||n<min||n>max)return alert(label+': out of range');row.config=Object.assign({},row.config,{[key]:n});set(row.slug,{config:row.config})}}))),
      num(row,'speed','Speed (0.5 to 2)',.5,2,.1)))));
  }
  const total=g.data.filter(r=>r.enabled&&!r.coming_soon).length;
  const tile=(v,l)=>el('div',{class:'card gm-stat'},el('b',{},String(v)),el('span',{},l));
  view().replaceChildren(header('All games','Grouped the same way visitors see them on /play.',el('span',{class:'row',style:'gap:8px'},el('a',{class:'btn sm',href:'/play',target:'_blank',rel:'noopener'},'Open games page'),refresh)),
    el('div',{class:'gm-stats'},tile(total,'games live'),tile(g.data.length-total,'hidden or coming soon'),tile(sum(null,week),'plays in 7 days'),tile(sum(null,since),'plays in 30 days')),
    ...CATS.map(([v,l])=>{const set_=g.data.filter(r=>(r.category||'arcade')===v);return el('section',{class:'gm-sec'},el('h2',{},l,el('small',{},' '+set_.length+' games')),el('div',{class:'gm-grid'},set_.map(card)))}));
}};
})();
