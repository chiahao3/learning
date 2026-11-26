/* Day 01, lesson 2: linear combinations c1 v1 + c2 v2, and what they can reach. */
LW.mount('[data-widget="span"]', function (root, id) {
  const { svg, html, colors, slider } = LW;
  const S = 360, R = 5, sc = S / (2 * R);
  const W = (p) => [S / 2 + p[0] * sc, S / 2 - p[1] * sc];
  const st = { v1: [1.5, 0.5], v2: [0.5, 1.5], c1: 1.2, c2: -0.6, cloud: false };
  html("div", { class: "w-title" }, root, "Interactive · what can c₁v₁ + c₂v₂ reach?");
  const row = html("div", { class: "w-row" }, root);
  const a = html("div", { class: "w-col" }, row), b = html("div", { class: "w-col" }, row);
  const s = svg("svg", { viewBox: `0 0 ${S} ${S}`, width: S, height: S, id, style: "touch-action:none" }, a);
  LW.arrowDefs(s);
  const g = svg("g", {}, s);
  html("div", { class: "w-hint" }, a, "Drag the tips of v₁ and v₂.");
  const grid = html("div", { class: "w-controls" }, b);
  slider(grid, "c₁", -3, 3, 0.05, st.c1, (x) => { st.c1 = x; draw(); });
  slider(grid, "c₂", -3, 3, 0.05, st.c2, (x) => { st.c2 = x; draw(); });
  const btns = html("div", { class: "w-buttons" }, b);
  const cb = html("button", {}, btns, "Show 400 random combinations");
  cb.onclick = () => { st.cloud = !st.cloud; cb.textContent = st.cloud ? "Hide random combinations" : "Show 400 random combinations"; draw(); };
  html("button", {}, btns, "Make v₂ = 2 v₁").onclick = () => { st.v2 = [2 * st.v1[0], 2 * st.v1[1]]; draw(); };
  html("button", {}, btns, "Reset").onclick = () => { st.v1 = [1.5, 0.5]; st.v2 = [0.5, 1.5]; draw(); };
  const readout = html("div", { class: "w-readout" }, b);
  const rng = LW.rng(11), cloud = [...Array(400)].map(() => [rng() * 6 - 3, rng() * 6 - 3]);
  function L(p, q, attrs) { const u = W(p), v = W(q); return svg("line", Object.assign({ x1: u[0], y1: u[1], x2: v[0], y2: v[1] }, attrs), g); }
  function arr(p, q, col, k, w, dash) { return L(p, q, { stroke: col, "stroke-width": w || 2.5, "marker-end": `url(#${id}-arr-${k})`, "stroke-dasharray": dash || "" }); }
  function txt(p, t, col) { const q = W(p); const e = svg("text", { x: q[0] + 5, y: q[1] - 5, fill: col, "font-size": 13, "font-weight": 700 }, g); e.textContent = t; }
  function draw() {
    g.innerHTML = "";
    L([-R, 0], [R, 0], { stroke: colors.lightest() }); L([0, -R], [0, R], { stroke: colors.lightest() });
    const [p, q] = st.v1, [r, t] = st.v2, det = p * t - q * r;
    const dependent = Math.abs(det) < 0.05 * Math.max(1e-9, Math.hypot(p, q) * Math.hypot(r, t));
    if (dependent) { const d = Math.hypot(p, q) > 1e-6 ? st.v1 : st.v2, k = 20; L([-k * d[0], -k * d[1]], [k * d[0], k * d[1]], { stroke: colors.d, "stroke-width": 6, opacity: 0.18 }); }
    else svg("rect", { x: 0, y: 0, width: S, height: S, fill: colors.d, opacity: 0.05 }, g);
    if (st.cloud) cloud.forEach(([x, y]) => { const P = W([x * p + y * r, x * q + y * t]); svg("circle", { cx: P[0], cy: P[1], r: 2, fill: colors.d, opacity: 0.45 }, g); });
    const a1 = [st.c1 * p, st.c1 * q], sum = [a1[0] + st.c2 * r, a1[1] + st.c2 * t];
    arr([0, 0], a1, colors.a, "a", 1.5, "5 4"); arr(a1, sum, colors.b, "b", 1.5, "5 4");
    arr([0, 0], sum, colors.c, "c", 3); txt(sum, "c₁v₁+c₂v₂", colors.c);
    arr([0, 0], st.v1, colors.a, "a"); txt(st.v1, "v₁", colors.a);
    arr([0, 0], st.v2, colors.b, "b"); txt(st.v2, "v₂", colors.b);
    for (const k of ["v1", "v2"]) { const P = W(st[k]); const h = svg("circle", { cx: P[0], cy: P[1], r: 11, fill: k === "v1" ? colors.a : colors.b, "fill-opacity": 0.25, style: "cursor:grab" }, g); h.dataset.k = k; }
    const f = (x) => (x >= 0 ? " " : "") + x.toFixed(2);
    readout.textContent = `c₁v₁ + c₂v₂ = (${f(sum[0])}, ${f(sum[1])})\n` +
      (dependent ? "v₁, v₂ are dependent (one is a multiple of the other):\nthe span is only a line, and many (c₁, c₂) give the\nsame point." :
        "v₁, v₂ are independent: the span is the whole plane,\nand each point has exactly one (c₁, c₂).");
  }
  let drag = null;
  const toWorld = (ev) => { const pt = s.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; const q = pt.matrixTransform(s.getScreenCTM().inverse()); return [(q.x - S / 2) / sc, -(q.y - S / 2) / sc]; };
  s.addEventListener("pointerdown", (ev) => { const k = ev.target.dataset && ev.target.dataset.k; if (k) { drag = k; s.setPointerCapture(ev.pointerId); ev.preventDefault(); } });
  s.addEventListener("pointermove", (ev) => { if (!drag) return; const p = toWorld(ev); st[drag] = [Math.round(p[0] * 20) / 20, Math.round(p[1] * 20) / 20]; draw(); });
  s.addEventListener("pointerup", () => { drag = null; });
  draw();
});
