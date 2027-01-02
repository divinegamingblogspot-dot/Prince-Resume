import asyncio,sys,copy
import os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from t import *
MODE=sys.argv[1]
async def main():
  async with async_playwright() as p:
    s=copy.deepcopy(SAVE); s['x']['cheat'].update({'ohko':1,'god':1}); s['bag'].update({'kada':1,'maha':1})
    b,pg,errs=await open_game(p,s,hash='#test'); E=pg.evaluate
    await E(LIB+';0'); await begin(pg,[['kadwasaur',70],['chaibadshah',70],['ajdahaadhish',70]])
    async def until(js,n=900,dt=3):
        for i in range(n):
            await E(f"()=>run({dt})"); await pg.wait_for_timeout(4)
            v=await E(js)
            if v: return v
        return None
    await E("""()=>{import('/js/dex.js').then(d=>window.DD=d);window.galiPick=(L)=>{const k=L.findIndex(o=>o.t==='Bag');if(k>=0)return 0;return L.findIndex(o=>!o.off)};window.qs=[];new MutationObserver(()=>{const t=[...document.querySelectorAll('#text,#line,#say,#talk p')].map(e=>e.textContent).join(' ');if(/\\d\\. \\w+ par/.test(t))window.lastSay=t}).observe(document.body,{subtree:true,childList:true,characterData:true});
      window.galiAsk=(L)=>{const t=[...document.querySelectorAll('#say *,#talk *')].map(e=>e.textContent).join(' ')+(gali.G.talkText||'');const m=/\\d\\. (\\w+) par/.exec(window.lastSay||'');if(m&&DD.TYPES[L[0]]){const k=L.findIndex(a=>DD.effect(a,[m[1]])>1.1);qs.push([m[1],L,k]);return k}return 0};
      window.galiSheet=(t,L)=>{window.shs=(window.shs||[]);shs.push([String(t).slice(0,50),(Array.isArray(L)?L:[]).map(o=>o.t||o).slice(0,8).join('|').slice(0,90)]);const k=(Array.isArray(L)?L:[]).findIndex(o=>!o.off);return k};0}""")
    async def ride(k):
        await E("(k)=>{window.ok=0;gali.G.lg.ride(k).then(()=>window.ok=1,e=>{window.ok='ERR '+e.stack})}",k)
        r=await until("()=>ok"); await until("()=>{const P=Object.values(gali.G.people).filter(Boolean).length;return P>=(gali.S.region[0]==='f'?2:7)}",3000); return r
    async def talk(id,n=2500):
        await E("(id)=>{const n=gali.G.people[id].npc;window.tk=0;n.fn().then(()=>window.tk=1,e=>{window.tk='ERR '+e.stack})}",id)
        return await until("()=>window.tk&&(gali.G.mode==='play'||window.tk!==1)&&window.tk",n)
    if MODE=='ch':
        for k in ('agra','lucknow'):
            await E("()=>{if(!gali.S.team.some(m=>m.id==='nariyodha'))gali.S.team.push(gali.make('nariyodha',60))}")
            print(k,await ride('c_'+k)); print(' lead',await talk(f'c_{k}_lead'),await E("()=>JSON.stringify([gali.S.x.lg.b,gali.S.x.lg.ok,gali.S.x.lg.dq])"),errs[:2])
            if k=='varanasi':
                await pg.wait_for_timeout(800)
                print(' quest',await E("()=>{gali.S.x.track='lg';gali.S.x.lg.trk='varanasi';return gali.G.trackQuest().slice(0,2)}"))
                for i in range(3):
                    r=await E("""(i)=>{const c=gali.G.W.R.city,f=c.flip,sea=c.plan==='sea';const P=[[3.4*f*(sea?-1:1),-36.2],[(sea?-24:23.6)*f,-15.2],[-23.4*f,-35.6]][i];gali.G.hero.root.position.set(P[0]+.7*(P[0]>0?-1:1),0,P[1]+.7);run(6);const a=gali.act;if(a)a.fn();run(6);return [P,a?.label,gali.G.hero.root.position.toArray().map(v=>+v.toFixed(1))]}""",i); print('  diya',r)
                print(' lead',await talk(f'c_{k}_lead'),await E("()=>JSON.stringify([gali.S.x.lg.b,gali.S.x.lg.ok])"),errs[:2])
        print(await E("()=>[qs,window.shs]"))
    if MODE=='fin':
        await E("()=>{const c=gali.G.lg.CITIES;gali.S.x.lg={b:Object.fromEntries(c.map(q=>[q.k,1])),fin:{}}}")
        print(await ride('f_uttar')); await snap(pg,'fin0')
        print('final',await talk('f_uttar_host',9000),await E("()=>JSON.stringify(gali.S.x.lg.fin)"),errs[:3]); print(await E("()=>window.shs"))
        await E("()=>{gali.S.x.lg.fin={uttar:1,paschim:1,dakshin:1,purab:1,dweep:1}}")
        print(await ride('f_bharat')); await snap(pg,'fin1')
        print('nat',await talk('f_bharat_host',9000),await E("()=>[gali.S.x.lg.nat,gali.S.money,gali.S.team.length,gali.S.team.at(-1).id,gali.S.team.at(-1).ch]"),errs[:3])
        0 and sheetimg(['fin0','fin1'],'p',900)
    print('ERR',errs[:6]); await b.close()
asyncio.run(main())
