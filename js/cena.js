// A casa da logo. A câmera entra pela porta em formato de coração, percorre os cômodos
// enquanto os móveis se montam e recua até mostrar a casa inteira. Tudo é função do scroll (0 a 1).
import * as T from '../vendor/three.module.min.js';

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k;
const suave = k => k * k * k * (k * (k * 6 - 15) + 10);
const faixa = (p, a, b) => suave(cl((p - a) / (b - a)));
const saida = k => 1 - Math.pow(1 - k, 4);
const V = (x, y, z) => new T.Vector3(x, y, z);

/* medidas da casa, em metros */
const L = 4.4, H = 2.7, F = 3.5, E = .16, LARG = L * 3;
const BEIRAL = 3.75, CUME = 7.35, PISO2 = H + E;
export const CENTROS = { sala: V(L * .5, 1.35, 0), jantar: V(L * 1.5, 1.35, 0), cozinha: V(L * 2.5, 1.35, 0), quarto: V(LARG / 2, PISO2 + 1.5, 0) };
const PORTA = V(L * .5, 1.45, 1.3);

/* ---------- texturas desenhadas em canvas ---------- */
function tela(n, f, rep = 1, cor = true) {
  const c = document.createElement('canvas'); c.width = c.height = n; f(c.getContext('2d'), n);
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep, rep); t.anisotropy = 8; if (cor) t.colorSpace = T.SRGBColorSpace; return t;
}
let semente = 7; const rnd = () => (semente = (semente * 16807) % 2147483647) / 2147483647;
const madeira = (base, veio, n = 90) => tela(512, (x, s) => {
  x.fillStyle = base; x.fillRect(0, 0, s, s);
  for (let i = 0; i < n; i++) {
    const y = rnd() * s, a = 2 + rnd() * 7, f = rnd() * 6; x.strokeStyle = veio; x.globalAlpha = .05 + rnd() * .2; x.lineWidth = .6 + rnd() * 2.4; x.beginPath();
    for (let u = 0; u <= s; u += 16) x.lineTo(u, y + Math.sin(u / s * Math.PI * 2 + f) * a); x.stroke();
  }
});
const tacos = () => tela(1024, (x, s) => {
  const h = s / 8; for (let l = 0; l < 8; l++) for (let c = -1; c < 3; c++) {
    const w = s / 2, o = (l % 2) * w / 2 + c * w; x.fillStyle = `hsl(${30 + rnd() * 5} ${36 + rnd() * 8}% ${60 + rnd() * 8}%)`; x.fillRect(o, l * h, w - 2, h - 2);
    for (let i = 0; i < 16; i++) { x.strokeStyle = '#7a5230'; x.globalAlpha = .05 + rnd() * .12; x.beginPath(); const y = l * h + rnd() * h; x.moveTo(o, y); x.lineTo(o + w - 2, y + rnd() * 5 - 2); x.stroke(); } x.globalAlpha = 1;
  }
});
const azulejo = () => tela(512, (x, s) => {
  const q = s / 4; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const t = (i * 3 + j * 5) % 4, X = i * q, Y = j * q, c = ['#2f3235', '#7d8285', '#b9bcbb', '#55595c'][t];
    x.fillStyle = '#eeebe2'; x.fillRect(X, Y, q - 3, q - 3); x.strokeStyle = x.fillStyle = c; x.lineWidth = 6; x.save(); x.translate(X + q / 2, Y + q / 2);
    if (t === 0) { x.rotate(Math.PI / 4); x.strokeRect(-32, -32, 64, 64); x.fillRect(-13, -13, 26, 26); }
    if (t === 1) { for (let a = 0; a < 4; a++) { x.rotate(Math.PI / 2); x.beginPath(); x.arc(q / 2, q / 2, q / 2 - 10, Math.PI, Math.PI * 1.5); x.stroke(); } }
    if (t === 2) { for (let a = 0; a < 8; a++) { x.rotate(Math.PI / 4); x.beginPath(); x.ellipse(0, -30, 9, 24, 0, 0, 7); x.fill(); } }
    if (t === 3) { x.beginPath(); x.arc(0, 0, 40, 0, 7); x.stroke(); x.beginPath(); x.arc(0, 0, 16, 0, 7); x.fill(); } x.restore();
  }
});
const trama = (a, b) => tela(256, (x, s) => { x.fillStyle = a; x.fillRect(0, 0, s, s); for (let i = 0; i < 9000; i++) { x.globalAlpha = .04 + rnd() * .09; x.fillStyle = rnd() > .4 ? b : '#fff'; x.fillRect(rnd() * s, rnd() * s, 1 + rnd() * 3, 1); } });
const tv = () => tela(512, (x, s) => {
  const g = x.createLinearGradient(0, 0, s, s); g.addColorStop(0, '#4c1216'); g.addColorStop(1, '#c52d33'); x.fillStyle = g; x.fillRect(0, 0, s, s);
  x.save(); x.translate(s / 2, s / 2); x.scale(.56, 1); x.fillStyle = '#e8dcb0'; x.beginPath(); x.moveTo(0, 70); x.bezierCurveTo(-120, -10, -80, -100, 0, -45); x.bezierCurveTo(80, -100, 120, -10, 0, 70); x.fill(); x.restore();
});
const manchaT = () => tela(128, (x, s) => { const g = x.createRadialGradient(64, 64, 4, 64, 64, 63); g.addColorStop(0, 'rgba(40,18,8,.62)'); g.addColorStop(.55, 'rgba(40,18,8,.3)'); g.addColorStop(1, 'rgba(40,18,8,0)'); x.fillStyle = g; x.fillRect(0, 0, s, s); });

