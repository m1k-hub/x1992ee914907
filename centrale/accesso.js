




(function () {
  const C = window.mkCerniera, sez = document.getElementById("srv"), dentro = sez && sez.querySelector(".srv__dentro"); if (!C || !C.oltre || !C.oltre.muovi || !dentro) return;
  const O = C.oltre, arrivati = () => C.S.y >= .999; let giro = 0;
  const cima = e => e.getBoundingClientRect().top - dentro.getBoundingClientRect().top;
  function vai(id) { cancelAnimationFrame(giro); if (id === "#top") { if (O.meta > .5) O.muovi(-O.meta); const su = () => { if (O.p * innerHeight < 2) return C.porta(0); giro = requestAnimationFrame(su); }; return su(); }
    const dove = dentro.querySelector(id === "#srv" ? "#servizi" : id); if (!dove) return; if (!arrivati()) C.porta(1);
    const poi = () => { if (!arrivati()) { giro = requestAnimationFrame(poi); return; } O.muovi(cima(dove) - O.meta); }; poi(); }
  window.mkVai = vai;
  document.querySelectorAll('.menu__voce[href^="#"]').forEach(a => a.addEventListener("click", e => { e.preventDefault(); vai(a.getAttribute("href")); }));
  
  let tasti = false; addEventListener("keydown", e => { if (e.key === "Tab") tasti = true; }, true); addEventListener("pointerdown", () => { tasti = false; }, true);
  sez.addEventListener("focusin", e => { if (!tasti) return; const piede = e.target.closest(".piede");
    if (!arrivati()) { O.vai(0); vai(piede ? "#contatti" : e.target.closest(".sv1") ? "#lavori" : "#srv"); return; }
    const r = e.target.getBoundingClientRect(); O.vai(sez.scrollTop / innerHeight); if (r.top < 90 || r.bottom > innerHeight - 40) O.muovi(cima(piede || e.target.closest(".sv1") || e.target) - O.meta); });
})();
