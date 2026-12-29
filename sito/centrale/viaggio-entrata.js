






import * as T from "three";
import * as P from "./viaggio-shader.js";
import { geoCroce } from "./viaggio-croci.js";
const PRIMA = 46, AVVITA = 78, PIEGA = 62, FIANCO = 12;      
export const VARCO = PRIMA + AVVITA, INIZIO = VARCO + PIEGA, PARTE = PRIMA + 14;      
const liscio = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };

export function strada(z, telefono) { if (z >= VARCO) return [-FIANCO * (1 + Math.cos((z - VARCO) / PIEGA * Math.PI)) / 2, 0];      
  const x = Math.max(0, (z - PRIMA) / AVVITA), r = (telefono ? 11 : 25) * (1 - liscio(0, 1, x)), t = 1.15 - 1.6 * Math.pow(x, 1.3); return [Math.cos(t) * r - FIANCO, Math.sin(t) * r * .8]; }
export function creaEntrata({ scena, comuni, premolt, spesso, telefono }) {
  const S = telefono ? 13 : 22, APRE = telefono ? 3.4 : 5.2;      
  const G = new T.Group(), ruota = new T.Group(), g = geoCroce([[0, 1]]), bracci = [0, 1, 2, 3].map(i => { const perno = new T.Group(), o = new T.Mesh(g, new T.ShaderMaterial({ ...premolt, depthTest: true, side: T.DoubleSide, vertexShader: P.CROCE_V, fragmentShader: P.CROCE_F, uniforms: { ...comuni, uSpesso: spesso, uNebbia: { value: .012 }, uDa: { value: 90 }, uForza: { value: 1 } } }));
    o.frustumCulled = false; o.renderOrder = 2; perno.rotation.z = -i * Math.PI / 2; perno.add(o); ruota.add(perno); return o; }); G.add(ruota); G.scale.setScalar(S); G.position.set(-FIANCO, .5, -VARCO); scena.add(G);
  return { centro: G.position, S,
    
    guarda: manca => .8 * liscio(16, 52, manca), storta: manca => .6 * liscio(6, 74, manca), corre: manca => liscio(44, 3, manca) * liscio(-34, 0, manca),
    passo(manca, ora) { const a = liscio(60, 9, manca); ruota.rotation.z = Math.sin(ora * .22) * .07 * (1 - a); bracci.forEach((o, i) => { const k = liscio(i * .1, .7 + i * .1, a); o.position.y = k * APRE / S; o.rotation.y = k * Math.PI / 2; }); } };
}
