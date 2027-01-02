s=$1
ffmpeg -v error -y -i out/$s.mp4 -vn -ac 1 -b:a 96k chk_$s.mp3
curl -s -m 100 -X POST -H 'xi-api-key: dummy' -F model_id=scribe_v1 -F timestamps_granularity=word -F language_code=en -F file=@chk_$s.mp3 https://api.elevenlabs.io/v1/speech-to-text > stt_$s.json
ffmpeg -v error -y -i out/$s.mp4 -vf "fps=2,scale=150:-1,tile=21x4:padding=2" -frames:v 1 d_$s.jpg
echo "== $s $(ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,r_frame_rate -of csv=p=0 out/$s.mp4 | tr '\n' ' ')"
ffmpeg -hide_banner -i out/$s.mp4 -vf blackdetect=d=0.1:pic_th=.97,freezedetect=n=0.001:d=0.5 -af ebur128=peak=true -f null - 2>&1 | grep -E "black_start|freeze_start|freeze_duration|^ +I:|Peak:"
python3 - $s <<'P'
import json,re,sys,difflib,statistics as st
s=sys.argv[1];n=lambda w:re.sub(r'[^a-z0-9]','',w.lower());A=[(n(w),a) for w,a,b in json.load(open(f'w_{s}.json'))]
D=json.load(open(f'stt_{s}.json'));
if 'words' not in D: print(str(D)[:200]);sys.exit()
B=[(n(w['text']),w['start']) for w in D['words'] if w['type']=='word']
m=difflib.SequenceMatcher(None,[a[0] for a in A],[b[0] for b in B],autojunk=False);d=[(B[y.b+k][1]-A[y.a+k][1],A[y.a+k]) for y in m.get_matching_blocks() for k in range(y.size)]
q=[x[0] for x in d];print('words',len(A),'heard',len(q),'median',round(st.median(q),3),'max',max(((round(abs(x),2),w) for x,w in d)))
print('differs',[(' '.join(a[0] for a in A[i:j]),' '.join(b[0] for b in B[k:l])) for t,i,j,k,l in m.get_opcodes() if t!='equal'])
P
