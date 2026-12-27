






(function () {
  const C = window.mkCerniera, mk = window.mk, sez = document.getElementById("srv"), dentro = sez && sez.querySelector(".srv__dentro");
  if (!C || !C.oltre || !dentro || !C.oltre.ogni) return;
  const O = C.oltre, vivo = !!window.gsap && !(mk && mk.fermo), $$ = (s, d) => Array.from((d || document).querySelectorAll(s)), stringi = (x, a, b) => Math.min(b, Math.max(a, x));
  const X = '<svg viewBox="0 0 9 9" aria-hidden="true"><rect x="4" y="0" width="1" height="4" rx=".22"/><rect x="4" y="5" width="1" height="4" rx=".22"/><rect x="0" y="4" width="4" height="1" rx=".22"/><rect x="5" y="4" width="4" height="1" rx=".22"/></svg>';
  const RIGHE = [
    { frase: "Tre persone,<br>un solo studio.", testo: "Interfaccia, codice, movimento, video e 3D li facciamo noi, nella stessa stanza. Chi disegna il sito è anche chi lo costruisce: niente passaggi di mano." },
    { frase: "Pochi lavori<br>alla volta.", testo: "Prendiamo pochi progetti insieme, così ognuno ha il tempo che gli serve. Ti segue sempre la stessa persona, dalla prima chiamata al giorno in cui il sito va online." },
    { frase: "Su misura,<br>da zero.", testo: "Nessun modello comprato e ricolorato: ogni sito parte da un foglio bianco. Te lo consegniamo veloce, pronto per Google e facile da aggiornare da solo." } ];

  const sezione = document.createElement("section"); sezione.className = "nd"; sezione.id = "noi"; sezione.setAttribute("aria-label", "Su di noi");
  const croci = '<i class="croce nd__x" style="left:0">' + X + '</i><i class="croce nd__x" style="left:100%">' + X + '</i>';
  sezione.innerHTML = '<i class="riga riga--v nd-c0"></i><i class="riga riga--v nd-c3"></i>' +
    '<header class="nd__testa"><h2 class="nd__insegna"><span class="rg"><span>Su di noi</span></span></h2></header>' +
    RIGHE.map((r, k) => '<div class="nd__riga"><i class="riga riga--o"></i>' + croci +
      '<h3 class="nd__frase">' + r.frase.split("<br>").map(p => '<span class="rg"><span>' + p + '</span></span>').join("") + '</h3>' +
      '<p class="nd__testo"><small class="nd__n">0' + (k + 1) + '</small>' + r.testo + '</p></div>').join("") +
    '<div class="nd__chiusa" style="position:relative"><i class="riga riga--o nd__fine"></i>' + croci + '</div>';
  dentro.appendChild(sezione);

  const linee = $$(".nd > .riga--v", sezione), testa = sezione.querySelector(".nd__testa"), insegna = $$(".nd__insegna .rg > span", sezione);
  const blocchi = $$(".nd__riga, .nd__chiusa", sezione).map(b => ({ b, filo: b.querySelector(".riga--o"), x: $$(".nd__x svg", b), righe: $$(".nd__frase .rg > span", b), testo: b.querySelector(".nd__testo"), fatto: false }));
  let entrato = false;
  if (vivo) { gsap.set(insegna, { yPercent: 160 });
    blocchi.forEach(o => { gsap.set(o.filo, { scaleX: 0 }); gsap.set(o.x, { scale: 0, rotation: -90, transformOrigin: "50% 50%" });
      if (o.righe.length) gsap.set(o.righe, { yPercent: 130 }); if (o.testo) gsap.set(o.testo, { y: 26, autoAlpha: 0 }); }); }
  const entra = o => { o.fatto = true; if (!vivo) return;
    gsap.to(o.filo, { scaleX: 1, duration: 1.3, ease: "power3.inOut" });
    gsap.to(o.x, { scale: 1, rotation: 0, duration: .9, ease: "expo.out", delay: .1, stagger: .5 });
    if (o.righe.length) gsap.to(o.righe, { yPercent: 0, duration: 1.2, ease: "power3.out", stagger: .09, delay: .25 });
    if (o.testo) gsap.to(o.testo, { y: 0, autoAlpha: .9, duration: 1.3, ease: "power3.out", delay: .45 }); };

  const prima = O.ogni;
  O.ogni = function (t, y) { prima(t, y); if (y <= 0) return;
    const H = innerHeight;
    linee.forEach(l => { const a = l.getBoundingClientRect().top; l.style.transform = "scaleY(" + stringi((H * 1.35 - a) / l.offsetHeight, 0, 1).toFixed(4) + ")"; });
    if (y < .999) return;
    if (!entrato && testa.getBoundingClientRect().top < H * .85) { entrato = true; if (vivo) gsap.to(insegna, { yPercent: 0, duration: 1.3, ease: "power3.out", delay: .1 }); }
    blocchi.forEach(o => { if (!o.fatto && o.b.getBoundingClientRect().top < H * .85) entra(o); });
  };
})();
