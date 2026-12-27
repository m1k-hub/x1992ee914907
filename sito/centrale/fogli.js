



(function () {
  const vivo = !!window.gsap && !(window.mk && window.mk.fermo);
  
  const TRE = [
    { t: "Design", d: "Disegniamo le pagine una per una, dal primo schizzo al sito finito.", e: ["Interfacce", "Struttura", "Prototipi", "Direzione artistica"], video: "nov19", fondo: "#ffffff", w: .62, h: .74, x: -.05, r: -3 },
    { t: "Sviluppo", d: "Scriviamo il codice che fa muovere tutto, 3D compreso, e lo teniamo veloce.", e: ["Codice su misura", "3D nel browser", "Animazioni", "Pronto per Google"], video: "casa", fondo: "#0c0c0d", w: .48, h: .84, x: .08, r: 2.4 },
    { t: "Identità", d: "Il logo, i colori, il modo in cui si muovono e i video per il web.", e: ["Logo", "Colori", "Carattere", "Video per il web"], video: "logo", fondo: "#7a2226", w: .9, h: .56, x: 0, r: -1.4 } ];
  const html = '<section class="fo" id="servizi" aria-label="Servizi"><div class="fo__palco"><i class="riga fa__lato"></i><i class="riga fa__lato fa__lato--d"></i><h2 class="fo__insegna"><span class="rg"><span>Servizi</span></span></h2><canvas class="fo__sfoca" aria-hidden="true"></canvas><canvas class="fo__sfoca" aria-hidden="true"></canvas>' + TRE.map((s, k) =>
    '<article class="fo__foglio fo__foglio--' + (k + 1) + '" style="background:' + s.fondo + '"><div class="fo__video"><video muted loop playsinline preload="auto" poster="centrale/video/servizi-' + s.video + '.webp" aria-hidden="true" tabindex="-1"></video></div>' +
    '<div class="fo__testo"><h3>' + s.t + "</h3><p>" + s.d + "</p><ul>" + s.e.map(e => "<li>" + e + "</li>").join("") + "</ul></div></article>").join("") + "</div></section>";

  function monta(sez, arrivo) {
    const stringi = (x, a, b) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, palco = sez.querySelector(".fo__palco"), insegna = sez.querySelector(".fo__insegna"), scritta = insegna.querySelector(".rg > span"), G = { spunta: vivo ? 0 : 1 };
    const S = Array.from(sez.querySelectorAll(".fo__foglio"), (el, k) => { const v = el.querySelector("video"), i = new Image(), b = "centrale/video/servizi-" + TRE[k].video; i.src = b + ".webp"; let messo = false; const carica = () => { if (messo || !vivo) return; messo = true; v.src = b + (v.canPlayType('video/mp4; codecs="av01.0.05M.10"') ? "-av1.mp4" : "-h264.mp4"); };
      if (window.mk && mk.aperto) mk.aperto.then(() => setTimeout(carica, 1500)); return { ...TRE[k], el, k, v, i, vede(si) { if (!vivo) return; if (si) { carica(); if (v.paused) v.play().catch(() => {}); } else if (!v.paused) v.pause(); } }; });
    let W, H, stretto, ora = 0, prima = 0;
    
    const sfocate = Array.from(sez.querySelectorAll(".fo__sfoca"));
    function sfoca() { const cs = getComputedStyle(insegna), px = parseFloat(cs.fontSize), alto = Math.round(px * 1.3), r = document.createRange(); r.selectNodeContents(scritta.firstChild); const x = r.getBoundingClientRect().left - palco.getBoundingClientRect().left;
      sfocate.forEach((t, i) => { t.width = W; t.height = alto; t.style.height = alto + "px"; const c = t.getContext("2d"); c.filter = "blur(" + [5, 15][i] + "px)"; c.font = "400 " + px + "px After, 'Arial Black', sans-serif"; c.letterSpacing = cs.letterSpacing; c.fillStyle = "#fff"; const a = c.measureText("SERVIZI").actualBoundingBoxAscent; c.fillText("SERVIZI", x, (alto + a) / 2); }); }
    function misura() { W = palco.clientWidth; H = palco.clientHeight; stretto = innerWidth <= 900; S.forEach(s => { s.W = Math.round(W * (stretto ? .88 : s.w)); s.H = Math.round(H * (stretto ? .66 : s.h)); s.X = stretto ? (s.k - 1) * W * .012 : W * s.x; s.el.style.width = s.W + "px"; s.el.style.height = s.H + "px"; s.el.style.left = (W - s.W) / 2 + "px"; s.el.style.top = (H - s.H) / 2 + H * .015 + "px"; });
      const c = document.createElement("canvas").getContext("2d"); c.font = "400 100px After, 'Arial Black', sans-serif"; c.letterSpacing = "-4.6px"; insegna.style.fontSize = (W * .955 / c.measureText("SERVIZI").width * 100).toFixed(1) + "px"; sfoca(); }
    misura(); addEventListener("resize", misura); if (document.fonts) document.fonts.load("400 100px After").then(misura).catch(() => {});

    
    const arrivato = k => { const t = stringi((ora - k) / .8, 0, 1); return 1 - (1 - t) * (1 - t * .35); };
    function posa(s) { const t = arrivato(s.k), sotto = s.k === 0 ? mix(H * 1.05, H * .86, G.spunta) - (H - s.H) / 2 : H * 1.08 - (H - s.H) / 2; let c = 0; for (let j = s.k + 1; j < 3; j++) c += arrivato(j); return { x: s.X, y: mix(sotto, 0, t) - c * H * .012, r: s.r * mix(2.6, 1, t) + c * s.r * .35, z: 1 - c * .025 }; }
    function metti() { S.forEach(s => { const p = s.p = posa(s); s.el.style.transform = "translate(" + p.x.toFixed(2) + "px," + p.y.toFixed(2) + "px) rotate(" + p.r.toFixed(3) + "deg) scale(" + p.z.toFixed(4) + ")"; s.v.style.translate = "0 " + ((arrivato(s.k) - .5) * -9).toFixed(2) + "%"; });
      const f = arrivato(0); const u = stringi(f / .4, 0, 1), v = stringi((f - .3) / .55, 0, 1); insegna.style.opacity = (1 - u).toFixed(3); sfocate[0].style.opacity = (u * (1 - v)).toFixed(3); sfocate[1].style.opacity = (v * (1 - .45 * f)).toFixed(3); }
    
    window.mkCopiaServizi = c => { const b = palco.getBoundingClientRect(), s = S[0], p = s.p; if (!p || b.top + H * .5 + p.y - s.H > H) return; c.save(); c.beginPath(); c.rect(b.left, b.top, b.width, b.height); c.clip(); c.translate(b.left + W / 2 + p.x, b.top + H * .515 + p.y); c.rotate(p.r * Math.PI / 180); c.fillStyle = s.fondo; c.fillRect(-s.W / 2, -s.H / 2, s.W, s.H);
      const m = s.v.readyState >= 2 ? s.v : s.i.complete && s.i.naturalWidth ? s.i : null, q = s.el.querySelector(".fo__video"), x = q.offsetLeft - s.W / 2, y = q.offsetTop - s.H / 2, w = q.offsetWidth, h = q.offsetHeight; if (m) { const nw = m.videoWidth || m.naturalWidth, nh = m.videoHeight || m.naturalHeight, z = Math.max(w / nw, h * 1.12 / nh); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.drawImage(m, x + (w - nw * z) / 2, y + (h - nh * z) / 2 + h * .05, nw * z, nh * z); } c.restore(); };

    if (vivo) { gsap.set(scritta, { yPercent: 160 }); arrivo.to(scritta, { yPercent: 0, duration: 1.4, ease: "power3.out" }, .2).to(G, { spunta: 1, duration: 1.4, ease: "power3.out" }, .7); }
    metti();
    return { ogni(ms, y, Hs) { if (y < .5) { S.forEach(s => s.vede(false)); ora = 0; prima = ms; return; } const r = sez.getBoundingClientRect(), vista = r.bottom > -20 && r.top < Hs + 20; S.forEach(s => s.vede(vista && arrivato(s.k) > (s.k ? 0 : -1) && (s.k === 2 || arrivato(s.k + 1) < 1))); if (!vista) { prima = ms; return; }
      const dt = Math.min(.05, (ms - prima) / 1000), m = stringi(-r.top / H, 0, 3); prima = ms; ora = vivo ? mix(ora, m, 1 - Math.exp(-dt * 10)) : m; if (Math.abs(m - ora) < .0004) ora = m; metti(); } };
  }
  window.mkFogli = { html, monta };
})();