/* ---------- geometria ---------- */
function uvCaixa(g, w, h, d, esc) { // projeta a textura em metros, com o veio no sentido do comprimento
  const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, D = [w, h, d], e = rnd();
  for (let i = 0; i < p.count; i++) {
    const N = [Math.abs(n.getX(i)), Math.abs(n.getY(i)), Math.abs(n.getZ(i))], k = N.indexOf(Math.max(...N)), P = [p.getX(i), p.getY(i), p.getZ(i)];
    let [a, b] = [0, 1, 2].filter(q => q !== k); if (D[b] > D[a]) [a, b] = [b, a]; u.setXY(i, P[a] * esc + e, P[b] * esc + e * 3);
  } return g;
}
function caixa(w, h, d, r = .012, s = 2, esc = .8) {
  r = Math.min(r, w / 2 - .0005, h / 2 - .0005, d / 2 - .0005); const n = s * 2 + 1, g = new T.BoxGeometry(1, 1, 1, n, n, n), p = g.attributes.position, m = g.attributes.normal, v = V(), q = V(), B = V(w / 2 - r, h / 2 - r, d / 2 - r);
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); q.copy(v).normalize(); p.setXYZ(i, B.x * Math.sign(v.x) + q.x * r, B.y * Math.sign(v.y) + q.y * r, B.z * Math.sign(v.z) + q.z * r); m.setXYZ(i, q.x, q.y, q.z); }
  return uvCaixa(g, w, h, d, esc);
}
function almofada(w, h, d, nx = 0, ny = 0, fundo = .035, seg = 30) { // estofado macio, com capitonê opcional
  const g = new T.BoxGeometry(w, h, d, seg, Math.max(8, Math.round(seg * h / w)), 6), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const u = x / w * 2, v = y / h * 2, k = z / d * 2;
    const borda = Math.sqrt(Math.max(0, (1 - Math.pow(Math.abs(u), 7)) * (1 - Math.pow(Math.abs(v), 7)))); z *= .4 + .6 * borda;
    const c = 1 - .07 * Math.pow(Math.abs(k), 4) * (d / Math.min(w, h)); x *= c; y *= c;
    if (nx && k > .6) { let s = 0; for (let a = 1; a < nx; a++) s += Math.exp(-Math.pow((u + 1 - 2 * a / nx) * w * 22, 2) * .12); for (let a = 1; a < ny; a++) s += Math.exp(-Math.pow((v + 1 - 2 * a / ny) * h * 22, 2) * .12); z -= fundo * Math.min(1.5, s) * borda; }
    p.setXYZ(i, x, y, z);
  } g.computeVertexNormals(); return uvCaixa(g, w, h, d, 2.2);
}
const cil = (a, b, h, s = 20) => new T.CylinderGeometry(a, b, h, s);
const bola = (r, s = 18) => new T.SphereGeometry(r, s, Math.round(s * .7));
const torno = (pts, s = 28) => new T.LatheGeometry(pts.map(q => new T.Vector2(q[0], q[1])), s);
function junta(gs) {
  let nv = 0, ni = 0; for (const g of gs) { nv += g.attributes.position.count; ni += g.index.count; }
  const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), U = new Float32Array(nv * 2), I = new Uint32Array(ni); let v = 0, i = 0;
  for (const g of gs) { P.set(g.attributes.position.array, v * 3); N.set(g.attributes.normal.array, v * 3); U.set(g.attributes.uv.array, v * 2); for (let k = 0; k < g.index.count; k++) I[i + k] = g.index.array[k] + v; v += g.attributes.position.count; i += g.index.count; }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); g.setAttribute('uv', new T.BufferAttribute(U, 2)); g.setIndex(new T.BufferAttribute(I, 1)); return g;
}
function indexada(g) { if (!g.index) { const n = g.attributes.position.count; g.setIndex([...Array(n).keys()]); } return g; }

/* a logo, nas coordenadas do desenho original (960 x 1080) */
const pts = a => a.map(([x, y]) => new T.Vector2(x, -y));
const CASA_A = [[118, 805], [118, 375], [480, 168], [842, 375], [842, 805], [300, 805], [300, 400], [397, 345], [397, 708], [744, 708], [744, 428], [480, 278], [216, 428], [216, 805]];
const CHAMINE = [[300, 168], [397, 168], [397, 190], [300, 245]];
const K = .0098, CX = 569, CY = 535; // escala e centro do coração
function coracao(s = 1) { // caminho do coração da logo, centrado em 0
  const f = new T.Shape(), q = (x, y) => [x * K * s, -y * K * s], m = (n, ...a) => f[n](...a.reduce((r, _, i) => i % 2 ? r : [...r, ...q(a[i], a[i + 1])], []));
  m('moveTo', 0, 73); m('lineTo', -76, 3); m('bezierCurveTo', -112, -38, -78, -70, -44, -66); m('bezierCurveTo', -22, -63, -6, -48, 0, -34); m('bezierCurveTo', 6, -48, 22, -63, 44, -66); m('bezierCurveTo', 78, -70, 112, -38, 76, 3); m('lineTo', 0, 73); return f;
}

