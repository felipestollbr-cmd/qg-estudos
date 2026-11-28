// Gerador de exercícios de Matemática (5º ano) — infinitos exercícios novos a cada lição.
const ri = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const r6 = (x) => Math.round(x * 1e6) / 1e6;
const dec = (I, d) => r6(I / Math.pow(10, d));
export const fmt = (x) => String(r6(x)).replace('.', ',');
const money = (x) => 'R$ ' + r6(x).toFixed(2).replace('.', ',');
const fixed = (I, d) => (I / Math.pow(10, d)).toFixed(d).replace('.', ',');
const fF = (f) => (f === 1000 ? '1.000' : String(f));
const Z = { 10: 1, 100: 2, 1000: 3 };
const casas = (n) => `${n} casa${n === 1 ? '' : 's'}`;

function numQ(q, ans, e, show) {
  return { t: 'input', q, num: r6(ans), show: show || fmt(ans), e, numeric: true };
}
function numMC(q, ans, distractors, e, f = fmt) {
  const list = [r6(ans)];
  for (const d of distractors) {
    const v = r6(d);
    if (v >= 0 && !list.includes(v)) list.push(v);
  }
  let k = 1;
  while (list.length < 4) {
    const c = r6(ans + k);
    if (!list.includes(c)) list.push(c);
    k++;
  }
  return { t: 'mc', q, o: list.slice(0, 4).map(f), a: 0, e };
}
function textMC(q, correct, wrongs, e) {
  const o = [correct, ...wrongs.filter((w, i, arr) => w !== correct && arr.indexOf(w) === i)].slice(0, 4);
  return { t: 'mc', q, o, a: 0, e };
}

// ---------- Cap. 10: multiplicação de decimais ----------
function multDec(level) {
  let A, da, B, db;
  if (level === 0) { A = ri(11, 99); da = 1; B = ri(2, 9); db = 0; }
  else if (level === 1) { A = ri(101, 999); da = pick([1, 2]); B = Math.random() < 0.3 ? ri(11, 25) : ri(2, 9); db = 0; }
  else { A = Math.random() < 0.5 ? ri(11, 99) : ri(101, 499); da = A > 99 ? 2 : 1; B = ri(2, 9); db = 1; }
  if (A % 10 === 0) A += 1;
  const a = dec(A, da), b = dec(B, db), d = da + db, prod = A * B, ans = dec(prod, d);
  const fx = fixed(prod, d);
  let e = `Faça ${A} × ${B} = ${prod}, sem se preocupar com a vírgula. Depois conte as casas decimais dos fatores: ${da} + ${db} = ${d}. O resultado fica com ${casas(d)} decimal: ${fx}.`;
  if (fx !== fmt(ans)) e += ` Zeros no fim, depois da vírgula, podem ser tirados: ${fmt(ans)}.`;

  const r = Math.random();
  if (r < 0.15) {
    return numMC(`Em ${fmt(a)} × ${fmt(b)}, com quantas casas decimais fica o resultado (antes de tirar zeros)?`, d, [d + 1, d - 1, 0, 3], `Somamos as casas decimais dos fatores: ${da} + ${db} = ${d}.`, String);
  }
  if (r < 0.6) return numQ(`Arme e efetue: ${fmt(a)} × ${fmt(b)}`, ans, e);
  return numMC(`Quanto é ${fmt(a)} × ${fmt(b)}?`, ans, [dec(prod, d - 1), dec(prod, d + 1), ans + dec(1, d)], e);
}

