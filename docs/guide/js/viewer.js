// Farm Rover V3 study guide: the 3D view (WebGL 1, no libraries). One canvas, two viewports: a part on its own, and the rover.
// Build mode hides every piece whose assembly move is still to come; the move being played is drawn separately so its pieces
// can fly in from where they start (each piece has its own start offset and delay), and what it joins is tinted blue.
"use strict";
const V = (() => {
  const cv = $("#cv"), gl = cv.getContext("webgl", {antialias: true});
  if (!gl) { $("#view").insertAdjacentHTML("beforeend", `<div class="empty">This browser cannot show 3D (WebGL is off).</div>`); }
  const VS = `attribute vec3 p;attribute vec3 n;attribute vec3 c;attribute float r;attribute vec3 o;attribute float d;
uniform mat4 mvp;uniform mat4 mv;uniform vec3 col;uniform float useCol;uniform float uBuild;uniform float uCur;uniform float uRest;uniform float uFade;
uniform float uOv;uniform float uT;uniform float uGlow;varying vec3 vn;varying vec3 vp;varying vec3 vc;varying float vHide;
void main(){vec3 b=mix(c,col,useCol);vec3 q=p;vHide=0.;
 if(uOv>.5){float t=clamp((uT-d)/max(1.-d,.001),0.,1.);t=t<.5?4.*t*t*t:1.-pow(-2.*t+2.,3.)/2.;q=p+o*(1.-t);
  b=mix(b,vec3(1.,.52,.1),.82*(1.-uGlow)*(1.-useCol));}
 else if(uBuild>.5){if(r>uCur-.5){vHide=1.-uRest;b=mix(b,vec3(.9,.91,.93),.86);}}
 else{b=mix(b,vec3(.86,.87,.89),uFade);}
 vc=b;vn=mat3(mv)*n;vp=(mv*vec4(q,1.)).xyz;gl_Position=mvp*vec4(q,1.);}`;
  const FS = `precision mediump float;varying vec3 vn;varying vec3 vp;varying vec3 vc;varying float vHide;uniform float flat_;uniform float alpha;
void main(){if(vHide>.5)discard;vec3 N=normalize(vn);if(!gl_FrontFacing)N=-N;vec3 L1=normalize(vec3(.5,.8,.9)),L2=normalize(vec3(-.7,-.2,.4));
float dd=max(dot(N,L1),0.)*.75+max(dot(N,L2),0.)*.3+.28;vec3 V=normalize(-vp);float sp=pow(max(dot(reflect(-L1,N),V),0.),24.)*.25;
gl_FragColor=vec4(mix(vc*dd+sp,vc,flat_),alpha);}`;
  const PVS = `attribute vec3 p;attribute vec3 c;attribute float r;uniform mat4 mvp;uniform float uBuild;uniform float uCur;uniform float uRest;
varying vec3 vc;varying float vHide;void main(){vc=c;vHide=(uBuild>.5&&r>uCur-.5&&uRest<.5)?1.:0.;gl_Position=mvp*vec4(p,1.);}`;
  const PFS = `precision highp float;varying vec3 vc;varying float vHide;void main(){if(vHide>.5)discard;gl_FragColor=vec4(vc,1.);}`;
  function prog(vs, fs) {
    const p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
      gl.attachShader(p, sh);
    }
    gl.linkProgram(p); return p;
  }
  const PR = prog(VS, FS), PK = prog(PVS, PFS);
  const A = {}, U = {}, KA = {}, KU = {};
  for (const n of ["p", "n", "c", "r", "o", "d"]) A[n] = gl.getAttribLocation(PR, n);
  for (const n of ["mvp", "mv", "col", "useCol", "flat_", "alpha", "uBuild", "uCur", "uRest", "uFade", "uOv", "uT", "uGlow"]) U[n] = gl.getUniformLocation(PR, n);
  for (const n of ["p", "c", "r"]) KA[n] = gl.getAttribLocation(PK, n);
  for (const n of ["mvp", "uBuild", "uCur", "uRest"]) KU[n] = gl.getUniformLocation(PK, n);
  function buf(data, size) { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); return {b, n: data.length / size, size}; }
  function setbuf(o, data) { gl.bindBuffer(gl.ARRAY_BUFFER, o.b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW); o.n = data.length / o.size; }
  function attr(l, o) { if (l < 0) return; gl.bindBuffer(gl.ARRAY_BUFFER, o.b); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, o.size, gl.FLOAT, false, 0, 0); }
  function konst(l, x, y, z) { if (l < 0) return; gl.disableVertexAttribArray(l); gl.vertexAttrib4f(l, x || 0, y || 0, z || 0, 1); }

  // ---------------------------------------------------------------- shapes
  const GEO = new Map();
  function geoOf(p) {
    let g = GEO.get(p); if (g) return g;
    const v = p.geo.v, t = p.geo.t, P = new Float32Array(v.length);
    for (let i = 0; i < v.length; i++) P[i] = v[i] / 10;
    const N = new Float32Array(t.length);
    for (let f = 0; f < t.length; f += 3) {
      const a = t[f] * 3, b = t[f + 1] * 3, c = t[f + 2] * 3;
      const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], wx = P[c] - P[a], wy = P[c + 1] - P[a + 1], wz = P[c + 2] - P[a + 2];
      const nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx, L = Math.hypot(nx, ny, nz) || 1;
      N[f] = nx / L; N[f + 1] = ny / L; N[f + 2] = nz / L;
    }
    g = {P, t, N}; GEO.set(p, g); return g;
  }
  const xp = (M, x, y, z) => [M[0] * x + M[1] * y + M[2] * z + M[9], M[3] * x + M[4] * y + M[5] * z + M[10], M[6] * x + M[7] * y + M[8] * z + M[11]];
  const xr = (M, x, y, z) => [M[0] * x + M[1] * y + M[2] * z, M[3] * x + M[4] * y + M[5] * z, M[6] * x + M[7] * y + M[8] * z];

  // ---------------------------------------------------------------- the rover: every piece in place
  const RANGE = [], BOX = [], CPU = {}, Rb = {};
  (function buildRover() {
    let T = 0;
    for (const p of PARTS) T += p.geo.t.length * p.inst.length;
    const pos = new Float32Array(T * 3), nor = new Float32Array(T * 3), col = new Float32Array(T * 3), ids = new Float32Array(T * 3), rank = new Float32Array(T);
    let k = 0;
    const LO = [1e9, 1e9, 1e9], HI = [-1e9, -1e9, -1e9];
    for (const pc of PIECES) {
      const p = PARTS[pc.pi], M = p.inst[pc.ii][1], g = geoOf(p), k0 = k, lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
      for (let f = 0; f < g.t.length; f += 3) {
        const n = xr(M, g.N[f], g.N[f + 1], g.N[f + 2]);
        for (let j = 0; j < 3; j++) {
          const s = g.t[f + j] * 3, q = xp(M, g.P[s], g.P[s + 1], g.P[s + 2]);
          for (let a = 0; a < 3; a++) { pos[k + a] = q[a]; nor[k + a] = n[a]; if (q[a] < lo[a]) lo[a] = q[a]; if (q[a] > hi[a]) hi[a] = q[a]; }
          k += 3;
        }
      }
      const id = pc.g + 1, ic = [(id & 255) / 255, ((id >> 8) & 255) / 255, 0];
      for (let j = k0; j < k; j += 3) { col.set(p.color, j); ids.set(ic, j); rank[j / 3] = pc.rank; }
      RANGE[pc.g] = [k0 / 3, (k - k0) / 3]; BOX[pc.g] = [lo, hi];
      for (let a = 0; a < 3; a++) { LO[a] = Math.min(LO[a], lo[a]); HI[a] = Math.max(HI[a], hi[a]); }
    }
    Object.assign(CPU, {pos, nor, col, base: col.slice()});
    Object.assign(Rb, {pos: buf(pos, 3), nor: buf(nor, 3), col: buf(col, 3), ids: buf(ids, 3), rank: buf(rank, 1), lo: LO, hi: HI, n: T});
    const G = [], s = 250;
    for (let x = Math.floor(LO[0] / s) * s - s; x <= HI[0] + s; x += s) G.push(x, LO[1] - s, 0, x, HI[1] + s, 0);
    for (let y = Math.floor(LO[1] / s) * s - s; y <= HI[1] + s; y += s) G.push(LO[0] - s, y, 0, HI[0] + s, y, 0);
    Rb.grid = buf(new Float32Array(G), 3);
  })();
  function unionBox(gs) {
    const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
    for (const g of gs) for (let a = 0; a < 3; a++) { lo[a] = Math.min(lo[a], BOX[g][0][a]); hi[a] = Math.max(hi[a], BOX[g][1][a]); }
    return gs.length ? [lo, hi] : [Rb.lo, Rb.hi];
  }
  // pieces drawn again on top: in orange (selected) or blue (what the move joins)
  function pairsBuf(pairs, into) {
    let n = 0; for (const [pi, ii] of pairs) n += RANGE[PIECE[pi][ii]][1];
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3); let k = 0;
    for (const [pi, ii] of pairs) { const [s, c] = RANGE[PIECE[pi][ii]]; pos.set(CPU.pos.subarray(s * 3, (s + c) * 3), k * 3); nor.set(CPU.nor.subarray(s * 3, (s + c) * 3), k * 3); k += c; }
    setbuf(into.pos, pos); setbuf(into.nor, nor); into.n = n;
  }
  const empty = () => ({pos: buf(new Float32Array(3), 3), nor: buf(new Float32Array(3), 3), n: 0});
  const HI = empty(), JN = empty();
  let hiPairs = [];
  // the move being played
  const OV = {pos: buf(new Float32Array(3), 3), nor: buf(new Float32Array(3), 3), col: buf(new Float32Array(3), 3), off: buf(new Float32Array(3), 3),
    del: buf(new Float32Array(1), 1), n: 0, move: -1};
  function buildOverlay(i) {
    if (OV.move === i) return;
    OV.move = i;
    const a = ACTS[i]; if (!a) { OV.n = 0; return; }
    let n = 0; for (const [pi, ii] of a.p) n += RANGE[PIECE[pi][ii]][1];
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 3), off = new Float32Array(n * 3), del = new Float32Array(n);
    let k = 0;
    for (const [pi, ii] of a.p) {
      const pc = pieceOf(pi, ii), [s, c] = RANGE[pc.g];
      pos.set(CPU.pos.subarray(s * 3, (s + c) * 3), k * 3); nor.set(CPU.nor.subarray(s * 3, (s + c) * 3), k * 3); col.set(CPU.col.subarray(s * 3, (s + c) * 3), k * 3);
      for (let v = k; v < k + c; v++) { off[v * 3] = pc.off[0]; off[v * 3 + 1] = pc.off[1]; off[v * 3 + 2] = pc.off[2]; del[v] = pc.del; }
      k += c;
    }
    setbuf(OV.pos, pos); setbuf(OV.nor, nor); setbuf(OV.col, col); setbuf(OV.off, off); setbuf(OV.del, del); OV.n = n;
  }

  // ---------------------------------------------------------------- one part on its own: faces, sharp edges, size grid
  const B = {tri: buf(new Float32Array(3), 3), trin: buf(new Float32Array(3), 3), edge: buf(new Float32Array(3), 3), grid: buf(new Float32Array(3), 3)};
  let model = null;
  function showPart(p) {
    if (!p) { model = null; return; }
    if (model && model.p === p) return;
    const g = geoOf(p), t = g.t, tri = new Float32Array(t.length * 3), nrm = new Float32Array(t.length * 3);
    let k = 0;
    for (let f = 0; f < t.length; f += 3) for (let j = 0; j < 3; j++) {
      const s = t[f + j] * 3; tri[k] = g.P[s]; tri[k + 1] = g.P[s + 1]; tri[k + 2] = g.P[s + 2]; nrm[k] = g.N[f]; nrm[k + 1] = g.N[f + 1]; nrm[k + 2] = g.N[f + 2]; k += 3;
    }
    const v = p.geo.v, nv = v.length / 3, id = new Map(), vid = new Int32Array(nv);
    for (let i = 0; i < nv; i++) { const kk = v[i * 3] + "," + v[i * 3 + 1] + "," + v[i * 3 + 2]; if (!id.has(kk)) id.set(kk, id.size); vid[i] = id.get(kk); }
    const em = new Map();
    for (let f = 0; f < t.length; f += 3) for (let j = 0; j < 3; j++) {
      const a = t[f + j], b = t[f + (j + 1) % 3], ka = vid[a], kb = vid[b], ek = ka < kb ? ka + "_" + kb : kb + "_" + ka;
      const e = em.get(ek); if (e) e.f.push(f); else em.set(ek, {a, b, f: [f]});
    }
    const E = [], P = g.P, N = g.N;
    for (const e of em.values()) {
      let sharp = e.f.length !== 2;
      if (!sharp) { const [f1, f2] = e.f; sharp = N[f1] * N[f2] + N[f1 + 1] * N[f2 + 1] + N[f1 + 2] * N[f2 + 2] < 0.906; }
      if (sharp) E.push(P[e.a * 3], P[e.a * 3 + 1], P[e.a * 3 + 2], P[e.b * 3], P[e.b * 3 + 1], P[e.b * 3 + 2]);
    }
    setbuf(B.tri, tri); setbuf(B.trin, nrm); setbuf(B.edge, new Float32Array(E));
    const s = p.geo.size, Rg = Math.max(s[0], s[1]) * 0.75 + 20, z0 = -s[2] / 2 - 0.5, step = Rg > 600 ? 100 : Rg > 150 ? 50 : 10, G = [];
    for (let x = -Math.ceil(Rg / step) * step; x <= Rg; x += step) G.push(x, -Rg, z0, x, Rg, z0, -Rg, x, z0, Rg, x, z0);
    setbuf(B.grid, new Float32Array(G));
    model = {p, size: s, color: p.color, step};
    view.part.t = [0, 0, 0]; view.part.dist = Math.hypot(...s) * 1.35 + 20;
  }

  // ---------------------------------------------------------------- views and cameras
  const view = {mode: "both", kind: "study", spin: false, edges: true, grid: true, ghost: true,
    part: {yaw: -0.7, pitch: 0.45, dist: 500, t: [0, 0, 0]}, rover: {yaw: -0.75, pitch: 0.42, dist: 4000, t: [0, 0, 0]}};
  const bld = {on: false, cur: 0, rest: false};
  const mv = {i: -1, T: 1, glow: 1};
  function layout() {
    const W = cv.clientWidth, H = cv.clientHeight;
    if (view.mode === "part" && model) return {part: [0, 0, W, H]};
    if (view.mode === "rover" || !model) return {rover: [0, 0, W, H]};
    if (view.kind === "build") {                                   // the build: the part on its own in a small window over the rover
      const w = Math.round(clamp(W * 0.26, 150, 280)), h = Math.round(w * 0.78);
      return {rover: [0, 0, W, H], part: [10, 48, w, h], inset: true};
    }
    const f = 0.42;
    return W > H * 1.2 ? {part: [0, 0, W * f, H], rover: [W * f, 0, W * (1 - f), H]} : {part: [0, 0, W, H * f * 0.85], rover: [0, H * f * 0.85, W, H * (1 - f * 0.85)]};
  }
  function mul(a, b) { const r = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; r[i * 4 + j] = s; } return r; }
  function persp(f, a, n, fa) { const t = 1 / Math.tan(f / 2); return new Float32Array([t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (fa + n) / (n - fa), -1, 0, 0, 2 * fa * n / (n - fa), 0]); }
  function camera(vs) {
    const cy = Math.cos(vs.yaw), sy = Math.sin(vs.yaw), cp = Math.cos(vs.pitch), sp = Math.sin(vs.pitch);
    const z = [cp * sy, -cp * cy, sp], eye = vs.t.map((t, i) => t + z[i] * vs.dist);
    let x = [-z[1], z[0], 0], L = Math.hypot(...x); if (L < 1e-6) { x = [1, 0, 0]; L = 1; } x = x.map(v => v / L);
    const y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]];
    const d = k => -(k[0] * eye[0] + k[1] * eye[1] + k[2] * eye[2]);
    return {m: new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, d(x), d(y), d(z), 1]), x, y, z};
  }
  function setup(vs, rect, dpr, H) {
    const [x, y, w, h] = rect.map(v => Math.round(v * dpr));
    gl.viewport(x, H - y - h, w, h); gl.scissor(x, H - y - h, w, h);
    const cam = camera(vs);
    return {mvp: mul(persp(0.75, w / Math.max(h, 1), vs.dist / 200, vs.dist * 20), cam.m), mv: cam.m};
  }
  // where to look from so a part coming in along d moves across the screen, from its side and a little above
  function viewFor(d, vs) {
    const cp = Math.cos(vs.pitch), cur = [cp * Math.sin(vs.yaw), -cp * Math.cos(vs.yaw), Math.sin(vs.pitch)];
    if (Math.abs(cur[0] * d[0] + cur[1] * d[1] + cur[2] * d[2]) < 0.55 && vs.pitch > 0.12 && vs.pitch < 1.15) return [vs.yaw, vs.pitch];
    let h = [-d[1], d[0]], L = Math.hypot(h[0], h[1]);
    if (L < 0.25) { h = [cur[0], cur[1]]; L = Math.hypot(h[0], h[1]) || 1; }
    h = [h[0] / L, h[1] / L]; if (h[0] * cur[0] + h[1] * cur[1] < 0) h = [-h[0], -h[1]];
    const e = [h[0] * 0.85 + d[0] * 0.4, h[1] * 0.85 + d[1] * 0.4, 0.45 + d[2] * 0.4], n = Math.hypot(...e);
    return [Math.atan2(e[0] / n, -e[1] / n), Math.asin(clamp(e[2] / n, 0.15, 0.95))];
  }
  function boxTarget(box, dir) {
    const [lo, hi] = box, t = [0, 1, 2].map(a => (lo[a] + hi[a]) / 2), r = Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 2;
    const L = layout().rover || [0, 0, cv.clientWidth, cv.clientHeight], asp = L[2] > 20 && L[3] > 20 ? L[2] / L[3] : 1.5;
    const dist = Math.max(r / Math.tan(0.375) / Math.min(1, asp) * 1.18, 420);
    const [yaw, pitch] = dir ? viewFor(dir, view.rover) : [view.rover.yaw, view.rover.pitch];
    return {yaw, pitch, dist, t};
  }
  let tween = null;
  function flyTo(tg, sec) {
    const vs = view.rover;
    if (![tg.yaw, tg.pitch, tg.dist, ...tg.t].every(Number.isFinite)) return;
    if (!sec || ![vs.yaw, vs.pitch, vs.dist, ...vs.t].every(Number.isFinite)) { Object.assign(vs, {yaw: tg.yaw, pitch: tg.pitch, dist: tg.dist, t: tg.t.slice()}); tween = null; return; }
    let dy = tg.yaw - vs.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    const a = {yaw: vs.yaw, pitch: vs.pitch, dist: vs.dist, t: vs.t.slice()}, b = {yaw: vs.yaw + dy, pitch: tg.pitch, dist: tg.dist, t: tg.t.slice()};
    const hop = Math.min(1, Math.hypot(b.t[0] - a.t[0], b.t[1] - a.t[1], b.t[2] - a.t[2]) / (a.dist + b.dist));
    tween = {a, b, hop, t0: performance.now(), ms: sec * 1000};
  }
  function tweenStep(now) {
    if (!tween) return;
    const u = Math.min(1, (now - tween.t0) / tween.ms), e = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2, {a, b} = tween, vs = view.rover;
    vs.yaw = a.yaw + (b.yaw - a.yaw) * e; vs.pitch = a.pitch + (b.pitch - a.pitch) * e;
    vs.dist = a.dist * Math.pow(b.dist / a.dist, e) * (1 + 0.7 * tween.hop * Math.sin(Math.PI * e));   // hop out between far places
    vs.t = a.t.map((x, i) => x + (b.t[i] - x) * e);
    if (u >= 1) tween = null;
  }
  const fitRover = (sec = 0) => flyTo(boxTarget([Rb.lo, Rb.hi]), sec);
  function fitPart() { if (model) { view.part.t = [0, 0, 0]; view.part.dist = Math.hypot(...model.size) * 1.35 + 20; } }
  function views(name) {
    const v = {iso: [-0.75, 0.42], front: [Math.PI, 0.05], rear: [0, 0.05], top: [0, Math.PI / 2 - 0.001], side: [-Math.PI / 2, 0.05]}[name];
    view.part.yaw = view.rover.yaw = v[0]; view.part.pitch = view.rover.pitch = v[1]; fitPart(); fitRover(0.5);
  }

  // ---------------------------------------------------------------- drawing
  const ORANGE = [1.0, 0.42, 0.04], BLUE = [0.24, 0.48, 0.92];
  let onFrame = null, onPick = null, labels = {part: "", rover: ""};
  function uni(m, o) {
    gl.uniformMatrix4fv(U.mvp, false, m.mvp); gl.uniformMatrix4fv(U.mv, false, m.mv);
    gl.uniform1f(U.useCol, o.useCol ?? 1); gl.uniform3fv(U.col, o.col || [0, 0, 0]); gl.uniform1f(U.flat_, o.flat ?? 0); gl.uniform1f(U.alpha, o.alpha ?? 1);
    gl.uniform1f(U.uBuild, o.build ? 1 : 0); gl.uniform1f(U.uCur, bld.cur); gl.uniform1f(U.uRest, bld.rest ? 1 : 0); gl.uniform1f(U.uFade, o.fade ?? 0);
    gl.uniform1f(U.uOv, o.ov ? 1 : 0); gl.uniform1f(U.uT, mv.T); gl.uniform1f(U.uGlow, mv.glow);
  }
  function placeLabels(L) {
    const lp = $("#lblPart"), lr = $("#lblRover"), sep = $("#sep");
    lp.style.display = L.part && labels.part ? "" : "none"; lr.style.display = L.rover && labels.rover ? "" : "none";
    if (L.part) { lp.textContent = labels.part; lp.style.left = (L.part[0] + (L.inset ? 4 : 8)) + "px"; lp.style.top = (L.part[1] + L.part[3] - (L.inset ? 28 : 34)) + "px"; lp.style.fontSize = L.inset ? "11px" : ""; }
    if (L.rover) { lr.textContent = labels.rover; lr.style.left = (L.rover[0] + (L.inset ? L.part[2] + 20 : 8)) + "px"; lr.style.top = (L.rover[1] + 44) + "px"; }
    sep.style.display = L.part && L.rover ? "" : "none";
    if (L.part && L.rover) Object.assign(sep.style, L.inset
      ? {left: L.part[0] + "px", top: L.part[1] + "px", width: L.part[2] + "px", height: L.part[3] + "px", background: "transparent", border: "1px solid #b9c1cb", borderRadius: "8px", boxShadow: "0 3px 12px rgba(0,0,0,.15)"}
      : Object.assign({background: "#aab2bd", border: "0", borderRadius: "0", boxShadow: "none"}, L.rover[0] > 0 ? {left: L.rover[0] + "px", top: "0", width: "2px", height: "100%"} : {left: "0", top: L.rover[1] + "px", width: "100%", height: "2px"}));
  }
  // see-through: where something hides these pieces, a pale tint (drawn before the pieces themselves, so they never tint themselves)
  function xray(m, o, n) {
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthFunc(gl.GREATER); gl.depthMask(false);
    uni(m, o); gl.drawArrays(gl.TRIANGLES, 0, n);
    gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.disable(gl.BLEND);
  }
  function overlayPass(m, buffer, color, withXray) {
    konst(A.c, 0, 0, 0); attr(A.p, buffer.pos); attr(A.n, buffer.nor);
    if (withXray) xray(m, {col: color, flat: 0.6, alpha: 0.3}, buffer.n);
    gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-1, -1);
    uni(m, {col: color}); gl.drawArrays(gl.TRIANGLES, 0, buffer.n);
    gl.disable(gl.POLYGON_OFFSET_FILL);
  }
  function draw(now) {
    try { if (onFrame) onFrame(now); } catch (e) { console.error(e); }
    tweenStep(now);
    const dpr = window.devicePixelRatio || 1, w = cv.clientWidth * dpr | 0, h = cv.clientHeight * dpr | 0;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    gl.disable(gl.SCISSOR_TEST); gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.SCISSOR_TEST); gl.useProgram(PR); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    const L = layout(); placeLabels(L);
    if (view.spin) view.part.yaw += 0.006;
    konst(A.r, 0); konst(A.o, 0, 0, 0); konst(A.d, 0);
    const drawPart = () => {
      const m = setup(view.part, L.part, dpr, h);
      if (L.inset) { gl.clearColor(0.965, 0.972, 0.98, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); }
      gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1, 1);
      attr(A.p, B.tri); attr(A.n, B.trin); konst(A.c, 0, 0, 0);
      uni(m, {col: model.color.map(v => Math.min(1, v * 1.1 + 0.05))}); gl.drawArrays(gl.TRIANGLES, 0, B.tri.n);
      gl.disable(gl.POLYGON_OFFSET_FILL); konst(A.n, 0, 0, 1);
      if (view.edges) { attr(A.p, B.edge); uni(m, {col: [0.05, 0.06, 0.08], flat: 1}); gl.drawArrays(gl.LINES, 0, B.edge.n); }
      if (view.grid) { attr(A.p, B.grid); uni(m, {col: [0.62, 0.66, 0.72], flat: 1}); gl.drawArrays(gl.LINES, 0, B.grid.n); }
    };
    if (L.part && model && !L.inset) drawPart();
    if (L.rover) {
      const m = setup(view.rover, L.rover, dpr, h);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      attr(A.p, Rb.pos); attr(A.n, Rb.nor); attr(A.c, Rb.col); attr(A.r, Rb.rank);
      uni(m, {useCol: 0, build: bld.on, fade: !bld.on && view.ghost && HI.n ? 0.7 : 0}); gl.drawArrays(gl.TRIANGLES, 0, Rb.n);
      konst(A.r, 0);
      if (view.grid) { konst(A.n, 0, 0, 1); konst(A.c, 0, 0, 0); attr(A.p, Rb.grid); uni(m, {col: [0.66, 0.7, 0.76], flat: 1}); gl.drawArrays(gl.LINES, 0, Rb.grid.n); }
      if (bld.on && JN.n) overlayPass(m, JN, BLUE, false);
      if (bld.on && OV.n) {                                        // the move: its pieces fly in, see-through where something hides them
        attr(A.p, OV.pos); attr(A.n, OV.nor); attr(A.c, OV.col); attr(A.o, OV.off); attr(A.d, OV.del);
        xray(m, {useCol: 1, col: ORANGE, ov: 1, flat: 0.6, alpha: mv.glow < 1 ? 0.34 : 0.16}, OV.n);
        uni(m, {useCol: 0, ov: 1}); gl.drawArrays(gl.TRIANGLES, 0, OV.n);
        konst(A.o, 0, 0, 0); konst(A.d, 0);
      }
      if (HI.n) overlayPass(m, HI, ORANGE, true);
    }
    if (L.part && model && L.inset) drawPart();
    requestAnimationFrame(draw);
  }

  // ---------------------------------------------------------------- picking: piece numbers drawn as colours off screen
  let fbo = null;
  function pick(cx, cy) {
    const L = layout(); if (!L.rover) return null;
    const dpr = window.devicePixelRatio || 1, W = cv.width, H = cv.height;
    if (!fbo || fbo.w !== W || fbo.h !== H) {
      const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      const rb = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, rb); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, W, H);
      const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rb);
      fbo = {f, w: W, h: H};
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo.f);
    gl.disable(gl.SCISSOR_TEST); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.SCISSOR_TEST); gl.enable(gl.DEPTH_TEST);
    const m = setup(view.rover, L.rover, dpr, H);
    gl.useProgram(PK); gl.uniformMatrix4fv(KU.mvp, false, m.mvp);
    gl.uniform1f(KU.uBuild, bld.on ? 1 : 0); gl.uniform1f(KU.uCur, bld.cur); gl.uniform1f(KU.uRest, bld.rest ? 1 : 0);
    attr(KA.p, Rb.pos); attr(KA.c, Rb.ids); attr(KA.r, Rb.rank); gl.drawArrays(gl.TRIANGLES, 0, Rb.n);
    const S = Math.round(6 * dpr), px = new Uint8Array((2 * S + 1) * (2 * S + 1) * 4);
    gl.readPixels(Math.max(0, Math.round(cx * dpr) - S), Math.max(0, H - Math.round(cy * dpr) - 1 - S), 2 * S + 1, 2 * S + 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.useProgram(PR);
    for (const l of Object.values(KA)) if (l >= 0) gl.disableVertexAttribArray(l);
    let id = 0, best = 1e9;
    for (let j = 0; j <= 2 * S; j++) for (let i = 0; i <= 2 * S; i++) {
      const q = (j * (2 * S + 1) + i) * 4, v = px[q] + (px[q + 1] << 8), d = (i - S) ** 2 + (j - S) ** 2;
      if (v && px[q + 2] === 0 && d < best) { best = d; id = v; }
    }
    return id >= 1 && id <= PIECES.length ? PIECES[id - 1] : null;
  }
  let drag = null;
  function region(e) {
    const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, L = layout();
    for (const k of ["part", "rover"]) if (L[k] && x >= L[k][0] && x < L[k][0] + L[k][2] && y >= L[k][1] && y < L[k][1] + L[k][3]) return {k, x, y};
    return null;
  }
  cv.addEventListener("contextmenu", e => e.preventDefault());
  // mouse: drag turns, right-drag pans, wheel zooms. Touch: one finger turns, two fingers pinch to zoom and drag to pan.
  const pts = new Map(); let pinch = null;
  const two = () => { const [p, q] = [...pts.values()]; return {d: Math.hypot(p.x - q.x, p.y - q.y), x: (p.x + q.x) / 2, y: (p.y + q.y) / 2}; };
  cv.addEventListener("pointerdown", e => {
    const r = region(e); if (!r) return; try { cv.setPointerCapture(e.pointerId); } catch (err) { /* pointer already gone */ }
    pts.set(e.pointerId, {x: e.clientX, y: e.clientY});
    if (pts.size === 2 && drag) { const t = two(); pinch = {k: drag.k, d: t.d, x: t.x, y: t.y}; drag.moved = true; return; }
    drag = {k: r.k, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, cx: r.x, cy: r.y, pan: e.button === 2 || e.shiftKey}; cv.style.cursor = "grabbing";
  });
  function release(e) {
    pts.delete(e.pointerId);
    if (pinch) { if (pts.size < 2) pinch = null; if (pts.size === 1 && drag) { const [p] = [...pts.values()]; drag.x = p.x; drag.y = p.y; } if (pts.size) return; }
    if (e.type === "pointerup" && drag && drag.k === "rover" && !drag.pan && !drag.moved && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 6) { const pc = pick(drag.cx, drag.cy); if (onPick) onPick(pc); }
    if (!pts.size) { drag = null; cv.style.cursor = "grab"; }
  }
  cv.addEventListener("pointerup", release);
  cv.addEventListener("pointercancel", release);
  cv.addEventListener("pointermove", e => {
    if (!drag || !pts.has(e.pointerId)) return;
    pts.set(e.pointerId, {x: e.clientX, y: e.clientY});
    const vs = view[drag.k];
    if (drag.k === "rover") tween = null;
    if (pinch) {
      const t = two(), cam = camera(vs), k = vs.dist * 0.0015, dx = t.x - pinch.x, dy = t.y - pinch.y;
      if (t.d > 10 && pinch.d > 10) vs.dist *= pinch.d / t.d;
      for (let i = 0; i < 3; i++) vs.t[i] += -dx * k * cam.x[i] + dy * k * cam.y[i];
      Object.assign(pinch, t); return;
    }
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY;
    if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) >= 6) drag.moved = true;
    if (drag.pan) { const cam = camera(vs), k = vs.dist * 0.0015; for (let i = 0; i < 3; i++) vs.t[i] += -dx * k * cam.x[i] + dy * k * cam.y[i]; }
    else { vs.yaw -= dx * 0.008; vs.pitch = clamp(vs.pitch + dy * 0.008, -1.55, 1.55); }
  });
  cv.addEventListener("wheel", e => { e.preventDefault(); const r = region(e); if (r) { if (r.k === "rover") tween = null; view[r.k].dist *= Math.exp(e.deltaY * 0.0012); } }, {passive: false});

  // ---------------------------------------------------------------- colours of the rover
  function recolor(fn) {
    const C = CPU.col;
    for (const pc of PIECES) { const c = fn(pc) || PARTS[pc.pi].color, [s, n] = RANGE[pc.g]; for (let v = s; v < s + n; v++) { C[v * 3] = c[0]; C[v * 3 + 1] = c[1]; C[v * 3 + 2] = c[2]; } }
    setbuf(Rb.col, C); OV.move = -1; if (mv.i >= 0) buildOverlay(mv.i);
  }
  function realColors() { CPU.col.set(CPU.base); setbuf(Rb.col, CPU.col); OV.move = -1; if (mv.i >= 0) buildOverlay(mv.i); }

  requestAnimationFrame(draw);
  return {
    view, bld, mv, layout, showPart, get model() { return model; }, fitRover, fitPart, views, flyTo, boxTarget, unionBox, boxOf: g => BOX[g], recolor, realColors,
    highlight(pairs) { hiPairs = pairs || []; pairsBuf(hiPairs, HI); },
    get hiPairs() { return hiPairs; },
    setJoin(pairs) { pairsBuf(pairs || [], JN); },
    setBuild(on) { bld.on = on; if (!on) { OV.n = 0; OV.move = -1; mv.i = -1; JN.n = 0; } },
    setCur(i) { bld.cur = i; },
    setMove(i, T, glow) { mv.i = i; mv.T = T; mv.glow = glow; if (i === null || i < 0) { OV.n = 0; OV.move = -1; mv.i = -1; } else buildOverlay(i); },
    setMode(m) { view.mode = m; $$("[data-m]").forEach(b => b.classList.toggle("on", b.dataset.m === m)); },
    setKind(k) { view.kind = k; },
    label(part, rover) { if (part !== undefined) labels.part = part; if (rover !== undefined) labels.rover = rover; },
    onPick: f => { onPick = f; }, onFrame: f => { onFrame = f; },
    get busy() { return !!tween; },
  };
})();
