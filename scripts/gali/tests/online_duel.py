# two pages fight one online duel over a fake room; every HP value must agree
import asyncio,sys,copy,json
import os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from t import *
ROOM="""window.claude={use:async(n)=>{if(n!=='room')throw 0;const H={},P={};let cb=null;const bc={post:(m)=>window.__post(JSON.stringify(m))};window.__in=(s)=>{const m=JSON.parse(s);if(m.k==='e')(H[m.n]||[]).forEach(f=>f({data:m.d}));if(m.k==='p'){P.peer=m.d;cb&&cb([{presence:m.d}])}};return {emit:(n,d)=>bc.post({k:'e',n,d}),on:(n,f)=>{(H[n]||=[]).push(f)},presence:(d)=>bc.post({k:'p',d}),onPeers:(f)=>{cb=f;if(P.peer)f([{presence:P.peer}])}}}};"""
async def main():
  async with async_playwright() as p:
    A=[]
    for i in (0,1):
        s=copy.deepcopy(SAVE); s['name']='AB'[i]; s['bag'].update({'kada':1,'maha':1}); s['x']['cheat']={'on':0}; s['flags']['lgtold']=1
        b,pg,errs=await open_game(p,s,hash='#test',init=ROOM); A.append((b,pg,errs))
    for i in (0,1):
        other=A[1-i][1]
        async def post(s,o=other):
            async def go():
                try: await o.evaluate("(s)=>{window.__in&&window.__in(s);0}",s)
                except Exception as e: print('post',e)
            asyncio.ensure_future(go())
        await A[i][1].expose_function('__post',post)
    T=[[['kadwasaur',60],['bijlibaaz',62],['gajadhiraj',61]],[['chaibadshah',60],['chandratori',63],['baghraja',58]]]
    for i in (0,1):
        pg=A[i][1]; await pg.evaluate(LIB+';0'); await begin(pg,T[i])
        await pg.evaluate("""(i)=>{gali.S.team[0].ev=[10,60,0,0,0,60];window.tr=[];window.cnt=0;window.galiSheet=(t,L)=>{const a=Array.isArray(L)?L:[];const k=a.findIndex(o=>!o.off&&!/Back|Not/.test(o.t));return k};
          window.galiPick=(L)=>{const TT=L.map(o=>o.t);if(TT.includes('Bag')){cnt++;window.tg={};return 0}const want=i?['Shakti Vaar','Virat Roop','✦','Maha Roop']:['Virat Roop','Maha Roop','Shakti Vaar','✦'];for(const w of want){const k=L.findIndex(o=>!o.off&&o.t.startsWith(w));if(k>=0&&!tg.x&&cnt>1){tg.x=1;return k}}const M=L.map((o,k)=>k).filter(k=>!L[k].off&&!L[k].pw&&!/^(Back|Maha|Virat R|Virat ✓|Shakti|✦)/.test(L[k].t));return M[(cnt*3+i)%M.length]??0};0}""",i)
    for i in (0,1): await A[i][1].evaluate("()=>{import('/js/net.js').then(async m=>{window.NN=m;window.cn=await m.connect();cn.me(gali.G.netCard())});0}")
    for q in range(60):
        for i in (0,1): await A[i][1].evaluate("()=>run(4)")
        await asyncio.sleep(.05)
    print('link',[await a[1].evaluate("()=>!!window.cn&&cn.peers().length") for a in A])
    for i in (0,1): await A[i][1].evaluate("()=>{cn.me(gali.G.netCard());0}")
    await asyncio.sleep(.5); print('peers',[await a[1].evaluate("()=>cn.peers().length") for a in A]); await A[0][1].evaluate("()=>{gali.G.askDuel(cn.peers()[0],'battle');0}")
    res=[None,None]
    for q in range(4200):
        for i in (0,1):
            v=await A[i][1].evaluate("()=>{gali.G.calm=99;run(3);const b=gali.G.B;if(!b)return null;const f=s=>s.m?[s.m.id,Math.round(s.m.hp),s.vt|0,s.maha|0].join(','):'-';const h=b.host?[b.L[0],b.R[0]]:[b.R[0],b.L[0]];const t=b.turn+':'+h.map(f).join(' / ');if(b.turn!==window.lt){window.lt=b.turn;tr.push(t)}return b.turn}")
            if v is None and res[i]: res[i]='done'
            if v: res[i]='on'
        await asyncio.sleep(.002)
        if res==['done','done']: break
    t=[await a[1].evaluate("()=>tr") for a in A]; n=min(len(x) for x in t); bad=[k for k in range(n) if t[0][k]!=t[1][k]]
    print('turns',[len(x) for x in t],'different',bad[:5]); print('\n'.join(t[0][:12])); 
    print('B:\n'+'\n'.join(t[1]))
    print(A[0][2][:3],A[1][2][:3])
    for a in A: await a[0].close()
asyncio.run(main())
