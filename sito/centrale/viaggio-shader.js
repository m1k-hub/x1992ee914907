

export const SN = `vec4 mescola(vec4 x) { return mod(((x * 34.) + 1.) * x, 289.); }
  float sn(vec3 v) { const vec2 C = vec2(1. / 6., 1. / 3.); vec3 i = floor(v + dot(v, C.yyy)), x0 = v - i + dot(i, C.xxx), g = step(x0.yzx, x0.xyz), l = 1. - g, i1 = min(g.xyz, l.zxy), i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx, x2 = x0 - i2 + C.yyy, x3 = x0 - .5; i = mod(i, 289.);
    vec4 p = mescola(mescola(mescola(i.z + vec4(0., i1.z, i2.z, 1.)) + i.y + vec4(0., i1.y, i2.y, 1.)) + i.x + vec4(0., i1.x, i2.x, 1.));
    vec3 ns = .142857142857 * vec3(2., .5, 1.) - vec3(0., 1., 0.); ns = vec3(.285714285714, -.928571428571, .142857142857); vec4 j = p - 49. * floor(p * ns.z * ns.z), x_ = floor(j * ns.z), y_ = floor(j - 7. * x_), x = x_ * ns.x + ns.yyyy, y = y_ * ns.x + ns.yyyy, h = 1. - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy), b1 = vec4(x.zw, y.zw), s0 = floor(b0) * 2. + 1., s1 = floor(b1) * 2. + 1., sh = -step(h, vec4(0.)), a0 = b0.xzyw + s0.xzyw * sh.xxyy, a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x), p1 = vec3(a0.zw, h.y), p2 = vec3(a1.xy, h.z), p3 = vec3(a1.zw, h.w); vec4 n = 1.79284291400159 - .85373472095314 * vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)); p0 *= n.x; p1 *= n.y; p2 *= n.z; p3 *= n.w;
    vec4 m = max(.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.); m *= m; return 42. * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3))); }`;


export const NOTTE = SN + `uniform vec2 uSchermo; uniform float uSu, uGiu, uPieno, uOra;
  
  float campo(vec2 f) { vec2 s = f / uSchermo; bool esce = uGiu > -1.09; vec2 q = vec2((s.x - .5) * uSchermo.x / uSchermo.y, s.y * .86 - (esce ? uGiu + 6. : uSu) * .30);
    vec2 w = vec2(sn(vec3(q * .95, uOra * .04)), sn(vec3(q * .95 + 9.3, uOra * .04)));
    return (esce ? s.y - uGiu : uSu - s.y) + sn(vec3(q * 1.35 + w * .55, uOra * .04 + 3.)) * .25 + sn(vec3(q * 2.9 + w * 1.1, uOra * .05)) * .13 + sn(vec3(q * 6.4 + w * 1.7, uOra * .06)) * .045; }
  float notte(vec2 f) { if (uPieno > .5) return 1.; return smoothstep(.06, .52, campo(f)); }`;
export const CIELO_V = `varying vec3 vGuarda; uniform mat4 uProInv; uniform mat3 uGiro;
  void main() { vec4 g = uProInv * vec4(position.xy, 1., 1.); vGuarda = uGiro * (g.xyz / g.w); gl_Position = vec4(position.xy, 0., 1.); }`;


export const CIELO_F = NOTTE + `varying vec3 vGuarda; uniform sampler2D tFoglio; uniform float uFoglio, uSposta;
  void main() { vec3 d = normalize(vGuarda); float m = sn(d * 1.3 + vec3(uOra * .006, 3.1, 0.)), n = sn(d * 1.1 + m * .5 + vec3(7.3, uOra * .005, 4.));
    vec3 col = vec3(.008, .008, .009) + vec3(.006, .006, .007) * smoothstep(-.1, .9, m) + vec3(.004) * smoothstep(0., .9, n); if (uPieno > .5) { gl_FragColor = vec4(col, 1.); return; }
    float t = campo(gl_FragCoord.xy), a = smoothstep(-.03, .40, t); a = a * a * (3. - 2. * a); vec2 s = gl_FragCoord.xy / uSchermo; vec4 f = texture2D(tFoglio, vec2(s.x, max(s.y - uSposta, .0015))) * uFoglio;
    col += vec3(.105, .108, .116) * a * (1. - a) * 1.7; gl_FragColor = vec4(col * a, a) + f * (1. - a); }`;


