
import * as T from "three";
import { COL, liscio, mischia } from "./base.js";



export async function uiux(B, vede) { const { mat, lastra, estrudi, pezzo, foglio, asta, tendi, vivo, spingi, metti, disegno, scrivi } = B, G = new T.Group(), M = o => mat(vede, o), DS = .045;
  const bianco = M(), bordo = M({ colore: COL.bordo }), grigio = M({ colore: COL.grigio }), nero = M({ colore: COL.nero });
  const pagina = await B.immagine("pagina.webp"); pagina.repeat.set(1, 1280 / (4.6 / 2.875) / 2198);
  const S = new T.Group(); G.add(S); pezzo(lastra(4.6, 2.875, .05), nero, S); const v = pezzo(foglio(4.584, 2.859), M({ acceso: pagina }), S); v.position.z = .0265;
  
  const W = new T.Group(); G.add(W); pezzo(lastra(2.56, 1.6, DS), bianco, W); [[0, .68, 2.36, .05, nero], [-.42, .12, 1.52, .86, grigio], [.81, .47, .74, .035, nero], [.81, .36, .74, .035, nero], [.7, .25, .52, .035, nero], [.62, -.23, .36, .14, bordo], [-.8, -.55, .76, .3, grigio], [0, -.55, .76, .3, grigio], [.8, -.55, .76, .3, grigio]].forEach(([x, y, w, h, m]) => { const b = pezzo(lastra(w, h, .03), m, W); b.position.set(x, y, .036); });
  const lega2 = (g, l) => l.forEach(([a, b, c, d]) => tendi(pezzo(asta(), grigio, g), new T.Vector3(a, b, 0), new T.Vector3(c, d, 0)));
  
  const A = new T.Group(); G.add(A); [[0, .6, .56, .36, bordo], [-.8, -.3, .5, .62, bianco], [0, -.3, .5, .62, bianco], [.8, -.3, .5, .62, bianco]].forEach(([x, y, w, h, m]) => { const b = pezzo(lastra(w, h, DS), m, A); b.position.set(x, y, 0); }); lega2(A, [[0, .42, 0, .2], [-.8, .2, .8, .2], [-.8, .2, -.8, .01], [0, .2, 0, .01], [.8, .2, .8, .01]]);
  
  const R = new T.Group(); G.add(R); [[-.95, 0, .5, .3, bianco], [0, Math.PI / 4, .4, .4, bordo], [.95, 0, .5, .3, bianco]].forEach(([x, g, w, h, m]) => { const b = pezzo(lastra(w, h, DS), m, R); b.position.x = x; b.rotation.z = g; }); lega2(R, [[-.7, 0, -.283, 0], [.283, 0, .7, 0]]);
  
  const U = new T.Group(); G.add(U); const tondo = new T.Shape(); tondo.absarc(0, .4, .27, 0, Math.PI * 2); pezzo(estrudi(tondo, .06, .005, 1, 48), bianco, U); const spalle = new T.Shape(); spalle.moveTo(-.52, -.5); spalle.lineTo(.52, -.5); spalle.absarc(0, -.5, .52, 0, Math.PI, false); pezzo(estrudi(spalle, .06, .005, 1, 48), bianco, U);
  
  const nomi = ["Persona", "Percorso", "Mappa", "Bozza"].map(t => { const c = disegno(760, 160, x => scrivi(x, t, 10, 112, 104, { col: "#e9e7e3" })), m = pezzo(foglio(1.52, .32), M({ mappa: c, acceso: c, sopra: true }), G); m.receiveShadow = false; return m; });
  const lega = [0, 1, 2, 3].map(() => pezzo(asta(), grigio, G)), segni = [0, 1, 2, 3].map(() => pezzo(lastra(.075, .075, .075), bordo, G));
  const P = [U, R, A, W, S].map((o, i) => vivo(o, { raggio: i === 4 ? .5 : .3, forza: i === 4 ? .15 : .4 })), DOVE = [[-3.2, -.3, -.4, 0, .28, 0], [-3.0, 1.75, -1.1, .02, .22, 0], [-.15, 1.95, -1.3, .02, .08, 0], [3.15, 1.45, -.9, .02, -.2, 0], [.25, -.95, 1.0, .02, .06, 0]], NOMI = [[.24, -.78, .1], [-.44, -.52, .1], [-.29, -.92, .1], [-.52, 1.04, .1]], a = new T.Vector3(), b = new T.Vector3(), ESCE = [[0, .56], [.98, 0], [.86, -.24], [0, -.66]], ARRIVA = [[0, -.25], [-.86, -.24], [-1.04, 0], [0, 1.22]];      
  return { G, passo({ d, apre, ora, dt, cam }) { P.forEach(p => spingi(p, dt, cam)); const su = (1 - apre) * -5; pagina.offset.y = 1 - pagina.repeat.y - (.5 - .5 * Math.cos(ora * .3)) * (1 - pagina.repeat.y) * .94;
    P.forEach((p, i) => { const k = i === 4 ? liscio(-.22, .02, d) : liscio(-.2 + i * .022, .01 + i * .022, d), t = DOVE[i], g = Math.sin(ora * .55 + i * 1.9) * .035; metti(p, t[0] * k, t[1] * k + g + su, mischia(i === 4 ? 0 : -.5 - i * .06, t[2], k), t[3] * k, t[4] * k + (i < 4 ? (1 - k) * .5 : 0), t[5]); p.o.scale.setScalar(i === 4 ? mischia(1.12, .84, k) : Math.max(.001, liscio(0, .8, k))); p.o.visible = i === 4 || k > .02;
      if (i < 4) { const n = nomi[i], q = liscio(.6, 1, k); n.visible = q > .01; n.scale.setScalar(Math.max(.001, q)); n.position.copy(p.o.position); n.position.x += NOMI[i][0]; n.position.y += NOMI[i][1]; n.position.z += NOMI[i][2]; } });
    for (let i = 0; i < 4; i++) { a.copy(P[i].o.position); b.copy(P[i + 1].o.position); a.x += ESCE[i][0]; a.y += ESCE[i][1]; b.x += ARRIVA[i][0]; b.y += ARRIVA[i][1]; tendi(lega[i], a, b); const k = liscio(-.02, .06, d); lega[i].visible = lega[i].visible && P[i].o.visible; const t = (ora * .3 + i * .25) % 1; segni[i].visible = k > .3 && lega[i].visible; segni[i].position.lerpVectors(a, b, t); segni[i].quaternion.copy(lega[i].quaternion); segni[i].scale.setScalar(Math.max(.001, Math.min(1, Math.sin(Math.PI * t) * 3)) * k); } } }; }


