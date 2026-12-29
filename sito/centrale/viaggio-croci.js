

import * as T from "three";
import * as P from "./viaggio-shader.js";
const BIANCO = [.93, .94, .97], GRIGIO = [.56, .576, .608], BORDO = [.71, .267, .294];      




const POSE = [[-.50, .62, -.42], [.50, -.60, .28], [-.80, .22, .55], [.34, .50, .16], [-.30, -.72, -.62]];      
const ARRIVO = [[.865, .33, .48, 34, 0], [.315, .74, .34, 56, 1], [.47, .20, .145, 100, 2], [.665, .14, .075, 118, 3], [.63, .83, .20, 76, 4], [.93, .74, .11, 108, 1]];
const STELLINE = [[.254, .40], [.585, .32], [.74, .56], [.45, .55], [.81, .90]];
const SOSTE = [      
  [[.86, .22, .50, 34, 1], [.30, .14, .13, 84, 0], [.76, .50, .08, 100, 2]], [[.92, .40, .44, 38, 0], [.66, .12, .15, 78, 2], [.27, .86, .09, 96, 3]], [[.88, .50, .46, 36, 4], [.60, .09, .10, 94, 1], [.24, .16, .22, 60, 0]],
  [[.80, .17, .46, 36, 0], [.95, .52, .14, 82, 1], [.26, .88, .10, 92, 2]], [[.92, .30, .50, 34, 3], [.70, .18, .10, 96, 0], [.28, .10, .18, 68, 4]], [[.86, .30, .52, 34, 2], [.66, .12, .11, 90, 1], [.27, .87, .16, 70, 0]] ];
