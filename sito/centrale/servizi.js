











(function () {
  const C = window.mkCerniera, mk = window.mk, sez = document.getElementById("srv"); if (!C || !mk || !sez || !C.oltre || !window.Lenis) return;
  const O = C.oltre, dentro = sez.querySelector(".srv__dentro"), vivo = !!window.gsap && !mk.fermo;
  const $$ = (s, d) => Array.from((d || document).querySelectorAll(s)), stringi = (x, a, b) => Math.min(b, Math.max(a, x));
  const X = '<svg viewBox="0 0 9 9" aria-hidden="true"><rect x="4" y="0" width="1" height="4" rx=".22"/><rect x="4" y="5" width="1" height="4" rx=".22"/><rect x="0" y="4" width="4" height="1" rx=".22"/><rect x="5" y="4" width="4" height="1" rx=".22"/></svg>';
  const croce = c => '<i class="croce sv-x ' + c + '">' + X + '</i>';
  
  const DATI = [
    { et: "Interior design", t: "Atelier5cento", url: "https://atelier5cento-milano.vercel.app", foto: "atelier-largo", alt: "Il sito di Atelier5cento su un portatile, fra rocce coperte di muschio",
      voci: [["Cliente", "Studio di interior design a Milano"], ["Cosa abbiamo fatto", "Un appartamento in 3D da visitare stanza per stanza"], ["Dettaglio", "La scena è in tempo reale, dentro il browser"]] },
    { et: "Merce e media", t: "Se.Com. Group", url: "",      
      foto: "secom-largo", alt: "Il sito di Se.Com. Group su un portatile, su una griglia di metallo nero",
      voci: [["Cliente", "Gruppo che trasforma merce in pubblicità"], ["Cosa abbiamo fatto", "La home e otto pagine interne, disegnate da zero"], ["Dettaglio", "Le foto le abbiamo scattate noi, nella loro sede"]] },
    { et: "Sito personale", t: "Portfolio", url: "", foto: "portfolio-largo", alt: "Il sito di un portfolio personale su un portatile, sopra un ceppo di legno",
      voci: [["Cliente", "Uno di noi"], ["Cosa abbiamo fatto", "Il sito personale, dall'idea al codice"], ["Dettaglio", "Scene in 3D, video e testi animati"]] },
    { et: "Moneta digitale", t: "NOV19", url: "https://nov19.live", foto: "nov19-largo", alt: "Il sito di NOV19 su un portatile, con palme e un tramonto viola e arancio",
      voci: [["Cliente", "Una moneta digitale con il conto alla rovescia"], ["Cosa abbiamo fatto", "Il sito di lancio, con illustrazioni al tramonto"], ["Dettaglio", "Il caricamento si apre a cubetti"]] } ].map((s, k) => ({ n: "0" + (k + 1), ...s }));
  
  
  const misure = f => { const b = "foto/lavori/" + f; return 'src="' + b + '.webp"' + (f.startsWith("nov19") ? "" : ' srcset="' + b + "-1280.webp 1280w, " + b + "-1920.webp 1920w, " + b + '.webp 2880w" sizes="(max-width: 900px) 122vw, 56vw"'); };
  const quattro = (p, c) => [0, 1, 2, 3].map(k => croce(p + k + (c ? " " + c : ""))).join("");
  const ROMANI = ["I", "II", "III"], cornice = ["as", "ad", "bs", "bd"].map(a => croce("sv2__a sv2__a--" + a)).join("");
  const blocco = (s, k) => '<section class="sv sv1' + (k % 2 ? " sv--pari" : "") + '" aria-label="' + s.t + '">' + [1, 2].map(j => '<i class="riga riga--v sv-c' + j + '"></i>').join("") + '<i class="riga riga--o sv1__su"></i>' + quattro("sv-c", "sv1__x") +
    '<div class="sv1__griglia"><div class="sv1__capo" data-entra><span class="sv-n">' + s.n + ' / 0' + DATI.length + '</span><p class="sv-etichetta"><i class="croce">' + X + "</i><span>" + s.et + "</span></p></div>" +
    (k ? '<p class="sv1__nota sv-marca" data-entra>Lavori</p>' : "") + '<i class="riga riga--o sv1__sotto"></i><i class="riga riga--o sv1__fine"></i>' +
    '<h2 class="sv-titolo sv1__titolo"><span class="rg"><span>' + s.t + '</span></span></h2><p class="sv1__cifra" aria-hidden="true"><span class="rg"><span>' + s.n + "</span></span></p>" +
    '<div class="sv1__film"><div class="sv-video"><div class="sv-corsa"><img ' + misure(s.foto) + ' alt="' + s.alt + '" decoding="async"></div></div>' + cornice + "</div>" +
    '<ul class="sv-voci sv1__misure">' + s.voci.map((v, j) => '<li><i class="riga riga--o"></i><b><em class="sv-romano">' + ROMANI[j] + ".</em> " + v[0] + "</b><span>" + v[1] + "</span></li>").join("") + "</ul>" +
    
    '<div class="sv1__spigoli" aria-hidden="true">' + croce("sv1__e") + croce("sv1__e sv1__e--giu") + "</div>" +
    (s.url ? '<a class="sv1__cta" href="' + s.url + '" target="_blank" rel="noopener" aria-label="Vai al sito di ' + s.t + ' (si apre in una scheda nuova)"><span class="sv1__parola" aria-hidden="true"><span>Vai al sito</span><span>Vai al sito</span></span>' +
    '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 10 10 2M3.5 2H10v6.5"/></svg></a>' : "") + "</div>" +
    (k === DATI.length - 1 ? '<i class="riga riga--o sv1__giu"></i>' + quattro("sv-c", "sv1__x sv1__x--giu") : "") + "</section>";
  
  
  dentro.innerHTML = window.mkFrase.html;
  dentro.innerHTML +=
    '<header class="sv-testa" id="lavori"><h2 class="sv-insegna"><span class="rg"><span>Lavori</span></span></h2></header>' + DATI.map(blocco).join("");

  
  const lenis = new Lenis({ wrapper: sez, content: dentro, eventsTarget: document.createElement("div"), lerp: .1, autoRaf: false });
  
  
  
  const limite = () => Math.max(0, dentro.scrollHeight - sez.clientHeight); let meta = 0;
  const vaiA = (v, subito, lerp) => { meta = stringi(v, 0, limite()); lenis.scrollTo(meta, subito ? { immediate: true, force: true } : { force: true, lerp: lerp || .1 }); };
  
  
  
  O.muovi = px => { const k = O.carrello || 0; colpo(meta + px * (1 + .75 * k), .1 - .025 * k); };      
  O.scorri = v => vaiA(v, false, .1);      
  
  
  
  
  const SPINTA = .6, INDIETRO = .8;
  let tenuto = false, giunto = 0, ultimoColpo = 0;
  function colpo(v, lerp) { const F = O.fermata ? O.fermata() : -1, ora = performance.now(), nuovo = ora - ultimoColpo > 160; ultimoColpo = ora;
    if (F > 0) { const ora0 = lenis.scroll, fine = F + (O.lungo ? O.lungo() : 0); if (v > meta && v > F && ora0 < fine) v = Math.max(meta, Math.min(v, Math.max(ora0, F) + innerHeight * SPINTA)); else if (v < meta && ora0 > F + 3) v = Math.min(meta, Math.max(v, Math.min(ora0, fine) - innerHeight * INDIETRO));
      if (lenis.scroll > F + 3) { giunto = 0; tenuto = true; } if (v < F && tenuto) { if (lenis.scroll > F + 3 || O.notte || !giunto || !(nuovo ? ora - giunto > 450 : ora - giunto > 2500)) { v = F; if (lenis.scroll - F < innerHeight * 1.2) lerp = .085; } else tenuto = false; } }
    vaiA(v, false, lerp); }
  O.vai = v => vaiA(v * innerHeight, true);
  O.passo = n => colpo(meta + n * innerHeight * .8, .1);

  
  const blocchi = $$(":scope > .sv-testa, :scope > .sv", dentro), linee = $$(".sv .riga--v", dentro), entrati = new Set();
  const media = $$(".sv-corsa", dentro);
  
  
  async function prepara(m) { const img = m.querySelector("img"), d = Math.min(devicePixelRatio || 1, 2), W = Math.round(m.offsetWidth * d), H = Math.round(m.offsetHeight * d); if (!W || !H || (m.fatta && m.fatta.width === W && m.fatta.height === H)) return;
    if (!img.complete) await new Promise(r => { img.addEventListener("load", r, { once: true }); img.addEventListener("error", r, { once: true }); }); if (!img.naturalWidth) return;
    const intera = await createImageBitmap(await (await fetch(img.currentSrc || img.src)).blob()), k = Math.max(W / intera.width, H / intera.height), w = W / k, h = H / k;
    const giusta = await createImageBitmap(intera, (intera.width - w) / 2, (intera.height - h) / 2, w, h, { resizeWidth: W, resizeHeight: H, resizeQuality: "high" }); intera.close();
    const t = document.createElement("canvas"); t.width = W; t.height = H; t.setAttribute("aria-hidden", "true"); t.getContext("bitmaprenderer").transferFromImageBitmap(giusta); if (m.fatta) m.fatta.remove(); m.fatta = t; m.appendChild(t); img.style.visibility = "hidden"; }
  const tutte = async () => { for (const m of media) { try { await prepara(m); } catch (e) {} await new Promise(r => setTimeout(r, 80)); } };      
  if (window.createImageBitmap) { mk.aperto.then(() => setTimeout(tutte, 400)); let attesa; addEventListener("resize", () => { clearTimeout(attesa); attesa = setTimeout(tutte, 500); }); }
  const tempi = blocchi.map(sv => {
    if (!vivo) return null;
    const o = $$(".riga--o", sv), x = $$(".sv-x svg", sv), entra = $$("[data-entra], .sv-voci li > :not(.riga):not(.sv-x)", sv), titoli = $$(".rg > span", sv), quadro = $$(".sv-video", sv), cta = $$(".sv1__cta", sv);
    gsap.set(o, { scaleX: 0 }); gsap.set(x, { scale: 0, rotation: -90, transformOrigin: "50% 50%" }); gsap.set(entra, { opacity: 0, y: 14 });
    gsap.set(titoli, { yPercent: 160 }); gsap.set(quadro, { clipPath: "inset(0% 0% 100% 0%)" }); gsap.set(cta, { clipPath: "inset(0% 100% 0% 0%)" });
    const t = gsap.timeline({ paused: true }).to(titoli, { yPercent: 0, duration: 1.3, ease: "power3.out", stagger: .11 }, sv === blocchi[0] ? .1 : .45);
    if (sv === blocchi[0]) return t;
    return t.to(o, { scaleX: 1, duration: 1.7, ease: "power3.inOut", stagger: .12 }, 0)
      .to(x, { scale: 1, rotation: 0, duration: .9, ease: "expo.out", stagger: .06 }, .8)
      .to(entra, { opacity: 1, y: 0, duration: 1.1, ease: "power3.out", stagger: .05 }, .65)
      .to(quadro, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power3.inOut" }, .85)
      .to(cta, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "power3.inOut" }, 1);
  });
  
  const PARTE = .61; let arrivo = null, arrivato = false;
  if (vivo) { arrivo = gsap.timeline({ paused: true }); gsap.set(linee, { scaleY: 0 }); } window.mkFrase.monta(dentro.querySelector("#frase"), arrivo);


  
  
  
  
  
  const scatta = window.mkScattaFoglio ? window.mkScattaFoglio(sez, dentro) : null;
  addEventListener("resize", () => { lenis.resize(); if (C.S.y > 0 && C.S.y < .999 && scatta) { O.tela = scatta(); O.nuova = true; } });
  let chiuso = null, siMuoveva = false, sCopia = -1;
  
  
  
  const fili = ["sx", "dx"].map(l => { const e = document.createElement("i"); e.className = "srv__filo srv__filo--" + l; e.setAttribute("aria-hidden", "true"); sez.insertBefore(e, dentro); return e; }), testata = dentro.querySelector(".sv-testa");
  let punta = 0, qF = 0, qPrima = 0, filoT = 0, filiVivi = false, ultimoFilo = "", inFondo = false, noi = null, dopo = null;
  function traccia(ms, H) { const dt = stringi((ms - filoT) / 1000, .001, .05); filoT = ms; noi = noi || dentro.querySelector(".nd"); dopo = dopo || dentro.querySelector(".dopo");
    const D = dopo ? dopo.getBoundingClientRect().top : 1e6, giu = D < H, A = giu ? D + H * .06 : testata.getBoundingClientRect().top, fr = noi && noi.querySelector(".nd__fine"), Z = giu || !noi ? 1e6 : noi.getBoundingClientRect().bottom, sf = giu || !fr ? 1e6 : fr.getBoundingClientRect().top + H * .015;
    const q1 = stringi((H * .84 - A) / (H * .52), 0, 1); if (!vivo || A < -H * .5) qF = q1; else if (giu !== inFondo) qF = q1; else qF += (q1 - qF) * (1 - Math.exp(-dt * 6.5)); inFondo = giu; if (Math.abs(q1 - qF) < .0006) qF = q1; filiVivi = qF !== qPrima; qPrima = qF;
    const q = qF * qF * (3 - 2 * qF); punta = A + q * (H * 1.4 - A); const sale = H * .2, cala = H * .09, d = Math.min(punta, Z), b0 = A + sale, c0 = Math.min(punta - cala, sf), piena = stringi((d - A) / (sale + cala), 0, 1); let b = b0, k = c0; if (b > k) b = k = stringi((b0 + c0) / 2, A, Math.max(A, d));
    const g = d - A < 1 || d < 0 || A > H ? null : [A, b, k, d, piena].map(x => +x.toFixed(2)), t = g ? "linear-gradient(180deg, rgb(75 79 87 / 0) " + g[0] + "px, rgb(75 79 87 / " + g[4] + ") " + g[1] + "px, rgb(75 79 87 / " + g[4] + ") " + g[2] + "px, rgb(75 79 87 / 0) " + g[3] + "px)" : "none";
    if (t !== ultimoFilo) { ultimoFilo = t; fili.forEach(e => { e.style.backgroundImage = t; }); } fili.forEach(e => { e._g = g; }); }
  
  
  (window.mkProve = window.mkProve || []).push(() => { if (!vivo || arrivato) return; arrivo.progress(.9); sez.style.opacity = 1; O.tela = scatta && scatta();
    return () => { arrivo.progress(0).pause(); sez.style.opacity = .001; O.tela = scatta && scatta(); O.nuova = true; }; });
  
  O.ogni = function (adesso, y) { lenis.raf(adesso); const H = innerHeight; traccia(adesso, H);
    if (tenuto) { const F = O.fermata(), manca = lenis.scroll - F; if (manca <= 3 && !giunto) giunto = performance.now(); if (meta === F && manca > 3 && manca < H * 1.2 && !O.frena) { O.frena = true; vaiA(F, false, .085); } if (meta !== F || manca <= 3) O.frena = false; }
    if (y < .5 && meta > 0 && !O.fine && !O.tieni) vaiA(0, true);                
    
    
    
    
    O.max = limite(); O.meta = meta; O.p = lenis.scroll / H; O.schermi = O.max / H;
    const ora = y >= .999;
    
    
    if (ora !== chiuso) { chiuso = ora; sez.classList.toggle("davanti", ora); sez.style.visibility = "visible"; sez.style.opacity = ora ? 1 : .001;
      if (!ora && scatta) { O.tela = scatta(); O.nuova = true; sCopia = lenis.scroll; } }      
    
    
    
    
    else if (!ora && scatta && y > .58) { const siMuove = (O.fine || O.tieni ? Math.abs(lenis.scroll - sCopia) > .5 : lenis.scroll > .5) || filiVivi || (vivo && (arrivo.isActive() || tempi.some(t => t && t.isActive()))); if (siMuove || siMuoveva) { O.tela = scatta(); O.nuova = true; sCopia = lenis.scroll; } siMuoveva = siMuove; }
    if (y <= 0) return;
    if (!arrivato && y >= PARTE) { arrivato = true; siMuoveva = true; if (vivo) arrivo.play(); }
    if (ora) O.libero = true;      
    
    
    if (ora) blocchi.forEach((sv, i) => { if (entrati.has(sv)) return; if (sv.getBoundingClientRect().top < H * .85) { entrati.add(sv); tempi[i] && tempi[i].play(); } });
    
    if (vivo) linee.forEach(l => { const t = l.getBoundingClientRect().top, h = l.offsetHeight; l.style.transform = "scaleY(" + stringi((punta - t) / h, 0, 1).toFixed(4) + ")"; });
    
    media.forEach(m => { const r = m.parentNode.getBoundingClientRect(); if (r.bottom > -40 && r.top < H + 40) m.style.translate = "0 " + ((stringi((H - r.top) / (H + r.height), 0, 1) * 2 - 1) * 8.5).toFixed(2) + "%"; });
  };
})();
