"""Films scripted tours of real pages (or the sheet demo) frame by frame. rec.py name [preview]"""
import sys,subprocess,os,hashlib,math
from playwright.sync_api import sync_playwright
W,H,FPS=1280,720,30
CUR='''(()=>{const c=document.createElement('div');c.id='__cur';c.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;width:26px;height:26px;pointer-events:none;transform:translate(640px,400px)';c.innerHTML='<svg width="26" height="26" viewBox="0 0 24 24"><path d="M4 2l15 11-6.6 1.1L16 21l-3 1.4-3.5-6.8L4.6 20z" fill="#fff" stroke="#17130f" stroke-width="1.5"/></svg>';
const p=document.createElement('div');p.id='__cap';p.style.cssText='position:fixed;left:50%;bottom:34px;transform:translateX(-50%);z-index:2147483646;padding:12px 22px;border-radius:14px;background:rgba(23,19,15,.92);color:#fff;font:600 21px/1.35 Inter,Arial,sans-serif;max-width:980px;text-align:center;pointer-events:none;opacity:0;white-space:nowrap';document.documentElement.append(c,p)})()'''
HIDE='.mk-consent,#mkConsent,.mk-calm-btn,.site-command-hint,.theme-dock,.cookie-banner,#aiHelper,.ai-fab{display:none!important}html{scroll-behavior:auto!important}'
class Film:
    def __init__(s,g,name,preview): s.g,s.n,s.prev=g,0,preview; s.x,s.y=640,400; s.cap=''; s.sheet=[]; s.t=0
    def open(s,name):
        s.name=name
        if not s.prev:
            s.p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate',str(FPS),'-i','-','-vf','format=yuv420p','-c:v','libx264','-crf','25','-preset','slow','-movflags','+faststart',f'out/{name}.tmp.mp4'],stdin=subprocess.PIPE)
    def frame(s,mark=False):
        if s.prev:
            if mark: s.sheet.append(s.g.screenshot(type='jpeg',quality=80))
        else: s.p.stdin.write(s.g.screenshot(type='jpeg',quality=92))
        s.n+=1
    def go(s,url,js=''):
        s.g.goto(url,wait_until='load'); s.g.add_style_tag(content=HIDE); s.g.wait_for_timeout(900); s.g.evaluate(CUR); 
        if js: s.g.evaluate(js); s.g.wait_for_timeout(300)
        s.g.evaluate('([x,y,t])=>{__cur.style.transform=`translate(${x}px,${y}px)`;__cap.textContent=t;__cap.style.opacity=t?1:0}',[s.x,s.y,s.cap])
    def say(s,t): s.cap=t; s.g.evaluate('t=>{__cap.textContent=t;__cap.style.opacity=t?1:0}',t)
    def hold(s,sec,mark=True):
        n=round(sec*FPS)
        if s.prev: s.g.wait_for_timeout(250); s.frame(mark); s.n+=n-1; return
        for _ in range(n): s.frame()
    def to(s,x,y,sec=.6):
        x0,y0=s.x,s.y; n=1 if s.prev else round(sec*FPS)
        for i in range(1,n+1):
            k=i/n; k=k*k*(3-2*k); s.g.evaluate('([x,y])=>{__cur.style.transform=`translate(${x}px,${y}px)`}',[x0+(x-x0)*k,y0+(y-y0)*k]); s.frame()
        if s.prev: s.n+=round(sec*FPS)-1
        s.x,s.y=x,y
    def at(s,sel,sec=.6):
        b=s.g.locator(sel).first.bounding_box(); s.to(b['x']+b['width']*.5,b['y']+b['height']*.55,sec)
    def click(s,sel,sec=.6,js=False):
        s.at(sel,sec)
        if js: s.g.evaluate('q=>document.querySelector(q).click()',sel)
        else: s.g.locator(sel).first.click(force=True)
        s.g.evaluate("()=>{const r=document.createElement('div');r.style.cssText=`position:fixed;left:${0}px;top:0;z-index:2147483645;width:34px;height:34px;margin:-14px;border-radius:50%;border:3px solid #9A4B24;pointer-events:none;transform:${__cur.style.transform}`;document.documentElement.append(r);setTimeout(()=>r.remove(),900)}")
    def scroll(s,dy,sec=1.2):
        y0=s.g.evaluate('scrollY'); n=1 if s.prev else round(sec*FPS)
        for i in range(1,n+1):
            k=i/n; k=k*k*(3-2*k); s.g.evaluate('y=>scrollTo(0,y)',y0+dy*k); s.frame()
        if s.prev: s.n+=round(sec*FPS)-1
    def type(s,sel,text):
        s.g.locator(sel).first.click(force=True)
        for ch in text: s.g.keyboard.type(ch); [s.frame() for _ in range(1 if s.prev else 3)]
    def close(s):
        print(s.name,s.n,'frames',round(s.n/FPS,1),'s')
        if s.prev:
            from PIL import Image; import io
            im=[Image.open(io.BytesIO(b)).resize((480,270)) for b in s.sheet]; c=4; o=Image.new('RGB',(c*484,(len(im)+c-1)//c*274),'white')
            for i,a in enumerate(im): o.paste(a,(i%c*484,i//c*274))
            o.save(f'out/{s.name}-sheet.jpg',quality=82)
        else: s.p.stdin.close(); assert s.p.wait()==0; os.replace(f'out/{s.name}.tmp.mp4',f'out/{s.name}.mp4')
A='http://127.0.0.1:8124/'; M='http://127.0.0.1:8123/'
def aurelia(f):
    f.cap='AURELIA: a storefront for women’s accessories'; f.go(A+'index.html',"localStorage.setItem('x','1');[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()=='OK').forEach(b=>b.click())"); f.hold(2.4)
    f.scroll(620,1.4); f.say('Categories, new arrivals and offers'); f.hold(1.8)
    f.go(A+'earrings.html'); f.say('Search, sort and filter 100 products'); f.scroll(300,1); f.hold(1.2)
    sel=f.g.locator('select'); f.at('select',.5); sel.nth(1).select_option(index=1); f.hold(1.6)
    f.say('Save favourites to a wishlist'); hearts=f.g.locator('main button:has-text("♡")'); 
    if hearts.count()>1:
        b=hearts.nth(0).bounding_box(); f.to(b['x']+b['width']/2,b['y']+b['height']/2,.5); hearts.nth(0).click(force=True); f.hold(.8)
    f.hold(.8)
    f.go(A+'gift-guide.html'); f.say('Gift guide for people who are not sure'); f.hold(1.6); f.scroll(420,1.2); f.hold(1.2)
    f.go(A+'categories.html'); f.say('12 categories, one design'); f.hold(1.2); f.scroll(520,1.4); f.hold(1.4)
    f.say('See the live demo: link below'); f.hold(2)
def princeos(f):
    f.cap='marketerr.OS: this website'; f.go(M); f.hold(2.4); f.scroll(760,1.3); f.say('Every part of the site has one clear entry point'); f.hold(1.6)
    f.scroll(-760,.6); f.say('Press / to find any page'); f.g.keyboard.press('/'); f.g.wait_for_timeout(500); f.hold(.8); f.type('.mk-pbox input','roas'); f.hold(1.6); f.g.keyboard.press('Escape')
    f.say('Nine colour themes, remembered on your device'); 
    for t in ('midnight','rose','pearl','cream'): f.g.evaluate("t=>document.documentElement.setAttribute('data-prince-theme',t)||document.body.setAttribute('data-prince-theme',t)",t); f.hold(.9)
    f.go(M+'hi/'); f.say('English and Hindi'); f.hold(1.8)
    f.go(M+'roas-calculator'); f.say('Free tools that work in the browser'); f.scroll(330,.9); f.type('#rc-spend','20000'); f.type('#rc-orders','70'); f.scroll(f.g.evaluate("document.querySelector('#rcAct').getBoundingClientRect().top-380"),.8); f.hold(1.8)
    f.go(M+'work'); f.say('Case studies with decisions and limits'); f.hold(1); f.scroll(640,1.3); f.hold(1.4)
def proto(f):
    f.cap='Nova: an assistant that answers from published facts'; f.go(M+'studio'); f.hold(2.2)
    f.click('#botOrb',.7); f.g.wait_for_timeout(500); f.hold(1.1); f.say('Ask in your own words'); f.type('#botInput','How much does a website cost?'); f.g.keyboard.press('Enter'); f.hold(1.2); f.g.wait_for_timeout(1500); f.hold(3)
    f.say('It points to the right page'); f.type('#botInput','Where is the resume?'); f.g.keyboard.press('Enter'); f.g.wait_for_timeout(200); f.hold(3.2)
    f.go(M+'nova'); f.say('When it does not know, it says so and gives a contact'); f.hold(1.6); f.scroll(520,1.4); f.hold(1.8)
def sheet(kind):
    def run(f):
        f.g.goto('file:///home/claude/video/sheet.html?k='+kind); f.g.wait_for_timeout(500); T=f.g.evaluate('window.DURATION'); n=round(T*FPS); marks={round(m*FPS) for m in f.g.evaluate('window.MARKS')}
        for i in range(n):
            if f.prev and i not in marks: f.n+=1; continue
            f.g.evaluate('t=>window.seek(t)',i/FPS); f.frame(True)
    return run
FILMS={'aurelia':aurelia,'prince-os':princeos,'ai-prototype':proto,'multybyte':sheet('multybyte'),'image-sync':sheet('image-sync'),'product-data':sheet('product-data')}
def pic(route):
    h=int(hashlib.md5(route.request.url.split('?')[0].encode()).hexdigest(),16); a=['#f7dfe5','#efe3d3','#e7e2f1','#dfeae4','#f6e6cf','#e3e9f2'][h%6]; k=h//7%4
    sh=['<circle cx="200" cy="170" r="26" fill="#d4a94e"/><path d="M200 196v44" stroke="#d4a94e" stroke-width="5"/><path d="M200 236l34 46-34 52-34-52z" fill="#b75d79"/>','<circle cx="200" cy="215" r="74" fill="none" stroke="#d4a94e" stroke-width="13"/><path d="M200 108l28 30-28 34-28-34z" fill="#b75d79"/>','<path d="M96 120q104 190 208 0" fill="none" stroke="#d4a94e" stroke-width="8"/><circle cx="200" cy="232" r="30" fill="#b75d79"/><circle cx="200" cy="232" r="12" fill="#fff6"/>','<rect x="112" y="160" width="176" height="126" rx="26" fill="#b75d79"/><path d="M150 160q50-78 100 0" fill="none" stroke="#8d4059" stroke-width="10"/><circle cx="200" cy="214" r="12" fill="#d4a94e"/>'][k]
    route.fulfill(status=200,content_type='image/svg+xml',body=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="{a}"/><ellipse cx="200" cy="338" rx="110" ry="12" fill="#0001"/>{sh}</svg>')
name,prev=sys.argv[1],len(sys.argv)>2
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--force-color-profile=srgb']); c=b.new_context(viewport={'width':W,'height':H},service_workers='block',reduced_motion='reduce')
    c.route('**/*',lambda r:pic(r) if 'images.unsplash.com' in r.request.url else (r.continue_() if r.request.url.startswith(('http://127','file:','data:','blob:')) else r.abort()))
    c.add_init_script("try{sessionStorage.setItem('marketerr:intro','1');localStorage.setItem('mkConsent','denied');localStorage.setItem('mk:consent','denied');localStorage.setItem('mkCalm','1')}catch(e){}")
    g=c.new_page(); g.on('pageerror',lambda e:print('ERR',str(e)[:120])); f=Film(g,name,prev); f.open(name); FILMS[name](f); f.close(); b.close()
