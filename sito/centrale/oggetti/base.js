



import * as T from "three";
import { toCreasedNormals, mergeGeometries } from "../../lab/macbook/addons/utils/BufferGeometryUtils.js";
import { NOTTE } from "../viaggio-shader.js";
import FORME from "./forme.js";
export const stringi = (x, a, b) => Math.min(b, Math.max(a, x)), liscio = (a, b, x) => { x = stringi((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }, mischia = (a, b, k) => a + (b - a) * k;
export const COL = { bordo: 0x7a1c24, bianco: 0xdcd9d3, nero: 0x37373c, grigio: 0x8d8b88 };
const QUI = new URL("./", import.meta.url).href;

export async function creaBase({ R3, comuni }) {
  R3.shadowMap.enabled = true; R3.shadowMap.type = T.PCFShadowMap;
  await Promise.all(["400 40px After", "500 40px Urbanist", "600 40px Urbanist"].map(f => document.fonts.load(f).catch(() => 0)));
  const fini = R3.capabilities.getMaxAnisotropy(), rifinisci = t => { t.colorSpace = T.SRGBColorSpace; t.anisotropy = fini; return t; };

  
  const punto = v => { const t = new T.DataTexture(new Uint8Array(v), 1, 1); t.colorSpace = T.SRGBColorSpace; t.needsUpdate = true; return t; }, PIENO = punto([255, 255, 255, 255]);
  
  const FINE = `float f = gl_FragColor.a * uVede * smoothstep(.5, 2.4, vViewPosition.z) * notte(gl_FragCoord.xy); if (f < .003) discard; gl_FragColor = vec4(sRGBTransferOETF(vec4(min(gl_FragColor.rgb, 1.), 1.)).rgb * f * (1. - uVelo * .95 * (1. - smoothstep(.085, .15, gl_FragCoord.x / uSchermo.x))), f);`;      
  const mat = (vede, { colore = COL.bianco, mappa = null, acceso = null, sopra = false } = {}) => {
    const m = new T.MeshLambertMaterial({ color: acceso ? 0 : colore, map: mappa || PIENO, emissive: acceso ? 0xffffff : 0, emissiveMap: acceso || PIENO });
    m.transparent = true; m.blending = T.CustomBlending; m.blendEquation = T.AddEquation; m.blendSrc = T.OneFactor; m.blendDst = T.OneMinusSrcAlphaFactor; m.depthTest = true; m.depthWrite = !sopra; m.shadowSide = T.BackSide; if (sopra) { m.polygonOffset = true; m.polygonOffsetFactor = m.polygonOffsetUnits = -2; }
    m.onBeforeCompile = s => { Object.assign(s.uniforms, { uSchermo: comuni.uSchermo, uSu: comuni.uSu, uGiu: comuni.uGiu, uPieno: comuni.uPieno, uOra: comuni.uOra, uVede: vede, uVelo: comuni.uVelo, uFilm: { value: acceso && acceso.isVideoTexture ? 1 : 0 } });
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vGesso;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvGesso = position;");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\n" + NOTTE + "varying vec3 vGesso; uniform float uVede, uFilm, uVelo;").replace("#include <map_fragment>", "#include <map_fragment>\ndiffuseColor.rgb *= 1. + sn(vGesso * 46.) * .022 + sn(vGesso * 7.) * .018;")
        .replace("#include <emissivemap_fragment>", "vec4 brilla = texture2D(emissiveMap, vEmissiveMapUv); if (uFilm > .5) brilla = sRGBTransferEOTF(brilla); totalEmissiveRadiance *= brilla.rgb;").replace("#include <tonemapping_fragment>", "").replace("#include <colorspace_fragment>", FINE); }; m.customProgramCacheKey = () => "mk-gesso"; return m; };

  
  
  function lastra(w, h, d, r = .012, b = .007, stringe = 0) { r = Math.max(r, b + .002); const S = 3, J = 2, pos = [], nor = [], uv = [], idx = [], giro = []; [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]].forEach(([sx, sy, q]) => { for (let i = 0; i <= S; i++) { const a = (q + i / S) * Math.PI / 2; giro.push([sx * (w / 2 - r), sy * (h / 2 - r), Math.cos(a), Math.sin(a)]); } });
    const n = giro.length, metti = (x, y, z, a, c, e) => { const k = 1 - stringe * (y / h + .5); pos.push(x * k, y, z); nor.push(a, c, e); uv.push(x / w + .5, y / h + .5); }, anello = (rien, z, s, c) => giro.forEach(([cx, cy, nx, ny]) => metti(cx + nx * (r - rien), cy + ny * (r - rien), z, nx * s, ny * s, c));
    for (let j = 0; j <= J; j++) { const t = j / J * Math.PI / 2; anello(b * (1 - Math.sin(t)), d / 2 - b + b * Math.cos(t), Math.sin(t), Math.cos(t)); } for (let j = J; j >= 0; j--) { const t = j / J * Math.PI / 2; anello(b * (1 - Math.sin(t)), -d / 2 + b - b * Math.cos(t), Math.sin(t), -Math.cos(t)); }
    for (let k = 0; k < J * 2 + 1; k++) for (let i = 0; i < n; i++) { const a = k * n + i, c = k * n + (i + 1) % n; idx.push(a, a + n, c, c, a + n, c + n); }
    [1, -1].forEach(z => { const c = pos.length / 3; metti(0, 0, z * d / 2, 0, 0, z); const p = z > 0 ? 0 : (J * 2 + 1) * n; for (let i = 0; i < n; i++) z > 0 ? idx.push(c, p + i, p + (i + 1) % n) : idx.push(c, p + (i + 1) % n, p + i); });
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g; }
  
  function estrudi(forma, d, b, seg = 3, curve = 14) { let g = new T.ExtrudeGeometry(forma, { depth: Math.max(1e-4, d - 2 * b), bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelOffset: -b, bevelSegments: seg, curveSegments: curve }); g.translate(0, 0, -(d - 2 * b) / 2); g = toCreasedNormals(g, .55); const p = g.attributes.position, n = g.attributes.normal, A = new T.Vector3(), B = new T.Vector3(), C = new T.Vector3();
    for (let i = 0; i < p.count; i += 3) { A.fromBufferAttribute(p, i); B.fromBufferAttribute(p, i + 1).sub(A); C.fromBufferAttribute(p, i + 2).sub(A); B.cross(C).normalize(); if (Math.abs(B.z) > .999) for (let j = 0; j < 3; j++) n.setXYZ(i + j, 0, 0, Math.sign(B.z)); } return g; }
  
  function lettere(nome, { h, w, d, b }) { const F = FORME[nome], k = h ? h / F.h : w / F.w, centro = nome !== "TITOLO"; const pezzi = F.f.map(cc => { const via = c => { const o = []; for (let i = 0; i < c.length; i += 2) o.push(new T.Vector2((c[i] - (centro ? F.w / 2 : 0)) * k, (c[i + 1] - (centro ? F.h / 2 : 0)) * k)); return o; }, s = new T.Shape(via(cc[0])); cc.slice(1).forEach(c => s.holes.push(new T.Path(via(c)))); return estrudi(s, d, b, 2); }); return mergeGeometries(pezzi); }
  
  function tornio(p, seg = 128) { const v = []; p.forEach(([x, y, r = .02], i) => { const a = p[i - 1], c = p[i + 1]; if (!a || !c || !r) return v.push(new T.Vector2(x, y)); const la = Math.hypot(a[0] - x, a[1] - y), lc = Math.hypot(c[0] - x, c[1] - y), q = Math.min(r, la * .49, lc * .49), A = [x + (a[0] - x) / la * q, y + (a[1] - y) / la * q], C = [x + (c[0] - x) / lc * q, y + (c[1] - y) / lc * q];
      for (let k = 0; k <= 7; k++) { const t = k / 7, u = 1 - t; v.push(new T.Vector2(u * u * A[0] + 2 * u * t * x + t * t * C[0], u * u * A[1] + 2 * u * t * y + t * t * C[1])); } }); return new T.LatheGeometry(v, seg); }
  
  function foglio(w, h, r = 0) { const s = new T.Shape(), x = w / 2, y = h / 2; r = Math.max(r, .0005); s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2); s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5); const g = new T.ShapeGeometry(s, 10), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5); return g; }
  const asta = (r = .008) => { const g = new T.CylinderGeometry(r, r, 1, 14, 1); return g; }, SU = new T.Vector3(0, 1, 0), dir = new T.Vector3();
  const tendi = (m, a, b) => { dir.subVectors(b, a); const l = dir.length(); m.visible = l > .02; if (!m.visible) return; m.position.copy(a).addScaledVector(dir, .5); m.scale.set(1, l, 1); m.quaternion.setFromUnitVectors(SU, dir.divideScalar(l)); };

  
  const immagine = n => new T.TextureLoader().loadAsync(QUI + n).then(rifinisci);
  const disegno = (w, h, fa) => { const c = document.createElement("canvas"); c.width = w; c.height = h; fa(c.getContext("2d"), w, h); return rifinisci(new T.CanvasTexture(c)); };
  const scrivi = (x, t, px, py, corpo, { col = "#fff", peso = 500, tipo = "Urbanist", stretto = -.03, dove = "left" } = {}) => { x.font = peso + " " + corpo + "px " + tipo + ", sans-serif"; x.letterSpacing = stretto * corpo + "px"; x.fillStyle = col; x.textAlign = dove; x.textBaseline = "alphabetic"; x.fillText(t, px, py); };

  const pezzo = (g, m, dentro) => { const o = new T.Mesh(g, m); o.renderOrder = m.depthWrite ? 3 : 4; o.frustumCulled = false; o.castShadow = m.depthWrite; o.receiveShadow = true; if (dentro) dentro.add(o); return o; };

  
  const mouse = { x: 0, y: 0, dx: 0, dy: 0, px: null, py: 0, lx: 0, ly: 0, c: false }; addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = 1 - e.clientY / innerHeight * 2; mouse.c = true; }, { passive: true }); document.addEventListener("pointerleave", () => { mouse.c = false; mouse.px = null; });
  function passoMouse(dt) { if (mouse.c) { if (mouse.px === null) { mouse.px = mouse.x; mouse.py = mouse.y; } mouse.dx = stringi(mouse.x - mouse.px, -.2, .2); mouse.dy = stringi(mouse.y - mouse.py, -.2, .2); mouse.px = mouse.x; mouse.py = mouse.y; } else mouse.dx = mouse.dy = 0; const k = 1 - Math.exp(-dt * 3); mouse.lx += ((mouse.c ? mouse.x : 0) - mouse.lx) * k; mouse.ly += ((mouse.c ? mouse.y : 0) - mouse.ly) * k; }
  const q = new T.Vector3(), vivo = (o, { libero = false, raggio = .34, forza = 1 } = {}) => ({ o, libero, raggio, forza, off: new T.Vector3(), vel: new T.Vector3(), rot: new T.Vector3(), vr: new T.Vector3() });
  function spingi(p, dt, cam) { if (mouse.dx || mouse.dy) { p.o.getWorldPosition(q).project(cam); const x = (q.x - mouse.x) * cam.aspect, y = q.y - mouse.y, e = (x * x + y * y) / (p.raggio * p.raggio); if (e < 5) { const w = Math.exp(-e) * p.forza; p.vr.y += mouse.dx * w * 34; p.vr.x -= mouse.dy * w * 34; p.vel.x += mouse.dx * w * 15; p.vel.y += mouse.dy * w * 15; } }
    const f = Math.exp(-dt * (p.libero ? 1.1 : 3.2)); p.vel.addScaledVector(p.off, -dt * 16); p.vel.multiplyScalar(Math.exp(-dt * 3.2)); p.off.addScaledVector(p.vel, dt); if (!p.libero) p.vr.addScaledVector(p.rot, -dt * 14); p.vr.multiplyScalar(f); p.rot.addScaledVector(p.vr, dt); }
  const metti = (p, x, y, z, rx = 0, ry = 0, rz = 0) => { p.o.position.set(x + p.off.x, y + p.off.y, z + p.off.z); p.o.rotation.set(rx + p.rot.x, ry + p.rot.y, rz + p.rot.z); };
  return { mat, lastra, estrudi, lettere, tornio, foglio, asta, tendi, immagine, disegno, scrivi, pezzo, vivo, spingi, metti, mouse, passoMouse };
}
