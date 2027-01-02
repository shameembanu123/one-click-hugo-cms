import json,re,subprocess,base64,sys
secs=[s.strip() for s in open('/home/user/one-click-hugo-cms/animation/zalim/episode/narration.txt').read().split('\n\n\n') if s.strip()]
def say(s): # spoken form of the codes only
    for a,b in [('T-25','T twenty-five'),('T-5','T five'),('January 20th, 2020','January twentieth, twenty twenty'),('"',"")]: s=s.replace(a,b)
    return s
only=[int(x) for x in sys.argv[1:]] or range(len(secs))
for i in only:
    body={'text':say(secs[i]),'model_id':'eleven_multilingual_v2','voice_settings':{'stability':.5,'similarity_boost':.75,'style':0,'use_speaker_boost':True},'seed':77}
    if i: body['previous_text']=say(secs[i-1])[-220:]
    if i<len(secs)-1: body['next_text']=say(secs[i+1])[:200]
    json.dump(body,open('req.json','w'))
    r=subprocess.run(['curl','-s','-m','170','-X','POST','-H','xi-api-key: dummy','-H','content-type: application/json','-d','@req.json','https://api.elevenlabs.io/v1/text-to-speech/onwK4e9ZLuTAKqWW03F9/with-timestamps?output_format=mp3_44100_128'],capture_output=True,text=True).stdout
    d=json.loads(r)
    if 'audio_base64' not in d: print(i,r[:400]); break
    open(f'vo/{i}.mp3','wb').write(base64.b64decode(d['audio_base64'])); json.dump(d['alignment'],open(f'vo/{i}.json','w'))
    a=d['alignment']; print(i,len(body['text']),'chars',round(a['character_end_times_seconds'][-1],1),'s')
