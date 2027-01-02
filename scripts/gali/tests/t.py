import asyncio,mimetypes,sys,json
from playwright.async_api import async_playwright
import os
B=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); G=os.path.join(os.path.dirname(os.path.dirname(B)),'games','gali-monsters'); T=B+'/node_modules/three'; OUT=B+'/tests/out'; os.makedirs(OUT,exist_ok=True)
async def open_game(p,save=None,off=False,w=390,h=760,hash='',init=None):
    b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    c=await b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True)
    async def route(r):
        u=r.request.url
        if 'gm.test/' in u:
            f=u.split('gm.test/')[1].split('?')[0].split('#')[0] or 'index.html'
            try: body=open(G+('/offline/game.txt' if off and f=='index.html' else '/'+f),'rb').read()
            except Exception: print('404',f); return await r.fulfill(status=404)
            return await r.fulfill(body=body,content_type='text/html' if f=='index.html' else mimetypes.guess_type(f)[0] or 'text/plain')
        if 'three@0.180.0/' in u: return await r.fulfill(body=open(T+'/'+u.split('three@0.180.0/')[1],'rb').read(),content_type='text/javascript')
        await r.abort()
    await c.route('**/*',route); pg=await c.new_page(); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)+' '+str(getattr(e,'stack',''))[:400])); pg.on('console',lambda m:m.type=='error' and 'ERR_FAILED' not in m.text and errs.append(m.text[:500]))
    if save is not None: await pg.add_init_script("if(!localStorage.getItem('gali-monsters-1'))localStorage.setItem('gali-monsters-1',%s)"%json.dumps(json.dumps(save)))
    if init: await pg.add_init_script(init)
    await pg.goto('https://gm.test/index.html'+hash)
    try: await pg.wait_for_function('window.galiReady',timeout=90000)
    except Exception as e: print('BOOT FAIL',errs[:6],await pg.inner_text('#loadtext')); raise
    return b,pg,errs
SAVE={'v':2,'ch':9,'intro':1,'name':'Kabir','team':[],'bag':{'matka':20,'barfi':5,'kahani':3,'lavastone':3},'money':90000,'region':'mohalla','visited':['mohalla','bazaar','ghat','khet','haveli','station','beach','desert','jungle','pahaad','chai','metro','jwala','sky'],'pos':[0,0,6],'yaw':3.14,'hour':13,'badges':['pinky','mithailal','salim','kishan','chaudhary','balwaan','noor','tashi'],'hunar':['Udaan'],'flags':{'cine':9,'v2note':1,'hint_khaas':1,'tut2':1},'opts':{'clock':False,'weather':'Clear'}}

import time as _t
_d=_t.localtime(); SAVE['x']={'login':{'d':f'{_d.tm_year}-{_d.tm_mon}-{_d.tm_mday}','n':1,'best':1},'cheat':{'on':1,'calm':1}}
LIB="""window.galiSkip=1;window.run=(n,dt=1/20)=>{for(let i=0;i<n;i++)gali.step(1,dt)};window.shotOn=()=>{window.galiSkip=0;gali.step(3,1/30);window.galiSkip=1};window.mk=(l)=>l.map(([i,v,b])=>gali.make(i,v,{bond:b??20,ch:0}));"""
async def begin(pg,team,n=40):
    await pg.evaluate("(t)=>{gali.S.team=mk(t);gali.start(false)}",team)
    for i in range(n): await pg.evaluate("()=>run(4)"); await pg.wait_for_timeout(50)
async def snap(pg,name):
    await pg.evaluate("()=>{window.galiSkip=0;gali.step(4,1/30)}"); await pg.wait_for_timeout(150); await pg.screenshot(path=f'{OUT}/{name}.png'); await pg.evaluate("()=>{window.galiSkip=1}")
def sheetimg(names,out='p',H=900):
    from PIL import Image
    L=[Image.open(f'{OUT}/{n}.png').convert('RGB') for n in names]; L=[i.resize((int(i.width*H/i.height),H)) for i in L]
    o=Image.new('RGB',(sum(i.width for i in L)+10*len(L),H)); x=0
    for i in L: o.paste(i,(x,0)); x+=i.width+10
    o.save(f'{OUT}/{out}.png')
