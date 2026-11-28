'use client';
import { useEffect, useMemo, useState } from 'react';
import { planejar } from '@/lib/joao/contaGuiada';
import { sfx } from '@/lib/som';

const key = (r, c) => `${r},${c}`;

export default function ContaGuiada({ conta, continuarAteZero, onUsar }) {
  const plano = useMemo(() => planejar(conta, continuarAteZero), [conta, continuarAteZero]);
  if (!plano) return <p className="cg-msg">Essa conta não dá para guiar aqui. Use a folha livre ou o caderno 😉</p>;
  if (plano.tipo === 'virgula') return <MoverVirgula p={plano} onUsar={onUsar} />;
  return <Guiada key={JSON.stringify(conta)} g={plano} conta={conta} onUsar={onUsar} />;
}

function Guiada({ g, conta, onUsar }) {
  const [i, setI] = useState(0);
  const [ans, setAns] = useState({});        // key -> {v, fase}
  const [virg, setVirg] = useState(new Set());
  const [riscos, setRiscos] = useState(new Set());
  const [mais10, setMais10] = useState(new Set());
  const [sinais, setSinais] = useState({});
  const [linhasExtra, setLinhasExtra] = useState(new Set());
  const [buf, setBuf] = useState('');
  const [erros, setErros] = useState(0);
  const [dica, setDica] = useState(false);
  const [msg, setMsg] = useState(g.intro);
  const [tremer, setTremer] = useState(false);
  const [tabuada, setTabuada] = useState(conta.op === '÷');
  const st = g.steps[i];
  const fim = i >= g.steps.length;
  const faseAtual = st?.fase || (fim ? g.steps[g.steps.length - 1]?.fase : '');

  function concluir(step, valor) {
    const na = { ...ans };
    if (step.virgula) { const s = new Set(virg); s.add(key(...step.slot[0])); setVirg(s); }
    else if (step.pergunta) {
      const s = new Set(virg); s.add(key(...step.poeVirgula)); setVirg(s);
      for (const [r, c] of step.pads || []) na[key(r, c)] = { v: '0', fase: 'fim', pad: true };
    } else step.slot.forEach(([r, c], j) => { na[key(r, c)] = { v: valor[j], fase: step.fase }; });
    if (step.risca) setRiscos((s) => new Set(s).add(key(...step.risca)));
    if (step.mais10) setMais10((s) => new Set(s).add(key(...step.mais10)));
    if (step.sinalEm) setSinais((s) => ({ ...s, [key(...step.sinalEm)]: '−' }));
    if (step.linhas) setLinhasExtra((s) => { const n = new Set(s); step.linhas.forEach((l) => n.add(key(...l))); return n; });
    setAns(na);
    setBuf(''); setErros(0); setDica(false);
    const prox = g.steps[i + 1];
    setI(i + 1);
    if (!prox) { sfx.win(); setMsg(`🎉 Conta pronta! Resultado: ${g.resultado}`); }
    else { sfx.right(); setMsg(null); }
  }
  function errar() {
    sfx.wrong();
    setTremer(true); setTimeout(() => setTremer(false), 350);
    const n = erros + 1;
    setErros(n); setBuf(''); setDica(true);
    if (n >= 3) { setMsg(`Vamos juntos: ${st.hint}`); setTimeout(() => concluir(st, st.expect), 1400); }
  }
  function tecla(t) {
    if (fim || !st) return;
    if (t === '⌫') { setBuf(buf.slice(0, -1)); return; }
    sfx.tap();
    if (st.virgula) { if (t === ',') concluir(st, ','); else errar(); return; }
    if (t === ',') { errar(); return; }
    const nb = buf + t;
    const alvo = st.expect.length;
    if (nb.length < alvo) { setBuf(nb); return; }
    if (nb === st.expect) concluir(st, nb); else errar();
  }
  useEffect(() => {
    function onKey(e) {
      if (e.target.closest?.('input, textarea')) return;
      const m = { '.': ',', Backspace: '⌫' };
      const t = m[e.key] || e.key;
      if (/^[0-9,]$/.test(t) || t === '⌫') { e.preventDefault(); e.stopPropagation(); tecla(t); }
    }
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  });
  function recomecar() { setI(0); setAns({}); setVirg(new Set()); setRiscos(new Set()); setMais10(new Set()); setSinais({}); setLinhasExtra(new Set()); setBuf(''); setErros(0); setDica(false); setMsg(g.intro); }

  // células do passo atual (para mostrar o que está sendo digitado)
  const slotMap = {};
  if (st?.slot && !st.virgula) st.slot.forEach(([r, c], j) => { slotMap[key(r, c)] = buf[j] ?? ''; });
  const alvoVirg = st?.virgula ? key(...st.slot[0]) : null;

  const linhas = [];
  for (let r = 0; r < g.rows; r++) {
    for (let c = 0; c < g.cols; c++) {
      const kk = key(r, c);
      const fixo = g.cells[kk];
      const a = ans[kk];
      let v = '';
      let cls = 'cg-cel';
      if (r === 0) cls += ' peq';
      if (fixo) { v = fixo.v; cls += ` ${fixo.tipo}`; }
      if (sinais[kk]) { v = sinais[kk]; cls += ' sinal'; }
      if (a && (r !== 0 || a.fase === faseAtual)) { v = a.v; cls += a.pad ? ' pad' : ' escrito'; }
      if (kk in slotMap) { v = slotMap[kk]; cls += ' alvo'; }
      if (kk === alvoVirg) cls += ' alvo-virg';
      if (riscos.has(kk)) cls += ' riscado';
      if (g.bb.has(kk) || linhasExtra.has(kk)) cls += ' bb';
      if (g.bl.has(kk)) cls += ' bl';
      linhas.push(
        <div key={kk} className={cls}>
          {mais10.has(kk) && <span className="cg-1">1</span>}
          <span className="cg-v">{v}</span>
          {(g.commas.has(kk) || virg.has(kk)) && <span className="cg-virg">,</span>}
        </div>
      );
    }
  }

  const D = conta.op === '÷' ? Number(String(conta.b).replace(',', '')) : 0;
  const resultadoNum = String(g.resultado).split(' ')[0];

  return (
    <div className="cg">
      <div className={`cg-folha ${tremer ? 'tremer' : ''}`} style={{ gridTemplateColumns: `repeat(${g.cols}, var(--cg))` }}>
        {linhas}
      </div>

      {conta.op === '÷' && fim && (
        <div className="cg-nomes">
          <span><b>Dividendo:</b> {conta.a}</span><span><b>Divisor:</b> {conta.b}</span>
          <span><b>Quociente:</b> {resultadoNum}</span>{g.resto != null && <span><b>Resto:</b> {g.resto}</span>}
        </div>
      )}

      <div className={`cg-instr ${fim ? 'ok' : ''}`}>
        {msg && <p className="cg-msg">{msg}</p>}
        {!fim && <p className="cg-prompt">👉 {st.prompt}</p>}
        {!fim && st.pergunta && <div className="cg-pergunta">{buf || '?'}</div>}
        {!fim && dica && <p className="cg-dica">💡 {st.hint}</p>}
        {fim && onUsar && <button className="btn btn-green" onClick={() => onUsar(resultadoNum)}>Usar este resultado na resposta</button>}
      </div>

      {!fim && (
        <div className="cg-teclado">
          {['7', '8', '9', '4', '5', '6', '1', '2', '3', ',', '0', '⌫'].map((t) => (
            <button key={t} className={`cg-tecla ${t === ',' ? 'virg' : ''} ${t === '⌫' ? 'apaga' : ''}`} onClick={() => tecla(t)}>{t}</button>
          ))}
        </div>
      )}

      <div className="cg-ferr">
        {!fim && <button className="rasc-btn" onClick={() => setDica(true)}>💡 Dica</button>}
        {D > 1 && <button className={`rasc-btn ${tabuada ? 'on' : ''}`} onClick={() => setTabuada(!tabuada)}>📋 Tabuada do {D}</button>}
        <button className="rasc-btn" onClick={recomecar}>↺ Recomeçar</button>
        <span className="cg-passo">Passo {Math.min(i + 1, g.steps.length)} de {g.steps.length}</span>
      </div>

      {tabuada && D > 1 && (
        <div className="cg-tabuada">
          {Array.from({ length: 9 }, (_, n) => n + 1).map((n) => <span key={n}>{D} × {n} = <b>{D * n}</b></span>)}
        </div>
      )}
    </div>
  );
}

