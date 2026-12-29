



(function () {
  const FRASE = ["Il primo contatto online della tua azienda è il *sito* *web*...", "Noi facciamo in modo che non sia l'*ultimo*."], vivo = !!window.gsap && !(window.mk && window.mk.fermo);
  const lettere = t => [...t].map(l => '<span class="fr__l">' + l + "</span>").join(""), parola = p => '<span class="fr__p">' + p.split("*").map((t, i) => !t ? "" : i % 2 ? "<b>" + lettere(t) + "</b>" : lettere(t)).join("") + "</span>";
  const html = '<section class="fr" id="frase" aria-label="Chi siamo"><p class="solo-voce">' + FRASE.join(" ").replace(/\*/g, "") + '</p><div class="fr__corpo" aria-hidden="true"><p class="fr__frase">' + FRASE.map(r => '<span class="fr__r">' + r.split(" ").map(parola).join(" ") + "</span>").join(" ") + "</p></div></section>";
  
  function monta(sez, arrivo) { if (!vivo) return; const caso = i => { const q = Math.sin(i * 127.1 + 3.7) * 43758.5453; return q - Math.floor(q); }, grasse = sez.querySelectorAll("b"), peso = { v: 400 }, pesa = () => grasse.forEach(b => { b.style.fontWeight = Math.round(peso.v); }); pesa();
    sez.querySelectorAll(".fr__r").forEach((r, k) => { const L = r.querySelectorAll(".fr__l"); L.forEach((l, i) => { const n = i + k * 70, quando = .45 + k * .5 + i / L.length * .95 + caso(n) * .22; gsap.set(l, { y: innerHeight * (.09 + caso(n + 9) * .2), rotation: (caso(n + 5) - .5) * 38, opacity: 0 });
      arrivo.to(l, { y: 0, rotation: 0, duration: 1.7, ease: "power4.out" }, quando).to(l, { opacity: 1, duration: .8, ease: "power1.out" }, quando); }); });
    arrivo.to(peso, { v: 700, duration: 1.1, ease: "power2.inOut", onUpdate: pesa }, 2.5).timeScale(1.3); }
  window.mkFrase = { html, monta };
})();
