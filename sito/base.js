


window.mk = { $: (s, r) => (r || document).querySelector(s), $$: (s, r) => [...(r || document).querySelectorAll(s)],
  fermo: matchMedia("(prefers-reduced-motion: reduce)").matches,
  sfocato: { autoAlpha: 0, y: 14, filter: "blur(8px)" }, chiaro: { autoAlpha: 1, y: 0, filter: "blur(0px)", ease: "power3.out", clearProps: "filter" },
  aperto: new Promise(fatto => { addEventListener("mk:aperto", fatto, { once: true }); setTimeout(fatto, 20000); }) };
