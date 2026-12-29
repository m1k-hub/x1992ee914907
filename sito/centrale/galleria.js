


(function () {
  const C = window.mkCerniera, mk = window.mk, dentro = document.querySelector("#srv .srv__dentro"), dopo = document.getElementById("dopo"); if (!C || !C.oltre || !C.oltre.ogni || !dentro || !dopo) return;
  const O = C.oltre, vivo = !!window.gsap && !(mk && mk.fermo), stringi = (x, a, b) => Math.min(b, Math.max(a, x));
  const X = '<svg viewBox="0 0 9 9" aria-hidden="true"><rect x="4" y="0" width="1" height="4" rx=".22"/><rect x="4" y="5" width="1" height="4" rx=".22"/><rect x="0" y="4" width="4" height="1" rx=".22"/><rect x="5" y="4" width="4" height="1" rx=".22"/></svg>';
  
  const FOTO = [
    { t: "Libretto dello studio", f: "libretto", x: .3, passo: .03, m: [1600, 1104] }, { t: "Casa in tasca", f: "tavolo", x: .45, passo: -.05, m: [1600, 1104] },
    { t: "Appartamento in 3D", f: "casa", video: "galleria-casa", larga: 1, passo: .015, m: [1600, 1104] },
    { t: "Marchio nel muschio", f: "muschio", x: .5, passo: -.05, m: [2067, 1530] }, { t: "Cartellone in strada", f: "cartellone", x: .12, passo: .03, m: [2400, 1656] },
    { t: "Telefono in movimento", f: "telefono", x: .5, passo: .03, m: [2400, 1656] }, { t: "Sapone inciso", f: "sapone", x: .5, passo: -.05, m: [1632, 1285] },
    { t: "Muschio, neve e pelle", f: "cubi", larga: 1, passo: .015, m: [1862, 1324] },
    { t: "Busta con ceralacca", f: "ceralacca", x: .5, passo: -.045, m: [1632, 1285] }, { t: "Salotto a schermo", f: "monitor", x: .3, passo: .03, m: [1920, 1324] },
    { t: "Tavola del marchio", f: "marchio", video: "galleria-marchio", larga: 1, passo: .02, m: [1600, 1000] }, { t: "Marchio nella pietra", f: "pietra", x: .5, passo: -.05, m: [1632, 1285] } ];
  const su = s => '<span class="rg"><span>' + s + "</span></span>";
  const gl = document.createElement("div"); gl.className = "gl"; dopo.setAttribute("aria-label", "Galleria");
  gl.innerHTML = '<h2 class="gl__insegna">' + su("Galleria") + '</h2><div class="gl__griglia">' + FOTO.map((s, k) => '<button type="button" class="gl__b gl__b--' + (k + 1) + (s.larga ? " gl__b--larga" : "") + '" aria-label="' + s.t + ', apri in grande"><span class="gl__t">' + su(s.t) + '</span><span class="gl__foto sv-video"><span class="sv-corsa">' +
    (s.video ? '<video muted loop playsinline preload="none" poster="foto/galleria/' + s.f + '.webp" data-video="video/' + s.video + '.mp4"></video>' : '<img alt="" decoding="async" style="object-position:' + (s.x == null ? 50 : s.x * 100) + '% 50%">') + "</span></span></button>").join("") + "</div>"; dopo.appendChild(gl);

  
  const B = [...gl.querySelectorAll(".gl__b")].map((el, k) => ({ el, s: FOTO[k], corsa: el.querySelector(".sv-corsa"), foto: el.querySelector(".gl__foto"), img: el.querySelector("img"), film: el.querySelector("video"), nome: el.querySelector(".rg > span"), centro: 0, alto: 0, entrato: false, gira: false }));
  const file = (s, W) => "foto/galleria/" + s.f + (W <= 1000 ? "-1000" : "") + ".webp", riposo = ms => new Promise(r => setTimeout(r, ms));
  async function prepara(b) { const m = b.corsa, d = Math.min(devicePixelRatio || 1, 2), W = Math.round(m.offsetWidth * d), H = Math.round(m.offsetHeight * d); if (!b.img || !W || !H || (b.fatta && b.fatta.width === W && b.fatta.height === H)) return;
    const intera = await createImageBitmap(await (await fetch(file(b.s, Math.max(W, H * b.s.m[0] / b.s.m[1])))).blob()), k = Math.max(W / intera.width, H / intera.height), w = W / k, h = H / k, x = b.s.x == null ? .5 : b.s.x;
    const giusta = await createImageBitmap(intera, (intera.width - w) * x, (intera.height - h) / 2, w, h, { resizeWidth: W, resizeHeight: H, resizeQuality: "high" }); intera.close();
    const t = document.createElement("canvas"); t.width = W; t.height = H; t.setAttribute("aria-hidden", "true"); t.getContext("bitmaprenderer").transferFromImageBitmap(giusta); if (b.fatta) b.fatta.remove(); b.fatta = t; m.appendChild(t); b.img.style.visibility = "hidden"; }
  const normale = b => { if (b.img && !b.fatta && !b.img.src) b.img.src = file(b.s, 2000); };      
  let giro = 0; async function tutte() { const io = ++giro; B.forEach(b => { if (b.film) new Image().src = b.film.poster; }); for (const b of B) { if (io !== giro) return; try { await prepara(b); } catch (e) { normale(b); } await riposo(90); } }
  const quando = async () => { for (let i = 0; i < 60 && !(window.mkViaggio && mkViaggio.pronto()); i++) await riposo(250); await riposo(300); tutte(); }; if (mk && mk.aperto) mk.aperto.then(quando); else quando();
  const posti = () => { const cima = dentro.getBoundingClientRect().top; B.forEach(b => { let y = 0; for (let e = b.el; e && e !== dentro; e = e.offsetParent) y += e.offsetTop; b.centro = y + b.el.offsetHeight / 2; b.alto = b.el.offsetHeight; }); return cima; }; posti();
  let attesa; addEventListener("resize", () => { posti(); clearTimeout(attesa); attesa = setTimeout(tutte, 500); }); if (document.fonts) document.fonts.ready.then(posti);

  
  const insegna = gl.querySelector(".gl__insegna .rg > span"); let i1 = !vivo;
  if (vivo) { gsap.set(insegna, { yPercent: 160 }); B.forEach(b => { gsap.set(b.nome, { yPercent: 160 }); gsap.set(b.foto, { clipPath: "inset(0% 0% 100% 0%)" }); }); }
  function entra(b) { b.entrato = true; normale(b); if (!vivo) return; gsap.to(b.foto, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "power3.inOut" }); gsap.to(b.nome, { yPercent: 0, duration: 1.2, ease: "power3.out", delay: .3 }); }

  window.mkGalleria = { subito() { i1 = true; if (vivo) gsap.set(insegna, { yPercent: 0 }); B.forEach(b => { b.entrato = true; normale(b); if (b.film && !b.film.src) { b.film.src = b.film.dataset.video; b.film.load(); } if (vivo) { gsap.set(b.foto, { clipPath: "inset(0% 0% 0% 0%)" }); gsap.set(b.nome, { yPercent: 0 }); } }); } };      
  const prima = O.ogni; O.ogni = function (ms, y) { prima(ms, y); const dentro1 = y >= .999; if (!dentro1 && !O.fine && !O.tieni) return; const H = innerHeight, r = dopo.getBoundingClientRect(); if (r.top > H * 1.1) { B.forEach(b => { if (b.gira) { b.gira = false; b.film.pause(); } }); return; }
    if (!i1 && dentro1 && r.top < H * .38) { i1 = true; gsap.to(insegna, { yPercent: 0, duration: 1.3, ease: "power3.out", delay: .1 }); }
    const libero = r.top < H * .02 || !window.mkViaggio || !O.galassia, cima = dentro.getBoundingClientRect().top, k = innerWidth > 900 ? 1 : .4;
    B.forEach(b => { const c = b.centro + cima - H / 2, vicino = Math.abs(c) < H * .75 + b.alto; if (vicino) { b.el.style.translate = "0 " + (-c * b.s.passo * k).toFixed(2) + "px"; const f = b.foto.getBoundingClientRect(); if (f.bottom > -40 && f.top < H + 40) b.corsa.style.translate = "0 " + ((stringi((H - f.top) / (H + f.height), 0, 1) * 2 - 1) * 8.5).toFixed(2) + "%";
        if (!b.entrato && dentro1 && libero && f.top < H * .88) entra(b); }
      if (b.film) { if (vicino && !b.film.src) { b.film.src = b.film.dataset.video; b.film.load(); } const gira = vivo && dentro1 && b.entrato && vicino && !aperta; if (gira !== b.gira) { b.gira = gira; if (gira) b.film.play().catch(() => {}); else b.film.pause(); } } }); };

  
  let aperta = null, scatola, mossa = null; const gv = document.createElement("div"); gv.className = "gv"; gv.setAttribute("role", "dialog"); gv.setAttribute("aria-modal", "true"); gv.innerHTML = '<div class="gv__buio"></div><div class="gv__foto"></div><p class="gv__nome"></p><button type="button" class="gv__chiudi">Chiudi</button>'; document.body.appendChild(gv);
  const buio = gv.firstChild, quadro = gv.querySelector(".gv__foto"), nome = gv.querySelector(".gv__nome"), chiude = gv.querySelector(".gv__chiudi"), posa = r => ({ x: r.left, y: r.top, width: r.width, height: r.height });
  function grande(s) { const W = innerWidth, H = innerHeight, t = W > 900, mw = W * (t ? .8 : .92), mh = H * (t ? .8 : .66), k = Math.min(mw / s.m[0], mh / s.m[1]), w = s.m[0] * k, h = s.m[1] * k; return { x: (W - w) / 2, y: (H - h) / 2, width: w, height: h }; }
  function apri(b) { if (aperta) return; aperta = b; nome.textContent = b.s.t; gv.setAttribute("aria-label", b.s.t); let e; if (b.film) { e = document.createElement("video"); Object.assign(e, { muted: true, loop: true, playsInline: true, poster: b.film.poster, src: b.film.dataset.video }); e.currentTime = b.film.currentTime; if (vivo) e.play().catch(() => {}); } else { e = new Image(); e.alt = b.s.t; e.src = file(b.s, innerWidth > 900 ? 2000 : 1000); e.style.objectPosition = (b.s.x == null ? .5 : b.s.x) * 100 + "% 50%"; }
    scatola = e; const pronta = b.film ? Promise.resolve() : e.decode().catch(() => {}); pronta.then(() => { if (aperta !== b) return; quadro.replaceChildren(e); gv.style.visibility = "visible"; chiude.focus({ preventScroll: true }); if (!vivo) { Object.assign(buio.style, { opacity: .96 }); [nome, chiude].forEach(z => { z.style.opacity = 1; }); const g = grande(b.s); Object.assign(quadro.style, { left: g.x + "px", top: g.y + "px", width: g.width + "px", height: g.height + "px" }); return; }
      if (mossa) mossa.kill(); gsap.set(quadro, posa(b.foto.getBoundingClientRect())); b.foto.style.visibility = "hidden"; mossa = gsap.timeline().to(buio, { opacity: .96, duration: .9, ease: "power2.out" }, 0).to(quadro, { ...grande(b.s), duration: 1.15, ease: "power3.inOut" }, 0).to([nome, chiude], { opacity: 1, duration: .6 }, .75); }); }
  function chiudi() { const b = aperta; if (!b) return; const fine = () => { b.foto.style.visibility = ""; gv.style.visibility = "hidden"; quadro.replaceChildren(); aperta = null; b.el.focus({ preventScroll: true }); }; if (!vivo || gv.style.visibility !== "visible") return fine();
    if (mossa) mossa.kill(); mossa = gsap.timeline({ onComplete: fine }).to([nome, chiude], { opacity: 0, duration: .3 }, 0).to(quadro, { ...posa(b.foto.getBoundingClientRect()), duration: .95, ease: "power3.inOut" }, 0).to(buio, { opacity: 0, duration: .8, ease: "power2.inOut" }, .15); }
  B.forEach(b => b.el.addEventListener("click", () => apri(b))); gv.addEventListener("click", chiudi);
  ["wheel", "touchstart", "touchmove"].forEach(n => gv.addEventListener(n, e => { e.stopPropagation(); if (n !== "touchstart") e.preventDefault(); }, { passive: false }));      
  addEventListener("keydown", e => { if (!aperta) return; if (e.key === "Escape") { e.preventDefault(); chiudi(); } else if (e.key === "Tab") { e.preventDefault(); chiude.focus(); } else if (["ArrowUp", "ArrowDown", "PageUp", "PageDown"].includes(e.key) || (e.key === " " && e.target !== chiude)) { e.preventDefault(); } if (e.key !== "Enter" && e.key !== " ") e.stopImmediatePropagation(); }, true);
  addEventListener("resize", () => { if (aperta && vivo) gsap.set(quadro, grande(aperta.s)); });
})();
