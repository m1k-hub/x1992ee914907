
























import * as T from "three";
import * as P from "./viaggio-shader.js";
import { creaCroci } from "./viaggio-croci.js";
import { creaEntrata, strada, INIZIO, VARCO, PARTE } from "./viaggio-entrata.js";
import { creaLista } from "./viaggio-lista.js";
import { creaMoto } from "./viaggio-moto.js";
import { creaOggetti } from "./oggetti/insieme.js";
const C = window.mkCerniera, mk = window.mk, sez = document.getElementById("srv"), dentro = document.querySelector("#srv .srv__dentro");
if (C && C.oltre && C.oltre.ogni && dentro) (function () {
  const O = C.oltre, vivo = !!window.gsap && !(mk && mk.fermo), stringi = (x, a, b) => Math.min(b, Math.max(a, x)), liscio = (a, b, x) => { x = stringi((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }, mischia = (a, b, k) => a + (b - a) * k;
  
  const TAPPE = [
    { t: "UI e UX", p: "Prima capiamo chi arriva sul tuo sito e cosa cerca. Poi disegniamo ogni schermata, una per una.", lato: 1 },
    { t: "Sviluppo", p: "Il disegno diventa un sito vero: veloce, leggero e pronto per Google.", lato: -1 },
    { t: "WebGL e 3D", p: "Oggetti e scene che si muovono dentro la pagina e rispondono a chi la guarda.", lato: 1 },
    { t: "E-commerce", p: "Negozi online in cui è facile trovare, scegliere e pagare, anche dal telefono.", lato: -1 },
    { t: "Branding", p: "Logo, colori e caratteri: tutto quello che ti fa riconoscere, prima ancora del sito.", lato: 1 },
    { t: "Video", p: "Film, animazioni e loghi in movimento, montati per il tuo sito e per i social.", lato: -1 } ], NT = TAPPE.length;
  
  const RITMO = [[0, 0], [.1, .02], [.65, .24], [1.2, .56], [1.6, .9], [1.95, 1.1]]; { let q = 1.95; for (let k = 2; k <= NT; k++) { RITMO.push([q += .85, k - .1]); RITMO.push([q += .38, k + .1]); } RITMO.push([q += 1.2, NT + 1]); RITMO.push([q += .25, NT + 1]); }
  const dove = q => { for (let i = 1; i < RITMO.length; i++) if (q <= RITMO[i][0]) { const [a, va] = RITMO[i - 1], [b, vb] = RITMO[i], k = stringi((q - a) / (b - a), 0, 1); return mischia(va, vb, vb - va < .3 && i > 1 ? k : mischia(k, k * k * (3 - 2 * k), .52)); } return NT + 1; };

  const spazio = document.createElement("section"); spazio.className = "vg"; spazio.id = "servizi"; spazio.setAttribute("aria-label", "Servizi"); spazio.style.height = (RITMO[RITMO.length - 1][0] + 1) * 100 + "vh"; dentro.appendChild(spazio);
  
  const dopo = document.createElement("section"), X = '<svg viewBox="0 0 9 9" aria-hidden="true"><rect x="4" y="0" width="1" height="4" rx=".22"/><rect x="4" y="5" width="1" height="4" rx=".22"/><rect x="0" y="4" width="4" height="1" rx=".22"/><rect x="5" y="4" width="4" height="1" rx=".22"/></svg>'; dopo.className = "dopo"; dopo.id = "dopo";
  dopo.innerHTML = '<div class="dopo__riga"><i class="riga riga--o"></i><i class="croce" style="left:0">' + X + '</i><i class="croce" style="left:100%">' + X + "</i></div>"; dentro.appendChild(dopo); let dopoFatto = !vivo; const dopoFilo = dopo.querySelector(".riga"), dopoX = dopo.querySelectorAll("svg");
  if (vivo) { gsap.set(dopoFilo, { scaleX: 0 }); gsap.set(dopoX, { scale: 0, rotation: -90, transformOrigin: "50% 50%" }); }
  O.lungo = () => spazio.offsetHeight; O.fermata = () => spazio.offsetTop - innerHeight;      
  const tela = document.createElement("canvas"), testi = document.createElement("div"); tela.className = "vg-tela"; tela.setAttribute("aria-hidden", "true"); testi.className = "vg-testi";
  
  const acceso = tela.getContext("webgl2", { alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true, powerPreference: "high-performance" });
  const riga = t => '<span class="rg"><span>' + t + "</span></span>";
  testi.innerHTML = '<h2 class="vg-insegna">' + riga("Servizi") + '</h2>' + TAPPE.map((s, k) => '<div class="vg-tappa' + (s.lato < 0 ? " vg-tappa--dx" : "") + '"><span class="vg-tappa__n">' + riga("0" + (k + 1)) + '</span><h3 class="vg-tappa__t">' + riga(s.t) + '</h3><p class="vg-tappa__p">' + s.p + "</p></div>").join("");
  const lista = creaLista(TAPPE.map(s => s.t)); testi.appendChild(lista.el); document.getElementById("srv").after(tela, testi);
  
  const scritte = [testi.querySelector(".vg-insegna"), ...testi.querySelectorAll(".vg-tappa")].map(el => ({ el, righe: el.querySelectorAll(".rg > span"), p: el.querySelector(".vg-tappa__p"), c: false }));
  scritte.forEach(s => { s.el.style.visibility = "hidden"; });
  function mostra(s, si, verso) { if (s.c === si) return; s.c = si; if (!vivo) { s.el.style.visibility = si ? "visible" : "hidden"; return; }
    if (si) { s.el.style.visibility = "visible"; gsap.fromTo(s.righe, { yPercent: 150 * verso }, { yPercent: 0, duration: 1.15, ease: "power3.out", stagger: .08, overwrite: true }); if (s.p) gsap.fromTo(s.p, { opacity: 0, y: 24 * verso }, { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", delay: .18, overwrite: true }); }
    else { gsap.to(s.righe, { yPercent: -150 * verso, duration: .6, ease: "power2.in", overwrite: true, onComplete: () => { if (!s.c) s.el.style.visibility = "hidden"; } }); if (s.p) gsap.to(s.p, { opacity: 0, y: -18 * verso, duration: .45, ease: "power2.in", overwrite: true }); } }

  let seme = 7; const caso = () => { seme = seme + 0x6D2B79F5 | 0; let t = Math.imul(seme ^ seme >>> 15, 1 | seme); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }, gauss = () => (caso() + caso() + caso() + caso() - 2) * .87;
  const telefono = Math.min(innerWidth, innerHeight) < 600;
  
  
  
  
  const LEG = 58, CODA = 210, LARGA = 21, N = 2400, FINE = INIZIO + LEG * (NT - 1), diLato = z => { const x = stringi(z, INIZIO, FINE) - INIZIO; return -LARGA / 2 * (1 - Math.cos(x / LEG * Math.PI)); };
  const via = new T.CatmullRomCurve3(Array.from({ length: 361 }, (_, i) => { const z = (FINE + CODA) * i / 360, [x, y] = z < INIZIO ? strada(z, telefono) : [diLato(z), 0]; return new T.Vector3(x, y, -z); })); via.arcLengthDivisions = 1600; const punti = via.getSpacedPoints(N), LUNGA = via.getLength();
  const arco = z => { let i = 0; while (i < N && -punti[i].z < z) i++; return LUNGA * i / N; }, UNO = arco(INIZIO), PARTENZA = arco(PARTE), PASSO = (LUNGA - UNO - CODA) / (NT - 1);      
  const sulla = (u, v) => { const f = stringi(u, 0, 1) * N, i = Math.min(N - 1, Math.floor(f)); return v.lerpVectors(punti[i], punti[i + 1], f - i); };
  
  const TAPPA = k => (UNO + (k - 1) * PASSO) / LUNGA, TRATTO = UNO - PARTENZA, uDi = v => { if (v >= 1) return stringi(TAPPA(v), 0, 1); const k = Math.max(0, v), A = .5, C3 = A + PASSO / TRATTO - 2; return (PARTENZA + TRATTO * k * (A + k * (1 - A - C3 + k * C3))) / LUNGA; };

  let R3, scena, cam, comuni, EN, manca = 0, passa = 0, spesso = { value: 1 }, stelle, K0, filo, moto = creaMoto(), foglio, quadro, lente, OG, lampada, luci = [], pronto = false, fatto = false;
  const premolt = { transparent: true, depthTest: false, depthWrite: false, blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor };
  function nastro(p3, chiuso) { const n = p3.length, pos = [], dopo = [], lato = [], lungo = [], idx = []; let L = 0;
    for (let i = 0; i < n; i++) { const p = p3[i], q = i < n - 1 ? p3[i + 1] : p.clone().add(p).sub(p3[i - 1]); if (i) L += p.distanceTo(p3[i - 1]); [-1, 1].forEach(s => { pos.push(p.x, p.y, p.z); dopo.push(q.x, q.y, q.z); lato.push(s); lungo.push(L); }); if (i < n - 1) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("aDopo", new T.Float32BufferAttribute(dopo, 3)); g.setAttribute("aLato", new T.Float32BufferAttribute(lato, 1)); g.setAttribute("aLungo", new T.Float32BufferAttribute(lungo, 1)); g.setIndex(idx); return g; }
  const filoDi = (g, extra) => { const m = new T.Mesh(g, new T.ShaderMaterial({ ...premolt, side: T.DoubleSide, vertexShader: P.FILO_V, fragmentShader: P.FILO_F, uniforms: { ...comuni, uSpesso: { value: 1 }, uTesta: { value: 1e6 }, uForza: { value: 1 }, uNebbia: { value: .012 }, uSolido: { value: 0 }, uColore: { value: new T.Vector3(1, 1, 1) }, uQuieto: { value: new T.Vector4() }, uCalma: { value: 0 }, ...extra } })); m.frustumCulled = false; return m; };


  const respiro = () => new Promise(r => requestAnimationFrame(() => setTimeout(r, 0)));
  async function costruisci() {
    R3 = new T.WebGLRenderer({ canvas: tela, context: acceso, alpha: true, antialias: false, premultipliedAlpha: true }); R3.setClearColor(0, 0); R3.debug.checkShaderErrors = /[?&]errori/.test(location.search);
    scena = new T.Scene(); cam = new T.PerspectiveCamera(42, 1, .3, 420);
    comuni = { uSchermo: { value: new T.Vector2(1, 1) }, uSchermo2: { value: new T.Vector2(1, 1) }, uSu: { value: 0 }, uGiu: { value: -1.1 }, uPieno: { value: 0 }, uOra: { value: 0 }, uVelo: { value: 0 } };
    
    stretto = innerWidth < 900; EN = creaEntrata({ scena, comuni, premolt, spesso, telefono }); rotte(); const giri = [], viste = [], pista = []; for (let k = 0; k < NT - 1; k++) giri.push(TAPPA(k + 1.5) * LUNGA);  for (let i = 0; i <= 700; i++) { telecamera(ESCE * i / 700, 1, 0); pista.push(cam.position.clone()); } for (let i = 0; i <= 460; i++) pista.push(sulla(i / 460, new T.Vector3()));
    for (let k = 0; k <= NT; k++) { const c = new T.PerspectiveCamera(stretto ? 54 : 42, stretto ? .47 : 1.92); if (k) { dentroV(k); c.position.copy(pos); c.quaternion.setFromRotationMatrix(M4.lookAt(pos, guarda, su)); } else { telecamera(0, 1, 0); c.position.copy(cam.position); c.quaternion.copy(cam.quaternion); } c.updateMatrixWorld(); c.matrixWorldInverse.copy(c.matrixWorld).invert(); c.lato = k ? TAPPE[k - 1].lato : 0; viste.push(c); }
    for (let i = 0; i <= 40; i++) pista.push(sale.getPoint(i / 40)); [NT + .34, FUORIV].forEach(v => { telecamera(v, 1, 0); const c = new T.PerspectiveCamera(stretto ? 54 : 42, stretto ? .47 : 1.92); c.position.copy(cam.position); c.quaternion.copy(cam.quaternion); c.updateMatrixWorld(); c.matrixWorldInverse.copy(c.matrixWorld).invert(); c.lato = 0; viste.push(c); });      
    await respiro(); K0 = creaCroci({ scena, comuni, premolt, via: sulla, LUNGA, giri, viste, pista, telefono, caso, gauss, moto: moto.trama, varco: EN, spesso }); stelle = K0.piccole; await respiro();
    const tri = new T.BufferGeometry(); tri.setAttribute("position", new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    const cielo = new T.Mesh(tri, new T.ShaderMaterial({ ...premolt, vertexShader: P.CIELO_V, fragmentShader: P.CIELO_F, uniforms: { ...comuni, uProInv: { value: cam.projectionMatrixInverse }, uGiro: { value: new T.Matrix3() }, tFoglio: { value: null }, uFoglio: { value: 0 }, uSposta: { value: 0 } } })); cielo.frustumCulled = false; cielo.renderOrder = -10; scena.add(cielo); scena.userData.cielo = cielo;
    filo = filoDi(nastro(punti)); filo.renderOrder = stretto ? 1 : 60;      
    scena.add(filo);
    
    quadro = new T.WebGLRenderTarget(8, 8, { type: T.HalfFloatType, samples: telefono ? 2 : 4 }); lente = new T.Scene(); const vetro = new T.Mesh(tri, new T.ShaderMaterial({ ...premolt, blending: T.NoBlending, vertexShader: P.PIANA_V, fragmentShader: P.LENTE_F, uniforms: { ...comuni, tScena: { value: quadro.texture }, uCorsa: { value: 0 }, uForma: { value: 1 } } })); vetro.frustumCulled = false; lente.add(vetro); lente.userData.u = vetro.material.uniforms;
    TAPPE.forEach((s, k) => { const u = TAPPA(k + 1), p = sulla(u, new T.Vector3()), t = sulla(u + .7 / LUNGA, new T.Vector3()).sub(sulla(u - .7 / LUNGA, new T.Vector3())).normalize(), n = new T.Vector3().crossVectors(t, new T.Vector3(0, 1, 0)).normalize(); s.p = p; s.t = t; s.n = n; });
    
    await respiro(); OG = await creaOggetti({ R3, comuni, respiro }); OG.servizi.forEach((o, k) => { const s = TAPPE[k], G = new T.Group(); G.visible = false; G.add(o.G); scena.add(G); s.G = G; s.fa = o; s.film = o.film; });
    lampada = new T.DirectionalLight(0xfff6ee, 4); lampada.castShadow = true; lampada.shadow.mapSize.setScalar(telefono ? 1024 : 2048); Object.assign(lampada.shadow.camera, { left: -6.5, right: 6.5, top: 6.5, bottom: -6.5, near: 1, far: 26 }); lampada.shadow.radius = 3.5; lampada.shadow.normalBias = .03; lampada.shadow.bias = -.0004;
    luci = [lampada, lampada.target, new T.HemisphereLight(0xb4b9c6, 0x2b2b2e, .85)]; scena.add(...luci);      
    misura(); }
  let W = 0, H = 0, stretto = false;
  function misura() { if (!R3) return; W = innerWidth; H = innerHeight; stretto = W < 900; const d = Math.min(devicePixelRatio || 1, 2, Math.sqrt((telefono ? 1.6e6 : 4.4e6) / (W * H))); R3.setPixelRatio(d); R3.setSize(W, H, false); cam.aspect = W / H; cam.fov = stretto ? 54 : 42; cam.updateProjectionMatrix(); quadro.setSize(tela.width, tela.height); lente.userData.u.uForma.value = W / H;
    const w = tela.width, h = tela.height; comuni.uSchermo.value.set(w, h); comuni.uSchermo2.value.set(w / 2, h / 2); stelle.material.uniforms.uScala.value = h / (2 * Math.tan(cam.fov * Math.PI / 360)); stelle.material.uniforms.uMax.value = 40 * d; stelle.material.uniforms.uPunto.value = 1.35 * d; filo.material.uniforms.uSpesso.value = .62 * d; K0.spesso.value = (stretto ? .62 : .95) * d; ultimoS = -1; rotte(); foglio.butta(); }

  
  foglio = (() => { const scatta = window.mkScattaFoglio && window.mkScattaFoglio(document.getElementById("srv"), dentro, true); let tr = null, preso = -1, sPreso = -1, fino = 0;
    return { butta() { preso = -1; if (tr) tr.dispose(); }, sveglia(ms) { preso = -1; fino = ms + 1900; },
      passo(ms, s, giu) { if (!scatta) return null; const y = O.p * innerHeight; if (preso < 0 || (giu ? Math.abs(y - preso) > .1 : y < preso - .1) || sPreso < 0 || ms < fino) { const t = scatta(); if (!tr) { tr = new T.CanvasTexture(t); tr.premultiplyAlpha = true; tr.generateMipmaps = false; tr.minFilter = T.LinearFilter; } tr.needsUpdate = true; preso = y; sPreso = s; } return [tr, (y - preso) / innerHeight]; } }; })();

  
  
  
  const a = new T.Vector3(), b = new T.Vector3(), t = new T.Vector3(), n = new T.Vector3(), su = new T.Vector3(0, 1, 0), pos = new T.Vector3(), guarda = new T.Vector3(), cuore = new T.Vector3(0, -2.5, 0), q0 = new T.Quaternion(), q1 = new T.Quaternion(), M4 = new T.Matrix4();      
  const ESCE = NT + .12, FUORIV = NT + 1; let sale = null;
  function dentroV(v) { const u = uDi(v); sulla(u, a); sulla(u + 2 / LUNGA, t).sub(sulla(u - 2 / LUNGA, b)).normalize(); n.crossVectors(t, su).normalize();
    const w = stringi(v, 1, NT), i = Math.min(NT - 1, Math.floor(w)), lato = mischia(TAPPE[i - 1].lato, TAPPE[i].lato, liscio(0, 1, w - i)) * liscio(.6, 1, v), volo = v < 1 ? Math.pow(Math.sin(Math.PI * Math.max(.5, v)), 2) : v < NT ? Math.pow(Math.sin(Math.PI * (w - i)), 2) : 0, largo = 1 - liscio(0, .55, v), m = stretto ? 0 : 1;
    pos.copy(a).addScaledVector(t, -(8.2 + volo * 2.6 + largo * 6)).addScaledVector(su, 2.3 + volo * 1.5 + largo * 3).addScaledVector(n, -lato * .5 * m);
    sulla(u + 5 / LUNGA, guarda).lerp(b.copy(a).addScaledVector(t, 5), .55).addScaledVector(su, stretto ? -.4 : .55).addScaledVector(n, lato * .15 * m); return volo; }
  const c0 = new T.Vector3(), c1 = new T.Vector3(), c2 = new T.Vector3(), qEsce = new T.Quaternion(), qFine = new T.Quaternion();
  function rotte() { const vel = v => { dentroV(v + .01); const x = pos.clone(); dentroV(v - .01); return x.sub(pos).multiplyScalar(50); }, occhio = (q, da, verso) => q.setFromRotationMatrix(M4.lookAt(da, verso, su));
    
    const v1 = vel(ESCE); dentroV(ESCE); const e0 = pos.clone(), e3 = e0.clone().addScaledVector(v1.clone().setY(0).normalize(), 44).addScaledVector(su, 5); occhio(qEsce, e0, guarda); occhio(qFine, e3, cuore.copy(e3).add(v1.clone().setY(0).setLength(50)).addScaledVector(su, -3));
    sale = new T.CubicBezierCurve3(e0, e0.clone().addScaledVector(v1, (FUORIV - ESCE) / 3), e3.clone().addScaledVector(v1.clone().setY(0).normalize(), -14).addScaledVector(su, -1), e3); }
  function volta(q, verso) { q.setFromRotationMatrix(M4.lookAt(cam.position, verso, su)); return q; }
  
  function curva(v) { const u = uDi(v), d = 9 / LUNGA; sulla(u - d, c0); sulla(u, c1); sulla(u + d, c2); const ax = c1.x - c0.x, az = c1.z - c0.z, bx = c2.x - c1.x, bz = c2.z - c1.z, g = Math.atan2(ax * bz - az * bx, ax * bx + az * bz) / 9; return .16 * Math.tanh(g * 22); }
  function telecamera(v, salita, ora) { let fuori = 0, piega = 0; passa = 0; manca = -99;
    if (v < 1) { const volo = dentroV(v); cam.position.copy(pos); volta(cam.quaternion, guarda); manca = VARCO + pos.z; volta(q0, EN.centro); cam.quaternion.slerp(q0, EN.guarda(manca)); passa = EN.corre(manca); fuori = 1 - liscio(.07, .6, v); piega = curva(v) * mischia(.5, 1, volo) + EN.storta(manca);
      cam.position.addScaledVector(t, (salita - 1) * 12); }      
    else if (v > ESCE) { const k = Math.min(1, (v - ESCE) / (FUORIV - ESCE)), x = k + .7 * k * k - .7 * k * k * k; dentroV(ESCE); sale.getPoint(x, cam.position); cam.quaternion.slerpQuaternions(qEsce, qFine, liscio(0, 1, x)); piega = curva(ESCE) * .5 * (1 - liscio(0, .5, k)); }
    else { const volo = dentroV(v); cam.position.copy(pos); volta(cam.quaternion, guarda); piega = curva(v) * mischia(.5, 1, volo); }
    const campo = (stretto ? 54 : 42) + 10 * passa; if (Math.abs(cam.fov - campo) > .001) { cam.fov = campo; cam.updateProjectionMatrix(); } cam.rotateZ(-piega); cam.translateY(Math.sin(ora * .5) * .05 * (1 - fuori)); return fuori; }
  
  const guida = (v, salita) => { const w = stringi(v, 1, NT), corre = v < 1 ? 1 - liscio(.55, 1, v) : Math.pow(Math.sin(Math.PI * (w % 1)), 2); return mischia(-30, 7 + 9 * corre + 34 * liscio(ESCE, FUORIV, v), salita); };
  let ultimoS = -1, ultimo = 0, vista = false, vPrima = 0, vS = 0, su0 = -.5, giu0 = -1.1, corsa = 0;
  function passo(ms, y) { const r = spazio.getBoundingClientRect(), Hf = innerHeight, s = (Hf - r.top) / Hf, e = (Hf - r.bottom) / Hf, si = pronto && y >= .999 && (vista || e < .97) && (s > .01 || su0 > -.48) && !(e > .97 && giu0 > 1.47);      
    O.carrello = y >= .999 ? liscio(0, .8, s) * (1 - liscio(0, .7, e)) : 0; if (!dopoFatto && y >= .999 && e > .62) { dopoFatto = true; gsap.to(dopoFilo, { scaleX: 1, duration: 1.5, ease: "power3.inOut" }); gsap.to(dopoX, { scale: 1, rotation: 0, duration: .9, ease: "expo.out", delay: .15, stagger: .6 }); foglio && foglio.sveglia(ms); }      
    if (si !== vista) { vista = O.galassia = si; tela.style.opacity = si ? 1 : 0; testi.style.visibility = si ? "visible" : "hidden"; if (!si) TAPPE.forEach(o => { if (o.gira) { o.gira = false; window.mkMac && mkMac.presta && mkMac.presta(false); o.film.pause(); } }); if (si) { vS = dove(s - 1); su0 = s > 1.5 ? 2.1 : -.5; giu0 = e > .5 ? 1.5 : -1.1; ultimo = ms; foglio.sveglia(ms); sez.style.opacity = .001; } else { if (y >= .999) sez.style.opacity = 1; if (e < .5) { su0 = -.5; giu0 = -1.1; } O.coperto = O.notte = false; scritte.forEach(o => { o.c = false; if (vivo) gsap.killTweensOf([...o.righe, o.p].filter(Boolean)); o.el.style.visibility = "hidden"; }); } } if (!si) return;
    if (W !== innerWidth || H !== innerHeight) misura(); const meta = dove(s - 1), su1 = mischia(-.5, 2.1, stringi(s / .95, 0, 1)), giu1 = mischia(-1.1, 1.5, stringi(e / .95, 0, 1)), fermo = Math.abs(s - ultimoS) < 1e-5 && Math.abs(meta - vS) < 2e-4 && Math.abs(su1 - su0) < 1e-3 && Math.abs(giu1 - giu0) < 1e-3 && !moto.vivo(); if (fermo && ms - ultimo < 15) return; const dt = stringi((ms - ultimo) / 1000, .001, .05); ultimo = ms; ultimoS = s;
    
    const vV = vS; vS += (meta - vS) * (1 - Math.exp(-dt * 7.5)); su0 += (su1 - su0) * (1 - Math.exp(-dt * 4.2)); giu0 += (giu1 - giu0) * (1 - Math.exp(-dt * 4.2)); if (giu1 === -1.1 && giu0 < -1.085) giu0 = -1.1; const v = vS; corsa += (Math.min(1, Math.abs(vS - vV) / dt * 1.1) - corsa) * (1 - Math.exp(-dt * 5));
    const ora = ms / 1000, U = comuni; U.uOra.value = ora % 3600; U.uSu.value = su0; U.uGiu.value = giu0; O.coperto = su0 > 1.98 && giu0 < -1.09; O.notte = su0 > -.3; U.uPieno.value = O.coperto ? 1 : 0;
    moto.passo(dt); const CU = scena.userData.cielo.material.uniforms, co = O.coperto ? null : foglio.passo(ms, s, giu0 > -1.09); CU.uFoglio.value = co ? 1 : 0; if (co) { CU.tFoglio.value = co[0]; CU.uSposta.value = co[1]; }
    const fuori = telecamera(v, liscio(.2, 1.2, s), ora), den = 1 - fuori; cam.updateMatrixWorld(); scena.userData.cielo.material.uniforms.uGiro.value.setFromMatrix4(cam.matrixWorld);
    const u = uDi(v), F = filo.material.uniforms, forza = 1; F.uSpesso.value = K0.spesso.value * (stretto ? 1 : .72) * (v < 1 ? 1 + .8 * fuori : 1); F.uTesta.value = u * LUNGA + guida(v, liscio(.2, 1.2, s)); EN.passo(manca, ora); F.uNebbia.value = v < 1 ? mischia(.012, .003, fuori) : .012; K0.nebbia.value = .020; K0.da.value = 58;      
    F.uForza.value = forza; filo.visible = forza > .002;      
    const M = stelle.material.uniforms; M.uNebbia.value = mischia(.0085, .0045, fuori); M.uApri.value = 1.6 * den;
    lente.userData.u.uCorsa.value = liscio(1.2, 2, su0) * (1 - liscio(-1, 0, giu0)) * mischia(.62, .42, fuori) + corsa * .55 + passa * .5;
    OG.B.passoMouse(dt); const topo = OG.B.mouse;
    TAPPE.forEach((o, k) => { const d = v - (k + 1), apre = liscio(-.46, -.12, d), resta = 1 - liscio(.32, .40, d);
      if (o.film) { if (Math.abs(d) < 1.3 && o.film.preload === "none") { o.film.preload = "auto"; o.film.load(); } const gira = vivo && d > -.5 && d < .4; if (gira !== o.gira) { o.gira = gira; window.mkMac && mkMac.presta && mkMac.presta(gira); if (gira) o.film.play().catch(() => {}); else o.film.pause(); } }      
      o.G.visible = apre > .001 && resta > .001; if (!o.G.visible) return; o.fa.vede.value = liscio(0, .3, apre) * resta;
      o.G.position.copy(o.p).addScaledVector(o.t, stretto ? 2.2 + 3.6 * liscio(0, .14, d) : 3.4).addScaledVector(o.n, o.lato * (stretto ? .1 : o.lato < 0 ? 3.1 : 3.2)).addScaledVector(su, stretto ? .75 : 1.75); o.G.scale.setScalar(stretto ? .52 : o.lato < 0 ? .9 : .92);
      b.copy(o.p).addScaledVector(o.t, -8.2).addScaledVector(o.n, -o.lato * .5).addScaledVector(su, 2.3); o.G.lookAt(b); const verso = Math.atan2(b.x - o.G.position.x, b.z - o.G.position.z); o.G.rotateY(o.lato * -.12 + topo.lx * .16); o.G.rotateX(-topo.ly * .11);
      lampada.target.position.copy(o.G.position); lampada.position.copy(o.G.position).add(c0.set(-7.5 * o.lato, 7, 7.5).applyAxisAngle(su, verso)); o.G.updateMatrixWorld(); o.fa.passo({ d, apre, ora, dt, cam });
      });
    
    const verso = v >= vPrima ? 1 : -1; vPrima = v; const dentroQui = su0 > 1.45 && giu0 < -1.04; mostra(scritte[0], dentroQui, su0 < 2 || giu0 > -1.09 ? 1 : verso); lista.passo(v, dentroQui && v < NT + .55, vivo); comuni.uVelo.value = stretto ? 0 : lista.luce(); let calma = 0, chi = 0; TAPPE.forEach((o, k) => { const d = Math.abs(v - (k + 1)); mostra(scritte[k + 1], stretto ? v - k - 1 > -.2 && v - k - 1 < .15 : v - k - 1 > -.2 && v - k - 1 < .13, verso); const c = 1 - liscio(.18, .4, d); if (c > calma) { calma = c; chi = k; } });
    const S = stelle.material.uniforms; S.uCalma.value = 0; K0.passo(ora); filo.material.uniforms.uCalma.value = stretto ? calma * .85 : 0; filo.material.uniforms.uQuieto.value = S.uQuieto.value; if (stretto) S.uQuieto.value.set(0, 0, 1, .42); else if (TAPPE[chi].lato > 0) S.uQuieto.value.set(.16, .1, .50, .52); else S.uQuieto.value.set(.50, .1, .86, .52);
    R3.setRenderTarget(quadro); R3.render(scena, cam); R3.setRenderTarget(null); R3.render(lente, cam); }

  const prima = O.ogni; O.ogni = function (ms, y) { prima(ms, y); passo(ms, y); };
  
  async function prepara() { if (fatto) return; fatto = true; try { await costruisci(); await respiro(); TAPPE.forEach(o => { o.G.visible = true; }); R3.setRenderTarget(quadro); const pronti = R3.compileAsync(scena, cam); R3.setRenderTarget(null); await pronti;      
    await R3.compileAsync(lente, cam); await respiro(); const viste = new Set(); OG.servizi.forEach(o => o.G.traverse(m => { if (m.material) [m.material.map, m.material.emissiveMap].forEach(t => { if (t && !t.isVideoTexture) viste.add(t); }); })); for (const t of viste) { R3.initTexture(t); await respiro(); }      
    tela.style.opacity = .001; comuni.uSu.value = .6; const pezzi = [...scena.children], via = pezzi.map(o => o.visible); for (const o of pezzi) { pezzi.forEach(x => { x.visible = x === o || luci.includes(x); });      
      R3.setRenderTarget(quadro); R3.render(scena, cam); R3.setRenderTarget(null); await respiro(); } pezzi.forEach((o, i) => { o.visible = via[i]; }); R3.render(lente, cam); tela.style.opacity = 0; TAPPE.forEach(o => { o.G.visible = false; }); pronto = true; } catch (e) { console.warn("viaggio: niente scena 3D", e); } }
  mk.aperto.then(() => setTimeout(prepara, 1500)); window.mkViaggio = { prepara, oggetti: () => OG, pronto: () => pronto, dove, spazio, cuore: () => new T.Vector3().project(cam).toArray(), dovEra: () => { const d = cam.getWorldDirection(new T.Vector3()); return [Math.atan2(d.z, d.x) * 57.2958, Math.asin(d.y) * 57.2958, Math.atan2(new T.Vector3(1, 0, 0).applyQuaternion(cam.quaternion).y, new T.Vector3(0, 1, 0).applyQuaternion(cam.quaternion).y) * 57.2958, ...cam.position.toArray()]; }, quante: () => [K0.quante, Math.round(LUNGA), K0.strette] };
})();
