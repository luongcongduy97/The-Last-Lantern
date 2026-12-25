// Joins everything: frames + captions -> clips -> joints (burn, fade) -> the finished video with the score.
//   node render.mjs [--out the-last-lantern-trailer.mp4] [--crf 19] [--redo R01,F02]
// Finished pieces in build/ are kept, so after changing one shot only its own pieces are made again (--redo).
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'fs';
import { join } from 'path';
import { spawn, execFileSync } from 'child_process';
import { arg, HERE } from './kit.mjs';
import { timeline, TIN, W, H, FPS } from './shots.mjs';
const { segs, total } = timeline(), B = join(HERE, 'build'), OUT = join(HERE, String(arg('out', 'the-last-lantern-trailer.mp4'))), redo = arg('redo') ? String(arg('redo')).split(',') : [];
mkdirSync(B, { recursive: true }); const F = s => Math.round(s * FPS), ff = a => new Promise((ok, no) => { const p = spawn('ffmpeg', ['-y', '-v', 'error', ...a], { stdio: ['ignore', 'inherit', 'inherit'] }); p.on('close', c => c ? no(new Error('ffmpeg ' + a.slice(-1))) : ok()); });
const pool = async (n, L) => { const Q = [...L]; await Promise.all(Array.from({ length: n }, async () => { for (let f; f = Q.shift();) await f(); })); }, RGB = ['-c:v', 'libx264rgb', '-preset', 'ultrafast', '-crf', '4', '-g', '1', '-pix_fmt', 'rgb24', '-r', String(FPS)], full = s => join(B, s.id + '.mkv'), fresh = (f, ...ids) => existsSync(f) && !ids.some(i => redo.includes(i));

