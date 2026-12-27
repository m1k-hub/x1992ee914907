




(function () {
  const vivo = !!window.gsap && !(window.mk && window.mk.fermo);
  const TRE = [
    { t: "Design", d: "Disegniamo le pagine una per una, dal primo schizzo al sito finito.", banda: "rgb(255,255,255)", carta: "#0e0e0f", e: [["Interfacce", "nov19"], ["Struttura", "atelier"], ["Prototipi", "secom"], ["Direzione artistica", "foto/lavori/atelier-largo-1280"]] },
    { t: "Sviluppo", d: "Scriviamo il codice che fa muovere tutto, 3D compreso, e lo teniamo veloce.", banda: "rgb(75,79,87)", carta: "#ffffff", e: [["3D nel browser", "casa"], ["Codice su misura", "foto/lavori/secom-largo-1280"], ["Animazioni", "nov19"], ["Pronto per Google", "secom"]] },
    { t: "Identità", d: "Il logo, i colori, il modo in cui si muovono e i video per il web.", banda: "rgb(122,34,38)", carta: "#ffffff", e: [["Logo", "logo"], ["Colori", "marchio"], ["Carattere", "marchio"], ["Video per il web", "nov19"]] } ];
  const VOCI = TRE.flatMap((s, g) => s.e.map(([n, m], j) => ({ n, m, g, j }))), elenco = tag => VOCI.map(v => "<" + tag + ' class="fa__voce">' + v.n + "</" + tag + ">").join("");
  const html = '<section class="fa" id="servizi" aria-label="Servizi"><div class="fa__palco"><i class="riga fa__lato"></i><i class="riga fa__lato fa__lato--d"></i>' +
    '<div class="fa__elenco fa__elenco--a"><h2 class="fa__insegna"><span class="rg"><span>Servizi</span></span></h2>' + elenco("p") + '</div><div class="fa__tela sv-video"><canvas aria-hidden="true"></canvas></div>' +
    '<div class="fa__banda"><div class="fa__parole">' + TRE.map(s => '<h3 class="fa__parola"><span class="rg"><span>' + s.t + "</span></span></h3>").join("") + '</div><div class="fa__elenco fa__elenco--b" aria-hidden="true">' + elenco("p") + "</div></div>" +
    TRE.map(s => '<p class="fa__frase">' + s.d + "</p>").join("") + "</div></section>";

  function monta(sez, arrivo, O) {
    const stringi = (x, a, b) => Math.min(b, Math.max(a, x)), $ = s => sez.querySelector(s), $$ = s => Array.from(sez.querySelectorAll(s)), palco = $(".fa__palco"), tela = $("canvas"), c = tela.getContext("2d"), banda = $(".fa__banda");
    const A = $(".fa__elenco--a"), B = $(".fa__elenco--b"), va = $$(".fa__elenco--a .fa__voce"), vb = $$(".fa__elenco--b .fa__voce"), parole = $$(".fa__parola .rg > span"), frasi = $$(".fa__frase"), insegna = $(".fa__insegna .rg > span");
    
    const media = {}; VOCI.forEach(v => { if (media[v.m]) return; if (v.m.includes("/")) { const i = new Image(); i.src = v.m + ".webp"; media[v.m] = { pronto: () => i.complete && i.naturalWidth ? i : null, vede() {} }; } else media[v.m] = window.mkFilmato(v.m); });
    const G = { b: vivo ? 0 : 1, f: vivo ? 0 : 1, banda: TRE[0].banda }; let W, H, d, by, bh, passo, posti, F, quale = 0, gruppo = 0, strati = [{ v: 0, t: 1 }];
    function misura() { d = Math.min(devicePixelRatio || 1, 2); W = palco.clientWidth; H = palco.clientHeight; const stretto = innerWidth <= 900, pad = parseFloat(getComputedStyle(frasi[0]).left); bh = Math.round(H * (stretto ? .085 : .135)); by = Math.round(H * (stretto ? .56 : .63)); passo = bh * (stretto ? 1.05 : .92);
      let y = 0; posti = VOCI.map((v, i) => { if (i && v.j === 0) y += passo * .3; const p = y; y += passo; return p; }); sez.style.height = Math.round(H * 1.12 + posti[posti.length - 1]) + "px"; tela.width = Math.round(W * d); tela.height = Math.round(H * d);
      const alto = Math.round(H * (stretto ? .17 : .13)); F = [pad, alto, Math.round(W * .45) - pad, by - alto - Math.round(H * .03)]; banda.style.top = by + "px"; banda.style.height = bh + "px"; frasi.forEach(f => { f.style.top = by + bh + Math.round(H * .035) + "px"; });
      va.forEach((e, i) => { e.style.top = by + bh / 2 + posti[i] + "px"; }); vb.forEach((e, i) => { e.style.top = bh / 2 + posti[i] + "px"; });
      
      c.font = "400 100px After, 'Arial Black', sans-serif"; c.letterSpacing = "-3.5px"; const largo = Math.max(...TRE.map(s => c.measureText(s.t.toUpperCase()).width)); sez.style.setProperty("--parola", Math.min(bh * .92, F[2] / largo * 100).toFixed(1) + "px"); }
    misura(); addEventListener("resize", misura); if (document.fonts) document.fonts.load("400 100px After").then(misura).catch(() => {});

    function cambiaGruppo(g) { const prima = gruppo, su = g > prima; gruppo = g; banda.style.color = TRE[g].carta; if (!vivo) { G.banda = TRE[g].banda; parole.forEach((p, i) => { p.style.transform = i === g ? "" : "translateY(160%)"; }); frasi.forEach((f, i) => { f.style.opacity = i === g ? 1 : 0; }); return; }
      parole.forEach((p, i) => { if (i === g) gsap.fromTo(p, { yPercent: su ? 160 : -160 }, { yPercent: 0, duration: .95, ease: "power3.out", overwrite: true }); else gsap.to(p, { yPercent: su ? -160 : 160, duration: i === prima ? .7 : 0, ease: "power3.inOut", overwrite: true }); });
      gsap.to(G, { banda: TRE[g].banda, duration: .8, ease: "power2.inOut", overwrite: "auto" }); frasi.forEach((f, i) => gsap.to(f, { opacity: i === g ? 1 : 0, y: i === g ? 0 : su ? -10 : 10, duration: i === g ? .8 : .3, delay: i === g ? .3 : 0, ease: "power2.out", overwrite: true })); }

    function figura(m, x, y, w, h, corsa) { const nw = m.videoWidth || m.naturalWidth, nh = m.videoHeight || m.naturalHeight, z = Math.max(w / nw, h * 1.1 / nh), dw = nw * z, dh = nh * z; c.drawImage(m, x + (w - dw) / 2, y + (h - dh) / 2 + corsa * h * .05, dw, dh); }
    function disegna(s) { c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); const [x, y, w, h] = F, corsa = stringi(s / Math.max(1, posti[posti.length - 1]), 0, 1) * 2 - 1;
      
      strati.forEach((q, i) => { const m = media[VOCI[q.v].m].pronto(); if (!m) return; const t = i ? q.t : G.f, alto = h * t, dopo = strati[i + 1]; if (alto < .5) return; c.save(); c.beginPath(); c.rect(x, y + h - alto, w, alto); c.clip(); figura(m, x, y + (1 - t) * h * .3 - (dopo ? dopo.t * h * .14 : 0), w, h, corsa); c.restore(); });
      c.fillStyle = G.banda; c.fillRect(0, by, W * G.b, bh); if (G.b < .98) return; c.fillStyle = "#b5444b"; [[0, by], [W, by], [0, by + bh], [W, by + bh]].forEach(([a, b]) => { c.fillRect(a - 5, b - .5, 10, 1); c.fillRect(a - .5, b - 5, 1, 10); }); }

    if (vivo) { gsap.set([insegna, ...parole], { yPercent: 160 }); gsap.set(frasi, { opacity: 0, y: 10 }); gsap.set([A, B], { opacity: 0 });
      arrivo.to(G, { b: 1, duration: 1.4, ease: "power3.inOut" }, 0).to(G, { f: 1, duration: 1.4, ease: "power3.inOut" }, .2).to(A, { opacity: 1, duration: .1 }, .5).to(insegna, { yPercent: 0, duration: 1.2, ease: "power3.out" }, .5).to(parole[0], { yPercent: 0, duration: 1.2, ease: "power3.out" }, .8)
        .to(B, { opacity: 1, duration: .9 }, 1).to(frasi[0], { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, 1.1); }
    else cambiaGruppo(0);

    let prima = 0, sPrima = 0, fermoDa = 0; return { ogni(ms, y, Hs) { if (y < .5) { Object.values(media).forEach(m => m.vede(false)); prima = ms; return; } const r = sez.getBoundingClientRect(), vista = r.bottom > -20 && r.top < Hs + 20, dt = Math.min(.05, (ms - prima) / 1000); prima = ms;
      const s = stringi(-r.top, 0, posti[posti.length - 1]); let i = 0; posti.forEach((p, k) => { if (Math.abs(p - s) < Math.abs(posti[i] - s)) i = k; }); const nome = VOCI[i].m; Object.keys(media).forEach(k => media[k].vede(vista && (k === nome || strati.some(q => VOCI[q.v].m === k)))); if (!vista) return;
      if (i !== quale) { quale = i; if (VOCI[strati[strati.length - 1].v].m !== nome) strati.push({ v: i, t: vivo ? 0 : 1, a: 0 }); if (VOCI[i].g !== gruppo) cambiaGruppo(VOCI[i].g); }
      
      if (Math.abs(s - sPrima) > .3) { sPrima = s; fermoDa = ms; } else if (fermoDa && ms - fermoDa > 260 && y >= .999 && r.top <= 0 && s < posti[posti.length - 1] - 1) { fermoDa = 0; if (Math.abs(posti[i] - s) > 1.5) O.muovi(posti[i] - s); }
      strati.forEach((q, k) => { if (k && q.t < 1) { q.a = Math.min(1, q.a + dt / .85); q.t = q.a < .5 ? 4 * q.a ** 3 : 1 - (-2 * q.a + 2) ** 3 / 2; } }); let pieno = 0; strati.forEach((q, k) => { if (q.t >= 1) pieno = k; }); if (pieno) strati = strati.slice(pieno);
      A.style.transform = B.style.transform = "translateY(" + (-s).toFixed(2) + "px)"; const riga = va[0].offsetHeight;
      posti.forEach((p, k) => { const o = Math.abs(p - s), dentro = o < (bh - riga) / 2 + 2; va[k].style.opacity = dentro ? 0 : .5; vb[k].style.opacity = o < (bh + riga) / 2 ? 1 : 0; }); disegna(s); } };
  }
  window.mkFascia = { html, monta };
})();
