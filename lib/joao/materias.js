// ====== CALENDÁRIO DE PROVAS DO JOÃO MARCELO (5º ano A) ======
// Para um novo bimestre, basta editar este arquivo.
import { sample, shuffle, escolherNovas } from '../helpers';
import { mathGens, genMany } from './matematica';
import { h1, h2, h3 } from './historia';
import { c1, c2, c3, c4, c5 } from './ciencias';
import { p1, p2, p3, p4, p5, p6, p7, p8 } from './portugues';
import { g1, g2, g3, g4 } from './geografia';
import { e1, e2, e3 } from './ingles';
import { livroCap10, livroCap11, livroCap12 } from './livroMat';
import { livroHis, livroCie7, livroCie8, livroPor, livroGeo7, livroGeo8, livroIng7, livroIng8 } from './livroTeoria';

export const AVALIACAO = {
  titulo: '2ª Avaliação (AV) · 4º Bimestre · 2026',
  turma: '5º ano A · Manhã · Prof.ª Jaqueline e Vânia',
  avisos: [
    'De 30/11 a 04/12 a saída será às 10h30.',
    'Estude também pelos livros, folhinhas e caderno.',
    'Resultado bimestral: 09/12 (8h às 12h).',
    'Recuperação final: 14/12 a 17/12 · Resultado final: 18/12.',
  ],
};

const bank = (b) => { const f = (n, _lv, vistas) => escolherNovas(b, n, vistas); f.pool = b; return f; };
const gen = (fn) => (n, level) => genMany(fn, n, level);

// Divide as atividades do livro em partes (na ordem das páginas)
function partes(lista, tam = 8) {
  const out = [];
  for (let i = 0; i < lista.length; i += tam) {
    const qs = lista.slice(i, i + tam);
    const pags = qs.map((q) => q.pag).filter(Boolean);
    const num = (p) => (String(p).match(/^p\.\s*(\d+)/) || [])[1];
    const nome = pags.length && num(pags[0]) && num(pags[pags.length - 1]) ? `p. ${num(pags[0])}${num(pags[0]) !== num(pags[pags.length - 1]) ? '–' + num(pags[pags.length - 1]) : ''}` : `Parte ${out.length + 1}`;
    out.push({ nome, qs });
  }
  return out;
}
const livro = (lista) => ({ partes: partes(lista), make: (n, _lv, vistas) => escolherNovas(lista, n, vistas) });

