

export function creaLista(nomi) {
  const el = document.createElement("div"), N = nomi.length; el.className = "vg-lista"; el.setAttribute("aria-hidden", "true"); el.innerHTML = '<div class="vg-lista__rullo">' + nomi.map((t, i) => '<div class="vg-voce"><span class="vg-voce__n">0' + (i + 1) + '</span><span class="vg-voce__t">' + t + "</span></div>").join("") + "</div>";
  const voci = [...el.querySelectorAll(".vg-voce")], PASSO = 17 * Math.PI / 180, stato = { giro: -2.6, luce: 0 }; let c = false, prima = "";
  const liscio = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  return { el, luce: () => stato.luce, passo(v, si, vivo) {
      if (si !== c) { c = si; if (!vivo) Object.assign(stato, { giro: 0, luce: si ? 1 : 0 }); else { gsap.killTweensOf(stato); if (si) { if (stato.luce < .02) stato.giro = v < 1 ? -2.6 : 0; gsap.to(stato, { giro: 0, duration: 1.7, ease: "power3.out" }); gsap.to(stato, { luce: 1, duration: .8, ease: "power2.out" }); } else gsap.to(stato, { luce: 0, duration: .5, ease: "power2.in" }); } }
      const x = Math.min(N, Math.max(1, v)) - 1, posto = Math.floor(x) + liscio(.3, .7, x - Math.floor(x)) + stato.giro, chiave = posto.toFixed(4) + stato.luce.toFixed(3) + innerHeight; if (chiave === prima) return; prima = chiave;
      const R = (innerWidth < 900 ? 46 : Math.min(innerHeight * .05, innerWidth * .029)) / Math.sin(PASSO); el.style.visibility = stato.luce > .003 ? "visible" : "hidden";      
      voci.forEach((o, i) => { let d = ((i - posto) % N + N) % N; if (d > N / 2) d -= N; const a = d * PASSO, l = Math.abs(d), luce = l < 1 ? 1 - .58 * l : Math.max(0, .42 - (l - 1) * .215); o.style.opacity = (luce * stato.luce).toFixed(3); o.style.transform = "translateY(" + (Math.sin(a) * R).toFixed(2) + "px) translateY(-50%) rotateX(" + (-a * 57.3 * .95).toFixed(2) + "deg)"; }); } };
}