export async function sviluppo(B, vede) { const { mat, lastra, pezzo, foglio, lettere, vivo, spingi, metti, disegno, scrivi, asta, tendi } = B, G = new T.Group(), I = new T.Group(), M = o => mat(vede, o); G.add(I); const L = 4.6, H = L * .625;
  const [casa, linee, menu, bottone] = await Promise.all(["casa", "linee", "menu", "bottone"].map(n => B.immagine(n + ".webp")));
  const RIGHE = [["<section", " class=", '"casa"', ">"], ["  <h1>", "Ogni stanza, su misura.", "", "</h1>"], ["  <canvas", " id=", '"modello"', "></canvas>"], ["  <button>", "Entra in casa", "", "</button>"], ["</section>", "", "", ""], ["", "", "", ""], ["const", " luce = ", "new", " Luce(sera);"], ["const", " casa = ", "await", " carica(modello);"], ["scena", ".aggiungi(casa, luce);", "", ""], ["", "", "", ""], ["bottone", ".quando(", '"clic"', ", () => {"], ["  camera", ".vai(ingresso, ", "1.2", ");"], ["  titolo", ".esce();", "", ""], ["});", "", "", ""]];
  const codice = disegno(1600, 1000, (x, w, h) => { x.fillStyle = "#151517"; x.fillRect(0, 0, w, h); RIGHE.forEach((r, i) => { let px = 120; const py = 100 + i * 63; scrivi(x, String(i + 1), 76, py, 30, { col: "#5b5a5d", tipo: "Consolas", stretto: 0, dove: "right" }); r.forEach((t, k) => { scrivi(x, t, px, py, 42, { col: k === 0 ? "#c9565e" : k === 2 ? "#a9a6a0" : "#dcd9d3", tipo: "Consolas", stretto: 0 }); px += x.measureText(t).width; }); }); });
  const bianco = M(), nero = M({ colore: COL.nero }), grigio = M({ colore: COL.grigio }), DS = .045;
  const piano = (t, m) => { const g = new T.Group(); pezzo(lastra(L, H, DS), m, g); const f = pezzo(foglio(L - .014, H - .014), M({ acceso: t }), g); f.position.z = DS / 2 + .0015; return g; };
  const barra = (t, x0, y0, x1, y1) => { const w = (x1 - x0) * L, h = (y1 - y0) * L, g = new T.Group(), q = new T.Group(); q.add(g); g.position.set(((x0 + x1) / 2 - .5) * L, (.3125 - (y0 + y1) / 2) * L, 0); pezzo(lastra(w, h, .04), bianco, g); const f = pezzo(foglio(w - .012, h - .012), M({ acceso: t }), g); f.position.z = .0215; q.userData.g = g; return q; };
  const titolo = new T.Group(); pezzo(lettere("TITOLO", { w: L, d: .03, b: .002 }), bianco, titolo); const press = barra(bottone, .4387, .2969, .5613, .3325);
  const P = [piano(codice, nero), piano(linee, bianco), piano(casa, nero), titolo, barra(menu, .2062, .0125, .7937, .0488), press].map(o => { I.add(o); return vivo(o, { raggio: .5, forza: .1 }); }), Z = [-2.7, -1.35, 0, .7, 1.15, 1.6], SX = [-1.25, -.55, 0, 0, 0, 0], SY = [.95, .45, 0, 0, 0, 0], CH = [-.16, -.08, 0, .05, .05, .05], pali = [0, 1, 2, 3].map(() => pezzo(asta(.006), grigio, I)), a = new T.Vector3(), b = new T.Vector3();
  return { G, passo({ d, apre, ora, dt, cam }) { P.forEach(p => spingi(p, dt, cam)); const A = liscio(-.24, .03, d) * (1 + Math.sin(ora * .5) * .02); I.rotation.set(mischia(.02, .1, A), mischia(.06, .3, A) + Math.sin(ora * .3) * .03 * A, 0); I.scale.setScalar(mischia(1.12, .98, A)); I.position.set(mischia(0, 1.0, A), (1 - apre) * -5 + Math.sin(ora * .6) * .03, 0);
    P.forEach((p, i) => metti(p, SX[i] * A, SY[i] * A, mischia(CH[i], Z[i], A))); const c = Math.pow(Math.max(0, Math.sin(ora * 1.3)), 24); press.userData.g.position.z = -c * .16 * A;      
    pali.forEach((m, i) => { const x = (i % 2 ? 1 : -1) * (L / 2 - .05), y = (i > 1 ? 1 : -1) * (H / 2 - .05); a.set(x, y, 0).add(P[0].o.position); b.set(x, y, 0).add(P[2].o.position); tendi(m, a, b); }); } }; }


