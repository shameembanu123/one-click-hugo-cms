# shorten pauses in each voice file, keep per-word times in step -> vo/<id>.wav, w_<id>.json
import json,subprocess,numpy as np
SR=48000
for L in json.load(open('lines.json')):
    i=L['id'];a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'vo/{i}.mp3','-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout,np.float32)
    h=SR//100;e=np.array([np.sqrt((a[k*h:k*h+h]**2).mean()) for k in range(len(a)//h)]);q=e<.006
    A=json.load(open(f'vo/{i}.json'));ch=A['characters'];s=A['character_start_times_seconds'];en=A['character_end_times_seconds']
    W=[];cur=None
    for c,x,y in zip(ch,s,en):
        if c.isspace(): cur=None;continue
        if cur is None: cur=[c,x,y];W.append(cur)
        else: cur[0]+=c;cur[2]=y
    keep=np.ones(len(a),bool);cuts=[];k=0
    while k<len(q):
        if q[k]:
            j=k
            while j<len(q) and q[j]: j+=1
            t0,t1=k/100,j/100;n=t1-t0
            prev=[w for w in W if w[1]<t0+.05];p=prev[-1][0][-1] if prev else ''
            tgt=.10 if k==0 else .25 if j>=len(q) else .30 if p in '.?!' else .16
            if n>tgt+.04:
                m=(n-tgt);c0=t0+tgt*.55;cuts.append((c0,c0+m));keep[int(c0*SR):int((c0+m)*SR)]=False
            k=j
        else: k+=1
    f=lambda t:t-sum(min(t,b)-x for x,b in cuts if t>x)
    b=a[keep].copy();pos=0
    for x,y in cuts:   # 6 ms fade at each join
        p=int(f(x)*SR);r=int(.006*SR)
        if r<p<len(b)-r: b[p-r:p]*=np.linspace(1,0,r);b[p:p+r]*=np.linspace(0,1,r)
    subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-ac','2','-c:a','pcm_f32le',f'vo/{i}.wav'],input=b.tobytes())
    json.dump([[w,round(f(x),3),round(f(y),3)] for w,x,y in W],open(f'w_{i}.json','w'));print(i,round(len(a)/SR,1),'->',round(len(b)/SR,1),'cuts',len(cuts))
