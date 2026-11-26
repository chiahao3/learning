/* Home page "today" callout and tracker summary bars. No storage: the tracker
   table in tracker.md (kept in the repo) is the single source of truth. */
(function () {
  function isoToday() {
    const t = new Date();
    return t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0");
  }

  function todayCallout() {
    const today = isoToday();
    const rows = [...document.querySelectorAll("[data-date]")]
      .map((e) => ({ date: e.dataset.date, tr: e.closest("tr") }))
      .filter((r) => r.tr)
      .sort((a, b) => a.date.localeCompare(b.date));
    if (!rows.length) return;
    const exact = rows.find((r) => r.date === today);
    if (exact) exact.tr.classList.add("is-today");
    const callout = document.querySelector(".today-callout");
    if (!callout) return;
    const pick = exact || rows.find((r) => r.date > today);
    if (!pick) { callout.textContent = "The track is complete. Pick any lesson to revisit."; return; }
    const link = pick.tr.querySelector("a");
    const label = exact ? "Today" : (today < rows[0].date ? "First lesson" : "Next lesson") + " (" + (pick.tr.cells[1] ? pick.tr.cells[1].textContent.trim() : pick.date) + ")";
    callout.innerHTML = "";
    const strong = document.createElement("strong");
    strong.textContent = label + ": ";
    callout.appendChild(strong);
    if (link) { const a = document.createElement("a"); a.href = link.getAttribute("href"); a.textContent = link.textContent; callout.appendChild(a); }
    else callout.appendChild(document.createTextNode(pick.tr.cells[2] ? pick.tr.cells[2].textContent + " (not written yet)" : ""));
  }

  function trackerSummary() {
    const box = document.querySelector(".tracker-summary");
    if (!box) return;
    const cols = ["Read", "Answered", "Deepened"];
    const counts = Object.fromEntries(cols.map((c) => [c, 0]));
    let total = 0;
    document.querySelectorAll(".md-typeset table").forEach((tbl) => {
      const heads = [...tbl.querySelectorAll("thead th")].map((th) => th.textContent.trim());
      if (!cols.every((c) => heads.includes(c))) return;
      tbl.querySelectorAll("tbody tr").forEach((tr) => {
        total++;
        cols.forEach((c) => { if (tr.cells[heads.indexOf(c)].textContent.includes("✅")) counts[c]++; });
      });
    });
    box.innerHTML = "";
    cols.forEach((c) => {
      const wrap = document.createElement("div"); wrap.className = "progress-wrap";
      wrap.innerHTML = '<div class="progress-label"></div><div class="progress-bar"><span></span></div>';
      wrap.querySelector(".progress-label").textContent = c + ": " + counts[c] + " of " + total;
      wrap.querySelector("span").style.width = (total ? 100 * counts[c] / total : 0).toFixed(1) + "%";
      box.appendChild(wrap);
    });
  }

  function init() { todayCallout(); trackerSummary(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