export async function webgl(B, vede) { const { mat, lastra, pezzo, vivo, spingi, metti } = B, G = new T.Group(), rosso = mat(vede, { colore: COL.bordo }), chiaro = mat(vede);
  const croce = (m, mt) => { const C = new T.Group(), g = lastra(m * .24, m * .92, m * .24, .008, .006); [[0, 1], [0, -1], [1, 0], [-1, 0]].forEach(([x, y]) => { const b = pezzo(g, mt, C); b.position.set(x * m * .6, y * m * .6, 0); if (x) b.rotation.z = Math.PI / 2; }); return C; };
  const P = [[0, 0, 0, 1.2, 1], [-1.95, .85, -1, .56, 0], [2.5, .1, -.6, .5, 0], [1.75, 1.35, -1.4, .7, 0], [-1.35, -1.3, .7, .38, 1], [.3, 2.05, .3, .28, 1], [-2.8, -.45, -2.2, .85, 0], [-1.45, -.12, 6.9, .62, 0, 1], [1.45, -.95, 6.1, .54, 1, 1]].map(([x, y, z, m, r, esce], i) => { const o = croce(m, r ? rosso : chiaro); G.add(o); return { ...vivo(o, { libero: true, raggio: i ? .24 : .34, forza: .8 }), x, y, z, i, esce }; });
  return { G, passo({ d, apre, ora, dt, cam }) { P.forEach(p => { spingi(p, dt, cam); const i = p.i, e = liscio(i * .05, .5 + i * .05, apre), u = p.esce ? liscio(-.26, .02, d) : 1; metti(p, p.x * mischia(.15, 1, u), mischia(0, p.y, u) - (1 - e) * 5.5 + Math.sin(ora * .8 + i * 2.1) * .05, p.z * u, ora * .16 + i * 1.7 + d * 1.6, ora * .22 + i * 2.3, ora * .06 + i); }); } }; }
