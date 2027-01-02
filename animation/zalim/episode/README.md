# Zalim, poori episode (9:37)

220 shots, sab code se. Har shot awaaz ke lafz se juda hai (`sh('first words', ...)`), is liye awaaz badle to tasveer khud set ho jaati hai.

| File | Kaam |
|---|---|
| `tts.py`, `vo/` | 8 hisson ki awaaz (ElevenLabs Daniel) |
| `build.py` | awaaz jorta hai, khamoshiyan daalta hai, `vo.wav` aur `web/words.js` banata hai |
| `sync.py` | dekhta hai ke har lafz apne waqt par hai |
| `web/s0.js` se `web/s7.js` | har section ke shots |
| `web/kit.js`, `actors.js`, `rig.js`, `scenes.js` | camera, log, janwar, manzar |
| `frames.js`, `clips.py`, `render.py` | footage kaatna aur frames banana |
| `mix.py`, `sfx/` | jungle ki awaaz aur effects, music nahi, -14 LUFS |
| `enc.sh` | 1080p30 MP4 |

Chalane ka tareeqa, isi folder se:

```
python3 build.py && node frames.js dump && python3 clips.py
python3 render.py            # saare frames
python3 render.py 12,40-45   # sirf yeh shots
python3 mix.py && bash enc.sh
```

Pexels ki clips repo mein nahi hain. `px/<id>.mp4` ke naam se dobara download karni hongi:
11533576, 19412166, 30139743, 30245161, 30263143, 30531389, 31691426, 31739999, 35437372, 37154554, 39005168, 39005170, 39005172, 39005180, 39018600.

Footage credit: Bharath Kumar Venkatesh, Mytho Digital, Magda Ehlers, Wayne Speedy (Pexels).
