










(function () {
  window.mkScattaFoglio = function (sez, dentro, processore) {      
    const tela = document.createElement("canvas"), c = tela.getContext("2d", processore ? { willReadFrequently: true } : undefined), rng = document.createRange();
    const opa = el => { let o = 1; for (let e = el; e && e !== sez; e = e.parentElement) o *= +getComputedStyle(e).opacity; return o; };      
    const taglio = el => { const s = getComputedStyle(el).clipPath, m = /inset\(([-\d.]+)%(?:\s+([-\d.]+)%)?(?:\s+([-\d.]+)%)?(?:\s+([-\d.]+)%)?/.exec(s);
      if (!m) return [0, 0, 0, 0]; const a = +m[1], b = m[2] != null ? +m[2] : a, d = m[3] != null ? +m[3] : a, e = m[4] != null ? +m[4] : b; return [a, b, d, e]; };
    
    let P = null, chiave = "";
    function cerca() { const su = dentro.getBoundingClientRect().top, posto = el => { const b = ((el.closest(".rg") || el).parentNode || el).getBoundingClientRect(); return [b.top - su, b.bottom - su]; }, pr = getComputedStyle(dentro, "::before");
      const giro = document.createTreeWalker(dentro, NodeFilter.SHOW_TEXT), testi = []; let nodo;
      while ((nodo = giro.nextNode())) { const testo = nodo.nodeValue; if (!testo.trim() || nodo.parentElement.closest(".solo-voce")) continue; const el = nodo.parentElement, cs = getComputedStyle(el), parole = [], re = /\S+/g, maiuscole = cs.textTransform === "uppercase"; let p;
        while ((p = re.exec(testo))) parole.push([p.index, p.index + p[0].length, maiuscole ? p[0].toUpperCase() : p[0]]);
        testi.push({ el, nodo, parole, fessura: el.closest(".rg"), font: cs.fontStyle + " " + cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily, spazio: cs.letterSpacing === "normal" ? "0px" : cs.letterSpacing, colore: cs.color, posto: posto(el) }); }
      const lista = q => Array.from(dentro.querySelectorAll(q), el => ({ el, posto: posto(el) }));
      P = { velo: pr.display !== "none", T: parseFloat(pr.top) || 0, L: parseFloat(pr.left), R: parseFloat(pr.right), testi, righe: lista(".riga").map(o => (o.colore = getComputedStyle(o.el).backgroundColor, o)), foto: lista(".sv-video"), croci: lista("svg").map(o => (o.colore = getComputedStyle(o.el).color, o)) }; }
    addEventListener("resize", () => { chiave = ""; }); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { chiave = ""; });
    return function scatta() {
      const k0 = innerWidth + "x" + innerHeight + "x" + dentro.children.length + "x" + dentro.scrollHeight;      
      if (k0 !== chiave) { chiave = k0; cerca(); }
      const dpr = Math.min(devicePixelRatio || 1, 2), W = innerWidth, H = innerHeight, w = Math.round(W * dpr), h = Math.round(H * dpr);
      if (tela.width !== w || tela.height !== h) { tela.width = w; tela.height = h; }
      c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1;
      const vede = r => r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < H && r.right > 0 && r.left < W;
      
      const r = dentro.getBoundingClientRect(), L = r.left + P.L, R = r.right - P.R, vicino = o => o.posto[1] + r.top > -300 && o.posto[0] + r.top < H + 300;
      
      if (P.velo && R > L && r.top + P.T < H) { const cima = r.top + P.T, g = c.createLinearGradient(0, cima, 0, r.bottom), n = Math.min(.5, 260 / (r.height - P.T)), col = a => "rgba(214,220,228," + a + ")";
        g.addColorStop(0, col(0)); g.addColorStop(n, col(.045)); g.addColorStop(1 - n, col(.045)); g.addColorStop(1, col(0)); c.fillStyle = g; c.fillRect(L, Math.max(cima, -10), R - L, Math.min(r.bottom, H + 10) - Math.max(cima, -10)); }
      
      P.righe.forEach(z => { if (!vicino(z)) return; const l = z.el, b = l.getBoundingClientRect(); if (!vede(b)) return; const o = opa(l); if (o < .01) return; c.globalAlpha = o; c.fillStyle = z.colore; c.fillRect(b.left, b.top, b.width, b.height); });
      
      sez.querySelectorAll(".srv__filo").forEach(l => { const q = l._g; if (!q) return; const b = l.getBoundingClientRect(), lungo = q[3] - q[0], g = c.createLinearGradient(0, q[0], 0, q[3]), col = a => "rgba(75,79,87," + a + ")", posa = x => Math.min(1, Math.max(0, (x - q[0]) / lungo));
        g.addColorStop(0, col(0)); g.addColorStop(posa(q[1]), col(q[4])); g.addColorStop(posa(q[2]), col(q[4])); g.addColorStop(1, col(0)); c.globalAlpha = 1; c.fillStyle = g; c.fillRect(b.left, Math.max(0, q[0]), b.width, Math.min(H, q[3]) - Math.max(0, q[0])); });
      
      P.foto.forEach(z => { if (!vicino(z)) return; const box = z.el, b = box.getBoundingClientRect(), o = opa(box); if (!vede(b) || o < .01) return;
        const [ts, td, tg, tsx] = taglio(box), cx = b.left + b.width * tsx / 100, cy = b.top + b.height * ts / 100, cw = b.width * (1 - (tsx + td) / 100), ch = b.height * (1 - (ts + tg) / 100); if (cw <= 0 || ch <= 0) return;
        const m = box.querySelector("canvas") || box.querySelector("img, video"), mr = m && m.getBoundingClientRect(), nw = m && (m.naturalWidth || m.videoWidth || m.width), nh = m && (m.naturalHeight || m.videoHeight || m.height);
        c.save(); c.beginPath(); c.rect(cx, cy, cw, ch); c.clip(); c.globalAlpha = o;
        if (m && nw && nh && (m.tagName !== "VIDEO" || m.readyState >= 2)) { const k = Math.max(mr.width / nw, mr.height / nh), dw = nw * k, dh = nh * k; c.drawImage(m.pronta || m, mr.left + (mr.width - dw) / 2, mr.top + (mr.height - dh) / 2, dw, dh); }
        const bo = getComputedStyle(box, "::after"); if (bo.content !== "none") { c.strokeStyle = bo.borderTopColor; c.lineWidth = 1; c.strokeRect(b.left + .5, b.top + .5, b.width - 1, b.height - 1); } c.restore(); });
      
      
      P.croci.forEach(z => { if (!vicino(z)) return; const s = z.el, b = s.getBoundingClientRect(); if (!vede(b)) return; const o = opa(s); if (o < .01) return; const m = s.style.transform && window.gsap ? [+gsap.getProperty(s, "scaleX"), +gsap.getProperty(s, "rotation")] : [1, 0], k = s.clientWidth * m[0] / 9; if (k <= 0) return;
        c.save(); c.globalAlpha = o; c.fillStyle = z.colore; c.translate(b.left + b.width / 2, b.top + b.height / 2); c.rotate(m[1] * Math.PI / 180); [[4, 0, 1, 4], [4, 5, 1, 4], [0, 4, 4, 1], [5, 4, 4, 1]].forEach(([x, y, a, d]) => c.fillRect((x - 4.5) * k, (y - 4.5) * k, a * k, d * k)); c.restore(); });
      
      P.testi.forEach(z => { if (!vicino(z)) return; const o = opa(z.el); if (o < .01) return; const fr = z.fessura && z.fessura.getBoundingClientRect();
        c.font = z.font; c.letterSpacing = z.spazio; c.fillStyle = z.colore; c.globalAlpha = o; if (z.alto === undefined) z.alto = c.measureText("H").fontBoundingBoxAscent;
        z.parole.forEach(([da, a, parola]) => { rng.setStart(z.nodo, da); rng.setEnd(z.nodo, a); const b = rng.getClientRects()[0]; if (!b || !vede(b)) return;
          if (fr) { c.save(); c.beginPath(); c.rect(fr.left, fr.top, fr.width, fr.height); c.clip(); }
          c.fillText(parola, b.left, b.top + z.alto); if (fr) c.restore(); }); });
      c.globalAlpha = 1; c.letterSpacing = "0px";
      return tela;
    };
  };
})();
