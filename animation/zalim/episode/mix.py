# voice + jungle beds + effects from shots.json, no music. -> mix.wav at -14 LUFS, peak under -1 dB
import json,subprocess,re,numpy as np
SR=48000;D=json.load(open('shots.json'));S=D['shots'];DUR=D['dur'];N=int(SR*DUR)
def ld(f):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout,np.float32).reshape(-1,2).copy()
rms=lambda a:20*np.log10(np.sqrt((a**2).mean())+1e-9)
def put(M,a,t,fi=.01,fo=.05,n=None):
    a=(a[:int(n*SR)] if n else a).copy();k=len(a);i=min(int(fi*SR),k);o=min(int(fo*SR),k)
    a[:i]*=np.linspace(0,1,i)[:,None];a[k-o:]*=np.linspace(1,0,o)[:,None]
    s=int(t*SR)
    if s<0: a=a[-s:];s=0
    e=min(N,s+len(a));M[s:e]+=a[:e-s]
vo=ld('vo.wav')[:N]
B=np.zeros((N,2),np.float32);X=np.zeros((N,2),np.float32)
C={k:ld(f'sfx/{k}.mp3') for k in('day','night','dawn')};C={k:a*10**(-rms(a)/20) for k,a in C.items()}
LV={'day':[('day',-38)],'dawn':[('dawn',-38)],'night':[('night',-37)],'dusk':[('day',-44),('night',-45)],'tense':[('night',-56)],'none':[]}
cur='day';seg=[]
for s in S:
    b=s.get('bed') or cur
    if seg and seg[-1][0]==b: seg[-1][2]=s['e']
    else: seg.append([b,s['s'],s['e']])
    cur=b
for j,(b,t0,t1) in enumerate(seg):
    for k,g in LV[b]:
        a=C[k];L=len(a)/SR;off=(j*3.7)%(L-4);a=np.concatenate([a[int(off*SR):],a[:int(off*SR)]])*10**(g/20);t=t0-.2
        while t<t1:
            n=min(L-.1,t1-t+.3);put(B,a,t,.4,.4,max(.9,n));t+=max(.5,n-.4)
R=np.random.default_rng(5);raw={};use=0;last={}
for s in S:
    for f in s['fx']:
        n,t,db,*mx=f;db+={'moan':-8,'roar2':-3,'roar':-3,'alarm':-3,'speaker':-2}.get(n,0)
        if n not in raw:
            a=ld(f'sfx/{n}.mp3');raw[n]=a/np.abs(a).max()
        a=raw[n]
        if n in('steps','growl','chuff','rustle','breath','pop','whoosh'):      # small pitch change so repeats don't sound copied
            r=R.uniform(.93,1.07);x=np.arange(0,len(a)-1,r);a=np.stack([np.interp(x,np.arange(len(a)),a[:,c]) for c in(0,1)],1).astype(np.float32)
        ln=mx[0] if mx and mx[0] else None;dur=min(len(a)/SR,ln or 99)
        put(X,a*10**(db/20),t,.02 if dur<1.5 or n.startswith('roar') else .15,min(.5,dur*.35),ln);use+=1
env=np.abs(vo).max(1);w=int(.12*SR);env=np.convolve(env,np.ones(w)/w,'same');k=np.clip(env/.05,0,1);r=int(.25*SR);k=np.maximum(k,np.concatenate([np.zeros(r),k[:-r]]))
M=B*(1-.35*k)[:,None]+X*(1-.55*k)[:,None];M[:len(vo)]+=vo;f=int(1.2*SR);M[-f:]*=np.linspace(1,0,f)[:,None]
subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_f32le','raw.wav'],input=M.astype(np.float32).tobytes())
def loud(p,af=''):
    o=subprocess.run(['ffmpeg','-hide_banner','-i',p,'-af',af+'ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr.split('Summary:')[1]
    return float(re.search(r'I:\s+(-?[\d.]+)',o)[1]),float(re.search(r'Peak:\s+(-?[\d.]+)',o)[1]),float(re.search(r'LRA:\s+(-?[\d.]+)',o)[1])
I,_,_=loud('raw.wav');G=-14-I
for _ in range(3):
    af=f'volume={G:.2f}dB,aresample=192000,alimiter=limit=0.84:attack=3:release=60:level=disabled,aresample=48000'
    subprocess.run(['ffmpeg','-y','-v','error','-i','raw.wav','-af',af,'-c:a','pcm_s16le','mix.wav'],check=True);i,p,l=loud('mix.wav')
    if abs(i+14)<.15: break
    G+=-14-i
print('segments',len(seg),'effects',use,'LUFS',i,'peak',p,'LRA',l)
# how loud is each 1-second block: is the roar the loudest moment?
m=ld('mix.wav');q=[rms(m[k*SR//2:k*SR//2+SR]) for k in range(int(DUR*2)-2)];o=np.argsort(q)[::-1][:12];print('loudest',[(round(k/2,1),round(float(q[k]),1)) for k in o])
t0=[s for s in S if s['p']=='She roars'][0]['s'];print('roar at',t0,'| silence before',round(rms(m[int((t0-2.4)*SR):int((t0-.1)*SR)]),1))
