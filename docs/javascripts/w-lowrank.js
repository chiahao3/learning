/* Lesson 04: truncated SVD of a synthetic atomic-lattice image, with noise and lattice rotation. */
LW.mount('[data-widget="lowrank"]', function (root, id) {
  const { svg, html, colors, slider } = LW;
  const N = 64;
  const st = { angle: 12, noise: 0.15, k: 6 };

  html("div", { class: "w-title" }, root, "Interactive · keep the top k singular values of a lattice image");
  const imgs = html("div", { class: "w-row" }, root);
  const mk = (cap) => { const col = html("div", { style: "flex:1 1 140px;min-width:120px" }, imgs); const cv = html("canvas", { width: N, height: N, style: "width:100%" }, col); html("div", { class: "w-caption" }, col, cap); return cv; };
  const cvIn = mk("noisy input (64 × 64)"), cvK = mk("rank-k approximation"), cvRes = mk("residual (input − approx)"), cvClean = mk("clean lattice (ground truth)");
  const row = html("div", { class: "w-row" }, root);
  const c1 = html("div", { class: "w-col" }, row), c2 = html("div", { class: "w-col" }, row);
  const PW = 360, PH = 200;
  const plot = svg("svg", { viewBox: `0 0 ${PW} ${PH}`, width: PW, height: PH }, c1);
  html("div", { class: "w-caption" }, c1, "singular values (log scale, orange) and error vs. ground truth (green); red dashed: Gavish–Donoho threshold");
  const grid = html("div", { class: "w-controls" }, c2);
  const kS = slider(grid, "rank k", 1, N, 1, st.k, (v) => { st.k = v; render(); }, (v) => String(v));
  slider(grid, "noise σ", 0, 0.5, 0.01, st.noise, (v) => { st.noise = v; recompute(); }, (v) => (+v).toFixed(2));
  slider(grid, "lattice angle", 0, 45, 1, st.angle, (v) => { st.angle = v; recompute(); }, (v) => v + "°");
  const btns = html("div", { class: "w-buttons" }, c2);
  html("button", {}, btns, "k at threshold").onclick = () => { st.k = Math.max(1, D.s.filter((x) => x > D.tau).length); kS.setValue(st.k); render(); };
  html("button", {}, btns, "k with least error").onclick = () => { st.k = D.bestK; kS.setValue(st.k); render(); };
  const readout = html("div", { class: "w-readout" }, c2);
  let D = null;

  function lattice(angle) {
    const a = 8, sig = 1.4, th = angle * Math.PI / 180, img = new Float64Array(N * N);
    for (let i = -N; i < N; i++) for (let j = -N; j < N; j++) {
      const px = 4 + a * (i * Math.cos(th) - j * Math.sin(th)), py = 4 + a * (i * Math.sin(th) + j * Math.cos(th));
      if (px < -6 || px > N + 6 || py < -6 || py > N + 6) continue;
      if (i === 3 && j === 4) continue; // one vacancy, a "defect" that is not part of the periodic pattern
      for (let y = Math.max(0, Math.floor(py - 6)); y < Math.min(N, py + 6); y++)
        for (let x = Math.max(0, Math.floor(px - 6)); x < Math.min(N, px + 6); x++)
          img[y * N + x] += Math.exp(-((x - px) ** 2 + (y - py) ** 2) / (2 * sig * sig));
    }
    let mx = 0; for (const v of img) mx = Math.max(mx, v);
    for (let i = 0; i < img.length; i++) img[i] /= mx;
    return img;
  }

  /* One-sided Jacobi SVD of a square N×N matrix (row-major). Returns U (column-major), s, V (column-major). */
  function svd(A) {
    const n = N, U = new Float64Array(n * n), V = new Float64Array(n * n);
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) U[c * n + r] = A[r * n + c];
    for (let i = 0; i < n; i++) V[i * n + i] = 1;
    for (let sweep = 0; sweep < 30; sweep++) {
      let rotated = 0;
      for (let p = 0; p < n - 1; p++) for (let q = p + 1; q < n; q++) {
        let al = 0, be = 0, ga = 0;
        const P = p * n, Q = q * n;
        for (let k = 0; k < n; k++) { const x = U[P + k], y = U[Q + k]; al += x * x; be += y * y; ga += x * y; }
        if (Math.abs(ga) <= 1e-12 * Math.sqrt(al * be) || ga === 0) continue;
        rotated++;
        const zeta = (be - al) / (2 * ga), t = Math.sign(zeta || 1) / (Math.abs(zeta) + Math.sqrt(1 + zeta * zeta));
        const cs = 1 / Math.sqrt(1 + t * t), sn = cs * t;
        for (let k = 0; k < n; k++) {
          const x = U[P + k], y = U[Q + k]; U[P + k] = cs * x - sn * y; U[Q + k] = sn * x + cs * y;
          const v1 = V[P + k], v2 = V[Q + k]; V[P + k] = cs * v1 - sn * v2; V[Q + k] = sn * v1 + cs * v2;
        }
      }
      if (!rotated) break;
    }
    const s = new Float64Array(n), order = [...Array(n).keys()];
    for (let c = 0; c < n; c++) { let z = 0; for (let k = 0; k < n; k++) z += U[c * n + k] ** 2; s[c] = Math.sqrt(z); }
    order.sort((x, y) => s[y] - s[x]);
    const Us = new Float64Array(n * n), Vs = new Float64Array(n * n), ss = new Float64Array(n);
    order.forEach((c, i) => { ss[i] = s[c]; for (let k = 0; k < n; k++) { Us[i * n + k] = s[c] > 1e-14 ? U[c * n + k] / s[c] : 0; Vs[i * n + k] = V[c * n + k]; } });
    return { U: Us, s: ss, V: Vs };
  }

  function recompute() {
    const clean = lattice(st.angle), r = LW.rng(7), A = new Float64Array(N * N);
    for (let i = 0; i < A.length; i++) A[i] = clean[i] + st.noise * r.normal();
    const { U, s, V } = svd(A);
    // error of every truncation against the clean image, built up one rank-1 term at a time
    const acc = new Float64Array(N * N), err = new Float64Array(N + 1);
    const rmse = () => { let z = 0; for (let i = 0; i < acc.length; i++) z += (acc[i] - clean[i]) ** 2; return Math.sqrt(z / acc.length); };
    err[0] = rmse();
    for (let k = 0; k < N; k++) {
      for (let r2 = 0; r2 < N; r2++) { const u = s[k] * U[k * N + r2]; for (let c = 0; c < N; c++) acc[r2 * N + c] += u * V[k * N + c]; }
      err[k + 1] = rmse();
    }
    let bestK = 1; for (let k = 1; k <= N; k++) if (err[k] < err[bestK]) bestK = k;
    const tau = (4 / Math.sqrt(3)) * Math.sqrt(N) * st.noise;
    D = { clean, A, U, s, V, err, bestK, tau };
    LW.drawMatrix(cvIn, A, N, N, (v) => (v + 0.2) / 1.4, LW.gray);
    LW.drawMatrix(cvClean, clean, N, N, (v) => (v + 0.2) / 1.4, LW.gray);
    render();
  }

  function render() {
    const { U, s, V, A, err, tau } = D, k = st.k, Ak = new Float64Array(N * N), res = new Float64Array(N * N);
    for (let j = 0; j < k; j++) for (let r2 = 0; r2 < N; r2++) { const u = s[j] * U[j * N + r2]; for (let c = 0; c < N; c++) Ak[r2 * N + c] += u * V[j * N + c]; }
    for (let i = 0; i < res.length; i++) res[i] = A[i] - Ak[i];
    LW.drawMatrix(cvK, Ak, N, N, (v) => (v + 0.2) / 1.4, LW.gray);
    LW.drawMatrix(cvRes, res, N, N, (v) => v / 0.6, LW.diverging);
    // plot
    plot.innerHTML = "";
    const m = { l: 34, r: 34, t: 10, b: 24 }, w = PW - m.l - m.r, h = PH - m.t - m.b;
    const lo = Math.log10(Math.max(1e-3, s[N - 1])), hi = Math.log10(s[0]) + 0.1;
    const X = (i) => m.l + (i - 1) / (N - 1) * w, Y = (v) => m.t + h - (Math.log10(Math.max(v, 1e-3)) - lo) / (hi - lo) * h;
    const emax = Math.max(...err), Ye = (e) => m.t + h - (e / emax) * h;
    const fg = colors.fg(), lt = colors.lightest();
    svg("rect", { x: m.l, y: m.t, width: w, height: h, fill: "none", stroke: lt }, plot);
    let p = ""; for (let i = 1; i <= N; i++) p += (i > 1 ? "L" : "M") + X(i) + "," + Y(s[i - 1]);
    svg("path", { d: p, fill: "none", stroke: colors.b, "stroke-width": 1.6 }, plot);
    for (let i = 1; i <= N; i++) svg("circle", { cx: X(i), cy: Y(s[i - 1]), r: i <= k ? 2.4 : 1.4, fill: i <= k ? colors.b : colors.light() }, plot);
    p = ""; for (let i = 1; i <= N; i++) p += (i > 1 ? "L" : "M") + X(i) + "," + Ye(err[i]);
    svg("path", { d: p, fill: "none", stroke: colors.c, "stroke-width": 1.6 }, plot);
    if (st.noise > 0 && tau > Math.pow(10, lo) && tau < Math.pow(10, hi)) svg("line", { x1: m.l, x2: m.l + w, y1: Y(tau), y2: Y(tau), stroke: "#e53935", "stroke-dasharray": "5 4" }, plot);
    svg("line", { x1: X(k), x2: X(k), y1: m.t, y2: m.t + h, stroke: fg, "stroke-width": 1 }, plot);
    const T = (x, y, t, anchor, col) => { const e = svg("text", { x, y, "font-size": 10, fill: col || fg, "text-anchor": anchor || "start" }, plot); e.textContent = t; };
    T(m.l - 4, m.t + 8, s[0].toFixed(0), "end", colors.b); T(m.l - 4, m.t + h, Math.pow(10, lo).toPrecision(1), "end", colors.b);
    T(m.l + w + 4, m.t + 8, emax.toFixed(2), "start", colors.c); T(m.l + w + 4, m.t + h, "0", "start", colors.c);
    T(m.l + w / 2, PH - 6, "index i  (k = " + k + ")", "middle");
    let e2 = 0, tot = 0; for (let i = 0; i < N; i++) { tot += s[i] * s[i]; if (i < k) e2 += s[i] * s[i]; }
    const nAbove = s.filter((x) => x > tau).length;
    readout.textContent =
      `energy kept  Σᵢ≤ₖ σᵢ² / Σ σᵢ² = ${(100 * e2 / tot).toFixed(1)}%\n` +
      `storage      k(2·64+1) = ${k * 129} numbers vs 4096\n` +
      `RMSE vs clean image     = ${err[k].toFixed(4)}\n` +
      `least error at k = ${D.bestK} (RMSE ${err[D.bestK].toFixed(4)})\n` +
      (st.noise > 0 ? `Gavish–Donoho τ = (4/√3)√n σ = ${tau.toFixed(2)} → keeps ${nAbove}` : "no noise: the threshold is zero");
  }
  recompute();
});
