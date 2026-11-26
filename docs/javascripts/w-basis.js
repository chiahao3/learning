/* Lesson 01: drag two basis vectors and a point; read off coordinates in that basis.
   Optional overlay: the dual (reciprocal) basis, whose dot products give the coordinates. */
LW.mount('[data-widget="basis"]', function (root, id) {
  const { svg, html, colors } = LW;
  const S = 360, R = 4, sc = S / (2 * R);
  const W = (p) => [S / 2 + p[0] * sc, S / 2 - p[1] * sc];
  const st = { b1: [1, 0.4], b2: [-0.5, 1], x: [2, 1.5], dual: false };

  html("div", { class: "w-title" }, root, "Interactive · coordinates in a basis you choose");
  const row = html("div", { class: "w-row" }, root);
  const c1 = html("div", { class: "w-col" }, row);
  const c2 = html("div", { class: "w-col" }, row);
  const s = svg("svg", { viewBox: `0 0 ${S} ${S}`, width: S, height: S, id, style: "touch-action:none" }, c1);
  LW.arrowDefs(s);
  const gGrid = svg("g", {}, s), gVec = svg("g", {}, s), gHandles = svg("g", {}, s);
  html("div", { class: "w-hint" }, c1, "Drag the tips of b₁ (blue), b₂ (orange) and x (dark).");
  const readout = html("div", { class: "w-readout" }, c2);
  const btns = html("div", { class: "w-buttons" }, c2);
  const presets = {
    "Standard": () => { st.b1 = [1, 0]; st.b2 = [0, 1]; },
    "Skewed": () => { st.b1 = [1, 0.4]; st.b2 = [-0.5, 1]; },
    "Orthonormal, rotated": () => { const t = Math.PI / 6; st.b1 = [Math.cos(t), Math.sin(t)]; st.b2 = [-Math.sin(t), Math.cos(t)]; },
    "Nearly parallel": () => { st.b1 = [1, 0.3]; st.b2 = [1.1, 0.45]; },
    "Hexagonal lattice": () => { st.b1 = [1.2, 0]; st.b2 = [-0.6, 1.2 * Math.sqrt(3) / 2]; },
  };
  for (const k in presets) html("button", {}, btns, k).onclick = () => { presets[k](); draw(); };
  const lab = html("label", { style: "display:block;margin-top:.5rem;font-size:.7rem" }, c2);
  const cb = html("input", { type: "checkbox" }, lab);
  lab.appendChild(document.createTextNode(" show dual (reciprocal) basis b¹, b² in green"));
  cb.onchange = () => { st.dual = cb.checked; draw(); };

  function line(g, p, q, attrs) { const a = W(p), b = W(q); return svg("line", Object.assign({ x1: a[0], y1: a[1], x2: b[0], y2: b[1] }, attrs), g); }
  function arrow(g, from, v, col, w, dash) {
    return line(g, from, [from[0] + v[0], from[1] + v[1]], { stroke: col, "stroke-width": w || 2.5, "marker-end": `url(#${id}-arr-${col === colors.a ? "a" : col === colors.b ? "b" : col === colors.c ? "c" : "g"})`, "stroke-dasharray": dash || "" });
  }
  function label(g, p, text, col) { const q = W(p); const t = svg("text", { x: q[0] + 6, y: q[1] - 6, fill: col, "font-size": 14, "font-weight": 700 }, g); t.textContent = text; }

  function draw() {
    gGrid.innerHTML = ""; gVec.innerHTML = ""; gHandles.innerHTML = "";
    const fg = colors.fg(), lt = colors.lightest();
    line(gGrid, [-R, 0], [R, 0], { stroke: lt, "stroke-width": 1.2 });
    line(gGrid, [0, -R], [0, R], { stroke: lt, "stroke-width": 1.2 });
    const [a, c] = st.b1, [b, d] = st.b2, det = a * d - b * c;
    const ok = Math.abs(det) > 0.05;
    if (ok) for (let k = -12; k <= 12; k++) {
      const L = 14;
      line(gGrid, [k * a - L * b, k * c - L * d], [k * a + L * b, k * c + L * d], { stroke: colors.light(), "stroke-width": 0.6, opacity: 0.6 });
      line(gGrid, [k * b - L * a, k * d - L * c], [k * b + L * a, k * d + L * c], { stroke: colors.light(), "stroke-width": 0.6, opacity: 0.6 });
    }
    let coord = null;
    if (ok) {
      coord = [(d * st.x[0] - b * st.x[1]) / det, (-c * st.x[0] + a * st.x[1]) / det];
      arrow(gVec, [0, 0], [coord[0] * a, coord[0] * c], colors.a, 1.4, "5 4");
      arrow(gVec, [coord[0] * a, coord[0] * c], [coord[1] * b, coord[1] * d], colors.b, 1.4, "5 4");
      if (st.dual) {
        const d1 = [d / det, -b / det], d2 = [-c / det, a / det]; // rows of B^{-1}
        arrow(gVec, [0, 0], d1, colors.c, 2, "2 3"); label(gVec, d1, "b¹", colors.c);
        arrow(gVec, [0, 0], d2, colors.c, 2, "2 3"); label(gVec, d2, "b²", colors.c);
      }
    }
    arrow(gVec, [0, 0], st.b1, colors.a); label(gVec, st.b1, "b₁", colors.a);
    arrow(gVec, [0, 0], st.b2, colors.b); label(gVec, st.b2, "b₂", colors.b);
    const xl = line(gVec, [0, 0], st.x, { stroke: fg, "stroke-width": 3 }); label(gVec, st.x, "x", fg);
    for (const k of ["b1", "b2", "x"]) {
      const p = W(st[k]);
      const h = svg("circle", { cx: p[0], cy: p[1], r: 11, fill: k === "x" ? fg : k === "b1" ? colors.a : colors.b, "fill-opacity": 0.25, stroke: "none", style: "cursor:grab" }, gHandles);
      h.dataset.k = k;
    }
    const f = (v) => (v >= 0 ? " " : "") + v.toFixed(2);
    const dot = a * b + c * d, n1 = Math.hypot(a, c), n2 = Math.hypot(b, d);
    let txt = `x (standard)      = (${f(st.x[0])}, ${f(st.x[1])})\n`;
    txt += `B = [b₁ b₂]       = [${f(a)} ${f(b)} ; ${f(c)} ${f(d)}]\n`;
    txt += `det B             = ${f(det)}\n`;
    if (ok) {
      txt += `coordinates c     = B⁻¹x = (${f(coord[0])}, ${f(coord[1])})\n`;
      txt += `check: c₁b₁+c₂b₂  = (${f(coord[0] * a + coord[1] * b)}, ${f(coord[0] * c + coord[1] * d)})\n`;
      txt += `dot products b₁·x, b₂·x = (${f(a * st.x[0] + c * st.x[1])}, ${f(b * st.x[0] + d * st.x[1])})\n`;
      const orthonormal = Math.abs(dot) < 0.02 && Math.abs(n1 - 1) < 0.02 && Math.abs(n2 - 1) < 0.02;
      txt += orthonormal ? "orthonormal: coordinates = dot products ✓" : `b₁·b₂ = ${f(dot)}, |b₁| = ${n1.toFixed(2)}, |b₂| = ${n2.toFixed(2)}\n→ not orthonormal, so c ≠ dot products`;
      if (Math.abs(det) < 0.3) txt += `\n\nnearly dependent: small moves of x\ngive large changes in c (ill-conditioned)`;
    } else txt += "\nb₁ and b₂ are (almost) parallel:\nthey span only a line, not a basis.";
    readout.textContent = txt;
  }

  let drag = null;
  const toWorld = (ev) => { const pt = s.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; const q = pt.matrixTransform(s.getScreenCTM().inverse()); return [(q.x - S / 2) / sc, -(q.y - S / 2) / sc]; };
  s.addEventListener("pointerdown", (ev) => { const k = ev.target.dataset && ev.target.dataset.k; if (k) { drag = k; s.setPointerCapture(ev.pointerId); ev.preventDefault(); } });
  s.addEventListener("pointermove", (ev) => { if (!drag) return; const p = toWorld(ev); st[drag] = [Math.max(-R, Math.min(R, Math.round(p[0] * 20) / 20)), Math.max(-R, Math.min(R, Math.round(p[1] * 20) / 20))]; draw(); });
  s.addEventListener("pointerup", () => { drag = null; });
  draw();
});
