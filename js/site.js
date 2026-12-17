import { LOJA, COMODOS, NOTA, AVALIACOES } from './dados.js?v=2';

const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const zap = t => `https://wa.me/${LOJA.zap}?text=${encodeURIComponent(t)}`;
$$('[data-zap]').forEach(a => { a.href = zap(a.dataset.zap); a.target = '_blank'; a.rel = 'noopener'; });
const TODOS = COMODOS.flatMap(c => c.itens.map(i => ({ ...i, comodo: c.id })));
const achar = id => TODOS.find(i => i.id === id);

/* ---------- catálogo ---------- */
const preco = i => i.preco ? `<p class="preco"><b>${i.preco}</b>${i.cond ? ` ${i.cond}` : ''}</p>` : `<p class="preco">Preço no WhatsApp${i.cond ? `, ${i.cond}` : ''}</p>`;
const cartao = i => `<article class="movel m-${i.tam}" data-id="${i.id}">
  ${i.tam === 'abre' ? `<div class="armario"><img src="img/g/cozinha-aberta.webp" width="1440" height="1440" loading="lazy" alt="Cozinha de 5 peças com as portas abertas, mostrando louças e mantimentos"><div class="porta"><img src="img/g/cozinha-fechada.webp" width="1440" height="1440" loading="lazy" alt="A mesma cozinha com as portas fechadas"></div><i class="fio" aria-hidden="true"></i><input type="range" min="0" max="100" value="100" aria-label="Abrir os armários da cozinha"></div>`
    : `<button class="foto" type="button" aria-label="Ver detalhes: ${i.nome}"><img src="img/p/${i.foto}.webp" loading="lazy" alt="${i.nome}" ${i.foco ? `style="object-position:${i.foco}"` : ''}></button>`}
  <div class="info"><h4>${i.nome}</h4>${preco(i)}</div>
  <button class="poe" type="button" aria-pressed="false"><span>Pôr na minha casa</span></button>
</article>`;
$('.comodos').innerHTML = COMODOS.map(c => `<section class="comodo" id="c-${c.id}" data-c="${c.id}"><header><h3>${c.nome}</h3><p>${c.frase}</p></header><div class="grade">${c.itens.map(cartao).join('')}</div></section>`).join('');

