









(async function () {
  const M = window.mkMosso, mk = window.mk; if (!M || !M.gl2) return;
  const BASE = "lab/macbook/", niente = () => { window.mkMacNiente = true; dispatchEvent(new Event("mk:mac-niente")); };      
  
  
  
  
  let THREE, GLTFLoader, luci; try { [THREE, { GLTFLoader }, luci] = await Promise.all([import("three"), import("./" + BASE + "addons/loaders/GLTFLoader.js"),      
    window.DecompressionStream ? fetch(BASE + "luci-studio.bin").then(r => r.ok ? new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer() : null).catch(() => null) : null]); } catch (e) { return niente(); }
  const passo = lavoro => M.inFila(lavoro); await passo(() => {});

  
  
  
  
  
  
  const V = { acceso: 1, forza: .02, strisce: 1, echi: .4, zona: 1.5, morbido: .4, grana: .05, lato: 1, zx: .26, zy: .17, tondo: .75, zonaX: 0, zonaY: 0,
    schermo: "video", scala: .96, x: .62, y: .16, z: 1.2, az: .5498, el: .4451, incl: .08, gira: 8, gall: .03, vel: .03, luce: 1.15, amb: 1.2, lcd: 1 };      

  
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.setClearColor(0x000000, 0); renderer.debug.checkShaderErrors = false;
  const scena = new THREE.Scene(), camera = new THREE.PerspectiveCamera(24, 1, .05, 200);
  
  
  if (luci && luci.byteLength === 768 * 1024 * 8) { const t = new THREE.DataTexture(new Uint16Array(luci), 768, 1024, THREE.RGBAFormat, THREE.HalfFloatType, THREE.CubeUVReflectionMapping, THREE.ClampToEdgeWrapping, THREE.ClampToEdgeWrapping, THREE.LinearFilter, THREE.LinearFilter); t.needsUpdate = true; scena.environment = t; }
  else { const s = new THREE.Scene(); s.add(new THREE.Mesh(new THREE.BoxGeometry(60, 60, 60), new THREE.MeshBasicMaterial({ color: 0xbfbfbf, side: THREE.BackSide })));
    const pannello = (w, h, f, d) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color().setScalar(f), side: THREE.DoubleSide })); m.position.set(...d); m.lookAt(0, 0, 0); s.add(m); };
    pannello(11, 5, 2.2, [0, 16, -9]); pannello(1.4, 20, 9, [-15, 5, 2]); pannello(1.4, 20, 9, [15, 5, 2]); pannello(22, 1.4, 6, [0, 11, -18]); pannello(9, 4, 1.6, [0, 2, 20]);
    const pm = new THREE.PMREMGenerator(renderer); scena.environment = pm.fromScene(s, 0, .1, 200).texture; pm.dispose(); }
  await passo(() => {});
  const perno = new THREE.Group(), gruppo = new THREE.Group(); scena.add(perno); perno.add(gruppo);
  let vetro = null, lastra = null, angoli = null; const schermi = {}, immagini = new THREE.TextureLoader();
  
  
  
  
  
  
  let video = null, filmTrama = null; const COPERTINA = "video/schermo-hero-fermo.webp";
  function schermoVideo(usa) { if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video = document.createElement("video"); video.muted = true; video.loop = true; video.playsInline = true; video.setAttribute("playsinline", ""); video.preload = "auto";
    const t = new THREE.VideoTexture(video); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); filmTrama = t;      
    video.addEventListener("playing", () => { schermi.video = t; if (attesa) { video.pause(); video.currentTime = window.mkFilmDa || 0; } if (V.schermo === "video") usa(t); }, { once: true });
    video.src = "video/schermo-hero" + (Math.min(innerWidth, innerHeight) < 600 ? "-tel" : innerWidth * Math.min(devicePixelRatio || 1, 2) > 1700 ? "-2560" : "") + (video.canPlayType('video/mp4; codecs="av01.0.08M.08"') ? "-av1.mp4" : "-h264.mp4"); video.play().catch(() => { if (!schermi.video) immagini.load(COPERTINA, f => { f.flipY = false; f.colorSpace = THREE.SRGBColorSpace; f.anisotropy = renderer.capabilities.getMaxAnisotropy(); if (!schermi.video && V.schermo === "video") usa(f); }); }); }
  
  let attesa = window.mkFilmDa > 0;      
  let prestato = false;      
  function tieni() { if (!video || attesa || prestato) return; const via = M.stato.avanti > .999; if (via && !video.paused) video.pause(); else if (!via && video.paused && schermi.video) video.play().catch(() => {}); }
  function schermo(nome) { if (!vetro) return;
    
    if (nome.startsWith("mat:")) { const usa = t => { vetro.map = null; vetro.color.set(0x000000); vetro.emissive.set(0xffffff); vetro.emissiveMap = t; vetro.needsUpdate = true; };
      if (schermi[nome]) return usa(schermi[nome]);
      immagini.load("foto/materiali/" + nome.slice(4) + ".webp", t => { t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy();
        const vede = (2560 / 1765) / (2720 / 1530); t.repeat.set(vede, 1); t.offset.set((1 - vede) / 2, 0); renderer.initTexture(t); schermi[nome] = t; usa(t); }); return; }
    if (nome === "spento") { vetro.emissiveMap = null; vetro.emissive.set(0x000000); vetro.needsUpdate = true; return; }
    const usa = t => { vetro.map = null; vetro.color.set(0x000000); vetro.emissive.set(0xffffff); vetro.emissiveMap = t; vetro.needsUpdate = true; };
    if (schermi[nome]) return usa(schermi[nome]);
    if (nome === "video" && !video) schermoVideo(usa);
    immagini.load(nome === "video" ? (video ? "video/schermo-hero.webp" : COPERTINA) : BASE + "schermi/" + nome + ".webp", t => { t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); renderer.initTexture(t); if (schermi[nome]) return; if (nome !== "video") schermi[nome] = t; usa(t); }); }

  
  window.mkMac = { pronto: () => false };
  const gl = M.gl, F = M.FOTO.mac = { cx: .5, cy: .5, ingr: 1, zx: V.zx, zy: V.zy, tondo: V.tondo, zox: 0, zoy: 0, largo: 1, alto: 1, pronta: false, trama: gl.createTexture() };
  gl.bindTexture(gl.TEXTURE_2D, F.trama); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  
  
  function misuraVetro(o) { const P = o.geometry.attributes.position, U = o.geometry.attributes.uv, n = P.count, S = new Array(9).fill(0), T = [0, 1, 2].map(() => new THREE.Vector3()), p = new THREE.Vector3();
    let u0 = 9, u1 = -9, v0 = 9, v1 = -9;
    for (let i = 0; i < n; i++) { const r = [1, U.getX(i), U.getY(i)]; u0 = Math.min(u0, r[1]); u1 = Math.max(u1, r[1]); v0 = Math.min(v0, r[2]); v1 = Math.max(v1, r[2]); p.fromBufferAttribute(P, i);
      for (let a = 0; a < 3; a++) { T[a].addScaledVector(p, r[a]); for (let b = 0; b < 3; b++) S[a * 3 + b] += r[a] * r[b]; } }
    const I = new THREE.Matrix3().set(...S).invert().elements, col = a => new THREE.Vector3().addScaledVector(T[0], I[a]).addScaledVector(T[1], I[a + 3]).addScaledVector(T[2], I[a + 6]), O = col(0), A = col(1), B = col(2);
    return { c: O.addScaledVector(A, (u0 + u1) / 2).addScaledVector(B, (v0 + v1) / 2), x: A.multiplyScalar((u1 - u0) / 2), y: B.multiplyScalar(-(v1 - v0) / 2) }; }

  new GLTFLoader().load(BASE + "macbook.glb", async g => {
    const m = g.scene, massima = renderer.capabilities.getMaxAnisotropy();
    m.traverse(o => { if (!o.isMesh) return; const mat = o.material;
      ["map", "normalMap", "roughnessMap", "metalnessMap", "emissiveMap", "clearcoatNormalMap"].forEach(k => { if (mat[k]) { mat[k].anisotropy = massima; mat[k].needsUpdate = true; } });
      if (mat.name === "Display_XDR") { vetro = mat;
        
        mat.toneMapped = false;
        mat.onBeforeCompile = d => { d.fragmentShader = d.fragmentShader.replace("vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;", "vec3 outgoingLight = totalEmissiveRadiance;"); };
        if (!lastra || o.geometry.attributes.position.count > lastra.geometry.attributes.position.count) lastra = o; }
      if (mat.name === "Trackpad_Glass") { mat.roughness = .46; mat.clearcoatRoughness = .5; mat.clearcoat = .35; } });
    let b = new THREE.Box3().setFromObject(m); const l = b.getSize(new THREE.Vector3()); m.scale.multiplyScalar(1 / Math.max(l.x, l.z));
    b = new THREE.Box3().setFromObject(m); m.position.sub(b.getCenter(new THREE.Vector3())); gruppo.add(m); schermo(V.schermo); angoli = misuraVetro(lastra);
    
    
    
    
    const trame = new Set(); m.traverse(o => { if (o.isMesh) ["map", "normalMap", "roughnessMap", "metalnessMap", "emissiveMap", "clearcoatNormalMap", "aoMap"].forEach(k => { const t = o.material[k]; if (t && !t.isVideoTexture) trame.add(t); }); });
    for (const t of trame) await passo(() => renderer.initTexture(t));
    const prima = vetro.emissiveMap, compila = async t => { vetro.map = null; vetro.color.set(0x000000); vetro.emissive.set(0xffffff); vetro.emissiveMap = t; vetro.needsUpdate = true; await renderer.compileAsync(scena, camera); };
    if (filmTrama && !schermi.video) await compila(filmTrama); if (!schermi.video) await compila(vetro.emissiveMap === filmTrama ? prima || new THREE.Texture() : vetro.emissiveMap); else await compila(schermi.video);
    if (schermi.video) vetro.emissiveMap = schermi.video;
    pronto = true; document.documentElement.classList.add("col-mac"); if (aperto) metti();      
  }, undefined, niente);
  
  let pronto = false, aperto = document.documentElement.classList.contains("aperto");
  const metti = () => requestAnimationFrame(() => { if (!pronto) return; M.stato.fuori = "mac"; M.stato.mF = Object.assign({}, M.stato.mF, { forza: V.forza, strisce: V.strisce, echi: V.echi, zona: V.zona, morbido: V.morbido, grana: V.grana }); });
  addEventListener("mk:aperto", () => { aperto = true; metti(); });
  if (aperto) metti();

  
  
  
  
  
  
  
  
  window.mkAngoliDopo = true;      
  
  
  
  const E = { sotto: 1.25, giro: -.35, partita: false };
  const entra = (ritardo = 0) => { if (E.partita) return; E.partita = true; const sale = window.gsap && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (video && sale) { attesa = true; if (schermi.video) { video.pause(); video.currentTime = 0; } gsap.delayedCall(ritardo + 1.5, () => { attesa = false; video.currentTime = 0; video.play().catch(() => {}); }); }      
   
    if (!window.gsap || matchMedia("(prefers-reduced-motion: reduce)").matches) { E.sotto = 0; E.giro = 0; M.stato.vedi = 1; window.mkAngoliVia = true; dispatchEvent(new Event("mk:angoli")); return; }
    gsap.to(E, { sotto: 0, duration: 3, ease: "power2.out", delay: ritardo }); gsap.to(E, { giro: 0, duration: 3.4, ease: "power2.out", delay: ritardo });      
    
    
    gsap.delayedCall(ritardo + 1, () => { if (window.mkNastri) window.mkNastri.entra(); M.stato.vedi = 1; if (!M.stato.avanti) M.disegna(); });
    gsap.delayedCall(ritardo + 2, () => { window.mkAngoliVia = true; dispatchEvent(new Event("mk:angoli")); }); };
  addEventListener("mk:aperto", () => entra(), { once: true });
  
  
  
  const US = { u: 0, g: 0, guida: false };
  function indietro(C, X, Y, meta, tg) { const uno = new THREE.Quaternion(), su0 = v3().set(0, 1, 0), da = camera.position.clone().sub(C), lungo = da.length(), verso = v3().crossVectors(X, Y).normalize(), su = Y.clone().normalize(); da.normalize();
    const mira = (dir, alto) => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(dir, v3(), alto)), scarto = mira(da, su0).invert().multiply(camera.quaternion);      
    const dir = da.clone().applyQuaternion(uno.clone().slerp(new THREE.Quaternion().setFromUnitVectors(da, verso), US.g)), alto = su0.clone().lerp(su, US.g).normalize();
    camera.position.copy(C).addScaledVector(dir, Math.exp(Math.log(lungo) + (Math.log(meta / tg) - Math.log(lungo)) * US.u)); camera.quaternion.copy(mira(dir, alto)).multiply(uno.clone().slerp(scarto, 1 - US.g)); camera.updateMatrixWorld(); }
  const LONTANA = .5;      
  
  
  
  const TANTE = 90, FONDO = 14, forma3 = (() => { const g = [], q = (x, y, w, h) => { const r = new THREE.PlaneGeometry(w, h); r.translate(x, y, 0); g.push(r); }; q(0, .28, .055, .44); q(0, -.28, .055, .44); q(.28, 0, .44, .055); q(-.28, 0, .44, .055);
    const p = [], ix = []; g.forEach((r, n) => { p.push(...r.attributes.position.array); ix.push(...Array.from(r.index.array, i => i + n * 4)); }); const b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); b.setIndex(ix); return b; })();
  const croci = new THREE.InstancedMesh(forma3, new THREE.MeshBasicMaterial({ color: new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue("--bordo").trim() || "#7a2226"), transparent: true, opacity: 0, side: THREE.DoubleSide, toneMapped: false }), TANTE); croci.frustumCulled = false; croci.visible = false; scena.add(croci);
  const semi = Array.from({ length: TANTE }, (_, i) => { const r = k => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); }; return { a: r(1) * Math.PI * 2, r: .75 + r(2) * 2.6, z: r(3) * FONDO, s: .07 + r(4) * .1, g: r(5) * 3 }; });
  const posto = new THREE.Matrix4(), dove = new THREE.Vector3(), quanta = new THREE.Vector3(), gira3 = new THREE.Quaternion(), asse = new THREE.Vector3(0, 0, 1);
  function corri(y) { const N2 = window.mkEntrata, si = y && N2 ? N2.fra(.24, .38, y) * (1 - N2.fra(.8, .92, y)) : 0; croci.visible = si > .001; if (!croci.visible) return; croci.material.opacity = si;
    const strada = 26 * Math.pow(Math.max(0, y - .2), 1.5);      
    semi.forEach((c, i) => { const z = ((c.z - strada) % FONDO + FONDO) % FONDO; dove.set(Math.cos(c.a) * c.r, Math.sin(c.a) * c.r * .8, -z - .3); gira3.setFromAxisAngle(asse, c.g + y * 2); quanta.setScalar(c.s * Math.min(1, (FONDO - z) / 3)); posto.compose(dove, gira3, quanta); croci.setMatrixAt(i, posto); });
    croci.instanceMatrix.needsUpdate = true; croci.position.copy(camera.position); croci.quaternion.copy(camera.quaternion); croci.updateMatrixWorld(); }
  const FERMO = new THREE.Quaternion(), OMO = new THREE.Matrix3();
  const aiuto = new THREE.Vector3(), dpr = () => Math.min(devicePixelRatio || 1, 2); let prima = 0;
  const destra = () => Math.min(1, Math.max(.12, (innerWidth / innerHeight - .5) / 1.2)), GIU = .1, FOV = [24, 38, 62], ZV = 1.2, TEL = { x: .28, y: .19, z: 1.2 }, v3 = () => new THREE.Vector3();
  (function giro(t) { requestAnimationFrame(giro); tieni(); if (US.guida || !pronto || document.hidden || t - prima < 31 || M.stato.avanti) return; prima = t; posa(t, 0); if (!M.stato.avanti) M.disegna(); })(0);
  
  
  let L = 1;      
  function posa(t, y) { const N2 = window.mkEntrata, m = y && N2 ? N2.fra(0, .4, y) : 0, fuga = y && N2 ? N2.fra(.24, .56, y) : 0, z = y && N2 ? N2.fra(.5, .975, y) : 0;      
    const W = innerWidth, H = innerHeight, w = Math.round(W * dpr()), h = Math.round(H * dpr());
    if (renderer.domElement.width !== w || renderer.domElement.height !== h) { renderer.setPixelRatio(dpr()); renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix(); }
    const s = t / 1000 * V.vel, d = 3.4;
    const az = V.az * L; camera.position.set(Math.sin(az) * Math.cos(V.el) * d, Math.sin(V.el) * d, Math.cos(az) * Math.cos(V.el) * d); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
    
    const inPiedi = Math.min(1, Math.max(0, (1.1 - W / H) / .5));      
    
    const alza = L < 0 ? inPiedi : 0, vx = (V.x - TEL.x * inPiedi) * L, vy = V.y - TEL.y * inPiedi - .17 * alza,      
      vz = V.z - TEL.z * inPiedi;
    gruppo.scale.setScalar(V.scala * (1 - .2 * inPiedi) * (1 - .16 * alza));
    const dx = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0), dy = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1), quanto = 2 * d * Math.tan(THREE.MathUtils.degToRad(FOV[0] / 2));
    
    const dz = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 2), giusto = 1 - Math.min(vz, ZV) * quanto / d;
    
    const zoom = 1 + Math.max(0, vz - ZV) * quanto / d / giusto; dx.multiplyScalar(giusto / zoom); dy.multiplyScalar(giusto / zoom);
    perno.position.copy(dz.multiplyScalar(Math.min(vz, ZV) * quanto)).add(dx.multiplyScalar(vx * destra() * quanto)).add(dy.multiplyScalar(-(vy - .07 * inPiedi + E.sotto) * quanto + Math.sin(s * .9) * V.gall));
    gruppo.rotation.set(E.giro * .35, E.giro, 0);      
    perno.rotation.set(V.incl, Math.sin(s * .6) * V.gira * Math.PI / 180, Math.sin(s * .45) * .02);
    
    
    
    perno.position.multiplyScalar(1 - m); perno.quaternion.slerp(FERMO, m); if (m < 1) perno.rotation.setFromQuaternion(perno.quaternion);
    perno.updateMatrixWorld(true);
    const vedi = () => { const c = angoli.c.clone().applyMatrix4(lastra.matrixWorld); return [c, angoli.x.clone().add(angoli.c).applyMatrix4(lastra.matrixWorld).sub(c), angoli.y.clone().add(angoli.c).applyMatrix4(lastra.matrixWorld).sub(c)]; };
    const [C, X, Y] = vedi();
    const hx = X.length(), hy = Y.length(), forma = W / H, meta = forma >= hx / hy ? hy : hx / forma;      
    const fov = FOV[0] + (FOV[1] - FOV[0]) * fuga + (FOV[2] - FOV[1]) * z, tg = Math.tan(THREE.MathUtils.degToRad(fov / 2)), alto0 = meta / (d * Math.tan(THREE.MathUtils.degToRad(FOV[0] / 2))), alto = Math.pow(alto0 * Math.pow(LONTANA, fuga), 1 - z);      
    if (y) { const da = camera.position.clone().normalize(), verso = v3().crossVectors(X, Y).normalize(), giroQ = new THREE.Quaternion().setFromUnitVectors(da, verso), dir = da.applyQuaternion(new THREE.Quaternion().slerp(giroQ, m));
      const su = Y.clone().normalize(), guarda = C.clone().multiplyScalar(m).addScaledVector(su, GIU * Math.sin(Math.PI * m));      
      camera.up.set(0, 1, 0).lerp(su, m).normalize(); camera.position.copy(guarda).addScaledVector(dir, meta / (alto * tg)); camera.lookAt(guarda); }
    else camera.up.set(0, 1, 0);
    camera.zoom = 1 + (zoom - 1) * (1 - m);      
    camera.fov = fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld(); if (!y && US.u + US.g > 0) indietro(C, X, Y, Math.min(hy, hx / forma) / 1.012, tg);
    
    
    
    corri(y);
    
    
    { const VP = new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).elements, a = X.clone().multiplyScalar(2 * meta * forma / hx), b = Y.clone().multiplyScalar(2 * meta / hy), o = C.clone().addScaledVector(a, -.5).addScaledVector(b, -.5);
      const r = (p, w, i) => VP[i] * p.x + VP[i + 4] * p.y + VP[i + 8] * p.z + VP[i + 12] * w;
      OMO.set(r(a, 0, 0), r(b, 0, 0), r(o, 1, 0), r(a, 0, 1), r(b, 0, 1), r(o, 1, 1), r(a, 0, 3), r(b, 0, 3), r(o, 1, 3)).invert();
      window.mkMac.vetro = { omo: OMO.elements, mx: hx / (2 * meta * forma), my: hy / (2 * meta), alto: alto * hy / meta / 2 }; }
    renderer.toneMappingExposure = V.luce; scena.environmentIntensity = V.amb; if (vetro) vetro.emissiveIntensity = V.lcd;
    renderer.render(scena, camera);
    gl.bindTexture(gl.TEXTURE_2D, F.trama); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);      
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, renderer.domElement); F.largo = w; F.alto = h;
    if (!F.pronta) { F.pronta = true; window.mkMacPronto = true; dispatchEvent(new Event("mk:mac-pronto")); }      
    aiuto.set(0, 0, 0); perno.localToWorld(aiuto); aiuto.project(camera);
    F.zox = aiuto.x * .5 * W / H + V.zonaX; F.zoy = -aiuto.y * .5 + V.zonaY; F.zx = V.zx * zoom / giusto; F.zy = V.zy * zoom / giusto; F.tondo = V.tondo;      
    if (M.stato.dentro === "mac") Object.assign(M.stato.mD, { forza: V.acceso ? V.forza : 0, strisce: V.strisce, echi: V.echi, zona: V.zona, morbido: V.morbido, grana: V.acceso ? V.grana : 0 });
    
    
    if (M.stato.fuori === "mac") { Object.assign(M.stato.mF, { forza: V.forza * (1 - (y && N2 ? N2.fra(0, .3, y) : 0)) * (1 - US.u), strisce: V.strisce, echi: V.echi, zona: V.zona, morbido: V.morbido, grana: V.grana * (1 - US.u) }); M.stato.lato = V.lato * L; }
  }

  Object.assign(window.mkMac, { V, lato: n => { L = n; }, presta: si => { prestato = si; }, pronto: () => pronto && F.pronta, entra, passo: posa, film: () => video,
    uscita: (u, g = u) => { US.u = u; US.g = g; US.guida = true; E.partita = true; E.sotto = E.giro = 0; }, guidaVia: () => { US.u = US.g = 0; US.guida = false; attesa = false; }, avvia: () => { attesa = false; return video ? video.play() : Promise.reject(); }, schermo: n => { V.schermo = n; schermo(n); } });
  
  
})();
