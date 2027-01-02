import json,subprocess,os,shutil,sys
for sid in sys.argv[1:]:
    for s in json.load(open(f'shots_{sid}.json'))['shots']:
        if not s.get('v'): continue
        n=int(round((s['e']-s['s'])*30))+2;o=f"web/v/{sid}/{s['i']}";shutil.rmtree(o,ignore_errors=True);os.makedirs(o)
        subprocess.run(['ffmpeg','-v','error','-y','-ss',str(s['ss']),'-i',f"../ep/px/{s['v']}.mp4",'-vf','fps=30,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920','-frames:v',str(n),'-q:v','2',o+'/%03d.jpg'],check=True)
        print(sid,s['i'],s['p'],len(os.listdir(o)),n)
