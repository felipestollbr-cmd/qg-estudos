// Motor da "conta guiada casa por casa" (como no caderno).
// Gera a conta armada (células fixas) e a lista de passos que o aluno preenche.
// Linha 0 = "vai um" / empréstimos (números pequenos).

const toNum = (s) => {
  const [i, d = ''] = String(s).split(',');
  return { s: (i + d).replace(/^0+(?=\d)/, '') || '0', d: d.length, raw: String(s) };
};
const fmtRes = (digits, d) => {
  let s = String(digits).replace(/^0+(?=\d)/, '');
  if (!d) return s || '0';
  s = s.padStart(d + 1, '0');
  const ii = s.slice(0, s.length - d).replace(/^0+(?=\d)/, '') || '0';
  const dd = s.slice(s.length - d).replace(/0+$/, '');
  return ii + (dd ? ',' + dd : '');
};
const SINAL = { '+': '+', '−': '−', '×': '×', '÷': '÷' };

function novo() {
  return { cells: {}, bb: new Set(), bl: new Set(), commas: new Set(), steps: [], rows: 4, cols: 6, intro: null };
}
const k = (r, c) => `${r},${c}`;
function set(g, r, c, v, tipo = 'fixo') { g.cells[k(r, c)] = { v: String(v), tipo }; }

// ---------------- adição e subtração ----------------
function addSub(a, b, op) {
  const A = toNum(a), B = toNum(b);
  const D = Math.max(A.d, B.d);
  const sa = A.s + '0'.repeat(D - A.d), sb = B.s + '0'.repeat(D - B.d);
  if (op === '−' && BigInt(sa) < BigInt(sb)) return null;
  const W = Math.max(sa.length, sb.length);
  const g = novo();
  g.cols = W + 2; g.rows = 4;
  const col = (p) => g.cols - 1 - p;
  const dig = (s, p) => (p < s.length ? +s[s.length - 1 - p] : 0);
  for (let p = 0; p < sa.length; p++) set(g, 1, col(p), sa[sa.length - 1 - p], p < D - A.d ? 'pad' : 'fixo');
  for (let p = 0; p < sb.length; p++) set(g, 2, col(p), sb[sb.length - 1 - p], p < D - B.d ? 'pad' : 'fixo');
  if (D > 0) { g.commas.add(k(1, col(D))); g.commas.add(k(2, col(D))); }
  set(g, 2, 0, op, 'sinal');
  for (let c = 0; c < g.cols; c++) g.bb.add(k(2, c));
  if (D > 0 && (A.d !== B.d)) g.intro = 'Vírgula embaixo de vírgula! Completamos com zero (em cinza) as casas que faltavam.';
  else if (D > 0) g.intro = 'Vírgula embaixo de vírgula! Comece pela coluna da direita.';
  else g.intro = 'Comece pela coluna da direita (as unidades).';

  const nomeCol = (p) => {
    const rel = p - D;
    if (rel === -1) return 'dos décimos'; if (rel === -2) return 'dos centésimos'; if (rel === -3) return 'dos milésimos';
    if (rel === 0) return 'das unidades'; if (rel === 1) return 'das dezenas'; if (rel === 2) return 'das centenas'; if (rel === 3) return 'dos milhares';
    return '';
  };
  const virgulaStep = (row) => ({ slot: [[row, col(D)]], expect: ',', virgula: true, prompt: 'Agora coloque a vírgula no resultado.', hint: 'Vírgula embaixo de vírgula: ela fica na mesma coluna das vírgulas de cima. Toque na tecla ",".' });

  if (op === '+') {
    let carry = 0;
    for (let p = 0; p < W; p++) {
      if (D > 0 && p === D) g.steps.push(virgulaStep(3));
      const x = dig(sa, p), y = dig(sb, p), s = x + y + carry;
      g.steps.push({
        slot: [[3, col(p)]], expect: String(s % 10), fase: 'conta',
        prompt: `Some a coluna ${nomeCol(p)}.`,
        hint: `${x} + ${y}${carry ? ` + ${carry} (vai um)` : ''} = ${s}.${s >= 10 ? ` Escreva o ${s % 10} e o ${Math.floor(s / 10)} vai para a próxima coluna.` : ''}`,
      });
      if (s >= 10) {
        g.steps.push({ slot: [[0, col(p + 1)]], expect: String(Math.floor(s / 10)), fase: 'conta', peq: true, prompt: 'Vai um! Escreva o número que sobe, em cima da próxima coluna.', hint: `Deu ${s}: o ${Math.floor(s / 10)} sobe para a coluna da esquerda.` });
      }
      carry = Math.floor(s / 10);
    }
    if (D > 0 && W === D) g.steps.push(virgulaStep(3));
    if (carry) g.steps.push({ slot: [[3, col(W)]], expect: String(carry), fase: 'conta', prompt: 'Sobrou o "vai um" na última coluna. Escreva no resultado.', hint: `Desce o ${carry} que subiu.` });
    g.resultado = fmtRes(String(BigInt(sa) + BigInt(sb)), D);
    return g;
  }

  // subtração com empréstimo
  const top = Array.from({ length: W }, (_, p) => dig(sa, p));
  const res = String(BigInt(sa) - BigInt(sb));
  const L = Math.max(res.length, D + 1);
  const linhaTop = Array(W).fill(1); // em que linha está o valor atual de cima
  for (let p = 0; p < W; p++) {
    if (D > 0 && p === D) g.steps.push(virgulaStep(3));
    const y = dig(sb, p);
    if (top[p] < y) {
      let j = p + 1; while (top[j] === 0) j++;
      for (let q = j; q > p; q--) {
        const antes = top[q];
        const depois = q === j ? antes - 1 : 9;
        g.steps.push({
          slot: [[0, col(q)]], expect: String(depois), fase: 'conta', peq: true,
          prompt: q === j ? `${top[p]} não dá para tirar ${y}. Peça emprestado ao vizinho da esquerda: ele vira quanto?` : 'Esse zero não tem para emprestar: ele vira 10, empresta 1 e fica com quanto?',
          hint: q === j ? `O ${antes} empresta 1 e vira ${depois}.` : 'O 0 vira 10, empresta 1 e fica 9.',
          risca: [linhaTop[q], col(q)], mais10: q === p + 1 ? [linhaTop[p], col(p)] : null,
        });
        top[q] = depois; linhaTop[q] = 0;
      }
      top[p] += 10;
    }
    const v = top[p] - y;
    if (p < L) {
      g.steps.push({ slot: [[3, col(p)]], expect: String(v), fase: 'conta', prompt: `Subtraia a coluna ${nomeCol(p)}.`, hint: `${top[p]} − ${y} = ${v}.` });
    }
  }
  if (D > 0 && W === D) g.steps.push(virgulaStep(3));
  g.resultado = fmtRes(res, D);
  return g;
}

