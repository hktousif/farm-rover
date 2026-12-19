// Farm Rover V3 build guide (public site): everything about one part.
"use strict";
const Details = (() => {
  const TABS = [["about", "About"], ["make", "Make / buy"], ["joints", "Joints"], ["checks", "Checks"], ["build", "Build"]];
  let tab = "about";
  const linesOf = p => LINES.filter(L => L.p === p);
  // one purchase / workshop line: stage, how many, estimated cost
  function lineRows(p, withHead = true) {
    const ls = linesOf(p);
    if (!ls.length) return p.isSub ? `<p class="mute small">Comes with the item it belongs to: nothing to buy on its own.</p>` : "";
    return `<table class="t lines">${withHead ? `<tr><th>For</th><th class="r">Qty</th><th class="r">Estimate</th></tr>` : ""}
      ${ls.map(L => { const [lo, hi] = lineCost(L);
        return `<tr><td>${esc(STAGE_SHORT[L.stage])}</td><td class="r">×${L.qty}</td><td class="r">${span(lo, hi)}</td></tr>`; }).join("")}</table>`;
  }
  function about(p) {
    const s = [...p.geo.size].sort((a, b) => b - a), counts = {};
    for (const [u, n] of p.uses) { const k = plainUse(u); counts[k] = (counts[k] || 0) + n; }
    return `<table class="t">
        <tr><td class="l">In the rover</td><td><b>${p.qty}</b> ${p.qty === 1 ? "piece" : "pieces"}${p.qty ? ` (stage 1: ${p.need[1]}, stage 2: ${p.need[2]}, stage 3: ${p.need[3]})` : ""}</td></tr>
        <tr><td class="l">Size</td><td>${s.map(v => v.toFixed(v < 10 ? 1 : 0)).join(" × ")} mm overall</td></tr>
        <tr><td class="l">Mass</td><td>${p.kg_each ? `${p.kg_each.toFixed(2)} kg each, ${(p.kg_each * p.qty).toFixed(1)} kg in all` : "counted with the item it belongs to"}</td></tr>
        <tr><td class="l">Finish</td><td><span class="sw" style="background:${rgb(p.color)}"></span> ${esc(p.material)}</td></tr>
        <tr><td class="l">Group</td><td>${p.groups.map(esc).join(", ")}</td></tr>
        <tr><td class="l">Goes on in</td><td>${p.firstStep < 99 ? `<a class="plink" data-move="${p.moves[0]}">${esc(stepTitle(p.firstStep))}</a> (stage ${STEPS[p.firstStep].stage})` : "-"}</td></tr>
      </table>
      <h3>What it is</h3><div class="desc">${esc(p.pn || "-")}</div>
      ${p.pn_all.length > 1 ? `<h3>Also described as</h3>${p.pn_all.slice(1).map(d => `<div class="desc" style="margin-bottom:4px">${esc(d)}</div>`).join("")}` : ""}
      ${p.inst.length ? `<h3>Where it sits</h3><div class="places">${p.inst.map((u, i) => `<a data-zoom="${i}">${esc(u[0])}</a>`).join(" · ")}</div>
        <div style="margin-top:6px"><button class="btn" data-zoom="all">Show all ${p.inst.length} in the rover</button></div>` : ""}
      <h3>Used as</h3><table class="t">${Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([u, n]) => `<tr><td>${esc(u)}</td><td class="r mute">×${n}</td></tr>`).join("")}</table>
      ${googleLinks(p)}`;
  }
  function makeBuy(p) {
    if (p.kind === "make") {
      const stock = stockOf(p), kg = p.kg_each * p.qty;
      return `<h3>Quantity and estimate</h3>${lineRows(p)}
        <h3>Raw material</h3><table class="t">${stock ? `<tr><td class="l">Buy as</td><td><b>${esc(stock)}</b></td></tr>` : ""}
        <tr><td class="l">Steel, all ${p.qty}</td><td>${kg.toFixed(1)} kg: about ${span(kg * 1.1 * 75, kg * 1.1 * 95)} (₹75–95 per kg + 10 % waste)${p.tags.includes("lathe") ? ", plus the lathe work" : ""}</td></tr>
        <tr><td class="l">Work</td><td>${esc(WORK[workType(p)])}</td></tr></table>
        <h3>How to make it</h3><ol class="steps">${makeSteps(p).map(s => `<li>${esc(s)}</li>`).join("")}</ol>
        <h3>Exact size and features</h3><div class="desc">${esc(p.pn || "-")}</div>
        ${googleLinks(p)}`;
    }
    if (p.isSub) return `<h3>Comes with</h3><p>This piece is ${esc(p.pn.slice(1, -1))}: you don't buy it on its own.</p>
      <p>It belongs to: ${p.uses.slice(0, 3).map(u => esc(plainUse(u[0]))).join(", ")}.</p>${googleLinks(p)}`;
    const pr = p.price || [0, 0, "", ""];
    return `<h3>Quantity and estimate</h3>${lineRows(p)}
      <h3>Price (estimate)</h3><table class="t">
        <tr><td class="l">Each</td><td class="money">${span(pr[0], pr[1])}</td></tr>
        <tr><td class="l">All ${p.buyQty}</td><td><b>${span(pr[0] * p.buyQty, pr[1] * p.buyQty)}</b>${p.buyQty !== p.qty ? `<div class="tiny mute">drawn as ${p.qty} straight pieces; bought as ${p.buyQty}</div>` : ""}</td></tr>
        <tr><td class="l">Where</td><td>${pr[3] ? `<a href="${esc(pr[3])}" target="_blank" rel="noopener">${esc(pr[2])}</a>` : esc(pr[2])}</td></tr></table>
      <h3>Specification</h3><div class="desc">${esc(p.pn)}</div>
      <h3>Buying notes</h3><ul class="steps"><li>Check every size in the description against the part in your hand (a vernier caliper is enough).</li>
        <li>Prices are estimates from 2026-11 listings; get 2 quotes for anything over ₹2,000.</li>
        ${/bearing|seal/i.test(p.pn) ? "<li>Bearings and seals: buy a known brand (SKF, NTN, NBC, FAG). The suffix (2RS = sealed both sides) must match.</li>" : ""}
        ${/^M\d+/.test(p.pn) ? "<li>Bolts: grade 8.8 is stamped on the head. Get nyloc nuts and washers with them.</li>" : ""}</ul>
      ${googleLinks(p)}`;
  }
  function joints(p) {
    const js = (p.joints || []).map(i => JOINTS[i]);
    let torque = "";
    const m = (p.pn || "").match(/^M(\d+)/);
    if (m) {
      const t = ROV.torques.find(t => t.bolt.startsWith("M" + m[1]));
      if (t) torque = `<h3>Tightening</h3><div class="card"><div class="h"><b>${esc(t.bolt)}</b><span class="jt">${esc(t.torque)}</span></div><div class="note">${mdInline(t.used)}</div></div>`;
    }
    if (!js.length && !torque) return `<p class="mute">No joint is listed for this part. Its description (About) says how it is fixed.</p>`;
    return torque + (js.length ? `<h3>How it is joined</h3>` + js.map(j => `<div class="card"><div class="h"><b>${esc(j.joint)}</b><span class="jt">${esc(j.type)}</span></div>
      <div class="note">${mdInline(j.detail)}</div><div class="note">${esc(j.section)} · with: ${[...new Set(j.parts.filter(i => i !== p.i).slice(0, 8).map(i =>
        `<a class="plink" data-part="${i}">${esc(useName(PARTS[i]))}</a>`))].join(", ") || "-"}</div></div>`).join("") : "");
  }
  function checks(p) {
    const cs = (p.checks || []).map(i => [i, CHECKS[i]]);
    if (!cs.length) return `<p class="mute">No design check is about this part on its own. The whole-rover checks (every part held, no clashes) cover it.</p>`;
    return `<p class="mute small">The design checks that prove this part is strong enough or fits. Click one to see it in the rover.</p>` +
      cs.map(([i, c]) => `<div class="card click" data-check="${i}"><div class="h"><b>${esc(c.name)}</b><span class="k ${esc(c.result)}">${esc(c.result)}</span></div>
        <div class="note"><b>${mdInline(c.value)}</b> · limit ${mdInline(c.limit)}</div>${c.note ? `<div class="note">${mdInline(c.note)}</div>` : ""}</div>`).join("");
  }
  function build(p) {
    if (!p.moves.length) return `<p class="mute">Not in the rover.</p>`;
    return `<p class="mute small">The moves of the animated build that put this part on. Click one to watch it.</p>` + p.moves.map(i => {
      const a = ACTS[i];
      return `<div class="card click" data-move="${i}"><div class="h"><span>${verbHTML(a)} <b>${esc(a.n)}</b></span><span class="tag">move ${i + 1}</span></div>
        <div class="note">${esc(stepTitle(a.s))}${a.j.length ? " · joins " + esc(a.j.join(", ")) : ""}</div>${a.t ? `<div class="note"><i>“${esc(a.t)}”</i></div>` : ""}</div>`;
    }).join("");
  }
  // the whole panel
  let shownPart = null;
  const summary = p => { const ls = linesOf(p), have = ls.filter(L => Store.lineLevel(L) === 2).length; return `${p.kind === "make" ? "Made" : "Got"} ${have} of ${ls.length} ${ls.length === 1 ? "line" : "lines"}`; };
  function render(el, p, opts = {}) {
    shownPart = p;
    const n = {joints: (p.joints || []).length, checks: (p.checks || []).length, build: p.moves.length};
    if (!TABS.some(t => t[0] === tab)) tab = "about";
    const body = {about, make: makeBuy, joints, checks, build}[tab](p);
    const got = linesOf(p);
    el.innerHTML = `<h2><a href="https://www.google.com/search?q=${encodeURIComponent(searchText(p))}" target="_blank" rel="noopener"
        title="Search Google for: ${esc(searchText(p))}">${esc(p.file)}</a></h2>
      <span class="k ${p.kind}">${KIND[p.kind] || p.kind}</span> ${p.tags.map(t => `<span class="tag">${esc(TAGN[t] || t)}</span>`).join("")}
      <div class="statusbox"><label><input type="checkbox" id="dStudied" ${Store.part(p.file).studied ? "checked" : ""}> Studied</label>
        ${opts.next ? `<button class="btn pri" id="dNext" style="margin-left:auto">Studied, next ▶</button>` : ""}</div>
      <div class="ptabs">${TABS.map(([k, t]) => `<button data-tab="${k}" class="${k === tab ? "on" : ""}">${t}${n[k] !== undefined ? `<span class="n">${n[k]}</span>` : ""}</button>`).join("")}</div>
      <div>${body}</div>`;
    $$("[data-tab]", el).forEach(b => b.onclick = () => { tab = b.dataset.tab; render(el, p, opts); });
    $("#dStudied", el).onchange = e => { Store.setPart(p.file, "studied", e.target.checked || undefined); App.soft(); };
    if (opts.next) $("#dNext", el).onclick = () => { Store.setPart(p.file, "studied", true); opts.next(p); };
    const note = $("#pnote", el); if (note) note.oninput = debounce(() => Store.setPart(p.file, "note", note.value.trim() || undefined), 500);
    wire(el, p);
  }
  // links inside any panel
  function wire(el, p) {
    $$("[data-zoom]", el).forEach(x => x.onclick = () => App.zoomPart(p, x.dataset.zoom === "all" ? null : +x.dataset.zoom));
    $$("[data-part]", el).forEach(x => x.onclick = () => App.go("study", PARTS[+x.dataset.part].file));
    $$("[data-check]", el).forEach(x => x.onclick = () => App.go("checks", +x.dataset.check));
    $$("[data-move]", el).forEach(x => x.onclick = () => App.go("build", +x.dataset.move));
  }
  return {render, lineRows, wire, linesOf, get tab() { return tab; }, set tab(t) { tab = t; }};
})();
