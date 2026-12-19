// Farm Rover V3 build guide (public site): pages, colours, panels, keys, start.
// Addresses: #home  #study/<part file>  #build/<move>  #checks/<n>  #quiz
"use strict";
const App = (() => {
  const PAGES = Pages;
  const NAMES = ["home", "study", "build", "checks", "quiz"];
  let cur = null, curName = "", curColor = "real";
  let colorPick = localStorage.getItem("frcolor") || "real", viewPick = localStorage.getItem("frview") || "both";
  if (colorPick === "status") colorPick = "real";
  function parse() {
    const h = decodeURIComponent(location.hash.slice(1)), i = h.indexOf("/");
    const name = i < 0 ? h : h.slice(0, i), a = i < 0 ? "" : h.slice(i + 1);
    return [NAMES.includes(name) ? name : "home", a];
  }
  function argOf(name, a) {
    if (a === "" || a === undefined) return undefined;
    if (name === "build") return clamp((parseInt(a, 10) || 1) - 1, 0, ACTS.length - 1);
    if (name === "checks") return parseInt(a, 10) || 0;
    return a;
  }
  function route() {
    const [name, a] = parse(), arg = argOf(name, a);
    if (name === curName && cur) { if (cur.arg && arg !== undefined) cur.arg(arg); return; }
    if (cur && cur.leave) cur.leave();
    curName = name; cur = PAGES[name];
    document.body.className = document.body.className.replace(/\bpage-\w+/g, "").trim() + " page-" + name;
    $$("#nav a").forEach(x => x.classList.toggle("on", x.dataset.page === name));
    $("#left").scrollTop = 0; $("#right").scrollTop = 0;
    V.highlight([]); V.onPick(null);
    cur.enter(arg);
    navCounts();
  }
  function go(name, a) {
    let h = "#" + name;
    if (a !== undefined && a !== null && a !== "") h += "/" + (name === "build" ? (+a + 1) : encodeURIComponent(a));
    if (location.hash === h) { curName = ""; route(); } else location.hash = h;
  }
  function refresh() { if (cur && cur.leave) cur.leave(); cur = null; curName = ""; route(); }

  // ---------------------------------------------------------------- colours of the rover
  function levelOf(pc) {
    let l = Store.pieceLevel(pc);
    if (l < 0) { const a = ACTS[pc.rank], m = a && a.p.find(([pi]) => !PARTS[pi].isSub); if (m) l = Store.pieceLevel(pieceOf(m[0], m[1])); }
    return l;
  }
  const FN = {
    status: pc => { const l = levelOf(pc); return l === 2 ? [0.16, 0.6, 0.32] : l === 1 ? [0.95, 0.62, 0.12] : Store.part(PARTS[pc.pi].file).studied ? [0.42, 0.6, 0.9] : [0.8, 0.81, 0.83]; },
    kind: pc => ({make: [0.22, 0.45, 0.78], buy: [0.22, 0.62, 0.4], option: [0.58, 0.42, 0.82], lesson: [0.7, 0.6, 0.3]})[PARTS[pc.pi].kind],
    stage: pc => ({1: [0.95, 0.52, 0.12], 2: [0.18, 0.58, 0.64], 3: [0.55, 0.38, 0.8]})[pc.stage],
  };
  const LEG = {
    status: [["#cdcfd4", "not started"], ["#6b99e6", "studied"], ["#f29e1f", "ordered / being made"], ["#299952", "got it"]],
    kind: [["#3873c7", "make"], ["#389e66", "buy"], ["#946bd1", "option"]],
    stage: [["#f2851f", "stage 1: one corner unit"], ["#2e94a3", "stage 2: the rest of the rover"], ["#8c61cc", "stage 3: hitch and weeder"]],
  };
  function colors(mode, auto) {
    if (!auto) { colorPick = mode; localStorage.setItem("frcolor", mode); }
    curColor = mode;
    if (mode === "real") V.realColors(); else V.recolor(FN[mode]);
    $("#colorMode").value = mode;
    const lg = $("#legend");
    lg.innerHTML = (LEG[mode] || []).map(([c, t]) => `<span><i class="sw" style="background:${c}"></i>${esc(t)}</span>`).join("");
    lg.classList.toggle("on", !!LEG[mode]);
  }
  const recolorSoon = debounce(() => { if (curColor !== "real") colors(curColor, true); }, 250);
  function soft() { if (cur && cur.soft) cur.soft(); navCounts(); recolorSoon(); }
  function navCounts() {
    const n = k => LINES.filter(L => (L.p.kind === "make") === (k === "make") && Store.lineLevel(L) < 2).length;
    const badge = (pg, v, title) => { const a = $(`#nav a[data-page="${pg}"]`); if (!a) return; a.querySelector(".n")?.remove(); if (v) a.insertAdjacentHTML("beforeend", `<span class="n" title="${title}">${v}</span>`); };
    badge("buy", n("buy"), "lines still to buy"); badge("make", n("make"), "parts still to make");
    const st = PARTS.filter(p => p.kind !== "lesson" && p.inst.length), s = st.filter(p => Store.part(p.file).studied).length;
    badge("study", `${s}/${st.length}`, "parts studied");
  }
  function zoomPart(p, i) {
    const pairs = i === null || i === undefined ? p.inst.map((t, k) => [p.i, k]) : [[p.i, i]];
    V.highlight(pairs);
    const b = V.unionBox(pairs.map(([pi, ii]) => PIECE[pi][ii])), d = Math.max(Math.hypot(...[0, 1, 2].map(a => b[1][a] - b[0][a])) * 0.4, 150);
    V.flyTo(V.boxTarget([b[0].map(v => v - d), b[1].map(v => v + d)]), 0.7);
    if (V.view.mode === "part") V.setMode("both");
  }

  // ---------------------------------------------------------------- panels, view tools, keys
  function panes(which) {
    const b = document.body;
    if (which === "L") b.classList.toggle("noL");
    if (which === "R") b.classList.toggle("noR");
    if (which === "F") { const full = !b.classList.contains("full"); b.classList.toggle("full", full); b.classList.toggle("noL", full); b.classList.toggle("noR", full); }
    $("#bL").classList.toggle("on", !b.classList.contains("noL")); $("#bR").classList.toggle("on", !b.classList.contains("noR"));
    $("#bF").classList.toggle("on", b.classList.contains("full"));
    localStorage.setItem("frpanes", ["noL", "noR", "full"].filter(k => b.classList.contains(k)).join(" "));
  }
  function wire() {
    $$("#nav a").forEach(a => a.onclick = () => go(a.dataset.page));
    $("#bL").onclick = () => panes("L"); $("#bR").onclick = () => panes("R"); $("#bF").onclick = () => panes("F");
    $$("[data-m]").forEach(b => b.onclick = () => { V.setMode(b.dataset.m); viewPick = b.dataset.m; localStorage.setItem("frview", viewPick); });
    $$("[data-v]").forEach(b => b.onclick = () => V.views(b.dataset.v));
    const tog = (id, k) => { const b = $(id); b.classList.toggle("on", V.view[k]); b.onclick = () => { V.view[k] = !V.view[k]; b.classList.toggle("on", V.view[k]); }; };
    tog("#bEdges", "edges"); tog("#bGrid", "grid"); tog("#bSpin", "spin");
    $("#bFit").onclick = () => { V.fitPart(); V.fitRover(0.6); };
    $("#colorMode").onchange = e => colors(e.target.value);
    $("#save").onclick = () => go("home");
    document.addEventListener("keydown", e => {
      if (e.target.closest("input,select,textarea") || e.ctrlKey || e.altKey || e.metaKey) return;
      if (cur && cur.key && cur.key(e)) { e.preventDefault(); return; }
      const k = e.key.toLowerCase();
      if (k === "l") panes("L"); else if (k === "d") panes("R"); else if (k === "f") { V.fitPart(); V.fitRover(0.6); }
      else if (k >= "1" && k <= String(NAMES.length)) go(NAMES[+k - 1]);
    });
  }

  async function start() {
    await Store.load();
    try { (localStorage.getItem("frpanes") || "").split(" ").filter(Boolean).forEach(k => document.body.classList.add(k)); } catch (e) {}
    panes("");
    wire();
    V.fitRover(0);
    $("#sub").textContent = `${PARTS.length} part files · ${PIECES.length} pieces · ${ACTS.length} moves · ${CHECKS.length} checks · track ${ROV.track.toFixed(2)} m`;
    window.addEventListener("hashchange", route);
    route();
  }
  return {go, route, refresh, soft, colors, colorChoice: () => colorPick, viewMode: () => viewPick, zoomPart, start, get page() { return curName; }};
})();
App.start();
