'use client';
import { useState } from 'react';
import { PALAVRAS_BOMBOM, FRASE_BOMBOM } from '@/lib/joaquim/atividades';
import { falar, sfx } from '@/lib/som';
import KidFrame from './KidFrame';

export default function Leitura({ cor, onSair, onFim }) {
  const lista = [...PALAVRAS_BOMBOM, FRASE_BOMBOM.toUpperCase()];
  const [i, setI] = useState(0);
  const [ajudas, setAjudas] = useState(0);
  const w = lista[i];

  function prox(ajuda) {
    if (ajuda) setAjudas((a) => a + 1); else sfx.right();
    if (i + 1 >= lista.length) onFim({ erros: Math.ceil((ajudas + (ajuda ? 1 : 0)) / 3), total: lista.length });
    else setI(i + 1);
  }

  return (
    <KidFrame cor={cor} progresso={i / lista.length} onSair={onSair}>
      <div className="kq">
        <p className="kq-instr">📢 Leia a palavra em voz alta. Depois toque em 🔊 para conferir!</p>
        <div className={`leitura-card ${w.length > 14 ? 'frase' : ''}`}>
          <div className="leitura-up">{w}</div>
          <div className="leitura-low">{w.toLowerCase()}</div>
        </div>
        <button className="ouvir grande" onClick={() => falar(w.toLowerCase(), 0.8)}>🔊 Conferir</button>
        <div className="leitura-btns">
          <button className="btn btn-green" onClick={() => prox(false)}>⭐ Li sozinho!</button>
          <button className="btn btn-outline" onClick={() => prox(true)}>🤝 Precisei de ajuda</button>
        </div>
        <p className="small muted">{i + 1} de {lista.length}</p>
      </div>
    </KidFrame>
  );
}
