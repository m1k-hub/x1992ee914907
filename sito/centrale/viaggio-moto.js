


import * as T from "three";
export function creaMoto() {
  const X = 64, Y = 36, dati = new Float32Array(X * Y * 4), trama = new T.DataTexture(dati, X, Y, T.RGBAFormat, T.FloatType); trama.minFilter = trama.magFilter = T.LinearFilter; trama.needsUpdate = true;
  let da = null, a = null, vivo = 0; const RAGGIO = .30, FORZA = 1.05, FRENA = 3, TORNA = 1.15;
  addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; a = [e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2]; }, { passive: true }); document.addEventListener("pointerleave", () => { da = a = null; });
  function passo(dt) { let dx = 0, dy = 0; if (a) { if (da) { dx = a[0] - da[0]; dy = a[1] - da[1]; } da = a.slice(); } const spinge = dx * dx + dy * dy > 1e-8, l = Math.hypot(dx, dy); if (l > .25) { dx *= .25 / l; dy *= .25 / l; } if (spinge) vivo = 5; if (vivo <= 0) return; vivo -= dt;
    const f = Math.exp(-FRENA * dt), t = Math.exp(-TORNA * dt), forma = innerWidth / innerHeight;
    for (let j = 0, i = 0; j < Y; j++) for (let k = 0; k < X; k++, i += 4) { if (spinge) { const x = ((k + .5) / X * 2 - 1 - a[0]) * forma, y = (j + .5) / Y * 2 - 1 - a[1], q = (x * x + y * y) / (RAGGIO * RAGGIO); if (q < 5) { const w = Math.exp(-q) * FORZA; dati[i + 2] += dx * w; dati[i + 3] += dy * w; } }
      dati[i] = (dati[i] + dati[i + 2] * dt) * t; dati[i + 1] = (dati[i + 1] + dati[i + 3] * dt) * t; dati[i + 2] *= f; dati[i + 3] *= f; } if (vivo <= 0) dati.fill(0); trama.needsUpdate = true; }
  return { trama, passo, vivo: () => vivo > 0 };
}
