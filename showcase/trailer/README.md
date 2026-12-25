# The Last Lantern: trailer

A music-only trailer with English on screen, filmed frame by frame from the real game. 1920x1080, 60 fps, 82.5 seconds.

| File | What it is |
|---|---|
| `the-last-lantern-trailer.mp4` | the finished video, made by `render.mjs` (about 90 MB, not in git) |
| `thumbnail.jpg` / `thumbnail.png` | the YouTube thumbnail (1280x720 / 1920x1080), also the first shot |
| `storyboard.md` | what the viewer sees and hears, and what was left out |
| `shots.mjs` | the timeline: order, length in beats, transitions, captions |
| `acts.mjs` | what happens in each shot: scene, camera, clicks |
| `stage.js` | the stage hand that runs inside the game page |
| `kit.mjs` | opens the game with a virtual clock, so every frame is exact |
| `capture.mjs`, `titles.mjs`, `thumb.mjs`, `music.mjs`, `render.mjs` | film, captions, thumbnail, score, final join |
| `music/one-note-short.wav` | the original score, made by `music.mjs` in a few seconds (not in git) |
| `itch.mjs` | the itch.io cover and five screenshots, written to `../itch/` |
| `stills/` | the live pictures used in the thumbnail and the cover |

## Make it again

Needs Node, ffmpeg and Playwright with Chromium. On Linux, `apt install fonts-texgyre` gives a close match for Palatino. No server is needed, and `index.html` is never changed: the hooks go into the copy that the browser receives.

```bash
node capture.mjs --preview      # three small frames per shot in preview/sheet.jpg, about a minute
node capture.mjs --jobs 4       # films everything into frames/, about 45 minutes without a graphics card
node titles.mjs
node thumb.mjs --frames
node music.mjs
node render.mjs
```

Change one shot: `node capture.mjs --only L07`, then `node render.mjs --redo L07`.
Change only words: edit `shots.mjs`, then `node titles.mjs --only L07` and `node render.mjs --redo L07`.

## Credits

Picture and sound come from the game's own code. The thumbnail uses Playfair Display (SIL Open Font License, in `fonts/`), captions use TeX Gyre Pagella (GUST Font License).
