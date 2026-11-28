// Sons no estilo de app de idiomas (sintetizados no navegador, sem arquivos).
let ctx;
let mudo = false;
try { mudo = localStorage.getItem('qg-mudo') === '1'; } catch {}
export const somMudo = () => mudo;
export function alternarSom() {
  mudo = !mudo;
  try { localStorage.setItem('qg-mudo', mudo ? '1' : '0'); } catch {}
  return mudo;
}

function ac() {
  ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
// nota com timbre de "sininho": fundamental + harmônico, ataque rápido e decaimento suave
function nota(freq, t0, dur = 0.25, vol = 0.22, tipo = 'sine', brilho = 0.35) {
  const c = ac();
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  g.connect(c.destination);
  const o1 = c.createOscillator(); o1.type = tipo; o1.frequency.value = freq; o1.connect(g);
  const g2 = c.createGain(); g2.gain.value = brilho; g2.connect(g);
  const o2 = c.createOscillator(); o2.type = 'sine'; o2.frequency.value = freq * 2.01; o2.connect(g2);
  o1.start(t0); o2.start(t0); o1.stop(t0 + dur + 0.05); o2.stop(t0 + dur + 0.05);
}
function grave(f1, f2, t0, dur, vol = 0.18) {
  const c = ac();
  const o = c.createOscillator(); o.type = 'square';
  o.frequency.setValueAtTime(f1, t0); o.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
  const filtro = c.createBiquadFilter(); filtro.type = 'lowpass'; filtro.frequency.value = 900;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(filtro).connect(g).connect(c.destination);
  o.start(t0); o.stop(t0 + dur + 0.05);
}
function tocar(fn) { if (mudo) return; try { fn(ac().currentTime + 0.01); } catch {} }

export const sfx = {
  // acerto: "plim-plim" subindo
  right: () => tocar((t) => { nota(880, t, 0.18, 0.2); nota(1318.5, t + 0.09, 0.35, 0.22); }),
  // erro: "bom-bom" grave descendo
  wrong: () => tocar((t) => { grave(220, 180, t, 0.16); grave(165, 120, t + 0.14, 0.26); }),
  // toque numa opção
  tap: () => tocar((t) => nota(660, t, 0.07, 0.12, 'triangle', 0.1)),
  pop: () => tocar((t) => nota(990, t, 0.08, 0.14, 'triangle', 0.15)),
  // sequência de acertos (combo)
  combo: () => tocar((t) => { [784, 988, 1175, 1568].forEach((f, i) => nota(f, t + i * 0.06, 0.2, 0.16)); }),
  // perdeu uma vida
  vida: () => tocar((t) => { grave(300, 150, t, 0.35, 0.14); }),
  // fim da lição: fanfarra
  win: () => tocar((t) => {
    [523.3, 659.3, 784, 1046.5].forEach((f, i) => nota(f, t + i * 0.11, 0.3, 0.2, 'triangle', 0.3));
    [523.3, 659.3, 784, 1046.5].forEach((f) => nota(f, t + 0.5, 0.9, 0.12, 'sine', 0.4));
  }),
  // baú / recompensa
  bau: () => tocar((t) => { [1046.5, 1318.5, 1568, 2093].forEach((f, i) => nota(f, t + i * 0.08, 0.4, 0.14)); }),
};

// ---------- voz (leitura em voz alta) ----------
let vozesCache = [];
function carregarVozes() {
  try { vozesCache = window.speechSynthesis?.getVoices() || []; } catch {}
  return vozesCache;
}
if (typeof window !== 'undefined' && window.speechSynthesis) {
  carregarVozes();
  window.speechSynthesis.onvoiceschanged = carregarVozes;
}
const ler = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } };
const gravar = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

