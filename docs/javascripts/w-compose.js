/* Day 01, lesson 5: composing two maps; AB is "B first, then A". */
LW.mount('[data-widget="compose"]', function (root, id) {
  const { svg, html, colors } = LW;
  const maps = {
    "Rotate 90°": [0, -1, 1, 0], "Shear right": [1, 1, 0, 1], "Stretch x by 2": [2, 0, 0, 1],
    "Reflect across y = x": [0, 1, 1, 0], "Project onto x-axis": [1, 0, 0, 0], "Identity": [1, 0, 0, 1],
  };
  const st = { A: "Rotate 90°", B: "Shear right" };
  html("div", { class: "w-title" }, root, "Interactive · do B, then A — and compare with the other order");
  const ctr = html("div", { class: "w-buttons" }, root);
  const mkSel = (lab, key) => { html("span", { style: "font-size:.7rem;align-self:center" }, ctr, lab); const s = html("select", {}, ctr); for (const k in maps) { const o = html("option", { value: k }, s, k); if (k === st[key]) o.selected = true; } s.onchange = () => { st[key] = s.value; draw(); }; };
  mkSel("A =", "A"); mkSel("B =", "B");
  const row = html("div", { class: "w-row" }, root);
  const P = 200, R = 3, sc = P / (2 * R), Wp = (p) => [P / 2 + p[0] * sc, P / 2 - p[1] * sc];
  const panels = ["shape x", "ABx: B first, then A", "BAx: A first, then B"].map((cap) => {
    const c = html("div", { style: "flex:1 1 180px;min-width:150px;max-width:240px" }, row);
    const s = svg("svg", { viewBox: `0 0 ${P} ${P}`, width: P, height: P }, c);
    html("div", { class: "w-caption" }, c, cap); return s;
  });
  const readout = html("div", { class: "w-readout" }, root);
  // an "F": asymmetric, so rotations and reflections are visible
  const F = [[[0, 0], [0, 2]], [[0, 2], [1.2, 2]], [[0, 1.1], [0.9, 1.1]]];
  const mul = (X, Y) => [X[0] * Y[0] + X[1] * Y[2], X[0] * Y[1] + X[1] * Y[3], X[2] * Y[0] + X[3] * Y[2], X[2] * Y[1] + X[3] * Y[3]];
  const ap = (m, p) => [m[0] * p[0] + m[1] * p[1], m[2] * p[0] + m[3] * p[1]];
  function drawShape(s, m, col) {
    s.innerHTML = "";
    const lt = colors.lightest();
    for (let k = -3; k <= 3; k++) { const a = Wp([k, -R]), b = Wp([k, R]), c = Wp([-R, k]), d = Wp([R, k]); svg("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: lt, "stroke-width": k ? 0.6 : 1.4 }, s); svg("line", { x1: c[0], y1: c[1], x2: d[0], y2: d[1], stroke: lt, "stroke-width": k ? 0.6 : 1.4 }, s); }
    for (const [p, q] of F) { const u = Wp(ap(m, p)), v = Wp(ap(m, q)); svg("line", { x1: u[0], y1: u[1], x2: v[0], y2: v[1], stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, s); }
  }
  function draw() {
    const A = maps[st.A], B = maps[st.B], AB = mul(A, B), BA = mul(B, A);
    drawShape(panels[0], [1, 0, 0, 1], colors.fg());
    drawShape(panels[1], AB, colors.a);
    drawShape(panels[2], BA, colors.b);
    const f = (v) => (v >= 0 ? " " : "") + v.toFixed(0);
    const same = AB.every((v, i) => Math.abs(v - BA[i]) < 1e-9);
    readout.textContent = `A  = [${A.map(f).slice(0, 2).join(" ")} ; ${A.map(f).slice(2).join(" ")}]    B  = [${B.map(f).slice(0, 2).join(" ")} ; ${B.map(f).slice(2).join(" ")}]\n` +
      `AB = [${AB.map(f).slice(0, 2).join(" ")} ; ${AB.map(f).slice(2).join(" ")}]    BA = [${BA.map(f).slice(0, 2).join(" ")} ; ${BA.map(f).slice(2).join(" ")}]\n` +
      (same ? "AB = BA for this pair: these two maps commute." : "AB ≠ BA: the order of the maps matters.");
  }
  draw();
});
