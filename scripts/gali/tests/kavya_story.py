"""Plays Kavya's whole story with cheats on and prints every step. Needs: pip install playwright pillow, npm install in scripts/gali"""
import os, sys; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from t import *
async def main():
  async with async_playwright() as p:
    b,pg,errs=await open_game(p,None,hash='#test',init=LIB+"window.galiSheet=(t,l)=>{return 0};window.galiAsk=()=>0;window.galiPick=(l)=>{const i=l.findIndex(o=>/power|strong/.test(o.s||''));return i>=0?i:0};")
    await pg.screenshot(path=OUT+'/k0.png')
    await pg.evaluate("()=>{document.querySelector('#kvs').click()}")
    lines=set()
    async def pump(n,stop=None):
      for i in range(n):
        r=await pg.evaluate("()=>{const f=document.querySelector('#film');f&&f.click();document.querySelectorAll('.panel button').forEach(b=>/Take it|Done/.test(b.textContent)&&b.click());gali.step(8,1/15);return [gali.G.mode,gali.S.x.kv,document.querySelector('#talk b').textContent,document.querySelector('#talk p').textContent]}")
        if r[3]: lines.add((r[2],r[3]))
        await pg.wait_for_timeout(12)
        if stop and stop(r): return i
      return -1
    await pump(60)
    print(await pg.evaluate("()=>[gali.S.name,gali.S.x.hero,gali.S.ch,gali.S.x.runLabel,gali.S.region,gali.G.questText(),!!gali.G.people.kabir_n,document.querySelector('#quest').textContent]")); await snap(pg,'k1')
    await pg.evaluate("()=>{const S=gali.S;S.x.cheat={on:1,calm:1,god:1,ohko:1,fast:0};S.opts.fast=true;S.badges=['pinky','mithailal','salim','kishan','chaudhary','balwaan','noor','tashi'];S.visited=['mohalla','bazaar','ghat','khet','haveli','station','beach','pahaad'];S.opts.clock=false}")
    for i in range(11):
      st=await pg.evaluate("()=>{const G=gali.G,q=G.kavyaSteps[gali.S.x.kv];return [q.r,q.who||'',q.at||null,q.y||0,q.t]}")
      if await pg.evaluate("()=>gali.S.region")!=st[0] or True:
        await pg.evaluate("([r,a,y])=>{gali.goTo(r,a?[a[0]+.8,y?3.45:gali.G.S.region===r?gali.G.ground(a[0]+.8,a[1]+.8,30):30,a[1]+.8]:[0,1,8],3,{dark:1,quiet:1})}",[st[0],st[2],st[3]])
        await pump(40,lambda r:r[0]=='play')
        if not st[2]:
          for _ in range(60):
            if await pg.evaluate("(w)=>!!gali.G.people[w]",st[1]): break
            await pump(3)
      await pump(6)
      if st[2]: a=await pg.evaluate("()=>{gali.G.S.team.length&&gali.G.S.team.forEach(m=>{m.hp=Math.max(m.hp,1)});gali.findAct();const l=gali.act&&gali.act.label;gali.act&&gali.act.fn();return l}")
      else: a=await pg.evaluate("(w)=>{gali.G.people[w].npc.fn();return w}",st[1])
      k=await pump(900,lambda r:r[1]==i+1 and r[0]=='play')
      print(i,st[4],'|',a,'| kv',await pg.evaluate("()=>gali.S.x.kv"),'loops',k,await pg.evaluate("()=>[gali.S.team.map(m=>m.id+(m.nick?':'+m.nick:'')).join(),gali.S.x.cards]"))
      if k<0: print(await pg.evaluate("()=>[gali.G.mode,document.querySelector('#fmsg').textContent,gali.G.B&&gali.G.B.turn]")); break
      if i==1: await snap(pg,'k2')
    await pg.evaluate("()=>{gali.openBook('journal')}"); await pg.wait_for_timeout(200); await pg.evaluate("()=>[...document.querySelectorAll('[data-jt]')][2].click()"); await pg.wait_for_timeout(300); await pg.screenshot(path=OUT+'/k3.png')
    for a,b2 in sorted(lines)[:14]: print('  ',a,':',b2)
    print('undefined?',[l for l in lines if 'undefined' in l[1] or 'undefined' in l[0]][:3]); print(errs[:5]); await b.close(); sheetimg(['k0','k1','k2','k3'])
asyncio.run(main())
