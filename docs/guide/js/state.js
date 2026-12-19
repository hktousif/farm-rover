// Farm Rover V3 build guide (public site): what a visitor has studied and quiz scores, kept only in their own browser.
//   parts[file]            {studied, note}
//   steps[title]           {done}
//   build                  {move}: where the animated build was left
//   quiz                   {right, asked, missed: {file: n}}
"use strict";
const Store = (() => {
  const KEY = "farmrover-guide";
  let S = blank(), mode = "local", timer = null, status = "local", listeners = [];
  function blank() { return {version: 2, parts: {}, lines: {}, steps: {}, build: {move: 0}, quiz: {right: 0, asked: 0, missed: {}}, updated: null}; }
  function merge(d) {
    const b = blank();
    if (!d || typeof d !== "object") return b;
    for (const k of Object.keys(b)) if (d[k] !== undefined) b[k] = typeof b[k] === "object" && b[k] && !Array.isArray(b[k]) ? Object.assign(b[k], d[k]) : d[k];
    return b;
  }
  const isEmpty = s => !Object.keys(s.parts).length && !Object.keys(s.lines).length && !Object.keys(s.steps).length && !s.quiz.asked;
  function migrateOld() {                                         // progress from the earlier single-page viewer
    if (!isEmpty(S)) return false;
    let o; try { o = JSON.parse(localStorage.getItem("v3study") || "null"); } catch (e) { o = null; }
    if (!o || !o.files) return false;
    for (const [f, v] of Object.entries(o.files)) {
      if (v.s) S.parts[f] = {studied: true};
      if (v.g) for (const L of LINES) if (L.p.file === f) S.lines[L.key] = {status: L.p.kind === "make" ? "made" : "received"};
    }
    for (const k of Object.keys(o.steps || {})) if (STEPS[+k]) S.steps[STEPS[+k].title] = {done: true};
    if (o.quiz) S.quiz = Object.assign(S.quiz, o.quiz);
    return true;
  }
  async function load() {
    if (mode === "local") { try { S = merge(JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { S = blank(); } }
    status = mode; paint();
  }
  function save() {
    S.updated = new Date().toISOString();
    status = "saving"; paint();
    clearTimeout(timer); timer = setTimeout(flush, 350);
    listeners.forEach(f => f());
  }
  async function flush() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* full or blocked */ }
    if (mode === "file") {
      try {
        const r = await fetch("/api/state", {method: "PUT", headers: {"Content-Type": "application/json", "X-Study": "1"}, body: JSON.stringify(S)});
        status = r.ok ? "file" : "error";
      } catch (e) { status = "error"; }
    } else status = "local";
    paint();
  }
  function paint() { const el = document.getElementById("save"); if (el) el.hidden = true; }
  // ---- reading and changing
  const part = f => S.parts[f] || {};
  function setPart(f, k, v) { const o = S.parts[f] = Object.assign({}, S.parts[f]); if (v === undefined || v === false || v === "") delete o[k]; else o[k] = v; if (!Object.keys(o).length) delete S.parts[f]; save(); }
  const line = key => S.lines[key] || {};
  function setLine(key, k, v) { const o = S.lines[key] = Object.assign({}, S.lines[key]); if (v === undefined || v === "" || v === 0) delete o[k]; else o[k] = v; if (!Object.keys(o).length) delete S.lines[key]; save(); }
  const BUY_ST = ["", "ordered", "received"], MAKE_ST = ["", "making", "made"];
  const statusList = L => L.p.kind === "make" ? MAKE_ST : BUY_ST;
  const statusName = (L, s) => ({"": L.p.kind === "make" ? "To make" : "To buy", ordered: "Ordered", received: "Received", making: "Making", made: "Made"})[s || ""];
  const lineLevel = L => statusList(L).indexOf(line(L.key).status || "");      // 0 nothing, 1 under way, 2 have it
  function cycleLine(L) { const sl = statusList(L), i = (sl.indexOf(line(L.key).status || "") + 1) % sl.length; setLine(L.key, "status", sl[i]); }
  const pieceLevel = pc => { const L = LINE_BY[pc.lineKey]; return L ? lineLevel(L) : -1; };
  const step = t => S.steps[t] || {};
  function setStep(t, done) { if (done) S.steps[t] = {done: true}; else delete S.steps[t]; save(); }
  function exportJSON() { download("farm-rover-v3-progress-" + new Date().toISOString().slice(0, 10) + ".json", JSON.stringify(S, null, 1), "application/json"); }
  function importJSON(text) { const d = JSON.parse(text); if (!d || typeof d !== "object" || !("parts" in d || "lines" in d)) throw new Error("not a study-guide file"); S = merge(d); save(); }
  return {load, save, get s() { return S; }, get mode() { return mode; }, on: f => listeners.push(f), part, setPart, line, setLine, statusList, statusName,
    lineLevel, cycleLine, pieceLevel, step, setStep, exportJSON, importJSON, paint};
})();