// ×/÷ por 10, 100, 1000: o aluno move a vírgula
function MoverVirgula({ p, onUsar }) {
  const PAD = 3;
  const digs = ('0'.repeat(PAD) + p.digitos + '0'.repeat(PAD)).split('');
  const inicio = PAD + p.digitos.length - p.d; // vírgula fica antes deste índice
  const alvo = inicio + p.dir * p.z;
  const [pos, setPos] = useState(inicio);
  const [ok, setOk] = useState(null);
  const valor = (() => {
    const int = digs.slice(0, pos).join('').replace(/^0+(?=\d)/, '') || '0';
    const dec = digs.slice(pos).join('').replace(/0+$/, '');
    return int + (dec ? ',' + dec : '');
  })();
  function mover(d) { setOk(null); sfx.tap(); setPos(Math.max(1, Math.min(digs.length - 1, pos + d))); }
  function conferir() { if (pos === alvo) { sfx.win(); setOk(true); } else { sfx.wrong(); setOk(false); } }
  return (
    <div className="cg">
      <p className="cg-prompt">👉 {p.op === '×' ? 'Multiplicar' : 'Dividir'} por {p.fator === '1000' ? '1.000' : p.fator}: mova a vírgula {p.z} casa{p.z > 1 ? 's' : ''} para a <b>{p.dir === 1 ? 'DIREITA' : 'ESQUERDA'}</b>.</p>
      <div className="mv">
        {digs.map((d, i) => (
          <span key={i} className="mv-d">
            {i === pos && <span className="mv-virg">,</span>}
            <span className={i >= PAD && i < PAD + p.digitos.length ? '' : 'mv-zero'}>{d}</span>
          </span>
        ))}
      </div>
      <div className="mv-btns">
        <button className="btn btn-outline" onClick={() => mover(-1)}>← vírgula</button>
        <button className="btn btn-outline" onClick={() => mover(1)}>vírgula →</button>
        <button className="btn btn-blue" onClick={conferir}>Conferir</button>
      </div>
      <p className="cg-msg">Número agora: <b>{valor}</b></p>
      {ok === false && <p className="cg-dica">💡 Cada zero do {p.fator === '1000' ? '1.000' : p.fator} anda uma casa. {p.op === '×' ? 'Multiplicar faz o número crescer: vírgula para a direita.' : 'Dividir faz o número diminuir: vírgula para a esquerda.'} Os zeros cinza completam as casas que faltam.</p>}
      {ok && (
        <div className="cg-instr ok">
          <p className="cg-msg">🎉 Isso! Resultado: <b>{valor}</b></p>
          {onUsar && <button className="btn btn-green" onClick={() => onUsar(valor)}>Usar este resultado na resposta</button>}
        </div>
      )}
    </div>
  );
}
