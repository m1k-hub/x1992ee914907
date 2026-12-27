







import { accendi } from "./prelog-lente.js";
import { C, E, lim, pr, mix, posa, tiro, tela, freccia, etichetta, quadretti, campiona } from "./prelog-attrezzi.js";
const M = window.mkMosso, H = document.documentElement;


const T1 = 1.02, DURA = 1, GOMMA = .15, ECHI = 7, DENTRO = T1 + 1.06, PARTE = T1 + .55, FUORI = T1 + 2.7, USCITA = 1.75, FILM = [1600, 1104];
let W, A, D, piede, box, grande, vetro, lente, carta, x, sfondo, foto, dati, film = null;

function misure() { W = innerWidth; A = innerHeight; piede = W < A; D = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3.4e6 / (W * A))); const w = Math.round(W * D), h = Math.round(A * D);
  if (carta.width !== w || carta.height !== h) { carta.width = w; carta.height = h; } const S = M.stato; box = { w: 2 * Math.round(S.rx * A), h: 2 * Math.round(S.ry * A) };      
  const r = FILM[0] / FILM[1], l = Math.min(W * (piede ? .9 : .62), A * (piede ? .46 : .64) * r); grande = { w: l, h: l / r }; }

function copia() { M.disegna(); sfondo.width = M.tela.width; sfondo.height = M.tela.height; sfondo.getContext("2d", { alpha: false }).drawImage(M.tela, 0, 0); }


const misura = t => { const q = tiro((t - T1) / DURA); return { w: mix(box.w, grande.w, q), h: mix(box.h, grande.h, q), l: mix(box.w, FILM[0], q), a: mix(box.h, FILM[1], q) }; };

function bordo(t) { const N = 14, su = [], giu = []; for (let k = 0; k <= 2 * N; k++) { const lato = k >= N ? 1 : 0, f = lato ? k / N - 1 : k / N, m = misura(t - (lato + f) * GOMMA), a = m.w / 2, b = m.h / 2; su.push(lato ? [a * (1 - 2 * f), -b] : [a, b * (1 - 2 * f)]); giu.push(lato ? [-a, b * (1 - 2 * f)] : [a * (1 - 2 * f), b]); } return su.concat(giu.reverse()); }


function occhio(t) { const vai = E.io(pr(t, .22, T1 + .1)), via = E.io(pr(t, T1 + .3, T1 + 1.12)), dentro = E.io5(pr(t, DENTRO, DENTRO + .96)), segue = posa(pr(t, T1 + .1, T1 + 1.25), 6.4, 3.4), copre = Math.max(W / grande.w, A / grande.h) * 1.012;
  const z = Math.exp(mix(Math.log(piede ? 1.35 : 1.8) * vai * (1 - via), Math.log(copre), dentro)), k = vai * (1 - via) * (1 - dentro);
  const sposta = (da, a, lato) => { const L = lato / 2 * (z - 1); return L > .01 ? -L * Math.tanh(mix(da, a, segue) / 2 * z * k / L) : 0; }, px = W / 2 + sposta(box.w, grande.w, W), py = A / 2 + sposta(box.h, grande.h, A);      
  return { z, X: v => px + v * z, Y: v => py + v * z }; }