// ---------- Cap. 10: multiplicação por 10, 100 e 1.000 ----------
function multPot(level) {
  const f = level === 0 ? pick([10, 100]) : pick([10, 100, 1000]);
  const z = Z[f];
  let A = ri(1, 999); if (A % 10 === 0) A += 3;
  const d = pick([1, 2, 3]);
  const a = dec(A, d), ans = r6(a * f);
  const e = `Multiplicar por ${fF(f)} desloca a vírgula ${casas(z)} para a DIREITA (uma casa para cada zero). Se faltar algarismo, completamos com zero: ${fmt(a)} × ${fF(f)} = ${fmt(ans)}.`;
  const r = Math.random();
  if (r < 0.2) {
    return textMC(`Ao multiplicar um número decimal por ${fF(f)}, a vírgula:`,
      `Anda ${casas(z)} para a direita`,
      [`Anda ${casas(z)} para a esquerda`, `Anda ${casas(z === 3 ? 1 : z + 1)} para a direita`, 'Não muda de lugar'],
      `Cada zero do ${fF(f)} faz a vírgula andar uma casa para a direita.`);
  }
  if (r < 0.4) {
    return numQ(`Complete: ${fmt(a)} × ___ = ${fmt(ans)}`, f, `A vírgula andou ${casas(z)} para a direita, então multiplicamos por ${fF(f)}.`, fF(f));
  }
  if (r < 0.7) return numQ(`Calcule: ${fmt(a)} × ${fF(f)}`, ans, e);
  return numMC(`Quanto é ${fmt(a)} × ${fF(f)}?`, ans, [a * f * 10, a * f / 10, a / f], e);
}

// ---------- Cap. 11: divisão ----------
function divInt(level) {
  const r = Math.random();
  const d = level === 2 ? ri(11, 25) : ri(2, 9);
  const qn = level === 0 ? ri(11, 99) : level === 1 ? ri(101, 999) : ri(12, 99);
  const rest = level === 0 ? 0 : ri(0, d - 1);
  const D = d * qn + rest;

  if (r < 0.12) {
    const role = pick(['dividendo', 'divisor', 'quociente', 'resto']);
    const val = { dividendo: D, divisor: d, quociente: qn, resto: rest }[role];
    if (role === 'resto' && rest === 0) {
      return textMC(`Na divisão ${D} ÷ ${d} = ${qn}, o número ${d} é o:`, 'divisor', ['dividendo', 'quociente', 'resto'], 'Dividendo ÷ divisor = quociente (e o que sobra é o resto).');
    }
    return textMC(`Na divisão ${D} ÷ ${d} = ${qn}${rest ? ` (resto ${rest})` : ''}, o número ${val} é o:`, role,
      ['dividendo', 'divisor', 'quociente', 'resto'].filter((x) => x !== role),
      'Dividendo ÷ divisor = quociente. O que sobra é o resto.');
  }
  if (r < 0.24) {
    const rr = ri(1, d - 1);
    return numQ(`Numa divisão, o divisor é ${d}, o quociente é ${qn} e o resto é ${rr}. Qual é o dividendo?`, d * qn + rr,
      `Prova real: dividendo = divisor × quociente + resto = ${d} × ${qn} + ${rr} = ${d * qn + rr}.`);
  }
  if (r < 0.3) {
    return { t: 'mc', q: `Numa divisão por ${d}, o resto pode ser ${d + ri(0, 3)}?`, o: ['Não', 'Sim'], a: 0, fixed: true,
      e: `O resto é sempre MENOR que o divisor. Se sobrou ${d} ou mais, ainda dá para dividir mais uma vez.` };
  }
  if (rest === 0) {
    return numQ(`Arme e efetue: ${D} ÷ ${d}`, qn, `${D} ÷ ${d} = ${qn}. Prova real: ${qn} × ${d} = ${D}.`);
  }
  const ok = `${qn}, resto ${rest}`;
  const zeroErr = String(qn).includes('0') ? `${String(qn).replace('0', '')}, resto ${rest}` : `${qn + 1}, resto ${Math.max(0, rest - 1)}`;
  return textMC(`Arme e efetue ${D} ÷ ${d}. Qual é o quociente e o resto?`, ok,
    [`${qn - 1}, resto ${rest + d}`, zeroErr, `${qn + 1}, resto ${rest}`],
    `${D} ÷ ${d} = ${qn} e sobra ${rest}. Prova real: ${qn} × ${d} + ${rest} = ${D}. Lembre: o resto é sempre menor que o divisor.`);
}

