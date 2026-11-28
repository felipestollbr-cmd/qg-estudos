// Quando uma pergunta já foi vista, ela volta de um jeito diferente.
import { shuffle } from '../helpers';

const fmt = (x) => String(Math.round(x * 1e6) / 1e6).replace('.', ',');
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const semFim = (t) => String(t).replace(/\s*[:?]\s*$/, '');

export function variar(q) {
  const base = { orig: q.orig || q, pag: q.pag };
  // múltipla escolha → verdadeiro ou falso (com uma alternativa certa ou errada)
  if (q.t === 'mc' && !q.fixed && q.o.length > 2) {
    const certo = q.o[q.a];
    if (Math.random() < 0.6) {
      const usarCerta = Math.random() < 0.5;
      const opt = usarCerta ? certo : pick(q.o.filter((_, i) => i !== q.a));
      return {
        ...base, t: 'mc', fixed: true, o: ['Verdadeiro', 'Falso'], a: usarCerta ? 0 : 1,
        q: `Verdadeiro ou falso? ${semFim(q.q)}: "${opt}"`,
        e: `${usarCerta ? 'Isso mesmo, está certo.' : `Está errado. A resposta certa é: ${certo}.`}${q.e ? ' ' + q.e : ''}`,
      };
    }
    // desafio: só duas alternativas, em outra ordem
    const errada = pick(q.o.filter((_, i) => i !== q.a));
    return { ...base, t: 'mc', o: [certo, errada], a: 0, q: `⚡ Desafio rápido: ${q.q}`, e: q.e };
  }
  // verdadeiro/falso → certa ou errada
  if (q.t === 'mc' && q.fixed && q.o[0] === 'Verdadeiro') {
    return { ...base, t: 'mc', fixed: true, o: ['Certa', 'Errada'], a: q.a, q: `Essa frase está certa ou errada? "${semFim(q.q)}"`, e: q.e };
  }
  // conta de digitar → alternativas
  if (q.t === 'input' && typeof q.num === 'number') {
    const n = q.num;
    const cand = [n * 10, n / 10, n + (Number.isInteger(n) ? 1 : 0.1), n - (Number.isInteger(n) ? 1 : 0.1), n * 100]
      .map((x) => Math.round(x * 1e6) / 1e6).filter((x) => x > 0 && x !== n);
    const ops = [n, ...[...new Set(cand)].slice(0, 3)];
    const show = (x) => (q.show && q.show.startsWith('R$') ? 'R$ ' + x.toFixed(2).replace('.', ',') : fmt(x));
    return { ...base, t: 'mc', o: ops.map(show), a: 0, q: `${q.q}`, e: q.e };
  }
  return q;
}
