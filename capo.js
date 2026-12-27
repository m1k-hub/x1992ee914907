






(function () {
  const H = document.documentElement; if (H.dataset.stile !== "4" || !window.mk) return;
  const { $, $$, fermo } = window.mk, tasto = $("#tasto-menu"), menu = $("#menu"), logo = $(".capo__logo .logo"), buio = $(".menu__buio"), telaio = $(".menu__telaio"), dentro = $(".menu__dentro");
  const croci = $$(".menu__croce svg"), righe = $$(".menu__voci li, .menu__piede > *"), vivo = window.gsap && !fermo;

  
  const st = { p: 0, giro: 0 }; let aperto = false, tl = null;
  function misure() { const r = tasto.getBoundingClientRect(), m = innerWidth - r.right;
    const w1 = Math.min(innerWidth - 2 * m, Math.max(360, Math.min(540, innerWidth * .31)));
    
    
    return { w0: r.width, h0: r.height, w1, h1: innerHeight - 2 * m, rientra: innerWidth - m - w1 < m + logo.offsetWidth + 24 ? parseFloat(getComputedStyle(dentro).paddingLeft) || 0 : 0 }; }
  function metti() { const q = misure(), w = q.w0 + (q.w1 - q.w0) * st.p, h = q.h0 + (q.h1 - q.h0) * st.p, s = menu.style; H.style.setProperty("--logo-dentro", (q.rientra * st.p).toFixed(2) + "px");
    H.style.setProperty("--tasto-w", q.w0.toFixed(1) + "px"); s.setProperty("--w", w.toFixed(1) + "px"); s.setProperty("--h", h.toFixed(1) + "px"); s.setProperty("--wf", q.w1 + "px"); s.setProperty("--hf", q.h1 + "px"); s.setProperty("--p", st.p.toFixed(3));
    croci.forEach((c, i) => { c.style.transform = "rotate(" + (st.giro * (i % 2 ? -1 : 1)).toFixed(1) + "deg)"; }); }
  metti(); addEventListener("resize", metti); if (document.fonts && document.fonts.ready) document.fonts.ready.then(metti);

  
  window.mk.aperto.then(() => { metti();
    if (versione) versione.classList.add("c-e");
    if (!vivo) { [logo, tasto, telaio, $(".capo__sfuma i")].forEach(e => { e.style.visibility = "visible"; }); return; }
    
    
    gsap.fromTo(logo, window.mk.sfocato, { ...window.mk.chiaro, duration: 1.2, delay: 1.3 });
    gsap.fromTo(".capo__sfuma i", { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4, ease: "power2.out", delay: .1 });
    gsap.fromTo([tasto, telaio], { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.1, ease: "power2.out", delay: 1.45 });
    if (versione) gsap.fromTo(versione, { opacity: 0 }, { opacity: 1, duration: 1.1, ease: "power2.out", delay: 1.6, clearProps: "opacity" });
  });

  
  
  const versione = $("#tasto-versione"), nera = H.dataset.fondo === "nero";
  if (versione) { versione.addEventListener("click", () => { if (versione.dataset.va) return; versione.dataset.va = "1"; versione.classList.add("cambia");
      try { sessionStorage.setItem("mk-su", String(Math.round(scrollY))); } catch (e) {}
      const q = new URLSearchParams(location.search); q.set("prelog", "no"); const vai = () => { location.href = (nera ? "/" : "/nero") + "?" + q; };
      if (!vivo) return vai();
      const velo = document.createElement("i"); velo.className = "cambio-velo"; velo.style.background = nera ? "#fff" : "#040404"; document.body.append(velo);
      gsap.to(velo, { opacity: 1, duration: .6, ease: "power2.inOut", delay: .25, onComplete: vai }); });
    let su = null; try { su = sessionStorage.getItem("mk-su"); sessionStorage.removeItem("mk-su"); } catch (e) {}
    if (su > 0) window.mk.aperto.then(() => { const torna = () => { window.ScrollTrigger && ScrollTrigger.refresh(); window.mkLenis ? window.mkLenis.scrollTo(+su, { immediate: true, force: true }) : scrollTo(0, +su); }; torna(); setTimeout(torna, 400); setTimeout(torna, 1200); }); }
  function stato(su) { aperto = su; H.classList.toggle("menu-aperto", su); tasto.setAttribute("aria-expanded", su); menu.setAttribute("aria-hidden", !su);
    tasto.firstElementChild.children[0].setAttribute("aria-hidden", su); tasto.firstElementChild.children[1].setAttribute("aria-hidden", !su);
    if (window.mkLenis) su || H.classList.contains("passo-su") ? window.mkLenis.stop() : window.mkLenis.start(); }      
  const sfuma = $(".capo__sfuma"), luce = () => { const v = 1 - (+gsap.getProperty(buio, "opacity") || 0); sfuma.style.setProperty("--mk-menu", (v * v).toFixed(4)); logo.style.setProperty("--velo", (1 - v).toFixed(4)); };      
  function apri() {
    stato(true);
    if (!vivo) { st.p = 1; metti(); dentro.style.visibility = "visible"; buio.style.opacity = 1; $(".capo__sfuma").style.setProperty("--mk-menu", 0); logo.style.setProperty("--velo", 1); return; }
    if (tl) tl.kill();
    gsap.set(righe, { autoAlpha: 0, filter: "blur(7px)" });
    tl = gsap.timeline({ onReverseComplete: () => { gsap.set(dentro, { visibility: "hidden" }); st.p = 0; metti(); sfuma.style.setProperty("--mk-menu", 1); logo.style.setProperty("--velo", 0); } })
      .set(dentro, { visibility: "visible" }, 0)
      
      
      
      
      .to(buio, { opacity: 1, duration: 1.05, ease: "power2.inOut", onUpdate: luce }, 0)
      .to(st, { p: 1, giro: 90, duration: 1.1, ease: "expo.inOut", onUpdate: metti }, 0)
      .to(righe, { autoAlpha: 1, filter: "blur(0px)", duration: 1, ease: "power2.out", stagger: .085 }, .5);
  }
  function chiudi() {
    stato(false);
    if (!vivo || !tl) { st.p = 0; metti(); dentro.style.visibility = "hidden"; buio.style.opacity = 0; $(".capo__sfuma").style.setProperty("--mk-menu", 1); logo.style.setProperty("--velo", 0); return; }
    tl.timeScale(1.5).reverse();
  }
  
  
  window.mk.menuSubito = () => { if (!aperto) return; stato(false); if (tl) tl.pause(0); dentro.style.visibility = "hidden"; st.p = 0; metti(); buio.style.opacity = 0; sfuma.style.setProperty("--mk-menu", 1);
    if (vivo) gsap.to(logo, { "--velo": 0, duration: .3, ease: "power2.out" }); else logo.style.setProperty("--velo", 0); };
  tasto.addEventListener("click", () => { if (aperto) chiudi(); else apri(); });
  buio.addEventListener("click", chiudi);
  $$(".menu__voce").forEach(a => a.addEventListener("click", () => { if (window.mkPasso && window.mkPasso.prende(a)) return; chiudi(); }));      
  addEventListener("keydown", e => { if (e.key === "Escape" && aperto) { chiudi(); tasto.focus(); } });
})();
