/* Day 01, lesson 4: a 2x2 matrix as a transformation of the whole plane. */
LW.mount('[data-widget="transform"]', function (root, id) {
  const { svg, html, colors, slider } = LW;
  const S = 360, R = 4, sc = S / (2 * R);
  const W = (p) => [S / 2 + p[0] * sc, S / 2 - p[1] * sc];
  const st = { A: [1, 1, 0, 1], t: 1, x: [1.5, 1], play: false };
  html("div", { class: "w-title" }, root, "Interactive · watch a matrix move the whole grid");
  const row = html("div", { class: "w-row" }, root);
  const a = html("div", { class: "w-col" }, row), b = html("div", { class: "w-col" }, row);
  const s = svg("svg", { viewBox: `0 0 ${S} ${S}`, width: S, height: S, id }, a);
  LW.arrowDefs(s);
  const g = svg("g", {}, s);
  const grid = html("div", { class: "w-controls" }, b);
  const sl = ["a₁₁", "a₁₂", "a₂₁", "a₂₂"].map((n, i) => slider(grid, n, -2, 2, 0.05, st.A[i], (v) => { st.A[i] = v; draw(); }));
  const tS = slider(grid, "morph I → A", 0, 1, 0.01, st.t, (v) => { st.t = v; draw(); });
  const btns = html("div", { class: "w-buttons" }, b);
  const playB = html("button", {}, btns, "▶ Animate");
  playB.onclick = () => { st.play = true; st.t = 0; tick(); };
  const pre = { "Shear": [1, 1, 0, 1], "Rotate 30°": [0.87, -0.5, 0.5, 0.87], "Stretch x": [2, 0, 0, 1], "Reflect": [0, 1, 1, 0], "Squash to a line": [1, 0.5, 2, 1], "Zero": [0, 0, 0, 0] };
  for (const k in pre) html("button", {}, btns, k).onclick = () => { st.A = pre[k].slice(); sl.forEach((x, i) => x.setValue(st.A[i])); st.t = 1; tS.setValue(1); draw(); };
  const readout = html("div", { class: "w-readout" }, b);
  const M = () => { const t = st.t, A = st.A; return [1 + t * (A[0] - 1), t * A[1], t * A[2], 1 + t * (A[3] - 1)]; };
  const ap = (m, p) => [m[0] * p[0] + m[1] * p[1], m[2] * p[0] + m[3] * p[1]];
  function L(p, q, attrs) { const u = W(p), v = W(q); return svg("line", Object.assign({ x1: u[0], y1: u[1], x2: v[0], y2: v[1] }, attrs), g); }
  function arr(p, col, k, w) { return L([0, 0], p, { stroke: col, "stroke-width": w || 3, "marker-end": `url(#${id}-arr-${k})` }); }
  function txt(p, t, col) { const q = W(p); const e = svg("text", { x: q[0] + 5, y: q[1] - 5, fill: col, "font-size": 13, "font-weight": 700 }, g); e.textContent = t; }
  function draw() {
    g.innerHTML = "";
    const m = M(), lt = colors.lightest();
    for (let k = -6; k <= 6; k++) { L([k, -R], [k, R], { stroke: lt, "stroke-width": 0.7 }); L([-R, k], [R, k], { stroke: lt, "stroke-width": 0.7 }); }
    for (let k = -8; k <= 8; k++) {
      L(ap(m, [k, -8]), ap(m, [k, 8]), { stroke: colors.a, "stroke-width": k === 0 ? 1.6 : 0.8, opacity: 0.55 });
      L(ap(m, [-8, k]), ap(m, [8, k]), { stroke: colors.b, "stroke-width": k === 0 ? 1.6 : 0.8, opacity: 0.55 });
    }
    const sq = [[0, 0], [1, 0], [1, 1], [0, 1]].map((p) => W(ap(m, p)).join(",")).join(" ");
    svg("polygon", { points: sq, fill: colors.c, "fill-opacity": 0.18, stroke: colors.c }, g);
    const c1 = ap(m, [1, 0]), c2 = ap(m, [0, 1]), Ax = ap(m, st.x);
    arr(c1, colors.a, "a"); txt(c1, "Ae₁", colors.a);
    arr(c2, colors.b, "b"); txt(c2, "Ae₂", colors.b);
    arr(Ax, colors.d, "d", 2.5); txt(Ax, "Ax", colors.d);
    const A = st.A, f = (v) => (v >= 0 ? " " : "") + v.toFixed(2), x = st.x, y = ap(A, x);
    readout.textContent =
      `A = [${f(A[0])} ${f(A[1])} ; ${f(A[2])} ${f(A[3])}]\n` +
      `column 1 = Ae₁ = (${f(A[0])}, ${f(A[2])})   column 2 = Ae₂ = (${f(A[1])}, ${f(A[3])})\n\n` +
      `x = (${x[0]}, ${x[1]})\n` +
      `column view: Ax = ${x[0]}·(col 1) + ${x[1]}·(col 2) = (${f(y[0])}, ${f(y[1])})\n` +
      `row view:    (Ax)ᵢ = (row i)·x = ${f(A[0] * x[0])} + ${f(A[1] * x[1])},  ${f(A[2] * x[0])} + ${f(A[3] * x[1])}`;
  }
  function tick() { if (!st.play) return; st.t = Math.min(1, st.t + 0.012); tS.setValue(st.t); draw(); if (st.t < 1) requestAnimationFrame(tick); else st.play = false; }
  draw();
});