/* ---------- planta ---------- */
// cada cômodo: retângulo, e cada lugar: símbolo visto de cima
const R = { sala: [10, 130, 190, 160], jantar: [200, 130, 130, 160], cozinha: [200, 10, 130, 120], quarto: [10, 10, 190, 120] };
const ret = (x, y, w, h, r = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
const SIMBOLO = {
  sofa: ret(56, 238, 96, 40, 6) + ret(56, 238, 12, 40, 5) + ret(140, 238, 12, 40, 5) + ret(68, 266, 72, 12, 4) + '<path d="M104 238v28"/>',
  tv: ret(62, 137, 84, 5, 1) + '<path d="M104 142l-26 22M104 142l26 22" stroke-dasharray="3 4"/>', rack: ret(50, 144, 108, 14, 2) + '<path d="M86 144v14M122 144v14"/>',
  centro: ret(78, 194, 52, 26, 8) + ret(83, 199, 42, 16, 5), poltrona: `<g transform="rotate(-28 32 206)">${ret(18, 192, 30, 30, 8)}${ret(18, 192, 8, 30, 4)}</g>`,
  mesa: ret(242, 178, 46, 72, 6) + [[226, 186], [226, 206], [226, 226], [292, 186], [292, 206], [292, 226]].map(([x, y]) => ret(x, y, 12, 14, 4)).join(''),
  cristaleira: ret(314, 160, 12, 50, 1) + '<path d="M314 185h12"/>', buffet: ret(230, 276, 70, 11, 1) + '<path d="M253 276v11M277 276v11"/>',
  cozinha: ret(206, 14, 108, 20, 1) + '<path d="M242 14v20M282 14v20"/><circle cx="262" cy="24" r="5"/>' + ret(206, 34, 20, 24, 1),
  roupeiro: ret(16, 14, 22, 100, 1) + '<path d="M16 39h22M16 64h22M16 89h22M27 18v92" />',
};
$('#desenho').innerHTML = COMODOS.map(c => { const [x, y, w, h] = R[c.id]; return `<a class="area" href="#c-${c.id}" data-c="${c.id}" aria-label="Ir para ${c.nome}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/><text x="${x + w / 2}" y="${y + h / 2 + (c.id === 'cozinha' ? 18 : c.id === 'quarto' ? 6 : 4)}">${c.nome}</text></a>`; }).join('')
  + `<g class="paredes"><path d="M10 10H330V290H196M164 290H10V10M200 10V74M200 106V150M200 186V290M10 130H96M128 130H220M252 130H330"/><path class="arco" d="M164 290a32 32 0 0 1 32-32v32M200 106a32 32 0 0 0-32-32h32M96 130a32 32 0 0 1 32 32v-32M220 130a32 32 0 0 1 32 32v-32M200 186a36 36 0 0 1 36-36h-36" /></g><g class="moveis"></g>`;

const CHAVE = 'mobile-casa'; let casa = []; try { casa = JSON.parse(localStorage.getItem(CHAVE) || '[]').filter(achar); } catch { casa = []; }
const planta = $('#planta'), gMoveis = $('.moveis'), botao = $('#abre-casa');
function mensagem() {
  const b = $('#bairro').value.trim(); if (!casa.length) return 'Olá, Móbile Magazine! Vim pelo site e quero ajuda para escolher um móvel.';
  return 'Olá, Móbile Magazine! Montei a minha casa no site:\n' + COMODOS.map(c => { const l = casa.map(achar).filter(i => i.comodo === c.id); return l.length ? `\n*${c.nome}*\n` + l.map(i => `• ${i.nome}${i.preco ? ` (${i.preco})` : ''}`).join('\n') + '\n' : ''; }).join('') + `\nPodem confirmar preço, cores e estoque?${b ? `\nEntrega em: ${b}` : ''}`;
}
function desenha(novo) {
  const vagas = {}; casa.forEach(id => { const i = achar(id); (vagas[i.lugar] ||= []).push(id); });
  gMoveis.innerHTML = Object.entries(vagas).map(([l, ids]) => `<g class="sim${novo && achar(novo).lugar === l ? ' novo' : ''}" data-l="${l}">${SIMBOLO[l]}</g>`).join('');
  gMoveis.querySelectorAll('rect,path:not([stroke-dasharray]),circle').forEach(e => e.setAttribute('pathLength', 1));
  $$('.area').forEach(a => a.classList.toggle('tem', casa.some(id => achar(id).comodo === a.dataset.c)));
  $('.lista').innerHTML = casa.length ? casa.map(id => { const i = achar(id); return `<li><span>${i.nome}</span><button type="button" data-tira="${id}" aria-label="Tirar ${i.nome}">Tirar</button></li>`; }).join('') : '<li class="vazia">A casa está vazia. Comece pelo sofá.</li>';
  $$('.movel').forEach(m => { const t = casa.includes(m.dataset.id), b = $('.poe', m); b.setAttribute('aria-pressed', t); b.firstElementChild.textContent = t ? 'Na sua casa' : 'Pôr na minha casa'; });
  $('b', botao).textContent = casa.length; botao.classList.toggle('cheia', casa.length > 0); $('#envia').href = zap(mensagem()); $('#envia').textContent = casa.length ? `Mandar ${casa.length === 1 ? '1 móvel' : casa.length + ' móveis'} no WhatsApp` : 'Falar com a loja';
  try { localStorage.setItem(CHAVE, JSON.stringify(casa)); } catch { /* navegação privada */ }
}
function alterna(id) { const t = casa.includes(id); casa = t ? casa.filter(x => x !== id) : [...casa, id]; desenha(t ? null : id); if (!t && !calmo) botao.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.07)' }, { transform: 'scale(1)' }], { duration: 320, easing: 'cubic-bezier(.23,1,.32,1)' }); }
$('#bairro').addEventListener('input', () => { $('#envia').href = zap(mensagem()); });
desenha();

/* ---------- gaveta da planta no celular ---------- */
const pequena = matchMedia('(max-width:1023px)');
const abreCasa = v => { planta.classList.toggle('aberta', v); document.documentElement.classList.toggle('travada', v); botao.setAttribute('aria-expanded', v); if (pequena.matches) planta.inert = !v; if (v) $('.fecha').focus({ preventScroll: true }); else if (pequena.matches) botao.focus({ preventScroll: true }); };
const ajusta = () => { planta.classList.remove('aberta'); document.documentElement.classList.remove('travada'); planta.inert = pequena.matches; }; pequena.addEventListener('change', ajusta); ajusta();
botao.onclick = () => abreCasa(!planta.classList.contains('aberta')); $('.fecha').onclick = () => abreCasa(false);
addEventListener('keydown', e => { if (e.key === 'Escape' && planta.classList.contains('aberta')) abreCasa(false); });

/* ---------- ficha ---------- */
const ficha = $('.ficha');
function abreFicha(id) {
  const i = achar(id), fs = i.fotos || [i.foto], t = casa.includes(id);
  ficha.innerHTML = `<button class="fecha" type="button" aria-label="Fechar">×</button><div class="f-fotos">${fs.map((f, k) => `<img src="img/p/${f}.webp" alt="${i.nome}${k ? ', outro ângulo' : ''}">`).join('')}</div>
  <div class="f-texto"><h3>${i.nome}</h3>${preco(i)}<ul>${i.det.map(d => `<li>${d}</li>`).join('')}</ul><button class="bt bt-cheio f-poe" type="button">${t ? 'Tirar da minha casa' : 'Pôr na minha casa'}</button><a class="bt bt-linha" target="_blank" rel="noopener" href="${zap(`Olá, Móbile Magazine! Quero saber sobre: ${i.nome}.`)}">Perguntar no WhatsApp</a></div>`;
  ficha.showModal(); $('.f-poe', ficha).onclick = () => { alterna(id); ficha.close(); }; $('.fecha', ficha).onclick = () => ficha.close();
}
ficha.addEventListener('click', e => { if (e.target === ficha) ficha.close(); });
document.addEventListener('click', e => {
  const t = e.target.closest('[data-tira]'); if (t) { alterna(t.dataset.tira); return; }
  const m = e.target.closest('.movel'); if (m && e.target.closest('.poe')) alterna(m.dataset.id); else if (m && e.target.closest('.foto')) abreFicha(m.dataset.id);
  const a = e.target.closest('.area'); if (a && planta.classList.contains('aberta')) abreCasa(false);
});

/* ---------- armário da cozinha: abre sozinho uma vez e depois é do cliente ---------- */
{
  const a = $('.armario'), r = $('input', a), porta = $('.porta', a), im = $('img', porta), fio = $('.fio', a); let anim = 0;
  const poe = v => { porta.style.transform = `translateX(${v - 100}%)`; im.style.transform = `translateX(${100 - v}%)`; fio.style.transform = `translateX(${v - 100}%)`; }; poe(100);
  r.addEventListener('input', () => { cancelAnimationFrame(anim); poe(+r.value); });
  new IntersectionObserver((es, o) => { if (!es[0].isIntersecting) return; o.disconnect(); if (calmo) { r.value = 50; poe(50); return; } const t0 = performance.now() + 350; const f = t => { const k = cl((t - t0) / 2400), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, v = 100 - 62 * e; r.value = v; poe(v); if (k < 1) anim = requestAnimationFrame(f); }; anim = requestAnimationFrame(f); }, { threshold: .55 }).observe(a);
}

/* ---------- avaliações ---------- */
const estrelas = n => `<span class="est" role="img" aria-label="${n} de 5 estrelas">${'★'.repeat(n)}<i>${'★'.repeat(5 - n)}</i></span>`;
$('.nota').innerHTML = `<p class="media"><b>${NOTA.media}</b> de 5<br><span>${NOTA.total} avaliações no Google</span></p><ul>${NOTA.barras.map((v, k) => `<li><span>${5 - k}★</span><i><u style="transform:scaleX(${v / NOTA.total})"></u></i><span>${v}</span></li>`).join('')}</ul><a href="${LOJA.mapa}" target="_blank" rel="noopener">Ler todas no Google</a>`;
$('.quadros').innerHTML = AVALIACOES.map((a, k) => `<div class="prego"><figure class="quadro q${k % 5}"><blockquote>${a.t}${a.corte ? ' <span title="Trecho da avaliação">[…]</span>' : ''}</blockquote><figcaption>${estrelas(a.e)}<span>${a.n}, ${a.a}</span></figcaption></figure></div>`).join('');
{ const o = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, k) => { e.target.style.transitionDelay = k * 70 + 'ms'; e.target.classList.add('pregado'); o.unobserve(e.target); }), { threshold: .2 }); $$('.quadro').forEach(q => o.observe(q)); }

