# sheet.py a b [frac] : contact sheet of shots a..b (one frame each, or several with fracs)
import json,subprocess,sys,os,shutil
D=json.load(open('shots.json'))['shots'];a,b=int(sys.argv[1]),int(sys.argv[2]);fr=[float(x) for x in (sys.argv[3] if len(sys.argv)>3 else '.55').split(',')];cols=int(sys.argv[4]) if len(sys.argv)>4 else 4
L=[(s,s['s']+(s['e']-s['s'])*f) for s in D[a:b] for f in fr];o=f'sh/{a}';shutil.rmtree(o,ignore_errors=True);os.makedirs(o)
ps=[subprocess.Popen(['node','frames.js',o,'list',','.join(f'{t:.2f}' for _,t in L[k::4])]) for k in range(4) if L[k::4]];[p.wait() for p in ps]
inp=[];fl=[]
for i,(s,t) in enumerate(L):
    inp+=['-i',f'{o}/{t:06.2f}.jpg'];fl.append(f"[{i}]scale=600:-1,drawtext=text='{s['i']} {t:.1f} d{s['e']-s['s']:.1f}':x=6:y=314:fontsize=20:fontcolor=white:box=1:boxcolor=black@.6[v{i}]")
lay='|'.join(f'{(i%cols)*600}_{(i//cols)*338}' for i in range(len(L)))
subprocess.run(['ffmpeg','-v','error','-y',*inp,'-filter_complex',';'.join(fl)+';'+''.join(f'[v{i}]' for i in range(len(L)))+f'xstack=inputs={len(L)}:layout={lay}:fill=black',f'-q:v','3','-frames:v','1',f'sheet{a}.jpg'],check=True)