// 1 · picture + captions
async function clip(s) {
  const n = readdirSync(join(HERE, 'frames', s.id)).filter(f => f.endsWith('.jpg')).length; if (n !== s.frames) throw new Error(`${s.id}: ${n} frames, expected ${s.frames}`); if (fresh(full(s), s.id)) return;
  const caps = (s.cap || []).map((c, i) => ({ ...c, d: join(HERE, 'captions', s.id + '_' + i) })), inp = caps.flatMap(c => ['-framerate', String(FPS), '-i', join(c.d, '%04d.png')]); let g = `[0:v]format=gbrp${/^X/.test(s.id) ? ",eq=brightness='0.15*exp(-t*13)':eval=frame,format=gbrp" : ''}[v0]`;
  caps.forEach((c, i) => { const st = Math.max(0, s.a + c.at), en = Math.min(s.dur, s.a + c.out), hold = en - st; g += `;[${i + 1}:v]format=rgba,tpad=stop_mode=clone:stop_duration=9,trim=0:${hold.toFixed(3)}${c.out < s.len ? `,fade=t=out:st=${(hold - .3).toFixed(3)}:d=0.3:alpha=1` : ''},setpts=PTS-STARTPTS+${st.toFixed(4)}/TB[c${i}];[v${i}][c${i}]overlay=format=gbrp:eof_action=pass:enable='between(t,${st.toFixed(4)},${en.toFixed(4)})'[v${i + 1}]`; });
  const last = !segs[s.i + 1]; g += `;[v${caps.length}]${last ? `fade=t=out:st=${(s.dur - 1.1).toFixed(2)}:d=1.05,` : ''}format=rgb24[o]`;
  await ff(['-framerate', String(FPS), '-i', join(HERE, 'frames', s.id, '%05d.jpg'), ...inp, '-filter_complex', g, '-map', '[o]', '-frames:v', String(s.frames), ...RGB, full(s)]);
}
// 2 · joints. burn: the outgoing picture chars and burns away from a point like lantern paper, with an ember edge
const ORIGIN = { R01: [.68, .24], U04: [.66, .5], C08: [.46, .53], M12: [.5, .42] };
function noise(seed) { const h = (x, y) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 144269) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; }, f = new Float32Array(W * H); let k = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let v = 0, a = .5, q = 1 / 210; for (let o = 0; o < 5; o++) { const u = x * q + o * 17, w = y * q + o * 9, i = Math.floor(u), j = Math.floor(w); let p = u - i, r = w - j; p = p * p * (3 - 2 * p); r = r * r * (3 - 2 * r); v += a * ((h(i, j) * (1 - p) + h(i + 1, j) * p) * (1 - r) + (h(i, j + 1) * (1 - p) + h(i + 1, j + 1) * p) * r); a *= .52; q *= 2.1; } f[k++] = v; } return f; }
async function joint(a, b) {
  const d = TIN[b.tin], n = F(d), out = join(B, `${a.id}-${b.id}.mkv`); if (!n || fresh(out, a.id, b.id)) return; const sz = W * H * 3, read = (f, from) => { const p = spawn('ffmpeg', ['-v', 'error', '-i', f, '-vf', `trim=start_frame=${from}:end_frame=${from + n}`, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']); return p.stdout[Symbol.asyncIterator](); }, frame = async (it, st) => { while (st.n < sz) { const { value, done } = await it.next(); if (done) throw new Error('short joint ' + out); st.q.push(value); st.n += value.length; } const all = Buffer.concat(st.q), f = all.subarray(0, sz); st.q = [all.subarray(sz)]; st.n = all.length - sz; return f; };
  const A = read(full(a), a.frames - n), C = read(full(b), 0), sa = { q: [], n: 0 }, sb = { q: [], n: 0 }, enc = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${W}x${H}`, '-r', String(FPS), '-i', '-', ...RGB, out], { stdio: ['pipe', 'inherit', 'inherit'] }), end = new Promise(r => enc.on('close', r)), o = Buffer.alloc(sz); let N = null;
  if (b.tin === 'burn') { N = noise(b.i + 3); const [ox, oy] = ORIGIN[b.id] || [.5, .5]; let k = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++, k++) N[k] = .60 * Math.hypot((x / W - ox) * 1.25, (y / H - oy) * .85) + .62 * (N[k] - .22); }
  for (let i = 0; i < n; i++) { const p = await frame(A, sa), q = await frame(C, sb), u = (i + 1) / (n + 1), e = u * u * (3 - 2 * u);
    if (!N) for (let k = 0; k < sz; k++) o[k] = p[k] + (q[k] - p[k]) * e;
    else { const t = -.16 + 1.12 * (u * .55 + e * .45), fade = Math.min(1, (1 - u) * 7); for (let k = 0, m = 0; m < sz; k++, m += 3) { const s = t - N[k]; if (s > .09) { o[m] = q[m]; o[m + 1] = q[m + 1]; o[m + 2] = q[m + 2]; continue; } if (s < -.12) { o[m] = p[m]; o[m + 1] = p[m + 1]; o[m + 2] = p[m + 2]; continue; }
      const c = Math.max(0, Math.min(1, s / .006 + .5)), ch = s < 0 ? Math.max(0, 1 + s / .12) : 0, dk = 1 - .88 * ch * ch, g = Math.exp(-s * s / .00009) * fade, w = Math.exp(-Math.abs(s) / .026) * fade; o[m] = Math.min(255, (p[m] * dk) * (1 - c) + q[m] * c + 255 * g + 190 * w); o[m + 1] = Math.min(255, (p[m + 1] * dk) * (1 - c) + q[m + 1] * c + 196 * g + 74 * w); o[m + 2] = Math.min(255, (p[m + 2] * dk) * (1 - c) + q[m + 2] * c + 96 * g + 14 * w); } }
    if (!enc.stdin.write(Buffer.from(o))) await new Promise(r => enc.stdin.once('drain', r)); }
  enc.stdin.end(); if (await end) throw new Error('joint ' + out);
}
const part = arg('only') ? String(arg('only')).split(',') : null;   // --only T00,R01: just make these clips and the joints between them, to look at
await pool(4, segs.filter(s => !part || part.includes(s.id)).map(s => () => clip(s))); await pool(3, segs.slice(1).map((s, i) => [segs[i], s]).filter(p => !part || p.every(s => part.includes(s.id))).map(([a, b]) => () => joint(a, b))); if (part) process.exit();
// 3 · one list of pieces; bodies are trimmed by exact frames, every body starts on a key frame because the clips are all key frames
const list = []; segs.forEach((s, i) => { const n = segs[i + 1], x = i ? F(TIN[s.tin]) : 0, y = n ? F(TIN[n.tin]) : 0; if (x) list.push(`file '${join(B, `${segs[i - 1].id}-${s.id}.mkv`)}'`); list.push(`file '${full(s)}'`, `inpoint ${(x / FPS).toFixed(6)}`, `outpoint ${((s.frames - y) / FPS - .001).toFixed(6)}`); }); writeFileSync(join(B, 'list.txt'), list.join('\n'));
await ff(['-f', 'concat', '-safe', '0', '-i', join(B, 'list.txt'), '-i', join(HERE, 'music/one-note-short.wav'), '-vf', `fps=${FPS},scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p`, '-t', String(total), '-c:v', 'libx264', '-preset', 'medium', '-crf', String(arg('crf', 19)), '-profile:v', 'high', '-bf', '2', '-g', String(FPS), '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-c:a', 'aac', '-b:a', '320k', '-movflags', '+faststart', OUT]);
console.log(execFileSync('ffprobe', ['-v', 'error', '-count_packets', '-show_entries', 'stream=codec_name,width,height,r_frame_rate,nb_read_packets:format=duration,size', '-of', 'compact', OUT]).toString(), 'expected frames', F(total));