const ARRIVO_T = [[.74, .30, .24, 40, 1], [.28, .60, .15, 70, 0], [.80, .60, .08, 104, 2], [.52, .84, .20, 50, 3]], STELLINE_T = [[.80, .46], [.52, .70]], SOSTE_T = [[.82, .22, .20, 42, 1], [.74, .62, .08, 84, 2]];      
export function creaCroci({ scena, comuni, premolt, via, LUNGA, giri, viste, volto, pista, telefono, caso, gauss, moto }) {
  
  const pos = [], dopo = [], lato = [], idx = [], A = new T.Vector3(), B = new T.Vector3(), p = new T.Vector3(), d = new T.Vector3(), L = .13, DA = .15, A_ = 1.06;      
  function spigolo(a, b, PZ) { A.fromArray(a); B.fromArray(b); d.subVectors(B, A).divideScalar(PZ); for (let i = 0; i <= PZ; i++) { p.copy(A).addScaledVector(d, i); const n = pos.length / 3; [-1, 1].forEach(s => { pos.push(p.x, p.y, p.z); dopo.push(p.x + d.x, p.y + d.y, p.z + d.z); lato.push(s); }); if (i < PZ) idx.push(n, n + 1, n + 2, n + 1, n + 3, n + 2); } }
  [[0, 1], [1, 0], [0, -1], [-1, 0]].forEach(([x, y]) => { const q = (r, l, z) => [x * r + y * l, y * r - x * l, z], S = [[-L, -L], [L, -L], [L, L], [-L, L]];
    S.forEach(([l, z], i) => { const [m, w] = S[(i + 1) % 4]; spigolo(q(DA, l, z), q(DA, m, w), 4); spigolo(q(DA, l, z), q(A_, l, z), 14); spigolo(q(A_, l, z), q(A_, m, w), 4); }); });
  const g = new T.BufferGeometry(); [["position", pos, 3], ["aDopo", dopo, 3], ["aLato", lato, 1]].forEach(([n, a, k]) => g.setAttribute(n, new T.Float32BufferAttribute(a, k))); g.setIndex(idx);
  const quieto = { value: new T.Vector4() }, calma = { value: 0 }, nebbia = { value: .04 }, da = { value: 60 }, spesso = { value: 1 }, scheda = { value: new T.Vector3(.1955, .001, 1) }, croci = [], su = new T.Vector3(0, 1, 0), v = new T.Vector3(), t = new T.Vector3(), w = new T.Vector3(), E = new T.Euler(), Q = new T.Quaternion(), M = new T.Matrix4();
  function croce(c, m, q, posa) { const o = new T.Mesh(g, new T.ShaderMaterial({ ...premolt, depthTest: true, side: T.DoubleSide, vertexShader: P.CROCE_V, fragmentShader: P.CROCE_F, uniforms: { ...comuni, uSpesso: spesso, uScheda: scheda, uNebbia: nebbia, uDa: da, uQuieto: quieto, uCalma: calma, uForza: { value: 1 } } }));
    o.position.copy(c); o.quaternion.copy(q); o.scale.setScalar(m); o.frustumCulled = false; o.renderOrder = 2; scena.add(o); croci.push({ o, q: q.clone(), alla: volto.clone().multiply(new T.Quaternion().setFromEuler(E.set(...POSE[posa]))), c: o.position, m, gira: (croci.length % 2 ? 1 : -1) * (.22 + caso() * .12), fase: caso() * 6, asse: new T.Vector3(gauss() * .5, 1, gauss() * .5).normalize() }); }
  
  const alto = c => Math.tan(c.fov * Math.PI / 360), nelMondo = (c, x, y, z, e) => e.set((x * 2 - 1) * alto(c) * c.aspect * z, (1 - y * 2) * alto(c) * z, -z).applyMatrix4(c.matrixWorld);
  const libera = (c, m) => pista.every(q => q.distanceTo(c) > m * 1.06 + 5) && croci.every(k => k.c.distanceTo(c) > (k.m + m) * 1.15);
  
  const sgombra = (c, p, m, z) => { const inv = c.matrixWorldInverse, a = alto(c) * 2, f = m * 2 / (z * a); A.copy(p).applyMatrix4(inv).divideScalar(z * a); return croci.every(k => { B.copy(k.c).applyMatrix4(inv); const q = -B.z; if (q < 2 || q > 105) return true; B.divideScalar(q * a); return Math.hypot(A.x - B.x, A.y - B.y) > f * .5 + k.m / (q * a) + .06; }); };
  const strette = []; function metti(c, [x, y, f, z, posa], n) { for (const k of [1, 1.12, .88, 1.26, .78, 1.45, .68, 1.7]) { const m = f * z * k * alto(c) * 1.22; nelMondo(c, x, y, z * k, v); if (!libera(v, m) || !sgombra(c, v, m, z * k)) continue; croce(v, m, Q.copy(c.quaternion).multiply(new T.Quaternion().setFromEuler(E.set(...POSE[posa]))), posa); return; } strette.push(n); }
  
  giri.forEach((s, i) => { via(s / LUNGA, v); via((s + 1) / LUNGA, t).sub(v).normalize(); w.crossVectors(t, su).normalize(); const c = v.clone().addScaledVector(w, (i % 2 ? -1 : 1) * 18).addScaledVector(su, i % 2 ? 3 : 1.4); croce(c, telefono ? 6 : 9, Q.setFromRotationMatrix(M.lookAt(via((s - 24) / LUNGA, t), c, su)).multiply(new T.Quaternion().setFromEuler(E.set(...POSE[i % 5]))), i % 5); });
  viste.forEach((c, i) => (telefono ? (i ? SOSTE_T : ARRIVO_T) : i ? SOSTE[i - 1] : ARRIVO).forEach((r, j) => metti(c, r, i + "." + j)));

  
  const l = [], av = via(.02, new T.Vector3()).clone().sub(via(0, v)).setY(0).normalize(), tinta = () => { const k = .4 + caso() * .4; return (caso() < .5 ? GRIGIO : BIANCO).map(x => x * k); };
  for (let i = 0; i < (telefono ? 900 : 2400); i++) { const u = caso() * 1.3 - .25; via(Math.min(1, Math.max(0, u)), v); if (u < 0) v.addScaledVector(av, u * LUNGA); const a = caso() * 6.283, r = 4 + Math.pow(caso(), .6) * 50; l.push({ p: [v.x + Math.cos(a) * r, v.y + Math.sin(a) * r * .8, v.z + gauss() * 10], c: tinta(), g: .06 + Math.pow(caso(), 6) * .2, k: 0 }); }
  
  function grappolo(c, rosso) { const z = 46 + caso() * 14; nelMondo(c[0], c[1], c[2], z, w); const largo = z * alto(c[0]) * (telefono ? .03 : .042); if (croci.some(k => k.c.distanceTo(w) < k.m + 2) || pista.some(q => q.distanceTo(w) < 5)) return false;
    const e = c[0].matrixWorld.elements; for (let i = 0; i < 6; i++) { const f = i / 5 * 6.283 + caso() * .7, r = largo * (i === 5 ? 2.5 : .75 + caso() * .4), x = Math.cos(f) * r, y = Math.sin(f) * r; l.push({ p: [w.x + e[0] * x + e[4] * y, w.y + e[1] * x + e[5] * y, w.z + e[2] * x + e[6] * y], c: (i === 2 && rosso ? BORDO : i === 5 ? GRIGIO : BIANCO).slice(), g: z * alto(c[0]) * (telefono ? .015 : .025), k: 1 }); } return true; }
  viste.forEach((c, i) => { if (!i) return (telefono ? STELLINE_T : STELLINE).forEach(([x, y], j) => grappolo([c, x, y], j === 3)); for (let n = 0, k = 0; n < (telefono ? 1 : 3) && k < 30; k++) if (grappolo([c, .24 + caso() * .74, .06 + caso() * .56], n === 1 && i % 2)) n++; });
  const n = l.length, F = (k, f) => new T.BufferAttribute(Float32Array.from({ length: n * k }, (_, i) => f(l[Math.floor(i / k)], i % k)), k), G = new T.BufferGeometry(); G.setAttribute("position", F(3, (s, i) => s.p[i])); G.setAttribute("aColore", F(3, (s, i) => s.c[i])); G.setAttribute("aGrande", F(1, s => s.g)); G.setAttribute("aCaso", F(1, () => caso())); G.setAttribute("aTipo", F(1, s => s.k));
  const piccole = new T.Points(G, new T.ShaderMaterial({ ...premolt, blendDst: T.OneFactor, vertexShader: P.STELLE_V, fragmentShader: P.STELLE_F, uniforms: { ...comuni, uScala: { value: 1 }, uMax: { value: 40 }, uPunto: { value: 1.6 }, uNebbia: { value: .0055 }, uApri: { value: 0 }, uSpinta: { value: 1 }, tMoto: { value: moto }, uQuieto: quieto, uCalma: calma } })); piccole.frustumCulled = false; scena.add(piccole);

  const q = new T.Quaternion();
  
  
  function passo({ ora, tappa, fine }) { const k = Math.min(1, fine / .32), gira = k * k * (3 - 2 * k); croci.forEach(c => { c.o.quaternion.copy(c.q).slerp(c.alla, gira).multiply(q.setFromAxisAngle(c.asse, Math.sin(ora * .16 + c.fase) * c.gira)); c.o.material.uniforms.uForza.value = 1 - .38 * tappa; }); }
  return { passo, piccole, quieto, calma, nebbia, da, spesso, scheda, quante: croci.length, strette, croci };
}
