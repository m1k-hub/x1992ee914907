







(function () {
  const C = window.mkCerniera; if (!C) return;
  const O = C.oltre || { max: 0, p: 0 }, tutto = () => 1 + (O.schermi || 0) + (O.coda || 0);      
  const dove = () => O.fine ? 2 + (O.schermi || 0) - C.S.y : C.S.y + (O.p || 0);      
  const el = document.createElement("div"); el.className = "barra"; el.setAttribute("aria-hidden", "true");
  el.innerHTML = '<i class="barra__binario"></i><div class="barra__pollice"><span></span></div>'; document.body.appendChild(el);
  const pollice = el.querySelector(".barra__pollice"); let corsa = 0, ultimo = -1;
  const posa = () => { requestAnimationFrame(posa); const y = Math.min(1, Math.max(0, dove() / tutto())); if (y === ultimo) return; ultimo = y; pollice.style.transform = "translate3d(0, " + (y * corsa).toFixed(2) + "px, 0)"; };
  const misura = () => { const binario = el.clientHeight, alta = Math.max(56, binario / (tutto() + 1)); corsa = binario - alta; pollice.style.height = alta.toFixed(2) + "px"; el.toggleAttribute("data-serve", true); ultimo = -1; };

  
  let presa = false, da = 0, partenza = 0;
  pollice.addEventListener("pointerdown", e => { if (e.button !== 0) return; presa = true; da = e.clientY; partenza = dove(); C.tieni(true); el.setAttribute("data-presa", ""); e.preventDefault(); });
  addEventListener("pointermove", e => { if (presa && corsa > 0) C.porta(partenza + (e.clientY - da) / corsa * tutto()); });
  const lascia = () => { if (presa) { presa = false; C.tieni(false); el.removeAttribute("data-presa"); } };
  addEventListener("pointerup", lascia); addEventListener("pointercancel", lascia);

  addEventListener("resize", misura); misura(); setTimeout(misura, 600); addEventListener("load", misura); requestAnimationFrame(posa);      
})();
