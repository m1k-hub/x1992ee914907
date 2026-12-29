








(function () {
  const tela = document.getElementById("tela");
  const gl2 = tela.getContext("webgl2", { antialias: false, alpha: true }), gl = gl2 || tela.getContext("webgl", { antialias: false, alpha: true });
  if (!gl) { window.mkMosso = null; return; }

  const VERTICI = "attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }";
  const PEZZI = `
    precision highp float;
    uniform sampler2D uFuori, uDentro, uN0, uN1; uniform vec2 uTela, uPeriodi; uniform vec4 uNastri;
    uniform vec2 uMisF, uCenF, uMetaF; uniform float uIngrF, uTondoF, uForzaF, uStrisceF, uEchiF, uMorbidoF, uGranaF;      
    uniform vec2 uMisD, uCenD, uMetaD; uniform float uIngrD, uTondoD, uForzaD, uStrisceD, uEchiD, uMorbidoD, uGranaD;      
    uniform vec2 uRiquadro; uniform float uQuanto, uBianco, uLato, uTempo, uVivoF, uVivoD, uSposta, uLontano;
    uniform vec4 uLinee; uniform float uFilo;      
    uniform float uVedi, uSale;
    
    
    uniform sampler2D uI0, uI1; uniform float uEntra;      
    uniform vec2 uZonaF, uZonaD;      
    const int CAMPIONI = 96;
    float caso(vec2 q) { return fract(52.9829189 * fract(dot(q, vec2(.06711056, .00583715)))); }
    float caso2(vec2 q) { return fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453); }
    
    float riga(float y) { float i = floor(y), f = fract(y); f = f * f * (3. - 2. * f); return mix(caso2(vec2(i, 7.3)), caso2(vec2(i + 1., 7.3)), f); }
    
    vec4 resa(sampler2D foto, vec2 mis, vec2 cen, float ingr, vec2 meta, float tondo, float forza, float strisce, float echi, float morbido, float grana, float vivo, vec2 punto, vec2 zona) {
      float scala = max(uTela.x / mis.x, uTela.y / mis.y) * ingr;
      vec2 uv = cen - vec2(uSposta * vivo, 0.) + (punto - .5 * uTela) / (mis * scala);      
      vec2 q = (uv - cen) * mis / mis.y * ingr - zona;                             
      if (vivo > 0. && uv.y < 0.) return vec4(0.);                                 
      float r = meta.y * tondo; vec2 e = abs(q) - (meta - r);
      float d = length(max(e, 0.)) + min(max(e.x, e.y), 0.) - r;
      float k = smoothstep(0., morbido, d);
      if (k <= 0. || forza < .0008) return texture2D(foto, uv);                     
      
      
      
      float tt = uTempo * vivo;
      float n = caso(gl_FragCoord.xy + floor(tt * 24.) * 7.), y = uv.y * mis.y * ingr;
      float respiro = 1. + vivo * .3 * (riga(tt * .45) * 2. - 1.);
      float lungo = k * forza * respiro * mix(1., .25 + 1.1 * (.6 * riga(y / 46. + tt * .5) + .28 * riga(y / 9. - tt * .9) + .12 * riga(y / 2.5 + tt * 1.6)), strisce);
      
      
      float quante = clamp(ceil(lungo * mis.x * scala / ingr) + 8., 12., float(CAMPIONI));
      vec4 somma = vec4(0.); float peso = 0.;
      for (int i = 0; i < CAMPIONI; i++) { if (float(i) >= quante) break;
        float t = (float(i) + n) / quante;
        float w = (1. - .35 * t) * (1. + echi * cos(31.416 * t - tt * 2.4));       
        somma += texture2D(foto, uv + vec2(uLato * lungo * t, 0.) / ingr) * w; peso += w;
      }
      vec4 c = somma / peso; c.rgb += (caso2(gl_FragCoord.xy + floor(tt * 12.) * 3.3) - .5) * grana * k * c.a; return c;      
    }
    
    
    
    vec4 lettera(sampler2D nastro, sampler2D mappa, float u, float rl, float r, float px, float periodo) {
      if (uEntra >= 99.) return texture2D(nastro, vec2(u, rl));
      vec4 i = texture2D(mappa, vec2(u, .5)); float u0 = i.r + i.g / 255.;                
      
      
      
      float d = fract(u) - u0; if (d < 0.) d += 1.;
      float sx = max(0., px - d * periodo);
      float e = clamp((uEntra - r * .12 - sx / (uNastri.x * .62) * .025) / .9, 0., 1.); e = e >= 1. ? 1. : 1. - exp2(-10. * e);
      float ys = rl - (1. - e) * 1.1; if (ys < 0. || ys > 1.) return vec4(0.);
      return texture2D(nastro, vec2(u, ys)) * e;
    }
    
    
    
    uniform float uCade;
    vec4 cade(sampler2D nastro, sampler2D mappa, vec2 qui, float scorri, float periodo, float r) {
      float alta = uNastri.x, cima = .5 * uTela.y - alta + r * alta; vec4 s = vec4(0.);
      for (int k = -1; k <= 1; k++) { float x = qui.x + float(k) * alta * .5, u = (x - scorri) / periodo;
        vec4 i = texture2D(mappa, vec2(u, .5)); float u0 = i.r + i.g / 255., larga = i.b * 2. * alta, d = fract(u) - u0; if (d < 0.) d += 1.;
        float sx = x - d * periodo, seme = floor(u0 * 2000. + .5), c1 = caso2(vec2(seme, r + 2.)), c2 = caso2(vec2(r + 5., seme));
        float t = clamp((uCade - c1 * .42) / .58, 0., 1.), a = (c2 - .5) * 3.4 * t * t;
        vec2 q = qui - vec2(sx + larga * .5, cima + alta * .5 + t * t * uTela.y * 1.15); q = mat2(cos(a), -sin(a), sin(a), cos(a)) * q + vec2(larga, alta) * .5;
        float orlo = .022 * alta * smoothstep(0., .03, t);      
        if (q.x >= orlo && q.x < larga - orlo && q.y >= 0. && q.y < alta) { vec4 l = texture2D(nastro, vec2((sx + q.x - scorri) / periodo, q.y / alta)); if (l.a > s.a) s = l; } }
      return s; }
    void main() {
      vec2 punto = vec2(gl_FragCoord.x, uTela.y - gl_FragCoord.y);
      vec2 dietro = (punto - .5 * uTela) * (1. + uLontano) + .5 * uTela;           
      vec2 q = abs(punto - .5 * uTela) / uTela.y;                                  
      bool dentro = uQuanto > 0. && q.x < uRiquadro.x && q.y < uRiquadro.y && punto.y > uTela.y * (.5 + uRiquadro.y - 2. * uRiquadro.y * uSale);      
      vec4 c = resa(uFuori, uMisF, uCenF, uIngrF, uMetaF, uTondoF, uForzaF, uStrisceF, uEchiF, uMorbidoF, uGranaF, uVivoF, punto, uZonaF);
      if (dentro) c = mix(c, resa(uDentro, uMisD, uCenD, uIngrD, uMetaD, uTondoD, uForzaD, uStrisceD, uEchiD, uMorbidoD, uGranaD, uVivoD, punto, uZonaD), uQuanto);
      
      
      vec3 sotto = vec3(1.); float riga = (dietro.y - (.5 * uTela.y - uNastri.x) - (1. - uVedi) * uNastri.x * .45) / uNastri.x;      
      if (uNastri.w > 0. && uCade > 0.) { vec4 a = cade(uN0, uI0, dietro, uNastri.y, uPeriodi.x, 0.), b = cade(uN1, uI1, dietro, uNastri.z, uPeriodi.y, 1.); if (b.a > a.a) a = b; sotto = sotto * (1. - a.a * uVedi) + a.rgb * uVedi; }
      else if (uNastri.w > 0. && riga >= 0. && riga < 2.) { vec4 a = riga < 1. ? lettera(uN0, uI0, (dietro.x - uNastri.y) / uPeriodi.x, riga, 0., dietro.x, uPeriodi.x) : lettera(uN1, uI1, (dietro.x - uNastri.z) / uPeriodi.y, riga - 1., 1., dietro.x, uPeriodi.y); sotto = sotto * (1. - a.a * uVedi) + a.rgb * uVedi; }
      if ((punto.x >= uLinee.x && punto.x < uLinee.x + uFilo && punto.y < uLinee.y * uTela.y) || (punto.x >= uLinee.z && punto.x < uLinee.z + uFilo && punto.y < uLinee.w * uTela.y)) sotto = vec3(.561, .576, .608);      
      if (uNastri.w > 0.) c = vec4(c.rgb + sotto * (1. - c.a), 1.);      
      gl_FragColor = mix(c, vec4(1.), uBianco);
    }`;

  
  
  
  
  const PARALLELO = gl.getExtension("KHR_parallel_shader_compile"), posti = {}; let prog = null, montato = false;
  const u = n => n in posti ? posti[n] : (posti[n] = gl.getUniformLocation(prog, n));
  
  function prepara(v, f) { const o = [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].map(([tipo, testo]) => { const s = gl.createShader(tipo); gl.shaderSource(s, testo); gl.compileShader(s); return s; }), pr = gl.createProgram();
    o.forEach(s => gl.attachShader(pr, s)); gl.bindAttribLocation(pr, 0, "p"); gl.linkProgram(pr);      
    return new Promise(fatto => { const guarda = () => { if (PARALLELO && !gl.isContextLost() && !gl.getProgramParameter(pr, PARALLELO.COMPLETION_STATUS_KHR)) return setTimeout(guarda, 25);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) console.error(o.map(s => gl.getShaderInfoLog(s)).join(""), gl.getProgramInfoLog(pr)); fatto(pr); }; setTimeout(guarda, 0); }); }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const motore = prepara(...(gl2 ? ["#version 300 es\nin vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }", "#version 300 es\nprecision highp float; out vec4 esce;\n#define texture2D(t, c) textureLod(t, c, 0.)\n" + PEZZI.replace("gl_FragColor", "esce")] : [VERTICI, PEZZI]))
    .then(pr => { prog = pr; gl.useProgram(pr); ["uFuori", "uDentro", "uN0", "uN1", "uI0", "uI1"].forEach((n, i) => gl.uniform1i(u(n), i)); montato = true; disegna(); });
  
  let fila = Promise.resolve(); const respiro = () => new Promise(r => { let si = false; const via = () => { if (!si) { si = true; r(); } }; requestAnimationFrame(() => setTimeout(via, 0)); setTimeout(via, 120); });
  const inFila = lavoro => fila = fila.then(respiro).then(lavoro);

  
  const BORDO = gl2 ? gl.MIRRORED_REPEAT : gl.CLAMP_TO_EDGE, FOTO = {}, nascita = performance.now();
  
  
  const NA = { pronti: false, trame: [], periodi: [1, 1], alta: 1, passo: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 55 };
  
  function nastri(tele, periodi, alta, mappe) { if (!gl2) return false;
    NA.mappe = (mappe || []).map((c, i) => { const t = (NA.mappe && NA.mappe[i]) || gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; });
    tele.forEach((c, i) => { const t = NA.trame[i] || (NA.trame[i] = gl.createTexture()); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); });
    NA.periodi = periodi; NA.alta = alta; NA.pronti = true; disegna(); return true; }
  
  
  
  const apri = file => window.createImageBitmap && window.fetch ? fetch(file).then(r => { if (!r.ok) throw new Error(file); return r.blob(); }).then(b => createImageBitmap(b)) : new Promise((fatto, errore) => { const im = new Image(); im.onload = () => fatto(im); im.onerror = errore; im.src = file; });
  function carica(nome, dati) { const f = FOTO[nome] = Object.assign({}, dati);
    return apri(dati.file).then(im => inFila(() => { f.trama = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, f.trama);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, BORDO); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, BORDO);
      f.largo = im.naturalWidth || im.width; f.alto = im.naturalHeight || im.height; f.pronta = true; if (im.close) im.close(); return f; })); }

  
  
  
  const stato = { lineaX: 0, linea: 0, lineaX2: 0, linea2: 0, vedi: 1, sale: 1, entraDa: 0, fuori: null, dentro: null, quanto: 0, bianco: 1, lato: 1, rx: .297, ry: .064, sposta: 0, avanti: 0, lontano: 0, cade: 0,
    mF: { forza: .4, strisce: 0, echi: 1, zona: 1.28, morbido: .2, grana: .12, vivo: 0 }, mD: { forza: .09, strisce: 1, echi: .97, zona: 1.1, morbido: .3, grana: .036, vivo: 1 } };

  function strato(s, f, m) { gl.uniform2f(u("uMis" + s), f.largo, f.alto); gl.uniform2f(u("uCen" + s), f.cx, f.cy); gl.uniform2f(u("uMeta" + s), f.zx * m.zona, f.zy * m.zona);
    gl.uniform1f(u("uIngr" + s), f.ingr); gl.uniform1f(u("uTondo" + s), f.tondo); gl.uniform1f(u("uForza" + s), m.forza); gl.uniform1f(u("uStrisce" + s), m.strisce);
    gl.uniform1f(u("uEchi" + s), m.echi); gl.uniform1f(u("uMorbido" + s), m.morbido); gl.uniform1f(u("uGrana" + s), m.grana); gl.uniform1f(u("uVivo" + s), m.vivo || 0); gl.uniform2f(u("uZona" + s), f.zox || 0, f.zoy || 0); }

  
  
  function disegna(dove) {
    const nascosta = window.WebGLFramebuffer && dove instanceof WebGLFramebuffer ? dove : null; if (!nascosta && stato.avanti > 0) return;
    const dpr = Math.min(devicePixelRatio || 1, 2), w = Math.round(innerWidth * dpr), h = Math.round(innerHeight * dpr);
    if (tela.width !== w || tela.height !== h) { tela.width = w; tela.height = h; }
    gl.bindFramebuffer(gl.FRAMEBUFFER, nascosta); gl.viewport(0, 0, w, h);
    
    const F = FOTO[stato.fuori], D = FOTO[stato.dentro] || F; if (!montato || !F || !F.pronta || !D.pronta) { gl.clearColor(1, 1, 1, 1); gl.clear(gl.COLOR_BUFFER_BIT); return; }
    gl.useProgram(prog);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, F.trama); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, D.trama);
    if (NA.pronti) { gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, NA.trame[0]); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, NA.trame[1]); }
    const mappe = NA.mappe && NA.mappe.length === 2; if (mappe) { gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, NA.mappe[0]); gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, NA.mappe[1]); }
    const te = mappe && stato.entraDa ? performance.now() / 1000 - stato.entraDa : 100; gl.uniform1f(u("uEntra"), te > 3 ? 100 : te);      
    const cammino = (performance.now() - nascita) / 1000 * NA.passo;      
    gl.uniform4f(u("uNastri"), NA.alta * dpr, -(cammino % NA.periodi[0]) * dpr, (cammino % NA.periodi[1]) * dpr, NA.pronti ? 1 : 0); gl.uniform2f(u("uPeriodi"), NA.periodi[0] * dpr, NA.periodi[1] * dpr);
    gl.uniform4f(u("uLinee"), Math.round(stato.lineaX * dpr), stato.linea, Math.round(stato.lineaX2 * dpr), stato.linea2); gl.uniform1f(u("uFilo"), Math.max(1, Math.round(dpr)));
    gl.uniform2f(u("uTela"), w, h); strato("F", F, stato.mF); strato("D", D, stato.mD);
    gl.uniform2f(u("uRiquadro"), stato.rx, stato.ry); gl.uniform1f(u("uQuanto"), FOTO[stato.dentro] ? stato.quanto : 0); gl.uniform1f(u("uBianco"), stato.bianco); gl.uniform1f(u("uLato"), stato.lato); gl.uniform1f(u("uTempo"), (performance.now() - nascita) / 1000); gl.uniform1f(u("uSposta"), stato.sposta * Math.max(0, 1 - stato.avanti * 5)); gl.uniform1f(u("uCade"), mappe ? stato.cade : 0); gl.uniform1f(u("uLontano"), stato.lontano); gl.uniform1f(u("uVedi"), stato.vedi); gl.uniform1f(u("uSale"), stato.sale);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  addEventListener("resize", disegna); disegna();
  
  
  
  
  
  const AMPIEZZA = .011; let meta = 0;
  addEventListener("pointermove", e => { if (e.pointerType === "mouse") meta = (e.clientX / innerWidth - .5) * 2; }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { meta = 0; });
  let acceso = false, prima = 0; const misura = { ms: 0, n: 0 };
  function giro(ora) { if (!acceso) return; requestAnimationFrame(giro); if (ora - prima < 31 || document.hidden) return; prima = ora;
    stato.sposta += (meta * AMPIEZZA - stato.sposta) * .06;
    const t = performance.now(); disegna(); gl.finish(); misura.ms += performance.now() - t; misura.n++; }
  function vivi(si) { if (si && !acceso) { acceso = true; requestAnimationFrame(giro); } else if (!si) acceso = false; }
  
  window.mkMosso = { motore, prepara, inFila, stato, carica, disegna, FOTO, vivi, misura, nastri, gl, gl2: !!gl2, tela, scorre: () => (performance.now() - nascita) / 1000 * NA.passo };
})();
