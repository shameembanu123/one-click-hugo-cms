# Zalim sample: cartoon + real footage

Code-drawn cartoon tiger (`smp/web/rig.js`), forest world (`scenes.js`) and shot list (`shots.js`).

- Test frames: `node tools/frames.js out list 1.2,5.0,43.9`
- Full render: `node tools/frames.js out 30 0 1722`, then join `out/%05d.jpg` with the mix from `tools/mix.py` in ffmpeg.
- Not stored here: voiceover, sound effects and the footage frames (`smp/web/v/<name>/001.jpg`).

Footage (Pexels licence), 30 fps frames cut from:

| Shot | Pexels video | Author |
| --- | --- | --- |
| track, track2 | 30214834 | Bharath Kumar Venkatesh |
| stare | 39005168 | Mytho Digital |
| tired | 39005172 | Mytho Digital |
| grass | 39018600 | Mytho Digital |
| eyes | 39005170 | Mytho Digital |

Map: Natural Earth coastline via world-atlas (public domain). Font: Barlow Condensed (OFL).
