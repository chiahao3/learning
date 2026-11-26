/* Day 01, lesson 1: images are vectors. Combine two small images with coefficients a, b. */
LW.mount('[data-widget="imagevec"]', function (root, id) {
  const { svg, html, colors, slider } = LW;
  const n = 8, N = n * n;
  const atom = new Float64Array(N), stripes = new Float64Array(N);
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    atom[r * n + c] = Math.exp(-((r - 3.5) ** 2 + (c - 3.5) ** 2) / 4);
    stripes[r * n + c] = Math.cos(2 * Math.PI * c / 4);
  }
  const st = { a: 1, b: 0.5 };
  html("div", { class: "w-title" }, root, "Interactive · two images, one linear combination");
  const row = html("div", { class: "w-row" }, root);
  const mk = (cap) => { const col = html("div", { style: "flex:1 1 120px;min-width:110px;max-width:170px" }, row); const cv = html("canvas", { width: n, height: n, style: "width:100%" }, col); html("div", { class: "w-caption" }, col, cap); return cv; };
  const cu = mk("u: an 'atom'"), cv2 = mk("v: lattice fringes"), cw = mk("w = a·u + b·v");
  const bars = svg("svg", { viewBox: "0 0 640 150", width: 640, height: 150 }, root);
  html("div", { class: "w-caption" }, root, "the same three images unrolled row by row into vectors of length 64 (u blue, v orange, w green)");
  const grid = html("div", { class: "w-controls" }, root);
  slider(grid, "a", -2, 2, 0.05, st.a, (x) => { st.a = x; draw(); });
  slider(grid, "b", -2, 2, 0.05, st.b, (x) => { st.b = x; draw(); });
  const readout = html("div", { class: "w-readout" }, root);
  const norm = (v) => (v + 2.5) / 5;
  LW.drawMatrix(cu, atom, n, n, norm, LW.diverging === undefined ? LW.gray : (x) => LW.diverging(2 * x - 1));
  LW.drawMatrix(cv2, stripes, n, n, norm, (x) => LW.diverging(2 * x - 1));
  function draw() {
    const w = new Float64Array(N);
    for (let i = 0; i < N; i++) w[i] = st.a * atom[i] + st.b * stripes[i];
    LW.drawMatrix(cw, w, n, n, norm, (x) => LW.diverging(2 * x - 1));
    bars.innerHTML = "";
    const lanes = [[atom, colors.a, 25], [stripes, colors.b, 75], [w, colors.c, 125]];
    for (const [v, col, y0] of lanes) {
      svg("line", { x1: 0, x2: 640, y1: y0, y2: y0, stroke: colors.lightest() }, bars);
      for (let i = 0; i < N; i++) {
        const h = Math.max(-22, Math.min(22, v[i] * 9));
        svg("rect", { x: i * 10 + 1, y: h > 0 ? y0 - h : y0, width: 8, height: Math.abs(h), fill: col }, bars);
      }
    }
    for (let r = 1; r < n; r++) svg("line", { x1: r * 80, x2: r * 80, y1: 0, y2: 150, stroke: colors.light(), "stroke-dasharray": "2 3" }, bars);
    readout.textContent = `pixel (row 0, col 0):  ${st.a.toFixed(2)}×${atom[0].toFixed(3)} + ${st.b.toFixed(2)}×${stripes[0].toFixed(3)} = ${w[0].toFixed(3)}\n` +
      `every pixel follows the same rule, so w is just a·u + b·v in ℝ⁶⁴`;
  }
  draw();
});
