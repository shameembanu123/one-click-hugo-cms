# where does the sound of each word after a pause really start, compared with words.js?
import json,re,subprocess,numpy as np,sys
SR=16000;f=sys.argv[1] if len(sys.argv)>1 else 'vo.wav'
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout,np.float32)
w=json.loads(re.search(r'WORDS=(\[.*?\]);',open('web/words.js').read(),re.S).group(1));e=np.sqrt(np.convolve(v**2,np.ones(160)/160,'same'));D=[]
for a,b in zip(w,w[1:]):
    if b[1]-a[2]>.3:
        lo,hi=int((b[1]-.3)*SR),int((b[1]+.3)*SR);q=e[lo:hi]
        sil=np.where(q<.006)[0]
        if len(sil):
            g=np.split(sil,np.where(np.diff(sil)>1)[0]+1);g=max(g,key=len);D.append((b[3],(lo+g[-1])/SR-b[1],b[1],b[0]))
for s in range(8):
    x=[d[1] for d in D if d[0]==s];print('section',s,'n',len(x),'median',round(float(np.median(x)),3),'worst',round(max(x,key=abs),2))
