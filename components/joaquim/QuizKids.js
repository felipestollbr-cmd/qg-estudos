'use client';
import { useEffect, useRef, useState } from 'react';
import { shuffle } from '@/lib/helpers';
import { sfx, falar } from '@/lib/som';
import KidFrame from './KidFrame';
import { chaveItem } from '@/lib/joaquim/atividades';

export default function QuizKids({ atividade, cor, onSair, onFim, vistas }) {
  const [itens] = useState(() => atividade.itens(8, vistas || {}).map((i) => ({ ...i, ops: shuffle(i.op), certo: i.op[0] })));
  const [idx, setIdx] = useState(0);
  const [marcadas, setMarcadas] = useState([]);
  const [acertou, setAcertou] = useState(false);
  const erros = useRef(0);
  const it = itens[idx];

  function ouvir() {
    if (it.falaEn) {
      if (it.fala) falar(it.fala);
      falar(it.falaEn, 0.8, 'en-US', !!it.fala);
    } else falar(it.fala || it.txt);
  }
  useEffect(() => {
    if (it?.autoFala) { const t = setTimeout(ouvir, 350); return () => clearTimeout(t); }
  }, [idx]); // eslint-disable-line react-hooks/exhaustive-deps

  function tocar(op) {
    if (acertou || marcadas.includes(op)) return;
    if (op === it.certo) {
      sfx.right();
      setAcertou(true);
      setTimeout(() => {
        if (it.depoisEn) falar(it.depoisEn, 0.8, 'en-US');
        else if (it.depois) falar(it.depois);
      }, 250);
    } else {
      sfx.wrong();
      erros.current += 1;
      setMarcadas((m) => [...m, op]);
      setTimeout(() => falar('Quase! Tente de novo.'), 200);
    }
  }
  function proxima() {
    if (idx + 1 >= itens.length) onFim({ erros: erros.current, total: itens.length, vistos: itens.map(chaveItem) });
    else { setIdx(idx + 1); setMarcadas([]); setAcertou(false); }
  }

  const grande = it.grande || it.ops.every((o) => o.length <= 3);
  const completa = acertou && it.depois && it.txt.includes('__');

  return (
    <KidFrame cor={cor} progresso={(idx + (acertou ? 1 : 0)) / itens.length} onSair={onSair}>
      <div className="kq" key={idx}>
        {it.pag && <div className="kq-pag">📗 {it.pag}</div>}
        {it.img && <div className={`kq-img ${it.imgPeq ? 'peq' : ''}`}>{it.img}</div>}
        {it.dourado && <Dourado {...it.dourado} />}
        <div className="kq-txt-row">
          <h2 className="kq-txt">{completa ? <span className="kq-palavra">{it.depois}</span> : it.txt}</h2>
          <button className="ouvir" onClick={ouvir} aria-label="Ouvir">🔊</button>
        </div>
        <div className={`kq-ops ${grande ? 'grande' : ''}`}>
          {it.ops.map((op) => (
            <button key={op}
              className={`kq-op ${marcadas.includes(op) ? 'errada' : ''} ${acertou && op === it.certo ? 'certa' : ''}`}
              onClick={() => tocar(op)}>
              {op}
            </button>
          ))}
        </div>
        {acertou && (
          <div className="kq-ok">
            <span>🎉 Muito bem!</span>
            <button className="btn btn-green" onClick={proxima} autoFocus>Próxima ➜</button>
          </div>
        )}
      </div>
    </KidFrame>
  );
}

function Dourado({ c, d, u }) {
  return (
    <div className="dourado" aria-label="material dourado">
      {Array.from({ length: c }).map((_, i) => (
        <div key={'c' + i} className="placa">{Array.from({ length: 100 }).map((_, k) => <span key={k} />)}</div>
      ))}
      {Array.from({ length: d }).map((_, i) => (
        <div key={'d' + i} className="barra-d">{Array.from({ length: 10 }).map((_, k) => <span key={k} />)}</div>
      ))}
      <div className="cubos">{Array.from({ length: u }).map((_, i) => <span key={i} className="cubo" />)}</div>
    </div>
  );
}