function chiusura(t, o) { const { z, X, Y } = o, a = box.w / 2, b = box.h / 2, q = 15 / 9, corre = E.io(pr(t, .16, .74)), giro = E.fuori(pr(t, 0, .3)), vuoto = 13 * (1 - corre), S = (x0, y0, x1, y1) => { x.beginPath(); x.moveTo(X(x0) + .5, Y(y0) + .5); x.lineTo(X(x1) + .5, Y(y1) + .5); x.stroke(); };
  
  x.strokeStyle = "#fff"; x.lineWidth = 1; [[1, 0], [0, 1]].forEach(([o1, o2]) => [-1, 1].forEach((s1, i) => [-1, 1].forEach((s2, j) => { const r = E.io5(pr(t, .02 + (i + j) * .05, .6 + (i + j) * .05)), v = 13;
    if (o1) { const l = mix(W / 2, a + v, r); if (l > a + v + .5) S(s2 * l, s1 * b, s2 * (a + v), s1 * b); } else if (o2) { const l = mix(A / 2, b + v, r); if (l > b + v + .5) S(s1 * a, s2 * l, s1 * a, s2 * (b + v)); } })));
  if (corre < 1) for (const s of [-1, 1]) for (const m of [-1, 1]) { if (a > 2 * vuoto) S(m * vuoto, s * b, m * (a - vuoto), s * b); if (b > 2 * vuoto) S(s * a, m * vuoto, s * a, m * (b - vuoto)); }
  
  const col = E.fuori(pr(t, .16, .5)); x.strokeStyle = `rgb(${mix(255, 122, col)},${mix(255, 34, col)},${mix(255, 38, col)})`; x.lineWidth = mix(q, 3, corre); const lungoX = mix(4.5 * q, a / 2 + 1, corre), lungoY = mix(4.5 * q, b / 2 + 1, corre), corto = 4.5 * q * (1 - E.fuori(pr(t, .16, .46))), buco = .5 * q * (1 - lim(corre * 5));
  for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) { if (!i && !j) continue; const cx = i * a, cy = j * b; if (giro < 1) { x.save(); x.translate(X(cx) + .5, Y(cy) + .5); x.rotate(giro * Math.PI / 2); for (let n = 0; n < 4; n++) { x.beginPath(); x.moveTo(.5 * q, 0); x.lineTo(4.5 * q, 0); x.stroke(); x.rotate(Math.PI / 2); } x.restore(); continue; }
    for (const s of [-1, 1]) { const lx = j && s !== i ? lungoX : corto, ly = i && s !== j ? lungoY : corto; if (lx > buco) S(cx + s * buco, cy, cx + s * lx, cy); if (ly > buco) S(cx, cy + s * buco, cx, cy + s * ly); } }
  return z; }