export const STELLE_V = `attribute float aGrande, aCaso, aTipo; attribute vec3 aColore; uniform float uScala, uMax, uOra, uNebbia, uApri, uPunto, uSpinta; uniform sampler2D tMoto; varying vec3 vCol; varying float vL, vPx, vTipo;
  void main() { vec4 p = modelViewMatrix * vec4(position, 1.); float z = -p.z, d = length(p.xy), R = uApri * smoothstep(34., 5., z); p.xy *= sqrt(d * d + R * R) / max(d, .001); gl_Position = projectionMatrix * p;
    vec2 schermo = gl_Position.xy / max(gl_Position.w, .001); gl_Position.xy += texture2D(tMoto, schermo * .5 + .5).xy * uSpinta * (.45 + 1.1 * aCaso) * mix(1., .55, aTipo) * gl_Position.w;
    float px = aGrande * uScala / max(z, .1); vPx = clamp(px, uPunto * mix(1., 5.5, aTipo), mix(uPunto * 2.6, uMax, aTipo)); vTipo = aTipo;
    vL = min(1., px / uPunto * .9 + .30) * mix(smoothstep(3., 12., z), smoothstep(3., 9., z), aTipo) * exp(-z * uNebbia) * (.72 + .28 * sin(uOra * (.5 + aCaso) + aCaso * 40.)); vCol = aColore; gl_PointSize = vPx; }`;
export const STELLE_F = NOTTE + `uniform vec4 uQuieto; uniform float uCalma; varying vec3 vCol; varying float vL, vPx, vTipo;
  void main() { vec2 q = abs(gl_PointCoord - .5) * 9.; float w = 9. / vPx * .6;
    float braccio = (1. - smoothstep(.5 - w, .5 + w, min(q.x, q.y))) * (1. - smoothstep(4.5 - w * 2., 4.5, max(q.x, q.y))) * smoothstep(.5 - w, .5 + w, max(q.x, q.y));
    float r = length(q) / 4.5, punto = exp(-r * r * 3.2) * step(r, 1.); float f = mix(punto, braccio, smoothstep(4., 6., vPx) * vTipo) * vL; if (f < .003) discard;
    vec2 s = gl_FragCoord.xy / uSchermo, t = smoothstep(uQuieto.xy - .09, uQuieto.xy + .03, s) * (1. - smoothstep(uQuieto.zw - .03, uQuieto.zw + .09, s));
    f *= notte(gl_FragCoord.xy) * (1. - t.x * t.y * uCalma); gl_FragColor = vec4(vCol * f, 0.); }`;
export const PIANA_V = `varying vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`;

export const CROCE_V = `attribute vec3 aDopo; attribute float aLato; uniform float uSpesso; uniform vec2 uSchermo2; varying float vZ;
  void main() { vec4 v = modelViewMatrix * vec4(position, 1.); vec4 a = projectionMatrix * v, b = projectionMatrix * modelViewMatrix * vec4(aDopo, 1.); vZ = -v.z;
    vec2 d = (b.xy / max(b.w, .05) - a.xy / max(a.w, .05)) * uSchermo2; d = length(d) > 1e-4 ? normalize(d) : vec2(1., 0.); a.xy += vec2(-d.y, d.x) * aLato * uSpesso * (.74 + 1.35 * exp(-max(vZ, 0.) / 34.)) / uSchermo2 * a.w; gl_Position = a; }`;
export const CROCE_F = NOTTE + `uniform float uForza, uNebbia, uDa, uCalma; uniform vec3 uScheda; uniform vec4 uQuieto; varying float vZ;
  void main() { float f = uForza * smoothstep(.8, 5., vZ) * exp(-max(0., vZ - uDa) * uNebbia) * notte(gl_FragCoord.xy); vec3 col = mix(vec3(.56, .576, .608), vec3(.95, .955, .97), exp(-max(0., vZ - uDa) * uNebbia * .8));
    vec2 s = gl_FragCoord.xy / uSchermo, q = smoothstep(uQuieto.xy - .09, uQuieto.xy + .03, s) * (1. - smoothstep(uQuieto.zw - .03, uQuieto.zw + .09, s)); f *= 1. - q.x * q.y * uCalma; f *= 1. - uScheda.z * (1. - smoothstep(uScheda.x, uScheda.x + uScheda.y, s.x)); if (f < .003) discard; gl_FragColor = vec4(col * f, f); }`;      


