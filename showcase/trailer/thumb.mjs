// The thumbnail and the opening shot. The picture is made of two live stills of the game (stills/): the lantern by the door and Mai looking at it.
//   node thumb.mjs            thumbnail.png (1920x1080) and thumbnail.jpg (1280x720)
//   node thumb.mjs --frames   also frames/T00/: the same picture, breathing
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'fs';
import { join } from 'path';
import { chromium, FONTS, HERE, arg } from './kit.mjs';
import { timeline, FPS } from './shots.mjs';
const uri = (f, m) => `data:${m};base64,` + readFileSync(join(HERE, f)).toString('base64'), b = await chromium().launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
await p.setContent(`<style>${FONTS}@font-face{font-family:PF;font-weight:900;src:url(${uri('fonts/PlayfairDisplay-Black.woff2', 'font/woff2')})}
*{margin:0;box-sizing:border-box}body{width:1920px;height:1080px;overflow:hidden;background:#0d0818}.l{position:absolute;inset:0}
#bg{background:url(${uri('stills/lantern.jpg', 'image/jpeg')}) center/cover;filter:saturate(1.12) contrast(1.06)}
#sh{background:linear-gradient(0deg,rgba(9,4,20,.94) 4%,rgba(9,4,20,.70) 27%,transparent 52%),linear-gradient(90deg,rgba(9,4,20,.80),rgba(9,4,20,.35) 34%,transparent 52%)}
#gl,#g2{mix-blend-mode:screen}#gl{background:radial-gradient(circle at 67.8% 20%,rgba(255,176,88,.85),rgba(255,110,50,.36) 20%,transparent 46%)}
#mai{left:-190px;top:-150px;right:auto;bottom:auto;width:1130px;height:1391px;background:url(${uri('stills/mai.png', 'image/png')}) 0 0/100% auto no-repeat;filter:brightness(1.1) saturate(1.14) contrast(1.07) drop-shadow(0 0 3px rgba(255,196,120,.9)) drop-shadow(14px -4px 34px rgba(255,140,60,.55))}
#tx{left:auto;right:62px;bottom:72px;top:auto;width:auto;text-align:right;font:900 292px/.80 PF;letter-spacing:-.022em;color:#fff4d6;paint-order:stroke fill;-webkit-text-stroke:20px #12061f;filter:drop-shadow(0 12px 26px rgba(0,0,0,.85))}
#tx em{font-style:normal;color:#ffb52e}
#tag{left:auto;right:70px;top:auto;bottom:574px;width:auto;height:auto;background:#a3261f;color:#fff2d8;font:700 52px/1 "Open Sans","Liberation Sans",sans-serif;letter-spacing:.01em;padding:17px 30px 19px;transform:rotate(-2.2deg);box-shadow:0 12px 30px rgba(0,0,0,.55);clip-path:polygon(0 8%,2% 0,99% 3%,100% 92%,98% 100%,1% 96%)}
i{position:absolute;border-radius:50%;background:radial-gradient(circle,#fff0c0,rgba(255,160,60,.75) 38%,transparent 70%)}</style>
<div class=l id=bg></div><div class=l id=sh></div><div class=l id=gl></div><div class=l id=mai></div><div class=l id=sp></div><div class=l id=tag>She died 49 nights ago.</div><div class=l id=tx>WHO<br>LIT <em>THIS?</em></div>`);
await p.evaluate(async () => { await document.fonts.ready; const h = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); }, S = Array.from({ length: 34 }, (_, i) => { const e = document.createElement('i'); sp.appendChild(e); return { e, x: 900 + h(i) * 900, y: h(i + 50) * 760, s: 5 + h(i + 90) * 15, v: 40 + h(i + 130) * 90, p: h(i + 170) * 6 }; });
  window.draw = t => { const z = 1 + .016 * t, f = 1 + .06 * Math.sin(t * 7.3) * Math.sin(t * 3.1) + .035 * Math.sin(t * 11.9); bg.style.transform = `scale(${z})`; bg.style.transformOrigin = '68% 22%'; gl.style.opacity = .78 * f; mai.style.transform = `translate(${-5 * t}px,${2 * Math.sin(t * 1.2)}px) scale(${1 + .007 * t})`; mai.style.transformOrigin = '45% 100%'; tx.style.transform = `scale(${1 + .006 * t})`; tx.style.transformOrigin = '100% 100%';
    for (const q of S) { const y = (q.y - q.v * t + 900) % 900 - 40; q.e.style.cssText = `left:${q.x + 22 * Math.sin(t * 1.3 + q.p)}px;top:${y}px;width:${q.s}px;height:${q.s}px;opacity:${(.35 + .5 * Math.abs(Math.sin(t * 2 + q.p))).toFixed(3)}`; } }; draw(0); });
await p.evaluate(() => Promise.all([...document.images].map(i => i.decode()))); await p.waitForTimeout(300);
writeFileSync(join(HERE, 'thumbnail.png'), await p.screenshot());
{ const q = await b.newPage({ viewport: { width: 1280, height: 720 } }); await q.setContent(`<style>*{margin:0}img{width:1280px;height:720px;display:block}</style><img src="${uri('thumbnail.png', 'image/png')}">`); await q.evaluate(() => document.images[0].decode()); writeFileSync(join(HERE, 'thumbnail.jpg'), await q.screenshot({ type: 'jpeg', quality: 92 })); await q.close(); }
if (arg('frames')) { const s = timeline().segs.find(s => s.id === 'T00'), d = join(HERE, 'frames/T00'); rmSync(d, { recursive: true, force: true }); mkdirSync(d, { recursive: true }); for (let i = 0; i < s.frames; i++) { await p.evaluate(t => draw(t), i / FPS); writeFileSync(join(d, String(i).padStart(5, '0') + '.jpg'), await p.screenshot({ type: 'jpeg', quality: 96 })); } console.log('T00', s.frames); }
await b.close();
