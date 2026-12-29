

import * as T from "three";
import * as P from "./viaggio-shader.js";
const BIANCO = [.93, .94, .97], GRIGIO = [.56, .576, .608];      




const POSE = [[-.50, .62, -.42], [.50, -.60, .28], [-.80, .22, .55], [.34, .50, .16], [-.30, -.72, -.62]];      

const ARRIVO = [[.96, .50, .40, 30, 0], [.09, .20, .22, 62, 3], [.90, .80, .16, 84, 1], [.17, .60, .09, 118, 2], [.80, .10, .07, 130, 4]];      
const SOSTE = [      
  [[.27, .15, .32, 48, 1], [.38, .36, .08, 104, 0], [.80, .95, .12, 78, 2]], [[.92, .24, .50, 30, 0], [.70, .14, .15, 68, 2], [.66, .40, .06, 116, 3]], [[.24, .22, .26, 54, 4], [.40, .10, .10, 96, 1], [.72, .95, .07, 112, 0]],
  [[.86, .18, .36, 42, 0], [.95, .46, .13, 84, 1], [.68, .30, .07, 112, 2]], [[.28, .12, .34, 46, 3], [.37, .38, .065, 118, 0], [.85, .95, .14, 72, 4]], [[.90, .26, .46, 34, 2], [.69, .12, .08, 110, 1], [.74, .42, .10, 92, 0]],
  [[.36, .30, .42, 40, 0], [.74, .66, .24, 62, 3], [.60, .20, .09, 104, 1], [.90, .22, .30, 48, 4]],
  [[.24, .26, .48, 30, 1], [.80, .70, .40, 38, 0], [.68, .22, .22, 66, 3], [.36, .68, .13, 92, 2], [.93, .30, .15, 84, 4]] ];      

const ZONE = { "0": [], "1": [[0, .36, .09, .64], [.46, .10, .94, .84], [.16, .54, .50, .88, 165]], "-1": [[0, .36, .09, .64], [.08, .10, .56, .84], [.52, .54, .86, .88, 165]] }, ZONE_T = [[0, .34, 1, .92]], PAD = .04;
const ARRIVO_T = [[.84, .74, .13, 56, 1], [.16, .70, .07, 96, 0], [.52, .78, .04, 130, 2]], SOSTE_T = [[.84, .20, .22, 38, 1], [.74, .62, .055, 110, 2]];      

export function geoCroce(quali) { const pos = [], dopo = [], lato = [], idx = [], A = new T.Vector3(), B = new T.Vector3(), p = new T.Vector3(), d = new T.Vector3(), L = .13, DA = .15, A_ = 1.06;      
  function spigolo(a, b, PZ) { A.fromArray(a); B.fromArray(b); d.subVectors(B, A).divideScalar(PZ); for (let i = 0; i <= PZ; i++) { p.copy(A).addScaledVector(d, i); const n = pos.length / 3; [-1, 1].forEach(s => { pos.push(p.x, p.y, p.z); dopo.push(p.x + d.x, p.y + d.y, p.z + d.z); lato.push(s); }); if (i < PZ) idx.push(n, n + 1, n + 2, n + 1, n + 3, n + 2); } }
  quali.forEach(([x, y]) => { const q = (r, l, z) => [x * r + y * l, y * r - x * l, z], S = [[-L, -L], [L, -L], [L, L], [-L, L]];
    S.forEach(([l, z], i) => { const [m, w] = S[(i + 1) % 4]; spigolo(q(DA, l, z), q(DA, m, w), 4); spigolo(q(DA, l, z), q(A_, l, z), 14); spigolo(q(A_, l, z), q(A_, m, w), 4); }); });
  const g = new T.BufferGeometry(); [["position", pos, 3], ["aDopo", dopo, 3], ["aLato", lato, 1]].forEach(([n, a, k]) => g.setAttribute(n, new T.Float32BufferAttribute(a, k))); g.setIndex(idx); return g; }
