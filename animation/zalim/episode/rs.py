# rs.py a b fracs cols name : contact sheet straight from the rendered frames
import json,subprocess,sys
S=json.load(open('shots.json'))['shots'];a,b=int(sys.argv[1]),int(sys.argv[2]);fr=[float(x) for x in sys.argv[3].split(',')];cols=int(sys.argv[4])
L=[(s,int(s['s']*30+.5)+int((s['e']-s['s'])*30*f)) for s in S[a:b] for f in fr];inp=[];fl=[]
W,H=384,216
for i,(s,n) in enumerate(L):
    inp+=['-i',f'fr/{n:05d}.jpg'];fl.append(f"[{i}]scale={W}:{H},drawtext=text='{s['i']} {n/30:.1f}':x=4:y=196:fontsize=16:fontcolor=white:box=1:boxcolor=black@.6[v{i}]")
lay='|'.join(f'{(i%cols)*W}_{(i//cols)*H}' for i in range(len(L)))
subprocess.run(['ffmpeg','-v','error','-y',*inp,'-filter_complex',';'.join(fl)+';'+''.join(f'[v{i}]' for i in range(len(L)))+f'xstack=inputs={len(L)}:layout={lay}:fill=black','-q:v','3','-frames:v','1',f'{sys.argv[5]}.jpg'],check=True)