// ---------------- multiplicação ----------------
function mult(a, b) {
  const A = toNum(a), B = toNum(b);
  const sa = A.s, sb = B.s;
  if (sb.length > 2 || sa.length > 4) return null;
  const m = sb.length;
  const showA = a.replace(',', ''), showB = b.replace(',', '');
  const g = novo();
  g.cols = Math.max(showA.length, showB.length, sa.length + m) + 2;
  const col = (p) => g.cols - 1 - p;
  const dig = (s, p) => (p < s.length ? +s[s.length - 1 - p] : 0);
  for (let p = 0; p < showA.length; p++) set(g, 1, col(p), showA[showA.length - 1 - p]);
  for (let p = 0; p < showB.length; p++) set(g, 2, col(p), showB[showB.length - 1 - p]);
  if (A.d) g.commas.add(k(1, col(A.d)));
  if (B.d) g.commas.add(k(2, col(B.d)));
  set(g, 2, 0, '×', 'sinal');
  for (let c = 0; c < g.cols; c++) g.bb.add(k(2, c));
  g.intro = (A.d || B.d)
    ? 'Na multiplicação, arme a conta pela direita e faça como se não houvesse vírgula. No final, contamos as casas decimais.'
    : 'Comece multiplicando pelo algarismo da direita.';
  const nA = BigInt(sa);
  const parciais = [];
  for (let kk = 0; kk < m; kk++) {
    const d = dig(sb, kk); const row = 3 + kk; const fase = 'p' + kk;
    let carry = 0;
    if (kk === 1) {
      set(g, row, 0, '+', 'sinal');
      g.steps.push({ slot: [[row, col(0)]], expect: '0', fase, prompt: 'Segunda linha: agora multiplicamos pela dezena. Na casa das unidades colocamos um 0 (ou deixamos o espaço).', hint: 'Quando multiplicamos pela dezena, o resultado começa uma casa para a esquerda: escreva 0 na coluna das unidades.' });
    }
    for (let i = 0; i < sa.length; i++) {
      const x = dig(sa, i); const v = x * d + carry; const p = i + kk;
      const ultimo = i === sa.length - 1;
      if (!ultimo) {
        g.steps.push({ slot: [[row, col(p)]], expect: String(v % 10), fase, prompt: `Multiplique ${d} × ${x}${carry ? ` e some o ${carry} que subiu` : ''}.`, hint: `${d} × ${x} = ${x * d}${carry ? `, + ${carry} = ${v}` : ''}.${v >= 10 ? ` Escreva o ${v % 10} e o ${Math.floor(v / 10)} sobe.` : ''}` });
        if (v >= 10) g.steps.push({ slot: [[0, col(p + 1)]], expect: String(Math.floor(v / 10)), fase, peq: true, prompt: 'Escreva o número que sobe (vai um) em cima da próxima coluna.', hint: `Deu ${v}: o ${Math.floor(v / 10)} sobe.` });
        carry = Math.floor(v / 10);
      } else {
        const s = String(v);
        const slot = s.length === 2 ? [[row, col(p + 1)], [row, col(p)]] : [[row, col(p)]];
        g.steps.push({ slot, expect: s, fase, prompt: `Último algarismo: ${d} × ${x}${carry ? ` + ${carry}` : ''}. Escreva o número inteiro.`, hint: `${d} × ${x} = ${x * d}${carry ? `, + ${carry} = ${v}` : ''}. Como é o último, escreva ${s} todo.` });
      }
    }
    parciais.push(nA * BigInt(d) * (kk ? 10n : 1n));
  }
  let total = nA * BigInt(sb);
  let rowRes = 3;
  if (m === 2) {
    for (let c = 0; c < g.cols; c++) g.bb.add(k(4, c));
    rowRes = 5;
    const P0 = String(parciais[0]), P1 = String(parciais[1]);
    const W = Math.max(P0.length, P1.length);
    let carry = 0;
    for (let p = 0; p < W; p++) {
      const x = dig(P0, p), y = dig(P1, p), s = x + y + carry;
      const ultimo = p === W - 1;
      if (ultimo && s >= 10) {
        g.steps.push({ slot: [[5, col(p + 1)], [5, col(p)]], expect: String(s), fase: 'soma', prompt: 'Some a última coluna e escreva o número inteiro.', hint: `${x} + ${y}${carry ? ` + ${carry}` : ''} = ${s}.` });
      } else {
        g.steps.push({ slot: [[5, col(p)]], expect: String(s % 10), fase: 'soma', prompt: 'Agora some as duas linhas, da direita para a esquerda.', hint: `${x} + ${y}${carry ? ` + ${carry} (vai um)` : ''} = ${s}.${s >= 10 ? ` Escreva ${s % 10} e vai ${Math.floor(s / 10)}.` : ''}` });
        if (s >= 10) g.steps.push({ slot: [[0, col(p + 1)]], expect: String(Math.floor(s / 10)), fase: 'soma', peq: true, prompt: 'Vai um! Escreva em cima da próxima coluna.', hint: `Deu ${s}: o ${Math.floor(s / 10)} sobe.` });
      }
      carry = Math.floor(s / 10);
    }
  }
  g.rows = rowRes + 1;
  const D = A.d + B.d;
  const ts = String(total);
  if (D > 0) {
    const pads = [];
    for (let p = ts.length; p <= D; p++) pads.push([rowRes, col(p)]);
    g.steps.push({
      pergunta: true, expect: String(D), fase: 'fim',
      prompt: `Agora a vírgula! Quantas casas decimais os dois fatores têm juntos? (${a} tem ${A.d} e ${b} tem ${B.d})`,
      hint: `${A.d} + ${B.d} = ${D}. O resultado terá ${D} casa${D > 1 ? 's' : ''} depois da vírgula, contando da direita.`,
      poeVirgula: [rowRes, col(D)], pads,
    });
  }
  g.resultado = fmtRes(ts, D);
  return g;
}