export function creaCroci({ scena, comuni, premolt, via, LUNGA, giri, viste, pista, telefono, caso, gauss, moto, varco, spesso }) {
  
  const g = geoCroce([[0, 1], [1, 0], [0, -1], [-1, 0]]), A = new T.Vector3(), B = new T.Vector3(), d = new T.Vector3();
  const quieto = { value: new T.Vector4() }, calma = { value: 0 }, nebbia = { value: .04 }, da = { value: 60 }, croci = [{ c: varco.centro, m: varco.S * 1.06, ferma: true }], su = new T.Vector3(0, 1, 0), v = new T.Vector3(), t = new T.Vector3(), w = new T.Vector3(), E = new T.Euler(), Q = new T.Quaternion(), M = new T.Matrix4();
  function croce(c, m, q, posa) { const o = new T.Mesh(g, new T.ShaderMaterial({ ...premolt, depthTest: true, side: T.DoubleSide, vertexShader: P.CROCE_V, fragmentShader: P.CROCE_F, uniforms: { ...comuni, uSpesso: spesso, uNebbia: nebbia, uDa: da, uForza: { value: 1 } } }));
    o.position.copy(c); o.quaternion.copy(q); o.scale.setScalar(m); o.frustumCulled = false; o.renderOrder = 2; scena.add(o); croci.push({ o, q: q.clone(), c: o.position, m, gira: (croci.length % 2 ? 1 : -1) * (.22 + caso() * .12), fase: caso() * 6, asse: new T.Vector3(gauss() * .5, 1, gauss() * .5).normalize() }); }
  
  const alto = c => Math.tan(c.fov * Math.PI / 360), nelMondo = (c, x, y, z, e) => e.set((x * 2 - 1) * alto(c) * c.aspect * z, (1 - y * 2) * alto(c) * z, -z).applyMatrix4(c.matrixWorld);
  const libera = (c, m) => pista.every(q => q.distanceTo(c) > m * 1.06 + 5) && croci.every(k => k.c.distanceTo(c) > (k.m + m) * 1.15);
  
  const sgombra = (c, p, m, z) => { const inv = c.matrixWorldInverse, a = alto(c) * 2, f = m * 2 / (z * a); A.copy(p).applyMatrix4(inv).divideScalar(z * a); return croci.every(k => { B.copy(k.c).applyMatrix4(inv); const q = -B.z; if (q < 2 || q > 105) return true; B.divideScalar(q * a); return Math.hypot(A.x - B.x, A.y - B.y) > f * .5 + k.m / (q * a) + .06; }); };
  const aria = (p, m, solo, max = 175) => viste.every((c, i) => { if (!i || (solo && i !== solo)) return true; A.copy(p).applyMatrix4(c.matrixWorldInverse); const z = -A.z, a = alto(c) * 2; if (z < 2 || z > Math.max(max, 165)) return true; const x = A.x / (z * a), y = -A.y / (z * a), R = m * .95 / (z * a) + PAD;
    return (telefono ? ZONE_T : ZONE[c.lato]).every(([x0, y0, x1, y1, lungi]) => { if (z > (lungi || max)) return true; const dx_ = Math.max((x0 - .5) * c.aspect - x, 0, x - (x1 - .5) * c.aspect), dy = Math.max(y0 - .5 - y, 0, y - (y1 - .5)); return Math.hypot(dx_, dy) > R; }); });
  const PROVE = [[0, 0], [.05, 0], [-.05, 0], [0, -.07], [0, .07], [.10, -.05], [-.10, -.05]].flatMap(([a, b]) => [1, 1.12, .88, 1.26, .78, 1.45, .68, 1.7].map(k => [k, a, b]));      
  const strette = []; function metti(c, [x, y, f, z, posa], n) { for (const [k, dx, dy] of PROVE) { const m = f * z * k * alto(c) * 1.22; nelMondo(c, x + dx, y + dy, z * k, v); if (!libera(v, m) || !sgombra(c, v, m, z * k)) continue; const i = viste.indexOf(c); if (!aria(v, m, i) || !aria(v, m, 0, i ? 105 : 80)) continue; croce(v, m, Q.copy(c.quaternion).multiply(new T.Quaternion().setFromEuler(E.set(...POSE[posa]))), posa); return; } strette.push(n); }
  
  const inquadra = (c, i) => (telefono ? (i ? SOSTE_T : ARRIVO_T) : i ? SOSTE[i - 1] : ARRIVO).forEach((r, j) => metti(c, r, i + "." + j)); inquadra(viste[0], 0);
  
  giri.forEach((s, i) => { via(s / LUNGA, v); via((s + 8) / LUNGA, t).sub(v).normalize(); w.copy(v).sub(via((s - 8) / LUNGA, d)).normalize(); const verso = w.x * t.z - w.z * t.x > 0 ? 1 : -1, m = telefono ? 6 : [9, 11, 7][i % 3], base = [17, 20, 15.5][i % 3]; w.crossVectors(t, su).normalize(); let c = null;
    for (let k = 0; k < 84; k++) { const lato = k % 12 < 6 ? verso : -verso, p1 = v.clone().addScaledVector(w, lato * (base + Math.floor(k / 12) * 2)).addScaledVector(su, 1.4 + [0, 5, -6, 10, -11, 15][k % 6]); if (!libera(p1, m)) continue; if (aria(p1, m, 0, 105)) { c = p1; break; } }
    if (c) croce(c, m, Q.setFromRotationMatrix(M.lookAt(via((s - 24) / LUNGA, t), c, su)).multiply(new T.Quaternion().setFromEuler(E.set(...POSE[i % 5]))), i % 5); });
  viste.forEach((c, i) => { if (i) inquadra(c, i); });

  
  const l = [], av = via(.02, new T.Vector3()).clone().sub(via(0, v)).setY(0).normalize(), tinta = () => { const k = .4 + caso() * .4; return (caso() < .5 ? GRIGIO : BIANCO).map(x => x * k); };
  for (let i = 0; i < (telefono ? 1400 : 3800); i++) { const u = caso() * 1.3 - .25; via(Math.min(1, Math.max(0, u)), v); if (u < 0) v.addScaledVector(av, u * LUNGA); const a = caso() * 6.283, r = 4 + Math.pow(caso(), .6) * 50; l.push({ p: [v.x + Math.cos(a) * r, v.y + Math.sin(a) * r * .8, v.z + gauss() * 10], c: tinta(), g: .06 + Math.pow(caso(), 6) * .2, k: 0 }); }
  
  const centri = [], stella = largo => { if (centri.some(c => c.distanceTo(w) < 6) || pista.some(q => q.distanceTo(w) < 4)) return; centri.push(w.clone()); const g = .32 + caso() * .26; l.push({ p: [w.x, w.y, w.z], c: [g, g * 1.03, g * 1.1], g: largo * (.2 + Math.pow(caso(), 2.2) * .8), k: 1 }); };
  viste.forEach((c, i) => { const [X, Y] = telefono ? (i ? [3, 5] : [5, 9]) : i ? [8, 5] : [13, 8]; for (let a = 0; a < X * Y; a++) { const z = 24 + Math.pow(caso(), .8) * 78; nelMondo(c, .1 + .9 * (a % X + .08 + caso() * .84) / X, (Math.floor(a / X) + .08 + caso() * .84) / Y, z, w); stella(z * .013 + .25); } });
  for (let n = 0; n < (telefono ? 160 : 420); n++) { via(caso(), v); const a = caso() * 6.283, r = 9 + caso() * 55; w.set(v.x + Math.cos(a) * r, v.y + Math.sin(a) * r * .72, v.z + gauss() * 14); stella(.8); }
  const n = l.length, F = (k, f) => new T.BufferAttribute(Float32Array.from({ length: n * k }, (_, i) => f(l[Math.floor(i / k)], i % k)), k), G = new T.BufferGeometry(); G.setAttribute("position", F(3, (s, i) => s.p[i])); G.setAttribute("aColore", F(3, (s, i) => s.c[i])); G.setAttribute("aGrande", F(1, s => s.g)); G.setAttribute("aCaso", F(1, () => caso())); G.setAttribute("aTipo", F(1, s => s.k));
  const piccole = new T.Points(G, new T.ShaderMaterial({ ...premolt, depthTest: true, blendDst: T.OneFactor, vertexShader: P.STELLE_V, fragmentShader: P.STELLE_F, uniforms: { ...comuni, uScala: { value: 1 }, uMax: { value: 40 }, uPunto: { value: 1.6 }, uNebbia: { value: .0055 }, uApri: { value: 0 }, uSpinta: { value: 1 }, tMoto: { value: moto }, uQuieto: quieto, uCalma: calma } })); piccole.frustumCulled = false; piccole.renderOrder = 2; scena.add(piccole);

  const q = new T.Quaternion();
  
  
  function passo(ora) { croci.forEach(c => { if (c.ferma) return; c.o.quaternion.copy(c.q).multiply(q.setFromAxisAngle(c.asse, Math.sin(ora * .16 + c.fase) * c.gira)); }); }
  return { passo, piccole, nebbia, da, spesso, quante: croci.length, strette, croci };
}
