'use client';
// Visuais animados usados nas aulas: conta sendo resolvida, quadro de ordens, listas, astros…
import { useEffect, useMemo, useRef, useState } from 'react';
import { planejar } from '@/lib/joao/contaGuiada';
import { falar, sfx } from '@/lib/som';

const key = (r, c) => `${r},${c}`;

// Estado da conta depois de k passos (reproduz a lógica da conta guiada)
export function estadoAte(g, k) {
  const ans = {}, virg = new Set(), riscos = new Set(), mais10 = new Set(), linhas = new Set(), sinais = {};
  for (let i = 0; i < Math.min(k, g.steps.length); i++) {
    const st = g.steps[i];
    if (st.virgula) virg.add(key(...st.slot[0]));
    else if (st.pergunta) { virg.add(key(...st.poeVirgula)); (st.pads || []).forEach(([r, c]) => { ans[key(r, c)] = { v: '0', fase: 'fim', pad: true }; }); }
    else st.slot.forEach(([r, c], j) => { ans[key(r, c)] = { v: st.expect[j], fase: st.fase }; });
    if (st.risca) riscos.add(key(...st.risca));
    if (st.mais10) mais10.add(key(...st.mais10));
    if (st.sinalEm) sinais[key(...st.sinalEm)] = '−';
    (st.linhas || []).forEach((l) => linhas.add(key(...l)));
  }
  return { ans, virg, riscos, mais10, linhas, sinais };
}

export function GradeConta({ g, k }) {
  const e = estadoAte(g, k);
  const st = g.steps[k];
  const fase = st?.fase || g.steps[g.steps.length - 1]?.fase;
  const alvo = new Set((st?.slot || []).map((s) => key(...s)));
  const cel = [];
  for (let r = 0; r < g.rows; r++) for (let c = 0; c < g.cols; c++) {
    const kk = key(r, c);
    const fixo = g.cells[kk]; const a = e.ans[kk];
    let v = ''; let cls = 'cg-cel';
    if (r === 0) cls += ' peq';
    if (fixo) { v = fixo.v; cls += ` ${fixo.tipo}`; }
    if (e.sinais[kk]) { v = e.sinais[kk]; cls += ' sinal'; }
    if (a && (r !== 0 || a.fase === fase)) { v = a.v; cls += a.pad ? ' pad' : ' escrito'; }
    if (alvo.has(kk)) cls += st?.virgula ? ' alvo-virg' : ' alvo';
    if (e.riscos.has(kk)) cls += ' riscado';
    if (g.bb.has(kk) || e.linhas.has(kk)) cls += ' bb';
    if (g.bl.has(kk)) cls += ' bl';
    cel.push(
      <div key={kk} className={cls}>
        {e.mais10.has(kk) && <span className="cg-1">1</span>}
        <span className="cg-v">{v}</span>
        {(g.commas.has(kk) || e.virg.has(kk)) && <span className="cg-virg">,</span>}
      </div>
    );
  }
  return <div className="cg-folha" style={{ gridTemplateColumns: `repeat(${g.cols}, var(--cg))` }}>{cel}</div>;
}