// ---------- Cap. 12: divisão de decimais ----------
function divDec(level) {
  const r = Math.random();
  if (r < 0.28) {
    const f = pick([10, 100, 1000]); const z = Z[f];
    let A = ri(1, 9999); if (A % 10 === 0) A += 7;
    const d = pick([0, 1, 2]); const a = dec(A, d); const ans = r6(a / f);
    const e = `Dividir por ${fF(f)} desloca a vírgula ${casas(z)} para a ESQUERDA. Se faltar algarismo, completamos com zeros: ${fmt(a)} ÷ ${fF(f)} = ${fmt(ans)}.`;
    if (Math.random() < 0.5) return numQ(`Calcule: ${fmt(a)} ÷ ${fF(f)}`, ans, e);
    return numMC(`Quanto é ${fmt(a)} ÷ ${fF(f)}?`, ans, [a / f * 10, a / f / 10, a * f], e);
  }
  if (r < 0.6) {
    const dv = ri(2, 9); const Q = level === 0 ? ri(11, 99) : ri(101, 999); const dq = level === 0 ? 1 : pick([1, 2]);
    const qv = dec(Q, dq); const a = dec(Q * dv, dq);
    return numQ(`Arme e efetue: ${fmt(a)} ÷ ${dv}`, qv,
      `Divida normalmente e coloque a vírgula no quociente quando "descer" o primeiro algarismo depois da vírgula. Prova real: ${fmt(qv)} × ${dv} = ${fmt(a)}.`);
  }
  if (r < 0.8) {
    const dv = pick([2, 4, 5, 8]); let n;
    do { n = ri(dv + 1, dv * 20); } while (n % dv === 0);
    const ans = n / dv;
    return numQ(`Arme e efetue: ${n} ÷ ${dv} (continue até o resto ser zero)`, ans,
      `Quando sobra resto, colocamos uma vírgula no quociente, acrescentamos um zero ao resto e continuamos dividindo. ${n} ÷ ${dv} = ${fmt(ans)}.`);
  }
  const B = ri(2, 9); const b = dec(B, 1); const Qi = ri(2, 15); const a = dec(B * Qi, 1);
  return numQ(`Arme e efetue: ${fmt(a)} ÷ ${fmt(b)}`, Qi,
    `Igualamos as casas decimais multiplicando os dois números por 10: ${fmt(a)} ÷ ${fmt(b)} vira ${B * Qi} ÷ ${B} = ${Qi}.`);
}

