
export const C = { nero: "#0a0909", carta: "#eef1f5", brace: "#7a2226", vivo: "#b8444a", grigio: "#8d8986" };
export const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), pr = (t, a, b) => lim((t - a) / (b - a)), mix = (a, b, t) => a + (b - a) * t;
export const E = { fuori: t => 1 - (1 - t) ** 3, fuori5: t => 1 - (1 - t) ** 5, dentro: t => t * t * t, io: t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2, io5: t => t < .5 ? 16 * t ** 5 : 1 - (-2 * t + 2) ** 5 / 2 };

export const posa = (t, k = 7.2, w = 6.6) => t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.exp(-k * t) * (Math.cos(w * t) + k / w * Math.sin(w * t));

export const tiro = u => u <= 0 ? 0 : u >= 1 ? 1 : (u < .24 ? -.055 * Math.sin(Math.PI * u / .24) ** 2 : 0) + posa((u - .13) / .87);
export const caso = (i, j = 0, k = 0) => { let h = Math.imul(i + 11, 374761393) + Math.imul(j + 7, 668265263) + Math.imul(k + 3, 1274126177) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
export const tela = (w, h) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
const F = (peso, corpo) => `${peso} ${corpo}px Urbanist, "Segoe UI", sans-serif`;

export function freccia(x, a, b, s, incl, preme) { x.save(); x.translate(a, b); x.rotate(incl); s *= 1 - preme * .16; x.scale(s, s); x.beginPath(); x.moveTo(0, 0); x.lineTo(17, 46); x.quadraticCurveTo(19, 50, 22, 46); x.lineTo(30, 31); x.lineTo(46, 24); x.quadraticCurveTo(50, 21, 46, 18); x.closePath(); x.lineJoin = "round"; x.lineWidth = 4.2; x.strokeStyle = "#fff"; x.fillStyle = "#121111"; x.stroke(); x.fill(); x.restore(); }

let cn;
export function rotola(x, v, a, b, corpo, dpr) { v = Math.max(0, v); if (Math.abs(v - Math.round(v)) < .04) v = Math.round(v); const n = String(Math.round(v)).length, l = corpo * .6, h = corpo * 1.3, w = l * n + 8, alto = corpo * 1.5; cn ||= tela(8, 8);
  const cw = Math.ceil(w * dpr), ch = Math.ceil(alto * dpr); if (cn.width < cw || cn.height !== ch) { cn.width = Math.max(cw, cn.width); cn.height = ch; } const y = cn.getContext("2d"); y.setTransform(1, 0, 0, 1, 0, 0); y.globalCompositeOperation = "source-over"; y.clearRect(0, 0, cn.width, cn.height); y.setTransform(dpr, 0, 0, dpr, 0, 0); y.font = F(600, corpo); y.textAlign = "center"; y.fillStyle = C.carta;
  for (let i = 0; i < n; i++) { const p = 10 ** (n - 1 - i), u = v / p, base = Math.floor(u), r = p === 1 ? u - base : lim((u - base - (1 - 1 / p)) * p); for (const k of [0, 1]) y.fillText(String((base + k) % 10), i * l + l / 2 + 4, corpo * 1.1 + (k - r) * h); }
  y.globalCompositeOperation = "destination-in"; const g = y.createLinearGradient(0, 0, 0, alto); g.addColorStop(.06, "transparent"); g.addColorStop(.3, "#000"); g.addColorStop(.8, "#000"); g.addColorStop(1, "transparent"); y.fillStyle = g; y.fillRect(0, 0, w + 4, alto); x.drawImage(cn, 0, 0, cw, ch, a - 4, b - corpo * 1.1, cw / dpr, ch / dpr); }
export function etichetta(x, a, b, s, v, attiva, dpr) { x.save(); x.translate(a, b); x.scale(s, s); x.beginPath(); x.roundRect(0, 0, 250, 92, 20); x.fillStyle = "#1c1a19"; x.fill(); x.lineWidth = 3; x.strokeStyle = attiva ? C.vivo : "#2b2927"; x.stroke(); rotola(x, v, 28, 60, 40, dpr * s); x.font = F(500, 32); x.textAlign = "right"; x.fillStyle = C.grigio; x.fillText("px", 222, 58); x.restore(); }


let pic = null;
export const campiona = im => { const nx = 40, ny = Math.round(nx * im.videoHeight / im.videoWidth), c = tela(nx, ny), y = c.getContext("2d", { willReadFrequently: true }); y.imageSmoothingQuality = "high"; y.drawImage(im, 0, 0, nx, ny); pic = { nx, ny, d: y.getImageData(0, 0, nx, ny).data }; };      
export function quadretti(x, im, a, b, w, h, p, t, cover) { if (p <= 0) return; if (p >= 1) return cover(); const nx = pic?.nx || 40, ny = pic?.ny || 28, cw = w / nx, ch = h / ny, passo = Math.floor(t * 15);
  if (!pic) { x.save(); x.beginPath(); x.rect(a, b, w, h); x.clip(); x.globalAlpha = p; cover(); x.restore(); return; }
  const finiti = new Path2D(); let ci = false; const d = pic.d; x.save(); x.beginPath(); x.rect(a, b, w, h); x.clip();
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const n = caso(i, j, 5), n2 = caso(i + 91, j, 5), via = ((1 - i / nx) * .5 + (1 - j / ny) * .5) * .46, p0 = via + (n - .5) * .16 + .04, p1 = p0 + .22 + n2 * .1, p2 = p1 + .13 + n * .1; if (p < p0) continue;
    const X = a + i * cw, Y = b + j * ch, q = (j * nx + i) * 4; if (p > p2) { finiti.rect(X - .5, Y - .5, cw + 1, ch + 1); ci = true; continue; }
    if (p > p1) { const k = .35 + pr(p, p1, p2) * .65; x.fillStyle = `rgb(${mix(140, d[q], k)},${mix(38, d[q + 1], k)},${mix(44, d[q + 2], k)})`; } else { const v = caso(i + passo * 3, j + passo * 7, 9); x.fillStyle = v > .93 ? "#f4e4e4" : v > .8 ? "#cf7377" : v > .55 ? "#a32c33" : v > .28 ? "#6b1a1f" : "#38090c"; x.globalAlpha = .35 + .65 * pr(p, p0, p0 + .05); }
    x.fillRect(X, Y, cw + .7, ch + .7); x.globalAlpha = 1; }
  if (ci) { x.clip(finiti); cover(); } x.restore(); }
