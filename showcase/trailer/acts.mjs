// What happens in each shot. Every function runs inside the game page; T is the stage hand of stage.js, D the filmed length in ms.
// Metres: x right, y up, z towards the viewer. Cameras are { p: where, t: looking at, f: field of view }.
// Kept out on purpose (story.md: never mention the twist): the window scene, the woman at table four, the pink street, Prague, the river at dawn.
export const ACT = {
  R01: { settle: 6, pre: T => { T.scene('river', 'open'); T.cam({ p: [-3.6, 3.0, 8.8], t: [1.4, 4.4, -6], f: 40 }); },
    run: (T, D) => { T.move({ p: [-3.6, 3.1, 8.8], t: [1.2, 5.0, -8], f: 40 }, { p: [-.4, 1.0, 7.0], t: [1.7, 1.55, -6], f: 40 }, D); T.at(2600, () => GFX.gust(.9, -10, 1)); } },
  F02: { settle: 5, pre: T => { T.scene('front', 'dusk'); T.cam({ p: [-1.5, 1.5, 9.6], t: [.3, 2.5, 0], f: 38 }); },
    run: (T, D) => { T.move({ p: [-1.7, 1.45, 9.8], t: [.2, 2.45, 0], f: 38 }, { p: [.5, 1.75, 7.0], t: [.35, 2.35, 0], f: 37 }, D); GFX.gust(1, -9, 1); } },
  B03: { settle: 2, pre: T => { T.scene('shop', '', { ui: 1 }); T.cam({ p: [.1, 1.72, 4.0], t: [-.02, 1.6, -1], f: 40 }); },
    run: (T, D) => { T.ui(); ledger('orders'); T.zoom('#lpage', .97, 1.03, D, '50% 60%', 19, 1, 0); } },

  // the three guests: the real dialogue box, the real portraits
  U04: { settle: 2, nap: 1200, pre: T => { T.guest('ch1', "I've only seen that twice", { scene: 'shop', clock: '18:40', cast: { mai: 'confused', tu: 'quiet' }, cur: 'tu' }); T.cam({ p: [-.5, 1.7, 4.3], t: [-.1, 1.78, -1], f: 40 }); },
    run: (T, D) => { T.move({ p: [-.5, 1.7, 4.3], t: [-.1, 1.78, -1], f: 40 }, { p: [.1, 1.72, 3.9], t: [0, 1.78, -1], f: 40 }, D, 'lin'); T.at(700, () => run()); } },
  V05: { settle: 2, nap: 1200, pre: T => { T.guest('ch2', "It's the forty-ninth night", { scene: 'shop', mood: 'dark', clock: '20:30', cast: { mai: 'confused', vy: 'sly' }, cur: 'vy' }); T.cam({ p: [.5, 1.7, 4.2], t: [.1, 1.8, -1], f: 40 }); },
    run: (T, D) => { T.move({ p: [.5, 1.7, 4.2], t: [.1, 1.8, -1], f: 40 }, { p: [0, 1.7, 3.9], t: [0, 1.8, -1], f: 40 }, D, 'lin'); T.at(500, () => run()); T.at(900, () => GFX.gust(1, -6, 1)); } },
  V06: { settle: 2, nap: 1200, pre: T => { T.guest('ch3', "Then I'm late. Naturally.", { scene: 'shop', mood: 'late', clock: '22:45', cast: { mai: 'moved', vera: 'stern' }, cur: 'vera' }); T.cam({ p: [-.3, 1.72, 4.3], t: [-.1, 1.8, -1], f: 40 }); },
    run: (T, D) => { T.move({ p: [-.3, 1.72, 4.3], t: [-.1, 1.8, -1], f: 40 }, { p: [.1, 1.72, 4.0], t: [0, 1.8, -1], f: 40 }, D, 'lin'); T.at(700, () => run()); } },

  // the listening choice: the eye goes down the three answers and stops at silence
  L07: { settle: 2, nap: 1200, pre: T => { T.guest('ch1', "It frightens her, though", { scene: 'shop', clock: '18:52', cast: { mai: 'moved', tu: 'quiet' }, cur: 'tu' }); let i = S.pc; while (!(OPS[i].o === 'choice' && OPS[i].k === 'words')) i--; S.pc = i; T.cam({ p: [.05, 1.72, 4.2], t: [0, 1.78, -1], f: 40 }); },
    run: (T, D) => { T.move({ p: [.05, 1.72, 4.2], t: [0, 1.78, -1], f: 40 }, { p: [0, 1.72, 3.85], t: [0, 1.78, -1], f: 40 }, D, 'lin'); const b = i => document.querySelectorAll('#choices .strip')[i]; T.at(150, () => run()); T.at(1300, () => T.hover(b(0))); T.at(2050, () => T.hover(b(1))); T.at(2800, () => T.hover(b(2))); T.at(3950, () => { T.hover(null); b(2).click(); }); } },

  // the lantern bench, one shot per step
  C08: { settle: 2, pre: T => { T.bench('tu'); }, run: (T, D) => { T.at(350, () => T.opt(3)); T.at(1900, () => T.opt(1)); T.at(3500, () => T.L().kick(.5, .2)); } },
  C09: { settle: 1, pre: async T => { T.bench('tu'); T.opt(1); await T.wait(1400); document.getElementById('cnext').click(); },
    run: (T, D) => { T.opt(1); T.at(550, () => document.getElementById('cnext').click()); T.at(1750, () => T.opt(3)); T.at(2650, () => T.opt(2)); } },
  C10: { settle: 1, pre: async T => { T.bench('tu'); T.opt(1); await T.wait(1400); document.getElementById('cnext').click(); T.opt(2); await T.wait(500); document.getElementById('cnext').click(); await T.wait(1200); document.getElementById('cnext').click(); },
    run: (T, D) => { T.opt(T.wish('Pleased to meet you.')); T.at(1050, () => document.getElementById('cnext').click()); T.at(1450, () => document.getElementById('cnext').click()); } },

  // the mystery
  M12: { settle: 5, pre: T => { T.scene('front', 'late'); T.cam({ p: [.2, 1.6, 9.4], t: [.6, 2.2, 0], f: 38 }); },
    run: (T, D) => { T.move({ p: [.1, 1.6, 9.6], t: [.5, 2.25, 0], f: 38 }, { p: [2.35, 1.62, 3.5], t: [1.33, 1.98, .3], f: 34 }, D); T.at(3300, () => { GFX.gust(1.2, -4, 1); GFX.scene.DL.kick(.5, .2); }); } },
  M13: { settle: 2, pre: T => { T.scene('shop', 'late', { ui: 1 }); T.cam({ p: [.1, 1.72, 4.0], t: [-.02, 1.6, -1], f: 40 }); },
    run: (T, D) => { T.ui(); ledger('tally'); T.zoom('#lpage', 1.95, 2.1, D, '0% 0%', 25, 12, 0); } },
  M14: { settle: 5, pre: T => { T.scene('attic', 'dark'); T.cam({ p: [0, 1.5, 2.4], t: [0, 1.75, -4], f: 46 }); },
    run: (T, D) => { T.move({ p: [-.5, 1.3, 2.9], t: [.05, 1.75, -4], f: 46 }, { p: [-.42, 1.28, -.9], t: [.05, 1.8, -8], f: 46 }, D, 'lin'); T.at(1200, () => GFX.gust(1.2, -5, 1)); } },

  // three pairs of quick pictures, two beats each
  X15: { settle: 5, pre: T => { T.scene('river', 'meet', { made: T.made }); T.cam({ p: [.2, 1.3, 4.6], t: [.4, .9, -3], f: 34 }); }, run: (T, D) => T.move({ p: [.1, 1.25, 4.6], t: [.2, .85, -3], f: 34 }, { p: [.6, 1.2, 3.8], t: [.7, .85, -3], f: 34 }, D, 'lin') },
  X16: { settle: 5, pre: T => { T.scene('stall', 'tell', { made: T.made }); T.cam({ p: [1.5, 1.3, 4.6], t: [-.7, 1.25, 0], f: 34 }); }, run: (T, D) => T.move({ p: [1.5, 1.3, 4.7], t: [-.6, 1.25, 0], f: 34 }, { p: [1.05, 1.3, 4.1], t: [-.6, 1.3, 0], f: 33 }, D, 'lin') },
  X17: { settle: 5, pre: T => { T.scene('front', 'morning'); T.cam({ p: [-2.6, 1.5, 7.6], t: [.4, 2.35, 0], f: 38 }); }, run: (T, D) => { T.move({ p: [-2.6, 1.5, 7.6], t: [.4, 2.35, 0], f: 38 }, { p: [-2.0, 1.55, 7.0], t: [.4, 2.35, 0], f: 38 }, D, 'lin'); } },
  X18: { settle: 1, pre: async T => { T.bench('vy', 1); await T.glow('star', 'gold'); }, run: (T, D) => { T.burst(); T.move({ p: [0, .1, 5.2], t: [0, .02, 0], f: 36 }, { p: [.1, .1, 4.5], t: [0, .02, 0], f: 36 }, D, 'lin'); } },
  X19: { settle: 5, pre: T => { T.scene('river', 'open'); T.cam({ p: [2.6, .55, 6.4], t: [-1.2, .2, -4], f: 40 }); }, run: (T, D) => T.move({ p: [2.8, .55, 6.4], t: [-1, .25, -4], f: 40 }, { p: [2.1, .5, 5.8], t: [-1.2, .35, -4], f: 40 }, D, 'lin') },
  X20: { settle: 1, pre: async T => { T.bench('vera', 1); await T.glow('round', 'red'); }, run: (T, D) => { T.burst(); T.move({ p: [0, .1, 4.9], t: [0, .02, 0], f: 36 }, { p: [-.1, .1, 4.0], t: [0, .02, 0], f: 36 }, D, 'in'); } },

  // the last lantern: three silks sewn together, dark at first, then alight over the river
  G98: { settle: 6, pre: T => { T.last(0); T.cam({ p: [.55, 1.6, 4.9], t: [.75, 2.3, -6], f: 40 }); },
    run: (T, D) => { T.move({ p: [.55, 1.6, 4.9], t: [.75, 2.3, -6], f: 40 }, { p: [0, 1.72, 5.7], t: [0, 2.5, -6], f: 40 }, D); T.lightLast(900, 1700); } },
  E99: { settle: 6, pre: T => { T.last(1); T.cam({ p: [0, 1.72, 5.7], t: [0, 2.5, -6], f: 40 }); },
    run: (T, D) => { T.move({ p: [0, 1.72, 5.7], t: [0, 2.5, -6], f: 40 }, { p: [0, 1.74, 6.0], t: [0, 2.55, -6], f: 40 }, D, 'out'); T.at(2500, () => GFX.gust(.8, -9, 1)); } },
};
