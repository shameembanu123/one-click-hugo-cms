import json,subprocess,base64
for L in json.load(open('lines.json')):
    b={'text':L['text'],'model_id':'eleven_multilingual_v2','voice_settings':{'stability':.5,'similarity_boost':.75,'style':0,'use_speaker_boost':True},'seed':77};json.dump(b,open('req.json','w'))
    d=json.loads(subprocess.run(['curl','-s','-m','170','-X','POST','-H','xi-api-key: dummy','-H','content-type: application/json','-d','@req.json','https://api.elevenlabs.io/v1/text-to-speech/onwK4e9ZLuTAKqWW03F9/with-timestamps?output_format=mp3_44100_128'],capture_output=True,text=True).stdout)
    if 'audio_base64' not in d: print(L['id'],str(d)[:300]);break
    open(f"vo/{L['id']}.mp3",'wb').write(base64.b64decode(d['audio_base64']));json.dump(d['alignment'],open(f"vo/{L['id']}.json",'w'));print(L['id'],len(L['text'].split()),'words',round(d['alignment']['character_end_times_seconds'][-1],1),'s')
