/* Small helpers shared by the lesson widgets. Plain JS, no dependencies. */
window.LW = (function () {
  const NS = "http://www.w3.org/2000/svg";

  function svg(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs || {}) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function html(tag, attrs, parent, text) {
    const e = document.createElement(tag);
    for (const k in attrs || {}) e.setAttribute(k, attrs[k]);
    if (text !== undefined) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  /* Adds a labelled range slider to a .w-controls grid. Returns the input. */
  function slider(grid, label, min, max, step, value, onInput, fmt) {
    fmt = fmt || ((v) => (+v).toFixed(2));
    html("label", {}, grid, label);
    const inp = html("input", { type: "range", min, max, step, value }, grid);
    const out = html("span", { class: "val" }, grid, fmt(value));
    inp.addEventListener("input", () => { out.textContent = fmt(inp.value); onInput(+inp.value); });
    inp.setValue = (v) => { inp.value = v; out.textContent = fmt(v); };
    return inp;
  }
  function css(name, fallback) {
    const v = getComputedStyle(document.body).getPropertyValue(name).trim();
    return v || fallback;
  }
  const colors = {
    a: "#3f6fd8",   // blue
    b: "#e8710a",   // orange
    c: "#1e9e6a",   // green
    d: "#c2185b",   // magenta
    fg: () => css("--md-default-fg-color", "#222"),
    light: () => css("--md-default-fg-color--lighter", "#999"),
    lightest: () => css("--md-default-fg-color--lightest", "#ddd"),
  };
  /* Arrowhead marker definitions for an svg element. */
  function arrowDefs(s) {
    const defs = svg("defs", {}, s);
    for (const [name, col] of Object.entries({ a: colors.a, b: colors.b, c: colors.c, d: colors.d, g: "#888" })) {
      const m = svg("marker", { id: s.id + "-arr-" + name, viewBox: "0 0 10 10", refX: 8.5, refY: 5,
        markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse" }, defs);
      svg("path", { d: "M0,0 L10,5 L0,10 z", fill: col }, m);
    }
  }
  let uid = 0;
  function mount(selector, init) {
    const run = () => document.querySelectorAll(selector).forEach((root) => {
      if (root.dataset.ready) return;
      root.dataset.ready = "1";
      try { init(root, "w" + (uid++)); } catch (e) { root.textContent = "Widget failed to load: " + e; console.error(e); }
    });
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
  }
  /* Colormap: diverging blue-white-red for v in [-1,1]; gray for [0,1]. */
  function diverging(v) {
    v = Math.max(-1, Math.min(1, v));
    if (v >= 0) return [255, Math.round(255 * (1 - v * 0.85)), Math.round(255 * (1 - v))];
    return [Math.round(255 * (1 + v)), Math.round(255 * (1 + v * 0.6)), 255];
  }
  function gray(v) { v = Math.max(0, Math.min(1, v)); const g = Math.round(255 * v); return [g, g, g]; }
  function inferno(v) {
    // compact approximation of the inferno colormap
    v = Math.max(0, Math.min(1, v));
    const stops = [[0,0,4],[40,11,84],[101,21,110],[159,42,99],[212,72,66],[245,125,21],[250,193,39],[252,255,164]];
    const x = v * (stops.length - 1), i = Math.min(stops.length - 2, Math.floor(x)), t = x - i;
    return stops[i].map((c, j) => Math.round(c + t * (stops[i + 1][j] - c)));
  }
  /* Draw an m x n Float64Array (row-major) into a canvas with a colormap fn(v)->[r,g,b]. */
  function drawMatrix(canvas, data, m, n, norm, cmap) {
    canvas.width = n; canvas.height = m;
    const ctx = canvas.getContext("2d");
    const img = ctx.createImageData(n, m);
    for (let i = 0; i < m * n; i++) {
      const [r, g, b] = cmap(norm(data[i]));
      img.data[4 * i] = r; img.data[4 * i + 1] = g; img.data[4 * i + 2] = b; img.data[4 * i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }
  /* Seeded RNG so that "noise" is reproducible between reloads. */
  function rng(seed) {
    let s = seed >>> 0;
    const u = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    u.normal = () => { let a = 0; while (a === 0) a = u(); return Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * u()); };
    return u;
  }
  return { svg, html, slider, colors, arrowDefs, mount, diverging, gray, inferno, drawMatrix, rng };
})();
