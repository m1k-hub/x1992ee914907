





(function () {
  const VOCI = [["Web design", "UI / UX", "Direzione artistica", "Sviluppo", "3D & WebGL", "Movimento"], ["Identità", "Logo", "Animazione", "Video", "Su ogni schermo", "Velocità"]];      
  const X = '<svg viewBox="0 0 9 9"><rect x="4" y="0" width="1" height="4"/><rect x="4" y="5" width="1" height="4"/><rect x="0" y="4" width="4" height="1"/><rect x="5" y="4" width="4" height="1"/></svg>';
  const nastri = document.querySelectorAll(".scorre__nastro"), fermo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  
  
  
  
  
  
  
  
  
  
  window.mkNastri = { entra() { const M = window.mkMosso; if (M) M.stato.entraDa = performance.now() / 1000; } };
  function nellaTela() { const M = window.mkMosso, sc = document.querySelector(".scorre"); if (!M || !M.gl2 || !sc) return false;
    sc.style.display = ""; const fs = parseFloat(getComputedStyle(sc).fontSize), dpr = Math.min(devicePixelRatio || 1, 2), tele = [], periodi = [];
    const stile = x => { x.font = "400 " + fs + "px After, 'Arial Black', sans-serif"; x.letterSpacing = (-.035 * fs) + "px"; x.textBaseline = "alphabetic"; x.fillStyle = "#0a0a0a"; };
    
    const BORDO = getComputedStyle(document.documentElement).getPropertyValue("--bordo").trim() || "#7a2226";
    VOCI.forEach(voci => { const c = document.createElement("canvas"); let x = c.getContext("2d"); stile(x);
      const testi = voci.map(v => v.toUpperCase()), larghe = testi.map(t => x.measureText(t).width), m = x.measureText("MKH"), croce = .26 * fs, aria = .3 * fs;
      
      const prima = testi.map(t => [...t].map((_, k) => x.measureText(t.slice(0, k)).width)), lunga = testi.map((t, i) => [...t].map((_, k) => (k + 1 < t.length ? x.measureText(t.slice(0, k + 1)).width : larghe[i]) - prima[i][k]));
      const periodo = larghe.reduce((s, w) => s + w + croce + 2 * aria, 0), scala = Math.min(dpr, (Math.min(16000, M.gl.getParameter(M.gl.MAX_TEXTURE_SIZE)) - 2) / periodo);      
      c.width = Math.round(periodo * scala); c.height = Math.round(fs * scala); c.ctx = c.getContext("2d");
      Object.assign(c, { testi, larghe, prima, lunga, croce, aria, periodo, base: (fs - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 + m.fontBoundingBoxAscent });
      tele.push(c); periodi.push(periodo); });
    
    tele.forEach(c => { const x = c.ctx; x.setTransform(c.width / c.periodo, 0, 0, c.height / fs, 0, 0); stile(x); const q = c.croce / 9; let px = 0;
      c.testi.forEach((t, i) => { x.fillText(t, px, c.base); px += c.larghe[i] + c.aria; const cy = fs / 2 - c.croce / 2; x.fillStyle = BORDO;
        x.fillRect(px + 4 * q, cy, q, 4 * q); x.fillRect(px + 4 * q, cy + 5 * q, q, 4 * q); x.fillRect(px, cy + 4 * q, 4 * q, q); x.fillRect(px + 5 * q, cy + 4 * q, 4 * q, q); x.fillStyle = "#0a0a0a"; px += c.croce + c.aria; }); });
    
    
    const mappe = tele.map(c => { const k = c.width / c.periodo, inizi = []; let px = 0;
      c.testi.forEach((t, i) => { for (let j = 0; j < t.length; j++) inizi.push(px + c.prima[i][j]); px += c.larghe[i] + c.aria; inizi.push(px); px += c.croce + c.aria; });
      const m = document.createElement("canvas"); m.width = c.width; m.height = 1; const mx = m.getContext("2d"), dati = mx.createImageData(c.width, 1), d = dati.data;
      inizi.forEach((x0, n) => { const x1 = n + 1 < inizi.length ? inizi[n + 1] : c.periodo, v = x0 / c.periodo * 255, r = Math.floor(v), g = Math.round((v - r) * 255);
        for (let p = Math.round(x0 * k); p < Math.min(c.width, Math.round(x1 * k)); p++) { d[p * 4] = r; d[p * 4 + 1] = g; d[p * 4 + 2] = Math.min(255, Math.ceil((x1 - x0) / (2 * fs) * 255));        d[p * 4 + 3] = 255; } });
      mx.putImageData(dati, 0, 0); return m; });
    const fatto = M.nastri(tele, periodi, fs, mappe); if (fatto) sc.style.display = "none"; return fatto; }
  function riempi() { if (nellaTela()) return; nastri.forEach((n, i) => { const fila = VOCI[i].map(v => '<span class="scorre__voce">' + v.replace("&", "&amp;") + X + "</span>").join("");
      n.innerHTML = fila; const giri = Math.max(2, Math.ceil(innerWidth * 2 / Math.max(1, n.offsetWidth)) * 2); n.innerHTML = fila.repeat(giri);
      if (!window.gsap || fermo) return;
      gsap.killTweensOf(n); const meta = n.offsetWidth / 2, dura = meta / 55;
      gsap.fromTo(n, { x: i ? -meta : 0 }, { x: i ? 0 : -meta, duration: dura, ease: "none", repeat: -1 }); }); }
  if (nastri.length) { (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(riempi); let attesa; addEventListener("resize", () => { clearTimeout(attesa); attesa = setTimeout(riempi, 200); }); }
})();


(function () {
  const mk = window.mk, angoli = mk ? mk.$$(".angolo") : []; if (!angoli.length) return;
  mk.aperto.then(() => {
    if (!window.gsap || mk.fermo) { angoli.forEach(a => { a.style.visibility = "visible"; }); return; }
    gsap.set(".angolo .rg > span", { yPercent: 160 });
    
    
    const via = () => { gsap.set(angoli, { visibility: "visible" });
      angoli.forEach(a => gsap.to(a.querySelectorAll(".rg > span"), { yPercent: 0, duration: 1.3, ease: "power3.out", stagger: .11 })); };
    if (window.mkAngoliDopo) { if (window.mkAngoliVia) via(); else addEventListener("mk:angoli", via, { once: true }); }
    else gsap.delayedCall(1.05, () => { gsap.set(angoli, { visibility: "visible" });
      angoli.forEach((a, i) => gsap.to(a.querySelectorAll(".rg > span"), { yPercent: 0, duration: 1.3, ease: "power3.out", stagger: .11, delay: .1 + i * .22 })); });
  });
})();
(function () {
  const mk = window.mk, chi = mk && mk.$(".h4-chi"); if (!chi) return;
  mk.aperto.then(() => {
    if (!window.gsap || mk.fermo) { chi.style.visibility = "visible"; return; }
    gsap.set(".h4-frase .rg > span", { yPercent: 160 }); gsap.set(".h4-etichetta", mk.sfocato);
    gsap.delayedCall(1.05, () => { gsap.set(chi, { visibility: "visible" });
      gsap.to(".h4-etichetta", { ...mk.chiaro, duration: 1.1 });
      gsap.to(".h4-frase .rg > span", { yPercent: 0, duration: 1.3, ease: "power3.out", stagger: .11, delay: .1 }); });
  });
})();
