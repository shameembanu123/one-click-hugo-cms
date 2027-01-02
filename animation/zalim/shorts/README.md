# Zalim Shorts (1080x1920)

Three vertical Shorts from the Zalim story: `picture` (36 s), `faceoff` (40 s), `rival` (41 s).

- `lines.json`: scripts. `tts.py` makes the voice, `trim.py` shortens the pauses and writes the word times.
- `web/short.js`: every shot. `web/kit.js` and `web/scenes.js` are the episode files changed for a tall canvas. `geo.js`, `rig.js`, `actors.js`, fonts and logo come from `../episode/web`.
- `node frames.js <id> dump`, then `clips.py <id>`, `mix.py <id>` and `render.sh`. Stock clips are read from `../ep/px`, effects from `../ep/sfx`.
- `chk.sh <id>`: sync against speech-to-text, loudness, black and frozen frames.