// ---------------- divisão (processo longo, método da chave) ----------------
function divisao(a, b, continuarAteZero) {
  let A = toNum(a), B = toNum(b);
  let intro = null;
  if (B.d > 0) {
    const f = 10 ** B.d;
    const sa = A.s + '0'.repeat(Math.max(0, B.d - A.d));
    const da = Math.max(0, A.d - B.d);
    intro = `Divisor com vírgula: multiplicamos os dois números por ${f} (igualamos as casas). ${a} ÷ ${b} vira ${fmtRes(sa, da)} ÷ ${B.s}.`;
    A = { s: sa.replace(/^0+(?=\d)/, ''), d: da };
    B = { s: B.s, d: 0 };
  }
  const D = Number(B.s);
  if (!D) return null;
  const digs = A.s.split('').map(Number);
  const nInt = digs.length - A.d; // algarismos da parte inteira
  const continuar = continuarAteZero || A.d > 0;
  const g = novo();
  const extra = continuar ? 3 : 0;
  const O = 1; // coluna livre à esquerda para o sinal de menos
  const q0 = O + digs.length + extra + 1; // coluna onde começa o divisor
  g.cols = q0 + Math.max(B.s.length, 5) + 1;
  digs.forEach((d, i) => set(g, 1, O + i, d));
  if (A.d) g.commas.add(k(1, O + nInt - 1));
  [...B.s].forEach((d, i) => set(g, 1, q0 + i, d));
  for (let c = q0; c < g.cols; c++) g.bb.add(k(1, c));
  g.bl.add(k(1, q0)); g.bl.add(k(2, q0));
  g.intro = intro || 'Divida da esquerda para a direita: veja quantas vezes o divisor cabe no número.';

  // primeiro "pedaço" do dividendo
  // Divisor de 1 algarismo: divisão "por ordens", como no livro (começa pela 1ª ordem, mesmo que dê 0).
  // Divisor maior: junta ordens até dar para dividir.
  const porOrdens = D < 10;
  let e = 0; let X = digs[0];
  if (!porOrdens) {
    while (X < D && e < digs.length - 1 && e < nInt - 1) { e++; X = X * 10 + digs[e]; }
    if (X < D) return null;
  }
  g.intro = intro || (porOrdens
    ? 'Divida ordem por ordem, da esquerda para a direita (como no quadro de ordens do livro). Se não der para dividir, o quociente dessa ordem é 0.'
    : 'Junte os primeiros algarismos até formar um número em que o divisor caiba. Use a tabuada do divisor para ajudar!');
  let qi = 0; let virgulaQ = false; let ciclo = 0; let zeros = 0;
  const qcol = () => q0 + qi;
  const quoc = [];
  while (true) {
    const q = Math.floor(X / D);
    const pr = q * D; const r = X - pr;
    const rowP = 2 + 2 * ciclo, rowR = 3 + 2 * ciclo;
    if (rowP === 2) { /* produto na linha 2 do lado esquerdo; quociente na linha 2 do lado direito */ }
    g.steps.push({
      slot: [[2, qcol()]], expect: String(q), fase: 'div',
      prompt: q === 0 ? `Quantas vezes o ${D} cabe em ${X}? (${X} é menor que ${D}...)` : `Quantas vezes o ${D} cabe em ${X}?`,
      hint: q === 0 ? `${X} é menor que ${D}: não dá para dividir. Escreva 0 no quociente e troque para a ordem seguinte.` : `${D} × ${q} = ${pr}${(q + 1) * D > X ? ` e ${D} × ${q + 1} = ${(q + 1) * D}, que passa de ${X}` : ''}. Então cabe ${q} vez${q === 1 ? '' : 'es'}.`,
    });
    quoc.push(q); qi++;
    const ps = String(pr);
    const slotP = [...ps].map((_, i) => [rowP, O + e - (ps.length - 1) + i]);
    g.steps.push({ slot: slotP, expect: ps, fase: 'div', prompt: `Multiplique ${q} × ${D} e escreva embaixo do ${X}, para subtrair.`, hint: `${q} × ${D} = ${pr}.`, sinalEm: [rowP, O + e - ps.length], linhas: Array.from({ length: Math.max(ps.length, String(X).length) }, (_, i) => [rowP, O + e - i]) });
    const rs = String(r);
    const slotR = [...rs].map((_, i) => [rowR, O + e - (rs.length - 1) + i]);
    g.steps.push({ slot: slotR, expect: rs, fase: 'div', prompt: `Subtraia: ${X} − ${pr}.`, hint: `${X} − ${pr} = ${r}.` });
    g.rows = Math.max(g.rows, rowR + 1);
    ciclo++;
    if (e + 1 < digs.length) {
      if (e + 1 === nInt && A.d > 0 && !virgulaQ) {
        g.steps.push({ slot: [[2, qcol() - 1]], expect: ',', virgula: true, fase: 'div', prompt: 'Vamos descer um algarismo que está depois da vírgula. Antes, coloque a vírgula no quociente!', hint: 'Passou a vírgula do dividendo → coloque a vírgula no quociente. Toque na tecla ",".' });
        virgulaQ = true;
      }
      e++;
      g.steps.push({ slot: [[rowR, O + e]], expect: String(digs[e]), fase: 'div', prompt: 'Abaixe o próximo algarismo do dividendo.', hint: `O próximo algarismo é ${digs[e]}: escreva ao lado do ${r}.` });
      X = r * 10 + digs[e];
    } else if (continuar && r !== 0 && zeros < 3) {
      if (!virgulaQ) {
        g.steps.push({ slot: [[2, qcol() - 1]], expect: ',', virgula: true, fase: 'div', prompt: `Acabaram os algarismos e ainda sobrou ${r}. Coloque a vírgula no quociente para continuar.`, hint: 'Para continuar dividindo, colocamos vírgula no quociente. Toque na tecla ",".' });
        virgulaQ = true;
      }
      e++; zeros++;
      g.steps.push({ slot: [[rowR, O + e]], expect: '0', fase: 'div', prompt: `Acrescente um zero ao resto ${r}.`, hint: `Depois da vírgula, colocamos um 0 ao lado do ${r}: ele vira ${r * 10}.` });
      X = r * 10;
    } else {
      g.resto = r;
      break;
    }
  }
  g.quoc = quoc;
  // monta o resultado a partir dos passos
  let qs = '';
  for (const st of g.steps) {
    if (st.slot && st.slot.length === 1 && st.slot[0][0] === 2 && st.slot[0][1] >= q0) qs += st.virgula ? ',' : st.expect;
  }
  // reordena vírgula (o passo vírgula foi registrado antes do próximo dígito)
  qs = qs.replace(/^0+(?=\d)/, '');
  g.resultado = qs.replace(/^,/, '0,');
  if (g.resto) g.resultado += ` (resto ${g.resto})`;
  return g;
}

