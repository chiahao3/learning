/* Lesson 03: watch A = U Σ Vᵀ act on the unit circle in three stages. */
LW.mount('[data-widget="svd"]', function (root, id) {
  const { svg, html, colors, slider } = LW;
  const S = 360, R = 2.8, sc = S / (2 * R);
  const W = (p) => [S / 2 + p[0] * sc, S / 2 - p[1] * sc];
  const st = { A: [1.2, 0.9, -0.3, 0.8], t: 3, play: false };

  html("div", { class: "w-title" }, root, "Interactive · rotate, stretch, rotate");
  const row = html("div", { class: "w-row" }, root);
  const c1 = html("div", { class: "w-col" }, row), c2 = html("div", { class: "w-col" }, row);
  const s = svg("svg", { viewBox: `0 0 ${S} ${S}`, width: S, height: S, id }, c1);
  LW.arrowDefs(s);
  const g = svg("g", {}, s);
  const stageLab = html("div", { class: "w-caption" }, c1, "");
  const grid = html("div", { class: "w-controls" }, c2);
  const sl = ["a₁₁", "a₁₂", "a₂₁", "a₂₂"].map((n, i) => slider(grid, n, -2, 2, 0.05, st.A[i], (v) => { st.A[i] = v; draw(); }));
  const tsl = slider(grid, "stage", 0, 3, 0.01, st.t, (v) => { st.t = v; draw(); }, (v) => (+v).toFixed(2));
  const btns = html("div", { class: "w-buttons" }, c2);
  const playB = html("button", {}, btns, "▶ Play stages");
  playB.onclick = () => { st.play = !st.play; playB.textContent = st.play ? "❚❚ Pause" : "▶ Play stages"; if (st.play) { if (st.t >= 3) st.t = 0; tick(); } };
  const presets = { "General": [1.2, 0.9, -0.3, 0.8], "Symmetric": [1.5, 0.5, 0.5, 1.0], "Reflection": [0, 1, 1, 0],
    "Shear": [1, 1, 0, 1], "Rank 1": [1, 0.5, 0.8, 0.4], "Ill-conditioned": [1, 0.95, 0.95, 1] };
  for (const k in presets) html("button", {}, btns, k).onclick = () => { st.A = presets[k].slice(); sl.forEach((x, i) => x.setValue(st.A[i])); draw(); };
  const readout = html("div", { class: "w-readout" }, c2);

  function svd2() {
    const [a, b, c, d] = st.A;
    const p = a * a + c * c, q = a * b + c * d, r = b * b + d * d;          // AᵀA = [p q; q r]
    const tr = p + r, disc = Math.sqrt(Math.max(0, (p - r) * (p - r) / 4 + q * q));
    const l1 = tr / 2 + disc, l2 = Math.max(0, tr / 2 - disc);
    let v1 = Math.abs(q) > 1e-12 ? [q, l1 - p] : (p >= r ? [1, 0] : [0, 1]);
    const n = Math.hypot(v1[0], v1[1]); v1 = [v1[0] / n, v1[1] / n];
    const v2 = [-v1[1], v1[0]];                                              // V is a rotation
    const s1 = Math.sqrt(l1), s2 = Math.sqrt(l2);
    let u1 = s1 > 1e-9 ? [(a * v1[0] + b * v1[1]) / s1, (c * v1[0] + d * v1[1]) / s1] : [1, 0];
    let u2 = s2 > 1e-9 ? [(a * v2[0] + b * v2[1]) / s2, (c * v2[0] + d * v2[1]) / s2] : [-u1[1], u1[0]];
    let s2signed = s2;
    if (u1[0] * u2[1] - u1[1] * u2[0] < 0) { u2 = [-u2[0], -u2[1]]; s2signed = -s2; } // keep U a rotation, push the reflection into Σ
    return { s1, s2, s2signed, v1, v2, u1, u2, thV: Math.atan2(v1[1], v1[0]), thU: Math.atan2(u1[1], u1[0]) };
  }
  const rot = (th, x) => [Math.cos(th) * x[0] - Math.sin(th) * x[1], Math.sin(th) * x[0] + Math.cos(th) * x[1]];
  function stage(x, D, t) {
    let y = rot(-D.thV * Math.min(1, t), x);
    if (t <= 1) return y;
    const tau = Math.min(1, t - 1);
    y = [y[0] * (1 + (D.s1 - 1) * tau), y[1] * (1 + (D.s2signed - 1) * tau)];
    if (t <= 2) return y;
    return rot(D.thU * Math.min(1, t - 2), y);
  }
  function L(p, q, attrs) { const a = W(p), b = W(q); return svg("line", Object.assign({ x1: a[0], y1: a[1], x2: b[0], y2: b[1] }, attrs), g); }

  function draw() {
    g.innerHTML = "";
    const D = svd2(), A = st.A, t = st.t;
    L([-R, 0], [R, 0], { stroke: colors.lightest() }); L([0, -R], [0, R], { stroke: colors.lightest() });
    let pf = "", pc = "";
    for (let i = 0; i <= 120; i++) {
      const th = 2 * Math.PI * i / 120, x = [Math.cos(th), Math.sin(th)];
      pf += (i ? "L" : "M") + W([A[0] * x[0] + A[1] * x[1], A[2] * x[0] + A[3] * x[1]]).join(",");
      pc += (i ? "L" : "M") + W(stage(x, D, t)).join(",");
    }
    svg("path", { d: pf, fill: "none", stroke: colors.light(), "stroke-dasharray": "4 4" }, g);
    svg("path", { d: pc, fill: colors.c, "fill-opacity": 0.1, stroke: colors.c, "stroke-width": 2 }, g);
    // an asymmetric marker (a short tick at angle 50°) shows orientation and reflections
    const m0 = [Math.cos(0.87), Math.sin(0.87)], m1 = [1.25 * m0[0], 1.25 * m0[1]];
    L(stage(m0, D, t), stage(m1, D, t), { stroke: colors.fg(), "stroke-width": 2 });
    [[D.v1, colors.a, "a", "v₁"], [D.v2, colors.b, "b", "v₂"]].forEach(([v, col, k, name]) => {
      const p = stage(v, D, t); L([0, 0], p, { stroke: col, "stroke-width": 2.6, "marker-end": `url(#${id}-arr-${k})` });
      const q = W(p); const e = svg("text", { x: q[0] + 5, y: q[1] - 5, fill: col, "font-size": 13, "font-weight": 700 }, g);
      e.textContent = t < 0.02 ? name : (t > 2.98 ? (k === "a" ? "σ₁u₁" : "σ₂u₂") : "");
    });
    stageLab.textContent = t < 1 ? "stage 1: Vᵀ rotates the right singular vectors onto the axes"
      : t < 2 ? "stage 2: Σ stretches along the axes" + (D.s2signed < 0 ? " (with a flip: det A < 0)" : "")
      : t < 3 ? "stage 3: U rotates the axes onto the left singular vectors" : "done: the dashed outline is A applied directly";
    const f = (x) => (x >= 0 ? " " : "") + x.toFixed(2);
    const det = A[0] * A[3] - A[1] * A[2];
    let txt = `σ₁ = ${D.s1.toFixed(3)}   σ₂ = ${D.s2.toFixed(3)}\n`;
    txt += `v₁ = (${f(D.v1[0])}, ${f(D.v1[1])})   u₁ = (${f(D.u1[0])}, ${f(D.u1[1])})\n`;
    txt += `|det A| = ${Math.abs(det).toFixed(3)} = σ₁σ₂ = ${(D.s1 * D.s2).toFixed(3)}\n`;
    txt += `rank = ${D.s2 < 1e-6 ? (D.s1 < 1e-6 ? 0 : 1) : 2}   condition number σ₁/σ₂ = ${D.s2 < 1e-9 ? "∞" : (D.s1 / D.s2).toFixed(2)}`;
    readout.textContent = txt;
  }
  function tick() { if (!st.play) return; st.t = Math.min(3, st.t + 0.01); tsl.setValue(st.t); draw(); if (st.t < 3) requestAnimationFrame(tick); else { st.play = false; playB.textContent = "▶ Play stages"; } }
  draw();
});
