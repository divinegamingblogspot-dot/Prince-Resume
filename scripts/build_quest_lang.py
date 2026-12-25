#!/usr/bin/env python3
"""Aiko's Quest in Hindi and Hinglish. Builds games/lang/hi.json and hx.json from scripts/quest-lang/*.txt.
s*.txt: the story, chapter by chapter in the order of games/story.json: title first, then every line, "Hindi | Hinglish".
        A line that comes back in a later chapter is written only there.
u*.txt: everything else, "English => Hindi | Hinglish". Without the last part the Hinglish player sees the English words.
#  stands for a number and {} for a name. Afterwards rebuild the game, so that the new files are asked for."""
import json,re,sys,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';D=R+'scripts/quest-lang/'
st=json.load(open(R+'games/story.json'))['chapters'];hi={};hx={};bad=0
later=[set(t for c in st[i+1:] for _,t,*_r in c['lines']) for i in range(len(st))]
txt=''.join(open(D+f,encoding='utf-8').read()+'\n' for f in sorted(os.listdir(D)) if re.match(r's\d.*\.txt$',f))
ch={}
for l in txt.split('\n'):
    l=l.strip()
    if not l: continue
    m=re.match(r'^# (\d+)$',l)
    if m: cur=ch.setdefault(int(m[1]),[]);continue
    cur.append(l)
done=set()
def put(en,l):
    global bad
    if l.count(' | ')!=1: print('SPLIT',en[:50],'=>',l[:80]);bad+=1;return
    a,b=l.split(' | ');hi[en]=a.strip();hx[en]=b.strip()
    for t in (a,b):
        if len(re.findall(r'"',en))%2==0 and len(re.findall(r'"',t))%2: print('QUOTE',en[:60]);bad+=1
for i,c in enumerate(st,1):
    want=[c['title']];
    for _,t,*_r in c['lines']:
        if t in later[i-1] or t in done or t in want or t in('...',): continue
        want.append(t)
    done|=set(want);got=ch.get(i)
    if not got: print('missing chapter',i);continue
    if len(got)!=len(want):
        print('COUNT',i,len(want),len(got));bad+=1
        for a,b in zip(want,got): print('   ',a[:40],'=>',b[:40])
        continue
    for a,b in zip(want,got): put(a,b)
# other files: "English => hindi | hinglish"; hinglish left out = same as English
for f in sorted(os.listdir(D)):
    if not re.match(r'u\d.*\.txt$',f): continue
    for l in open(D+f,encoding='utf-8'):
        l=l.rstrip('\n')
        if not l.strip(): continue
        if ' => ' not in l: print('NOARROW',l[:80]);bad+=1;continue
        en,r=l.split(' => ',1);p=r.split(' | ')
        if en in hi and hi[en]!=p[0]: print('TWICE',en[:60])
        if en.count('#')!=p[0].count('#') or (len(p)>1 and en.count('#')!=p[1].count('#')): print('HASH',en[:70],'=>',r[:90]);bad+=1
        hi[en]=p[0].strip()
        if len(p)>1: hx[en]=p[1].strip()
os.makedirs(R+'games/lang',exist_ok=True)
for n,m in(('hi',hi),('hx',hx)):
    json.dump(m,open(R+'games/lang/'+n+'.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'),sort_keys=True)
print(len(hi),len(hx),'problems',bad,[os.path.getsize(R+'games/lang/'+n+'.json') for n in('hi','hx')])
