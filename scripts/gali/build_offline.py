#!/usr/bin/env python3
"""Packs Gali Monsters into one file, games/gali-monsters/offline/game.txt: the download for phones and the copy inside the Android app.
Run it after changing anything in games/gali-monsters/js, data or index.html:
    cd scripts/gali && npm install && python3 build_offline.py
Pushing the new file to main also builds a new Android app (Actions > Build Gali Monsters APK)."""
import os
B=os.path.dirname(os.path.abspath(__file__)); G=os.path.join(os.path.dirname(os.path.dirname(B)),'games','gali-monsters')
import json,re,subprocess
def es(entry):
    return subprocess.run([B+'/node_modules/.bin/esbuild',entry,'--bundle','--format=iife','--minify','--charset=utf8','--log-level=error',
      "--define:import.meta.url=GM_URL",
      "--banner:js=var GM_URL='https://gm.local/js/x.js';"],check=True,capture_output=True,text=True,env={'NODE_PATH':B+'/node_modules','PATH':'/usr/bin:/bin:/usr/local/bin'}).stdout
main=es(G+'/js/main.js'); worker=es(G+'/js/sculptor.js')
data={k:json.load(open(f'{G}/data/{k}.json')) for k in ('lang','moves','heads')}
esc=lambda s:re.sub(r'</(script)',r'<\\/\1',s,flags=re.I)
boot='''window.GM_OFFLINE=1;
const D={};for(const k of ['lang','moves','heads'])D[k]=document.getElementById('d-'+k).textContent;
const F=window.fetch.bind(window);window.fetch=(u,o)=>{const m=/\\/data\\/(\\w+)\\.json/.exec(String(u));return m&&D[m[1]]?Promise.resolve(new Response(D[m[1]],{headers:{'Content-Type':'application/json'}})):F(u,o)};
const W=window.Worker;let url;window.Worker=function(){url||=URL.createObjectURL(new Blob(['const H=',JSON.stringify(D.heads),';self.fetch=()=>Promise.resolve(new Response(H));',document.getElementById('w').textContent],{type:'text/javascript'}));return new W(url)};'''
h=open(G+'/index.html').read()
h=re.sub(r'<script type="importmap">.*?</script>\s*','',h,flags=re.S)
h=re.sub(r'<meta name="robots"[^\n]*\n|<meta name="gm-build"[^\n]*\n|<link rel="(?:canonical|icon|apple-touch-icon)"[^\n]*\n|<script src="/supabase-config.js[^\n]*\n','',h)
h=h.replace('<meta charset="utf-8">','<meta charset="utf-8">\n<meta name="mobile-web-app-capable" content="yes">',1)
tags=''.join(f'<script type="application/json" id="d-{k}">{esc(json.dumps(v,ensure_ascii=False,separators=(",",":")))}</script>\n' for k,v in data.items())
tags+=f'<script type="text/plain" id="w">{esc(worker)}</script>\n<script>{boot}</script>\n<script>{esc(main)}</script>'
h=re.sub(r'<script type="module" src="js/main\.js[^"]*"></script>',lambda m:tags,h)
open(G+'/offline/game.txt','w').write(h); print(len(h))