export function criaCena(canvas, { celular }) {
  const R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', alpha: true });
  R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1.02; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false;
  const S = new T.Scene(), C = new T.PerspectiveCamera(34, 1, .05, 80);

  { // reflexo de estúdio simples
    const s = new T.Scene(), g = new T.BoxGeometry(), a = (c, i, x, y, z, w, h, d) => { const m = new T.Mesh(g, new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.scale.set(w, h, d); s.add(m); };
    a('#8a7663', .55, 0, 0, 0, 20, 12, 20); a('#fff1da', 5, -4, 5.8, 4, 6, .1, 5); a('#ffe2bd', 3, 9.8, 1, 2, .1, 5, 5); a('#dfe9ff', 1.6, 0, 2, 9.8, 8, 4, .1);
    const pm = new T.PMREMGenerator(R); S.environment = pm.fromScene(s, .035).texture; pm.dispose();
  }
  const M = (o) => new T.MeshStandardMaterial({ roughness: .7, envMapIntensity: .55, ...o });
  const fabric = trama('#ab5530', '#7d3517'), tramaClara = trama('#ddd3c0', '#a7977c');
  const mat = {
    mel: M({ map: madeira('#b07c4b', '#6b3a14'), roughness: .5 }), noz: M({ map: madeira('#8d5528', '#4b260c'), roughness: .5 }), ripa: M({ map: madeira('#b88a56', '#74431a'), roughness: .55 }),
    off: M({ color: '#ece4d3', roughness: .38 }), branco: M({ color: '#f6f2e9', roughness: .3 }), parede: M({ color: '#eae4d6', roughness: .95 }), parede2: M({ color: '#d5c9ae', roughness: .95 }), verde: M({ color: '#a9b096', roughness: .95 }), rosa: M({ color: '#cfb5a4', roughness: .95 }),
    casa: M({ color: '#e4dabb', roughness: .7 }), vermelho: M({ color: '#b2353f', roughness: .8, envMapIntensity: .18 }), tecidoV: M({ color: '#b8242b', roughness: .9 }), creme: M({ color: '#e3d9b6', roughness: .55 }),
    terra: M({ map: fabric, roughness: .9, envMapIntensity: .3 }), linho: M({ map: tramaClara, roughness: .95 }), lencol: M({ color: '#f3eee3', roughness: .95 }),
    piso: M({ map: tacos(), roughness: .42 }), ladrilho: M({ map: tela(256, (x, s) => { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { x.fillStyle = (i + j) % 2 ? '#8e8d89' : '#e2dfd7'; x.fillRect(i * 128, j * 128, 128, 128); } }), roughness: .3 }), azulejo: M({ map: azulejo(), roughness: .25 }),
    tapete: M({ map: trama('#e7dfcf', '#b7a98d'), roughness: 1 }), preto: M({ color: '#1c1a19', roughness: .3 }), aco: M({ color: '#b9b7b2', roughness: .28, metalness: .85 }), ouro: M({ color: '#c99a4b', roughness: .28, metalness: .9 }),
    folha: M({ color: '#3f6b35', roughness: .65, side: T.DoubleSide }), vaso: M({ color: '#b9663c', roughness: .6 }), luz: new T.MeshBasicMaterial({ color: new T.Color('#ffd89a').multiplyScalar(1.25), toneMapped: false }), led: new T.MeshBasicMaterial({ color: '#ffe3ac', toneMapped: false }),
    tela: new T.MeshBasicMaterial({ map: tv(), toneMapped: false }), vidro: new T.MeshStandardMaterial({ color: '#e9d8ad', transparent: true, opacity: .32, roughness: .08, envMapIntensity: 1.2 }), mancha: new T.MeshBasicMaterial({ map: manchaT(), transparent: true, depthWrite: false }),
  };
  const SEM_SOMBRA = new Set(['luz', 'led', 'tela', 'vidro', 'mancha']);

  /* peça = grupo que chega voando e encaixa. comodo null = parte fixa da casa */
  const pecas = [];
  function peca(comodo, ordem, at, de, monta) {
    const por = {}; const m4 = new T.Matrix4(), e = new T.Euler();
    const add = (m, g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { indexada(g).applyMatrix4(m4.makeRotationFromEuler(e.set(rx, ry, rz)).setPosition(x, y, z)); (por[m] ||= []).push(g); };
    monta(add); const G = new T.Group();
    for (const m in por) { const me = new T.Mesh(junta(por[m]), mat[m]); por[m].forEach(g => g.dispose()); me.castShadow = !SEM_SOMBRA.has(m); me.receiveShadow = !SEM_SOMBRA.has(m); if (m === 'mancha') me.renderOrder = 1; if (m === 'vidro') me.renderOrder = 2; G.add(me); }
    G.position.set(...at); S.add(G); if (comodo) pecas.push({ G, comodo, ordem, at: V(...at), de: { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, ...de }, k: -1 }); return G;
  }
  const sombra = (add, w, d, x = 0, z = 0) => { const g = new T.PlaneGeometry(w, d); add('mancha', g, x, .012, z, -Math.PI / 2); };
  const planta = (add, x, y, z, n, alt, aberto, larg = .13) => { for (let i = 0; i < n; i++) { const a = i / n * 6.283 + rnd(), h = alt * (.65 + rnd() * .5), g = new T.PlaneGeometry(larg, h, 2, 8), p = g.attributes.position; for (let k = 0; k < p.count; k++) { const t = cl((p.getY(k) + h / 2) / h), w = Math.sin(Math.pow(t, .7) * Math.PI) * 1.1 + .06, X = p.getX(k) * w; p.setXYZ(k, X, t * h * (1 - t * .28 * aberto), t * t * aberto * h * .75 + Math.abs(X) * .4); } g.computeVertexNormals(); add('folha', g, x, y, z, 0, a, 0); } };
  const cadeira = (add, x, z, ry) => { // cadeira de madeira com assento estofado
    const c = Math.cos(ry), s = Math.sin(ry), q = (m, g, a, y, b, rx = 0) => { g.rotateX(rx); add(m, g, x + a * c + b * s, y, z - a * s + b * c, 0, ry); };
    for (const a of [-.19, .19]) { q('mel', caixa(.042, .46, .042, .012), a, .23, .19); q('mel', caixa(.042, .94, .046, .012), a, .47, -.2, -.07); }
    q('mel', caixa(.44, .05, .42, .015), 0, .44, 0); q('linho', almofada(.43, .42, .07, 0, 0, 0, 12), 0, .49, 0, -Math.PI / 2); q('mel', caixa(.42, .11, .028, .012), 0, .85, -.225, -.07); q('mel', caixa(.42, .07, .026, .012), 0, .68, -.21, -.07);
  };

  /* ---------- estrutura ---------- */
  const piso = (x, y, w, m, esc) => peca(null, 0, [0, 0, 0], {}, a => { const g = new T.PlaneGeometry(w, F); const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * w * esc, u.getY(i) * F * esc); a(m, g, x + w / 2, y + .002, -F / 2, -Math.PI / 2); });
  piso(0, 0, L, 'piso', .42); piso(L, 0, L, 'piso', .42); piso(L * 2, 0, L, 'ladrilho', 1.1); piso(0, PISO2, LARG, 'piso', .42);
  const fundo = (x, m) => peca(null, 0, [0, 0, 0], {}, a => a(m, new T.PlaneGeometry(L, H), x + L / 2, H / 2, -F));
  fundo(0, 'parede'); fundo(L, 'verde'); fundo(L * 2, 'parede');
  const empena = (z, m) => { const s = new T.Shape(); s.moveTo(0, PISO2); s.lineTo(LARG, PISO2); s.lineTo(LARG, BEIRAL); s.lineTo(LARG / 2, CUME); s.lineTo(0, BEIRAL); peca(null, 0, [0, 0, 0], {}, a => a(m, new T.ShapeGeometry(s), 0, 0, z)); };
  empena(-F, 'rosa');
  peca(null, 0, [0, 0, 0], {}, a => {
    const z = -F / 2 + .06, d = F + .12; // paredes, lajes e telhado em corte, na cor da logo
    for (const x of [-E / 2, L, L * 2, LARG + E / 2]) a('casa', new T.BoxGeometry(E, x < 0 || x > LARG ? BEIRAL + .1 : H + .02, d), x, (x < 0 || x > LARG ? BEIRAL + .1 : H) / 2, z);
    a('casa', new T.BoxGeometry(LARG + E * 2, E, d), LARG / 2, H + E / 2, z); a('casa', new T.BoxGeometry(LARG + E * 2, .3, d + .1), LARG / 2, -.152, z);
    const c = Math.hypot(LARG / 2, CUME - BEIRAL), an = Math.atan2(CUME - BEIRAL, LARG / 2); for (const s of [-1, 1]) a('casa', new T.BoxGeometry(c + .62, .24, d + .3), LARG / 2 + s * (LARG / 4 + .15), (BEIRAL + CUME) / 2 + .03, z, 0, 0, -s * an);
    a('casa', new T.BoxGeometry(.62, 1.7, .62), 2.5, 5.9, -1.2);
    for (const x of [3.1, LARG - 3.1]) a('parede2', new T.BoxGeometry(.08, 2.45, F), x, PISO2 + 1.22, -F / 2); // paredes do quarto
    for (const x of [L * .5, L * 1.5]) a('branco', new T.BoxGeometry(L - E, .09, .02), x, .045, -F + .01);
    // rodapé de azulejo da cozinha
    const g = new T.PlaneGeometry(L, 1.5), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * L * 1.3, u.getY(i) * 1.5 * 1.3); a('azulejo', g, L * 2.5, 1.35, -F + .006);
  });

  /* ---------- sala: sofá terracota, painel e rack ---------- */
  peca(null, 0, [L * .5, 0, -1.45], {}, a => { a('tapete', caixa(3.1, .025, 2, .01), 0, .014, .1); });
  peca(null, 0, [.42, 0, -2.95], {}, a => { a('vaso', torno([[0, 0], [.13, 0], [.18, .2], [.15, .34], [.13, .34], [.13, .3], [0, .3]])); planta(a, 0, .3, 0, 16, 1.05, 1.1, .16); sombra(a, .8, .8); });
  const SX = L * .5 + .12;
  peca('sala', 0, [SX, .25, -1.35], { y: 2.6, rx: .5 }, a => { a('terra', caixa(1.86, .34, .98, .05, 3, 2.2), 0, 0, 0); a('preto', caixa(1.7, .06, .8, .01), 0, -.21, 0); });
  for (const s of [-1, 1]) {
    peca('sala', 1 + (s > 0) * .4, [SX + s * 1.07, .36, -1.35], { x: s * 2.4, ry: s * 1.2 }, a => a('terra', caixa(.3, .66, 1.04, .09, 4, 2.2)));
    peca('sala', 2 + (s > 0) * .4, [SX + s * .465, .5, -1.22], { z: 3.2, y: .6, rx: -.7 }, a => { const g = almofada(.92, 1.06, .2, 2, 2, .02); g.rotateX(-Math.PI / 2); a('terra', g); });
    peca('sala', 3 + (s > 0) * .4, [SX + s * .465, .86, -1.74], { y: 2.3, rz: s * 1.3 }, a => { const g = almofada(.92, .68, .24, 4, 3, .05, 40); g.rotateX(-.2); a('terra', g); const r = almofada(.84, .2, .18, 0, 0, 0, 20); a('terra', r, 0, -.2, .2, -.2); });
  }
  peca('sala', 4.4, [SX - .62, .72, -1.36], { y: 1.5, rz: 2 }, a => a('linho', almofada(.42, .42, .15, 0, 0, 0, 14), 0, 0, 0, -.35, .2, .1));
  peca('sala', .6, [1.95, 1.6, -F + .05], { x: -4.6 }, a => { a('off', caixa(2.5, 1.5, .05, .008)); for (const y of [-.36, .4]) a('parede2', new T.BoxGeometry(2.5, .012, .004), 0, y, .027); });
  peca('sala', 1.4, [3.62, 1.35, -F + .05], { y: 3 }, a => { for (let i = 0; i < 13; i++) a('ripa', caixa(.036, 2.6, .05, .006, 1), (i - 6) * .063, 0, 0); a('noz', new T.BoxGeometry(.84, 2.6, .02), 0, 0, -.03); });
  peca('sala', 2.6, [1.95, 1.72, -F + .11], { z: 3.4, ry: .8 }, a => { a('preto', caixa(1.5, .86, .045, .012)); const g = new T.PlaneGeometry(1.46, .82); a('tela', g, 0, 0, .024); });
  peca('sala', 1.9, [1.95, .62, -F + .25], { x: -4.2, rz: -.2 }, a => { a('off', caixa(2.6, .28, .4, .012)); a('led', new T.BoxGeometry(.72, .2, .01), .1, 0, .197); a('vidro', new T.BoxGeometry(.74, .21, .01), .1, 0, .206); a('ouro', new T.TorusGeometry(.1, .012, 10, 36), -.75, .26, 0); a('vaso', torno([[0, 0], [.05, 0], [.07, .09], [.04, .2], [.03, .2], [0, .18]]), .95, .14, 0); planta(a, .95, .32, 0, 7, .3, 1, .05); });
  peca('sala', 3.2, [3.78, 0, -2.2], { y: 2.8, ry: 2 }, a => { for (let i = 0; i < 3; i++) { const t = i / 3 * 6.283; a('mel', cil(.014, .018, 1.22, 10), Math.sin(t) * .13, .61, Math.cos(t) * .13, -Math.cos(t) * .16, 0, Math.sin(t) * .16); } a('luz', cil(.17, .23, .34, 28), 0, 1.36, 0); sombra(a, .7, .7); });
  peca('sala', 4, [L * .5 - .1, 0, -.42], { z: 2.6, ry: -1.4 }, a => { a('branco', caixa(1.1, .13, .54, .04, 3), 0, .26, 0); a('mel', caixa(1.14, .03, .58, .014), 0, .34, 0); for (const x of [-.4, .4]) for (const z of [-.17, .17]) a('mel', cil(.02, .014, .2, 10), x, .1, z); a('preto', torno([[0, 0], [.09, 0], [.17, .05], [.16, .055], [0, .02]]), .2, .355, 0); for (const [x, z, r] of [[.14, .02, .05], [.25, .02, .058], [.2, -.06, .045]]) a('ouro', bola(r), x, .41, z); sombra(a, 1.6, 1); });
  peca('sala', 0, [SX, 0, -1.35], {}, a => sombra(a, 3.1, 1.7));

  /* ---------- jantar: mesa de tampo claro, cadeiras e cristaleira ---------- */
  const JX = L * 1.5;
  peca(null, 0, [JX, 0, -1.6], {}, a => a('tecidoV', caixa(3.2, .02, 2.3, .008), 0, .012, 0));
  peca('jantar', 0, [JX, .72, -1.6], { y: 2.6, rz: .35 }, a => { a('branco', caixa(1.9, .04, .9, .018, 3), 0, .03, 0); a('mel', caixa(1.8, .07, .8, .012), 0, -.025, 0); });
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z], i) => peca('jantar', .5 + i * .22, [JX + x * .84, .35, -1.6 + z * .35], { y: -1.7, ry: 2 }, a => a('mel', caixa(.075, .7, .075, .02))));
  [[-.48, -2.28, 0], [.48, -2.28, 0], [-.48, -.92, Math.PI], [.48, -.92, Math.PI], [-1.28, -1.6, Math.PI / 2], [1.28, -1.6, -Math.PI / 2]].forEach(([x, z, r], i) => peca('jantar', 1.4 + i * .34, [JX + x, .02, z], { x: x * 2.4, z: (z + 1.6) * 2.6, ry: 2.4 }, a => { cadeira(a, 0, 0, r); sombra(a, .8, .8); }));
  peca('jantar', 3.4, [JX, .77, -1.6], { y: 1.6 }, a => {
    for (const [x, z] of [[-.48, -.25], [.48, -.25], [-.48, .25], [.48, .25], [-.76, 0], [.76, 0]]) { a('ouro', cil(.15, .14, .008, 36), x, .006, z); a('branco', torno([[0, .012], [.08, .012], [.125, .026], [.12, .03], [0, .018]]), x, 0, z); a('tecidoV', caixa(.1, .02, .05, .009), x, .035, z, 0, .6); }
    a('vaso', torno([[0, 0], [.07, 0], [.1, .08], [.05, .19], [.04, .19], [0, .17]])); planta(a, 0, .17, 0, 12, .36, 1, .07); for (let i = 0; i < 7; i++) a('vermelho', bola(.028, 10), Math.sin(i * 2.4) * .12, .3 + (i % 3) * .06, Math.cos(i * 2.4) * .12);
  });
  peca('jantar', 1, [JX - 1.3, 1.06, -F + .26], { x: -3.8 }, a => { // cristaleira com luz
    for (const x of [-.46, .46]) a('mel', caixa(.04, 1.8, .42, .008), x, 0, 0); for (const y of [-.9, -.28, .9]) a('mel', caixa(.96, .04, .42, .008), 0, y, 0); a('led', new T.BoxGeometry(.88, 1.14, .01), 0, .31, -.18);
    for (const y of [.12, .5]) { a('vidro', new T.BoxGeometry(.88, .012, .34), 0, y, 0); for (let i = -1; i < 2; i++) a(i ? 'vaso' : 'ouro', i ? torno([[0, 0], [.05, 0], [.01, .02], [.01, .09], [.05, .13], [.045, .2], [.04, .2], [0, .12]]) : cil(.13, .13, .012, 32), i * .27, y + (i ? .01 : .14), 0, i ? 0 : 1.4); }
    for (let i = 0; i < 15; i++) a('ripa', caixa(.04, .56, .024, .005, 1), (i - 7) * .06, -.6, .215); for (const x of [-.4, .4]) a('mel', cil(.03, .018, .16, 10), x, -.98, .1); sombra(a, 1.3, .8, 0, 0);
  });
  peca('jantar', 2.4, [JX, 2.05, -1.6], { y: 1.5 }, a => { a('preto', cil(.005, .005, .66, 6), 0, .33, 0); a('creme', torno([[.04, .16], [.1, .13], [.26, 0], [.25, 0], [.09, .12], [0, .14]], 36)); a('luz', bola(.07), 0, .03, 0); });
  peca('jantar', 3, [JX + 1.25, 1.55, -F + .03], { z: 2, rz: 1 }, a => { for (const [x, y, w, h] of [[-.3, .1, .5, .7], [.32, -.02, .46, .46]]) { a('mel', caixa(w, h, .03, .006), x, y, 0); a('branco', new T.BoxGeometry(w - .06, h - .06, .01), x, y, .013); a('vermelho', new T.TorusGeometry(w * .18, .012, 8, 32), x, y, .02); } });

  /* ---------- cozinha: a composição de 5 peças da loja ---------- */
  const KX = L * 2.5, kz = -F + .28;
  const gaveta = (a, x, y, w, h, z = .255) => { a('off', caixa(w - .02, h - .02, .03, .006), x, y, z); a('aco', caixa(w - .05, .022, .02, .006), x, y + h / 2 - .03, z + .022); };
  peca('cozinha', 0, [KX - 1.22, .5, kz], { x: -2.6, y: .4 }, a => { a('mel', caixa(.8, .86, .5, .008)); for (const [y, h] of [[.29, .24], [.03, .28], [-.27, .3]]) gaveta(a, 0, y, .76, h); for (const x of [-.34, .34]) a('aco', cil(.02, .02, .12, 10), x, -.48, .16); sombra(a, 1.1, .9, 0, .05); });
  peca('cozinha', 1, [KX - .29, .46, kz], { z: 3.2 }, a => { a('mel', caixa(1.04, .78, .5, .008)); a('branco', caixa(1.06, .035, .54, .008), 0, .405, .01); for (const [y, h] of [[.18, .36], [-.19, .36]]) gaveta(a, -.25, y, .5, h); for (const [y, h] of [[.26, .2], [.04, .22], [-.22, .28]]) gaveta(a, .26, y, .5, h); for (const x of [-.45, .45]) a('aco', cil(.02, .02, .12, 10), x, -.44, .16); sombra(a, 1.4, .9, 0, .05); });
  peca('cozinha', 1.5, [KX + .64, .46, kz], { x: 3 }, a => { a('mel', caixa(.78, .78, .5, .008)); a('branco', caixa(.8, .035, .54, .008), 0, .405, .01); for (const [y, h] of [[.18, .36], [-.19, .36]]) gaveta(a, 0, y, .74, h); for (const x of [-.33, .33]) a('aco', cil(.02, .02, .12, 10), x, -.44, .16); sombra(a, 1.1, .9, 0, .05); });
  peca('cozinha', 2, [KX - 1.22, 1.5, kz], { y: 2.2, rz: -.4 }, a => { // paneleiro com vidro
    for (const x of [-.38, .38]) a('mel', caixa(.036, 1.14, .46, .008), x, 0, -.01); for (const y of [-.56, .56]) a('mel', caixa(.8, .036, .46, .008), 0, y, -.01); a('led', new T.BoxGeometry(.72, 1.06, .01), 0, 0, -.2);
    for (const y of [-.2, .16]) { a('mel', new T.BoxGeometry(.72, .02, .36), 0, y, -.02); } for (const y of [-.53, -.19, .17]) for (const x of [-.2, 0, .2]) a('branco', torno([[0, 0], [.05, 0], [.085, .09], [.08, .09], [0, .02]]), x, y, 0);
    for (const s of [-1, 1]) { a('vidro', new T.BoxGeometry(.36, 1.08, .012), s * .185, 0, .225); a('aco', caixa(.022, 1.08, .02, .004), s * .02, 0, .24); a('aco', caixa(.022, 1.08, .02, .004), s * .36, 0, .24); }
  });
  peca('cozinha', 2.6, [KX - .29, 1.8, kz - .04], { y: 1.8, x: 1 }, a => { a('mel', caixa(1.04, .54, .4, .008), 0, 0, -.03); a('noz', new T.BoxGeometry(.98, .22, .02), 0, .13, .172); for (let i = 0; i < 5; i++) a('vermelho', cil(.034, .034, .06, 14), (i - 2) * .17, .13, .19, Math.PI / 2); a('led', new T.BoxGeometry(.96, .2, .01), 0, -.13, .176); a('vidro', new T.BoxGeometry(.98, .22, .012), 0, -.13, .19); a('aco', caixa(1, .02, .02, .004), 0, -.23, .2); });
  peca('cozinha', 3, [KX + .64, 1.8, kz - .04], { x: 2.4, rz: .5 }, a => { a('mel', caixa(.78, .54, .4, .008), 0, 0, -.03); gaveta(a, 0, .13, .74, .25, .18); gaveta(a, 0, -.13, .74, .25, .18); });
  peca('cozinha', 3.6, [KX - .3, .9, kz], { y: 1.3 }, a => { a('preto', caixa(.22, .3, .26, .03, 3), -.28, .15, 0); a('aco', caixa(.14, .03, .16, .008), -.28, .07, .1); a('vermelho', torno([[0, 0], [.1, 0], [.12, .08], [.09, .16], [.02, .18], [.02, .2], [0, .21]]), .2, 0, .02); a('vermelho', new T.TorusGeometry(.07, .01, 8, 20, 3.1), .2, .16, .02); for (let i = 0; i < 3; i++) a('mel', caixa(.2 - i * .02, .3 - i * .05, .016, .008), .98 + i * .02, .16 - i * .02, -.12 + i * .03, -.12); a('branco', torno([[0, 0], [.07, 0], [.16, .08], [.15, .085], [0, .02]]), .74, 0, .06); for (const [x, z] of [[.7, .04], [.79, .04], [.74, .12]]) a('vaso', bola(.045, 12), x, .09, z); });
  peca('cozinha', 2.8, [KX + 1.62, 0, -2.5], { x: 2.4 }, a => { a('vaso', torno([[0, 0], [.12, 0], [.16, .2], [.13, .32], [.11, .32], [0, .28]])); planta(a, 0, .28, 0, 14, .95, 1.15, .13); sombra(a, .7, .7); });

  /* ---------- quarto: guarda-roupa ripado e cama ---------- */
  const QX = LARG / 2, qy = PISO2, GX = QX - 1.75, gz = -F + .32;
  peca(null, 0, [QX + 1.15, qy, -1.6], {}, a => a('tapete', caixa(2.9, .025, 2.4, .01), 0, .014, 0));
  peca('quarto', 0, [GX, qy + .1, gz], { y: 2.6, rz: .3 }, a => { a('mel', caixa(2.12, .06, .56, .008)); for (const x of [-.9, 0, .9]) a('branco', cil(.026, .022, .1, 10), x, -.06, .18); });
  for (const s of [-1, 1]) peca('quarto', .5 + (s > 0) * .25, [GX + s * 1.04, qy + 1.17, gz], { x: s * 3, ry: s }, a => { a('mel', caixa(.04, 2.1, .56, .008)); });
  peca('quarto', 1, [GX, qy + 1.17, gz - .25], { z: -1.2, y: 2.6 }, a => { a('noz', new T.BoxGeometry(2.06, 2.08, .02)); a('mel', caixa(2.04, .03, .4, .006), 0, .7, .22); a('aco', cil(.012, .012, 2, 10), 0, .6, .24, 0, 0, Math.PI / 2); for (let i = 0; i < 12; i++) a(['linho', 'tecidoV', 'lencol', 'terra'][i % 4], caixa(.05, .8 + (i % 3) * .12, .36, .02), -.85 + i * .15, .12 - (i % 3) * .06, .24); });
  peca('quarto', 1.5, [GX, qy + 2.25, gz], { y: 2.2, rz: -.3 }, a => a('mel', caixa(2.16, .07, .6, .008)));
  for (const s of [-1, 1]) peca('quarto', 2, [GX + s * .93, qy + 1.17, gz + .29], { z: 2.6, ry: s * 1.4 }, a => { for (let i = 0; i < 4; i++) a('ripa', caixa(.036, 2.04, .03, .006, 1), (i - 1.5) * .047, 0, 0); });
  for (let i = 0; i < 4; i++) { const w = .405, x = (i - 1.5) * w; peca('quarto', 2.3 + i * .25, [GX + x, qy + 1.17, gz + .295], { z: 2.8, y: .8, ry: (i % 2 ? -1 : 1) * 1.6 }, a => { a('branco', caixa(w - .012, 2.04, .03, .006)); a('mel', caixa(.028, .5, .03, .01), (i % 2 ? -1 : 1) * (w / 2 - .05), 0, .03); }); }
  const BX = QX + 1.35;
  peca('quarto', .4, [BX, qy + .62, -F + .07], { y: 2.4 }, a => { for (let i = 0; i < 4; i++) a('linho', almofada(.5, .84, .12, 0, 0, 0, 14), (i - 1.5) * .505, 0, .02); });
  peca('quarto', 1, [BX, qy + .24, -2.32], { z: 3, rx: .5 }, a => { a('noz', caixa(1.62, .26, 1.98, .02)); sombra(a, 2.2, 2.6, 0, 0); });
  peca('quarto', 1.6, [BX, qy + .5, -2.32], { y: 2.2, rz: .25 }, a => { const g = almofada(1.6, 1.98, .28, 0, 0, 0, 20); g.rotateX(-Math.PI / 2); a('lencol', g); });
  peca('quarto', 2.4, [BX, qy + .64, -1.95], { y: 1.9 }, a => { const g = almofada(1.72, 1.34, .16, 5, 4, .02, 40); g.rotateX(-Math.PI / 2); a('terra', g); a('terra', caixa(1.7, .3, .05, .025, 3), 0, -.12, .66); });
  for (const s of [-1, 1]) peca('quarto', 2.9 + (s > 0) * .25, [BX + s * .38, qy + .76, -3.02], { y: 1.6, rz: s }, a => a('lencol', almofada(.66, .42, .2, 0, 0, 0, 16), 0, 0, 0, -.9));
  peca('quarto', 2, [BX - 1.1, qy, -3.1], { x: -1, y: 2 }, a => { a('branco', caixa(.42, .34, .38, .02), 0, .34, 0); a('mel', caixa(.44, .03, .4, .01), 0, .53, 0); for (const x of [-.15, .15]) a('mel', cil(.018, .012, .18, 10), x, .09, .1); a('vaso', torno([[0, 0], [.07, 0], [.08, .08], [.02, .18], [.014, .24], [0, .24]]), 0, .545, 0); a('luz', cil(.09, .14, .18, 24), 0, .87, 0); sombra(a, .7, .6); });

  /* ---------- parede da frente com a logo em relevo e a porta de coração ---------- */
  const frente = new T.Group(); S.add(frente); frente.position.copy(PORTA);
  {
    const s = new T.Shape(); s.moveTo(-30, -22); s.lineTo(30, -22); s.lineTo(30, 24); s.lineTo(-30, 24); s.lineTo(-30, -22); s.holes.push(new T.Path(coracao().getPoints(20)));
    const wall = new T.Mesh(new T.ExtrudeGeometry(s, { depth: .3, bevelEnabled: false }), mat.vermelho); wall.position.z = -.3; wall.receiveShadow = true; frente.add(wall);
    const ex = { depth: .16, bevelEnabled: true, bevelSize: .025, bevelThickness: .03, bevelSegments: 4, curveSegments: 20 };
    for (const c of [CASA_A, CHAMINE]) { const f = new T.Shape(pts(c.map(([x, y]) => [(x - CX) * K, (y - CY) * K]))); const m = new T.Mesh(new T.ExtrudeGeometry(f, ex), mat.creme); m.castShadow = m.receiveShadow = true; m.position.z = .02; frente.add(m); }
  }
  const folhas = [-1, 1].map(s => {
    const k = K, f = new T.Shape(), q = (x, y) => [s * x * k, -y * k]; f.moveTo(...q(0, 73)); f.lineTo(...q(76, 3)); f.bezierCurveTo(...q(112, -38), ...q(78, -70), ...q(44, -66)); f.bezierCurveTo(...q(22, -63), ...q(6, -48), ...q(0, -34)); f.lineTo(...q(0, 73));
    const g = new T.ExtrudeGeometry(f, { depth: .05, bevelEnabled: true, bevelSize: .0, bevelThickness: .014, bevelSegments: 3, curveSegments: 20 }), eixo = s * 92 * k; g.translate(-eixo, 0, -.03);
    const G = new T.Group(); G.position.set(eixo, 0, -.04); const m = new T.Mesh(g, mat.branco); m.castShadow = true; G.add(m); const p = new T.Mesh(bola(.035), mat.ouro); p.position.set(-eixo + s * .1, .02, .07); G.add(p); frente.add(G); return G;
  });

  /* ---------- luz ---------- */
  S.add(new T.HemisphereLight('#f4f1ec', '#8d7466', .95));
  const sol = new T.DirectionalLight('#fff6ea', 2.25); sol.position.set(1.4, 9.5, 12); sol.target.position.set(LARG / 2, 2.6, -1.8); S.add(sol, sol.target); sol.castShadow = true; sol.shadow.mapSize.set(celular ? 1536 : 2560, celular ? 1536 : 2560); sol.shadow.bias = -.0004; sol.shadow.normalBias = .025; sol.shadow.radius = 4;
  Object.assign(sol.shadow.camera, { left: -8.5, right: 8.5, top: 6.5, bottom: -6.5, near: 1, far: 30 });
  for (const [x, y, z, i, d] of [[3.6, 1.5, -1.9, 5, 4.6], [JX, 1.85, -1.5, 5, 4.4], [KX, 2.2, -2, 4.5, 4.4], [BX - 1, qy + 1.1, -2.6, 4.5, 4.6]]) { const p = new T.PointLight('#ffd2a0', i * .62, d, 1.6); p.position.set(x, y, z); S.add(p); }

  /* ---------- câmera: posição e alvo por trecho ---------- */
  let w = 1, h = 1, asp = 1, celularTela = false;
  const tg = () => Math.tan(C.fov * Math.PI / 360);
  const dist = (lw, lh) => Math.max(lh / 2 / tg(), lw / 2 / tg() / asp);
  const chaves = () => {
    const c = celularTela, d = c ? dist(3.1, 4.4) : dist(4.9, 4.35), baixo = c ? -.5 : -.72, u = LARG / 2;
    const logo = c ? dist(8.1, 5) : dist(13.2, 8.3), lx = c ? -.85 : -3.75; // no desktop a logo fica à direita do texto
    const tudo = c ? dist(LARG + 1.4, 9) : dist(LARG + 2, 11);
    return [
      [0, PORTA.x + lx, PORTA.y + (c ? -2.5 : .62), PORTA.z + logo, PORTA.x + lx, PORTA.y + (c ? -2.5 : .62)],
      [.10, PORTA.x, PORTA.y, PORTA.z + 1.5, PORTA.x, PORTA.y],
      [.15, PORTA.x, PORTA.y + .25, 1.0, PORTA.x, .98],
      [.25, L * .5 + .1, 1.6, d * .86, L * .5, 1.35 + baixo],
      [.30, L * .5 + .2, 1.55, d, L * .5 + .05, 1.35 + baixo],
      [.38, JX - .25, 1.75, d * .97, JX, 1.35 + baixo], [.47, JX + .25, 1.6, d, JX + .05, 1.35 + baixo],
      [.55, KX - .25, 1.65, d * .95, KX - (c ? .25 : .1), 1.35 + baixo], [.64, KX + .1, 1.55, d * .92, KX - .1, 1.35 + baixo],
      [.73, u + (c ? -1.2 : -.2), qy + 1.75, d * (c ? 1 : 1.06), u + (c ? -1.4 : 0), qy + 1.25 + baixo], [.82, u + (c ? 1.1 : .2), qy + 1.6, d * (c ? 1 : 1.03), u + (c ? 1.0 : 0), qy + 1.25 + baixo],
      [.95, u, c ? 2.4 : 2.9, tudo, u, c ? 1.0 : 2.95], [1, u, c ? 2.4 : 2.9, tudo, u, c ? 1.0 : 2.95],
    ];
  };
  let CH = [];
  const TEMPO = { sala: [.045, .27], jantar: [.31, .455], cozinha: [.49, .625], quarto: [.66, .805] };
  const ult = {}; for (const c in TEMPO) ult[c] = Math.max(...pecas.filter(p => p.comodo === c).map(p => p.ordem));

  function ponto(p) { // interpolação monótona entre as chaves
    let i = 0; while (i < CH.length - 2 && p > CH[i + 1][0]) i++; const a = CH[i], b = CH[i + 1], t = cl((p - a[0]) / (b[0] - a[0]));
    const inc = (k, j) => { if (k <= 0 || k >= CH.length - 1) return 0; const A = (CH[k][j] - CH[k - 1][j]) / (CH[k][0] - CH[k - 1][0]), B = (CH[k + 1][j] - CH[k][j]) / (CH[k + 1][0] - CH[k][0]); return A * B <= 0 ? 0 : 2 * A * B / (A + B); };
    const D = b[0] - a[0], t2 = t * t, t3 = t2 * t; return [1, 2, 3, 4, 5].map(j => (2 * t3 - 3 * t2 + 1) * a[j] + (t3 - 2 * t2 + t) * D * inc(i, j) + (-2 * t3 + 3 * t2) * b[j] + (t3 - t2) * D * inc(i + 1, j));
  }
  let primeiro = true, ex = 0, ey = 0;
  return {
    renderer: R, camera: C,
    tamanho(W, Hh, dpr) { w = W; h = Hh; asp = w / h; celularTela = asp < .8; C.aspect = asp; C.fov = celularTela ? 42 : 34; C.updateProjectionMatrix(); R.setPixelRatio(dpr); R.setSize(w, h, false); CH = chaves(); },
    quadro(p, abre, mx, my) {
      const [x, y, z, a, b] = ponto(p); const livre = faixa(p, .16, .24); ex = mx * .16 * (.35 + livre); ey = my * .08 * (.35 + livre);
      C.position.set(x + ex, y - ey, z); C.lookAt(a, b, z > 1.2 && p < .13 ? 0 : -1.6);
      const dentro = z < PORTA.z - .28 || p > .15; frente.visible = !dentro;
      const ab = mix(abre * .5, 1.95, faixa(p, .015, .09)); folhas[0].rotation.y = ab; folhas[1].rotation.y = -ab;
      let mexeu = primeiro;
      for (const q of pecas) {
        const [i, f] = TEMPO[q.comodo], g = cl((p - i) / (f - i)), n = ult[q.comodo] + 1.5, k = cl((g * n - q.ordem) / 1.5); if (k === q.k) continue; q.k = k; mexeu = true;
        const e = 1 - saida(k), r = 1 - saida(cl(k * 1.12)); q.G.visible = k > 0 || q.ordem === 0 && q.de.x + q.de.y + q.de.z === 0;
        q.G.position.set(q.at.x + q.de.x * e, q.at.y + q.de.y * e, q.at.z + q.de.z * e); q.G.rotation.set(q.de.rx * r, q.de.ry * r, q.de.rz * r);
      }
      if (mexeu) R.shadowMap.needsUpdate = true; primeiro = false; R.render(S, C);
    },
    projeta(v) { const q = v.clone().project(C); return [(q.x * .5 + .5) * w, (-q.y * .5 + .5) * h]; },
    aquece() { pecas.forEach(q => q.G.visible = true); frente.visible = true; R.compile(S, C); pecas.forEach(q => q.k = -1); primeiro = true; },
    info: () => R.info.render,
  };
}
