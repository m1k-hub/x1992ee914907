





(function () {
  const C = window.mkCerniera, mk = window.mk, sez = document.getElementById("srv"), dentro = sez && sez.querySelector(".srv__dentro");
  if (!C || !C.oltre || !dentro || !C.oltre.ogni) return;
  const O = C.oltre, vivo = !!window.gsap && !(mk && mk.fermo), $ = (s, d) => (d || document).querySelector(s), $$ = (s, d) => Array.from((d || document).querySelectorAll(s)), stringi = (x, a, b) => Math.min(b, Math.max(a, x));
  const X = '<svg viewBox="0 0 9 9" aria-hidden="true"><rect x="4" y="0" width="1" height="4" rx=".22"/><rect x="4" y="5" width="1" height="4" rx=".22"/><rect x="0" y="4" width="4" height="1" rx=".22"/><rect x="5" y="4" width="4" height="1" rx=".22"/></svg>';
  const F = '<i class="piede__freccia"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1 6h10M6.5 1.5 11 6l-4.5 4.5"/></svg></i><i class="riga riga--o"></i>';
  const voce = (href, testo, tipo) => '<li><a class="piede__voce' + (tipo ? " piede__voce--" + tipo : "") + '" href="' + href + '"><span class="piede__parola"><span>' + testo + '</span><span aria-hidden="true">' + testo + "</span></span>" + F + "</a></li>";
  const croci = (dove, cols) => cols.map(c => '<i class="croce piede__x piede__x--' + dove + " piede__" + c + '">' + X + "</i>").join("");
  const POSTA = "hello@mkstudio.works";

  const piede = document.createElement("footer"); piede.className = "piede"; piede.id = "contatti";
  piede.innerHTML = '<i class="riga riga--v piede__c0"></i><i class="riga riga--v piede__c1"></i><i class="riga riga--v piede__c2"></i><i class="riga riga--v piede__c3"></i>' +
    '<i class="riga riga--o piede__o piede__o--su"></i><i class="riga riga--o piede__o piede__o--capo"></i><i class="riga riga--o piede__o piede__o--giu"></i>' +
    croci("su", ["c0", "c1", "c2", "c3"]) + croci("giu", ["c0", "c1", "c2", "c3"]) +
    '<div class="piede__capo"><p class="piede__etichetta" data-entra><i class="croce">' + X + '</i><span>Contatti</span></p><p class="piede__nota" data-entra>Il sito</p><p class="piede__nota" data-entra>Scrivici</p></div>' +
    '<div class="piede__corpo"><h2 class="piede__frase">' + ["Hai un progetto?", "Scrivici:", "lo costruiamo", "insieme."].map(r => '<span class="rg"><span>' + r + "</span></span>").join("") + "</h2>" +
    '<ul class="piede__voci">' + voce("#servizi", "Servizi") + voce("#lavori", "Lavori") + voce("#noi", "Su di noi") + "</ul>" +
    '<ul class="piede__voci">' + voce("mailto:" + POSTA, POSTA, "fuori") + voce("mailto:" + POSTA + "?subject=Nuovo%20progetto", "Inizia un progetto", "fuori") + voce("#top", "Torna su", "su") + "</ul></div>" +
    '<div class="piede__fondo"><p class="piede__legale" data-entra><span>&copy; 2026 MKSTUDIO di Raul Luinetti</span><span>P.IVA 03061040188</span><span>Italia, lavoriamo in tutto il mondo</span><span>MacBook 3D: Adreamyouvehadbefore, CC BY 4.0</span><span>Casa 3D: Modern Apartment di Visthétique, CC BY 4.0</span></p>' +
    '<p class="piede__ora"><small data-entra>Milano, adesso</small><b aria-hidden="true"><span class="rg"><span class="piede__cifre">00:00:00</span></span></b></p></div>';
  dentro.appendChild(piede);

  
  const ora = $(".piede__ora", piede), cifre = $(".piede__cifre", piede), orologio = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Rome", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
  const adesso = () => orologio.format(new Date()), solo = t => [...t].filter(c => c !== ":");
  let mostrata = adesso();
  cifre.innerHTML = [...mostrata].map(c => c === ":" ? '<i class="pc pc--p">:</i>' : '<i class="pc pc--n"><span>' + c + "</span></i>").join("");
  const posti = $$(".pc--n", cifre);
  function adatta() { const sonda = document.createElement("span"); sonda.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap;letter-spacing:0"; cifre.append(sonda);
    const corpo = parseFloat(getComputedStyle(sonda).fontSize) || 100; let larga = 0; for (let d = 0; d < 10; d++) { sonda.textContent = d; larga = Math.max(larga, sonda.getBoundingClientRect().width); }
    sonda.textContent = ":"; const punti = sonda.getBoundingClientRect().width; cifre.removeChild(sonda); if (!larga) return;
    const c = larga / corpo, p = punti / corpo, stile = getComputedStyle(ora), spazio = ora.clientWidth - parseFloat(stile.paddingLeft) - parseFloat(stile.paddingRight), stretto = matchMedia("(max-width: 760px)").matches;
    const STRINGE = .065, cs = c - STRINGE, ps = p + .02;
    piede.style.setProperty("--cifra", cs.toFixed(4) + "em"); piede.style.setProperty("--punti", ps.toFixed(4) + "em");
    piede.style.setProperty("--ora", Math.floor(Math.min(spazio / (6 * cs + 2 * ps + STRINGE), stretto ? 999 : innerHeight * .3, 400)) + "px"); }
  adatta(); addEventListener("resize", adatta); if (document.fonts && document.fonts.ready) document.fonts.ready.then(adatta);
  const scrivi = () => { mostrata = adesso(); const v = solo(mostrata); posti.forEach((p, i) => { p.innerHTML = "<span>" + v[i] + "</span>"; }); };
  const togli = e => { if (e.parentNode) e.parentNode.removeChild(e); };
  function scatta() { const t = adesso(); if (t === mostrata) return; const v = solo(t), w = solo(mostrata); mostrata = t;
    posti.forEach((p, i) => { if (v[i] === w[i]) return; const esce = p.lastElementChild, entra = document.createElement("span"); entra.textContent = v[i]; p.append(entra);
      if (!vivo) return togli(esce);
      gsap.fromTo(entra, { yPercent: 125 }, { yPercent: 0, duration: .7, ease: "power3.out" }); gsap.to(esce, { yPercent: -125, duration: .7, ease: "power3.out", onComplete: () => togli(esce) }); }); }
  let giro = 0; const gira = () => { scatta(); giro = setTimeout(gira, 1000 - Date.now() % 1000 + 15); };
  const parti = () => { if (giro) return; scrivi(); gira(); }, fermati = () => { clearTimeout(giro); giro = 0; };

  
  
  let torna = false;
  $$('.piede__voce[href^="#"]', piede).forEach(a => a.addEventListener("click", e => { e.preventDefault(); if (!O.muovi) return;
    const dove = a.getAttribute("href") === "#top" ? null : $(a.getAttribute("href") === "#srv" ? ".sv-testa" : a.getAttribute("href"), dentro) || $("#frase", dentro); const H = innerHeight;
    const meta = dove ? dove.getBoundingClientRect().top - sez.getBoundingClientRect().top + O.p * H : 0; torna = !dove; O.muovi(meta - O.meta); }));

  
  const bordi = $$(":scope > .piede__c0, :scope > .piede__c3", piede), o = $$(":scope > .riga--o", piede), v = $$(":scope > .piede__c1, :scope > .piede__c2", piede), x = $$(".piede__x svg", piede),
    frase = $$(".piede__frase .rg > span", piede), voci = $$(".piede__voci li", piede), piccole = $$("[data-entra]", piede);
  let tl = null, entrato = false, aperto = false;
  if (vivo) { gsap.set(o, { scaleX: 0 }); gsap.set(v, { scaleY: 0 }); gsap.set(x, { scale: 0, rotation: -90, transformOrigin: "50% 50%" }); gsap.set(frase, { yPercent: 160 }); gsap.set(cifre, { yPercent: 110 });
    gsap.set([...voci, ...piccole], { opacity: 0, y: 14 });      
    tl = gsap.timeline({ paused: true })
      .to(o, { scaleX: 1, duration: 1.7, ease: "power3.inOut", stagger: .14 }, 0)
      .to(v, { scaleY: 1, duration: 1.9, ease: "power3.inOut", stagger: .1 }, .1)
      .to(x, { scale: 1, rotation: 0, duration: .9, ease: "expo.out", stagger: .06 }, .7)
      .to(frase, { yPercent: 0, duration: 1.3, ease: "power3.out", stagger: .11 }, .5)
      .to(piccole, { opacity: 1, y: 0, duration: 1.1, ease: "power3.out", stagger: .07 }, .6)
      .to(voci, { opacity: 1, y: 0, duration: 1.1, ease: "power3.out", stagger: .08 }, .8)
      .to(cifre, { yPercent: 0, duration: 1.5, ease: "power3.out" }, 1.1); }

  const prima = O.ogni;
  O.ogni = function (t, y) { prima(t, y);
    const davanti = y >= .999; if (davanti !== aperto) { aperto = davanti; piede.classList.toggle("aperto", davanti); }
    if (y <= 0) { fermati(); return; }
    const H = innerHeight, cima = piede.getBoundingClientRect().top;
    
    bordi.forEach(l => { const a = l.getBoundingClientRect().top; l.style.transform = "scaleY(" + stringi((H * 1.35 - a) / l.offsetHeight, 0, 1).toFixed(4) + ")"; });
    if (davanti && cima < H * 1.25) parti(); else fermati();
    if (torna && O.meta < .5 && O.p * H < 2) { torna = false; C.porta(0); }
    if (!davanti) return;
    if (!entrato && cima < H * .85) { entrato = true; if (tl) tl.play(); }
  };
})();
