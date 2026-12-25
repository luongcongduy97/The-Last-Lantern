// The timeline of the trailer. Everything sits on one musical grid: 80 beats a minute, so a beat is 0.75 s = 45 frames and every cut lands on a beat.
// tin: how the shot comes in. burn = the picture burns away like lantern paper · fade = soft dissolve · cut = hard cut on the beat
// cap: captions on their own layer (titles.mjs), so words can change without filming again. at / out in seconds from the cut, pos: where the picture leaves room, see titles.mjs
export const W = 1920, H = 1080, FPS = 60, BPM = 80, BEAT = 60 / BPM, MAX_SEG = 7.0;
export const TIN = { burn: .8, fade: .4, cut: 0 };
export const SEGMENTS = [
  { id: 'T00', beats: 4, tin: 'cut', kind: 'thumb' },
  { id: 'R01', beats: 8, tin: 'burn', cap: [{ k: 'Hội An, Vietnam', t: 'The night of the full moon.', at: 1.0, out: 5.6, pos: 'low' }] },
  { id: 'F02', beats: 6, tin: 'fade', cap: [{ t: 'By morning, your grandmother’s lantern shop closes for good.', at: .4, out: 4.2, pos: 'low' }] },
  { id: 'B03', beats: 6, tin: 'fade', cap: [{ t: 'Three orders are still open.', at: .3, out: 2.1, pos: 'left' }, { t: 'She left every one of them blank.', at: 2.3, out: 4.3, pos: 'left' }] },
  { id: 'U04', beats: 6, tin: 'burn', cap: [{ k: 'First guest', t: 'A boatman', at: .4, out: 4.2, pos: 'gap' }] },
  { id: 'V05', beats: 5, tin: 'fade', cap: [{ k: 'Second guest', t: 'A runaway', at: .3, out: 3.5, pos: 'gap' }] },
  { id: 'V06', beats: 5, tin: 'fade', cap: [{ k: 'Third guest', t: 'A stranger', at: .3, out: 3.5, pos: 'gap' }] },
  { id: 'L07', beats: 6, tin: 'fade', cap: [{ k: 'Listen', t: 'Choose what to say.', at: .2, out: 1.95, pos: 'top' }, { k: 'Listen', t: 'Or when to say nothing.', at: 2.05, out: 4.25, pos: 'top' }] },
  { id: 'C08', beats: 5, tin: 'burn', cap: [{ k: 'Build', t: 'Make a lantern from what they told you…', at: .3, out: 3.5, pos: 'bench' }] },
  { id: 'C09', beats: 5, tin: 'cut', cap: [{ k: 'Build', t: '…and what they almost told you.', at: .2, out: 3.5, pos: 'bench' }] },
  { id: 'C10', beats: 6, tin: 'cut', cap: [{ k: 'Build', t: 'Then light it.', at: .9, out: 4.2, pos: 'bench' }] },
  { id: 'M12', beats: 8, tin: 'burn', cap: [{ t: 'She has been gone for forty-nine nights.', at: .5, out: 2.9, pos: 'low' }, { t: 'So who lit the lantern by her door?', at: 3.1, out: 5.7, pos: 'low' }] },
  { id: 'M13', beats: 6, tin: 'fade', cap: [{ t: 'One order was never collected.', at: .5, out: 4.2, pos: 'left' }] },
  { id: 'M14', beats: 6, tin: 'fade', cap: [{ t: 'One lantern a year. Thirty-eight years.', at: .4, out: 4.2, pos: 'low' }] },
  { id: 'X15', beats: 2, tin: 'cut', cap: [{ t: 'Three guests.', at: .05, out: 1.5, pos: 'mid', fast: 1 }] },
  { id: 'X16', beats: 2, tin: 'cut' },
  { id: 'X17', beats: 2, tin: 'cut', cap: [{ t: 'Three endings.', at: .05, out: 1.5, pos: 'mid', fast: 1 }] },
  { id: 'X18', beats: 2, tin: 'cut' },
  { id: 'X19', beats: 2, tin: 'cut', cap: [{ t: 'No wrong ones.', at: .05, out: 1.5, pos: 'mid', fast: 1 }] },
  { id: 'X20', beats: 2, tin: 'cut' },
  { id: 'G98', beats: 8, tin: 'cut', cap: [{ t: 'The Last|Lantern', at: 1.9, out: 9, pos: 'title' }] },
  { id: 'E99', beats: 8, tin: 'fade', cap: [{ t: 'The Last|Lantern', at: -9, out: 9, pos: 'title' }, { t: 'Ask them. Then listen.', k: 'A visual novel · about 40 minutes · three endings', s: 'English · Čeština · Tiếng Việt', at: .5, out: 9, pos: 'end' }] },
];
// start: when the cut falls in the video · a, b: extra seconds filmed before and after for the transitions · dur: filmed length
export function timeline(segs = SEGMENTS) {
  let t = 0; const L = segs.map((s, i) => { const a = i ? TIN[s.tin] / 2 : 0, n = segs[i + 1], b = n ? TIN[n.tin] / 2 : 0, len = s.beats * BEAT, o = { ...s, i, start: t, len, a, b, dur: a + len + b, frames: Math.round((a + len + b) * FPS) }; t += len; return o; });
  for (const s of L) if (s.dur > MAX_SEG) throw new Error(s.id + ' is longer than ' + MAX_SEG + ' s'); return { segs: L, total: t };
}
if (process.argv[1] && process.argv[1].endsWith('shots.mjs')) { const { segs, total } = timeline(); for (const s of segs) console.log(s.id, 'cut', s.start.toFixed(2), 'filmed', s.dur.toFixed(2)); console.log('total', total); }