export const FILO_V = `attribute vec3 aDopo; attribute float aLato, aLungo; uniform float uSpesso, uTesta, uSolido; uniform vec2 uSchermo2; varying float vLungo, vZ;
  void main() { vec4 v = modelViewMatrix * vec4(position, 1.); vec4 a = projectionMatrix * v, b = projectionMatrix * modelViewMatrix * vec4(aDopo, 1.); vZ = -v.z; vLungo = aLungo;
    vec2 d = (b.xy / max(b.w, .05) - a.xy / max(a.w, .05)) * uSchermo2; d = length(d) > 1e-4 ? normalize(d) : vec2(1., 0.);
    float x = max(uTesta - aLungo, 0.), grosso = 1. + (1. - uSolido) * 2.4 * smoothstep(0., .7, x) * exp(-x / 1.5); a.xy += vec2(-d.y, d.x) * aLato * uSpesso * grosso * (1. + 1.5 * exp(-max(vZ, 0.) / 9.)) / uSchermo2 * a.w; gl_Position = a; }`;      
export const FILO_F = NOTTE + `uniform float uTesta, uForza, uNebbia, uSolido, uCalma; uniform vec3 uColore; uniform vec4 uQuieto; varying float vLungo, vZ;
  void main() { float x = uTesta - vLungo, dietro = smoothstep(-.12, .02, x), scia = max(x, 0.); vec3 col = mix(uColore, vec3(.56, .576, .608), (1. - uSolido) * smoothstep(1.5, 12., scia) * .85);
    float f = max(mix(.40 * exp(min(x, 0.) / 60.), .14 + .46 * exp(-scia / 15.) + .5 * exp(-scia / 1.8), dietro), uSolido) * uForza * smoothstep(1.2, 4., vZ) * exp(-vZ * uNebbia) * notte(gl_FragCoord.xy);
    vec2 s = gl_FragCoord.xy / uSchermo, q = smoothstep(uQuieto.xy - .09, uQuieto.xy + .03, s) * (1. - smoothstep(uQuieto.zw - .03, uQuieto.zw + .09, s)); f *= 1. - q.x * q.y * uCalma; if (f < .003) discard; gl_FragColor = vec4(col * f, f); }`;



export const LENTE_F = NOTTE + `varying vec2 vUv; uniform sampler2D tScena; uniform float uCorsa, uForma; float caso(vec2 q) { vec3 a = fract(vec3(q.xyx) * .1031); a += dot(a, a.yzx + 33.33); return fract((a.x + a.y) * a.z); }
  void main() { vec2 c = vUv - .5, piega = vec2(0.); float r = dot(c * vec2(1.25, .7), c * vec2(1.25, .7)), k = r * r * uCorsa, fascia = 0.; vec4 s = vec4(0.); vec3 pesi = vec3(0.); float g = caso(gl_FragCoord.xy + fract(uOra) * 61.);
    if (uPieno < .5) { bool esce = uGiu > -1.09; vec2 z = gl_FragCoord.xy / uSchermo, o = vec2((z.x - .5) * uForma, z.y * .86 - (esce ? uGiu + 6. : uSu) * .30); float t = (esce ? z.y - uGiu : uSu - z.y) + sn(vec3(o * 1.35, uOra * .04 + 3.)) * .22;      
      vec2 v = vec2(dFdx(t), dFdy(t)) * uSchermo.y; fascia = exp(-pow((t - .04) / .17, 2.)) * (1. - smoothstep(.17, .30, abs(gl_FragCoord.y / uSchermo.y - (uGiu > -1.09 ? uGiu : uSu))));      
      vec2 q = vec2(vUv.x * uForma, vUv.y);
      vec2 w = vec2(v.x * .4, (uGiu > -1.09 ? 1. : -1.) * sqrt(v.y * v.y + .15)); piega = (w / (length(w) + 1.3) * .074 + vec2(sn(vec3(q * 3.2, uOra * .12)), sn(vec3(q * 3.2 + 5., uOra * .12))) * .011) * fascia; piega.x /= uForma; }
    if (k < .0004 && fascia < .01) s = texture2D(tScena, vUv); else { for (int i = 0; i < 14; i++) { float t = (float(i) + g) / 14.; vec3 w = vec3(max(0., 1. - 2. * t), 1. - abs(2. * t - 1.), max(0., 2. * t - 1.)); vec4 q = texture2D(tScena, .5 + c * (1. - k * (.84 + .32 * t)) + piega * (.90 + .20 * t)); s.rgb += q.rgb * w; s.a += q.a / 14.; pesi += w; } s.rgb /= pesi; }
    s.rgb += (g - .5) * .016 * s.a; gl_FragColor = s; }`;
