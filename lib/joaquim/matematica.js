// Gerador de atividades de Matemática para o 1º ano.
const ri = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pick = (a) => a[Math.floor(Math.random() * a.length)];

const UN = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze', 'treze', 'quatorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'];
const DZ = ['', 'dez', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'];
export function extenso(n) {
  if (n < 20) return UN[n];
  if (n < 100) return DZ[Math.floor(n / 10)] + (n % 10 ? ' e ' + UN[n % 10] : '');
  if (n === 100) return 'cem';
  return 'cento e ' + extenso(n - 100);
}
const ORD = ['', 'primeiro', 'segundo', 'terceiro', 'quarto', 'quinto', 'sexto', 'sétimo', 'oitavo', 'nono', 'décimo'];

function numOps(c, max = 199) {
  const set = new Set([c]);
  for (const d of [1, -1, 10, -10, 2, -2]) { if (set.size >= 4) break; const v = c + d; if (v >= 0 && v <= max) set.add(v); }
  return [...set].slice(0, 4).map(String);
}
const FRUTAS = ['🍎', '🍌', '🍓', '🍬', '⚽', '🐟', '⭐', '🎈'];

const tipos = {
  soma() {
    const a = ri(10, 60), b = Math.random() < 0.5 ? ri(1, 9) : ri(1, 3) * 10;
    return { txt: `${a} + ${b} = ?`, fala: `${a} mais ${b}`, op: numOps(a + b) };
  },
  somaPeq() {
    const a = ri(1, 9), b = ri(1, 9), e = pick(FRUTAS);
    return { img: `${e.repeat(a)} + ${e.repeat(b)}`, imgPeq: true, txt: `${a} + ${b} = ?`, fala: `${a} mais ${b}`, op: numOps(a + b, 30) };
  },
  sub() {
    const d1 = ri(2, 9), u1 = ri(1, 9), d2 = ri(0, d1 - 1), u2 = ri(0, u1);
    const a = d1 * 10 + u1, b = d2 * 10 + u2;
    return { txt: `${a} − ${b} = ?`, fala: `${a} menos ${b}`, op: numOps(a - b) };
  },
  dourado() {
    const c = Math.random() < 0.3 ? 1 : 0, d = ri(0, 9), u = ri(1, 9), n = c * 100 + d * 10 + u;
    return { dourado: { c, d, u }, txt: 'Que número o material dourado está mostrando?', fala: 'Que número o material dourado está mostrando?', op: numOps(n) };
  },
  centena() {
    const r = ri(0, 2);
    if (r === 0) return { txt: '1 centena é igual a quantas unidades?', fala: 'Uma centena é igual a quantas unidades?', op: ['100', '10', '1', '1000'] };
    if (r === 1) return { txt: '1 centena é igual a quantas dezenas?', fala: 'Uma centena é igual a quantas dezenas?', op: ['10', '100', '1', '5'] };
    const d = ri(0, 9), u = ri(0, 9), n = 100 + d * 10 + u;
    return { txt: `1 centena, ${d} dezena${d === 1 ? '' : 's'} e ${u} unidade${u === 1 ? '' : 's'} formam o número:`, op: numOps(n) };
  },
  vizinhos() {
    const n = ri(10, 198);
    if (Math.random() < 0.5) return { txt: `Qual é o SUCESSOR de ${n}? (o que vem depois)`, fala: `Qual número vem depois do ${n}?`, op: numOps(n + 1) };
    return { txt: `Qual é o ANTECESSOR de ${n}? (o que vem antes)`, fala: `Qual número vem antes do ${n}?`, op: numOps(n - 1) };
  },
  ordinal() {
    const n = ri(1, 10);
    const outros = ORD.slice(1).filter((x) => x !== ORD[n]).sort(() => Math.random() - 0.5).slice(0, 2);
    return { txt: `Como se lê ${n}º ?`, fala: `Como se lê este número ordinal?`, op: [ORD[n], ...outros], depois: ORD[n] };
  },
  extenso() {
    const n = Math.random() < 0.5 ? ri(1, 30) : ri(31, 199);
    const ops = new Set([n]);
    while (ops.size < 3) { const v = Math.max(0, n + pick([1, -1, 10, -10, 2])); if (v <= 199) ops.add(v); }
    if (Math.random() < 0.5) return { txt: `Como se escreve ${n} por extenso?`, op: [...ops].map(extenso), depois: extenso(n) };
    return { txt: `Que número é "${extenso(n)}"?`, fala: extenso(n), op: [...ops].map(String) };
  },
  sequencia() {
    const passo = pick([1, 2, 5, 10]); const ini = ri(0, Math.min(20, Math.floor((195 - 3 * passo) / passo))) * passo;
    const seq = [0, 1, 2, 3].map((i) => ini + i * passo);
    return { txt: `Continue a sequência: ${seq.slice(0, 3).join(', ')}, ___`, op: numOps(seq[3]) };
  },
  problema() {
    const e = pick(FRUTAS); const a = ri(3, 9), b = ri(1, 5);
    if (Math.random() < 0.5) return { img: e, txt: `Joaquim tinha ${a} ${e} e ganhou mais ${b}. Com quantos ficou?`, fala: `Joaquim tinha ${a} e ganhou mais ${b}. Com quantos ficou?`, op: numOps(a + b, 30) };
    return { img: e, txt: `Joaquim tinha ${a + b} ${e} e deu ${b} para o irmão. Com quantos ficou?`, fala: `Joaquim tinha ${a + b} e deu ${b} para o irmão. Com quantos ficou?`, op: numOps(a, 30) };
  },
  contar() {
    const e = pick(FRUTAS), n = ri(4, 15);
    return { img: e.repeat(n), imgPeq: true, txt: `Quantos ${e} tem aqui?`, fala: 'Conte quantos tem aqui.', op: numOps(n, 30) };
  },
  formas() {
    const f = pick([
      { txt: 'Qual destas formas é o CÍRCULO?', op: ['🔵', '🟥', '🔺', '⬛'] },
      { txt: 'Qual destas formas é o QUADRADO?', op: ['🟩', '🔴', '🔺', '🔶'] },
      { txt: 'Qual destas formas é o TRIÂNGULO?', op: ['🔺', '🟦', '🔵', '🟢'] },
      { txt: 'Quantos lados tem o triângulo?', op: ['3', '4', '5', '2'] },
      { txt: 'Quantos lados tem o quadrado?', op: ['4', '3', '5', '6'] },
      { txt: 'A bola tem forma parecida com:', op: ['Esfera (redonda)', 'Cubo', 'Pirâmide'] },
      { txt: 'O dado tem forma de:', op: ['Cubo', 'Esfera', 'Cone'] },
    ]);
    return { ...f, grande: f.op[0].length <= 2 };
  },
  medidas() {
    return pick([
      { txt: 'O que é mais PESADO?', op: ['🐘', '🐭', '🐦'], grande: true },
      { txt: 'O que é mais LEVE?', op: ['🪶', '🐘', '🚗'], grande: true },
      { txt: 'Quem é mais ALTO?', op: ['🦒', '🐢', '🐇'], grande: true },
      { txt: 'Para medir o tamanho do caderno usamos:', op: ['Régua 📏', 'Balança ⚖️', 'Relógio ⏰'] },
      { txt: 'Para saber as horas usamos o:', op: ['Relógio ⏰', 'Régua 📏', 'Termômetro 🌡️'] },
      { txt: 'Para saber o nosso peso usamos a:', op: ['Balança ⚖️', 'Régua 📏', 'Tesoura ✂️'] },
      { img: '🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎', imgPeq: true, txt: 'Sem contar, mais ou menos quantas maçãs tem aqui? (estimativa)', op: ['Perto de 10', 'Perto de 2', 'Perto de 100'] },
    ]);
  },
};

export const tiposMat = tipos;
export function gerar(lista, n) {
  const out = [];
  const vistos = new Set();
  let t = 0;
  while (out.length < n && t < n * 10) {
    t++;
    const it = tipos[pick(lista)]();
    const k = it.txt + (it.img || '') + JSON.stringify(it.dourado || '');
    if (vistos.has(k)) continue;
    vistos.add(k);
    out.push(it);
  }
  return out;
}
