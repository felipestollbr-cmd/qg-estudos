'use client';

export default function KidFrame({ cor, progresso, onSair, children }) {
  return (
    <div className="kid" style={{ '--cor': cor }}>
      <div className="licao-top">
        <button className="x-btn" onClick={onSair} aria-label="Sair">✕</button>
        <div className="barra"><div className="barra-fill" style={{ width: `${Math.min(100, progresso * 100)}%` }} /></div>
        <span className="pill">⭐</span>
      </div>
      <div className="kid-corpo">{children}</div>
    </div>
  );
}
