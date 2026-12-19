// Farm Rover V3 study guide: the animated build. Each assembly move plays like a person doing it:
//   new step -> a card says what this step is (the camera shows where it happens);
//   the camera moves to the place the part goes, looking across the way it comes in;
//   the part (orange) comes in along its real path and joins what is already there (blue); then it takes its own colour.
"use strict";
const Player = (() => {
  const N = ACTS.length;
  const D = {intro: 2.2, cam: 0.9, fly: 1.25, snap: 0.4, hold: 0.9};       // seconds at 1x
  const S = {cur: 0, phase: "idle", pt: 0, playing: false, speed: 1, follow: true, active: false};
  const stepBoxes = STEPS.map((st, s) => st.na ? V.unionBox(PIECES.filter(pc => pc.step === s).map(pc => pc.g)) : null);
  let last = performance.now(), onChange = () => {};

  const firstOf = s => STEPS[s].a0;
  function camTo(box, dir, sec) { if (S.follow) V.flyTo(V.boxTarget(box, dir), sec / S.speed); }
  function show(i, animate) {
    i = clamp(i | 0, 0, N - 1);
    const a = ACTS[i], newStep = i === 0 || ACTS[i - 1].s !== a.s;
    S.cur = i; S.fresh = !animate;
    V.setCur(i); V.setJoin(a.jp || []);
    const main = PARTS[a.p[0][0]];
    V.showPart(a.r ? null : PARTS[(a.p.find(([pi]) => !PARTS[pi].isSub) || a.p[0])[0]]);
    V.label(a.r ? "" : `${a.n}${a.k > 1 && !a.r ? " ×" + a.k : ""}: the part on its own`, "");
    caption(a);
    Store.s.build.move = i; Store.save();
    if (animate) {
      V.setMove(i, 0, 0);
      if (newStep) { S.phase = "intro"; stepCard(a.s, true); camTo(stepBoxes[a.s], null, D.intro * 0.8); }
      else { S.phase = "cam"; stepCard(a.s, false); camTo(a.f, a.d, D.cam); }
      S.pt = 0;
    } else {
      V.setMove(i, 1, 1); S.phase = "idle"; stepCard(a.s, false);
      camTo(a.f, a.d, 0.6);
    }
    bar(); onChange(i, main);
  }
  function frame(now) {
    const dt = Math.min(0.1, (now - last) / 1000) * S.speed; last = now;
    if (!S.active || S.phase === "idle") return;
    S.pt += dt;
    const a = ACTS[S.cur], fly = D.fly / (1 - Math.min(0.75, a.maxDel));
    if (S.phase === "intro" && S.pt >= D.intro) { stepCard(a.s, false); S.phase = "cam"; S.pt = 0; camTo(a.f, a.d, D.cam); }
    else if (S.phase === "cam" && S.pt >= D.cam) { S.phase = "fly"; S.pt = 0; }
    else if (S.phase === "fly") { V.setMove(S.cur, Math.min(1, S.pt / fly), 0); if (S.pt >= fly) { S.phase = "snap"; S.pt = 0; } }
    else if (S.phase === "snap") { V.setMove(S.cur, 1, Math.min(1, S.pt / D.snap)); if (S.pt >= D.snap) { S.phase = "hold"; S.pt = 0; } }
    else if (S.phase === "hold" && S.pt >= D.hold) {
      if (S.playing && S.cur < N - 1) show(S.cur + 1, true);
      else { S.phase = "idle"; if (S.cur >= N - 1) pause(); }
    }
  }
  V.onFrame(frame);
  function play() {                                               // from a move you jumped to: play it; after a played move: the next one
    S.playing = true;
    if (S.phase === "idle") show(S.fresh || S.cur >= N - 1 ? S.cur : S.cur + 1, true);
    bar();
  }
  function pause() { S.playing = false; bar(); }
  const toggle = () => (S.playing ? pause() : play());
  const next = () => { if (S.cur < N - 1) show(S.cur + 1, true); };
  const prev = () => show(S.cur - 1, true);
  function nextStep() { const s = ACTS[S.cur].s, n = STEPS.findIndex((st, k) => k > s && st.na); if (n >= 0) show(firstOf(n), true); }
  function prevStep() {
    const s = ACTS[S.cur].s;
    if (S.cur > firstOf(s)) return show(firstOf(s), true);
    for (let k = s - 1; k >= 0; k--) if (STEPS[k].na) return show(firstOf(k), true);
  }

  // ---------------------------------------------------------------- what the view says
  function stepCard(s, on) {
    const el = $("#stepcard"), st = STEPS[s];
    if (on) {
      const corner = ACTS.slice(st.a0, st.a0 + st.na).some(a => a.r);
      el.innerHTML = `<div class="k1">Step ${s + 1} of ${STEPS.filter(x => x.na).length} · ${esc(STAGE_SHORT[st.stage] || "Stage " + st.stage)}</div>
        <h1>${esc(st.title)}</h1><p>${esc(st.text)}</p>
        <div class="m">${plural(st.na, "move")} · ${plural(PIECES.filter(pc => pc.step === s).length, "piece")}${corner ? " · shown at one place first, then repeated" : ""}</div>`;
    }
    el.classList.toggle("on", !!on);
  }
  function caption(a) {
    const el = $("#actcard"), main = PARTS[(a.p.find(([pi]) => !PARTS[pi].isSub) || a.p[0])[0]];
    const sub = a.x && a.x.length ? `<span class="mute small">with ${esc(a.x.join(", "))}</span>` : "";
    el.innerHTML = `<div class="l1">${verbHTML(a)}<span class="nmv">${esc(a.n)}${a.k > 1 && !a.r ? ` <span class="mute">×${a.k}</span>` : ""}</span>${sub}
        ${a.j.length ? `<span class="jn">→ joins ${esc(a.j.join(", "))}</span>` : ""}</div>
      ${a.t ? `<div class="tx">“${esc(a.t)}”</div>` : ""}
      <div class="l3">${a.r ? "" : `<span class="k ${main.kind}">${KIND[main.kind]}</span><span>${esc(fileShort(main))}</span>`}
        ${a.jt >= 0 ? `<span class="jt">${esc(JOINTS[a.jt].type)}</span>` : ""}
        ${a.r ? "" : `<a class="plink" data-study="${main.i}">study this part ›</a>`}</div>`;
    el.classList.add("on");
    const sl = el.querySelector("[data-study]"); if (sl) sl.onclick = () => App.go("study", PARTS[+sl.dataset.study].file);
  }
  function bar() {
    const a = ACTS[S.cur], st = STEPS[a.s];
    $("#plPlay").textContent = S.playing ? "❚❚ Pause" : "▶ Play";
    $("#plPos").innerHTML = `<b>Step ${a.s + 1}</b> · move ${S.cur - st.a0 + 1} of ${st.na} <span style="opacity:.6">(${S.cur + 1}/${N})</span>`;
    const r = $("#plRange"); r.max = N - 1; r.value = S.cur;
  }
  function wire() {
    $("#plPlay").onclick = toggle; $("#plNext").onclick = () => { pause(); next(); }; $("#plPrev").onclick = () => { pause(); prev(); };
    $("#plNextStep").onclick = () => { pause(); nextStep(); }; $("#plPrevStep").onclick = () => { pause(); prevStep(); };
    $("#plRange").oninput = e => { pause(); show(+e.target.value, false); };
    $("#plSpeed").onchange = e => { S.speed = +e.target.value; };
    $("#plFollow").onchange = e => { S.follow = e.target.checked; };
    $("#plRest").onchange = e => { V.bld.rest = e.target.checked; };
  }
  wire();
  return {
    get cur() { return S.cur; }, get playing() { return S.playing; },
    enter(i) {
      S.active = true; V.setBuild(true); $("#player").classList.add("on");
      show(i ?? Store.s.build.move ?? 0, false);
    },
    leave() { S.active = false; pause(); S.phase = "idle"; V.setBuild(false); $("#player").classList.remove("on"); $("#actcard").classList.remove("on"); stepCard(0, false); },
    show, play, pause, toggle, next, prev, nextStep, prevStep, onChange: f => { onChange = f; },
  };
})();
