'use client';
import { useEffect, useRef, useState } from 'react';
import { falar, pararFala, sfx } from '@/lib/som';
import { ContaAnimada, QuadroOrdens, ListaAnimada, Cartaz, Compara, Astro } from './Visuais';

// Aula teórica: "🎬 Aula animada" (narrada, cena por cena) ou "📖 Ler a matéria".
export default function Aula({ aula, cor, onFechar, onTreinar }) {
  const [modo, setModo] = useState('video');
  useEffect(() => () => pararFala(), []);
  return (
    <div className="aula" style={{ '--cor': cor }}>
      <header className="aula-topo">
        <button className="x-btn" onClick={() => { pararFala(); onFechar(); }} aria-label="Fechar">✕</button>
        <div className="aula-titulo">
          <span className="guia-tag">AULA</span>
          <h1>{aula.titulo}</h1>
          {aula.paginas && <p className="muted small">{aula.paginas}</p>}
        </div>
        <div className="aula-modos">
          <button className={modo === 'video' ? 'on' : ''} onClick={() => { pararFala(); setModo('video'); }}>🎬 Aula animada</button>
          <button className={modo === 'ler' ? 'on' : ''} onClick={() => { pararFala(); setModo('ler'); }}>📖 Ler a matéria</button>
        </div>
      </header>
      {modo === 'video' ? <Video aula={aula} onTreinar={onTreinar} /> : <Leitura aula={aula} onTreinar={onTreinar} />}
    </div>
  );
}

function Visual({ v, ativo, estatico, onFim }) {
  if (!v) { if (onFim) setTimeout(onFim, 0); return null; }
  const props = { ativo, estatico, onFim };
  switch (v.tipo) {
    case 'conta': return <ContaAnimada conta={{ a: v.a, op: v.op, b: v.b }} continuar={v.continuar !== false} {...props} />;
    case 'ordens': return <QuadroOrdens numero={v.numero} op={v.op} fator={v.fator} {...props} />;
    case 'lista': return <ListaAnimada itens={v.itens} {...props} />;
    default: {
      // visuais estáticos terminam na hora
      if (onFim) setTimeout(onFim, 0);
      if (v.tipo === 'cartaz') return <Cartaz emoji={v.emoji} linhas={v.linhas} />;
      if (v.tipo === 'compara') return <Compara esq={v.esq} dir={v.dir} />;
      if (v.tipo === 'astro') return <Astro modo={v.modo} />;
      return null;
    }
  }
}

function Video({ aula, onTreinar }) {
  const [i, setI] = useState(0);
  const [tocando, setTocando] = useState(false);
  const [falaOk, setFalaOk] = useState(false);
  const [visOk, setVisOk] = useState(false);
  const [chave, setChave] = useState(0);
  const [fim, setFim] = useState(false);
  const cena = aula.cenas[i];
  const token = useRef(0);

  // narra a cena
  useEffect(() => {
    if (!tocando) return;
    const t = ++token.current;
    setFalaOk(false);
    falar(cena.fala, undefined, 'pt-BR', false, () => { if (token.current === t) setFalaOk(true); });
    const seg = setTimeout(() => { if (token.current === t) setFalaOk(true); }, 4000 + cena.fala.length * 85);
    return () => clearTimeout(seg);
  }, [i, tocando, chave]); // eslint-disable-line react-hooks/exhaustive-deps

  // avança quando a fala e a animação terminam
  useEffect(() => {
    if (!tocando || !falaOk || !visOk) return;
    const t = setTimeout(() => {
      if (i + 1 < aula.cenas.length) { setI(i + 1); setVisOk(false); setFalaOk(false); }
      else { setTocando(false); setFim(true); sfx.win(); falar('Muito bem! Você terminou a aula. Agora é hora de treinar!'); }
    }, 1400);
    return () => clearTimeout(t);
  }, [falaOk, visOk, tocando]); // eslint-disable-line react-hooks/exhaustive-deps

  function ir(n) {
    pararFala(); token.current++;
    setI(Math.max(0, Math.min(aula.cenas.length - 1, n)));
    setFalaOk(false); setVisOk(false); setFim(false); setChave((c) => c + 1);
  }
  function playPause() {
    if (tocando) { pararFala(); token.current++; setTocando(false); }
    else { setFim(false); setVisOk(false); setChave((c) => c + 1); setTocando(true); }
  }

  return (
    <main className="aula-video">
      <div className="aula-palco">
        <h2 className="aula-cena-titulo">{cena.titulo}</h2>
        <div className="aula-visual">
          <Visual key={`${i}-${chave}`} v={cena.vis} ativo={tocando && falaOk} estatico={false} onFim={() => setVisOk(true)} />
        </div>
        <p className="aula-sub">{cena.fala}</p>
      </div>

      {fim && (
        <div className="aula-fim">
          <span>🎉 Aula concluída!</span>
          <button className="btn btn-outline" onClick={() => { ir(0); setTocando(true); }}>↺ Ver de novo</button>
          {onTreinar && <button className="btn btn-green" onClick={onTreinar}>▶ Treinar agora</button>}
        </div>
      )}

      <div className="aula-ctrl">
        <button className="ctrl" onClick={() => ir(i - 1)} disabled={i === 0} aria-label="Cena anterior">⏮</button>
        <button className="ctrl play" onClick={playPause} aria-label={tocando ? 'Pausar' : 'Assistir'}>{tocando ? '⏸' : '▶'}</button>
        <button className="ctrl" onClick={() => ir(i + 1)} disabled={i === aula.cenas.length - 1} aria-label="Próxima cena">⏭</button>
        <div className="aula-dots">
          {aula.cenas.map((c, j) => <button key={j} className={`dot ${j === i ? 'on' : ''} ${j < i ? 'feito' : ''}`} onClick={() => ir(j)} aria-label={c.titulo} />)}
        </div>
        <span className="aula-cont">{i + 1} / {aula.cenas.length}</span>
      </div>
      {!tocando && !fim && i === 0 && <p className="aula-dica-play">Toque em ▶ para assistir a aula narrada.</p>}
    </main>
  );
}

function Leitura({ aula, onTreinar }) {
  return (
    <main className="aula-ler">
      {aula.cenas.map((c, j) => (
        <section key={j} className="aula-sec">
          <div className="aula-sec-topo">
            <h2>{c.titulo}</h2>
            <button className="ouvir peq" onClick={() => falar(c.fala)} aria-label="Ouvir">🔊</button>
          </div>
          <p>{c.fala}</p>
          {c.vis && <div className="aula-visual estatico"><Visual v={c.vis} estatico /></div>}
        </section>
      ))}
      {onTreinar && <div className="aula-fim"><button className="btn btn-green btn-wide" onClick={onTreinar}>▶ Treinar agora</button></div>}
    </main>
  );
}