/* ---------- loja ---------- */
{
  const d = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Recife' })), h = d.getHours() + d.getMinutes() / 60, j = LOJA.horas[d.getDay()], ab = j && h >= j[0] && h < j[1];
  let t = 'Aberta agora, até as 18h.'; if (!ab) t = j && h < j[0] ? 'Fechada agora. Abre hoje às 8h.' : `Fechada agora. Abre ${d.getDay() === 6 ? 'segunda' : 'amanhã'} às 8h.`;
  $('#aberto').textContent = t; $('#aberto').classList.toggle('sim', !!ab);
}
$('#cep').addEventListener('submit', e => { e.preventDefault(); open(zap(`Olá, Móbile Magazine! Vocês entregam e montam de graça em ${$('#onde').value.trim()}?`), '_blank', 'noopener'); });

/* ---------- topo e cômodo em vista ---------- */
{ const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('.area').forEach(a => a.classList.toggle('atual', a.dataset.c === e.target.dataset.c)); }), { rootMargin: '-45% 0px -50%' }); $$('.comodo').forEach(c => o.observe(c));
  new IntersectionObserver(es => document.documentElement.classList.toggle('no-catalogo', es[0].isIntersecting), { rootMargin: '-40% 0px -20%' }).observe($('#catalogo')); }

