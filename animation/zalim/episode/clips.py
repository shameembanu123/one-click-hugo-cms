# cut footage frames for every video shot (skips shots already cut with the same settings)
import json,subprocess,os,shutil
from concurrent.futures import ThreadPoolExecutor as P
D=json.load(open('shots.json'));FULL={'39':(0,135,1440,810),'31':None}
def go(s):
    if not s.get('v'): return
    n=int(round((s['e']-s['s'])*30))+2;o=f"web/v/{s['i']}";key=json.dumps([s['v'],s['ss'],s.get('sp'),s.get('crop'),n])
    if os.path.exists(o+'/key') and open(o+'/key').read()==key: return
    shutil.rmtree(o,ignore_errors=True);os.makedirs(o)
    c=s.get('crop') or ((0,135,1440,810) if s['v'].startswith('39') else None);vf=''
    if c: vf+=f"crop={c[2]}:{c[3]}:{c[0]}:{c[1]},"
    sp=s.get('sp') or 1
    vf+=f"setpts=PTS/{sp},fps=30,scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080"
    if c and c[2]<1500: vf+=',unsharp=5:5:0.7'
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(s['ss']),'-i',f"px/{s['v']}.mp4",'-vf',vf,'-frames:v',str(n),'-q:v','3',o+'/%03d.jpg'],check=True)
    g=len(os.listdir(o));
    if g<n: print('SHORT',s['i'],s['p'],g,n)
    open(o+'/key','w').write(key)
with P(3) as p: list(p.map(go,D['shots']))
