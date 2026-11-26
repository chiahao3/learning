/* Lesson 02: a 2x2 matrix acting on the unit circle; eigen-directions and power iteration. */
LW.mount('[data-widget="eigen"]', function (root, id) {
  const { svg, html, colors, slider } = LW;
  const S = 360, R = 2.6, sc = S / (2 * R);
  const W = (p) => [S / 2 + p[0] * sc, S / 2 - p[1] * sc];
  const st = { A: [1.5, 0.6, 0.6, 0.7], t: 0.3, play: false, pw: [] };

  html("div", { class: "w-title" }, root, "Interactive · which directions survive a matrix?");
  const row = html("div", { class: "w-row" }, root);
  const c1 = html("div", { class: "w-col" }, row), c2 = html("div", { class: "w-col" }, row);
  const s = svg("svg", { viewBox: `0 0 ${S} ${S}`, width: S, height: S, id }, c1);
  LW.arrowDefs(s);
  const g = svg("g", {}, s);
  const grid = html("div", { class: "w-controls" }, c2);
  const names = ["a₁₁", "a₁₂", "a₂₁", "a₂₂"];
  const sl = names.map((n, i) => slider(grid, n, -2, 2, 0.05, st.A[i], (v) => { st.A[i] = v; st.pw = []; draw(); }));
  const tsl = slider(grid, "angle of v", 0, 6.283, 0.01, st.t, (v) => { st.t = v; draw(); }, (v) => (v * 180 / Math.PI).toFixed(0) + "°");
  const btns = html("div", { class: "w-buttons" }, c2);
  const playB = html("button", {}, btns, "▶ Sweep v");
  playB.onclick = () => { st.play = !st.play; playB.textContent = st.play ? "❚❚ Pause" : "▶ Sweep v"; if (st.play) tick(); };
  html("button", {}, btns, "Power iteration step").onclick = () => {
    const A = st.A;
    let v = st.pw.length ? st.pw[st.pw.length - 1] : [Math.cos(st.t), Math.sin(st.t)];
    if (!st.pw.length) st.pw.push(v);
    const w = [A[0] * v[0] + A[1] * v[1], A[2] * v[0] + A[3] * v[1]], n = Math.hypot(w[0], w[1]);
    if (n > 1e-12) st.pw.push([w[0] / n, w[1] / n]);
    draw();
  };
  html("button", {}, btns, "Clear").onclick = () => { st.pw = []; draw(); };
  const pre = html("div", { class: "w-buttons" }, c2);
  const presets = { "Symmetric": [1.5, 0.6, 0.6, 0.7], "Shear": [1, 1, 0, 1], "Rotation": [0.6, -0.8, 0.8, 0.6],
    "Projection": [0.5, 0.5, 0.5, 0.5], "Close eigenvalues": [1.0, 0.1, 0.1, 0.95], "Negative λ": [0.5, 1.2, 1.2, 0.2] };
  for (const k in presets) html("button", {}, pre, k).onclick = () => { st.A = presets[k].slice(); sl.forEach((x, i) => x.setValue(st.A[i])); st.pw = []; draw(); };
  const readout = html("div", { class: "w-readout" }, c2);

  function L(p, q, attrs) { const a = W(p), b = W(q); return svg("line", Object.assign({ x1: a[0], y1: a[1], x2: b[0], y2: b[1] }, attrs), g); }
  function arr(p, q, col, key, w) { return L(p, q, { stroke: col, "stroke-width": w || 2.5, "marker-end": `url(#${id}-arr-${key})` }); }
  function txt(p, t, col) { const q = W(p); const e = svg("text", { x: q[0] + 5, y: q[1] - 5, fill: col, "font-size": 13, "font-weight": 700 }, g); e.textContent = t; }

  function eig() {
    const [a, b, c, d] = st.A, tr = a + d, det = a * d - b * c, disc = tr * tr / 4 - det;
    if (disc < -1e-9) return { complex: true, re: tr / 2, im: Math.sqrt(-disc), det };
    const l1 = tr / 2 + Math.sqrt(Math.max(0, disc)), l2 = tr / 2 - Math.sqrt(Math.max(0, disc));
    const vec = (l) => { let v = Math.abs(b) > 1e-9 ? [b, l - a] : Math.abs(c) > 1e-9 ? [l - d, c] : (Math.abs(l - a) < 1e-9 ? [1, 0] : [0, 1]); const n = Math.hypot(v[0], v[1]); return [v[0] / n, v[1] / n]; };
    return { complex: false, l1, l2, v1: vec(l1), v2: vec(l2), det };
  }

  function draw() {
    g.innerHTML = "";
    const fg = colors.fg(), A = st.A;
    L([-R, 0], [R, 0], { stroke: colors.lightest(), "stroke-width": 1 });
    L([0, -R], [0, R], { stroke: colors.lightest(), "stroke-width": 1 });
    let p1 = "", p2 = "";
    for (let i = 0; i <= 120; i++) {
      const th = 2 * Math.PI * i / 120, x = [Math.cos(th), Math.sin(th)], y = [A[0] * x[0] + A[1] * x[1], A[2] * x[0] + A[3] * x[1]];
      p1 += (i ? "L" : "M") + W(x).join(","); p2 += (i ? "L" : "M") + W(y).join(",");
    }
    svg("path", { d: p1, fill: "none", stroke: colors.light(), "stroke-width": 1.2 }, g);
    svg("path", { d: p2, fill: colors.c, "fill-opacity": 0.07, stroke: colors.c, "stroke-width": 1.8 }, g);
    const e = eig();
    if (!e.complex) [[e.v1, e.l1, colors.a, "a"], [e.v2, e.l2, colors.b, "b"]].forEach(([v, l, col]) => {
      L([-R * v[0], -R * v[1]], [R * v[0], R * v[1]], { stroke: col, "stroke-width": 1.2, "stroke-dasharray": "6 5" });
    });
    const v = [Math.cos(st.t), Math.sin(st.t)], Av = [A[0] * v[0] + A[1] * v[1], A[2] * v[0] + A[3] * v[1]];
    const cross = v[0] * Av[1] - v[1] * Av[0], nAv = Math.hypot(Av[0], Av[1]);
    const parallel = nAv < 1e-6 || Math.abs(cross) / nAv < 0.03;
    arr([0, 0], Av, parallel ? colors.d : colors.c, parallel ? "d" : "c", parallel ? 3.5 : 2.5); txt(Av, "Av", parallel ? colors.d : colors.c);
    arr([0, 0], v, "#888", "g"); txt(v, "v", fg);
    st.pw.forEach((p, i) => { const q = W(p); svg("circle", { cx: q[0], cy: q[1], r: 3 + Math.min(i, 6) * 0.4, fill: colors.d, "fill-opacity": 0.35 + 0.65 * (i + 1) / st.pw.length }, g); });
    const f = (x) => (x >= 0 ? " " : "") + x.toFixed(2);
    let t = `A = [${f(A[0])} ${f(A[1])} ; ${f(A[2])} ${f(A[3])}]\n`;
    t += `trace = ${f(A[0] + A[3])}   det = ${f(e.det)}\n`;
    t += e.complex ? `λ = ${e.re.toFixed(2)} ± ${e.im.toFixed(2)}i  (complex: no real\n    eigen-direction, the map rotates)\n`
      : `λ₁ = ${f(e.l1)}  along (${f(e.v1[0])}, ${f(e.v1[1])})  blue\nλ₂ = ${f(e.l2)}  along (${f(e.v2[0])}, ${f(e.v2[1])})  orange\n`;
    const sym = Math.abs(A[1] - A[2]) < 1e-9;
    if (!e.complex) t += sym ? "symmetric → eigenvectors orthogonal ✓\n" : `eigenvectors at ${(Math.acos(Math.min(1, Math.abs(e.v1[0] * e.v2[0] + e.v1[1] * e.v2[1]))) * 180 / Math.PI).toFixed(0)}° (not symmetric)\n`;
    t += parallel ? "v is an eigenvector right now: Av ∥ v" : "";
    if (st.pw.length > 1) {
      const p = st.pw[st.pw.length - 1], Ap = [A[0] * p[0] + A[1] * p[1], A[2] * p[0] + A[3] * p[1]];
      t += `\npower iteration: ${st.pw.length - 1} steps, Rayleigh quotient vᵀAv = ${(p[0] * Ap[0] + p[1] * Ap[1]).toFixed(4)}`;
      if (!e.complex) t += `\n|λ₂/λ₁| = ${(Math.min(Math.abs(e.l1), Math.abs(e.l2)) / Math.max(Math.abs(e.l1), Math.abs(e.l2), 1e-12)).toFixed(2)} sets the convergence rate`;
    }
    readout.textContent = t;
  }
  function tick() { if (!st.play) return; st.t = (st.t + 0.012) % (2 * Math.PI); tsl.setValue(st.t); draw(); requestAnimationFrame(tick); }
  draw();
});
