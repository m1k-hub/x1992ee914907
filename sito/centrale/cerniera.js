











(function () {
  const M = window.mkMosso; if (!M || !M.gl2) return;
  const gl = M.gl, S0 = M.stato, R = document.documentElement;
  const V = "#version 300 es\nlayout(location = 0) in vec2 p; out vec2 v; void main() { v = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }", T = "#version 300 es\nprecision highp float;\n";
  const programma = fr => M.prepara(V, T + fr).then(pr => { const posti = {}; return { pr, u: n => n in posti ? posti[n] : (posti[n] = gl.getUniformLocation(pr, n)) }; });      
  function trama(n, dati, copie) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, n, n, 0, gl.RGBA, gl.UNSIGNED_BYTE, dati); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); if (copie) gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, copie ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); return t; }

  
  let rumore, disturbo, SFONDO, FUSIONE = null, ENTRA, pronto = false;
  const N2 = window.mkEntrata, dentroMac = () => N2 && window.mkMac && window.mkMac.pronto() && window.mkMac.vetro;      
  
  function conta() {
    let s0 = 20261205; const caso = () => { s0 |= 0; s0 = s0 + 0x6D2B79F5 | 0; let t = Math.imul(s0 ^ s0 >>> 15, 1 | s0); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const griglia = (px, py) => { const g = new Float32Array(px * py).map(caso); return (u, v) => { const x = u * px, y = v * py, xi = Math.floor(x), yi = Math.floor(y); let fx = x - xi, fy = y - yi; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
      const a = g[(yi % py) * px + xi % px], b = g[(yi % py) * px + (xi + 1) % px], c = g[((yi + 1) % py) * px + xi % px], d = g[((yi + 1) % py) * px + (xi + 1) % px]; return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy; }; };
    const nuvola = (ottave, base) => { const gs = Array.from({ length: ottave }, (_, o) => griglia(base << o, base << o)); return (u, v) => { let s = 0, a = .5, tot = 0; for (const g of gs) { s += g(u, v) * a; tot += a; a *= .5; } return s / tot; }; };
    const stringi = (x, k) => Math.min(1, Math.max(0, (x - .5) * k + .5));
    
    const nR = 256, datiR = new Uint8Array(nR * nR * 4), fR = nuvola(2, 5);
    for (let i = 0; i < nR * nR; i++) { datiR[i * 4] = datiR[i * 4 + 1] = datiR[i * 4 + 2] = stringi(fR((i % nR) / nR, (i / nR | 0) / nR), 2.4) * 255; datiR[i * 4 + 3] = 255; }
    
    const N = 1024, datiD = new Uint8Array(N * N * 4), grana = nuvola(4, 40), larga = nuvola(3, 7), filiV = griglia(340, 7), filiO = griglia(7, 340), macchie = nuvola(2, 4), blocchi = new Float32Array(N * N).fill(.3), toni = [0, .12, .25, .4, .55, .7, .85, 1];
    for (let k = 0; k < 980; k++) { const picc = k >= 540, w = picc ? 4 + caso() * 24 | 0 : 14 + caso() * caso() * 200 | 0, h = picc ? 3 + caso() * 12 | 0 : 10 + caso() * caso() * 160 | 0, x0 = caso() * N | 0, y0 = caso() * N | 0, val = toni[caso() * 8 | 0];
      for (let y = 0; y < h; y++) { const riga = ((y0 + y) % N) * N; for (let x = 0; x < w; x++) blocchi[riga + (x0 + x) % N] = val; } }
    const fini = new Float32Array(N * N).fill(.5); for (let k = 0; k < 9000; k++) { const w = 3 + caso() * caso() * 26 | 0, h = 2 + caso() * caso() * 14 | 0, x0 = caso() * N | 0, y0 = caso() * N | 0, val = caso();
      for (let y = 0; y < h; y++) { const riga = ((y0 + y) % N) * N; for (let x = 0; x < w; x++) fini[riga + (x0 + x) % N] = val; } }
    for (let i = 0; i < N * N; i++) { const u = (i % N) / N, v = (i / N | 0) / N;
      datiD[i * 4] = stringi(grana(u, v) * .5 + larga(u, v) * .24 + filiV(u, v) * .15 + filiO(u, v) * .11, 1.25) * 255; datiD[i * 4 + 1] = blocchi[i] * 255; datiD[i * 4 + 2] = stringi(macchie(u, v), 1.5) * 255; datiD[i * 4 + 3] = fini[i] * 255; }
    return [nR, datiR, N, datiD]; }
  const disturbi = () => new Promise(fatto => { const qui = () => setTimeout(() => fatto(conta()), 0);
    try { const w = new Worker(URL.createObjectURL(new Blob(["const r = (" + conta + ")(); postMessage(r, [r[1].buffer, r[3].buffer]);"], { type: "text/javascript" }))); w.onmessage = e => { w.terminate(); fatto(e.data); }; w.onerror = () => { w.terminate(); qui(); }; } catch (e) { qui(); } });
  async function prepara() {
    const conti = disturbi(), programmi = [];
    if (N2) programmi.push(programma(N2.SHADER).then(p => { ENTRA = p; }));
    programmi.push(programma(`in vec2 v; out vec4 esce; uniform sampler2D t; void main() { esce = texture(t, vec2(v.x, 1. - v.y)); }`).then(p => { COPIA = p; }));
    tFoglio = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tFoglio); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);      

    
    
    
    
    
    
    
    
    
    programmi.push(programma(`in vec2 v; out vec4 esce; uniform sampler2D tRumore; uniform vec3 uC1, uC2; uniform float uOra, uForma, uScorri; uniform vec2 uColonna;
      float caso(vec2 q) { vec3 a = fract(vec3(q.xyx) * .1031); a += dot(a, a.yzx + 33.33); return fract((a.x + a.y) * a.z); }
      void main() { vec2 p = vec2(v.x * uForma, v.y - uScorri); float t = uOra * .025;
        vec2 a = vec2(texture(tRumore, mat2(.94, .34, -.34, .94) * p * .15 + vec2(t * .5, -t * .3)).r, texture(tRumore, mat2(.8, -.6, .6, .8) * p * .13 + vec2(-t * .35, t * .45) + .37).r) - .5;
        vec2 q = p + a * 1.15; float m = texture(tRumore, mat2(.6, .8, -.8, .6) * q * .2 + vec2(-t * .6, t * .2)).r;
        float onda = .5 + .5 * sin(q.x * 2.5 + q.y * 3.3 + m * 3.2 + t * 7.);
        vec3 col = mix(uC1, uC2, smoothstep(.12, 1., onda) * (.4 + .6 * m));
        col *= mix(.28, .50, smoothstep(.07, .30, col.g));
        if (v.x > uColonna.x && v.x < uColonna.y) col = mix(vec3(.068, .070, .074), col, .42) + .012;
        col += (caso(gl_FragCoord.xy + fract(uOra) * 61.) - .5) * .012;
        esce = vec4(col, 1.); }`).then(p => { SFONDO = p; }));

    
    const fonde = () => programma(`in vec2 v; out vec4 esce;
      uniform sampler2D tUna, tDue, tDisturbo; uniform float uAvanti, uForma, uOra, uPend, uOnda, uBlocchi, uArco, uPara, uBordo, uQuadri, uFrangia, uSfuma, uPolvere, uPulito, uIride, uBagliore;
      float caso(vec2 q) { vec3 a = fract(vec3(q.xyx) * .1031); a += dot(a, a.yzx + 33.33); return fract((a.x + a.y) * a.z); }
      float rampa(float x, float larga, float av) { float fronte = mix(-larga, 1., av); return clamp((fronte + larga - x) / larga, 0., 1.); }
      vec3 arco(sampler2D t, vec2 uv, float forza, float sfasa) { vec3 somma = vec3(0.), pesi = vec3(0.); vec2 c = uv - .5; float d2 = dot(c, c);
        for (int i = 0; i < 12; i++) { float k = (float(i) + sfasa) / 12.; vec3 w = vec3(clamp(1. - 2. * k, 0., 1.), 1. - abs(2. * k - 1.), clamp(2. * k - 1., 0., 1.)); w = sqrt(w);
          somma += w * textureLod(t, uv + c * d2 * forza * k, 0.).rgb; pesi += w; } return somma / pesi; }
      void main() { vec2 q = v - .5; q.x *= uForma; vec4 dis = texture(tDisturbo, q + .5), morbido = textureLod(tDisturbo, q + .5, 2.2);
        float pend = uPend * uForma;
        float D = v.y + (v.x + (dis.b * 2. - 1.) * uOnda) * pend;                
        float av = uAvanti * (1. + pend);
        float fArco = rampa(D, 2., av), fBlocchi = rampa(D, .9, av);             
        float fG = rampa(D, uBordo, av), sopra = 1. - uPulito * smoothstep(.14, .5, fG);
        float quadri = mix(dis.a, mix(dis.g, morbido.g, uSfuma), smoothstep(.02, .26, fG));
        float soglia = mix(.5, mix(dis.r, quadri, uQuadri) + (caso(gl_FragCoord.xy + fract(uOra * 3.7) * 57.) - .5) * uPolvere, sopra);
        float prisma = mix(fract(dis.g * 3.7 + .2), dis.a, .35) * 2. - 1.;
        float piuChiara = dot(texture(tDue, v).rgb - texture(tUna, v).rgb, vec3(1.));
        prisma *= mix(1., .22, step(0., -prisma * piuChiara));
        vec3 tg = clamp((3. * vec3(rampa(D - uFrangia, uBordo, av), rampa(D, uBordo, av), rampa(D + uFrangia, uBordo, av)) - soglia - vec3(1., 0., -1.) * prisma * uIride * sopra) * .5, 0., 1.);
        float scatto = clamp(2. * fBlocchi - dis.g, 0., 1.);
        float centro = uArco * smoothstep(1., .7, abs(v.x * 2. - 1.)) * smoothstep(1., .7, abs(v.y * 2. - 1.));
        vec2 f = gl_FragCoord.xy + fract(uOra * 7.13) * 113.; vec3 una = vec3(0.), due = vec3(0.);
        float p3 = uAvanti * uAvanti * uAvanti, r3 = (1. - uAvanti) * (1. - uAvanti) * (1. - uAvanti);
        if (min(tg.r, min(tg.g, tg.b)) < 1.) una = arco(tUna, v - vec2(0., uPara * p3 + uBlocchi * scatto), centro * fArco * (.7 + .3 * caso(f)), caso(f + 17.));
        if (max(tg.r, max(tg.g, tg.b)) > 0.) due = arco(tDue, v + vec2(0., uPara * r3 + uBlocchi * (1. - scatto)), centro * (1. - fArco) * (.7 + .3 * caso(f + 41.)), caso(f + 29.));
        esce = vec4(clamp(mix(una, due, tg) + tg * (1. - tg) * 4. * sopra * uBagliore, 0., 1.), 1.); }`).then(p => { FUSIONE = p; });
    if (!N2 || window.mkMacNiente) programmi.push(fonde()); else addEventListener("mk:mac-niente", fonde, { once: true });
    const [nR, datiR, N, datiD] = await conti; await Promise.all(programmi); await M.inFila(() => { rumore = trama(nR, datiR, false); }); await M.inFila(() => { disturbo = trama(N, datiD, true); });
  }
  
  let COPIA = null, tFoglio = null;
  
  const NUM = { uPend: .2, uOnda: .3, uBlocchi: .025, uArco: 8, uPara: .4, uBordo: .62, uQuadri: .8, uFrangia: .014, uSfuma: .65, uPolvere: .16, uPulito: 1, uIride: .5, uBagliore: .2 };
  
  const C1 = [.030, .030, .032], C2 = [.330, .336, .350];      
  

  
  
  const LONTANO = .35, ARRIVATI = .94;
  
  let bers = [], W = 0, Hh = 0;
  let eroe = false;      
  function immagini(w, h) { bers.forEach(b => { gl.deleteFramebuffer(b.f); gl.deleteTexture(b.t); }); W = w; Hh = h; eroe = false;
    bers = [0, 1].map(() => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null); return { t, f }; }); }

  
  const PASSO = .00048,        S = { y: 0, t1: 0, t2: 0 }, centra = { serve: false, anima: null, ultimo: 0, quando: 0 };
  const libero = () => R.classList.contains("aperto") && !R.classList.contains("menu-aperto");
  const ferma = () => { if (centra.anima) { centra.anima = null; S.t1 = S.t2 = S.y; } };
  const vai = (meta, dur, ora) => { centra.anima = { da: S.y, a: Math.min(1, Math.max(0, meta)), t0: ora, dur }; };
  let adesso = 0, tenuta = false;      
  
  
  
  
  const O = { max: 0, p: 0, meta: 0, muovi: null, vai: null, passo: null };
  
  
  
  
  
  
  
  
  
  
  const chiudi = d => { if (O.libero) return false; const corre = centra.anima && centra.anima.a === 1; if (d > 0 && S.y < 1 && (corre || (S.t2 >= 1 && S.y > .9))) { if (!corre) vai(1, .22, adesso); return true; } return false; };
  const fuori = (d, px) => !!O.muovi && (chiudi(d) || (((d > 0 && S.t2 >= 1 && (S.y >= 1 || (O.libero && S.y > .9))) || O.meta > .5) && (O.muovi(px), true)));
  
  
  
  O.fine = false; O.tieni = false; Object.defineProperty(O, "coda", { get: () => dentroMac() ? 1 : 0 }); let fondoDa = 1e9, ultimaTirata = -9;
  const inFondo = () => !!O.muovi && dentroMac() && O.max > 0 && O.meta >= O.max - 1 && O.p * innerHeight >= O.max - 3;
  function passa(si) { O.fine = si; eroe = false; fondoDa = 1e9; S0.vedi = si ? 0 : 1; window.mkMac.lato(si ? -1 : 1); R.classList.toggle("in-fondo", si); }
  function tira(d, px) { const nuova = adesso - ultimaTirata > .18; ultimaTirata = adesso;
    if (O.fine) { if (d < 0 && S.t2 >= 1 && S.y > .9) { if (S.y >= 1) { passa(false); O.muovi(px); } return; } ferma(); S.t2 = stringi(S.t2 - d); return; }
    if (d > 0 && S.y >= 1 && S.t2 >= 1 && inFondo()) { if (adesso - fondoDa > (nuova ? .1 : .9)) { passa(true); ferma(); S.t2 = stringi(1 - d); } return; }
    if (fuori(d, px)) return; ferma(); S.t2 = stringi(S.t2 + d); }
  addEventListener("wheel", e => { if (!libero()) return; e.preventDefault(); const px = e.deltaY * (e.deltaMode === 1 ? 33 : 1); tira(px * PASSO, px); }, { passive: false });
  addEventListener("keydown", e => { if (!libero()) return; const su = ["ArrowUp", "PageUp"].includes(e.key), giu = ["ArrowDown", "PageDown", " "].includes(e.key); if (!su && !giu) return; e.preventDefault();
    if (O.fine) { vai(su ? 1 : 0, 1.7, adesso); return; } if (giu && S.y >= 1 && inFondo()) { passa(true); vai(0, 1.7, adesso); return; }
    if (O.passo && ((giu && S.y >= 1 && O.meta < O.max - .5) || (su && O.meta > .5))) { O.passo(giu ? 1 : -1); return; }
    vai((centra.anima ? centra.anima.a : Math.round(S.y)) + (giu ? 1 : -1), 1.7, adesso); });

  
  let dito = null; const stringi = x => Math.min(1, Math.max(0, x));
  addEventListener("touchstart", e => { dito = libero() ? e.touches[0].clientY : null; }, { passive: true });
  addEventListener("touchmove", e => { if (dito === null || !libero()) return; e.preventDefault(); const y = e.touches[0].clientY, d = (dito - y) / innerHeight * 1.1; dito = y; tira(d, d / 1.1 * innerHeight); }, { passive: false });

  const scritte = document.querySelectorAll(".angolo, .h4-chi"), svanisci = y => { if (O.fine) scritte.forEach(e => { e.style.opacity = 0; }); else if (dentroMac()) { N2.scritte(y); scritte.forEach(e => { e.style.opacity = y > .4 ? 0 : 1; }); } else scritte.forEach(e => { e.style.opacity = Math.max(0, 1 - y * 5); }); };
  
  
  
  const logo = y => { if (dentroMac()) { const t = N2.logo(y); R.style.setProperty("--due", t.toFixed(3)); R.classList.toggle("due", t > .5); return; } const k = 1 + NUM.uPend * innerWidth / innerHeight, da = .94 / 1.62 / k, a = (.94 + NUM.uBordo) / 1.62 / k, t = Math.min(1, Math.max(0, (y - da) / (a - da))); R.style.setProperty("--due", (t * t * (3 - 2 * t)).toFixed(3)); R.classList.toggle("due", t > .5); };      
  let prima = performance.now(), inizio = prima, attiva = false;
  let ultimoFondo = 0, ultimoY = -1, ultimoDisegno = 0;
  function fotogramma(ms) { requestAnimationFrame(fotogramma);
    const dt = Math.min(Math.max((ms - prima) / 16.667, .1), 3), ora = adesso = (ms - inizio) / 1000; prima = ms;
    if (S.t2 !== centra.ultimo) { centra.serve = true; centra.ultimo = S.t2; centra.quando = ora; }
    if (centra.anima) { const A = centra.anima, k = Math.min(1, (ora - A.t0) / A.dur), e = k < .5 ? 8 * k * k * k * k : 1 - Math.pow(-2 * k + 2, 4) / 2;
      S.y = S.t1 = S.t2 = centra.ultimo = A.da + (A.a - A.da) * e; if (k >= 1) { centra.anima = null; centra.serve = false; } }
    else { const lim = 100 * PASSO * dt; S.t1 += Math.min(lim, Math.max(-lim, (S.t2 - S.t1) * (1 - Math.pow(1 - .075, dt)))); S.y += (S.t1 - S.y) * (1 - Math.pow(1 - .15, dt));
      if (Math.abs(S.y - S.t2) < .004) S.y = S.t1 = S.t2;      
      if (centra.serve && !tenuta && ora - centra.quando > 1.4) { centra.serve = false; if (S.y > ARRIVATI && S.y < 1) vai(1, .6, ora); } }
    
    
    
    if (O.fine && S.y >= 1 && S.t2 >= 1 && !centra.anima) passa(false);      
    fondoDa = !O.fine && S.y >= 1 && inFondo() ? Math.min(fondoDa, ora) : 1e9;
    const y = Math.min(1, Math.max(0, S.y)); S0.avanti = y > .0004 ? y : 0;
    
    
    
    if (O.ogni) O.ogni(ms, y);
    const nelMac = dentroMac(); S0.cade = nelMac ? N2.cade(y) : 0;
    S0.lontano = nelMac ? N2.lontano(y) : LONTANO * y * (2 - y);      
    if (!S0.avanti) { if (attiva) { attiva = false; svanisci(0); logo(0); M.disegna(); } return; }      
    if (!pronto) { S0.avanti = 0; return; }      
    attiva = true; svanisci(y); logo(y);
    const dpr = Math.min(devicePixelRatio || 1, 2), w = Math.round(innerWidth * dpr), h = Math.round(innerHeight * dpr); if (w !== W || h !== Hh) immagini(w, h);
    
    if (M.tela.width !== w || M.tela.height !== h) { M.tela.width = w; M.tela.height = h; ultimoFondo = 0; ultimoY = -1; }
    
    
    
    
    if (y >= .999) { if (O.coperto) return;      
      const scena = O.scena, subito = scena && scena.guarda(ms); if (!subito && ms - ultimoFondo < 15) return; ultimoFondo = ms;
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, Hh); gl.useProgram(SFONDO.pr);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, rumore); gl.uniform1i(SFONDO.u("tRumore"), 0); const [c1, c2] = scena ? scena.tinta : [C1, C2];
      gl.uniform3fv(SFONDO.u("uC1"), c1); gl.uniform3fv(SFONDO.u("uC2"), c2); gl.uniform1f(SFONDO.u("uOra"), ora); { const m = innerWidth > 900 ? .16 : Math.min(40, Math.max(18, innerWidth * .021)) / innerWidth; gl.uniform2f(SFONDO.u("uColonna"), m, 1 - m); } gl.uniform1f(SFONDO.u("uForma"), W / Hh); gl.uniform1f(SFONDO.u("uScorri"), (O.p || 0) * .22);
      gl.drawArrays(gl.TRIANGLES, 0, 3); if (scena && scena.vede) scena.disegna(ora, W, Hh); return; }      
    
    if (y === ultimoY && !O.nuova && ms - ultimoDisegno < 31) return; ultimoY = y; ultimoDisegno = ms;
    
    
    if (nelMac) window.mkMac.passo(ms, y);      
    if (y < (nelMac ? .985 : .92) || !eroe) { M.disegna(bers[0].f); eroe = true; }
    if (!nelMac || y > .58) {      
    gl.bindFramebuffer(gl.FRAMEBUFFER, bers[1].f); gl.viewport(0, 0, W, Hh); gl.useProgram(SFONDO.pr);      
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, rumore); gl.uniform1i(SFONDO.u("tRumore"), 0);
    gl.uniform3fv(SFONDO.u("uC1"), C1); gl.uniform3fv(SFONDO.u("uC2"), C2); gl.uniform1f(SFONDO.u("uOra"), ora); { const m = innerWidth > 900 ? .16 : Math.min(40, Math.max(18, innerWidth * .021)) / innerWidth; gl.uniform2f(SFONDO.u("uColonna"), m, 1 - m); } gl.uniform1f(SFONDO.u("uForma"), W / Hh); gl.uniform1f(SFONDO.u("uScorri"), (O.p || 0) * .22);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (O.tela && O.tela.width) { gl.useProgram(COPIA.pr); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tFoglio);
      if (O.nuova) { O.nuova = false; gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, O.tela); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); }
      gl.uniform1i(COPIA.u("t"), 0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.disable(gl.BLEND); } }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, Hh); const P = nelMac ? ENTRA : FUSIONE; gl.useProgram(P.pr);          
    if (nelMac) { const m = window.mkMac.vetro, n = N2.numeri(y, m); gl.uniformMatrix3fv(P.u("uOmo"), false, m.omo); gl.uniform2f(P.u("uMezzi"), m.mx, m.my); Object.keys(n).forEach(k => gl.uniform1f(P.u(k), n[k])); }
    [["tUna", bers[0].t], ["tDue", bers[1].t], ["tDisturbo", disturbo]].forEach(([nome, t], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(P.u(nome), i); });
    gl.uniform1f(P.u("uAvanti"), y); gl.uniform1f(P.u("uForma"), W / Hh); gl.uniform1f(P.u("uOra"), ora); Object.keys(NUM).forEach(n => gl.uniform1f(P.u(n), NUM[n]));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  
  
  
  const pronta = prepara().then(async () => { for (const P of [SFONDO, COPIA, FUSIONE, ENTRA]) if (P) await M.inFila(() => { if (!bers.length) immagini(8, 8);
      gl.bindFramebuffer(gl.FRAMEBUFFER, bers[0].f); gl.viewport(0, 0, 8, 8); gl.useProgram(P.pr); [bers[1].t, bers[1].t, disturbo].forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); });
      ["tUna", "tDue", "tDisturbo"].forEach((n, i) => { if (P.u(n)) gl.uniform1i(P.u(n), i); }); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.activeTexture(gl.TEXTURE0); });
    
    await M.inFila(() => { const dpr = Math.min(devicePixelRatio || 1, 2); immagini(Math.round(innerWidth * dpr), Math.round(innerHeight * dpr)); }); pronto = true; });
  
  (window.mkProve = window.mkProve || []).push(() => { if (!N2) return; const angoli = document.querySelectorAll(".angolo, .h4-chi"), righe = Array.from(document.querySelectorAll(".angolo .rg > span, .h4-chi .rg > span"), e => [e, e.style.transform]); angoli.forEach(a => { a.style.visibility = "visible"; }); righe.forEach(([e]) => { e.style.transform = "none"; }); let n = 0; const storti = () => { if (n < 0) return; N2.scritte([.04, .09, .14, .2][Math.min(3, n++)]); requestAnimationFrame(storti); }; storti(); R.style.setProperty("--due", ".5"); R.classList.add("due");
    return () => { angoli.forEach(a => { a.style.visibility = ""; }); n = -1; righe.forEach(([e, t]) => { e.style.transform = t; }); N2.scritte(0); R.style.setProperty("--due", "0"); R.classList.remove("due"); }; });
  requestAnimationFrame(fotogramma);
  
  window.mkCerniera = { S, NUM, attrezzi: { gl, programma, base: [C1, C2], trame: () => ({ disturbo, rumore }) }, metti(y) { centra.anima = null; S.y = S.t1 = S.t2 = centra.ultimo = y; centra.serve = false; },
    pronta, oltre: O, esci() { if (!libero() || O.fine || !dentroMac()) return; passa(true); ferma(); S.t2 = 0; }, rientra() { if (O.fine) { ferma(); S.t2 = 1; } },
    porta(y) { if (!libero()) return; const f = 1 + (O.schermi || 0); if (O.fine || (y > f && S.y >= 1 && dentroMac())) { if (!O.fine) passa(true); ferma(); S.t2 = stringi(1 - (y - f)); O.vai(Math.min(y - 1, f)); return; }      
      ferma(); S.t2 = Math.min(1, Math.max(0, y)); if (O.vai) O.vai(y - 1); }, tieni(si) { tenuta = si; if (!si) { centra.serve = true; centra.quando = adesso; } } };
})();
