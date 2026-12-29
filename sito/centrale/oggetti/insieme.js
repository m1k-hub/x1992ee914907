
import { creaBase } from "./base.js";
import { uiux, sviluppo, webgl } from "./uno.js";
import { negozio, marchio, video } from "./due.js";
export async function creaOggetti({ R3, comuni, respiro }) { const B = await creaBase({ R3, comuni }), o = []; await respiro(); for (const fa of [uiux, sviluppo, webgl, negozio, marchio, video]) { const vede = { value: 1 }, s = await fa(B, vede, new URL("../carte/06-video.mp4", import.meta.url).href); s.vede = vede; o.push(s); await respiro(); } return { B, servizi: o }; }
