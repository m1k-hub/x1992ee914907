




(function () {
  const C = window.mkCerniera, sez = document.getElementById("srv"), dentro = sez && sez.querySelector(".srv__dentro"); if (!C || !C.oltre || !C.oltre.muovi || !dentro) return;
  const O = C.oltre, arrivati = () => C.S.y >= .999; porta = v => O.scorri ? O.scorri(v) : O.muovi(v - O.meta); let giro = 0;
  const cima = e => e.getBoundingClientRect().top - dentro.getBoundingClientRect().top;
  function vai(id) { cancelAnimationFrame(giro); O.tieni = false;
    
    if (id === "#contatti" && O.coda) { if (O.fine) return; if (arrivati()) porta(O.max); else { C.porta(1); O.tieni = true; O.vai(O.schermi); window.mkGalleria && mkGalleria.subito(); }
      const poi = () => { if (!arrivati() || O.p * innerHeight < O.max - 3) { giro = requestAnimationFrame(poi); return; } C.esci(); O.tieni = false; }; return poi(); }
    if (O.fine) { const e = id === "#top" ? null : dentro.querySelector(id), meta = e ? cima(e) : 0; O.vai((id === "#servizi" && O.fermata ? O.fermata() : meta) / innerHeight); C.rientra();
      const poi = () => { if (O.fine) { giro = requestAnimationFrame(poi); return; } if (e) porta(meta); else C.porta(0); }; return poi(); } if (id === "#top") { if (O.meta > .5) porta(0); const su = () => { if (O.p * innerHeight < 2) return C.porta(0); giro = requestAnimationFrame(su); }; return su(); }
    const dove = dentro.querySelector(id === "#srv" ? "#frase" : id) || (id === "#servizi" && dentro.querySelector("#frase")); if (!dove) return;      
    if (!arrivati()) C.porta(1);
    const poi = () => { if (!arrivati()) { giro = requestAnimationFrame(poi); return; } porta(cima(dove)); }; poi(); }
  window.mkVai = vai;
  document.querySelectorAll('.menu__voce[href^="#"]').forEach(a => a.addEventListener("click", e => { e.preventDefault(); vai(a.getAttribute("href")); }));
  
  let tasti = false; addEventListener("keydown", e => { if (e.key === "Tab") tasti = true; }, true); addEventListener("pointerdown", () => { tasti = false; }, true);
  sez.addEventListener("focusin", e => { if (!tasti) return; const piede = e.target.closest(".piede");
    if (!arrivati()) { O.vai(0); vai(piede ? "#contatti" : e.target.closest(".gl") ? "#dopo" : e.target.closest(".sv1") ? "#lavori" : "#srv"); return; }
    const r = e.target.getBoundingClientRect(); O.vai(sez.scrollTop / innerHeight); if (r.top < 90 || r.bottom > innerHeight - 40) porta(cima(piede || e.target.closest(".sv1") || e.target)); });
})();