export function listarVozes(pref = 'pt') {
  return (vozesCache.length ? vozesCache : carregarVozes()).filter((v) => v.lang?.toLowerCase().startsWith(pref));
}
function pontuar(v) {
  const n = (v.name || '').toLowerCase();
  let p = 0;
  if (n.includes('natural')) p += 6;
  if (n.includes('online')) p += 3;
  if (n.includes('google')) p += 2;
  if (/francisca|thalita|antonio|luciana|camila|vitoria|vitória|leila|daniel|felipe/.test(n)) p += 2;
  if (v.lang?.toLowerCase() === 'pt-br' || v.lang?.toLowerCase() === 'pt_br') p += 3;
  if (v.lang?.toLowerCase().startsWith('pt-pt')) p -= 4;
  if (n.includes('compact') || n.includes('espeak')) p -= 5;
  return p;
}
export function melhorVoz(pref = 'pt') {
  const salva = ler('qg-voz-' + pref, '');
  const lista = listarVozes(pref);
  return lista.find((v) => v.name === salva) || [...lista].sort((a, b) => pontuar(b) - pontuar(a))[0] || null;
}
export const definirVoz = (nome, pref = 'pt') => gravar('qg-voz-' + pref, nome);
export const velocidade = () => Number(ler('qg-vel', '0.85')) || 0.85;
export const definirVelocidade = (v) => gravar('qg-vel', String(v));

// ---------- voz neural (Piper pt-BR, roda no próprio aparelho) ----------
let worker = null;
let neural = { estado: 'off', pct: 0 }; // off | baixando | pronto | falhou | indisponivel
const ouvintes = new Set();
let pedidos = new Map();
let seqId = 0;
const cacheAudio = new Map();

export const motorNeural = () => ler('qg-motor', 'neural') === 'neural';
export const definirMotor = (m) => { gravar('qg-motor', m); if (m === 'neural') prepararNeural(); };
export const estadoNeural = () => neural;
export function aoMudarNeural(cb) { ouvintes.add(cb); return () => ouvintes.delete(cb); }
function mudarNeural(n) { neural = { ...neural, ...n }; ouvintes.forEach((cb) => { try { cb(neural); } catch {} }); }

function suportaNeural() {
  try {
    return typeof window !== 'undefined' && 'Worker' in window && typeof WebAssembly === 'object'
      && !!(navigator.storage && navigator.storage.getDirectory);
  } catch { return false; }
}

export function prepararNeural() {
  if (worker || neural.estado === 'falhou' || neural.estado === 'indisponivel') return;
  if (!motorNeural()) return;
  if (!suportaNeural()) { mudarNeural({ estado: 'indisponivel' }); return; }
  try {
    worker = new Worker(new URL('./ttsWorker.js', import.meta.url), { type: 'module' });
  } catch { mudarNeural({ estado: 'indisponivel' }); return; }
  mudarNeural({ estado: 'baixando', pct: 0 });
  worker.onmessage = (ev) => {
    const d = ev.data || {};
    if (d.tipo === 'progresso') mudarNeural({ estado: 'baixando', pct: d.pct });
    else if (d.tipo === 'pronto') mudarNeural({ estado: 'pronto', pct: 100 });
    else if (d.tipo === 'falhou') falhouNeural();
    else if (d.tipo === 'audio' || d.tipo === 'erro') {
      const p = pedidos.get(d.id); pedidos.delete(d.id);
      if (!p) return;
      if (d.tipo === 'audio') {
        const url = URL.createObjectURL(new Blob([d.wav], { type: 'audio/wav' }));
        if (cacheAudio.size > 300) { const k = cacheAudio.keys().next().value; URL.revokeObjectURL(cacheAudio.get(k)); cacheAudio.delete(k); }
        cacheAudio.set(p.texto, url);
        p.res(url);
      } else p.res(null);
    }
  };
  worker.onerror = () => falhouNeural();
  worker.postMessage({ tipo: 'init' });
}
function falhouNeural() {
  mudarNeural({ estado: 'falhou' });
  pedidos.forEach((p) => p.res(null)); pedidos = new Map();
  try { worker && worker.terminate(); } catch {}
}
const neuralPronto = () => neural.estado === 'pronto' && motorNeural() && !!worker;

