'use client';
import { useRef, useState } from 'react';
import { FIGURAS_FRASES } from '@/lib/joaquim/atividades';
import { shuffle } from '@/lib/helpers';
import { falar, sfx } from '@/lib/som';
import KidFrame from './KidFrame';

export default function Figuras({ cor, onSair, onFim }) {
  const [frases] = useState(() => shuffle(FIGURAS_FRASES).slice(0, 5));
  const [fi, setFi] = useState(0);
  const [preenchidas, setPreenchidas] = useState(0);
  const [errada, setErrada] = useState(null);
  const erros = useRef(0);
  const frase = frases[fi];
  const slots = frase.filter((p) => typeof p !== 'string');
  const slot = slots[preenchidas];
  const [ops, setOps] = useState(() => shuffle(slots[0].op));
  const completa = preenchidas >= slots.length;
  const textoFrase = frase.map((p) => (typeof p === 'string' ? p : p.w)).join('');

  function escolher(w) {
    if (w === slot.w) {
      sfx.right();
      const n = preenchidas + 1;
      setPreenchidas(n);
      setErrada(null);
      if (n < slots.length) setOps(shuffle(slots[n].op));
      else setTimeout(() => falar(textoFrase), 300);
    } else {
      sfx.wrong();
      erros.current += 1;
      setErrada(w);
    }
  }
  function proxima() {
    if (fi + 1 >= frases.length) return onFim({ erros: erros.current, total: frases.length });
    const nf = frases[fi + 1];
    setFi(fi + 1);
    setPreenchidas(0);
    setErrada(null);
    setOps(shuffle(nf.filter((p) => typeof p !== 'string')[0].op));
  }

  let k = -1;
  return (
    <KidFrame cor={cor} progresso={fi / frases.length} onSair={onSair}>
      <div className="kq">
        <p className="kq-instr">Troque a figura pela palavra certa!</p>
        <div className="frase">
          {frase.map((p, i) => {
            if (typeof p === 'string') return <span key={i}>{p}</span>;
            k++;
            const feito = k < preenchidas;
            const atual = k === preenchidas;
            return (
              <span key={i} className={`frase-slot ${feito ? 'feito' : ''} ${atual ? 'atual' : ''}`}>
                {feito ? p.w : p.e}
              </span>
            );
          })}
          <button className="ouvir" onClick={() => falar(completa ? textoFrase : 'Que palavra é essa figura?')}>🔊</button>
        </div>
        {!completa && (
          <>
            <div className="kq-img">{slot.e}</div>
            <div className="kq-ops">
              {ops.map((w) => (
                <button key={w} className={`kq-op ${errada === w ? 'errada' : ''}`} onClick={() => escolher(w)}>{w}</button>
              ))}
            </div>
          </>
        )}
        {completa && (
          <div className="kq-ok col">
            <span>🎉 Frase completa!</span>
            <p className="muted">✍️ Agora escreva essa frase no caderno.</p>
            <button className="btn btn-green" onClick={proxima} autoFocus>Próxima ➜</button>
          </div>
        )}
      </div>
    </KidFrame>
  );
}
