function mountHeater(out,controller,hero=false,covered=false){
let W = 800, H = 800;
const glc = document.createElement('canvas'); glc.width = W; glc.height = H;
out.width = W; out.height = H;
const ctx = out.getContext('2d');
let gl; try{gl = glc.getContext('webgl', { antialias: true, preserveDrawingBuffer: true, alpha: true, premultipliedAlpha: true });
}catch{gl=null}
// ---------- matemática ----------
const V = (x, y, z) => [x, y, z];
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const len = a => Math.hypot(a[0], a[1], a[2]), norm = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const lerp = (a, b, t) => a + (b - a) * t;
function mat4mul(a, b) { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; o[i * 4 + j] = s; } return o; }
function persp(fov, asp, n, f) { const t = 1 / Math.tan(fov / 2); return new Float32Array([t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]); }
function lookAt(e, c, u) { const z = norm(sub(e, c)), x = norm(cross(u, z)), y = cross(z, x); return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]); }
const I4 = () => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
// ---------- shader ----------
const VS = `attribute vec3 aP; attribute vec3 aN; uniform mat4 uVP; varying vec3 vN; varying vec3 vW;
void main(){ vW=aP; vN=aN; gl_Position=uVP*vec4(aP,1.0); }`;
const FS = `precision mediump float; varying vec3 vN; varying vec3 vW; uniform vec3 uC; uniform float uA; uniform vec3 uEye; uniform float uSpec; uniform float uMet;
void main(){ vec3 n=normalize(vN); vec3 V=normalize(uEye-vW); if(dot(n,V)<0.0) n=-n;
 vec3 L1=normalize(vec3(0.35,0.9,0.6)), L2=normalize(vec3(-0.8,0.2,0.5)), L3=normalize(vec3(0.6,-0.3,-0.7));
 float d=max(dot(n,L1),0.0)*0.62+max(dot(n,L2),0.0)*0.25+max(dot(n,L3),0.0)*0.15+0.34;
 float sp=pow(max(dot(n,normalize(L1+V)),0.0),36.0)*uSpec+pow(max(dot(n,normalize(L2+V)),0.0),24.0)*uSpec*0.5;
 float fr=pow(1.0-max(dot(n,V),0.0),2.5);
 vec3 env=mix(vec3(0.55,0.55,0.58),vec3(1.0),0.5+0.5*reflect(-V,n).y);
 vec3 c=uC*d*(1.0-uMet*0.35)+uC*env*uMet*0.45+mix(vec3(1.0),uC,uMet*0.6)*sp+fr*0.18*env;
 gl_FragColor=vec4(c*uA,uA); }`;
function sh(t, s) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; }
const loc = {}; if(gl)try{ const prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog); gl.useProgram(prog);
if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error('Shader'); ['aP', 'aN'].forEach(k => loc[k] = gl.getAttribLocation(prog, k)); ['uVP', 'uC', 'uA', 'uEye', 'uSpec', 'uMet'].forEach(k => loc[k] = gl.getUniformLocation(prog, k));
gl.enable(gl.DEPTH_TEST);}catch{gl=null}
if(!gl){W=H=512;out.width=W;out.height=H}

