'use client';
import { useState } from 'react';

// Personagens: coloque as imagens em /public/personagens/
//   joca.png  → personagem do jogo "Sílaba Aventura com o Joca" (seção do Joaquim)
//   joao.png  → personagem do jogo do João Marcelo (seção do João Marcelo)
// Opcional: joca-feliz.png, joca-triste.png, joao-feliz.png, joao-triste.png
export const PERSONAGENS = {
  joca: { nome: 'Joca', reserva: '🦖' },
  joao: { nome: 'Herói', reserva: '🦸' },
};

export default function Mascote({ quem, humor = 'normal', tamanho = 96, fala, className = '' }) {
  const info = PERSONAGENS[quem];
  const fontes = humor === 'normal' ? [`/personagens/${quem}.png`] : [`/personagens/${quem}-${humor}.png`, `/personagens/${quem}.png`];
  const [i, setI] = useState(0);
  const src = fontes[i];

  return (
    <div className={`mascote ${humor} ${className}`} style={{ '--tam': `${tamanho}px` }}>
      {fala && <div className="balao">{fala}</div>}
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={info.nome} onError={() => setI(i + 1)} draggable={false} />
      ) : (
        <span className="mascote-reserva" role="img" aria-label={info.nome}>{info.reserva}</span>
      )}
    </div>
  );
}
