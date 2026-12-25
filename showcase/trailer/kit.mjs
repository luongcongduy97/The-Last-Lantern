// Shared tools of the trailer kit: opens the real game with a hand-cranked clock, so every frame is exact however slow the machine is.
import { createRequire } from 'module';
import { readFileSync, existsSync } from 'fs';
import { dirname, join, resolve } from 'path';
import { fileURLToPath } from 'url';
const require = createRequire(import.meta.url);
export const HERE = dirname(fileURLToPath(import.meta.url)), GAME = resolve(HERE, '../../index.html');
export const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : (process.argv[i + 1] || '').startsWith('--') || process.argv[i + 1] == null ? true : process.argv[i + 1]; };
export const chromium = () => { try { return require('playwright').chromium; } catch (e) { return require(join(process.execPath, '../../lib/node_modules/playwright')).chromium; } };

// Fonts: the game asks for Palatino Linotype and Segoe UI (Windows). Linux gets the closest free relatives.
export const FONTS = `@font-face{font-family:"Palatino Linotype";src:local("Palatino Linotype"),local("TeXGyrePagella-Regular"),local("TeX Gyre Pagella")}
@font-face{font-family:"Palatino Linotype";font-weight:600 800;src:local("Palatino Linotype Bold"),local("TeXGyrePagella-Bold"),local("TeX Gyre Pagella Bold")}
@font-face{font-family:"Palatino Linotype";font-style:italic;src:local("Palatino Linotype Italic"),local("TeXGyrePagella-Italic"),local("TeX Gyre Pagella Italic")}
@font-face{font-family:"Palatino Linotype";font-style:italic;font-weight:600 800;src:local("Palatino Linotype Bold Italic"),local("TeXGyrePagella-BoldItalic"),local("TeX Gyre Pagella Bold Italic")}`;

// The game file on disk is never touched: these three hooks are added to the copy that the browser receives.
//  1 the camera obeys the trailer at once (no lag, no opening dolly)   2 the renderer hands out three.js and the live camera   3 fonts
function patched() {
  let h = readFileSync(GAME, 'utf8'); const put = (a, b) => { if (h.split(a).length !== 2) throw new Error('hook not found once: ' + a); h = h.replace(a, () => b); };
  put('g=RM?1:1-Math.exp(-dt*1.7);for(let i=0;i<3;i++)', 'g=RM||window.__TR.hard?1:1-Math.exp(-dt*1.7);for(let i=0;i<3;i++)');
  put('intro=RM?0:1;hx=0;grade(1);', 'intro=RM||window.__TR.hard?0:1;hx=0;grade(1);');
  put('return{init,show,setQ,get ok()', 'return{X,get camera(){return camera;},POST,Lantern,init,show,setQ,get ok()');
  put('<style>', '<style>' + FONTS);
  return h;
}

// Virtual clock: performance.now, Date, timers, requestAnimationFrame and CSS animations all advance only when __step(ms) is called.
const CLOCK = () => {
  let now = 1000, id = 1; const T = new Map(), RAF = new Map(), seen = new WeakMap(), D0 = Date.UTC(2026, 8, 25, 10, 45), real = { st: window.setTimeout.bind(window), raf: window.requestAnimationFrame.bind(window) };
  window.__TR = { hard: 1, real };
  performance.now = () => now; const RD = Date; window.Date = class extends RD { constructor(...a) { a.length ? super(...a) : super(D0 + now); } static now() { return D0 + now; } };
  window.setTimeout = (f, d = 0, ...a) => { T.set(id, { f, at: now + Math.max(0, +d || 0), a }); return id++; }; window.setInterval = (f, d = 0, ...a) => { d = Math.max(4, +d || 0); T.set(id, { f, at: now + d, a, d }); return id++; };
  window.clearTimeout = window.clearInterval = i => { T.delete(i); }; window.requestAnimationFrame = f => { RAF.set(id, f); return id++; }; window.cancelAnimationFrame = i => { RAF.delete(i); };
  window.AudioContext = window.webkitAudioContext = undefined;   // the trailer has its own music; the game's sound workshop stays closed
  let s = 7; Math.random = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; __TR.seed = n => { s = n | 0; };
  __TR.css = () => { for (const a of document.getAnimations()) { let t0 = seen.get(a); if (t0 === undefined) { a.pause(); t0 = now; seen.set(a, t0); } const e = a.effect ? a.effect.getComputedTiming().endTime : 0, c = now - t0; if (c >= e) { seen.delete(a); a.finish(); } else a.currentTime = c; } };
  window.__step = async (ms, draw = true) => { const end = now + ms;
    for (let g = 0; g < 5000; g++) { let k = null, b = null; for (const [i, t] of T) if (t.at <= end && (!b || t.at < b.at)) { k = i; b = t; } if (!b) break; now = Math.max(now, b.at); if (b.d) b.at += b.d; else T.delete(k); try { typeof b.f === 'function' && b.f(...b.a); } catch (e) { console.error('timer', e); } await null; }
    now = end; if (draw) { const q = [...RAF]; RAF.clear(); for (const [, f] of q) { try { f(now); } catch (e) { console.error('raf', e); } } await null; await null; } __TR.css(); };
};

export async function open({ w = 1920, h = 1080, q = 'high', log = false } = {}) {
  const b = await chromium().launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-frame-rate-limit', '--disable-gpu-vsync', '--force-color-profile=srgb', '--hide-scrollbars'] });
  const cx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, locale: 'en-US' }), p = await cx.newPage(), html = patched();
  await cx.route('**/*', r => r.request().url() === 'http://lantern.test/' ? r.fulfill({ contentType: 'text/html; charset=utf-8', body: html }) : r.abort());
  p.on('pageerror', e => console.log('  page error:', String(e).slice(0, 300))); p.on('console', m => { if (log || m.type() === 'error') console.log('  console:', m.text().slice(0, 300)); });
  await p.addInitScript(CLOCK); await p.addInitScript(q => { localStorage.setItem('tll_lang', '"en"'); localStorage.setItem('tll_set', JSON.stringify({ q, rm: false, cps: 46 })); }, q);
  await p.goto('http://lantern.test/');
  // boot: crank until the splash says it is ready
  for (let i = 0; i < 400; i++) { await p.evaluate(() => __step(40)); if (await p.evaluate(() => document.getElementById('splash').classList.contains('ready'))) break; }
  await p.addScriptTag({ path: join(HERE, 'stage.js') });
  const step = (n, ms = 1000 / 30) => p.evaluate(async ([n, ms]) => { for (let i = 0; i < n; i++) await __step(ms); }, [n, ms]);
  const nap = ms => p.evaluate(ms => new Promise(r => __TR.real.st(r, ms)), ms);   // real time, for pictures that decode in the background
  return { b, p, step, nap, shot: o => p.screenshot({ type: 'jpeg', quality: 95, ...o }) };
}