export const MATERIAS = [
  {
    id: 'mat', nome: 'Matemática', emoji: '🔢', cor: '#58cc02', corEscura: '#46a302', data: '2026-11-30',
    estudar: [
      { t: 'Cap. 10 – Multiplicação de números decimais (págs. 13 a 23)', aula: 'mat-1', u: 'mat-l10' },
      { t: 'Multiplicação de decimais por 10, 100 e 1.000 (págs. 21 a 24)', aula: 'mat-2', u: 'mat-2' },
      { t: 'Cap. 11 – Divisão (págs. 25 a 35)', aula: 'mat-3', u: 'mat-l11' },
      { t: 'Cap. 12 – Divisão de números decimais (págs. 54 a 60)', aula: 'mat-4', u: 'mat-l12' },
      { t: 'Situações-problema com as quatro operações', aula: 'mat-5', u: 'mat-5' },
      { t: '"Arme e efetue"', aula: 'mat-6', u: 'mat-6' },
      { t: 'Livro de atividades: págs. 81 a 87 e 93 a 95 (estão dentro das "Atividades do livro")' },
    ],
    unidades: [
      { id: 'mat-l10', titulo: 'Atividades do livro – Cap. 10', emoji: '📗', livro: true, ...livro(livroCap10) },
      { id: 'mat-l11', titulo: 'Atividades do livro – Cap. 11', emoji: '📗', livro: true, ...livro(livroCap11) },
      { id: 'mat-l12', titulo: 'Atividades do livro – Cap. 12', emoji: '📗', livro: true, ...livro(livroCap12) },
      { id: 'mat-1', titulo: 'Multiplicação de decimais', emoji: '✖️', make: gen(mathGens.multDec) },
      { id: 'mat-2', titulo: '× 10, 100 e 1.000', emoji: '🔟', make: gen(mathGens.multPot) },
      { id: 'mat-3', titulo: 'Divisão', emoji: '➗', make: gen(mathGens.divInt) },
      { id: 'mat-4', titulo: 'Divisão de decimais', emoji: '🧮', make: gen(mathGens.divDec) },
      { id: 'mat-5', titulo: 'Situações-problema', emoji: '🛒', make: gen(mathGens.problema) },
      { id: 'mat-6', titulo: 'Arme e efetue (4 operações)', emoji: '📝', make: gen(mathGens.armeEfetue) },
    ],
  },
  {
    id: 'his', nome: 'História', emoji: '🏛️', cor: '#ff9600', corEscura: '#e08600', data: '2026-12-01',
    estudar: [
      { t: '📗 Do livro: patrimônios pelo mundo (Djenné, Matosinhos, Maracatu, Galápagos…)', aula: 'his-l', u: 'his-l' },
      { t: 'O que é patrimônio cultural (Caps. 7 e 8 · livro págs. 03 a 34)', aula: 'his-1', u: 'his-1' },
      { t: 'Patrimônio material, imaterial e natural', aula: 'his-2', u: 'his-2' },
      { t: 'Proteger e preservar: IPHAN, tombamento, registro e UNESCO', aula: 'his-3', u: 'his-3' },
    ],
    unidades: [
      { id: 'his-l', titulo: 'Atividades do livro – Caps. 7 e 8', emoji: '📗', livro: true, ...livro(livroHis) },
      { id: 'his-1', titulo: 'O que é patrimônio cultural', emoji: '🏺', make: bank(h1) },
      { id: 'his-2', titulo: 'Material, imaterial e natural', emoji: '🎭', make: bank(h2) },
      { id: 'his-3', titulo: 'Proteger e preservar', emoji: '🛡️', make: bank(h3) },
    ],
  },
  {
    id: 'cie', nome: 'Ciências', emoji: '🔭', cor: '#ce82ff', corEscura: '#a568cc', data: '2026-12-02',
    estudar: [
      { t: '📗 Do livro, Cap. 7: fusos, solstícios, equinócios e a Lua', aula: 'cie-l7', u: 'cie-l7' },
      { t: '📗 Do livro, Cap. 8: telescópios e constelações', aula: 'cie-l8', u: 'cie-l8' },
      { t: 'Rotação da Terra e a contagem do dia (Cap. 7 · págs. 04 a 22)', aula: 'cie-1', u: 'cie-1' },
      { t: 'Translação da Terra e a contagem do ano', aula: 'cie-2', u: 'cie-2' },
      { t: 'A Lua, suas fases e a contagem do mês · a influência da Lua', aula: 'cie-3', u: 'cie-3' },
      { t: 'O que posso ver no céu? (Cap. 8 · págs. 24 a 38)', aula: 'cie-4', u: 'cie-4' },
      { t: 'A astronomia no decorrer da história · o céu de cada cultura', aula: 'cie-5', u: 'cie-5' },
      { t: 'Livro de atividades: págs. 111 a 120' },
    ],
    unidades: [
      { id: 'cie-l7', titulo: 'Atividades do livro – Cap. 7', emoji: '📗', livro: true, ...livro(livroCie7) },
      { id: 'cie-l8', titulo: 'Atividades do livro – Cap. 8', emoji: '📗', livro: true, ...livro(livroCie8) },
      { id: 'cie-1', titulo: 'Rotação e o dia', emoji: '🌍', make: bank(c1) },
      { id: 'cie-2', titulo: 'Translação e o ano', emoji: '☀️', make: bank(c2) },
      { id: 'cie-3', titulo: 'A Lua e suas fases', emoji: '🌙', make: bank(c3) },
      { id: 'cie-4', titulo: 'O que posso ver no céu?', emoji: '✨', make: bank(c4) },
      { id: 'cie-5', titulo: 'Astronomia na história e o céu de cada cultura', emoji: '🔭', make: bank(c5) },
    ],
  },
  {
    id: 'por', nome: 'Português', emoji: '✏️', cor: '#1cb0f6', corEscura: '#1899d6', data: '2026-12-03',
    estudar: [
      { t: '📗 Do livro, Cap. 12: regras de jogo, mancala, hiato e Portinari', aula: 'por-l12', u: 'por-l' },
      { t: 'Leitura e interpretação · sentido figurado · cartum', aula: 'por-1', u: 'por-1' },
      { t: 'Conjunção', aula: 'por-2', u: 'por-2' },
      { t: 'Concordância nominal', aula: 'por-3', u: 'por-3' },
      { t: 'Verbo no imperativo afirmativo e negativo', aula: 'por-4', u: 'por-4' },
      { t: 'Formação de palavras: aumentativo e diminutivo', aula: 'por-5', u: 'por-5' },
      { t: 'Regra especial: acentuação de I e U', aula: 'por-6', u: 'por-6' },
      { t: 'Ortografia de G e J', aula: 'por-7', u: 'por-7' },
      { t: 'Produção textual: carta de Natal', aula: 'por-8', u: 'por-8' },
      { t: 'Capítulos 10, 11 e 12 · livro págs. 05 até 68' },
    ],
    unidades: [
      { id: 'por-l', titulo: 'Atividades do livro – Caps. 10 a 12', emoji: '📗', livro: true, ...livro(livroPor) },
      { id: 'por-1', titulo: 'Leitura, sentido figurado e cartum', emoji: '📖', make: bank(p1) },
      { id: 'por-2', titulo: 'Conjunções', emoji: '🔗', make: bank(p2) },
      { id: 'por-3', titulo: 'Concordância nominal', emoji: '🤝', make: bank(p3) },
      { id: 'por-4', titulo: 'Imperativo afirmativo e negativo', emoji: '📢', make: bank(p4) },
      { id: 'por-5', titulo: 'Aumentativo e diminutivo', emoji: '🐘', make: bank(p5) },
      { id: 'por-6', titulo: 'Acentuação de I e U', emoji: '🎯', make: bank(p6) },
      { id: 'por-7', titulo: 'G ou J?', emoji: '🔤', make: bank(p7) },
      { id: 'por-8', titulo: 'Carta de Natal', emoji: '🎄', make: bank(p8) },
    ],
  },
  {
    id: 'geo', nome: 'Geografia', emoji: '🌎', cor: '#2bc4a8', corEscura: '#20a38b', data: '2026-12-04',
    estudar: [
      { t: '📗 Do livro, Cap. 7: energias não renováveis e efeito estufa (págs. 3 a 12)', aula: 'geo-l7a', u: 'geo-l7' },
      { t: '📗 Do livro, Cap. 7: renováveis e matriz energética (págs. 13 a 21)', aula: 'geo-l7b', u: 'geo-l7' },
      { t: '📗 Do livro, Cap. 8: transportes (págs. 22 a 28)', aula: 'geo-l8a', u: 'geo-l8' },
      { t: '📗 Do livro, Cap. 8: comunicação (págs. 28 a 34)', aula: 'geo-l8b', u: 'geo-l8' },
      { t: 'Fontes de energia e diferentes fontes de energia (Caps. 7 e 8)', aula: 'geo-1', u: 'geo-1' },
      { t: 'A energia no Brasil e no dia a dia', aula: 'geo-2', u: 'geo-2' },
      { t: 'Evolução dos meios de transporte', aula: 'geo-3', u: 'geo-3' },
      { t: 'Evolução dos meios de comunicação', aula: 'geo-4', u: 'geo-4' },
      { t: 'Livro págs. 4 até 34 · caderno · Livro de atividades págs. 129 a 136' },
    ],
    unidades: [
      { id: 'geo-l7', titulo: 'Atividades do livro – Cap. 7', emoji: '📗', livro: true, ...livro(livroGeo7) },
      { id: 'geo-l8', titulo: 'Atividades do livro – Cap. 8', emoji: '📗', livro: true, ...livro(livroGeo8) },
      { id: 'geo-1', titulo: 'Fontes de energia', emoji: '⚡', make: bank(g1) },
      { id: 'geo-2', titulo: 'Energia no Brasil e no dia a dia', emoji: '💡', make: bank(g2) },
      { id: 'geo-3', titulo: 'Evolução dos transportes', emoji: '🚂', make: bank(g3) },
      { id: 'geo-4', titulo: 'Evolução da comunicação', emoji: '📡', make: bank(g4) },
    ],
  },
  {
    id: 'ing', nome: 'Inglês', emoji: '🎵', cor: '#ff6fb5', corEscura: '#e0559a', data: '2026-12-04',
    estudar: [
      { t: '📗 Do livro, Unit 7: Music (págs. 31 a 43)', aula: 'ing-l7', u: 'ing-l7' },
      { t: '📗 Do livro, Unit 8: Celebrations (págs. 44 a 56)', aula: 'ing-l8', u: 'ing-l8' },
      { t: 'Music (música) e musical instruments (instrumentos musicais)', aula: 'ing-1', u: 'ing-1' },
      { t: 'Music genres (gêneros musicais)', aula: 'ing-2', u: 'ing-2' },
      { t: 'Celebrations (datas comemorativas) e holidays (feriados)', aula: 'ing-3', u: 'ing-3' },
      { t: 'Unidades 7 e 8 do livro didático' },
    ],
    unidades: [
      { id: 'ing-l7', titulo: 'Atividades do livro – Unit 7', emoji: '📗', livro: true, ...livro(livroIng7) },
      { id: 'ing-l8', titulo: 'Atividades do livro – Unit 8', emoji: '📗', livro: true, ...livro(livroIng8) },
      { id: 'ing-1', titulo: 'Music & instruments', emoji: '🎸', make: bank(e1) },
      { id: 'ing-2', titulo: 'Musical genres', emoji: '🎧', make: bank(e2) },
      { id: 'ing-3', titulo: 'Celebrations & holidays', emoji: '🎉', make: bank(e3) },
    ],
  },
];

export const NIVEIS = [
  { nome: 'Nível 1', n: 6 },
  { nome: 'Nível 2', n: 8 },
  { nome: 'Desafio', n: 10 },
];

export function niveisDe(u) {
  return u.partes ? u.partes.map((p) => ({ nome: p.nome })) : NIVEIS;
}

export function materia(id) {
  return MATERIAS.find((m) => m.id === id);
}

// Dias de prova (agrupa matérias com a mesma data)
export function diasDeProva() {
  const map = new Map();
  for (const m of MATERIAS) {
    if (!map.has(m.data)) map.set(m.data, []);
    map.get(m.data).push(m);
  }
  return [...map.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([data, materias]) => ({ data, materias }));
}

export function simulado(m, n = 15, vistas = {}) {
  const per = Math.ceil(n / m.unidades.length) + 1;
  const all = m.unidades.flatMap((u) => u.make(per, 1, vistas));
  return shuffle(all).slice(0, n);
}
