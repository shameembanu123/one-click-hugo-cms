import json,subprocess,os
from concurrent.futures import ThreadPoolExecutor as P
L={'goat':('a single goat bleating, close, dry, no music',2),'bike':('small motorbike accelerating away fast on a dirt track, no music',3),'jeep':('open jeep engine driving over a dirt track, no music',4),
'moan':('a lone tiger moaning in the distance at night in a forest, long low calls, echo, no music',7),'alarm':('sambar deer alarm call, loud single honking bark repeated twice in a forest, no music',4),
'rustle':('tall dry grass rustling as a large animal pushes through, close, no music',3),'dawn':('quiet early morning birds in a dry Indian forest, peaceful, natural ambience, no music',18),
'stamp':('a rubber stamp hitting paper on a desk, single hit',1),'tick':('soft pencil check mark on paper, single quick stroke',1),'page':('single paper page turning',1.5),
'water':('small trickle of water into a stone pool, natural ambience, no music',12),'breath':('big cat slow heavy breathing close up, no music',6),'snarl':('tigress angry hiss and snarl, close, short, no music',2.5),
'roar2':('huge tiger roar, close, powerful, single, no music',3.5),'speaker':('old loudspeaker crackle then a recorded tiger call played through a cheap megaphone in a forest, no music',5),'cage':('metal cage door clanging shut, single',1.5),'pop':('soft cartoon pop, single',.6),'chuff':('tiger chuffing softly, friendly prusten sound, close, no music',2.5)}
def g(k):
    if os.path.exists(f'sfx/{k}.mp3'): return k,'have'
    t,d=L[k];r=subprocess.run(['curl','-s','-m','100','-X','POST','-H','xi-api-key: dummy','-H','content-type: application/json','-d',json.dumps({'text':t,'duration_seconds':max(.5,d),'prompt_influence':.5}),'https://api.elevenlabs.io/v1/sound-generation'],capture_output=True).stdout
    if r[:1]==b'{': return k,r[:160]
    open(f'sfx/{k}.mp3','wb').write(r);return k,len(r)
with P(4) as p: print(list(p.map(g,L)))
