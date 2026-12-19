// Farm Rover V3 study guide: shared helpers and the data, indexed for the pages.
"use strict";
const ROV = window.ROVER;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"})[c]);
const rgb = c => `rgb(${c.map(v => Math.round(Math.min(1, v * 1.15) * 255)).join(",")})`;
const money = v => "₹" + Math.round(v || 0).toLocaleString("en-IN");
const span = (lo, hi) => Math.round(lo) === Math.round(hi) ? money(lo) : `${money(lo)}–${money(hi)}`;
const plainUse = u => u.replace(/ (RR|RL|FR|FL|R|L|F|B|\d+)( .*)?$/, "").replace(/ \((piece of the run|option|stowed)\)$/, "");
const fileShort = p => p.file.replace(/\.par$/, "");
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const plural = (n, w, ws) => `${n} ${n === 1 ? w : (ws || w + "s")}`;
function mdInline(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/`(.+?)`/g, "<code>$1</code>"); }
function md(src) {                                                 // just enough markdown for the project's documents
  const L = src.split("\n"); let h = "", i = 0;
  while (i < L.length) {
    const l = L[i];
    if (/^\|/.test(l)) {
      const rows = []; while (i < L.length && /^\|/.test(L[i])) { rows.push(L[i]); i++; }
      const cells = r => r.trim().replace(/^\||\|$/g, "").split("|").map(c => c.trim());
      h += "<table>" + rows.filter(r => !/^\|[\s|:-]+\|$/.test(r.trim())).map((r, k) => "<tr>" + cells(r).map(c => k ? `<td>${mdInline(c)}</td>` : `<th>${mdInline(c)}</th>`).join("") + "</tr>").join("") + "</table>";
      continue;
    }
    if (/^#{3,4} /.test(l)) { h += `<h4>${mdInline(l.replace(/^#+ /, ""))}</h4>`; i++; continue; }
    if (/^\s*([-*]|\d+\.) /.test(l)) {
      const ol = /^\s*\d+\./.test(l), items = [];
      while (i < L.length && /^\s*([-*]|\d+\.) /.test(L[i])) { items.push(L[i].replace(/^\s*([-*]|\d+\.) /, "")); i++; }
      h += (ol ? "<ol>" : "<ul>") + items.map(x => `<li>${mdInline(x)}</li>`).join("") + (ol ? "</ol>" : "</ul>"); continue;
    }
    if (l.trim()) { const para = []; while (i < L.length && L[i].trim() && !/^(\||#|\s*([-*]|\d+\.) )/.test(L[i])) { para.push(L[i]); i++; } h += `<p>${mdInline(para.join(" "))}</p>`; continue; }
    i++;
  }
  return `<div class="md">${h}</div>`;
}

// ---------------------------------------------------------------- the data
const PARTS = ROV ? ROV.parts : [], STEPS = ROV ? ROV.steps : [], ACTS = ROV ? ROV.actions : [];
const CHECKS = ROV ? ROV.checks : [], JOINTS = ROV ? ROV.joints : [];
const KIND = {make: "Make", buy: "Buy", option: "Option", lesson: "Lesson part"};
const TAGN = {lathe: "Lathe part", welded: "Welded", "piece of a bought part": "Piece of a bought part"};
const STAGE = {1: "Stage 1: one corner unit on the bench", 2: "Stage 2: the whole rover", 3: "Stage 3: hitch and weeder"};
const STAGE_SHORT = {1: "Stage 1 · one corner", 2: "Stage 2 · rover", 3: "Stage 3 · hitch, weeder"};
const CORNER = /\b(RR|RL|FR|FL)\b/;
// every piece in the rover: g = its number, pi / ii = part and placement, rank = the assembly move that puts it on
const PIECES = [], PIECE = [], RUNS = new Map();
PARTS.forEach((p, pi) => {
  p.i = pi; PIECE[pi] = [];
  p.need = {1: 0, 2: 0, 3: 0};
  p.inst.forEach((t, ii) => {
    const st = STEPS[t[3]] ? STEPS[t[3]].stage : 3;
    // what you buy for each stage: stage 1 builds one corner unit (RR); the other three come in stage 2
    const m = t[0].match(CORNER), buyStage = st === 1 && m && m[1] !== "RR" ? 2 : st;
    const pc = {g: PIECES.length, pi, ii, name: t[0], step: t[3], rank: t[4] ?? 0, off: t[5] || [0, 0, 0], del: t[6] || 0, stage: buyStage,
      lineKey: p.file + "|" + buyStage};
    // a chain or cable is drawn as many straight pieces: you buy it once (on the line of the part file holding its first piece)
    if (/ \(piece of the run\)$/.test(t[0])) {
      if (RUNS.has(t[0])) pc.lineKey = RUNS.get(t[0]); else { RUNS.set(t[0], pc.lineKey); p.need[buyStage]++; }
    } else p.need[buyStage]++;
    PIECES.push(pc); PIECE[pi][ii] = pc.g;
  });
  p.buyQty = p.need[1] + p.need[2] + p.need[3];
  p.firstStep = p.inst.length ? Math.min(...p.inst.map(t => t[3])) : 99;
  p.moves = [...new Set(p.inst.map(t => t[4]))].sort((a, b) => a - b);
  p.isSub = p.pn.startsWith("(");
});
ACTS.forEach((a, i) => { a.i = i; a.maxDel = Math.max(0, ...a.p.map(([pi, ii]) => PIECES[PIECE[pi][ii]].del)); });
const pieceOf = (pi, ii) => PIECES[PIECE[pi][ii]];

// purchase and workshop lines: one per part file and stage
const LINES = [];
PARTS.forEach(p => {
  if (p.kind === "lesson" || !p.inst.length || p.isSub) return;
  for (const s of [1, 2, 3]) if (p.need[s]) LINES.push({key: p.file + "|" + s, p, stage: s, qty: p.need[s]});
});
const LINE_BY = Object.fromEntries(LINES.map(L => [L.key, L]));
PARTS.forEach(p => { p.lines = LINES.filter(L => L.p === p); });
function lineCost(L) {                                             // [low, high] in rupees
  const p = L.p;
  if (p.kind === "make") { const kg = p.kg_each * L.qty * 1.1; return [kg * 75, kg * 95]; }
  return p.price ? [p.price[0] * L.qty, p.price[1] * L.qty] : [0, 0];
}
function workType(p) {
  if (p.tags.includes("lathe")) return "lathe";
  const s = p.geo.size;
  if (Math.min(...s) <= 2.1) return "sheet";
  if (p.shape === "Plate" || p.shape === "Box") return "plate";
  if (p.shape === "Tube") return "tube";
  if (p.shape === "Rod" || p.shape === "Ring" || p.shape === "Spring") return "bar";
  return "other";
}
const WORK = {lathe: "Lathe jobs: take to a lathe shop", plate: "Plates: mark out, cut, drill", tube: "Tubes and hollow sections: cut, drill",
  bar: "Bars, rods and rings: cut, chamfer", sheet: "Sheet metal: cut and fold", other: "Other parts"};

// ---------------------------------------------------------------- words about a part
function searchText(p) {
  let d = p.pn || "";
  if (!d || d.startsWith("(")) d = fileShort(p).replace(/ - [^-]+$/, "") + " " + plainUse(p.uses.length ? p.uses[0][0] : "");
  d = d.replace(/\([^)]*\)/g, " ").split(/[:;]|, | - /)[0].replace(/\s+/g, " ").trim();
  return d.length > 90 ? d.slice(0, 90).replace(/\s\S*$/, "") : d;
}
const useName = p => plainUse(p.uses.length ? p.uses[0][0] : fileShort(p));
function googleLinks(p) {
  const q = searchText(p), e = encodeURIComponent(q);
  return `<div class="links"><a class="btn" href="https://www.google.com/search?q=${e}" target="_blank" rel="noopener"><b>G</b> Search</a>
    <a class="btn" href="https://www.google.com/search?tbm=isch&q=${e}" target="_blank" rel="noopener"><b>G</b> Images</a>
    ${p.kind !== "make" ? `<a class="btn" href="https://www.google.com/search?q=${encodeURIComponent(q + " price India")}" target="_blank" rel="noopener"><b>G</b> Price in India</a>` : ""}
    </div><div class="tiny mute">Searches for: ${esc(q)}</div>`;
}
function stockOf(p) {                                              // what to buy as raw material, from the part's own description
  const m = (p.pn || "").match(/\b(SHS [\d.]+ x [\d.]+ x [\d.]+|RHS [\d.]+ x [\d.]+ x [\d.]+|Plate [\d.]+|Flat [\d.]+ x [\d.]+|Sheet [\d.]+|Tube [\d.]+ OD x [\d.]+ ID|Angle [\d. x]+\d|EN8 bright bar [\d.]+ dia|[\d.]+ mm (mild steel |EN8 |MS )?(bright )?bar|(round |bright )?bar [\d.]+ dia)/i);
  return m ? m[0].trim() : "";
}
function makeSteps(p) {
  const thin = Math.min(...p.geo.size) <= 2.1, S = [];
  if (p.tags.includes("lathe")) {
    S.push("This is a lathe job. Take the description below and the drawing sheet to a lathe shop.");
    S.push("Material: EN8 bright bar where it says EN8, otherwise mild steel bar. Hubs and rings that get welded must be mild steel, never cast iron.");
    S.push("Fits are written as letters: H7 is a hole size, h6, k6 and p6 are shaft sizes. Say them exactly; they decide what slides and what presses.");
    S.push("Check the finished part with a vernier caliper (and a micrometer for the bearing seats) against every number.");
  } else if (thin) {
    S.push("Sheet metal: mark out, cut with snips or a guillotine shear, fold the edges on a sheet-metal brake where the description says.");
    S.push("Drill the screw holes, fit rubber edge strip where noted, paint.");
  } else if (p.shape === "Tube") {
    S.push("Cut square to length on a chop saw (abrasive or cold saw). The length is in the description.");
    S.push("Deburr both ends with a file or flap disc.");
    S.push("Mark the holes, centre-punch, drill a 5 mm pilot, then full size.");
    S.push("Weld as the Joints tab says. Clean, prime and paint after welding.");
  } else if (p.shape === "Plate" || p.shape === "Box") {
    S.push("Mark out from the drawing sheet: scriber, steel square, centre punch on every hole centre.");
    S.push("Cut: plasma or gas for 6 mm and thicker, a shear or angle grinder for thinner. Grind the edges clean.");
    S.push("Drill a pilot, then full size. Holes marked tapped: drill M6 5.0, M8 6.8, M10 8.5, M12 10.2 mm, then tap.");
    S.push("Weld as the Joints tab says; prime and paint.");
  } else if (p.shape === "Ring") {
    S.push("Cut from tube of the right outside and inside size, or flame-cut from plate; face both ends square.");
  } else if (p.shape === "Rod") {
    S.push("Cut bright bar to length, chamfer both ends.");
  } else {
    S.push("Make it to the description and the drawing sheet.");
  }
  if (p.tags.includes("welded") && /EN8/.test(p.pn)) S.push("EN8 cracks if welded cold: preheat to about 200 °C and use low-hydrogen rods (E7018).");
  return S;
}
const sheetLinks = p => "";
const stepTitle = s => STEPS[s] ? `Step ${s + 1}: ${STEPS[s].title}` : "-";
const verbClass = a => a.c === "repeat" ? "repeat" : a.c === "fast" ? "fast" : a.v === "Start with" ? "start" : "";
const verbHTML = a => `<span class="verb ${verbClass(a)}">${esc(a.v)}</span>`;
function download(name, text, type = "text/plain") {
  const b = new Blob([text], {type}), u = URL.createObjectURL(b), a = document.createElement("a");
  a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 1000);
}
