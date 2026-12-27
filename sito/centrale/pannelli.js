





(function () {
  const vivo = !!window.gsap && !(window.mk && window.mk.fermo), PASSO = 1.3, SPUNTA = [0, .8, .95, 1];
  const X = '<svg viewBox="0 0 9 9" aria-hidden="true"><rect x="4" y="0" width="1" height="4" rx=".22"/><rect x="4" y="5" width="1" height="4" rx=".22"/><rect x="0" y="4" width="4" height="1" rx=".22"/><rect x="5" y="4" width="4" height="1" rx=".22"/></svg>';
  const TRE = [
    { t: "Design", d: "Disegniamo le pagine una per una, dal primo schizzo al sito finito.", e: ["Interfacce", "Struttura", "Prototipi", "Direzione artistica"], video: "nov19", fondo: "#ffffff", carta: "14,14,15" },
    { t: "Sviluppo", d: "Scriviamo il codice che fa muovere tutto, 3D compreso, e lo teniamo veloce.", e: ["Codice su misura", "3D nel browser", "Animazioni", "Pronto per Google"], video: "casa", fondo: "#0c0c0d", carta: "255,255,255" },
    { t: "Identità", d: "Il logo, i colori, il modo in cui si muovono e i video per il web.", e: ["Logo", "Colori", "Carattere", "Video per il web"], video: "logo", fondo: "#7a2226", carta: "255,255,255" } ];
  const html = '<section class="qu" id="servizi" aria-label="Servizi"><div class="qu__palco"><div class="qu__tela sv-video"><canvas aria-hidden="true"></canvas></div>' + TRE.map((s, k) =>
    '<article class="qu__p qu__p--' + (k + 1) + '" style="color:rgb(' + s.carta + ')"><' + (k ? 'p aria-hidden="true"' : "h2") + ' class="qu__insegna"><span class="rg"><span>Servizi</span></span></' + (k ? "p" : "h2") + '>' +
    '<h3 class="qu__nome"><span class="rg"><span>' + s.t + '</span></span></h3><p class="qu__frase">' + s.d + '</p><ul class="qu__voci">' + s.e.map(e => '<li><i class="croce">' + X + "</i><span>" + e + "</span></li>").join("") + "</ul>" +
    '<div class="qu__indice">' + TRE.map((o, j) => '<button type="button" data-vai="' + j + '"' + (j === k ? ' class="qui" aria-current="true"' : "") + ">" + o.t + "</button>").join("") + "</div></article>").join("") + "</div></section>";

  function filmato(nome) { const i = new Image(), v = document.createElement("video"), b = "centrale/video/servizi-" + nome; i.src = b + ".webp"; v.muted = v.loop = v.playsInline = true; let messo = false;
    const carica = () => { if (messo || !vivo) return; messo = true; v.src = b + (v.canPlayType('video/mp4; codecs="av01.0.05M.10"') ? "-av1.mp4" : "-h264.mp4"); }; if (window.mk && mk.aperto) mk.aperto.then(() => setTimeout(carica, 1500));
    return { pronto: () => v.readyState >= 2 ? v : i.complete && i.naturalWidth ? i : null, vede(si) { if (!vivo) return; if (si) { carica(); if (v.paused) v.play().catch(() => {}); } else if (!v.paused) v.pause(); } }; }

  window.mkFilmato = filmato;      
  function monta(sez, arrivo, O) {
    const stringi = (x, a, b) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, palco = sez.querySelector(".qu__palco"), tela = sez.querySelector("canvas"), c = tela.getContext("2d");
    const P = Array.from(sez.querySelectorAll(".qu__p"), (el, k) => ({ el, k, s: TRE[k], film: filmato(TRE[k].video), sale: vivo ? 1 : 0, acceso: null })), bottoni = sez.querySelectorAll("[data-vai]");
    let W, H, d, stretto, pad, base, linea, ora = 0, prima = 0;
    function misura() { d = Math.min(devicePixelRatio || 1, 2); W = palco.clientWidth; H = palco.clientHeight; stretto = innerWidth <= 900; pad = parseFloat(getComputedStyle(P[0].el).paddingLeft); base = Math.round(H * (stretto ? .87 : .855)); linea = Math.round(H * .905); tela.width = Math.round(W * d); tela.height = Math.round(H * d);
      
      const a = .8 * W; P[0].f = stretto ? [pad, base - H * .36, a - pad, H * .36] : [.37 * W, base - H * .5, a - .37 * W, H * .5]; P[1].f = stretto ? [0, base - H * .4, a, H * .4] : [.37 * W, 0, a - .37 * W, base]; P[2].f = [0, base - H * (stretto ? .36 : .34), W, H * (stretto ? .36 : .34)]; }
    misura(); addEventListener("resize", misura);
    const lungo = () => sez.offsetHeight - H, bordo = s => { if (s <= 0) return 0; const k = Math.min(2, Math.floor(s)); return mix(SPUNTA[k], SPUNTA[k + 1], Math.min(1, s - k)); };
    bottoni.forEach(b => b.addEventListener("click", () => { const cima = sez.getBoundingClientRect().top - sez.parentNode.getBoundingClientRect().top; O.muovi(cima + b.dataset.vai / 2 * lungo() - O.meta); }));
    
    function meta() { const r = stringi(-sez.getBoundingClientRect().top / Math.max(1, lungo()), 0, 1) * 2, k = Math.min(1, Math.floor(r)), t = stringi((r - k - .14) / .72, 0, 1); return k + t * t * (3 - 2 * t); }

    function foto(p, s) { const [fx, fy, fw, fh] = p.f, fb = fy + fh; let x, w, h, b; if (s <= 0) { const o = Math.min(1, -s), q = 1 - .2 * o; w = fw * q; h = fh * q; x = fx - fw * .3 * o; b = fb; }
      else { const A = { x: .8 * W, w: .15 * W }, B = { x: .95 * W, w: .05 * W }; if (s <= 1) { x = mix(fx, A.x, s); w = mix(fw, A.w, s); h = mix(fh, A.w * .8, s); } else { const t = Math.min(1, s - 1); x = mix(A.x, B.x, t); w = mix(A.w, B.w, t); h = w * .8; } b = mix(fb, base, Math.min(1, s)); }
      const m = p.film.pronto(); if (!m) return; const nw = m.videoWidth || m.naturalWidth, nh = m.videoHeight || m.naturalHeight, z = Math.max(w * 1.11 / nw, h / nh), dw = nw * z, dh = nh * z;
      c.save(); c.beginPath(); c.rect(x, b - h, w, h); c.clip(); c.drawImage(m, x + (w - dw) / 2 + stringi(s, -1, 1) * w * .055, b - h + (h - dh) / 2, dw, dh); c.restore(); }

    function disegna() { c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H);
      P.forEach((p, i) => { const s = i - ora, x = Math.round(bordo(s) * W * d) / d, y = p.sale * H; if (x >= W || y >= H) return; const fine = i < 2 ? bordo(s + 1) * W : W; c.save(); c.beginPath(); c.rect(x, y, W - x, H - y); c.clip(); c.fillStyle = p.s.fondo; c.fillRect(x, y, W - x, H - y); if (i === 1 && x < 1) { c.fillStyle = "#4b4f57"; c.fillRect(0, y, 1, H); }      
        c.translate(0, y * .35); if (fine > x) foto(p, s); c.fillStyle = "rgba(" + p.s.carta + ",.24)"; c.fillRect(pad, linea, W - 2 * pad, 1); c.fillStyle = "rgb(" + p.s.carta + ")"; c.fillRect(pad, linea, (W - 2 * pad) * (ora + 1) / 3, 1); c.restore(); });
      
      P.forEach((p, i) => { const s = i - ora, a = bordo(s) * 100, b = i < 2 ? 100 - bordo(s + 1) * 100 : 0, si = s < .9995 && a + b < 99.95; if (si !== p.acceso) { p.acceso = si; p.el.style.opacity = si ? 1 : 0; p.el.style.visibility = si ? "visible" : "hidden"; } if (si) p.el.style.clipPath = "inset(0% " + b.toFixed(3) + "% 0% " + a.toFixed(3) + "%)"; }); }

    if (vivo) { const uno = P[0].el, nomi = uno.querySelectorAll(".rg > span"), resto = uno.querySelectorAll(".qu__frase, .qu__voci li, .qu__indice button"); gsap.set(nomi, { yPercent: 160 }); gsap.set(resto, { opacity: 0, y: 14 });
      arrivo.to(P, { sale: 0, duration: 1.5, ease: "power3.inOut", stagger: .13 }, 0).to(nomi, { yPercent: 0, duration: 1.2, ease: "power3.out", stagger: .12 }, .85).to(resto, { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: .05, clearProps: "opacity,transform" }, 1.05); }

    return { ogni(ms, y, Hs) { if (y < .5) { P.forEach(p => p.film.vede(false)); ora = 0; prima = ms; return; } const r = sez.getBoundingClientRect(), vista = r.bottom > -20 && r.top < Hs + 20; P.forEach((p, i) => p.film.vede(vista && i - ora > -1)); if (!vista) { prima = ms; return; }
      const dt = Math.min(.05, (ms - prima) / 1000); prima = ms; const m = meta(); ora = vivo ? mix(ora, m, 1 - Math.exp(-dt * 9)) : m; if (Math.abs(m - ora) < .0004) ora = m; disegna(); } };
  }
  window.mkPannelli = { html, monta };
})();
