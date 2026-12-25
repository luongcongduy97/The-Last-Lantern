// Films the shots from the running game, frame by frame, on the virtual clock.
//   node capture.mjs --preview            three small frames per shot, joined into preview/sheet.jpg
//   node capture.mjs [--jobs 4]           everything into frames/<id>/00000.jpg
//   node capture.mjs --only L07,M12       only these shots (works with --preview too)
import { mkdirSync, rmSync, writeFileSync, existsSync, readdirSync } from 'fs';
import { join } from 'path';
import { spawn, execFileSync } from 'child_process';
import { open, arg, HERE } from './kit.mjs';
import { timeline, FPS } from './shots.mjs';
import { ACT } from './acts.mjs';
const PRE = !!arg('preview'), only = arg('only') ? arg('only').split(',') : null, jobs = +arg('jobs', PRE ? 3 : 4), me = arg('worker'), { segs } = timeline(), OUT = join(HERE, PRE ? 'preview' : 'frames');
const todo = segs.filter(s => ACT[s.id] && (!only || only.includes(s.id)));

async function film(s) {
  const A = ACT[s.id], t0 = Date.now(), g = await open(PRE ? { w: 640, h: 360 } : {}), { p } = g, call = (f, ...a) => p.evaluate(`(async()=>{await (${f})(__TR,${a.join(',')})})()`);
  try {
    // set up: the promise of an async pre only moves when the clock is cranked, so crank while it waits; the picture is not drawn meanwhile
    await p.evaluate(() => { GFX.pause(true); __TR.seed(20260925); }); let ok = false; const w = call(A.pre).then(() => { ok = true; }); while (!ok) { await g.step(1, 20); await Promise.race([w, new Promise(r => setTimeout(r, 1))]); }
    for (let i = 0; i < 40; i++) { await g.step(1, 33); if (A.nap && i % 4 === 0) await g.nap(A.nap / 10); }
    await p.evaluate(n => { GFX.step(n); GFX.pause(false); }, A.settle || 2); await g.step(2, 1000 / FPS); await p.evaluate(() => { __TR.seed(7); });
    await call(A.run, (s.dur * 1000).toFixed(1));
    if (PRE) { const at = [.12, .5, .9].map(u => u * s.dur * 1000); let t = 0; for (let i = 0; i < 3; i++) { await p.evaluate(async n => { GFX.pause(true); for (let i = 0; i < n; i++) { await __step(20); GFX.step(.02); } GFX.pause(false); }, Math.round((at[i] - t) / 20)); t = at[i]; await g.step(2, 16); writeFileSync(join(OUT, s.id + '_' + i + '.jpg'), await g.shot()); } }
    else { const d = join(OUT, s.id); rmSync(d, { recursive: true, force: true }); mkdirSync(d, { recursive: true }); for (let i = 0; i < s.frames; i++) { await g.step(1, 1000 / FPS); writeFileSync(join(d, String(i).padStart(5, '0') + '.jpg'), await g.shot()); } writeFileSync(join(d, 'done'), String(s.frames)); }
    console.log(s.id, 'ok', ((Date.now() - t0) / 1000 | 0) + ' s');
  } catch (e) { console.log(s.id, 'FAILED', String(e).slice(0, 400)); process.exitCode = 1; } finally { await g.b.close(); }
}
mkdirSync(OUT, { recursive: true });
if (me != null) for (const id of String(me).split(',')) await film(segs.find(s => s.id === id));
else { // hand the shots out so that every worker gets about the same number of frames
  const B = Array.from({ length: Math.min(jobs, todo.length) }, () => ({ n: 0, l: [] })); for (const s of [...todo].sort((a, b) => b.frames - a.frames)) { const b = B.reduce((x, y) => y.n < x.n ? y : x); b.l.push(s.id); b.n += s.frames; }
  await Promise.all(B.map(b => new Promise(r => spawn(process.execPath, [join(HERE, 'capture.mjs'), '--worker', b.l.join(','), ...(PRE ? ['--preview'] : [])], { stdio: 'inherit' }).on('close', c => { if (c) process.exitCode = 1; r(); }))));
  if (PRE) { const L = segs.filter(s => ACT[s.id] && existsSync(join(OUT, s.id + '_0.jpg'))), n = only ? L.filter(s => only.includes(s.id)) : L, f = n.flatMap(s => [0, 1, 2].map(i => join(OUT, s.id + '_' + i + '.jpg'))), cols = 6, rows = Math.ceil(f.length / cols);
    const inp = f.flatMap(x => ['-i', x]), lab = f.map((x, i) => `[${i}]scale=400:225,drawtext=text='${n[i / 3 | 0].id}':x=6:y=6:fontsize=20:fontcolor=white:box=1:boxcolor=black@0.6[v${i}]`).join(';'), lay = f.map((_, i) => `${i % cols * 400}_${(i / cols | 0) * 225}`).join('|');
    execFileSync('ffmpeg', ['-y', '-v', 'error', ...inp, '-filter_complex', `${lab};${f.map((_, i) => `[v${i}]`).join('')}xstack=inputs=${f.length}:layout=${lay}:fill=black`, '-frames:v', '1', '-update', '1', join(OUT, 'sheet.jpg')]); console.log('preview/sheet.jpg'); }
}
