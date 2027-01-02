# joins the eight voice files, adds planned silences, writes vo.wav + web/words.js
import json,re,subprocess,numpy as np
SR=48000
exec(open('tts.py').read().split('only=')[0])
GAP={0:1.9,1:.75,2:.75,3:.8,4:.9,5:.8,6:1.0,7:4.2}          # after each section (0 = title card)
INS=[(0,'straight at the tigress',.55),(0,'on his land',.25),(1,'now theyre gone',.35),(2,'theres the other one',1.1),(2,'had to be him',.3),(4,'neither of them moves',2.7),(4,'she roars',1.5),(4,'she backs down',.5),
 (5,'name its now',1.9),(5,'just sitting',.35),(5,'werent far away',1.3),(5,'second birthday',.5),(7,'not one',.35),(7,'found dead',.5),(7,'the cruel one',.3)]
nz=lambda w:re.sub(r'[^a-z0-9]','',w.lower())
W=[];out=[];T=0.0;secT=[]
for i in range(len(secs)):
    a=json.load(open(f'vo/{i}.json'));ch,st,en=a['characters'],a['character_start_times_seconds'],a['character_end_times_seconds']
    ws=[];cur=None
    for c_,s,e in zip(ch,st,en):
        if c_.isspace(): cur=None;continue
        if cur is None: cur=[c_,s,e];ws.append(cur)
        else: cur[0]+=c_;cur[2]=e
    au=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'vo/{i}.mp3','-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout,np.float32).copy()
    cuts=[]
    for (k,p,x) in INS:
        if k!=i: continue
        q=p.split();ix=[j for j in range(len(ws)) if [nz(w[0]) for w in ws[j:j+len(q)]]==q];assert ix,(i,p)
        j=ix[0]+len(q)-1;nx=ws[j+1][1] if j+1<len(ws) else ws[j][2]+.3
        # quietest point in the gap
        lo,hi=int((ws[j][2])*SR),int(nx*SR);r=min(range(lo,max(lo+1,hi-480),480),key=lambda z:np.abs(au[z:z+480]).mean()) if hi-lo>960 else hi
        cuts.append((r/SR,x))
    cuts.sort();end=ws[-1][2]+.12;au=au[:int(end*SR)];n=int(.06*SR);au[-n:]*=np.linspace(1,0,n);print(i,'short by',round(end-len(au)/SR,3));au=np.pad(au,(0,max(0,int(end*SR)-len(au))))
    secT.append(round(T,3));pos=0;off=T
    for tc,x in cuts+[(end,GAP[i])]:
        out.append(au[int(pos*SR):int(tc*SR)]);
        for w in ws:
            if pos<=w[1]<tc: W.append([w[0],round(w[1]+off,3),round(w[2]+off,3),i])
        out.append(np.zeros(int(x*SR),np.float32));off+=x;pos=tc
    T=off+end
v=np.concatenate(out);D=len(v)/SR
subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','vo.wav'],input=v.astype(np.float32).tobytes())
open('web/words.js','w').write('window.WORDS='+json.dumps(W)+f';window.DUR={D:.3f};window.SEC={json.dumps(secT)};')
print('dur',round(D,2),'sections',secT,'words',len(W))
