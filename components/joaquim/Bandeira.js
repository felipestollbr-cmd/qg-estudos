'use client';
import { useRef, useState } from 'react';
import { BANDEIRA } from '@/lib/joaquim/atividades';
import { falar, sfx } from '@/lib/som';
import KidFrame from './KidFrame';

const VAZIO = '#f2f2f2';
const ESTRELAS = [[86, 82], [92, 90], [100, 84], [108, 92], [114, 82], [96, 98], [106, 100], [100, 92], [84, 92], [118, 90], [90, 78]];

export default function Bandeira({ cor, onSair, onFim }) {
  const [sel, setSel] = useState(null);
  const [pintado, setPintado] = useState({});
  const [msg, setMsg] = useState('Escolha uma cor e toque na parte da bandeira!');
  const [errada, setErrada] = useState(null);
  const erros = useRef(0);
  const { partes, cores } = BANDEIRA;
  const feitas = partes.filter((p) => pintado[p.id]).length;

  function pintar(id) {
    const parte = partes.find((p) => p.id === id);
    if (pintado[id]) return;
    if (!sel) { setMsg('Primeiro escolha uma cor lá embaixo 🎨'); falar('Primeiro escolha uma cor'); return; }
    if (sel === parte.cor) {
      sfx.right();
      setPintado({ ...pintado, [id]: true });
      const t = `Muito bem! O ${parte.cor} representa ${parte.significado}.`;
      setMsg('✅ ' + t);
      falar(t);
    } else {
      sfx.wrong();
      erros.current += 1;
      setErrada(id);
      setTimeout(() => setErrada(null), 500);
      const t = `Ops! ${parte.nome[0].toUpperCase() + parte.nome.slice(1)} não é ${sel}. Leia as orientações!`;
      setMsg('🤔 ' + t);
      falar(t);
    }
  }
  const fill = (id, c) => (pintado[id] ? cores[c] : VAZIO);

  return (
    <KidFrame cor={cor} progresso={feitas / partes.length} onSair={onSair}>
      <div className="kq">
        <p className="kq-instr">🇧🇷 19 de novembro: Dia da Bandeira. Pinte a Bandeira do Brasil!</p>
        <svg viewBox="0 0 200 140" className="bandeira-svg">
          <rect x="2" y="2" width="196" height="136" rx="2" fill={fill('retangulo', 'verde')} stroke="#333" strokeWidth="1.2"
            className={errada === 'retangulo' ? 'tremer' : ''} onClick={() => pintar('retangulo')} />
          <polygon points="100,12 188,70 100,128 12,70" fill={fill('losango', 'amarelo')} stroke="#333" strokeWidth="1.2"
            className={errada === 'losango' ? 'tremer' : ''} onClick={() => pintar('losango')} />
          <circle cx="100" cy="70" r="34" fill={fill('circulo', 'azul')} stroke="#333" strokeWidth="1.2"
            className={errada === 'circulo' ? 'tremer' : ''} onClick={() => pintar('circulo')} />
          <g onClick={() => pintar('faixa')} className={errada === 'faixa' ? 'tremer' : ''}>
            <path d="M67,64 Q100,50 133,74 L132,82 Q100,58 68,72 Z" fill={pintado.faixa ? '#fff' : '#e3e3e3'} stroke="#333" strokeWidth="0.8" />
            <path id="curva" d="M69,66.8 Q100,54 133,78.5" fill="none" />
            <text fontSize="4.5" fontWeight="800" fill={pintado.faixa ? '#009c3b' : '#555'} letterSpacing="0.35">
              <textPath href="#curva">ORDEM E PROGRESSO</textPath>
            </text>
            {ESTRELAS.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 1.8 : 1.3} fill={pintado.faixa ? '#fff' : '#bbb'} stroke="#333" strokeWidth="0.4" />
            ))}
          </g>
        </svg>

        <div className="paleta">
          {Object.entries(cores).map(([nome, hex]) => (
            <button key={nome} className={`cor-btn ${sel === nome ? 'sel' : ''}`} style={{ background: hex }}
              onClick={() => { setSel(nome); falar(nome); }} aria-label={nome}>
              <span>{nome}</span>
            </button>
          ))}
        </div>

        <p className="bandeira-msg">{msg}</p>

        <div className="orientacoes">
          {partes.map((p) => (
            <button key={p.id} className={`orient ${pintado[p.id] ? 'ok' : ''}`}
              onClick={() => falar(`${p.cor === 'branco' ? 'Deixe' : 'Pinte'} ${p.nome} de ${p.cor}. Significado: representa ${p.significado}.`)}>
              <strong>{pintado[p.id] ? '✅ ' : '🔊 '}{p.cor === 'branco' ? 'Deixe' : 'Pinte'} {p.nome} de {p.cor.toUpperCase()}</strong>
              <span>Representa {p.significado}.</span>
            </button>
          ))}
        </div>

        {feitas === partes.length && (
          <div className="kq-ok col">
            <span>🎉 Bandeira pintada!</span>
            <button className="btn btn-green" onClick={() => onFim({ erros: erros.current, total: 4 })} autoFocus>Terminar ➜</button>
          </div>
        )}
      </div>
    </KidFrame>
  );
}
