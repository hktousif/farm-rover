// Farm Rover V3 build guide (public site): the pages. Each page fills the left and right panels and sets up the 3D view.
"use strict";
const Pages = (() => {
  const left = () => $("#left"), right = () => $("#right");
  // on a phone the panels stack under the 3D view: after picking from a list, go back up to the view
  const toTopOnPhone = () => { if (!matchMedia("(min-width:1001px)").matches) scrollTo({top: 0, behavior: "smooth"}); };
  const partLevel = p => !p.lines.length ? -1 : p.lines.every(L => Store.lineLevel(L) === 2) ? 2 : p.lines.some(L => Store.lineLevel(L) > 0) ? 1 : 0;
  const dots = p => { const lv = partLevel(p); return `<span class="dots" title="studied · bought or made"><span class="${Store.part(p.file).studied ? "y" : "n"}">●</span><span class="${lv === 2 ? "g" : lv === 1 ? "a" : "n"}">●</span></span>`; };
  const partCost = p => p.lines.reduce((s, L) => s + (lineCost(L)[0] + lineCost(L)[1]) / 2, 0);
  function chips(el, items, set, names, onchange, single) {
    el.innerHTML = items.map(k => `<span class="chip${(single ? set.v === k : set.has(k)) ? " on" : ""}" data-k="${esc(k)}">${esc(names[k] ?? k)}</span>`).join("");
    $$(".chip", el).forEach(c => c.onclick = () => {
      const k = c.dataset.k;
      if (single) set.v = set.v === k && k !== items[0] ? items[0] : k; else set.has(k) ? set.delete(k) : set.add(k);
      chips(el, items, set, names, onchange, single); onchange();
    });
  }
  const stageOfLine = L => L.stage;
  function zoomPairs(pairs, sec = 0.7) { if (pairs.length) V.flyTo(V.boxTarget(padBox(V.unionBox(pairs.map(([pi, ii]) => PIECE[pi][ii])))), sec); }
  function padBox([lo, hi]) { const d = Math.max(Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) * 0.35, 120); return [lo.map(v => v - d), hi.map(v => v + d)]; }

  // ================================================================ HOME
  function currentStage() {
    for (const s of [1, 2, 3]) {
      const ls = LINES.filter(L => L.stage === s), st = STEPS.filter(x => x.stage === s && x.na);
      if (ls.some(L => Store.lineLevel(L) < 2) || st.some(x => !Store.step(x.title).done)) return s;
    }
    return 3;
  }
  const home = {
    enter() {
      V.setKind("study"); V.setMode("rover"); V.showPart(null); V.highlight([]); App.colors(App.colorChoice(), true); V.fitRover(0.8);
      V.label("", "");
      V.onPick(pc => { if (pc) App.go("study", PARTS[pc.pi].file); });
      this.render();
    },
    render() {
      const real = PARTS.filter(p => p.kind !== "lesson" && p.inst.length);
      const studied = real.filter(p => Store.part(p.file).studied).length;
      const q = Store.s.quiz, mv = Store.s.build.move || 0;
      const tot = (ROV.budget || []).find(b => b.item === "Total");
      const pass = CHECKS.filter(c => c.result === "PASS").length;
      const todo = (ic, title, sub, btn, act) => `<div class="todo"><div class="ic">${ic}</div><div><b>${title}</b><span>${sub}</span></div><button class="btn${act === "primary" ? " pri" : ""}" data-go="${esc(btn[1])}">${esc(btn[0])}</button></div>`;
      left().innerHTML = `<div class="hero"><h2>Farm Rover V3: interactive build guide</h2>
          <p>A battery-electric field robot that straddles crop rows, designed for weeding groundnut in 30 cm rows and laid out for self-driving later.
          Turn the rover, click any part to see what it does and how it joins, and watch it go together move by move.</p>
          <p class="small"><a href="../">‹ Project overview</a> · <a href="https://github.com/hktousif/farm-rover" target="_blank" rel="noopener">GitHub repository</a></p></div>
        <div class="pad">
          <div class="notice"><b>Concept design.</b> Modelled and checked on paper; not built or tested. Prices and masses are estimates.</div>
          <h3>Start here</h3>
          ${todo("▶", "Watch the rover being built", mv > 0 ? `You stopped at move ${mv + 1} of ${ACTS.length}.` : `${ACTS.length} moves in ${STEPS.filter(s => s.na).length} steps: each part flies in along its real path.`, [mv > 0 ? "Continue" : "Play", "build/" + mv], "primary")}
          ${todo("🔩", "Explore the parts", `${real.length} part files, ${PIECES.length} pieces: what each one is, what it does and how it is joined.`, ["Parts", "study"])}
          ${todo("✅", "See the design checks", `${pass} of ${CHECKS.length} pass: grip, torque, battery, strength, bearings, clearances.`, ["Checks", "checks"])}
          ${todo("❓", "Test yourself", q.asked ? `Quiz: ${q.right} of ${q.asked} right so far.` : "Name the part, what it is for, and what goes on next.", ["Quiz", "quiz"])}
          <h3>Key figures</h3>
          <table class="t">
            <tr><td>Mass</td><td class="r">about 455 kg, weeder 37 kg</td></tr>
            <tr><td>Track</td><td class="r">0.90–1.50 m (shown at ${ROV.track.toFixed(2)} m)</td></tr>
            <tr><td>Drive</td><td class="r">4 × 660 W brushless, 75:1, 138 Nm per wheel</td></tr>
            <tr><td>Steering</td><td class="r">front wheels, 90° each way</td></tr>
            <tr><td>Battery</td><td class="r">51.2 V 100 Ah LiFePO4</td></tr>
            <tr><td>Hitch</td><td class="r">Category 0 three-point, 6 kN lift</td></tr>
            ${tot ? `<tr><td>Estimated cost</td><td class="r">${span(tot.low, tot.high)}</td></tr>` : ""}
          </table>
        </div>`;
      right().innerHTML = `<h2>How to use this guide</h2>
        <ol class="steps"><li><b>Parts</b>: every part, what it does, how it is made or bought, how it joins, and the checks that prove it. Tick <i>Studied</i> as you go.</li>
          <li><b>Build</b>: the rover goes together move by move. The orange part comes in; the blue one is what it joins.</li>
          <li><b>Checks</b>: the 91 design calculations, each linked to the parts it is about.</li>
          <li><b>Quiz</b>: test what you have learned.</li></ol>
        <h3>In the 3D view</h3>
        <p class="small">Drag to turn, right-drag to pan, scroll to zoom, click a part to study it. Colour the rover by make or buy, or by build stage, with the menu above it.</p>
        ${studied ? `<p class="small mute">You have studied ${studied} of ${real.length} parts. That is kept only in this browser.</p>` : ""}
        <h3>About the data</h3>
        <p class="small mute">${PARTS.length} part files · ${PIECES.length} pieces · ${ACTS.length} assembly moves · ${CHECKS.length} design checks.
          Generated from the V3 3D model${ROV.built ? " on " + esc(ROV.built.slice(0, 10)) : ""}. Licence: CC BY-NC-SA 4.0.</p>`;
      $$("[data-go]").forEach(b => b.onclick = () => { const [pg, a] = b.dataset.go.split(/\/(.*)/); App.go(pg, a); });
    },
    soft() { this.render(); },
  };
  function showStage(n) {
    const sec = ROV.stages.find(x => x.title.startsWith("Stage " + n));
    if (!sec) return;
    const el = document.body.classList.contains("noR") || /page-(buy|make)/.test(document.body.className) ? left() : right();
    el.innerHTML = `<div class="${el === left() ? "pad" : ""}"><p><a class="plink" id="stBack">‹ back</a></p><h2>${esc(sec.title)}</h2>
      <p class="mute small">The staged build plan: buy only what each stage needs, and pass its test before the next.</p>${md(sec.md)}</div>`;
    $("#stBack").onclick = () => App.refresh();
  }

  // ================================================================ STUDY
  const SF = {q: "", kinds: new Set(["make", "buy", "option"]), tags: new Set(), prog: new Set(), stage: {v: "all"}, grp: "", shp: "", sort: "build", sel: null};
  const PROG = {notstudied: "Not studied", studied: "Studied"};
  let shown = [];
  function studyVisible() {
    const r = PARTS.filter(p => SF.kinds.has(p.kind) && [...SF.tags].every(t => p.tags.includes(t))
      && [...SF.prog].every(k => k === "studied" ? Store.part(p.file).studied : k === "notstudied" ? !Store.part(p.file).studied : partLevel(p) >= 0 && partLevel(p) < 2)
      && (SF.stage.v === "all" || p.need[SF.stage.v] > 0) && (!SF.grp || p.groups.includes(SF.grp)) && (!SF.shp || p.shape === SF.shp)
      && (!SF.q || (p.file + " " + p.uses.map(u => u[0]).join(" ") + " " + p.pn_all.join(" ") + " " + p.tags.join(" ") + " " + p.groups.join(" ")).toLowerCase().includes(SF.q)));
    const key = {build: p => p.moves.length ? p.moves[0] : 1e9, name: p => p.file.toLowerCase(), qty: p => -p.qty, kg: p => -p.kg_each, cost: p => -partCost(p),
      len: p => -Math.max(...p.geo.size)}[SF.sort];
    return r.sort((a, b) => key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0);
  }
  function studyList() {
    shown = studyVisible();
    $("#scnt").textContent = `${shown.length} parts · ${shown.reduce((s, p) => s + p.qty, 0)} pieces · ${shown.filter(p => Store.part(p.file).studied).length} studied`;
    $("#slist").innerHTML = shown.map((p, i) => `<div class="item${p === SF.sel ? " sel" : ""}" data-i="${i}"><div class="sw" style="background:${rgb(p.color)}"></div>
      <div class="nm" title="${esc(p.file)}">${esc(fileShort(p))}<small>${esc([...new Set(p.uses.map(u => plainUse(u[0])))].join(", "))}</small></div>
      <div class="badges">${dots(p)}<span class="q">×${p.qty}</span><span class="k ${p.kind}">${p.kind}</span></div></div>`).join("") || `<div class="empty">No part matches. <a class="plink" id="sclear2">Clear the filters</a></div>`;
    $$("#slist .item").forEach(el => el.onclick = () => { studySelect(shown[+el.dataset.i]); toTopOnPhone(); });
    const c2 = $("#sclear2"); if (c2) c2.onclick = () => $("#sclear").click();
  }
  function studySelect(p, pc) {
    if (!p) return;
    SF.sel = p;
    V.showPart(p); V.highlight(p.inst.map((t, k) => [p.i, k]));
    V.label(`${p.geo.size.map(v => v.toFixed(v < 10 ? 1 : 0)).join(" × ")} mm (X × Y × Z) · grid ${V.model ? V.model.step : ""} mm`,
      p.inst.length ? `${plural(p.inst.length, "place")} in orange${pc ? " · you clicked " + pc.name : ""} · click any part to study it` : "not in the rover");
    Details.render(right(), p, {next: q => { studyList(); const i = shown.indexOf(q), n = shown.slice(i + 1).find(x => !Store.part(x.file).studied) || shown.find(x => !Store.part(x.file).studied); if (n) studySelect(n); App.soft(); }});
    $$("#slist .item").forEach(el => el.classList.toggle("sel", shown[+el.dataset.i] === p));
    const el = $("#slist .item.sel"); if (el && matchMedia("(min-width:1001px)").matches) el.scrollIntoView({block: "nearest"});
    history.replaceState(null, "", "#study/" + encodeURIComponent(p.file));
  }
  function studyReveal(p) {
    if (!studyVisible().includes(p)) { Object.assign(SF, {q: "", grp: "", shp: ""}); SF.tags.clear(); SF.prog.clear(); SF.stage.v = "all"; SF.kinds.add(p.kind); studyFilters(); }
    studyList(); studySelect(p);
  }
  function studyFilters() {
    const sel = (id, label, vals, v) => `<select id="${id}"><option value="">All ${label}</option>${vals.map(x => `<option${x === v ? " selected" : ""}>${esc(x)}</option>`).join("")}</select>`;
    left().innerHTML = `<div class="filters sticky">
        <input type="search" id="sq" placeholder="Search name, use or description (e.g. hub, M10, lathe, weld)" value="${esc(SF.q)}">
        <div class="row"><label class="t">Type</label><span id="sk" class="row"></span></div>
        <div class="row"><label class="t">Work</label><span id="st" class="row"></span></div>
        <div class="row"><label class="t">Progress</label><span id="spg" class="row"></span></div>
        <div class="row"><label class="t">Stage</label><span id="sst" class="row"></span></div>
        <div class="row"><label class="t">Group</label>${sel("sgrp", "groups", [...new Set(PARTS.flatMap(p => p.groups))].sort(), SF.grp)}</div>
        <div class="row"><label class="t">Shape</label>${sel("sshp", "shapes", [...new Set(PARTS.map(p => p.shape))].sort(), SF.shp)}</div>
        <div class="row"><label class="t">Sort</label><select id="ssort">${[["build", "Build order"], ["name", "Name"], ["qty", "Quantity in the rover"], ["kg", "Mass each"], ["cost", "Cost, all of them"], ["len", "Longest side"]]
          .map(([k, t]) => `<option value="${k}"${k === SF.sort ? " selected" : ""}>${t}</option>`).join("")}</select></div>
        <div class="count"><span id="scnt"></span><a id="sclear">Clear filters</a></div></div>
      <div class="list" id="slist"></div>`;
    chips($("#sk"), Object.keys(KIND).filter(k => PARTS.some(p => p.kind === k)), SF.kinds, KIND, studyList);
    chips($("#st"), Object.keys(TAGN), SF.tags, TAGN, studyList);
    chips($("#spg"), Object.keys(PROG), SF.prog, PROG, studyList);
    chips($("#sst"), ["all", 1, 2, 3].map(String), SF.stage, {all: "All", 1: "1", 2: "2", 3: "3"}, studyList, true);
    $("#sq").oninput = e => { SF.q = e.target.value.toLowerCase(); studyList(); };
    $("#sgrp").onchange = e => { SF.grp = e.target.value; studyList(); };
    $("#sshp").onchange = e => { SF.shp = e.target.value; studyList(); };
    $("#ssort").onchange = e => { SF.sort = e.target.value; studyList(); };
    $("#sclear").onclick = () => { Object.assign(SF, {q: "", grp: "", shp: ""}); SF.tags.clear(); SF.prog.clear(); SF.stage.v = "all"; SF.kinds = new Set(["make", "buy", "option"]); studyFilters(); studyList(); };
  }
  const study = {
    enter(arg) {
      V.setKind("study"); V.setMode(App.viewMode()); App.colors(App.colorChoice() === "status" ? "real" : App.colorChoice());
      V.onPick(pc => { if (pc) studyReveal(PARTS[pc.pi]); if (pc) studySelect(PARTS[pc.pi], pc); });
      studyFilters(); studyList();
      const p = (arg && PARTS.find(x => x.file === arg)) || SF.sel || shown[0];
      if (p) { studyReveal(p); zoomPairs(p.inst.map((t, k) => [p.i, k]), 0.6); }
    },
    arg(a) { const p = PARTS.find(x => x.file === a); if (p) { studyReveal(p); zoomPairs(p.inst.map((t, k) => [p.i, k]), 0.6); } },
    soft() { studyList(); },
    key(e) {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return false;
      const i = shown.indexOf(SF.sel), j = i + (e.key === "ArrowDown" ? 1 : -1);
      if (j >= 0 && j < shown.length) studySelect(shown[j]);
      return true;
    },
  };

  // ================================================================ BUILD
  function buildLeft(cur) {
    const s0 = ACTS[cur].s;
    let h = `<div class="pad"><b>Animated build</b><p class="small mute">Press ▶ Play, or pick a step. Each move shows one part (orange) going on and what it joins (blue).
      Corner steps show one corner first, then repeat it at the others.</p></div>`, st = 0;
    STEPS.forEach((S, s) => {
      if (!S.na) return;
      if (S.stage !== st) { st = S.stage; h += `<div class="stagehead"><span>${esc(STAGE[st])}</span><a data-stage="${st}">plan</a></div>`; }
      const pr = s < s0 ? 100 : s > s0 ? 0 : 100 * (cur - S.a0 + 1) / S.na;
      h += `<div class="sitem${s === s0 ? " sel" : ""}${Store.step(S.title).done ? " done" : ""}" data-step="${s}"><span class="no">${Store.step(S.title).done ? "✓" : s + 1}</span>
        <span>${esc(S.title)}<div class="pr"><i style="width:${pr}%"></i></div></span><span class="q">${S.na}</span></div>`;
    });
    left().innerHTML = h;
    $$("#left [data-step]").forEach(el => el.onclick = () => Player.show(STEPS[+el.dataset.step].a0, true));
    $$("#left [data-stage]").forEach(el => el.onclick = () => showStage(+el.dataset.stage));
  }
  let buildStepShown = -1;
  function buildRight(cur) {
    const a = ACTS[cur], s = a.s, S = STEPS[s];
    if (buildStepShown === s && $("#bmoves")) {
      $$("#bmoves .mv").forEach(el => { const i = +el.dataset.mv; el.classList.toggle("sel", i === cur); el.classList.toggle("past", i < cur); });
      const el = $("#bmoves .mv.sel"); if (el && matchMedia("(min-width:1001px)").matches) el.scrollIntoView({block: "nearest"});
      return;
    }
    buildStepShown = s;
    const parts = new Map();
    for (const pc of PIECES) if (pc.step === s) { const e = parts.get(pc.pi) || {n: 0, stages: new Set()}; e.n++; e.stages.add(pc.stage); parts.set(pc.pi, e); }
    const list = [...parts.entries()].map(([pi, e]) => [PARTS[pi], e]).sort((x, y) => (x[0].kind === "make" ? 0 : 1) - (y[0].kind === "make" ? 0 : 1) || y[1].n - x[1].n);
    const row = ([p, e]) => `<tr><td><span class="sw" style="background:${rgb(p.color)}"></span> <a class="plink" data-part="${p.i}">${esc(useName(p))}</a><div class="tiny mute">${esc(fileShort(p))}</div></td>
      <td class="r">×${e.n}</td></tr>`;
    const make = list.filter(x => x[0].kind === "make"), buy = list.filter(x => x[0].kind !== "make" && !x[0].isSub);
    const js = [...new Set(list.flatMap(([p]) => p.joints || []))].map(i => JOINTS[i]).filter(j => j.parts.some(pi => PARTS[pi].firstStep === s)).slice(0, 8);
    right().innerHTML = `<h2>Step ${s + 1}: ${esc(S.title)}</h2><span class="tag">${esc(STAGE[S.stage])}</span>
      <div class="statusbox"><label><input type="checkbox" id="bDone" ${Store.step(S.title).done ? "checked" : ""}> I have studied this step</label></div>
      <h3>What to do</h3><div class="desc">${esc(S.text)}</div>
      <h3>Moves (${S.na})</h3><div id="bmoves">${ACTS.slice(S.a0, S.a0 + S.na).map(m => `<div class="mv${m.i === cur ? " sel" : ""}${m.i < cur ? " past" : ""}" data-mv="${m.i}">
        <span class="i">${m.i - S.a0 + 1}</span><span>${verbHTML(m)} ${esc(m.n)}${m.k > 1 && !m.r ? ` <span class="mute">×${m.k}</span>` : ""}</span><span class="i">${m.j.length ? "→ " + esc(m.j[0]) : ""}</span></div>`).join("")}</div>
      ${make.length ? `<h3>Parts to make (${make.length})</h3><table class="t">${make.map(row).join("")}</table>` : ""}
      ${buy.length ? `<h3>Parts to buy (${buy.length})</h3><table class="t">${buy.map(row).join("")}</table>` : ""}
      ${js.length ? `<h3>Joints made in this step</h3>${js.map(j => `<div class="card"><div class="h"><b>${esc(j.joint)}</b><span class="jt">${esc(j.type)}</span></div><div class="note">${mdInline(j.detail)}</div></div>`).join("")}` : ""}
      <p class="small"><a class="plink" data-stage="${S.stage}">Read the stage ${S.stage} plan and its test</a></p>`;
    $("#bDone").onchange = e => { Store.setStep(S.title, e.target.checked); buildLeft(Player.cur); };
    $$("#bmoves .mv").forEach(el => el.onclick = () => Player.show(+el.dataset.mv, true));
    $$("#right [data-stage]").forEach(el => el.onclick = () => { buildStepShown = -1; showStage(+el.dataset.stage); });
    Details.wire(right(), null);
  }
  const build = {
    enter(arg) {
      V.setKind("build"); V.setMode("both"); V.highlight([]); App.colors("real", true);
      buildStepShown = -1;
      Player.onChange(i => { buildLeft(i); buildRight(i); history.replaceState(null, "", "#build/" + (i + 1)); });
      V.onPick(pc => { if (!pc) return; V.showPart(PARTS[pc.pi]); V.label(`${pc.name}: goes on in move ${pc.rank + 1} (${stepTitle(pc.step)})`); });
      Player.enter(arg ?? Store.s.build.move ?? 0);
    },
    leave() { Player.leave(); },
    arg(a) { Player.show(a, true); },
    soft() { buildLeft(Player.cur); },
    key(e) {
      const k = e.key;
      if (k === " ") Player.toggle();
      else if (k === "ArrowRight") { Player.pause(); Player.next(); }
      else if (k === "ArrowLeft") { Player.pause(); Player.prev(); }
      else if (k === "PageDown") { Player.pause(); Player.nextStep(); }
      else if (k === "PageUp") { Player.pause(); Player.prevStep(); }
      else return false;
      return true;
    },
  };

  // ================================================================ CHECKS
  const CF = {all: "All", corner: "Corner unit", strength: "Strength", fit: "Fits and clearances", drive: "Drive, grip, battery", info: "Information only"};
  const CS = {f: {v: "all"}, q: "", sel: null};
  function checkKind(c) {
    const n = c.name;
    if (c.limit === "information" || c.limit === "-") return "info";
    if (/Spindle|Leg |Hub|Pinion|Gearbox|Cradle|Chain|Sprocket|Kingpin|rim/i.test(n) && !/Steering|U-turn/.test(n)) return "corner";
    if (/bending|shear|weld|twisting|bearing|bolt|pin|stress|Key/i.test(n)) return "strength";
    if (/clear|contact|gap|clash|held|connects|Turning|Lowest|Steering F|U-turn|Nothing low|rock/i.test(n)) return "fit";
    return "drive";
  }
  function checkList() {
    const cs = CHECKS.map((c, i) => [i, c]).filter(([i, c]) => (CS.f.v === "all" || checkKind(c) === CS.f.v) && (!CS.q || (c.name + " " + c.note + " " + c.value).toLowerCase().includes(CS.q)));
    $("#ccnt").textContent = `${cs.length} shown · ${CHECKS.filter(c => c.result === "PASS").length} of ${CHECKS.length} pass`;
    $("#clist").innerHTML = cs.map(([i, c]) => `<div class="citem${i === CS.sel ? " sel" : ""}" data-ci="${i}"><div class="badges" style="justify-content:space-between"><b>${esc(c.name)}</b>
      <span class="k ${esc(c.result)}">${esc(c.result)}</span></div><div class="v">${mdInline(c.value)} · limit ${mdInline(c.limit)}</div></div>`).join("");
    $$("#clist .citem").forEach(el => el.onclick = () => { checkShow(+el.dataset.ci); toTopOnPhone(); });
  }
  function checkShow(i) {
    CS.sel = i; const c = CHECKS[i];
    $$("#clist .citem").forEach(el => el.classList.toggle("sel", +el.dataset.ci === i));
    V.highlight(c.rel); if (c.rel.length) zoomPairs(c.rel); else V.fitRover(0.7);
    const files = [...new Set(c.rel.map(([pi]) => pi))].map(pi => PARTS[pi]);
    if (files.length) V.showPart(files[0]);
    V.label(files.length ? `${useName(files[0])}: one of the parts it is about` : "", c.rel.length ? `${plural(c.rel.length, "piece")} this check is about, in orange` : "a whole-rover check");
    right().innerHTML = `<h2>${esc(c.name)}</h2><span class="k ${esc(c.result)}">${esc(c.result)}</span>
      <table class="t" style="margin-top:8px"><tr><td class="l">Result</td><td><b>${mdInline(c.value)}</b></td></tr><tr><td class="l">Limit</td><td>${mdInline(c.limit)}</td></tr></table>
      ${c.note ? `<h3>Note</h3><div class="desc">${mdInline(c.note)}</div>` : ""}
      <h3>How to read it</h3><p class="small mute">${/MPa/.test(c.value) ? "MPa is stress: force per square millimetre. The limit is the steel's yield stress divided by a safety factor of 1.5, and the loads already include 2.5 × the weight for bumps. Under the limit means the part does not bend for good." :
        /N\b|kN/.test(c.value) ? "N is newtons of force (about 10 N = 1 kgf). The limit is what the part or bought item is rated for, with a margin." :
        /mm|deg|cm/.test(c.value) ? "A size or angle measured on the 3D model itself: the check reads the real geometry, so it changes if the design changes." :
        "Compare the value with the limit; the note says what it means in the field."}</p>
      ${files.length ? `<h3>Parts it is about (${files.length})</h3><table class="t">${files.map(p => `<tr><td><span class="sw" style="background:${rgb(p.color)}"></span>
        <a class="plink" data-part="${p.i}">${esc(useName(p))}</a><div class="tiny mute">${esc(fileShort(p))}</div></td><td>${dots(p)}</td></tr>`).join("")}</table>` : `<p class="mute small">A whole-rover check: it covers every part.</p>`}`;
    Details.wire(right(), null);
    history.replaceState(null, "", "#checks/" + i);
  }
  const checks = {
    enter(arg) {
      V.setKind("study"); V.setMode(App.viewMode()); App.colors(App.colorChoice() === "status" ? "real" : App.colorChoice());
      V.onPick(pc => { if (pc) App.go("study", PARTS[pc.pi].file); });
      left().innerHTML = `<div class="filters sticky"><input type="search" id="cq" placeholder="Search the ${CHECKS.length} design checks (e.g. spindle, chain, slope)" value="${esc(CS.q)}">
        <div class="row" id="cf"></div><div class="count"><span id="ccnt"></span></div></div><div class="list" id="clist"></div>`;
      chips($("#cf"), Object.keys(CF), CS.f, CF, checkList, true);
      $("#cq").oninput = e => { CS.q = e.target.value.toLowerCase(); checkList(); };
      checkList();
      checkShow(arg !== undefined && CHECKS[arg] ? arg : CS.sel ?? 0);
    },
    arg(a) { if (CHECKS[a]) { checkList(); checkShow(a); } },
  };

  // ================================================================ QUIZ
  const QZ = {type: "name", scope: "all", cur: null, anim: null};
  function quizPool() {
    return PARTS.filter(p => p.inst.length && p.kind !== "lesson" && !p.isSub &&
      (QZ.scope === "all" || (QZ.scope === "corner" && p.groups.some(g => /Corner|Steering/.test(g))) || (QZ.scope === "unstudied" && !Store.part(p.file).studied) ||
       (QZ.scope === "make" && p.kind === "make") || (QZ.scope === "missed" && Store.s.quiz.missed[p.file])));
  }
  function quizLeft() {
    const sel = (id, opts, v) => `<select id="${id}">${opts.map(([k, t]) => `<option value="${k}"${k === v ? " selected" : ""}>${t}</option>`).join("")}</select>`;
    const q = Store.s.quiz;
    left().innerHTML = `<div class="pad quiz"><h2>Quiz</h2><p class="small mute">Each question lights a part in the rover. Wrong answers come back more often under “Ones I missed”.</p>
      <div class="row"><label class="t">Question</label>${sel("qzT", [["name", "Name the orange part"], ["use", "What is this part for?"], ["mb", "Make it or buy it?"], ["step", "Which build step?"], ["next", "What goes on next?"]], QZ.type)}</div>
      <div class="row" style="margin-top:6px"><label class="t">Parts</label>${sel("qzS", [["all", "All parts"], ["corner", "Corner unit and steering"], ["make", "Parts to make"], ["unstudied", "Not studied yet"], ["missed", "Ones I missed"]], QZ.scope)}</div>
      <div style="margin:12px 0"><span class="score">${q.right} / ${q.asked}</span> right so far <button class="btn" id="qzReset" style="margin-left:8px">Reset</button></div>
      <button class="btn pri big" id="qzGo">${QZ.cur ? "Next question ▶" : "Start ▶"}</button><div id="qzBox"></div></div>`;
    $("#qzT").onchange = e => { QZ.type = e.target.value; };
    $("#qzS").onchange = e => { QZ.scope = e.target.value; };
    $("#qzGo").onclick = ask;
    $("#qzReset").onclick = () => { Store.s.quiz = {right: 0, asked: 0, missed: {}}; Store.save(); quizLeft(); };
  }
  function stopAnim() { if (QZ.anim) cancelAnimationFrame(QZ.anim); QZ.anim = null; }
  function ask() {
    stopAnim(); V.setBuild(false); V.setJoin([]);
    let q, right_, opts, p, ii, a = null;
    if (QZ.type === "next") {
      const pool = ACTS.filter(x => !x.r && x.i > 0);
      a = pool[Math.random() * pool.length | 0];
      const near = ACTS.filter(x => !x.r && x.n !== a.n && Math.abs(x.i - a.i) < 25).map(x => x.n);
      q = `The rover is built up to here (${stepTitle(a.s)}). What goes on next?`; right_ = a.n;
      opts = shuffle([right_, ...shuffle([...new Set(near)]).slice(0, 3)]);
      p = PARTS[(a.p.find(([pi]) => !PARTS[pi].isSub) || a.p[0])[0]]; ii = 0;
      V.setBuild(true); V.setCur(a.i); V.setMove(null); V.setJoin(a.jp || []); V.highlight([]); V.showPart(null);
      V.flyTo(V.boxTarget(a.f, a.d), 0.8);
      V.label("", "built so far · blue: where the next part goes");
    } else {
      const pool = quizPool();
      if (pool.length < 4) { $("#qzBox").innerHTML = `<p class="fb">Not enough parts in this set: pick another.</p>`; return; }
      const missed = pool.filter(x => Store.s.quiz.missed[x.file]);
      p = (missed.length && Math.random() < 0.35 ? missed : pool)[Math.random() * (missed.length && Math.random() < 0.35 ? missed : pool).length | 0];
      ii = Math.random() * p.inst.length | 0;
      const name = plainUse(p.inst[ii][0]);
      if (QZ.type === "mb") { q = "Do you make this part or buy it?"; right_ = p.kind === "make" ? "Make" : "Buy"; opts = ["Make", "Buy"]; }
      else if (QZ.type === "step") {
        const s = p.inst[ii][3]; q = "In which build step does it go on?"; right_ = stepTitle(s);
        opts = shuffle([right_, ...shuffle(STEPS.map((x, k) => x.na ? stepTitle(k) : null).filter(x => x && x !== right_)).slice(0, 3)]);
      } else if (QZ.type === "use") {
        q = "What is this part?"; right_ = searchText(p);
        opts = shuffle([right_, ...shuffle([...new Set(PARTS.filter(x => x !== p && x.pn && !x.isSub).map(searchText))].filter(x => x !== right_)).slice(0, 3)]);
      } else {
        q = "What is the orange part called?"; right_ = name;
        opts = shuffle([right_, ...shuffle([...new Set(PIECES.map(pc => plainUse(pc.name)))].filter(x => x !== right_)).slice(0, 3)]);
      }
      V.showPart(QZ.type === "name" ? null : p); V.highlight([[p.i, ii]]); zoomPairs([[p.i, ii]]);
      V.label(QZ.type === "name" ? "" : "the quiz part on its own", "the quiz part, in orange");
    }
    QZ.cur = {p, ii, right: right_, a};
    right().innerHTML = `<h2>Quiz</h2><p class="mute">Look at the rover, then answer on the left. The details appear here after.</p>`;
    $("#qzBox").innerHTML = `<p class="fb">${esc(q)}</p><div class="opts">${opts.map(o => `<button class="opt">${esc(o)}</button>`).join("")}</div><div id="qzFb"></div>`;
    $$("#qzBox .opt").forEach(b => b.onclick = () => {
      if (QZ.cur.done) return; QZ.cur.done = true;
      const ok = b.textContent === right_, Q = Store.s.quiz;
      Q.asked++; if (ok) { Q.right++; if (Q.missed[p.file]) { Q.missed[p.file]--; if (!Q.missed[p.file]) delete Q.missed[p.file]; } } else Q.missed[p.file] = (Q.missed[p.file] || 0) + 1;
      Store.save();
      $$("#qzBox .opt").forEach(x => { if (x.textContent === right_) x.classList.add("right"); else if (x === b) x.classList.add("wrong"); });
      $("#qzFb").innerHTML = `<p class="fb" style="color:${ok ? "var(--pass)" : "var(--fail)"}">${ok ? "Right!" : "Not quite."}</p>
        <p>${a ? `Next is <b>${esc(a.n)}</b>${a.t ? `: <i>“${esc(a.t)}”</i>` : "."} Watch it go on.` : `It is <b>${esc(plainUse(p.inst[ii][0]))}</b>: ${esc(searchText(p))}.`}</p>
        <button class="btn pri" id="qzNext">Next question ▶</button>`;
      $("#qzNext").onclick = ask;
      $(".quiz .score").textContent = `${Q.right} / ${Q.asked}`;
      V.showPart(p); Details.render(right(), p);
      if (a) {                                                     // play the move
        V.setMove(a.i, 0, 0); const t0 = performance.now(), dur = 1300 / (1 - Math.min(0.75, a.maxDel));
        const tick = now => { const u = Math.min(1, (now - t0) / dur); V.setMove(a.i, u, u < 1 ? 0 : Math.min(1, (now - t0 - dur) / 400)); QZ.anim = (u < 1 || now - t0 - dur < 400) ? requestAnimationFrame(tick) : null; };
        QZ.anim = requestAnimationFrame(tick);
      }
    });
  }
  const quiz = {
    enter() {
      V.setKind("study"); V.setMode("both"); App.colors("real", true); V.highlight([]);
      V.onPick(() => {});
      quizLeft();
      right().innerHTML = `<h2>Test yourself</h2><p>Pick a kind of question and press <b>Start</b>.</p>
        <ul class="steps small"><li><b>Name the orange part</b>: what is it called?</li><li><b>What is this part?</b>: match it to its description.</li>
        <li><b>Make it or buy it?</b></li><li><b>Which build step?</b></li><li><b>What goes on next?</b>: the rover is shown built up to a move; pick the part that goes on next, then watch it.</li></ul>`;
    },
    leave() { stopAnim(); V.setBuild(false); V.setJoin([]); },
  };

  return {home, study, build, checks, quiz, showStage, partLevel};
})();