function sintetizar(texto) {
  if (cacheAudio.has(texto)) return Promise.resolve(cacheAudio.get(texto));
  if (!neuralPronto()) return Promise.resolve(null);
  return new Promise((res) => {
    const id = ++seqId;
    pedidos.set(id, { res, texto });
    worker.postMessage({ tipo: 'falar', id, texto });
    setTimeout(() => { if (pedidos.has(id)) { pedidos.delete(id); res(null); } }, 20000);
  });
}

// ---------- fila única de fala (voz neural ou do navegador) ----------
let geracao = 0;
let cadeia = Promise.resolve();
let pararAtual = null;

function tocarUrl(url, taxa) {
  return new Promise((res) => {
    const a = new Audio(url);
    a.playbackRate = taxa;
    try { a.preservesPitch = true; } catch {}
    let feito = false;
    const fim = (ok) => { if (feito) return; feito = true; pararAtual = null; res(ok); };
    pararAtual = () => { try { a.pause(); } catch {} fim(false); };
    a.onended = () => fim(true);
    a.onerror = () => fim(false);
    a.play().catch(() => fim(false));
  });
}
function falarNavegador(frase, lang, rate) {
  return new Promise((res) => {
    const s = window.speechSynthesis;
    if (!s) { res(); return; }
    const pref = lang.slice(0, 2).toLowerCase();
    const u = new SpeechSynthesisUtterance(frase);
    u.lang = lang;
    u.rate = pref === 'en' ? Math.min(rate, 0.8) : rate;
    u.pitch = 1.02;
    const voz = melhorVoz(pref);
    if (voz) u.voice = voz;
    let feito = false;
    const fim = () => { if (feito) return; feito = true; clearTimeout(t); pararAtual = null; res(); };
    const t = setTimeout(fim, 4000 + frase.length * 150);
    u.onend = fim; u.onerror = fim;
    pararAtual = () => { try { s.cancel(); } catch {} fim(); };
    s.speak(u);
  });
}

function limpar(texto) {
  return String(texto)
    .replace(/\p{Extended_Pictographic}/gu, ' ').replace(/[\u{FE0F}\u{200D}]/gu, '')
    .replace(/×/g, ' vezes ').replace(/÷/g, ' dividido por ').replace(/−/g, ' menos ').replace(/\+/g, ' mais ')
    .replace(/=/g, ' é igual a ').replace(/→/g, ', ').replace(/R\$\s?/g, 'reais ').replace(/__+/g, ' tracinho ')
    .replace(/\s+/g, ' ').trim();
}

// Fala com calma, frase por frase. Em português usa a voz neural quando ela já está no aparelho.
export function falar(texto, rate, lang = 'pt-BR', fila = false, aoTerminar) {
  try {
    if (typeof window === 'undefined' || !texto || mudo) { aoTerminar && aoTerminar(); return; }
    if (!fila) pararFala();
    const g = geracao;
    const pref = lang.slice(0, 2).toLowerCase();
    const base = rate ?? velocidade();
    const frases = limpar(texto).split(/(?<=[.!?…:;])\s+/).map((f) => f.trim()).filter(Boolean);
    if (!frases.length) { aoTerminar && aoTerminar(); return; }
    if (pref === 'pt') prepararNeural();
    const usarNeural = pref === 'pt' && neuralPronto();
    const audios = usarNeural ? frases.map((f) => sintetizar(f)) : null; // já começa a gerar todas
    const taxa = Math.min(1.15, Math.max(0.75, (base / 0.85) * 0.95));
    cadeia = cadeia.then(async () => {
      for (let i = 0; i < frases.length; i++) {
        if (g !== geracao) return;
        const url = audios ? await audios[i] : null;
        if (g !== geracao) return;
        if (url) await tocarUrl(url, taxa);
        else await falarNavegador(frases[i], lang, base);
      }
      if (g === geracao && aoTerminar) aoTerminar();
    }).catch(() => {});
  } catch { aoTerminar && aoTerminar(); }
}
export function pararFala() {
  geracao++;
  cadeia = Promise.resolve();
  try { pararAtual && pararAtual(); } catch {}
  try { window.speechSynthesis?.cancel(); } catch {}
}
