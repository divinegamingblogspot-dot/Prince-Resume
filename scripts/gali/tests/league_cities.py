import asyncio,sys,copy
import os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from t import *
FL="""()=>{const G=gali.G,W=G.W,S=W.solid,B=W.R.bounds,st=.4,nx=Math.ceil((B[1]-B[0])/st),nz=Math.ceil((B[3]-B[2])/st),seen=new Uint8Array((nx+1)*(nz+1));
 const free=(x,z,y)=>{for(const s of S){if(s.y1<=y+.47||s.y0>=y+1.3)continue;const cx=Math.max(s.x0,Math.min(x,s.x1)),cz=Math.max(s.z0,Math.min(z,s.z1));if((x-cx)**2+(z-cz)**2<.0576)return false}return true};
 const id=(i,j)=>j*(nx+1)+i,Q=[[Math.round((0-B[0])/st),Math.round((18-B[2])/st)]];seen[id(...Q[0])]=1;while(Q.length){const [i,j]=Q.pop();for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const u=i+a,v=j+b;if(u<0||v<0||u>nx||v>nz||seen[id(u,v)])continue;const x=B[0]+u*st,z=B[2]+v*st;if(!free(x,z,0)&&!free(x,z,.3))continue;seen[id(u,v)]=1;Q.push([u,v])}}
 const near=(x,z,r)=>{for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++)if(seen[id(i,j)]&&Math.hypot(B[0]+i*st-x,B[2]+j*st-z)<r)return true;return false};
 const bad=[];for(const k in G.people){const p=G.people[k];if(!p?.npc)continue;const a=p.npc.front||p.npc.at;if(!near(a[0],a[2],(p.npc.reach||2)*.8))bad.push(k)}
 const c=W.R.city;if(c?.chal==='diya'){const f=c.flip,sea=c.plan==='sea';[[3.4*f*(sea?-1:1),-36.2],[(sea?-24:23.6)*f,-15.2],[-23.4*f,-35.6]].forEach((p,i)=>{if(!near(p[0],p[1],1.3))bad.push('diya'+i)})}
 if(!near(0,-46,1))bad.push('court');const A=W.R.areas.map(a=>{let n=0,t=0;for(let x=a[0]+.3;x<a[1];x+=.7)for(let z=a[2]+.3;z<a[3];z+=.7){t++;if(near(x,z,.5)&&free(x,z,0))n++}return Math.round(100*n/t)+a[5]});return [bad,A.join(' '),G.info?.tri]}"""
async def main():
  async with async_playwright() as p:
    s=copy.deepcopy(SAVE); s['flags']['lgtold']=1
    b,pg,errs=await open_game(p,s,hash='#test'); E=pg.evaluate
    await E(LIB+';0'); await begin(pg,[['chaibadshah',60],['ajdahaadhish',60]])
    ids=await E("()=>gali.G.lg.CITIES.map(c=>c.id).concat(['f_uttar','f_dweep','f_bharat'])")
    for k in ids:
        await E("(k)=>{gali.G.mode='play';window.ok=0;gali.G.lg.ride(k).then(()=>window.ok=1,e=>{window.ok='ERR '+e.stack})}",k); need=2 if k[0]=='f' else 7
        for i in range(4000):
            await E("()=>{gali.G.calm=99;run(2)}"); await pg.wait_for_timeout(6)
            v=await E("()=>ok&&Object.values(gali.G.people).filter(p=>p&&p.npc&&!p.npc.chat).length")
            if v and (v is True or isinstance(v,str) or v>=need): break
        q=await E(FL); w=await E("()=>{let n={};for(let i=0;i<1;i++);return 0}")
        print(k,v,q,errs[:2],flush=True)
    print('ERR',errs); await b.close()
asyncio.run(main())