function disegna(t) {
  const o = occhio(t), { z, X, Y } = o, m = misura(t), ax = X(m.w / 2), ay = Y(m.h / 2), g = bordo(t), via = 1 - pr(t, DENTRO - .08, DENTRO + .28), indietro = E.io(pr(t, T1 + .3, T1 + 1.12)), chiuso = t >= .8;
  x.setTransform(D, 0, 0, D, 0, 0); x.globalAlpha = 1; x.drawImage(sfondo, X(-W / 2), Y(-A / 2), W * z, A * z);
  const strada = p => { x.beginPath(); p.forEach((q, i) => x[i ? "lineTo" : "moveTo"](X(q[0]) + .5, Y(q[1]) + .5)); x.closePath(); };
  
  if (t > T1) { x.save(); strada(g); x.clip(); const s = Math.max(W / foto.width, A / foto.height) * dati.ingr * z; x.drawImage(foto, X(0) - dati.cx * foto.width * s, Y(0) - dati.cy * foto.height * s, foto.width * s, foto.height * s);
    if (t > T1 + .3 && film) { const fw = m.w * z, fh = m.h * z; quadretti(x, film, X(-m.w / 2), Y(-m.h / 2), fw, fh, pr(t, T1 + .3, T1 + 1.22), t, () => { const k = Math.max(fw / film.videoWidth, fh / film.videoHeight), w = film.videoWidth * k, h = film.videoHeight * k; x.drawImage(film, X(0) - w / 2, Y(0) - h / 2, w, h); }); } x.restore();
    
    if (via > 0) { x.lineWidth = 1.3; x.strokeStyle = C.brace; for (let i = ECHI; i > 0; i--) { const v = misura(t - i * .05), d = Math.abs(v.w - m.w) + Math.abs(v.h - m.h); if (d < 1.5) continue; x.globalAlpha = .75 * (1 - i / (ECHI + 1)) ** 1.3 * lim(d / 40) * via; strada(bordo(t - i * .05)); x.stroke(); } x.globalAlpha = 1; } }
  if (!chiuso) chiusura(t, o); else if (via > 0) { x.globalAlpha = via; x.lineJoin = "round"; x.lineWidth = mix(mix(3, piede ? 4 : 5, E.io(pr(t, .8, T1 + .2))), 2.4, indietro); x.strokeStyle = C.brace; strada(g); x.stroke(); }
  
  const gu = E.fuori(pr(t, .66, 1.1)) * (1 - E.io(pr(t, T1 + .6, T1 + 1.1))); if (gu > 0) { x.globalAlpha = .85 * gu; x.setLineDash([8, 7]); x.lineWidth = 1.6; x.strokeStyle = C.brace; x.beginPath(); for (let d = 0; d < W; d += 24) x[d ? "lineTo" : "moveTo"](ax + d * gu, Y(misura(t - d * .00026).h / 2)); for (let d = 0; d < A; d += 24) x[d ? "lineTo" : "moveTo"](X(misura(t - d * .00026).w / 2), ay + d * gu); x.stroke(); x.setLineDash([]); }
  
  const sc = mix(piede ? .46 : lim(W / 1900, .55, 1), piede ? .38 : lim(W / 3000, .44, .62), indietro), pt = posa(pr(t, .62, .98), 6, 6) * (1 - pr(t, DENTRO - .2, DENTRO)); let ra = 9, rf = 0;
  for (const [t0, r0] of [[.66, .12], [T1 - .06, .4]]) { const an = pr(t, t0, t0 + .7); if (an <= 0 || an >= 1) continue; const r = E.fuori(an) * A * r0; if (r0 > .2) { ra = r / A; rf = .022 * (1 - an) ** 1.4 * lim(an * 9); } x.globalAlpha = (1 - an) ** 1.6 * .9; x.lineWidth = 3.4 * (1 - an) + .6; x.strokeStyle = C.brace; x.beginPath(); x.arc(ax, ay, 9 + r, 0, 7); x.stroke(); }
  x.globalAlpha = 1; if (pt > 0) { x.fillStyle = C.brace; x.beginPath(); x.arc(ax, ay, 20 * sc * pt, 0, 7); x.fill(); x.fillStyle = "#fff"; x.beginPath(); x.arc(ax, ay, 8.6 * sc * pt, 0, 7); x.fill(); }
  const q = misura(t - .012), r = misura(t + .012), vx = (r.w - q.w) / 2 / .024 * z, arr = E.io(pr(t, .4, .94)), lascia = E.dentro(pr(t, T1 + .62, T1 + 1.16)), incl = lim(vx / A * .12, -.5, .5) - Math.sin(Math.PI * arr) * .5, preme = E.io(pr(t, T1 - .1, T1)) * (1 - pr(t, T1 + .55, T1 + .66));
  if (arr > 0 && lascia < 1) freccia(x, mix(W * 1.05, ax, arr) + lascia * W * .4, mix(A * 1.08, ay, arr) - Math.sin(Math.PI * arr) * A * .16 + lascia * A * .6, sc * mix(3, 2.5, indietro), incl + lascia * .5, preme);
  const en = posa(pr(t, .78, 1.3), 7, 6), fuori = E.dentro(pr(t, T1 + .62, T1 + 1)), l = misura(t - .035), es = sc * mix(.5, 1, en) * (1 - fuori * .4); if (en > 0 && fuori < 1) { x.globalAlpha = lim(en * 1.6) * (1 - fuori); const ex = Math.min(X(l.w / 2) + 157 * sc, W - 250 * es - 10), ey = Math.min(Y(l.h / 2) + 166 * sc, A - 210 * es - 10); etichetta(x, ex, ey, es, m.l, true, D); etichetta(x, ex, ey + 106 * es, es, m.a, false, D); }
  x.globalAlpha = 1;
  
  const d = .008, o0 = occhio(t - d), o1 = occhio(t + d), m0 = misura(t - d), m1 = misura(t + d), cvx = (o1.X(m1.w / 2) - o0.X(m0.w / 2)) / (2 * d), cvy = (o1.Y(m1.h / 2) - o0.Y(m0.h / 2)) / (2 * d), vz = Math.log(o1.z / o0.z) / (2 * d), tr = E.fuori(pr(t, T1, T1 + .1)) * (1 - pr(t, DENTRO - .1, DENTRO + .2)), calmo = pr(t, .2, .5) * (1 - pr(t, FUORI - .22, FUORI - .03));
  lente(carta, { c: [ax / W, ay / A], v: [lim(cvx * .034 / W, -.11, .11) * tr, lim(cvy * .034 / A, -.15, .15) * tr], ce: [.5, .5], sig: piede ? .22 : .34, b: lim(vz * .085, -.34, .34) * calmo, z: lim(vz * .03, -.16, .16) * calmo, col: .1, ra, rf }); }

