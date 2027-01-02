import asyncio,sys
import os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from t import *
import copy
PICK="""window.trace=[];window.galiPick=(L)=>{const T=L.map(o=>o.t),f=(s)=>L.findIndex(o=>!o.off&&o.t.startsWith(s));window.lastMenu=T;if(T.includes('Bag')){const b=gali.G.B;trace.push(b.turn+':'+[...b.L,...b.R].map(s=>s.m?Math.round(s.m.hp)+(s.vt>0?'V'+s.vt:'')+(s.maha?'M':''):'-').join('/'));window.tog=0;return 0}
 const P=window.plan||[];for(const w of P){if(!window.done.has(w)){const k=f(w);if(k>=0){done.add(w);if(window.hold&&hold===w){}return k}}}
 return L.findIndex(o=>!o.off)};window.done=new Set();"""
async def main():
  async with async_playwright() as p:
    s=copy.deepcopy(SAVE); s['bag'].update({'kada':1,'maha':1}); s['x']['cheat']['mani']=1
    b,pg,errs=await open_game(p,s,hash='#test'); E=pg.evaluate
    await E(LIB+';0'); await begin(pg,[['chaibadshah',60],['ajdahaadhish',60],['kadwasaur',60]]); await E(PICK+';0')
    await E("()=>{window.R={};Promise.all([import('/js/battle.js'),import('/js/dex.js'),import('/js/replay.js')]).then(([a,d,r])=>{window.BB=a;window.DD=d;window.RR=r})}"); await pg.wait_for_timeout(500)
    async def go(plan,foes,o,name,shots=()):
        await E("([plan,foes,o])=>{window.plan=plan;done.clear();trace.length=0;window.res=null;const G=gali.G;G.mode='play';G.S.team.forEach(m=>{m.hp=DD.maxHp(m);m.st=null;m.mv.forEach(q=>q[1]=20)});const F=mk(foes);BB.battle({foes:F,title:'Tester',trainer:1,friendly:1,...o}).then(r=>window.res=r)}",[plan,foes,o])
        seen=set()
        for i in range(1400):
            await E("()=>run(3)"); await pg.wait_for_timeout(4)
            if i%4==0:
                v=await E("()=>{const b=gali.G.B;return b?[b.L[0].vt|0,b.R[0].vt|0,b.L[0].maha|0,b.R[0].maha|0,document.querySelector('.shk b')?.textContent||'',b.L[0].M?.big||1]:null}")
                if v:
                    for key,c in (('myV',v[0]>0 and v[5]>1.2),('foeV',v[1]>0),('ban',bool(v[4]))):
                        if c and key in shots and key not in seen: seen.add(key); await E("()=>run(4)"); await snap(pg,name+key)
            r=await E("()=>res")
            if r: break
        t=await E("()=>trace.slice()"); print(name,r,len(t),t[:3],t[-2:],errs[:3]); return r,t
    if len(sys.argv)>1 and sys.argv[1]=='duo':
        r,t=await go(['Virat Roop','Maha Roop','Shakti Vaar','✦'],[['railasur',56],['gajadhiraj',56],['bijlibaaz',56],['naagmanik',57]],{'duo':1,'maha':1,'virat':1,'vaar':1,'smart':.9},'D',('myV','foeV'))
        await E("()=>{window.res=null;const G=gali.G;G.mode='play';const r=G.lastBattle;window.keepL=JSON.stringify(r);RR.play(JSON.parse(keepL)).then(x=>{window.res=x||'x'})}"); T=[]
        for i in range(1800):
            await E("()=>run(3)"); await pg.wait_for_timeout(2)
            v=await E("()=>{const b=gali.G.B;return b&&b.rp?b.turn+':'+[...b.L,...b.R].map(s=>s.m?Math.round(s.m.hp)+(s.vt>0?'V'+s.vt:'')+(s.maha?'M':''):'-').join('/'):null}")
            if v and (not T or T[-1].split(':')[0]!=v.split(':')[0]): T.append(v)
            x=await E("()=>res")
            if x: break
        full=await E("()=>trace.slice()"); print('replay',x,r,len(T)); print(full[-3:]); print(T[-3:]); print(errs[:4]); 0 and sheetimg(['DmyV','DfoeV'],'p',900); await b.close(); return
    if len(sys.argv)>1:
        await E("()=>{window.menuShot=0}")
        r,t=await go(['Virat Roop'],[['railasur',50],['gajadhiraj',50]],{'virat':1,'vaar':0,'smart':.9},'B',('myV','foeV','ban'))
        # a menu with every button
        await E("()=>{window.plan=[];window.res=null;const G=gali.G;G.mode='play';G.S.team.forEach(m=>m.hp=DD.maxHp(m));window.galiPick=(L)=>{if(L.some(o=>o.t==='Bag'))return 0;window.stop1=1;return 99};BB.battle({foes:mk([['railasur',50]]),title:'Tester',trainer:1,friendly:1}).then(r=>window.res=r)}")
        for i in range(500):
            await E("()=>run(3)"); await pg.wait_for_timeout(4)
            if await E("()=>!!window.stop1"): break
        await pg.wait_for_timeout(300); await snap(pg,'Bm1')
        await E("()=>{[...document.querySelectorAll('#menu button')].find(b=>b.textContent.startsWith('Shakti Vaar')).click()}"); await pg.wait_for_timeout(400); await E('()=>run(2)'); await snap(pg,'Bm2')
        await E("()=>{[...document.querySelectorAll('#menu button')].find(b=>b.textContent.startsWith('Virat')).click()}"); await pg.wait_for_timeout(400); await E('()=>run(2)'); await snap(pg,'Bm3')
        print(errs); 0 and sheetimg(['BmyV','BfoeV','Bm1','Bm2','Bm3'],'p',1000); await b.close(); return
    r,t=await go(['Virat Roop','Shakti Vaar','Maha Roop','✦'],[['railasur',58],['gajadhiraj',58],['bijlibaaz',58]],{'maha':1,'virat':1,'vaar':1,'smart':.9},'A',('myV','foeV','ban'))
    st=await E("()=>({big:gali.S.team.map(m=>[m.big,m.vb,m.hp,DD.maxHp(m),m.ev])})"); print(st)
    L=await E("()=>{const r=gali.G.lastBattle;return {v:r.v,n:r.log.length,log:JSON.stringify(r.log).slice(0,300),vir:[r.virat,r.vaar,r.foeVirat,r.foeVaar]}}"); print(L)
    # replay twice
    for q in range(2):
        await E("()=>{window.res=null;window.rt=[];const G=gali.G;G.mode='play';const r=G.lastBattle;window.keepL=JSON.stringify(r);RR.play(JSON.parse(keepL)).then(x=>{window.res=x||'x'})}")
        last=None;T=[]
        for i in range(1500):
            await E("()=>run(3)"); await pg.wait_for_timeout(3)
            v=await E("()=>{const b=gali.G.B;return b&&b.rp?b.turn+':'+[...b.L,...b.R].map(s=>s.m?Math.round(s.m.hp):'-').join('/'):null}")
            if v and (not T or T[-1]!=v): T.append(v)
            x=await E("()=>res")
            if x: break
        print('replay',x,T[-3:])
    print(errs[:5]); await b.close()
asyncio.run(main())
