# render.py            -> every frame, 4 processes
# render.py 12,40-45   -> only those shots again
import json,subprocess,sys,time
D=json.load(open('shots.json'));S=D['shots'];F=lambda t:int(round(t*30))
if len(sys.argv)>1:
    I=[]
    for p in sys.argv[1].split(','):
        a,*b=p.split('-');I+=range(int(a),int(b[0] if b else a)+1)
    R=[(F(S[i]['s']),F(S[i]['e'])) for i in I]
else: R=[(0,F(D['dur']))]
fr=[f for a,b in R for f in range(a,b)]
# split into small blocks and hand them out so all four finish together
B=[];
for a,b in R:
    for x in range(a,b,150): B.append((x,min(b,x+150)))
q=[B[k::4] for k in range(4)];t=time.time()
def cmd(L): return ';'.join(f'node frames.js fr 30 {a} {b}' for a,b in L)
ps=[subprocess.Popen(cmd(L),shell=True) for L in q if L];[p.wait() for p in ps]
print('frames',len(fr),'sec',round(time.time()-t))
