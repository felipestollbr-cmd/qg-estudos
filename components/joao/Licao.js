'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { prepare, isCorrect, correctText, shuffle } from '@/lib/helpers';
import { sfx, alternarSom, somMudo } from '@/lib/som';
import Mascote from '../Mascote';
import Rascunho from './Rascunho';

const ELOGIOS = ['Mandou bem!', 'Excelente!', 'Isso aí!', 'Perfeito!', 'Arrasou!', 'Show!', 'Muito bem!'];
const MAX_VIDAS = 5;

export default function Licao({ sessao, cor, onSair, onFim, rascunho = false }) {
  const [rascAberto, setRascAberto] = useState(true);
  const isSim = sessao.modo === 'simulado';
  const total = sessao.questoes.length;
  const [fila, setFila] = useState(() => sessao.questoes.map(prepare));
  const [idx, setIdx] = useState(0);
  const [vidas, setVidas] = useState(MAX_VIDAS);
  const [resp, setResp] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | certo | errado
  const [feitas, setFeitas] = useState(0);
  const [acertos, setAcertos] = useState(0); // acertos de primeira
  const erradas = useRef([]);
  const seguidas = useRef(0);
  const [combo, setCombo] = useState(0);
  const [mudo, setMudo] = useState(false);
  useEffect(() => { setMudo(somMudo()); }, []);
  const certasDePrimeira = useRef([]);
  const errouAlguma = useRef(new Set());
  const q = fila[idx];

  function verificar() {
    if (resp === null || resp === '' || status !== 'idle') return;
    const ok = isCorrect(q, resp);
    const chave = q.orig.q;
    if (ok) {
      seguidas.current += 1;
      if (seguidas.current >= 3 && seguidas.current % 1 === 0 && [3, 5, 8, 10].includes(seguidas.current)) { sfx.combo(); setCombo(seguidas.current); setTimeout(() => setCombo(0), 1600); }
      else sfx.right();
      setStatus('certo');
      setFeitas((f) => f + 1);
      if (!errouAlguma.current.has(chave)) {
        setAcertos((a) => a + 1);
        certasDePrimeira.current.push(q.orig);
      }
    } else {
      seguidas.current = 0;
      sfx.wrong();
      if (!isSim) setTimeout(() => sfx.vida(), 350);
      setStatus('errado');
      if (!errouAlguma.current.has(chave)) erradas.current.push(q.orig);
      errouAlguma.current.add(chave);
      if (isSim) setFeitas((f) => f + 1);
      else {
        setVidas((v) => v - 1);
        setFila((f) => [...f, prepare(q.orig)]); // volta no fim, como no Duolingo
      }
    }
  }

  function continuar() {
    const acabou = idx + 1 >= fila.length;
    const semVidas = !isSim && vidas <= 0;
    if (acabou || semVidas) {
      onFim({
        falhou: semVidas,
        acertos,
        total,
        vidas,
        erradas: erradas.current,
        certasDePrimeira: certasDePrimeira.current,
      });
      return;
    }
    setIdx(idx + 1);
    setResp(null);
    setStatus('idle');
  }

  useEffect(() => {
    function onKey(e) {
      if (e.key !== 'Enter') return;
      if (status === 'idle') verificar();
      else continuar();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const progresso = Math.min(100, (feitas / total) * 100);
  const rotulo = q.t === 'pairs' ? 'Ligue os pares' : q.t === 'input' ? 'Escreva a resposta' : 'Escolha a resposta certa';

  return (
    <div className="licao" style={{ '--cor': cor }}>
      <div className="licao-top">
        <button className="x-btn" onClick={onSair} aria-label="Sair da lição">✕</button>
        <div className="barra"><div className="barra-fill" style={{ width: `${progresso}%` }} /></div>
        {isSim ? <span className="pill">📝 {Math.min(feitas + (status === 'idle' ? 1 : 0), total)}/{total}</span>
               : <span className="vidas">❤️ {vidas}</span>}
        <button className="x-btn som-btn" onClick={() => setMudo(alternarSom())} aria-label="Ligar ou desligar o som">{mudo ? '🔇' : '🔊'}</button>
      </div>

      <div className={`licao-area ${rascunho && q.t !== 'pairs' ? 'com-rascunho' : ''}`}>
        <div className="licao-corpo" key={idx}>
          <div className="q-label">{rotulo}{q.pag && <span className="q-pag">📗 {q.pag}</span>}</div>
          <h2 className="q-texto">{q.q}</h2>
          {q.t === 'mc' && <MC q={q} resp={resp} setResp={setResp} status={status} />}
          {q.t === 'input' && <Entrada q={q} resp={resp} setResp={setResp} status={status} onEnter={verificar} />}
          {q.t === 'pairs' && <Pares q={q} onDone={() => setResp('done')} travado={status !== 'idle'} />}
          {rascunho && q.t !== 'pairs' && (
            <button className="rasc-toggle" onClick={() => setRascAberto(!rascAberto)}>
              {rascAberto ? '▲ Esconder rascunho' : '✏️ Abrir rascunho'}
            </button>
          )}
        </div>
        {rascunho && q.t !== 'pairs' && rascAberto && (
          <Rascunho key={'r' + idx} enunciado={q.q} onUsar={status !== 'idle' ? null : (v) => {
            if (q.t === 'input') setResp(v);
            else if (q.t === 'mc') {
              const n = (x) => String(x).replace(/^R\$\s*/, '').trim();
              const ix = q.o.findIndex((o) => n(o) === n(v) || Math.abs(Number(n(o).replace(/\./g, '').replace(',', '.')) - Number(n(v).replace(',', '.'))) < 1e-9);
              if (ix >= 0) setResp(ix);
            }
          }} />
        )}
      </div>

      {combo > 0 && <div className="combo">🔥 {combo} seguidas!</div>}
      <div className={`licao-rodape ${status}`}>
        {status === 'idle' && (
          <button className="btn btn-green btn-wide" disabled={resp === null || resp === ''} onClick={verificar}>
            Verificar
          </button>
        )}
        {status !== 'idle' && (
          <div className="feedback">
            <Mascote quem="joao" humor={status === 'certo' ? 'feliz' : 'triste'} tamanho={64} className="feedback-mascote" />
            <div className="feedback-txt">
              <strong>{status === 'certo' ? `✅ ${ELOGIOS[idx % ELOGIOS.length]}` : '❌ Ops! Resposta certa:'}</strong>
              {status === 'errado' && q.t !== 'pairs' && <div className="certa">{correctText(q)}</div>}
              {q.e && <p className="explica">{q.e}</p>}
            </div>
            <button className={`btn ${status === 'certo' ? 'btn-green' : 'btn-red'} btn-wide`} onClick={continuar} autoFocus>
              Continuar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function MC({ q, resp, setResp, status }) {
  return (
    <div className={`opcoes ${q.o.length === 2 ? 'duas' : ''}`}>
      {q.o.map((op, i) => {
        let cls = 'opcao';
        if (resp === i) cls += ' sel';
        if (status !== 'idle' && i === q.a) cls += ' certa';
        if (status === 'errado' && resp === i) cls += ' errada';
        return (
          <button key={i} className={cls} disabled={status !== 'idle'} onClick={() => { sfx.tap(); setResp(i); }}>
            <span className="opcao-n">{i + 1}</span>
            <span>{op}</span>
          </button>
        );
      })}
    </div>
  );
}

function Entrada({ q, resp, setResp, status, onEnter }) {
  const ref = useRef(null);
  useEffect(() => { if (window.matchMedia?.('(pointer: fine)').matches) ref.current?.focus(); }, []);
  return (
    <div className="entrada">
      <input
        ref={ref}
        className={`entrada-input ${status}`}
        value={resp ?? ''}
        onChange={(e) => setResp(e.target.value)}
        disabled={status !== 'idle'}
        inputMode={q.numeric ? 'decimal' : 'text'}
        autoCapitalize="none"
        autoComplete="off"
        spellCheck={false}
        placeholder={q.numeric ? 'Digite o número (use vírgula)' : 'Digite aqui'}
        onKeyDown={(e) => { if (e.key === 'Enter') { e.stopPropagation(); onEnter(); } }}
      />
      {q.numeric && <p className="dica">Dica: faça a conta no caderno e digite o resultado.</p>}
    </div>
  );
}

function Pares({ q, onDone, travado }) {
  const esq = useMemo(() => shuffle(q.pairs.map((p, i) => ({ i, t: p[0] }))), [q]);
  const dir = useMemo(() => shuffle(q.pairs.map((p, i) => ({ i, t: p[1] }))), [q]);
  const [selE, setSelE] = useState(null);
  const [selD, setSelD] = useState(null);
  const [ok, setOk] = useState([]);
  const [erro, setErro] = useState(null);

  function tentar(e, d) {
    if (e === null || d === null) return;
    if (e === d) {
      sfx.pop();
      const novo = [...ok, e];
      setOk(novo);
      if (novo.length === q.pairs.length) onDone();
    } else {
      setErro([e, d]);
      setTimeout(() => setErro(null), 500);
    }
    setSelE(null);
    setSelD(null);
  }

  const cls = (lado, i, sel) => {
    let c = 'par';
    if (ok.includes(i)) c += ' feito';
    else if (sel === i) c += ' sel';
    if (erro && erro[lado] === i) c += ' erro';
    return c;
  };

  return (
    <div className="pares">
      <div className="pares-col">
        {esq.map(({ i, t }) => (
          <button key={i} className={cls(0, i, selE)} disabled={travado || ok.includes(i)}
            onClick={() => { setSelE(i); tentar(i, selD); }}>{t}</button>
        ))}
      </div>
      <div className="pares-col">
        {dir.map(({ i, t }) => (
          <button key={i} className={cls(1, i, selD)} disabled={travado || ok.includes(i)}
            onClick={() => { setSelD(i); tentar(selE, i); }}>{t}</button>
        ))}
      </div>
    </div>
  );
}
