




(function () {
  const C = window.mkCerniera, M = window.mkMosso, mk = window.mk; if (!C || !M || !C.oltre || !C.oltre.ogni) return;
  const O = C.oltre, vivo = !!window.gsap && !(mk && mk.fermo), ENTRA = .13, POSTA = "hello@mkstudio.works", o = '<i class="riga riga--o"></i>';
  const X = (...q) => q.map(n => '<i class="croce fondo__x' + n + '" aria-hidden="true"><svg viewBox="0 0 9 9"><rect x="4" y="0" width="1" height="4" rx=".22"/><rect x="4" y="5" width="1" height="4" rx=".22"/><rect x="0" y="4" width="4" height="1" rx=".22"/><rect x="5" y="4" width="4" height="1" rx=".22"/></svg></i>').join("");
  const freccia = d => '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="' + d + '"/></svg>', DX = "M1 6h10M6.5 1.5 11 6l-4.5 4.5", SU = "M6 11V1M1.5 5.5 6 1l4.5 4.5", FUORI = "M2 10 10 2M3.5 2H10v6.5";
  const su = s => '<span class="rg"><span>' + s + "</span></span>", parola = t => su('<span class="fondo__v"><span>' + t + '</span><span aria-hidden="true">' + t + "</span></span>");
  const voce = (dove, t, posto, d) => '<a class="fondo__c fondo__voce' + (d ? " fondo__su" : "") + '" href="' + dove + '" style="grid-area:' + posto + '">' + o + parola(t) + freccia(d || DX) + "</a>", legale = (n, L) => '<div class="fondo__c fondo__legale" style="grid-column:' + n + '">' + L.map(su).join("") + "</div>";
  const e = document.createElement("footer"); e.className = "fondo"; e.id = "contatti"; e.innerHTML = '<i class="riga riga--v fondo__mezzo"></i>' +
    '<div class="fondo__c fondo__posta">' + o + X(0, 2) + '<a href="mailto:' + POSTA + '">' + parola(POSTA) + "</a></div>" +
    [["#servizi", "Servizi"], ["#lavori", "Lavori"], ["#noi", "Su di noi"], ["#dopo", "Galleria"]].map((v, i) => voce(v[0], v[1], (3 + i) + " / 1")).join("") +
    '<div class="fondo__c fondo__dove">' + o + "<div>" + su("Italia, lavoriamo") + su("in tutto il mondo") + "</div></div>" + voce("#top", "Torna su", "6 / 2", SU) +
    '<i class="fondo__spigoli" style="position:relative;grid-area:3 / 1 / 4 / 3;pointer-events:none">' + X(0, 1, 2) + "</i>" +
    '<a class="fondo__c fondo__cta" href="mailto:' + POSTA + '?subject=Nuovo%20progetto">' + parola("Inizia un progetto") + freccia(FUORI) + "</a>" +
    '<i class="fondo__spigoli" style="position:relative;grid-area:8 / 1 / 9 / 3;pointer-events:none">' + o + X(0, 1, 2) + "</i>" +
    legale(1, ["&copy; 2026 MKSTUDIO <span style=\"white-space:nowrap\">di Raul Luinetti</span>", "P.IVA 03061040188"]) + legale(2, ["MacBook 3D, CC BY 4.0:", "Adreamyouvehadbefore", "Casa 3D, CC BY 4.0:", "Modern Apartment, Visthétique"]); document.body.appendChild(e);
  e.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener("click", x => { x.preventDefault(); window.mkVai && mkVai(a.getAttribute("href")); }));
  const st = M.stato, $$ = s => e.querySelectorAll(s), posa = () => { const q = e.getBoundingClientRect(); st.lineaX = q.left; st.lineaX2 = Math.round(q.right) - 1; if (st.linea) M.disegna(); }; posa(); addEventListener("resize", posa);

  let dentro = false, tl = null;
  if (vivo) { let ultima = 0; tl = gsap.timeline({ paused: true, onUpdate: () => { if (st.linea + st.linea2 !== ultima) { ultima = st.linea + st.linea2; M.disegna(); } }, onReverseComplete: () => { e.style.visibility = "hidden"; } })
    .fromTo(st, { linea: 0 }, { linea: 1, duration: 1.7, ease: "power3.inOut" }, 0).fromTo(st, { linea2: 0 }, { linea2: 1, duration: 1.7, ease: "power3.inOut" }, .14)
    .fromTo($$(".riga--o"), { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "power3.inOut", stagger: .07 }, .5).fromTo($$(".fondo__mezzo"), { scaleY: 0 }, { scaleY: 1, duration: 1.4, ease: "power3.inOut" }, .85)
    .fromTo($$(".croce svg"), { scale: 0, rotation: -90, transformOrigin: "50% 50%" }, { scale: 1, rotation: 0, duration: .9, ease: "expo.out", stagger: .07 }, 1.15)
    .fromTo($$(".fondo__cta"), { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power3.inOut" }, .95)
    .fromTo($$(".rg > span"), { yPercent: 150 }, { yPercent: 0, duration: 1.1, ease: "power3.out", stagger: .05 }, 1.15); }
  const prima = O.ogni; O.ogni = function (ms, y) { prima(ms, y); const va = C.S.t2, si = O.fine && (dentro ? !(va > .03 && y > .015) : y < ENTRA && va < .08); if (si === dentro) return; dentro = si; e.classList.toggle("vivo", si); if (si) { e.style.visibility = "visible"; posa(); }
    if (!vivo) { st.linea = st.linea2 = si ? 1 : 0; M.disegna(); if (!si) e.style.visibility = "hidden"; } else if (si) tl.timeScale(1).play(); else tl.timeScale(7).reverse(); };
})();