// ---------- Situações-problema (4 operações) ----------
const NOMES = ['Ana', 'Pedro', 'Lucas', 'Marina', 'Bia', 'Rafael', 'Júlia', 'Davi', 'Laura', 'Gabriel'];
function problema() {
  const nm = pick(NOMES);
  const t = ri(0, 10);
  switch (t) {
    case 0: { const n = ri(2, 6), c = ri(250, 1990); const p = c / 100;
      return numQ(`${nm} comprou ${n} cadernos que custam ${money(p)} cada. Quanto gastou?`, r6(n * c / 100),
        `Multiplicação: ${n} × ${money(p)} = ${money(n * c / 100)}.`, money(n * c / 100)); }
    case 1: { const n = ri(2, 3), c = ri(1000, 2990); const tot = n * c;
      return numQ(`${nm} comprou ${n} camisetas de ${money(c / 100)} e pagou com uma nota de R$ 100,00. Quanto recebeu de troco?`, r6((10000 - tot) / 100),
        `Primeiro multiplicamos: ${n} × ${money(c / 100)} = ${money(tot / 100)}. Depois subtraímos: R$ 100,00 − ${money(tot / 100)} = ${money((10000 - tot) / 100)}.`, money((10000 - tot) / 100)); }
    case 2: { const d = ri(3, 8), q = ri(12, 45);
      return numQ(`${d * q} figurinhas foram divididas igualmente entre ${d} amigos. Quantas cada um recebeu?`, q, `Divisão: ${d * q} ÷ ${d} = ${q}.`); }
    case 3: { const d = ri(2, 6), Q = ri(11, 59);
      return numQ(`Uma fita de ${fmt(dec(Q * d, 1))} m foi cortada em ${d} pedaços iguais. Quantos metros tem cada pedaço?`, dec(Q, 1),
        `Divisão de decimal: ${fmt(dec(Q * d, 1))} ÷ ${d} = ${fmt(dec(Q, 1))} m.`); }
    case 4: { const v = pick([1.5, 2.5, 0.5, 1.25, 0.75]), n = ri(3, 9);
      return numQ(`Uma garrafa tem ${fmt(v)} litro${v >= 2 ? 's' : ''} de suco. Quantos litros há em ${n} garrafas iguais?`, r6(v * n), `Multiplicação: ${n} × ${fmt(v)} = ${fmt(v * n)} litros.`); }
    case 5: { const cap = pick([40, 45, 50]); let al; do { al = ri(150, 400); } while (al % cap === 0);
      const nb = Math.ceil(al / cap);
      return numQ(`Uma escola vai levar ${al} alunos a um passeio. Cada ônibus leva ${cap} alunos. Quantos ônibus são necessários para levar TODOS?`, nb,
        `${al} ÷ ${cap} = ${Math.floor(al / cap)} e sobram ${al % cap} alunos. Esses alunos também precisam ir, então é preciso mais 1 ônibus: ${nb}.`); }
    case 6: { const a = ri(15, 60), b = ri(15, 60);
      return numQ(`${nm} correu ${fmt(dec(a, 1))} km de manhã e ${fmt(dec(b, 1))} km à tarde. Quantos km correu ao todo?`, dec(a + b, 1),
        `Adição com vírgula embaixo de vírgula: ${fmt(dec(a, 1))} + ${fmt(dec(b, 1))} = ${fmt(dec(a + b, 1))} km.`); }
    case 7: { const x = ri(5, 25) * 50, n = ri(3, 8);
      return numQ(`${nm} guardou ${money(x / 100)} por semana durante ${n} semanas. Quanto juntou?`, r6(x * n / 100), `Multiplicação: ${n} × ${money(x / 100)} = ${money(x * n / 100)}.`, money(x * n / 100)); }
    case 8: { const d = ri(2, 5), v = ri(1500, 4500);
      return numQ(`A conta da pizzaria deu ${money(d * v / 100)} e foi dividida igualmente entre ${d} pessoas. Quanto cada uma pagou?`, r6(v / 100),
        `Divisão: ${money(d * v / 100)} ÷ ${d} = ${money(v / 100)}.`, money(v / 100)); }
    case 9: { const tot = ri(120, 300), li = ri(30, 100);
      return numQ(`Um livro tem ${tot} páginas. ${nm} já leu ${li}. Quantas páginas faltam?`, tot - li, `Subtração: ${tot} − ${li} = ${tot - li}.`); }
    default: { const t2 = ri(4, 9), a = ri(22, 35);
      return numQ(`Uma escola tem ${t2} turmas com ${a} alunos cada. Quantos alunos há ao todo?`, t2 * a, `Multiplicação: ${t2} × ${a} = ${t2 * a}.`); }
  }
}

// ---------- Arme e efetue: as quatro operações ----------
function armeEfetue(level) {
  const op = ri(0, 3);
  if (op === 0) { const A = ri(100, 9999), B = ri(100, 9999);
    return numQ(`Arme e efetue: ${fmt(dec(A, 2))} + ${fmt(dec(B, 2))}`, dec(A + B, 2), `Coloque vírgula embaixo de vírgula e some normalmente: ${fmt(dec(A + B, 2))}.`); }
  if (op === 1) { let A = ri(500, 9999), B = ri(100, 4999); if (B > A) [A, B] = [B, A];
    const dA = pick([1, 2]); const a = dec(A, 2), b = dec(B, dA === 1 ? 1 : 2); const ans = r6(a - b);
    if (ans <= 0) return armeEfetue(level);
    return numQ(`Arme e efetue: ${fmt(a)} − ${fmt(b)}`, ans, `Vírgula embaixo de vírgula. Se faltar casa decimal, completamos com zero. ${fmt(a)} − ${fmt(b)} = ${fmt(ans)}.`); }
  if (op === 2) return multDec(level);
  return divDec(level);
}

export const mathGens = {
  multDec, multPot, divInt, divDec, problema, armeEfetue,
};

export function genMany(fn, n, level) {
  const out = [];
  const seen = new Set();
  let tries = 0;
  while (out.length < n && tries < n * 10) {
    const q = fn(level);
    tries++;
    if (seen.has(q.q)) continue;
    seen.add(q.q);
    out.push(q);
  }
  return out;
}
