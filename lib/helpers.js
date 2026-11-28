// Construtores de questões. Convenção: em mc(), a PRIMEIRA opção é a correta
// (as opções são embaralhadas na hora de mostrar).
export const mc = (q, o, e) => ({ t: 'mc', q, o, a: 0, e });
export const tf = (q, v, e) => ({ t: 'mc', q, o: ['Verdadeiro', 'Falso'], a: v ? 0 : 1, e, fixed: true });
export const inp = (q, a, e) => ({ t: 'input', q, a, e });
export const pairs = (q, p, e) => ({ t: 'pairs', q, pairs: p, e });

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export const sample = (arr, n) => shuffle(arr).slice(0, n);

export function prepare(q) {
  if (q.t === 'mc' && !q.fixed) {
    const idx = shuffle(q.o.map((_, i) => i));
    return { ...q, o: idx.map((i) => q.o[i]), a: idx.indexOf(q.a), orig: q.orig || q };
  }
  return { ...q, orig: q.orig || q };
}

export function parseNum(s) {
  let t = String(s ?? '').toLowerCase().replace('r$', '').replace(/\s/g, '');
  if (!t) return NaN;
  if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
  else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
  return Number(t);
}

const norm = (s) => String(s ?? '').trim().toLowerCase().replace(/\s+/g, ' ').replace(/[.!?]+$/, '');

export function isCorrect(q, ans) {
  if (q.t === 'mc') return ans === q.a;
  if (q.t === 'pairs') return ans === 'done';
  if (q.t === 'input') {
    if (typeof q.num === 'number') {
      const n = parseNum(ans);
      return !Number.isNaN(n) && Math.abs(n - q.num) < 1e-6;
    }
    return q.a.some((x) => norm(x) === norm(ans));
  }
  return false;
}

export function correctText(q) {
  if (q.t === 'mc') return q.o[q.a];
  if (q.t === 'input') return q.show || q.a[0];
  return '';
}

// Escolhe n itens priorizando os menos vistos (vistas: { chave: quantas vezes }).
export const chaveQ = (q) => (q.q ? q.q + (q.o ? ' ¦ ' + [...q.o].sort().join('|') : '') : q.txt || JSON.stringify(q));
export function escolherNovas(pool, n, vistas = {}, chave = chaveQ) {
  const emb = shuffle(pool);
  emb.sort((a, b) => (vistas[chave(a)] || 0) - (vistas[chave(b)] || 0));
  return emb.slice(0, Math.min(n, emb.length));
}