// ---------------- × e ÷ por 10, 100, 1000: mover a vírgula ----------------
function moverVirgula(a, op, b) {
  const z = { '10': 1, '100': 2, '1000': 3 }[b];
  const A = toNum(a);
  return { tipo: 'virgula', numero: a, op, fator: b, z, dir: op === '×' ? 1 : -1, digitos: A.s, d: A.d };
}

export function planejar(conta, continuarAteZero = false) {
  if (!conta) return null;
  let { a, op, b } = conta;
  const orig = conta.a;
  if (op === '×') {
    const sig = (x) => toNum(x).s.length;
    // a ordem dos fatores não altera o produto: deixamos embaixo o fator com menos algarismos
    if (['10', '100', '1000'].includes(a) || (!['10', '100', '1000'].includes(b) && sig(b) > sig(a))) [a, b] = [b, a];
  }
  if ((op === '×' || op === '÷') && ['10', '100', '1000'].includes(b)) return moverVirgula(a, op, b);
  let g = null;
  if (op === '+' || op === '−') g = addSub(a, b, op);
  else if (op === '×') {
    g = mult(a, b);
    if (g && a !== orig) g.intro = `Trocamos a ordem dos fatores (${conta.a} × ${conta.b} = ${a} × ${b}): o resultado é o mesmo e a conta fica mais curta. ` + g.intro;
  }
  else if (op === '÷') g = divisao(a, b, continuarAteZero);
  return g;
}

export { fmtRes, SINAL };