/* ---------- abertura ---------- */
const inicio = $('#inicio'), palco = $('.palco'), abertura = $('.abertura'), legendas = $$('.legendas p'), final = $('.final'), veu = $('.veu'), portas = $('.portas');
portas.innerHTML = COMODOS.map(c => `<a href="#c-${c.id}" data-c="${c.id}"><b>${c.nome}</b><span>${c.itens.length === 1 ? '1 conjunto' : c.itens.length + ' móveis'}</span></a>`).join('');
const TRECHO = { sala: [.2, .3], jantar: [.345, .475], cozinha: [.515, .645], quarto: [.69, .825] };
const gl = (() => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } })();
if (!gl) document.documentElement.classList.add('sem3d');
else import('./cena.js?v=2').then(({ criaCena, CENTROS }) => {
  const canvas = $('#cena'), cel = matchMedia('(pointer:coarse)').matches || innerWidth < 700, cena = criaCena(canvas, { celular: cel });
  let alvo = 0, p = 0, topo = 0, alt = 1, W = 0, Hh = 0, dpr = Math.min(devicePixelRatio, cel ? 1.75 : 1.5), mx = 0, my = 0, ax = 0, ay = 0, t0 = 0, visivel = true, sujo = true, lento = 0, ultT = 0;
  const mede = () => { const r = palco.getBoundingClientRect(); if (r.width !== W || Math.abs(r.height - Hh) > (cel ? 90 : 0)) { W = r.width; Hh = r.height; cena.tamanho(W, Hh, dpr); } topo = inicio.offsetTop; alt = inicio.offsetHeight - Hh; sujo = true; lê(); };
  const lê = () => { alvo = calmo ? 1 : cl((scrollY - topo) / alt); };
  const op = (e, v) => { const s = v < .01 ? '0' : v > .99 ? '1' : v.toFixed(3); if (e._o !== s) { e._o = s; e.style.opacity = s; e.style.visibility = s === '0' ? 'hidden' : 'visible'; } };
  function quadro(t) {
    requestAnimationFrame(quadro); const dt = Math.min(50, t - ultT); ultT = t; if (!visivel || document.hidden) return;
    t0 ||= t + 500; const abre = calmo ? 1 : 1 - Math.pow(1 - cl((t - t0) / 1800), 4);
    const d = alvo - p; p = Math.abs(d) < .00008 ? alvo : p + d * (1 - Math.exp(-dt / 130)); ax += (mx - ax) * .06; ay += (my - ay) * .06;
    const parado = p === alvo && abre === 1 && Math.abs(mx - ax) + Math.abs(my - ay) < .002; if (parado && !sujo) return; sujo = false;
    cena.quadro(p, abre, calmo ? 0 : ax, calmo ? 0 : ay);
    op(abertura, 1 - cl((p - .012) / .04)); abertura.style.transform = `translate3d(0,${-cl(p / .06) * 60}px,0)`;
    legendas.forEach(l => { const [a, b] = TRECHO[l.dataset.c], k = cl((p - a) / .03) * cl((b - p) / .025); op(l, k); l.style.transform = `translate3d(0,${(1 - cl((p - a) / .03)) * 28}px,0)`; });
    op(veu, cl((p - .66) / .04) * cl((.86 - p) / .04));
    const f = cl((p - .9) / .045); op(final, f);
    if (f > 0 && W >= 900) for (const a of portas.children) { const [x, y] = cena.projeta(CENTROS[a.dataset.c]); a.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,-50%)`; }
    if (dt > 30 && abre === 1) { if (++lento > 24 && dpr > 1) { dpr = Math.max(1, dpr - .25); cena.tamanho(W, Hh, dpr); lento = 0; sujo = true; } } else lento = Math.max(0, lento - .5);
  }
  cena.aquece(); mede(); document.documentElement.classList.add('com3d'); requestAnimationFrame(quadro);
  addEventListener('scroll', lê, { passive: true }); addEventListener('resize', mede); new ResizeObserver(mede).observe(palco); document.fonts.ready.then(mede);
  if (!cel) addEventListener('pointermove', e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  new IntersectionObserver(es => { visivel = es[0].isIntersecting; sujo = true; }).observe(palco);
  window.__cena = { vai: v => scrollTo({ top: topo + alt * v, behavior: 'instant' }), get p() { return p; }, info: cena.info };
}).catch(e => { console.error(e); document.documentElement.classList.add('sem3d'); });
// passeio automático até a sala
$('#entrar').onclick = () => {
  const ini = scrollY, fim = inicio.offsetTop + (inicio.offsetHeight - innerHeight) * .27, t0 = performance.now(); let vivo = true; const para = () => { vivo = false; };
  ['wheel', 'touchstart', 'keydown'].forEach(n => addEventListener(n, para, { once: true, passive: true }));
  const f = t => { if (!vivo) return; const k = cl((t - t0) / 5200), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; scrollTo({ top: ini + (fim - ini) * e, behavior: 'instant' }); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f);
};