// ---------- constructores ----------
function G() { return { p: [], n: [] }; }
function tri(g, a, b, c, na, nb, nc) { g.p.push(...a, ...b, ...c); g.n.push(...na, ...(nb || na), ...(nc || na)); }
function quad(g, a, b, c, d, n) { tri(g, a, b, c, n); tri(g, a, c, d, n); }
function basis(d) { const a = Math.abs(d[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]; const u = norm(cross(d, a)); return [u, cross(d, u)]; }
// sólido de revolución: perfil [[r, h], ...] a lo largo del eje d desde c
function lathe(g, c, d, prof, seg = 32, rot = 0) {
  if(!gl)seg=Math.min(seg,16); d = norm(d); const [u, v] = basis(d);
  const ring = (r, h, a) => add(add(c, mul(d, h)), add(mul(u, r * Math.cos(a)), mul(v, r * Math.sin(a))));
  for (let i = 0; i < prof.length - 1; i++) { const [r0, h0] = prof[i], [r1, h1] = prof[i + 1]; const dr = r1 - r0, dh = h1 - h0;
    for (let j = 0; j < seg; j++) { const a0 = j / seg * 6.2832 + rot, a1 = (j + 1) / seg * 6.2832 + rot;
      const rad = a => add(mul(u, Math.cos(a)), mul(v, Math.sin(a)));
      const nn = a => norm(add(mul(rad(a), dh), mul(d, -dr)));
      const flat = seg <= 8; const nA = flat ? nn((a0 + a1) / 2) : nn(a0), nB = flat ? nA : nn(a1);
      tri(g, ring(r0, h0, a0), ring(r1, h1, a0), ring(r1, h1, a1), nA, nA, nB); tri(g, ring(r0, h0, a0), ring(r1, h1, a1), ring(r0, h0, a1), nA, nB, nB); } }
}
const cylP = (r, L, caps = true) => caps ? [[0, 0], [r, 0], [r, L], [0, L]] : [[r, 0], [r, L]];
function cyl(g, a, b, r, seg = 24, caps = true) { lathe(g, a, sub(b, a), cylP(r, len(sub(b, a)), caps), seg); }
function hexN(g, a, b, r) { lathe(g, a, sub(b, a), cylP(r, len(sub(b, a))), 6, Math.PI / 6); }
function thread(g, a, b, r, pitch = 0.016) { const L = len(sub(b, a)); const pr = [[0, 0]]; for (let h = 0; h <= L + 1e-6; h += pitch) { pr.push([r * 0.9, h]); if (h + pitch / 2 < L) pr.push([r, h + pitch / 2]); } pr.push([r * 0.9, L], [0, L]); lathe(g, a, sub(b, a), pr, 28); }
function box(g, c, sz) { const [x, y, z] = c, [w, h, d] = sz.map(v => v / 2); const P = (i, j, k) => [x + i * w, y + j * h, z + k * d];
  quad(g, P(-1, -1, 1), P(1, -1, 1), P(1, 1, 1), P(-1, 1, 1), [0, 0, 1]); quad(g, P(1, -1, -1), P(-1, -1, -1), P(-1, 1, -1), P(1, 1, -1), [0, 0, -1]);
  quad(g, P(1, -1, 1), P(1, -1, -1), P(1, 1, -1), P(1, 1, 1), [1, 0, 0]); quad(g, P(-1, -1, -1), P(-1, -1, 1), P(-1, 1, 1), P(-1, 1, -1), [-1, 0, 0]);
  quad(g, P(-1, 1, 1), P(1, 1, 1), P(1, 1, -1), P(-1, 1, -1), [0, 1, 0]); quad(g, P(-1, -1, -1), P(1, -1, -1), P(1, -1, 1), P(-1, -1, 1), [0, -1, 0]); }
function sphere(g, c, r, seg = 12) { const pr = []; for (let i = 0; i <= seg; i++) { const a = -Math.PI / 2 + i / seg * Math.PI; pr.push([r * Math.cos(a), r * Math.sin(a)]); } lathe(g, c, [0, 1, 0], pr, seg * 2); }
// placa plana con contorno convexo (en plano definido por ejes u,v) y espesor a lo largo de n
function plate(g, c, u, v, n, poly, th) { const P = ([a, b], s) => add(add(c, add(mul(u, a), mul(v, b))), mul(n, s)); const m = poly.length;
  for (let i = 1; i < m - 1; i++) { tri(g, P(poly[0], th / 2), P(poly[i], th / 2), P(poly[i + 1], th / 2), n); tri(g, P(poly[0], -th / 2), P(poly[i + 1], -th / 2), P(poly[i], -th / 2), mul(n, -1)); }
  for (let i = 0; i < m; i++) { const a = poly[i], b = poly[(i + 1) % m]; const e = [b[0] - a[0], b[1] - a[1]]; const nn = norm(add(mul(u, e[1]), mul(v, -e[0]))); quad(g, P(a, -th / 2), P(b, -th / 2), P(b, th / 2), P(a, th / 2), nn); } }
function roundRect(w, h, r, k = 6) { const pts = []; [[w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, 1], [-w / 2 + r, -h / 2 + r, 2], [w / 2 - r, -h / 2 + r, 3]].forEach(([cx, cy, q]) => { for (let i = 0; i <= k; i++) { const a = (q + i / k) * Math.PI / 2; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } }); return pts; }
function lobes(R, rc, n = 3, rot = 0, k = 10) { const pts = []; for (let j = 0; j < n; j++) { const a = rot + j / n * 6.2832; for (let i = 0; i <= k; i++) { const b = a - Math.PI / n + i / k * 2 * Math.PI / n; pts.push([R * Math.cos(a) + rc * Math.cos(b), R * Math.sin(a) + rc * Math.sin(b)]); } } return pts; }
// tubo estriado (ranuras longitudinales)
function fluted(g, a, b, r, nf = 22, depth = 0.12) { const d = norm(sub(b, a)), L = len(sub(b, a)); const [u, v] = basis(d); const N = nf * 4;
  const R = j => r * (1 - depth * (Math.floor(j / 2) % 2)); const P = (j, h) => { const t = j / N * 6.2832; return add(add(a, mul(d, h)), add(mul(u, R(j) * Math.cos(t)), mul(v, R(j) * Math.sin(t)))); };
  for (let j = 0; j < N; j++) { const t = (j + 0.5) / N * 6.2832; let nn = add(mul(u, Math.cos(t)), mul(v, Math.sin(t))); if (Math.floor(j / 2) % 2 !== Math.floor((j + 1) / 2) % 2) { const t2 = (j + 1) / N * 6.2832; nn = norm(add(mul(u, -Math.sin(t2)), mul(v, Math.cos(t2)))); if (Math.floor(j / 2) % 2 === 0) nn = mul(nn, -1); }
    quad(g, P(j, 0), P(j, L), P(j + 1, L), P(j + 1, 0), mul(nn, -1)); } }
// tubo por curva bezier (cables)
function bez(p0, p1, p2, p3, n = 18) { const o = []; for (let i = 0; i <= n; i++) { const t = i / n, s = 1 - t; o.push(add(add(mul(p0, s * s * s), mul(p1, 3 * s * s * t)), add(mul(p2, 3 * s * t * t), mul(p3, t * t * t)))); } return o; }
function wire(g, pts, r = 0.011) { for (let i = 0; i < pts.length - 1; i++) { cyl(g, pts[i], pts[i + 1], r, 8, false); if (i) sphere(g, pts[i], r, 4); } }
function screwHead(g, c, d, r = 0.022, slot = 'cross') { lathe(g, c, d, [[0, 0], [r, 0], [r, 0.006], [r * 0.85, 0.012], [r * 0.5, 0.015], [0, 0.016]], 16); }
let MOUNT = true; const RX = q => [q[0], -q[2], q[1]];
function upload(g) { if (MOUNT) for (let i = 0; i < g.p.length; i += 3) { const a = RX([g.p[i], g.p[i + 1], g.p[i + 2]]), b = RX([g.n[i], g.n[i + 1], g.n[i + 2]]); g.p[i] = a[0]; g.p[i + 1] = a[1]; g.p[i + 2] = a[2]; g.n[i] = b[0]; g.n[i + 1] = b[1]; g.n[i + 2] = b[2]; } const n = g.p.length / 3, data = new Float32Array(n * 6); for (let i = 0; i < n; i++) { data.set(g.p.slice(i * 3, i * 3 + 3), i * 6); data.set(g.n.slice(i * 3, i * 3 + 3), i * 6 + 3); } if(!gl)return {data,n}; const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); return { b, n }; }
const hex = h => [((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255];
const meshes = [], transp = [];
function part(build, color, o = {}) { const g = G(); build(g); const m = Object.assign({ buf: upload(g), c: hex(color), a: 1, spec: 0.5, met: 0.6 }, o); (m.a < 1 ? transp : meshes).push(m); return m; }

let LABEL = null, TG = V(0.55, 2.3, 0.5), RAD = 16;
// ---------- materiales ----------
const BRASS = 0xD6A63A, BRASS_D = 0xB8862A, ZINC_Y = 0xC9B24C, ALU = 0xB9BDC3, ALU_D = 0x9DA2A9, STEEL = 0xC8CCD2, BLACK = 0x1A1A1A, CHROME = 0xDCDFE4;
const X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1];

// ================= MODELO v2 (cuerpo 10Y160, medidas reales: 1 = 100 mm) =================
// x: lado gas (0) -> lado agua (1.05) · y: arriba (0 = patas, 1.6 = punta varillas) · z: hacia el frente
const GX = 0, WX = 1.05, TY = 0.67;   // varilla gas, varilla agua, altura del tubo de unión
const BR = { spec: 0.7, met: 0.75 }, AL = { spec: 0.35, met: 0.35 }, ZN = { spec: 0.85, met: 0.75 };
// ---------- LADO GAS (aluminio fundido) ----------
part(g => {
  box(g, V(0.0, 0.235, 0), [0.28, 0.39, 0.24]);                    // bloque bajo la varilla (sin el costado que sobraba)
  lathe(g, V(GX, 0.42, 0), Y, [[0, 0], [0.13, 0], [0.12, 0.05], [0.11, 0.08], [0.11, 0.47], [0.13, 0.48], [0, 0.48]], 28); // columna bajo la varilla
  lathe(g, V(0.05, TY, 0), X, [[0, 0], [0.11, 0], [0.11, 0.15], [0, 0.15]], 28);   // salida hacia la unión
  box(g, V(0.04, 0.52, 0), [0.14, 0.2, 0.2]);                       // nervio entre columna y salida
  lathe(g, V(0, 0.17, 0.12), Z, [[0, 0], [0.085, 0], [0.085, 0.42], [0, 0.42]], 24);  // columna de aluminio de la entrada (une la tuerca con el cuerpo)
  box(g, V(0, 0.23, 0.34), [0.12, 0.1, 0.3]);                                    // nervio donde se apoya la electroválvula
  lathe(g, V(-0.02, 0.13, -0.12), [0, 0, -1], [[0, 0], [0.11, 0], [0.11, 0.07], [0, 0.07]], 24); // boca trasera
  plate(g, V(0.2, 0.015, -0.05), X, Z, Y, roundRect(0.26, 0.16, 0.05), 0.03);     // pata en L derecha
  box(g, V(0.1, 0.07, -0.05), [0.06, 0.1, 0.16]);
}, ALU, AL);
part(g => { for (const [x, z] of [[0.27, -0.05]]) cyl(g, V(x, 0.0, z), V(x, 0.032, z), 0.025, 14); }, 0x444444, { spec: 0, met: 0 });
part(g => { hexN(g, V(0, 0.17, 0.54), V(0, 0.17, 0.63), 0.11); thread(g, V(0, 0.17, 0.63), V(0, 0.17, 0.8), 0.1025, 0.016); }, ALU_D, { spec: 0.5, met: 0.5 });
part(g => lathe(g, V(0, 0.17, 0.74), Z, [[0.112, 0], [0.112, 0.08], [0.08, 0.095], [0, 0.095]], 32), 0xDDE6EE, { a: 0.5, spec: 0.9, met: 0 });
part(g => cyl(g, V(-0.02, 0.13, -0.19), V(-0.02, 0.13, -0.195), 0.08, 28), 0x2a2a2a, { spec: 0.2, met: 0 });
// ---------- ELECTROVÁLVULA: de lado, pegada a la columna de aluminio entre la tuerca y el cuerpo (bobina horizontal, mirando al frente) ----------
const EX = 0, EZ = 0.35;
LABEL = { lc: V(EX, 0.665, EZ - 0.01), a: V(EX - 0.16, 0.665, EZ - 0.13), b: V(EX + 0.16, 0.665, EZ - 0.13), c: V(EX - 0.16, 0.665, EZ + 0.11) };
part(g => {
  box(g, V(EX, 0.29, EZ), [0.5, 0.02, 0.44]);                                          // placa trasera con orejas (atornillada a la columna)
  box(g, V(EX, 0.65, EZ), [0.42, 0.02, 0.4]);                                          // placa del frente (etiqueta)
  box(g, V(EX - 0.2, 0.47, EZ), [0.02, 0.38, 0.4]); box(g, V(EX + 0.2, 0.47, EZ), [0.02, 0.38, 0.4]); // marco en U (costados)
}, ZINC_Y, ZN);
part(g => box(g, V(EX, 0.47, EZ), [0.38, 0.34, 0.38]), 0x1d1e21, { spec: 0.5, met: 0.1 });   // bobina
part(g => { box(g, V(EX, 0.47, EZ - 0.192), [0.3, 0.28, 0.008]); box(g, V(EX, 0.47, EZ + 0.192), [0.3, 0.28, 0.008]); }, 0x0e0e10, { spec: 0.2, met: 0 });
part(g => box(g, V(EX, 0.662, EZ - 0.01), [0.32, 0.004, 0.24]), 0xF4F1E6, { spec: 0.15, met: 0 }); // etiqueta al frente
part(g => { for (const [x, z] of [[-0.23, -0.19], [0.23, -0.19], [-0.23, 0.19], [0.23, 0.19]]) screwHead(g, V(EX + x, 0.3, EZ + z), Y, 0.02); }, STEEL, { spec: 0.9, met: 0.8 });
// cables bobina (amarillo, verde, rojo) al conector blanco
[[0xE8C21C, -0.02], [0x1FA34A, 0], [0xD63030, 0.02]].forEach(([c, d]) => part(g => wire(g, bez(V(EX + 0.14 + d, 0.66, EZ - 0.16), V(EX + 0.14 + d, 0.78, EZ - 0.3), V(-0.3, 0.78, 0.0), V(-0.42, 0.56 + d, 0.3))), c, { spec: 0.4, met: 0 }));
part(g => box(g, V(-0.42, 0.56, 0.34), [0.07, 0.12, 0.1]), 0xF5F5F5, { spec: 0.3, met: 0 });
// ---------- UNIÓN GAS / AGUA ----------
part(g => { plate(g, V(0.22, TY, 0), Z, Y, X, [[-0.2, -0.07], [-0.13, -0.11], [0.13, -0.11], [0.2, -0.07], [0.2, 0.07], [0.13, 0.11], [-0.13, 0.11], [-0.2, 0.07]], 0.04); }, CHROME, { spec: 0.9, met: 0.8 });
part(g => { for (const z of [-0.155, 0.155]) { hexN(g, V(0.24, TY, z), V(0.27, TY, z), 0.026); screwHead(g, V(0.27, TY, z), X, 0.022); } }, BRASS_D, { spec: 0.8, met: 0.7 });
part(g => {
  lathe(g, V(0.24, TY, 0), X, [[0, 0], [0.1, 0], [0.1, 0.03], [0.085, 0.04], [0.085, 0.25], [0.1, 0.27], [0.1, 0.29], [0, 0.29]], 32); // tubo de latón
  lathe(g, V(0.37, TY, -0.07), [0, 0, -1], [[0, 0], [0.08, 0], [0.08, 0.06], [0, 0.06]], 24);   // asiento trasero
  plate(g, V(0.37, TY - 0.06, -0.115), X, Y, Z, lobes(0.075, 0.04, 2, 1.5708), 0.03);           // oreja trasera
  plate(g, V(0.37, TY + 0.02, 0.08), X, Y, Z, roundRect(0.24, 0.13, 0.04), 0.03);               // tetón delantero (soporte switch)
}, BRASS, BR);
part(g => lathe(g, V(0.37, TY, -0.13), [0, 0, -1], [[0.045, 0], [0.065, 0], [0.065, 0.015], [0.045, 0.015]], 24), 0x111111, { spec: 0.6, met: 0 }); // o-ring
part(g => cyl(g, V(0.37, TY - 0.13, -0.11), V(0.37, TY - 0.13, -0.135), 0.02, 12), 0x3a2c08, { spec: 0, met: 0 });
// micro switch vertical bajo el tubo de unión, en soporte plateado
part(g => { box(g, V(0.358, TY + 0.03, 0.2), [0.012, 0.13, 0.22]); }, CHROME, { spec: 1.0, met: 0.9 });
part(g => { for (const z of [0.15, 0.25]) screwHead(g, V(0.352, TY + 0.03, z), [-1, 0, 0], 0.016); }, STEEL, { spec: 0.9 });
part(g => box(g, V(0.4, TY + 0.03, 0.2), [0.07, 0.11, 0.2]), 0x141414, { spec: 0.45, met: 0 });
part(g => { box(g, V(0.438, TY + 0.03, 0.17), [0.006, 0.03, 0.16]); cyl(g, V(0.438, TY + 0.015, 0.1), V(0.438, TY + 0.045, 0.1), 0.014, 10); }, STEEL, { spec: 1.0, met: 0.9 });
part(g => { for (const z of [0.15, 0.25]) screwHead(g, V(0.4, TY + 0.085, z), Y, 0.014); }, 0xC9A64A, { spec: 0.9 });
part(g => { for (const x of [0.385, 0.415]) cyl(g, V(x, TY + 0.03, 0.3), V(x, TY + 0.03, 0.35), 0.014, 10); }, 0x2b6fd6, { spec: 0.4, met: 0 });
[[0xD63030, 0.385], [0x2b5fd6, 0.415]].forEach(([c, x], i) => part(g => wire(g, bez(V(x, TY + 0.03, 0.35), V(x, TY + 0.05, 0.55), V(0.1, 0.75, 0.7), V(-0.3, 0.72 + i * 0.02, 0.62))), c, { spec: 0.4, met: 0 }));
part(g => box(g, V(-0.34, 0.73, 0.62), [0.1, 0.07, 0.06]), 0xF5F5F5, { spec: 0.3, met: 0 });
// ---------- CÁMARA DE LA MEMBRANA (2 tapas cuadradas-ovaladas con ceja) ----------
const MY = 0.6, MS = roundRect(0.5, 0.52, 0.13, 8);
part(g => {
  plate(g, V(0.585, MY, 0), Z, Y, X, MS.map(([a, b]) => [a * 0.92, b * 0.92]), 0.08);   // tapa gas
  plate(g, V(0.64, MY, 0), Z, Y, X, MS, 0.03);                                          // ceja
  plate(g, V(0.69, MY, 0), Z, Y, X, MS.map(([a, b]) => [a * 0.92, b * 0.92]), 0.07);   // tapa agua
  lathe(g, V(0.52, MY, 0), X, [[0, 0], [0.12, 0], [0.18, 0.025], [0, 0.025]], 32);
}, BRASS, BR);
const MSC = [[0.2, 0.2], [-0.2, 0.2], [0.2, -0.2], [-0.2, -0.2], [0.24, 0], [-0.24, 0]];
part(g => { MSC.forEach(([z, y]) => { cyl(g, V(0.535, MY + y, z), V(0.745, MY + y, z), 0.013, 10); screwHead(g, V(0.545, MY + y, z), [-1, 0, 0], 0.024); }); }, 0xC4703A, { spec: 0.8, met: 0.7 });
part(g => { MSC.forEach(([z, y]) => cyl(g, V(0.53, MY + y, z), V(0.545, MY + y, z), 0.03, 16)); }, STEEL, { spec: 0.8, met: 0.8 });
// ---------- LADO AGUA (latón fundido "M5") ----------
part(g => {
  box(g, V(0.84, 0.66, 0), [0.2, 0.3, 0.22]);                                           // caja de unión
  lathe(g, V(WX, 0.3, 0), Y, [[0, 0], [0.09, 0], [0.09, 0.3], [0.12, 0.36], [0.12, 0.6], [0.13, 0.61], [0, 0.61]], 28); // columna
  lathe(g, V(WX, 0.77, 0), X, [[0, 0], [0.1, 0], [0.1, 0.12], [0, 0.12]], 24);          // salida
  lathe(g, V(0.8, 0.52, 0.0), Z, [[0, 0], [0.075, 0], [0.075, 0.14], [0.065, 0.16], [0, 0.16]], 24); // buje del eje estriado
}, BRASS, BR);
part(g => thread(g, V(WX + 0.12, 0.77, 0), V(WX + 0.29, 0.77, 0), 0.1025, 0.016), BRASS, { spec: 0.85, met: 0.8 });
part(g => cyl(g, V(WX + 0.291, 0.77, 0), V(WX + 0.292, 0.77, 0), 0.08, 24), 0x4a3608, { spec: 0, met: 0 });
part(g => { fluted(g, V(0.8, 0.52, 0.16), V(0.8, 0.52, 0.52), 0.052, 26, 0.12); cyl(g, V(0.8, 0.52, 0.519), V(0.8, 0.52, 0.52), 0.046, 20); }, BRASS, { spec: 0.85, met: 0.75 });
part(g => cyl(g, V(0.8, 0.52, 0.521), V(0.8, 0.52, 0.522), 0.03, 16), 0x4a3608, { spec: 0, met: 0 });
// tuerca de unión + codo de entrada hacia el frente
part(g => { hexN(g, V(WX, 0.22, 0), V(WX, 0.32, 0), 0.115); }, BRASS_D, { spec: 0.85, met: 0.8 });
part(g => {
  lathe(g, V(WX, 0.0, 0), Y, [[0, 0], [0.085, 0], [0.085, 0.24], [0, 0.24]], 24);
  cyl(g, V(WX, 0.08, 0), V(WX, 0.08, 0.55), 0.075, 24, false); sphere(g, V(WX, 0.08, 0), 0.075, 10);
  plate(g, V(WX, 0.015, 0.02), X, Z, Y, [[-0.22, -0.06], [0.08, -0.08], [0.12, 0], [0.08, 0.08], [-0.22, 0.06], [-0.26, 0]], 0.03); // pata con 2 agujeros
}, BRASS, BR);
part(g => { thread(g, V(WX, 0.08, 0.55), V(WX, 0.08, 0.71), 0.1025, 0.016); }, BRASS, { spec: 0.85, met: 0.8 });
part(g => { for (const x of [WX - 0.2, WX + 0.08]) cyl(g, V(x, 0.0, 0.02), V(x, 0.032, 0.02), 0.025, 14); cyl(g, V(WX, 0.08, 0.711), V(WX, 0.08, 0.712), 0.08, 24); }, 0x4a3608, { spec: 0, met: 0 });
// ---------- VARILLAS con bridas de 3 orejas ----------
[GX, WX].forEach(x => {
  part(g => plate(g, V(x, 0.905, 0), X, Z, Y, lobes(0.1, 0.055, 3, 0.4), 0.014), ZINC_Y, ZN);
  part(g => { box(g, V(x - 0.05, 0.913, -0.02), [0.022, 0.004, 0.03]); box(g, V(x + 0.05, 0.913, -0.02), [0.022, 0.004, 0.03]); }, 0x2a2410, { spec: 0, met: 0 });
  part(g => { for (const a of [0.4 + 2.094, 0.4 + 4.188]) screwHead(g, V(x + 0.1 * Math.cos(a), 0.913, 0.1 * Math.sin(a)), Y, 0.022); }, STEEL, { spec: 0.9, met: 0.8 });
  part(g => lathe(g, V(x, 0.91, 0), Y, [[0, 0], [0.042, 0], [0.042, 0.03], [0.034, 0.04], [0.036, 0.04], [0.036, 0.68], [0.03, 0.69], [0, 0.69]], 24), 0xD8C46A, { spec: 1.0, met: 0.85 });
});
// ================= CALEFÓN COMPLETO (coordenadas ya montadas: x derecha, y arriba, z frente; 1 = 100 mm) =================
MOUNT = false;
const CX = 0.55, XL = -1.25, XR = 2.35, ZB = -0.42, ZF = 1.45, YB = -0.6, YT = 5.4;
const pipe = (g, pts, r) => { for (let i = 0; i < pts.length - 1; i++) { cyl(g, pts[i], pts[i + 1], r, 14, false); if (i) sphere(g, pts[i], r, 6); } };
const COP = 0xC8743F, COP_D = 0x9A5226, GALV = 0xBCC7CF;
// carcasa: placa trasera, marco y tapa (la tapa se puede quitar)
let ZONE = 'Carcasa y tapa';
part(g => box(g, V(CX, (YB + YT) / 2, ZB), [XR - XL, YT - YB, 0.03]), 0x2b3240, { spec: 0.1, met: 0.1 });
part(g => { for (const [x, z] of [[XL, ZB], [XR, ZB], [XL, ZF], [XR, ZF]]) box(g, V(x, (YB + YT) / 2, z), [0.03, YT - YB, 0.03]); for (const y of [YB, YT]) for (const z of [ZB, ZF]) box(g, V(CX, y, z), [XR - XL, 0.03, 0.03]); for (const y of [YB, YT]) for (const x of [XL, XR]) box(g, V(x, y, (ZB + ZF) / 2), [0.03, 0.03, ZF - ZB]); }, 0x8f96a3, { spec: 0.3, met: 0.3 });
part(g => { box(g, V(CX, YB, (ZB + ZF) / 2), [XR - XL, 0.03, ZF - ZB]); }, 0xd9dde3, { spec: 0.2, met: 0.2, a: 1, cover: true });
part(g => box(g, V(CX, (YB + YT) / 2, ZF), [XR - XL, YT - YB, 0.03]), 0xEEF5FF, { a: 1, spec: 0.3, met: 0, cover: true });
part(g => { box(g, V(CX, 2.0, ZF + 0.02), [1.3, 0.75, 0.02]); for (let k = 0; k < 10; k++) box(g, V(CX - 1.1 + k * 0.245, 4.9, ZF + 0.02), [0.1, 0.45, 0.02]); }, 0x10141d, { a: 1, spec: 0.5, met: 0, cover: true });
// perillas en la punta de las varillas (fuera de la tapa)
ZONE = 'Perillas';
part(g => { for (const x of [GX, WX]) { lathe(g, V(x, 0, ZF + 0.02), Z, [[0, 0], [0.21, 0], [0.23, 0.03], [0.23, 0.13], [0.2, 0.17], [0, 0.17]], 40); box(g, V(x, 0, ZF + 0.2), [0.06, 0.32, 0.06]); } }, 0xDDE2E8, { spec: 0.6, met: 0.3 });
// colector de gas + inyectores (al frente de los quemadores)
ZONE = 'Colector e inyectores';
const BN = 14, BX0 = -1.0, BW = 3.1 / BN, MZ = 1.12, MYc = 1.0;
part(g => { box(g, V(CX, MYc, MZ), [3.0, 0.17, 0.17]); hexN(g, V(CX, MYc - 0.085, MZ), V(CX, MYc - 0.17, MZ), 0.1); }, GALV, { spec: 0.75, met: 0.6 });
part(g => { for (let k = 0; k < BN; k++) { const x = BX0 + BW * (k + 0.5); hexN(g, V(x, MYc, MZ - 0.085), V(x, MYc, MZ - 0.12), 0.04); cyl(g, V(x, MYc, MZ - 0.12), V(x, MYc, MZ - 0.17), 0.025, 12); } }, BRASS, { spec: 0.9, met: 0.8 });
// quemadores (flautas): una por inyector, de adelante hacia atrás
ZONE = 'Quemadores (flautas)';
part(g => { for (let k = 0; k < BN; k++) { const x = BX0 + BW * (k + 0.5); box(g, V(x, 1.3, 0.3), [BW * 0.62, 0.62, 1.15]); lathe(g, V(x, MYc, 0.87), Z, [[0.03, 0], [0.075, 0], [0.075, 0.12], [0.06, 0.15], [0.03, 0.15]], 16); box(g, V(x, MYc + 0.04, 0.8), [BW * 0.45, 0.12, 0.16]); } }, 0x9E9B95, { spec: 0.7, met: 0.6 });
part(g => { for (let k = 0; k < BN; k++) { const x = BX0 + BW * (k + 0.5); box(g, V(x, 1.615, 0.3), [BW * 0.3, 0.012, 1.05]); } }, 0x2a2f38, { spec: 0, met: 0 });
part(g => { for (const x of [BX0 - 0.03, BX0 + 3.13]) box(g, V(x, 1.3, 0.3), [0.025, 0.7, 1.2]); }, GALV, { spec: 0.8, met: 0.6 });
// barra de electrodos: 2 bujías de chispa + 1 sensor de llama (ionización)
ZONE = 'Electrodos (chispa y sensor de llama)';
const ELX = [0.05, 0.4, 1.35];
part(g => box(g, V(0.7, 1.45, 0.98), [1.55, 0.05, 0.03]), GALV, { spec: 0.8, met: 0.6 });
part(g => { for (const x of ELX) { cyl(g, V(x, 1.38, 0.95), V(x, 1.72, 0.95), 0.04, 14); cyl(g, V(x, 1.48, 0.95), V(x, 1.56, 0.95), 0.055, 14); } }, 0xF2F3F5, { spec: 0.6, met: 0 });
part(g => { for (const x of ELX) pipe(g, [V(x, 1.72, 0.95), V(x, 1.8, 0.95), V(x, 1.8, 0.72)], 0.011); }, 0x9aa2b1, { spec: 0.7, met: 0.6 });
// cámara de combustión
ZONE = 'Cámara de combustión';
part(g => { box(g, V(CX, 2.45, -0.34), [3.3, 1.6, 0.04]); for (const x of [-1.07, 2.17]) box(g, V(x, 2.45, 0.3), [0.04, 1.6, 1.28]); }, 0x161a22, { spec: 0.1, met: 0.2 });
// intercambiador de calor con aletas + serpentín de cobre
ZONE = 'Intercambiador y serpentín';
part(g => box(g, V(CX, 3.75, 0.3), [3.24, 1.0, 1.22]), COP_D, { spec: 0.4, met: 0.6 });
part(g => { for (let i = 0; i < 54; i++) box(g, V(-1.03 + i * 0.06, 3.75, 0.3), [0.016, 1.04, 1.28]); }, 0xE39A62, { spec: 0.5, met: 0.6 });
// agua: salida del cuerpo -> sube por la derecha -> envuelve la cámara -> pasa por las aletas -> baja por la izquierda como agua caliente
ZONE = 'Cañería de agua (fría y caliente)';
const WO = V(WX + 0.29, 0, 0.77), RX2 = 2.24, LX2 = -1.14, FZ = 1.0, BZ = -0.4;
const coil = [WO, V(RX2, 0, 0.77), V(RX2, 1.85, 0.77), V(RX2, 1.9, FZ)];
for (let k = 0; k < 3; k++) { const y = 1.95 + k * 0.42; coil.push(V(LX2, y, FZ), V(LX2, y + 0.1, BZ), V(RX2, y + 0.2, BZ), V(RX2, y + 0.38, FZ)); }
coil.push(V(RX2, 3.45, 0.3), V(LX2, 3.45, 0.3), V(LX2, 3.75, 0.3), V(RX2, 3.75, 0.3), V(RX2, 4.05, 0.3), V(LX2 - 0.06, 4.05, 0.3));
part(g => pipe(g, coil, 0.058), COP, { spec: 0.7, met: 0.7 });
const HOT = [V(LX2 - 0.06, 4.05, 0.3), V(LX2 - 0.06, 0.2, 0.3), V(-0.8, 0.2, 0.3), V(-0.8, YB - 0.15, 0.3)];
part(g => pipe(g, HOT, 0.058), COP, { spec: 0.7, met: 0.7 });
part(g => { hexN(g, V(-0.8, YB + 0.02, 0.3), V(-0.8, YB - 0.08, 0.3), 0.11); thread(g, V(-0.8, YB - 0.08, 0.3), V(-0.8, YB - 0.24, 0.3), 0.1025, 0.016); }, BRASS, { spec: 0.85, met: 0.8 });
// gas: salida de arriba del cuerpo -> sube y va al colector por debajo
ZONE = 'Cañería de gas al colector';
part(g => pipe(g, [V(-0.02, 0.19, 0.13), V(-0.02, 0.72, 0.13), V(-0.02, 0.72, MZ), V(CX, 0.72, MZ), V(CX, MYc - 0.17, MZ)], 0.06), 0xB7BEC7, { spec: 0.7, met: 0.6 });
// corta-tiro y collar de salida de gases (Ø110)
ZONE = 'Corta-tiro y collar';
part(g => { box(g, V(CX, 4.72, 0.3), [3.4, 0.62, 1.5]); }, 0xB9C0CA, { spec: 0.6, met: 0.5 });
part(g => { cyl(g, V(CX, 5.03, 0.3), V(CX, 5.75, 0.3), 0.55, 40); cyl(g, V(CX, 5.4, 0.3), V(CX, 5.45, 0.3), 0.565, 40); }, 0xC9CFD8, { spec: 0.8, met: 0.7 });
// sensores: sobretemperatura en la salida de agua caliente y sensor de gases (humos) en el corta-tiro
ZONE = 'Sensores (sobretemperatura y gases)';
part(g => { box(g, V(LX2 - 0.06, 3.55, 0.42), [0.17, 0.13, 0.12]); cyl(g, V(-0.6, 4.6, 1.05), V(-0.6, 4.6, 1.12), 0.09, 20); }, 0xE6E6E6, { spec: 0.4, met: 0.2 });
part(g => { cyl(g, V(-0.6, 4.6, 1.12), V(-0.6, 4.6, 1.13), 0.06, 16); }, 0x9a3b2c, { spec: 0.2, met: 0 });
// módulo de control y caja de pilas
ZONE = 'Módulo de control';
part(g => box(g, V(-0.85, 0.3, 1.05), [0.45, 0.55, 0.28]), 0x1b1f29, { spec: 0.3, met: 0.1 });
part(g => sphere(g, V(-0.75, 0.15, 1.2), 0.03, 8), 0x22C55E, { spec: 0.9, met: 0 });
ZONE = 'Caja de pilas';
part(g => box(g, V(1.75, 0.6, 1.1), [0.62, 0.42, 0.42]), 0x10131a, { spec: 0.2, met: 0.1 });
part(g => { for (const y of [0.5, 0.7]) cyl(g, V(1.5, y, 1.32), V(2.0, y, 1.32), 0.08, 18); }, 0xD23A3A, { spec: 0.6, met: 0.1 });
// cables: módulo -> electrodos, electroválvula, micro switch, sensores, pilas
ZONE = 'Cables';
ELX.forEach((x, i) => part(g => wire(g, bez(V(x, 1.38, 0.95), V(x, 1.2, 1.25), V(-0.6, 0.9, 1.25), V(-0.9 + i * 0.05, 0.57, 1.05)), 0.013), 0x151515, { spec: 0.3, met: 0 }));
part(g => { wire(g, bez(V(-0.7, 0.1, 1.05), V(-0.6, 0.0, 1.0), V(-0.45, -0.1, 0.7), V(-0.42, -0.34, 0.56)), 0.013); wire(g, bez(V(-0.8, 0.03, 1.05), V(-0.75, -0.2, 1.0), V(-0.4, -0.4, 0.85), V(-0.34, -0.62, 0.73)), 0.013); }, 0xF2F2F2, { spec: 0.3, met: 0 });
part(g => { wire(g, bez(V(-1.0, 0.57, 1.0), V(-1.05, 2.5, 1.0), V(-1.1, 3.4, 0.6), V(LX2 - 0.06, 3.55, 0.48)), 0.012); wire(g, bez(V(-0.95, 0.57, 1.0), V(-0.9, 3.0, 1.25), V(-0.7, 4.4, 1.2), V(-0.6, 4.6, 1.13)), 0.012); }, 0xE8C21C, { spec: 0.3, met: 0 });
part(g => { wire(g, bez(V(-0.63, 0.35, 1.05), V(0.3, 0.45, 1.32), V(1.2, 0.65, 1.3), V(1.44, 0.6, 1.1)), 0.013); }, 0xD63030, { spec: 0.3, met: 0 });
// conexiones de abajo con anillo de color: caliente (rojo), gas (amarillo), fría (azul)
ZONE = 'Conexiones de abajo';
part(g => cyl(g, V(-0.8, YB - 0.1, 0.3), V(-0.8, YB - 0.14, 0.3), 0.12, 20), 0xFF4D3D, { spec: 0.4, met: 0 });
part(g => cyl(g, V(GX, -0.6, 0.17), V(GX, -0.64, 0.17), 0.12, 20), 0xFFD21F, { spec: 0.4, met: 0 });
part(g => cyl(g, V(WX, -0.52, 0.08), V(WX, -0.56, 0.08), 0.12, 20), 0x3B9CFF, { spec: 0.4, met: 0 });
// sombra suave (bajo la pieza montada)
MOUNT = false;
for (const [k, al] of [[1.0, 0.035], [0.8, 0.04], [0.6, 0.05], [0.4, 0.06]]) part(g => { const y = -0.95, cx = 0.55, cz = 0.5; for (let i = 0; i < 48; i++) { const a0 = i / 48 * 6.283, a1 = (i + 1) / 48 * 6.283; tri(g, V(cx, y, cz), V(cx + 2.6 * k * Math.cos(a1), y, cz + 1.4 * k * Math.sin(a1)), V(cx + 2.6 * k * Math.cos(a0), y, cz + 1.4 * k * Math.sin(a0)), [0, 1, 0]); } }, 0x000000, { a: al, spec: 0, met: 0, sh: true });
// ---------- dibujo ----------
let VP, EYE;
function draw(m) { gl.bindBuffer(gl.ARRAY_BUFFER, m.buf.b); gl.vertexAttribPointer(loc.aP, 3, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(loc.aP); gl.vertexAttribPointer(loc.aN, 3, gl.FLOAT, false, 24, 12); gl.enableVertexAttribArray(loc.aN);
  gl.uniform3fv(loc.uC, m.c); gl.uniform1f(loc.uA, m.a); gl.uniform1f(loc.uSpec, m.spec); gl.uniform1f(loc.uMet, m.met); gl.drawArrays(gl.TRIANGLES, 0, m.buf.n); }
function project(p) { const x = VP[0] * p[0] + VP[4] * p[1] + VP[8] * p[2] + VP[12], y = VP[1] * p[0] + VP[5] * p[1] + VP[9] * p[2] + VP[13], w = VP[3] * p[0] + VP[7] * p[1] + VP[11] * p[2] + VP[15]; return [(x / w + 1) / 2 * W, (1 - y / w) / 2 * H, w]; }
// Rasterización por software del mismo modelo para visores sin WebGL.
const surface=gl?null:ctx.createImageData(W,H), depth=gl?null:new Float32Array(W*H);
function paintMeshCPU(){
 const pixels=surface.data,M=VP;pixels.fill(0);depth.fill(-Infinity);
 for(const mesh of meshes){
  if(mesh.cover&&!covered)continue;
  const d=mesh.buf.data,col=mesh.c;
  for(let i=0;i<d.length;i+=18){
   const x=d[i],y=d[i+1],z=d[i+2],X=d[i+6],Y=d[i+7],Z=d[i+8],a=d[i+12],b=d[i+13],c=d[i+14];
   const z0=M[3]*x+M[7]*y+M[11]*z+M[15],z1=M[3]*X+M[7]*Y+M[11]*Z+M[15],z2=M[3]*a+M[7]*b+M[11]*c+M[15];
   if(Math.min(z0,z1,z2)<.15)continue;
   const ax=(1+(M[0]*x+M[4]*y+M[8]*z+M[12])/z0)*W*.5,ay=(1-(M[1]*x+M[5]*y+M[9]*z+M[13])/z0)*H*.5;
   const bx=(1+(M[0]*X+M[4]*Y+M[8]*Z+M[12])/z1)*W*.5,by=(1-(M[1]*X+M[5]*Y+M[9]*Z+M[13])/z1)*H*.5;
   const cx=(1+(M[0]*a+M[4]*b+M[8]*c+M[12])/z2)*W*.5,cy=(1-(M[1]*a+M[5]*b+M[9]*c+M[13])/z2)*H*.5;
   const l=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),r=Math.min(W-1,Math.floor(Math.max(ax,bx,cx))),t=Math.max(0,Math.ceil(Math.min(ay,by,cy))),f=Math.min(H-1,Math.floor(Math.max(ay,by,cy)));
   if(l>r||t>f)continue;
   const det=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);if(Math.abs(det)<.001)continue;
   const hx=(by-cy)/det,hy=(cx-bx)/det,kx=(cy-ay)/det,ky=(ax-cx)/det;
   let nx=d[i+3]+d[i+9]+d[i+15],ny=d[i+4]+d[i+10]+d[i+16],nz=d[i+5]+d[i+11]+d[i+17];
   const vx=EYE[0]-x,vy=EYE[1]-y,vz=EYE[2]-z;
   const scale=(vx*nx+vy*ny+vz*nz<0?-1:1)/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1);
   nx*=scale;ny*=scale;nz*=scale;
   const lambert=.38+.65*Math.max(0,.3*nx+.79*ny+.53*nz)+.32*Math.max(0,-.83*nx+.2*ny+.51*nz)+.23*Math.max(0,.68*nx-.28*ny-.67*nz);
   const shine=Math.pow(Math.max(0,nx*.21+ny*.45+nz*.868),21)*mesh.spec*175;
   const red=col[0]*lambert*255+shine,green=col[1]*lambert*255+shine,blue=col[2]*lambert*255+shine;
   for(let py=t;py<=f;py++){
    let u=hx*(l-cx)+hy*(py-cy),v=kx*(l-cx)+ky*(py-cy),j=py*W+l;
    for(let px=l;px<=r;px++,j++,u+=hx,v+=kx){
     if(u<-.00001||v<-.00001||u+v>1.00001)continue;
     const dep=u/z0+v/z1+(1-u-v)/z2;if(dep<=depth[j])continue;
     depth[j]=dep;const q=j*4;pixels[q]=red;pixels[q+1]=green;pixels[q+2]=blue;pixels[q+3]=255;
    }
   }
  }
 }
 ctx.putImageData(surface,0,0);
}
let AZ = 30, EL = 14;
function drawFrame(az, el) {
  const tg = TG, r = RAD, A = az * Math.PI / 180, E = el * Math.PI / 180;
  EYE = [tg[0] + r * Math.cos(E) * Math.sin(A), tg[1] + r * Math.sin(E), tg[2] + r * Math.cos(E) * Math.cos(A)];
  VP = mat4mul(persp(30 * Math.PI / 180, W / H, 0.05, 80), lookAt(EYE, tg, [0, 1, 0]));
  if(!gl){paintMeshCPU()}else{
  gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.uniformMatrix4fv(loc.uVP, false, VP); gl.uniform3fv(loc.uEye, EYE);
  gl.disable(gl.BLEND); gl.depthMask(true); meshes.forEach(m=>{if(!m.cover||covered)draw(m)});
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); transp.forEach(m => { if(m.cover)return; if (!(m.sh && EYE[1] < -0.95)) draw(m); }); gl.depthMask(true); gl.disable(gl.BLEND);
  ctx.clearRect(0, 0, W, H); ctx.drawImage(glc, 0, 0);}
  // texto de la etiqueta (solo si mira hacia la cámara)
  const lc = LABEL ? LABEL.lc : V(0, -9, 0);
  if (!covered && LABEL && EYE[2] - RX(lc)[2] > 0.25) {
    const p0 = project(RX(LABEL.a)), p1 = project(RX(LABEL.b)), p3 = project(RX(LABEL.c));
    ctx.save(); ctx.setTransform((p1[0] - p0[0]) / 360, (p1[1] - p0[1]) / 360, (p3[0] - p0[0]) / 260, (p3[1] - p0[1]) / 260, p0[0], p0[1]);
    ctx.fillStyle = '#1b1b1b'; ctx.font = '600 56px "Times New Roman", serif'; ctx.fillText('10Y160 21#', 30, 100); ctx.fillStyle = '#555'; ctx.font = '400 38px "Times New Roman", serif'; ctx.fillText('2024. 12. 18. 2', 50, 180); ctx.restore();
  }
}

