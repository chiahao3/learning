/* Lesson 05: the DFT as a matrix. A row of F is a basis vector; filtering is
   "change basis, scale each coordinate, change back": x̃ = Fᴴ diag(h) F x. */
LW.mount('[data-widget="fourier"]', function (root, id) {
  const { svg, html, colors, slider } = LW;
  const N = 64;
  const st = { sig: "lattice", cut: 6, k: 3 };

  html("div", { class: "w-title" }, root, "Interactive · the DFT matrix, one row at a time, and a low-pass filter");
  const row1 = html("div", { class: "w-row" }, root);
  const cA = html("div", { style: "flex:0 1 190px" }, row1);
  const cvF = html("canvas", { width: N, height: N, style: "width:100%;max-width:190px" }, cA);
  html("div", { class: "w-caption" }, cA, "Re F (64 × 64); highlighted row = k");
  const cB = html("div", { class: "w-col" }, row1);
  const PW = 380, PH = 120;
  const pBasis = svg("svg", { viewBox: `0 0 ${PW} ${PH}`, width: PW, height: PH }, cB);
  const capB = html("div", { class: "w-caption" }, cB, "");
  const row2 = html("div", { class: "w-row" }, root);
  const cC = html("div", { class: "w-col" }, row2), cD = html("div", { class: "w-col" }, row2);
  const pSig = svg("svg", { viewBox: `0 0 ${PW} ${PH + 20}`, width: PW, height: PH + 20 }, cC);
  html("div", { class: "w-caption" }, cC, "signal x (gray) and filtered Fᴴ diag(h) F x (blue)");
  const pSpec = svg("svg", { viewBox: `0 0 ${PW} ${PH + 20}`, width: PW, height: PH + 20 }, cD);
  html("div", { class: "w-caption" }, cD, "|X_k| = |(Fx)_k| vs frequency; shaded = kept by h");
  const grid = html("div", { class: "w-controls" }, root);
  html("label", {}, grid, "signal");
  const sel = html("select", {}, grid);
  html("span", {}, grid, "");
  for (const [v, t] of [["lattice", "row of atoms + noise"], ["cos", "two cosines"], ["step", "step edge"], ["delta", "single spike"], ["noise", "white noise"]]) html("option", { value: v }, sel, t);
  sel.onchange = () => { st.sig = sel.value; draw(); };
  slider(grid, "cutoff |k| ≤", 0, 32, 1, st.cut, (v) => { st.cut = v; draw(); }, (v) => String(v));
  slider(grid, "row k", 0, N - 1, 1, st.k, (v) => { st.k = v; draw(); }, (v) => String(v));
  const readout = html("div", { class: "w-readout" }, root);

  const Fre = new Float64Array(N * N), Fim = new Float64Array(N * N);
  for (let k = 0; k < N; k++) for (let j = 0; j < N; j++) { const a = -2 * Math.PI * j * k / N; Fre[k * N + j] = Math.cos(a) / Math.sqrt(N); Fim[k * N + j] = Math.sin(a) / Math.sqrt(N); }

  function signal() {
    const x = new Float64Array(N), r = LW.rng(3);
    for (let j = 0; j < N; j++) {
      if (st.sig === "lattice") { let v = 0; for (let m = 0; m < 9; m++) v += Math.exp(-((j - (4 + 7.5 * m)) ** 2) / (2 * 1.3 * 1.3)); x[j] = v + 0.15 * r.normal(); }
      else if (st.sig === "cos") x[j] = Math.cos(2 * Math.PI * 3 * j / N) + 0.5 * Math.cos(2 * Math.PI * 11 * j / N);
      else if (st.sig === "step") x[j] = j < N / 2 ? 0 : 1;
      else if (st.sig === "delta") x[j] = j === 20 ? 1 : 0;
      else x[j] = r.normal() * 0.5;
    }
    return x;
  }
  const freq = (k) => (k <= N / 2 ? k : k - N);           // signed frequency of DFT index k

  function linePath(vals, X, Y) { let p = ""; vals.forEach((v, i) => { p += (i ? "L" : "M") + X(i).toFixed(1) + "," + Y(v).toFixed(1); }); return p; }
  function axes(s, h) { svg("line", { x1: 8, x2: PW - 8, y1: h, y2: h, stroke: colors.lightest() }, s); }

  function draw() {
    // matrix with highlighted row
    const img = new Float64Array(N * N);
    for (let i = 0; i < N * N; i++) img[i] = Fre[i] * Math.sqrt(N);
    LW.drawMatrix(cvF, img, N, N, (v) => v, LW.diverging);
    const ctx = cvF.getContext("2d"); ctx.fillStyle = "rgba(232,113,10,0.55)"; ctx.fillRect(0, st.k, N, 1);
    // basis vector
    pBasis.innerHTML = ""; axes(pBasis, PH / 2);
    const X = (j) => 8 + j / (N - 1) * (PW - 16), Yb = (v) => PH / 2 - v * Math.sqrt(N) * (PH / 2 - 8);
    const re = [], im = []; for (let j = 0; j < N; j++) { re.push(Fre[st.k * N + j]); im.push(Fim[st.k * N + j]); }
    svg("path", { d: linePath(re, X, Yb), fill: "none", stroke: colors.a, "stroke-width": 1.8 }, pBasis);
    svg("path", { d: linePath(im, X, Yb), fill: "none", stroke: colors.b, "stroke-width": 1.4, "stroke-dasharray": "4 3" }, pBasis);
    capB.textContent = `row k = ${st.k} of F: Re (blue) and Im (orange) of e^(−2πi·${st.k}j/64)/8, frequency ${freq(st.k)} cycles per 64 samples`;
    // transform
    const x = signal(), XR = new Float64Array(N), XI = new Float64Array(N);
    for (let k = 0; k < N; k++) { let a = 0, b = 0; for (let j = 0; j < N; j++) { a += Fre[k * N + j] * x[j]; b += Fim[k * N + j] * x[j]; } XR[k] = a; XI[k] = b; }
    const keep = (k) => Math.abs(freq(k)) <= st.cut;
    const y = new Float64Array(N);
    for (let j = 0; j < N; j++) { let a = 0; for (let k = 0; k < N; k++) if (keep(k)) a += Fre[k * N + j] * XR[k] + Fim[k * N + j] * XI[k]; y[j] = a; } // Re(Fᴴ X): conj(F)ᵀ, real part
    // signal plot
    pSig.innerHTML = "";
    let lo = Math.min(...x, ...y), hi = Math.max(...x, ...y); if (hi - lo < 1e-9) { hi += 1; lo -= 1; }
    const Ys = (v) => 8 + (hi - v) / (hi - lo) * (PH + 4);
    axes(pSig, Ys(0));
    svg("path", { d: linePath([...x], X, Ys), fill: "none", stroke: colors.light(), "stroke-width": 1.2 }, pSig);
    svg("path", { d: linePath([...y], X, Ys), fill: "none", stroke: colors.a, "stroke-width": 2 }, pSig);
    // spectrum plot, centered
    pSpec.innerHTML = "";
    const mag = (k) => Math.hypot(XR[k], XI[k]);
    let mmax = 0; for (let k = 0; k < N; k++) mmax = Math.max(mmax, mag(k));
    const Xf = (f) => 8 + (f + N / 2) / (N - 1) * (PW - 16), base = PH + 12, Ym = (v) => base - v / (mmax || 1) * (PH);
    svg("rect", { x: Xf(-st.cut - 0.5), y: 4, width: Xf(st.cut + 0.5) - Xf(-st.cut - 0.5), height: base - 4, fill: colors.a, "fill-opacity": 0.12 }, pSpec);
    for (let k = 0; k < N; k++) {
      const f = freq(k) === N / 2 ? -N / 2 : freq(k);
      svg("line", { x1: Xf(f), x2: Xf(f), y1: base, y2: Ym(mag(k)), stroke: k === st.k ? colors.b : (keep(k) ? colors.a : colors.light()), "stroke-width": k === st.k ? 3 : 1.6 }, pSpec);
    }
    axes(pSpec, base);
    const t = svg("text", { x: Xf(0), y: base + 12, "font-size": 10, "text-anchor": "middle", fill: colors.fg() }, pSpec); t.textContent = "0";
    // readout
    let ex = 0, eX = 0, ey = 0; for (let j = 0; j < N; j++) { ex += x[j] * x[j]; eX += XR[j] ** 2 + XI[j] ** 2; ey += y[j] * y[j]; }
    readout.textContent =
      `X_${st.k} = ⟨f_${st.k}, x⟩ = ${XR[st.k].toFixed(3)} ${XI[st.k] >= 0 ? "+" : "−"} ${Math.abs(XI[st.k]).toFixed(3)}i\n` +
      `Parseval (F unitary): ‖x‖² = ${ex.toFixed(3)}   ‖Fx‖² = ${eX.toFixed(3)}\n` +
      `kept ${[...Array(N).keys()].filter(keep).length} of 64 coefficients, energy kept ${(100 * ey / (ex || 1)).toFixed(1)}%`;
  }
  draw();
});