const respiro = () => new Promise(r => { requestAnimationFrame(() => r()); setTimeout(r, 200); });
const attendi = (vero, s) => new Promise(ok => { const nato = performance.now(), guarda = () => vero() || performance.now() - nato > s * 1000 ? ok(vero()) : setTimeout(guarda, 40); guarda(); });



export async function raccogli(d) { await attendi(() => window.mkMacPronto || window.mkMacNiente, 12); const F = M.FOTO.mac, v = F && F.pronta && window.mkMac.film && window.mkMac.film(); if (!v) return false;
  const apri = fetch(d.file).then(r => r.blob()).then(b => createImageBitmap(b)), testo = document.fonts.load('600 20px Urbanist').catch(() => {}); if (!await attendi(() => v.readyState >= 2 && !v.seeking && v.currentTime > 1, 5)) return false;
  dati = d; vetro = document.createElement("canvas"); carta = tela(8, 8); sfondo = tela(8, 8); lente = accendi(vetro); if (!lente) return false; x = carta.getContext("2d", { alpha: false }); vetro.className = "tiro"; vetro.setAttribute("aria-hidden", "true"); document.body.append(vetro);
  foto = await apri; film = v; campiona(v); await testo; return true; }


export async function prepara(nome) { const mk = window.mkMac, S = M.stato;
  const era = { fuori: S.fuori, dentro: S.dentro, quanto: S.quanto, bianco: S.bianco, vedi: S.vedi, sale: S.sale, lato: S.lato, mF: Object.assign({}, S.mF) };
  try { Object.assign(S, { fuori: nome, dentro: null, quanto: 0, bianco: 0 }); misure(); copia(); for (const t of [0, .4, .7, 1, 1.15, 1.35, 1.6, 1.85, 2.2, 2.6, 3.2]) { disegna(t); await respiro(); }
    
    Object.assign(S, { fuori: "mac", vedi: 0, sale: 1 }); mk.uscita(1); for (let i = 0; i < 3; i++) { mk.passo(performance.now(), 0); M.disegna(); await respiro(); } } finally { Object.assign(S, era); M.disegna(); }
  addEventListener("resize", () => { if (!vetro.isConnected) return; misure(); if (S.fuori === nome) copia(); }); window.mkTiro = { a: disegna, T1, DENTRO, FUORI }; }


let nastri = false, angoli = false, aperto = false;
function esci(s, ms, apri) { const S = M.stato, p = pr(s, 0, USCITA), u = 1 - (p < .5 ? 8 * p ** 4 : 1 - (-2 * p + 2) ** 4 / 2), gira = 1 - E.io(pr(s, .12, USCITA + .12)); window.mkMac.uscita(u, gira); window.mkMac.passo(ms, 0);
  if (!nastri && s > USCITA * .56) { nastri = true; S.vedi = 1; window.mkNastri && window.mkNastri.entra(); } M.disegna();
  if (!aperto && s > USCITA * .62) { aperto = true; apri(); } if (!angoli && s > USCITA * .86) { angoli = true; window.mkAngoliVia = true; dispatchEvent(new Event("mk:angoli")); } return s >= USCITA + .14; }


export function parti(apri, fatto) { let t = 0, prima = 0, via = false; const S = M.stato; copia(); disegna(0); vetro.style.visibility = "visible";
  requestAnimationFrame(function passo(ms) { t += prima ? Math.min(.034, (ms - prima) / 1000) : 0; prima = ms; if (vetro.isConnected && (t < FUORI + .2)) disegna(t);
    if (!via && t > PARTE) { via = true; window.mkMac.avvia().catch(() => {}); }
    if (t > FUORI) { if (S.fuori !== "mac") { Object.assign(S, { fuori: "mac", dentro: null, quanto: 0, bianco: 0, vedi: 0, sale: 1 }); vetro.style.opacity = 0; } if (t > FUORI + .2) vetro.remove(); if (esci(t - FUORI, ms, apri)) { window.mkMac.guidaVia(); foto.close && foto.close(); return fatto(); } }
    requestAnimationFrame(passo); }); }
