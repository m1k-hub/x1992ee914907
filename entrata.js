















(function () {
  const stringi = (x, a, b) => Math.min(b, Math.max(a, x)), fra = (a, b, y) => { const t = stringi((y - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const BORDO = .46;      
  const E = window.mkEntrata = {
    fra,
    cade: y => stringi(y / .5, 0, 1),
    lontano: y => .55 * fra(0, .6, y),
    
    fine: m => { const d = Math.pow(Math.pow(.5 / m.mx, 4) + Math.pow(.5 / m.my, 4), .25); return 1.27 + Math.max(0, d - 1) * m.my * 2; },
    numeri: (y, mac) => ({ uFronte: -BORDO - .05 + (E.fine(mac) + .05 + BORDO) * stringi((y - .6) / .385, 0, 1), uDilata: .3 * fra(.1, .34, y) + .7 * fra(.44, .76, y), uAlto: mac.alto }),
    
    scritte(y) { E.righe = E.righe || Array.from(document.querySelectorAll(".angolo .rg, .h4-chi .rg, .h4-etichetta"));
      E.righe.forEach((r, i) => { const sue = r.parentNode.children, posto = r.matches(".h4-etichetta") ? 3 : sue.length - 1 - Array.prototype.indexOf.call(sue, r), t = stringi((y - .01 - posto * .045) / .28, 0, 1), su = r.firstElementChild;
        
        r.style.overflow = t && !(window.gsap && su && gsap.getProperty(su, "yPercent") > .5) ? "visible" : ""; r.style.transform = t ? "translateY(" + (t * t * innerHeight * .42).toFixed(1) + "px) rotate(" + ((i % 2 ? -1 : 1) * t * t * 14).toFixed(2) + "deg)" : ""; }); },
    
    
    logo: () => 0,
    SHADER: `in vec2 v; out vec4 esce;
      uniform sampler2D tUna, tDue, tDisturbo; uniform mat3 uOmo; uniform vec2 uMezzi;
      uniform float uAvanti, uForma, uOra, uFronte, uDilata, uAlto, uQuadri, uFrangia, uSfuma, uPolvere, uPulito, uIride, uBagliore;
      const float BORDO = ${BORDO};
      float caso(vec2 q) { vec3 a = fract(vec3(q.xyx) * .1031); a += dot(a, a.yzx + 33.33); return fract((a.x + a.y) * a.z); }
      float rampa(float d, float larga) { return clamp((uFronte + larga - d) / larga, 0., 1.); }
      
      vec3 scia(sampler2D t, vec2 uv, vec2 strada, float sfasa) { vec3 somma = vec3(0.), pesi = vec3(0.);
        for (int i = 0; i < 12; i++) { float k = (float(i) + sfasa) / 12.; vec3 w = mix(vec3(.6), sqrt(vec3(clamp(1. - 2. * k, 0., 1.), 1. - abs(2. * k - 1.), clamp(2. * k - 1., 0., 1.))), .42).bgr;
          vec2 p = uv + strada * k; p = 1. - abs(1. - abs(p));      
          somma += w * textureLod(t, p, 0.).rgb; pesi += w; } return somma / pesi; }
      void main() {
        vec2 c = v - .5, q = vec2(c.x * uForma, c.y) * (1. - .3 * uAvanti);                 
        vec4 dis = texture(tDisturbo, q + .5), morbido = textureLod(tDisturbo, q + .5, 2.2);
        vec3 h = uOmo * vec3(v * 2. - 1., 1.); vec2 st = h.xy / h.z;                          
        
        vec2 e = abs(st - .5) / uMezzi; float d = pow(pow(e.x, 4.) + pow(e.y, 4.), .25);
        if (d > 1.) d = 1. + (d - 1.) * uAlto * 2.; if (h.z <= 0.) d = 9.;
        d += (dis.b * 2. - 1.) * .22;
        float fG = rampa(d, BORDO), fBlocchi = rampa(d, .9), sopra = 1. - uPulito * smoothstep(.14, .5, fG) * .6;
        float quadri = mix(dis.a, mix(dis.g, morbido.g, uSfuma), smoothstep(.02, .26, fG));
        float soglia = mix(.5, mix(dis.r, quadri, uQuadri) + (caso(gl_FragCoord.xy + fract(uOra * 3.7) * 57.) - .5) * uPolvere, sopra);
        float prisma = mix(fract(dis.g * 3.7 + .2), dis.a, .35) * 2. - 1.;
        vec3 tg = clamp((3. * vec3(rampa(d + uFrangia, BORDO), fG, rampa(d - uFrangia, BORDO)) - soglia - vec3(1., 0., -1.) * prisma * uIride * .3 * sopra) * .5, 0., 1.);
        tg *= smoothstep(0., .04, fG);
        float scatto = clamp(2. * fBlocchi - dis.g, 0., 1.) * (1. - fG) * smoothstep(1.9, .9, d);
        
        float lato = smoothstep(.1, .62, length(c * vec2(1.12, .72))), tira = uDilata * lato;
        vec2 f = gl_FragCoord.xy + fract(uOra * 7.13) * 113.; vec3 una = vec3(1.), due = vec3(0.);
        if (min(tg.r, min(tg.g, tg.b)) < 1.) una = scia(tUna, v - c * (tira * (.26 + (.3 * (dis.b - .5) + .1 * (morbido.g - .4)) * uDilata) + scatto * .1), -c * (tira * .5 + scatto * .08), caso(f + 17.));
        una = mix(una, dot(una, vec3(.3, .59, .11)) * vec3(.95, 1., 1.06), .4 * tira);      
        if (max(tg.r, max(tg.g, tg.b)) > 0.) due = scia(tDue, clamp(st + c * scatto * .1, .004, .996), -(st - .5) * .22 * (1. - fG), caso(f + 29.));
        esce = vec4(clamp(mix(una, due, tg) + tg * (1. - tg) * 4. * sopra * uBagliore, 0., 1.), 1.); }`
  };
})();
