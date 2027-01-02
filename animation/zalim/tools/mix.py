# voice + ambience + effects, no music
import subprocess,numpy as np
SR=48000;D=57.4;N=int(SR*D)
def ld(f,g=0,norm=None):
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout,np.float32).reshape(-1,2).copy()
    if norm is not None: a*=10**(norm/20)/max(1e-6,np.abs(a).max())
    return a*10**(g/20)
vo=ld('smp/vo.mp3');M=np.zeros((N,2),np.float32)
def put(a,t,fi=.01,fo=.05,n=None):
    a=a[:int(n*SR)] if n else a;a=a.copy();k=len(a);i=int(fi*SR);o=min(int(fo*SR),k);a[:i]*=np.linspace(0,1,i)[:,None];a[k-o:]*=np.linspace(1,0,o)[:,None];s=int(t*SR);e=min(N,s+k);M[s:e]+=a[:e-s]
S='smp/sfx/'
day=ld(S+'day.mp3');nig=ld(S+'night.mp3')
rms=lambda a:20*np.log10(np.sqrt((a**2).mean()))
day*=10**((-38-rms(day))/20);nig*=10**((-37-rms(nig))/20)
def bed(a,t0,t1):
    L=len(a)/SR;t=t0
    while t<t1:
        n=min(L-.1,t1-t+.35);put(a,max(0,t-.15),.3,.35,n);t+=n-.35
for a,s,e in[(day,0,5.95),(nig,5.95,9.2),(day,9.2,29.05),(nig,29.05,41.1),(day,41.1,57.4)]: bed(a,s,e)
put(ld(S+'growl.mp3',norm=-17),5.0,.3,.6,2.2)
put(ld(S+'steps.mp3',norm=-20),6.0,.2,.4,3.0);put(ld(S+'steps.mp3',norm=-20),10.9,.2,.4,3.4);put(ld(S+'steps.mp3',norm=-21),41.3,.2,.4,3.0);put(ld(S+'steps.mp3',norm=-22),53.3,.2,.6,3.6)
put(ld(S+'growl.mp3',norm=-21),28.1,.3,.6,1.5)
put(ld(S+'shutter.mp3',norm=-9),36.0)
put(ld(S+'thud.mp3',norm=-14),49.55);put(ld(S+'roar.mp3',norm=-15),49.5,.02,.5,1.45)
put(ld(S+'growl.mp3',norm=-20),47.6,.2,.5,1.4)
for t in(7.95,14.15,23.0,33.05,54.35): put(ld(S+'whoosh.mp3',norm=-25),t-.35)
# duck the bed a little under the voice
env=np.abs(vo).max(1);w=int(.12*SR);env=np.convolve(env,np.ones(w)/w,'same');g=1-.35*np.clip(env/.05,0,1);M[:len(g)]*=g[:,None]
M[:len(vo)]+=vo[:N];f=int(.9*SR);M[-f:]*=np.linspace(1,0,f)[:,None]
subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','smp/raw.wav'],input=M.astype(np.float32).tobytes())
