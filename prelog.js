








(function () {
  const M = window.mkMosso, prelog = document.getElementById("prelog"), $ = s => prelog.querySelector(s);
  
  
  
  const STRETTO = Math.min(1, innerWidth / innerHeight * .8 / (2 * .232 * 1.28));
  
  
  
  
  const LARGA = 645, MAT = [["neve", "neve", 1045, 1679, 725, 809], ["sapone", "sapone", 1201, 1539, 745, 790], ["ceralacca", "ceralacca", 1116, 1609, 733, 798], ["pietra", "pietra", 1083, 1638, 729, 802], ["muschio", "muschio", 813, 1919, 695, 842], ["cacao", "cacao", 1053, 1668, 723, 804], ["pelle", "pelle", 1126, 1579, 734, 794], ["pelliccia", "pelliccia", 1088, 1619, 747, 817]];      
  
  
  
  const MASCHERA = { file: "foto/maschera-vuota.webp", cx: .5005, cy: .413, ingr: 1, zx: .232, zy: .12, tondo: .75 };      
  
  
  const VICINA = 1.34 * STRETTO, avvicina = z => { const f = M.FOTO.maschera; f.ingr = z; f.zx = MASCHERA.zx * z; f.zy = MASCHERA.zy * z; };
  
  const GIRO = [0, 1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 2, 1, 0], PASSO = .27;
  const RX = .232 * 1.28 * STRETTO, RY = .05 * 1.28 * STRETTO;         

  const misure = () => { const S = M && M.stato; prelog.style.setProperty("--bx", ((S ? S.rx : RX) * innerHeight).toFixed(1) + "px"); prelog.style.setProperty("--by", ((S ? S.ry : RY) * innerHeight).toFixed(1) + "px"); };
  
  function hero() { prelog.hidden = true; document.documentElement.classList.add("aperto"); dispatchEvent(new Event("mk:aperto"));      
   
    if (!M) return;      
    const S = M.stato; S.fuori = mac() ? "mac" : "maschera"; S.dentro = null; S.quanto = 0; S.bianco = 0; S.mF = Object.assign({}, S.mD); M.disegna();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) M.vivi(true); }      
  if (!M) { hero(); return; }
  const S = M.stato; S.rx = RX; S.ry = RY; misure(); addEventListener("resize", misure);
  const senza = !window.gsap || matchMedia("(prefers-reduced-motion: reduce)").matches || new URLSearchParams(location.search).get("prelog") === "no";      
  const foto = senza ? [] : MAT.map(([, nome, x0, x1, y0, y1]) => M.carica(nome, { file: "foto/materiali/" + nome + ".webp", cx: (x0 + x1) / 2 / 2720, cy: (y0 + y1) / 2 / 1530, ingr: LARGA / (x1 - x0) * STRETTO, zx: .232 * STRETTO, zy: .05 * STRETTO, tondo: .2 }));
  foto.push(M.motore, M.carica("maschera", MASCHERA));
  
  
  
  const mac = () => M.FOTO.mac && M.FOTO.mac.pronta;
  foto.push(new Promise(fatto => { if (window.mkMacPronto || window.mkMacNiente) return fatto(); addEventListener("mk:mac-pronto", fatto, { once: true }); addEventListener("mk:mac-niente", fatto, { once: true }); setTimeout(fatto, 12000); }));
  if (senza) { Promise.all(foto).then(hero, hero); return; }
  
  
  
  window.mkFilmDa = 2.07; const ultima = MAT[GIRO[GIRO.length - 1]][1], tiro = import("./prelog-tiro.js").then(async t => await t.raccogli(M.FOTO[ultima]) ? t : null).catch(() => null); let unito = null;

  const fili = { o: prelog.querySelectorAll(".filo--o"), v: prelog.querySelectorAll(".filo--v"), mani: prelog.querySelectorAll(".mano") }, scritte = prelog.querySelectorAll(".pt span");
  const due = n => String(n).padStart(2, "0"), tre = n => String(n).padStart(3, "0");
  function mostra(i) { const m = MAT[GIRO[i]]; S.fuori = m[1]; M.disegna();
    $("#pt-nome").textContent = m[0]; $("#pt-indice").textContent = due(GIRO[i] + 1) + " / " + due(MAT.length); $("#pt-conta").textContent = tre(Math.round(i / (GIRO.length - 1) * 100)); }

  
  
  
  const curva = nome => { const f = gsap.parseEase(nome), n = 60; return window.CSS && CSS.supports("transition-timing-function", "linear(0, 1)") ? "linear(" + Array.from({ length: n + 1 }, (_, i) => f(i / n).toFixed(5)).join(",") + ")" : nome === "expo.out" ? "cubic-bezier(.16, 1, .3, 1)" : "cubic-bezier(.87, 0, .13, 1)"; };
  const anima = (e, da, a, dura, parte, c) => { const n = e.animate([{ transform: da }, { transform: a }], { duration: dura * 1000, delay: parte * 1000, easing: c, fill: "both" }); return n.finished.then(() => { e.style.transform = a; e.style.willChange = "auto"; n.cancel(); }); };
  const IO = curva("expo.inOut"), OUT = curva("expo.out");
  
  
  
  const prove = document.createElement("div"); prove.className = "prove"; prove.innerHTML = "<i></i><i></i><i></i>"; prove.setAttribute("aria-hidden", "true"); document.body.append(prove);
  const calmo = new Promise(fatto => { const nato = performance.now(); let prima = nato, buoni = 0; const guarda = ora => { buoni = ora - prima < 26 ? buoni + 1 : 0; prima = ora; if (buoni >= 3 || ora - nato > 900) { prove.remove(); fatto(); } else requestAnimationFrame(guarda); }; requestAnimationFrame(guarda); });
  const traccia = calmo.then(() => Promise.all([...Array.from(fili.o, (e, i) => anima(e, "scaleX(0)", "scaleX(1)", 1.25, .15 + i * .12, IO)), ...Array.from(fili.v, (e, i) => anima(e, "scaleY(0)", "scaleY(1)", 1.25, .3 + i * .12, IO)),
    ...Array.from(fili.mani, (e, i) => anima(e, "rotate(-90deg) scale(0)", "rotate(0deg) scale(1)", .8, 1.15 + i * .04, OUT))]));

  
  
  async function prova() { const lenzuolo = document.createElement("div"), fot = () => new Promise(r => { requestAnimationFrame(() => r()); setTimeout(r, 200); }); lenzuolo.className = "lenzuolo"; document.body.append(lenzuolo); await fot();
    const via = (window.mkProve || []).map(f => { try { return f(); } catch (e) { return null; } }); for (let i = 0; i < 4; i++) await fot();
    via.forEach(f => f && f()); await fot(); const t = await tiro; if (t) await t.prepara(ultima).then(() => { unito = t; }, () => {}); await fot(); lenzuolo.remove(); }

  
  Promise.all(foto.concat(traccia)).then(() => window.mkCerniera && window.mkCerniera.pronta).then(prova).then(() => {
    const T = GIRO.length * PASSO, tl = gsap.timeline(unito ? {} : { onComplete: hero });
    GIRO.forEach((_, i) => tl.call(mostra, [i], i * PASSO));
    
    tl.to(S, { bianco: 0, duration: .85, ease: "power2.out", onUpdate: M.disegna }, 0)
      .to(prelog, { color: "#fff", duration: .6, ease: "power1.out" }, .1)
      .to(scritte, { y: 0, duration: .8, ease: "expo.out", stagger: .07 }, .35);
    
    if (unito) { tl.call(() => { unito.parti(() => { document.documentElement.classList.add("aperto"); dispatchEvent(new Event("mk:aperto")); }, () => { prelog.hidden = true; M.vivi(true); }); [...fili.o, ...fili.v, ...fili.mani].forEach(e => { e.style.visibility = "hidden"; }); }, null, T)
      .to(scritte, { y: "-115%", duration: .5, ease: "expo.in", stagger: .03 }, T + .02); return; }
    
    const zoom = { z: VICINA };
    
    
    
    tl.call(() => { if (mac()) { S.vedi = 0; S.sale = 0; S.dentro = "mac"; gsap.to(S, { sale: 1, duration: .7, ease: "power3.out", onUpdate: M.disegna }); window.mkMac && window.mkMac.entra(.3); } else { avvicina(VICINA); S.dentro = "maschera"; } }, null, T)
      .to(S, { quanto: 1, duration: .4, ease: "power2.inOut", onUpdate: M.disegna }, T)
      .to(scritte, { y: "-115%", duration: .55, ease: "expo.in", stagger: .04 }, T + .15);
    
    tl.to(S, { rx: innerWidth / innerHeight / 2 + .03, ry: .53, duration: 1.5, ease: "expo.inOut", onUpdate: () => { misure(); M.disegna(); } }, T + .85)
      .to(zoom, { z: 1, duration: 1.5, ease: "expo.inOut", onUpdate: () => { if (!mac()) avvicina(zoom.z); } }, T + .85)
      .to(fili.mani, { opacity: 0, duration: .4, ease: "power1.out" }, T + 1.1);
  });
})();
