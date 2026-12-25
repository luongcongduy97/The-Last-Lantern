// Pictures for the itch.io page, made from the running game: five screenshots with the real interface, and the cover.
//   node itch.mjs --shots [1,2,3,4,5]     ../itch/screenshot-N-*.jpg (1920x1080, under 3 MB)
//   node itch.mjs --stills                the two live pictures behind the cover (stills/)
//   node itch.mjs --cover                 ../itch/cover.png (630x500, the size itch.io asks for)
import { mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'fs';
import { join } from 'path';
import { execFileSync } from 'child_process';
import { open, arg, chromium, FONTS, HERE } from './kit.mjs';
const OUT = join(HERE, '../itch'); mkdirSync(OUT, { recursive: true });
const settle = async (g, n = 40, nap = 1200) => { for (let i = 0; i < n; i++) { await g.step(1, 33); if (i % 4 === 0) await g.nap(nap / 10); } };
const real = () => { [...document.head.querySelectorAll('style')].pop().remove(); document.getElementById('spark').style.opacity = 0; };   // the game's own full interface, nothing hidden
const SHOTS = {
  1: ['street', T => { T.scene('front', 'dusk', { ui: 1 }); T.ui(); GFX.scene.pan = .3; S.pc = T.line('prologue', 'already lit'); document.getElementById('clock').textContent = '17:45'; mode = 'play'; busy = false; }, () => run()],
  2: ['guests', T => { T.guest('ch2', "Clothes don't click.", { scene: 'shop', mood: 'dark', clock: '20:30', cast: { mai: 'normal', vy: 'sly' }, cur: 'vy' }); }, () => run()],
  3: ['listen', T => { T.guest('ch1', 'He says *gold* the way Mum says', { scene: 'shop', clock: '18:40', cast: { mai: 'normal', tu: 'dodge' }, cur: 'tu' }); }, () => run(), () => { next(); }],
  4: ['build', async T => { T.scene('bench', '', { ui: 1 }); T.ui(); document.getElementById('clock').textContent = '18:40'; S.v.cur = 'tu'; S.v.notes.tu = ['"Like a head of garlic', '"The river before', '"Too blue. Too green'].map(q => OPS.find(o => o.o === 'note' && String(o.a).startsWith(q)).a); mode = 'craft'; CRAFT.open('tu', () => { }); }, async T => { T.opt(2); await T.wait(1400); document.getElementById('cnext').click(); T.opt(2); await T.wait(500); document.getElementById('cnext').click(); await T.wait(1400); }],
  5: ['river', T => { T.scene('river', 'meet', { ui: 1, made: { tu: T.made.tu } }); T.ui(); S.v.made = { tu: T.made.tu }; S.pc = T.line('ch1', 'At seven the old town'); document.getElementById('clock').textContent = '19:00'; mode = 'play'; busy = false; }, () => run()],
};
async function shoot(n) {
  const [name, pre, act, more] = SHOTS[n], g = await open({}), { p } = g, call = async f => { let ok = false; const w = p.evaluate(`(async()=>{await (${f})(__TR)})()`).then(() => { ok = true; }); while (!ok) { await g.step(1, 20); await Promise.race([w, new Promise(r => setTimeout(r, 1))]); } };
  await p.evaluate(() => { GFX.pause(true); __TR.seed(5); }); await p.evaluate(real); await call(pre); await settle(g); await p.evaluate(() => GFX.step(6)); await call(act); await settle(g, 170, 200); if (more) { await call(more); await settle(g, 45, 200); }
  await p.evaluate(() => { GFX.step(.6); GFX.pause(false); }); await g.step(4, 16); const f = join(OUT, `screenshot-${n}-${name}.jpg`), raw = f.replace('.jpg', '.raw.png'); writeFileSync(raw, await p.screenshot()); await g.b.close(); execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', raw, '-pix_fmt', 'yuvj444p', '-qmin', '1', '-q:v', '1.6', '-frames:v', '1', '-update', '1', f]); rmSync(raw);
  console.log(f.split('/').pop(), (statSync(f).size / 1048576).toFixed(2), 'MB');
}
async function stills() {
  await Promise.all([(async () => { const g = await open({ w: 1260, h: 1000 }); await g.p.evaluate(() => { GFX.pause(true); __TR.last(1); __TR.LL.gw = 0; __TR.cam({ p: [.35, 1.55, 5.0], t: [.62, 1.86, -6], f: 40 }); GFX.step(4); __TR.stop = 1; __TR.LL.spin = -.2; GFX.pause(false); }); await g.step(2); writeFileSync(join(HERE, 'stills/last-lantern.jpg'), await g.shot({ quality: 97 })); await g.b.close(); })(),
    (async () => { const g = await open({ w: 2800, h: 1800 }); await g.p.evaluate(() => { GFX.pause(true); __TR.guest('ch1', 'boatman', { scene: 'shop', mood: 'dark', clock: '', cast: { mai: 'moved' }, cur: 'mai' }); for (const i of ['gl', 'vig']) document.getElementById(i).style.display = 'none'; document.getElementById('hud').hidden = true; document.documentElement.style.background = document.body.style.background = 'transparent'; }); await settle(g, 30, 1500); writeFileSync(join(HERE, 'stills/mai-moved.png'), await g.p.screenshot({ omitBackground: true, clip: { x: 0, y: 200, width: 1300, height: 1600 } })); await g.b.close(); })()]);
}
async function cover() {
  const uri = (f, m) => `data:${m};base64,` + readFileSync(join(HERE, f)).toString('base64'), b = await chromium().launch(), p = await b.newPage({ viewport: { width: 1260, height: 1000 } });
  await p.setContent(`<style>${FONTS}@font-face{font-family:PF;font-weight:900;src:url(${uri('fonts/PlayfairDisplay-Black.woff2', 'font/woff2')})}*{margin:0}body{width:1260px;height:1000px;overflow:hidden;background:#0d0818}.l{position:absolute;inset:0}
  #bg{background:url(${uri('stills/last-lantern.jpg', 'image/jpeg')}) center/cover;filter:saturate(1.12) contrast(1.05) brightness(1.06)}
  #gl{mix-blend-mode:screen;background:radial-gradient(circle at 69% 38%,rgba(255,190,100,.42),rgba(255,130,60,.16) 28%,transparent 52%)}
  #sh{background:linear-gradient(0deg,rgba(10,5,24,.96) 6%,rgba(10,5,24,.74) 30%,transparent 50%),linear-gradient(90deg,rgba(10,5,24,.62),transparent 44%)}
  #mai{left:-176px;top:-96px;width:960px;height:1182px;background:url(${uri('stills/mai-moved.png', 'image/png')}) 0 0/100% auto no-repeat;filter:brightness(1.1) saturate(1.14) contrast(1.06) drop-shadow(0 0 3px rgba(255,205,130,.8)) drop-shadow(14px 0 32px rgba(255,150,70,.5))}
  #tx{inset:auto 40px 34px auto;text-align:right;font:900 206px/.86 PF;letter-spacing:-.02em;color:#fff4d6;paint-order:stroke fill;-webkit-text-stroke:18px #12061f;filter:drop-shadow(0 10px 22px rgba(0,0,0,.85));white-space:nowrap}#tx em{font-style:normal;color:#ffb52e}</style>
  <div class=l id=bg></div><div class=l id=gl></div><div class=l id=sh></div><div class=l id=mai></div><div class=l id=tx>The Last<br><em>Lantern</em></div>`);
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400); const big = join(OUT, 'cover-big.png'), f = join(OUT, 'cover.png'); writeFileSync(big, await p.screenshot()); await b.close(); execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', big, '-vf', 'scale=630:500:flags=lanczos', '-frames:v', '1', '-update', '1', f]); rmSync(big); console.log('cover.png', (statSync(f).size / 1048576).toFixed(2), 'MB');
}
if (arg('stills')) await stills(); if (arg('cover')) await cover();
if (arg('shots')) for (const n of arg('shots') === true ? [1, 2, 3, 4, 5] : String(arg('shots')).split(',')) await shoot(+n);