const coverSwitch=controller.querySelector('[data-cover]');
const anchors=[V(-.07,3.78,.94),V(1.768,1.36,.875),V(0,0,1.68)];
function markParts(){
 const guides=controller.querySelector('.partGuides');
 guides.replaceChildren();
 controller.querySelectorAll('[data-point]').forEach((btn,i)=>{
  const [x,y]=project(anchors[i]);
  const ax=100*x/W,ay=100*y/H,ex=i===1?84:15;
  btn.style.left=ex+'%';btn.style.top=ay+'%';
  if(!covered){
   const guide=document.createElementNS('http://www.w3.org/2000/svg','g');
   guide.innerHTML=`<path d="M ${ex} ${ay} L ${ax} ${ay}"/><circle cx="${ax}" cy="${ay}" r=".9"/>`;
   guides.appendChild(guide);
  }
  btn.hidden=covered;
 });
}
let drag=null,raf=0,stopped=false,zoom=false;
const clamp=v=>Math.min(80,Math.max(-80,v));
const redraw=()=>{if(!raf&&!stopped)raf=requestAnimationFrame(()=>{raf=0;if(out.isConnected&&!stopped)drawFrame(AZ,EL)})};
function view(){
 TG=zoom?V(.52,.10,.25):V(.55,2.35,.50);
 RAD=zoom?5.7:15.1; EL=zoom?13:8; AZ=zoom?-20:22;
 if(coverSwitch){
  coverSwitch.textContent=covered?'Ver interior':'Ver con tapa';
  coverSwitch.setAttribute('aria-pressed',String(covered));
 }
 if(hero){
   controller.classList.toggle('covered',covered);
   controller.querySelector('[data-guide]').textContent=covered?'Toca «Ver interior» para explorar las piezas':'Toca los puntos para explorar el equipo';
   drawFrame(AZ,EL); markParts(); return;
 }
 controller.querySelector('[data-turn="detail"]').textContent=zoom?'Equipo completo':'Acercar al cuerpo de agua y gas';
 controller.querySelector('[data-explain]').textContent=covered?'Gira el calefón o toca «Ver interior» para ver sus piezas.':zoom?'Fíjate en la posición de los cuerpos de agua y gas. Gira el modelo para ver cómo están unidos.':'Arrastra el equipo o usa las flechas para girarlo.';
 drawFrame(AZ,EL);
}
if(coverSwitch)coverSwitch.onclick=()=>{covered=!covered;zoom=false;view()};
if(hero){
 view();
 return ()=>{stopped=true;gl?.getExtension('WEBGL_lose_context')?.loseContext()};
}
out.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;drag=[e.clientX,e.clientY,AZ,EL];out.setPointerCapture(e.pointerId)});
out.addEventListener('pointermove',e=>{if(!drag||!e.isPrimary)return;AZ=drag[2]-(e.clientX-drag[0])*.68;EL=clamp(drag[3]+(e.clientY-drag[1])*.45);redraw()});
for(const ev of ['pointerup','pointercancel','lostpointercapture'])out.addEventListener(ev,()=>drag=null);
out.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();AZ+=e.key==='ArrowLeft'?-20:e.key==='ArrowRight'?20:0;EL=clamp(EL+(e.key==='ArrowUp'?10:e.key==='ArrowDown'?-10:0));redraw()});
controller.onclick=e=>{const turn=e.target.closest('[data-turn]')?.dataset.turn;if(!turn)return;if(turn==='detail'){covered=false;zoom=!zoom;view()}else{AZ+=Number(turn);redraw()}};
view();
return ()=>{stopped=true;cancelAnimationFrame(raf);gl?.getExtension('WEBGL_lose_context')?.loseContext()};
}
