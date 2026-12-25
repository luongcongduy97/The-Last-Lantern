// Stage hand of the trailer. Runs inside the game page and only uses the game's own functions and its own order of things.
(() => { const T = window.__TR, sm = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }, L = (a, b, u) => a + (b - a) * u, L3 = (a, b, u) => a.map((v, i) => L(v, b[i], u));
  Object.assign(T, { LK: .62, sm, L, L3, ease: { io: sm, lin: x => x, out: x => 1 - Math.pow(1 - x, 2.4), in: x => x * x },
    begin() { document.getElementById('splash').hidden = true; document.getElementById('menu').hidden = true; document.getElementById('hud').hidden = true; mode = 'trailer'; GFX.focus(0); },
    // the woman in plum and pink who waits on the river bank is a clue of the story: she never appears in promotion pictures
    hide(c, n) { if (n !== 'river') return; const h = c.s.children.find(q => Math.abs(q.position.x + 3.75) < .01 && Math.abs(q.position.z + 7.45) < .01); if (!h) throw new Error('river bank figure not found'); h.visible = false; },
    // bare 3D scene, no interface
    scene(n, mood = '', o = {}) { T.begin(); document.body.classList.toggle('bare', !o.ui); GFX.show(n, mood, true); document.getElementById('gl').dataset.scene = n; S.st.scene = n; S.st.mood = mood; if (o.made) S.v.made = o.made; S.st.gift = o.gift || ''; dress(); const c = GFX.scene; T.hide(c, n); if (o.cam) T.cam(o.cam); if (o.sway != null) c.pan = o.sway; return c; },
    cam(c) { GFX.scene.cam = { p: c.p.slice(), t: c.t.slice(), f: c.f || 38 }; },
    // slow camera move from a to b over D ms, started when the shot starts
    move(a, b, D, e = 'io') { const t0 = performance.now(); T.path = () => { const u = T.ease[e](Math.min(1, (performance.now() - t0) / D)); T.cam({ p: L3(a.p, b.p, u), t: L3(a.t, b.t, u), f: L(a.f || 38, b.f || a.f || 38, u) }); }; T.path(); },
    each(f) { const t0 = performance.now(), go = () => { if (T.stop) return; f(performance.now() - t0); requestAnimationFrame(go); }; go(); },
    at(ms, f) { setTimeout(f, ms); },
    // jump into the story at a line of the script (first line that contains `q` after label `lab`), with everything set up as the game would have it
    line(lab, q) { let i = LAB[lab]; while (i < OPS.length && !(OPS[i].t || '').includes(q)) i++; if (i >= OPS.length) throw new Error('line not found: ' + q); return i; },
    ui() { document.body.classList.remove('bare'); document.getElementById('hud').hidden = false; },
    // move the real pointer (glow, breeze on the lanterns) without a visible cursor
    point(x, y) { dispatchEvent(new PointerEvent('pointermove', { clientX: x, clientY: y, bubbles: true })); },

    wait: ms => new Promise(r => setTimeout(r, ms)),
    // a guest at the counter: scene, portraits and dialogue box standing by at one line of the script
    guest(lab, q, o) { T.scene(o.scene, o.mood || '', { ui: 1 }); S.pc = T.line(lab, q); S.v.cur = o.cur; S.v.made = o.made || {}; S.st.clock = o.clock; T.ui(); document.getElementById('clock').textContent = o.clock; for (const k in o.cast) put(k, o.cast[k]); speak(o.cur); mode = 'play'; busy = false; },
    // the bench. bare: only the lantern, no panels
    bench(w, bare) { T.scene('bench', '', { ui: 1 }); S.v.cur = w; if (w === 'tu') S.v.notes.tu = ['"Like a head of garlic hanging in a kitchen."', '"The river before the sun\'s up."', '"I just said, good evening, I\'m Tư. And she smiled at me."']; if (!bare) T.ui(); document.getElementById('hud').hidden = true; mode = 'craft'; CRAFT.open(w, () => { }); if (bare) document.body.classList.add('bare'); },
    opt(i) { const b = document.querySelectorAll('#copts .opt')[i]; if (b) b.click(); }, wish(t) { return [...document.querySelectorAll('#copts .opt')].findIndex(b => b.textContent.includes(t)); }, L: () => GFX.scene.LN,
    async glow(k, c) { const L = T.L(); L.setKind(k); L.color(c); L.g.visible = true; for (const u of ['OPEN', 'WRAP']) L.u[u].value = 1; L.u.LIT.value = .72; L.u.WARM.value = .1; L.lay(); GFX.scene.dye(...GFX.SILK[c]); if (k === 'star') L.spin = .2; },
    burst() { GFX.flash(.35); GFX.gust(1, -6, 1); const f = GFX.fx, R = (a, b) => a + (b - a) * Math.random(); f.burst(2, [0, .1, .3], 60, 1.9, 2.2, ['#ffc060', '#ff9a40', '#ffe0a0'], .06, .3, 1.3, .55, .6); for (let i = 0; i < 50; i++) { const a = R(0, 6.28), r = R(.7, 2.4); f.add(i % 4 ? 2 : 0, [Math.cos(a) * r, R(-1.4, .4), Math.sin(a) * r * .5], [R(-.1, .1), R(.3, .8), 0], R(1.6, 3), i % 2 ? '#ffcf80' : '#ffe8b8', R(.03, .08), .05, .4, R(0, .5)); } T.L().kick(.6, .3); },
    // a card of the listening choice lights up as if the pointer were on it
    hover(b) { document.querySelectorAll('.strip.hv').forEach(x => x.classList.remove('hv')); if (b) b.classList.add('hv'); },
    zoom(sel, a, b, D, org, x = 0, y0 = 0, y1 = 0) { const t0 = performance.now(), e = document.querySelector(sel); e.style.transformOrigin = org; (function f() { const u = Math.min(1, (performance.now() - t0) / D), k = sm(u); e.style.scale = L(a, b, k); e.style.translate = x + 'vw ' + L(y0, y1, k) + 'vh'; if (u < 1) requestAnimationFrame(f); })(); },
    // the patchwork lantern hung over the river, built with the game's own lantern class
    last(lit) { const c = T.scene('river', 'open'), E = c.E; let l = c.TR; if (!l) { l = c.TR = new GFX.Lantern(E, 3); c.s.add(l.g); const u0 = c.upd; c.upd = (t, dt) => { u0.call(c, t, dt); l.upd(t); const k = l.u.LIT.value; E.lamp(6, [1.2, 1.7, 1.9], 6.5, '#ffb468', 1.5 * k); l.glow.userData.K.value *= .42; }; } l.setKind('dumpling'); l.patch('teal', 'gold', 'red'); l.g.position.set(1.32, 1.98, 1.6); l.g.scale.setScalar(.86); l.slow = false; l.gw = .16; l.kk = .35; l.spin = lit ? -1.1 : -2.1; for (const u of ['OPEN', 'WRAP']) l.u[u].value = 1; l.u.LIT.value = lit * T.LK; l.u.WARM.value = 0; l.lay(); T.LL = l; { const s0 = l.spin; T.each(t => { l.spin = s0 + .000161 * t; }); } },
    lightLast(at, ms) { const t0 = performance.now() + at; T.each(() => { const u = sm((performance.now() - t0) / ms), l = T.LL; l.u.LIT.value = u * T.LK; }); T.at(at, () => { GFX.flash(.4); GFX.gust(1, -8, 1); T.LL.kick(.3, .3); }); },
    made: { tu: { frame: 'garlic', silk: 'teal', words: 'Pleased to meet you.', hit: { frame: true, silk: true, words: true }, ok: true }, vy: { frame: 'star', silk: 'gold', words: 'Save me a bowl.', hit: { frame: true, silk: true, words: true }, ok: true }, vera: { frame: 'round', silk: 'red', words: 'It came late. It came.', hit: { frame: true, silk: true, words: true }, ok: true } } });
  const go = () => { if (T.path) T.path(); requestAnimationFrame(go); }; go();
  const st = document.createElement('style'); st.textContent = '.bare :is(#hud,#cast,#pic,#choices,#ledger,#card,#craft,#menu,#pup){opacity:0!important;visibility:hidden!important}#quick,#b-menu,#toast{visibility:hidden!important}#spark{opacity:0!important}.strip.hv{background:linear-gradient(100deg,#ffd48a,#fff0c8 45%,#ffd694)!important;transform:translateX(calc(var(--u)*6)) rotate(-.7deg) scale(1.025)!important;filter:drop-shadow(0 0 calc(var(--u)*16) rgba(255,176,76,.75))!important}#lfoot,#cgo{visibility:hidden!important}'; document.head.appendChild(st); })();