// Conta resolvida sozinha, passo a passo, com narração de cada passo
export function ContaAnimada({ conta, continuar = true, ativo, estatico, onFim }) {
  const g = useMemo(() => planejar(conta, continuar), [conta, continuar]);
  const [k, setK] = useState(estatico ? 9999 : 0);
  const [legenda, setLegenda] = useState('');
  const vivo = useRef(true);
  useEffect(() => () => { vivo.current = false; }, []);

  useEffect(() => {
    if (!g || estatico || !ativo || g.tipo === 'virgula') return;
    if (k >= g.steps.length) {
      const r = String(g.resultado).split(' ')[0];
      setLegenda(`Resultado: ${g.resultado}`);
      sfx.win();
      falar(`Pronto! O resultado é ${r}${g.resto ? `, e o resto é ${g.resto}` : ''}.`, undefined, 'pt-BR', false, () => vivo.current && onFim && onFim());
      return;
    }
    const st = g.steps[k];
    setLegenda(st.hint);
    let feito = false;
    const avanca = () => { if (feito || !vivo.current) return; feito = true; sfx.pop(); setTimeout(() => vivo.current && setK((x) => x + 1), 350); };
    falar(st.hint, undefined, 'pt-BR', false, avanca);
    const seg = setTimeout(avanca, 2500 + st.hint.length * 90); // segurança se a voz falhar
    return () => clearTimeout(seg);
  }, [k, ativo, g, estatico]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { if (estatico || !g) onFim && onFim(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (!g) return null;
  if (g.tipo === 'virgula') return <QuadroOrdens numero={conta.a} op={conta.op} fator={conta.b} ativo={ativo} estatico={estatico} onFim={onFim} />;
  return (
    <div className="cg aula-conta">
      <GradeConta g={g} k={Math.min(k, g.steps.length)} />
      {!estatico && <p className="aula-legenda">{legenda || g.intro}</p>}
      {estatico && <p className="aula-legenda">Resultado: <b>{g.resultado}</b></p>}
    </div>
  );
}

// Quadro de ordens: os algarismos "andam" para a esquerda (× 10, 100, 1000) ou para a direita (÷)
const ORDENS = ['UM', 'C', 'D', 'U', 'd', 'c', 'm', 'dm'];
export function QuadroOrdens({ numero, op, fator, ativo, estatico, onFim }) {
  const z = { '10': 1, '100': 2, '1000': 3 }[String(fator).replace('.', '')] || 1;
  const [int, dec = ''] = String(numero).split(',');
  const U = 3;
  const antes = [...int].map((d, i) => ({ d, col: U - (int.length - 1 - i) })).concat([...dec].map((d, j) => ({ d, col: U + 1 + j })));
  const desl = op === '×' ? -z : z;
  const [depois, setDepois] = useState(!!estatico);
  useEffect(() => {
    if (estatico || !ativo) return;
    let vivo = true;
    const t = setTimeout(() => {
      if (!vivo) return;
      setDepois(true); sfx.pop();
      const fim = setTimeout(() => {
        const txt = op === '×' ? `Cada algarismo andou ${z} ordem${z > 1 ? 's' : ''} para a esquerda. A vírgula ficou no lugar, entre as unidades e os décimos.` : `Cada algarismo andou ${z} ordem${z > 1 ? 's' : ''} para a direita. Onde faltou algarismo, colocamos zero.`;
        falar(txt, undefined, 'pt-BR', false, () => vivo && onFim && onFim());
      }, 900);
      return () => clearTimeout(fim);
    }, 900);
    return () => { vivo = false; clearTimeout(t); };
  }, [ativo, estatico]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (estatico) onFim && onFim(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const pos = antes.map((a) => ({ ...a, col: a.col + (depois ? desl : 0) }));
  const cols = pos.map((p) => p.col);
  const minC = Math.min(...cols, U), maxC = Math.max(...cols, U);
  const zeros = [];
  if (depois) for (let c = minC; c <= Math.max(maxC, U); c++) if (!cols.includes(c) && (c <= U || c < Math.max(...cols))) zeros.push(c);
  const resultado = (() => {
    const map = {}; pos.forEach((p) => { map[p.col] = p.d; }); zeros.forEach((c) => { map[c] = '0'; });
    const ks = Object.keys(map).map(Number).sort((a, b) => a - b);
    let i2 = '', d2 = '';
    ks.forEach((c) => { if (c <= U) i2 += map[c]; else d2 += map[c]; });
    i2 = i2.replace(/^0+(?=\d)/, '') || '0'; d2 = d2.replace(/0+$/, '');
    return i2 + (d2 ? ',' + d2 : '');
  })();
  return (
    <div className="qo-wrap">
      <div className="qo-conta">{numero} {op} {fator === '1000' ? '1.000' : fator} {depois ? `= ${resultado}` : ''}</div>
      <div className="qo">
        <div className="qo-head">{ORDENS.map((o, i) => <span key={o} className={i > U ? 'dec' : ''}>{o}</span>)}</div>
        <div className="qo-linha">
          {ORDENS.map((o, i) => <span key={o} className="qo-casa" />)}
          {pos.map((p, i) => <span key={i} className="qo-dig" style={{ left: `calc(${p.col} * var(--qo))` }}>{p.d}</span>)}
          {zeros.map((c) => <span key={'z' + c} className="qo-dig zero" style={{ left: `calc(${c} * var(--qo))` }}>0</span>)}
          <span className="qo-virg" style={{ left: `calc(${U + 1} * var(--qo))` }}>,</span>
        </div>
      </div>
    </div>
  );
}

// Lista que vai aparecendo item por item
export function ListaAnimada({ itens, ativo, estatico, onFim }) {
  const [n, setN] = useState(estatico ? itens.length : 0);
  useEffect(() => {
    if (estatico) { onFim && onFim(); return; }
    if (!ativo) return;
    if (n >= itens.length) { onFim && onFim(); return; }
    const t = setTimeout(() => { setN(n + 1); sfx.tap(); }, n === 0 ? 300 : 1100);
    return () => clearTimeout(t);
  }, [n, ativo, estatico]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <ul className="aula-lista">
      {itens.slice(0, n).map((it, i) => {
        const [emo, txt, en] = Array.isArray(it) ? it : ['•', it];
        return (
          <li key={i} className="aula-item">
            <span className="aula-item-emo">{emo}</span><span>{txt}</span>
            {en && <button className="ouvir peq" onClick={() => falar(en, 0.75, 'en-US')}>🔊</button>}
          </li>
        );
      })}
    </ul>
  );
}

export function Cartaz({ emoji, linhas = [] }) {
  return (
    <div className="aula-cartaz">
      {emoji && <div className="aula-cartaz-emo">{emoji}</div>}
      {linhas.map((l) => <div key={l} className="aula-cartaz-linha">{l}</div>)}
    </div>
  );
}

export function Compara({ esq, dir }) {
  return (
    <div className="aula-compara">
      {[esq, dir].map((lado, i) => (
        <div key={i} className="aula-lado">
          <div className="aula-lado-emo">{lado.emoji}</div>
          <h4>{lado.titulo}</h4>
          <ul>{lado.itens.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}

// Astros animados (Ciências)
export function Astro({ modo }) {
  if (modo === 'rotacao') return (
    <div className="astro"><div className="sol">☀️</div><div className="seta">➜ luz</div><div className="terra-gira"><span>🌍</span><div className="noite" /></div>
      <p className="astro-leg">A Terra gira em torno de si mesma: o lado virado para o Sol está de dia; o outro, de noite.</p></div>
  );
  if (modo === 'orbita') return (
    <div className="astro"><div className="orbita"><div className="sol-c">☀️</div><div className="trilho" /><div className="terra-orb">🌍</div></div>
      <p className="astro-leg">A Terra dá uma volta ao redor do Sol em cerca de 365 dias e 6 horas.</p></div>
  );
  if (modo === 'fases') return (
    <div className="astro"><div className="fases">{['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘'].map((f, i) => <span key={i} style={{ animationDelay: `${i * 0.5}s` }}>{f}</span>)}</div>
      <div className="fases-nomes"><span>Nova</span><span>Crescente</span><span>Cheia</span><span>Minguante</span></div></div>
  );
  return null;
}
