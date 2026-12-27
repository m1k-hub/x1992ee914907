


const FS = `#version 300 es
precision highp float; in vec2 u; out vec4 o; uniform sampler2D A; uniform vec2 c, v, ce; uniform float R, sig, b, z, col, ra, rf; uniform int K;
vec2 campo(vec2 p, float k) {
  vec2 e = (p - ce) * vec2(R, 1.), q = ce + (p - ce) * (1. + b * (dot(e, e) - .22)) * exp(-z * (k - .5));
  vec2 d = (q - c) * vec2(R, 1.); float r = length(d), g = exp(-r * r / (sig * sig)), l = exp(-pow((r - ra) / .05, 2.));
  return q - v * g * (.5 + k) - d / (r + 1e-4) / vec2(R, 1.) * l * rf; }
void main() { vec3 s = vec3(0.); float j = K > 1 ? fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) : .5;
  for (int i = 0; i < K; i++) { float k = (float(i) + j) / float(K); vec2 p = campo(u, k), sp = (p - u) * col; s += vec3(texture(A, p - sp).r, texture(A, p).g, texture(A, p + sp).b); }
  o = vec4(s / float(K), 1.); }`;
export function accendi(tela) {
  const g = tela.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" }); if (!g) return null;
  const pezzo = (t, s) => { const h = g.createShader(t); g.shaderSource(h, s); g.compileShader(h); if (!g.getShaderParameter(h, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(h)); return h; }, p = g.createProgram();
  g.attachShader(p, pezzo(g.VERTEX_SHADER, "#version 300 es\nin vec2 p; out vec2 u; void main() { u = vec2(p.x, 1. - p.y); gl_Position = vec4(p * 2. - 1., 0., 1.); }")); g.attachShader(p, pezzo(g.FRAGMENT_SHADER, FS)); g.linkProgram(p); g.useProgram(p);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), g.STATIC_DRAW); const l = g.getAttribLocation(p, "p"); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0);
  g.bindTexture(g.TEXTURE_2D, g.createTexture()); for (const [k, v] of [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]]) g.texParameteri(g.TEXTURE_2D, k, v);
  const nomi = {}, U = n => nomi[n] ??= g.getUniformLocation(p, n);
  return (disegno, { c, v, ce, sig = .3, b = 0, z = 0, col = 0, ra = 9, rf = 0 }) => {
    if (tela.width !== disegno.width || tela.height !== disegno.height) { tela.width = disegno.width; tela.height = disegno.height; } g.viewport(0, 0, tela.width, tela.height);
    g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, disegno); const mosso = Math.hypot(...v) + Math.abs(z) + rf > .0015;
    for (const [n, x] of [["R", tela.width / tela.height], ["sig", sig], ["b", b], ["z", z], ["col", col], ["ra", ra], ["rf", rf]]) g.uniform1f(U(n), x); for (const [n, x] of [["c", c], ["v", v], ["ce", ce]]) g.uniform2fv(U(n), x); g.uniform1i(U("K"), mosso ? 10 : 1); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); }; }
