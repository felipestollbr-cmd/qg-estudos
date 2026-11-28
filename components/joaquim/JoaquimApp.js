'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { MATERIAS_JQ, ATIVIDADES, AVALIACAO_JQ, FIGURINHAS, diasDeProvaJQ } from '@/lib/joaquim/atividades';
import { loadProgress, saveProgress, addXp, currentStreak } from '@/lib/progresso';
import { contagem, ddmm, diaSemana } from '@/lib/datas';
import { falar, sfx } from '@/lib/som';
import Mascote from '../Mascote';
import Confete from '../Confete';
import CalendarioProvas from '../CalendarioProvas';
import ConfigVoz from '../ConfigVoz';
import QuizKids from './QuizKids';
import Leitura from './Leitura';
import Figuras from './Figuras';
import Bandeira from './Bandeira';
import Aula from '../aula/Aula';
import { AULAS_JQ } from '@/lib/joaquim/aulas';

const KEY = 'qg-joaquim-v1';
const estrelasDe = (erros) => (erros <= 1 ? 3 : erros <= 3 ? 2 : 1);

export default function JoaquimApp() {
  const [p, setP] = useState(null);
  const [tela, setTela] = useState({ nome: 'calendario' });
  const [ativ, setAtiv] = useState(null);
  const [res, setRes] = useState(null);
  const [aula, setAula] = useState(null); // { id, cor, ativ }

  useEffect(() => { setP(loadProgress(KEY)); }, []);
  if (!p) return <div className="center-screen"><div className="spinner" /></div>;
  function atualizar(np) { setP(np); saveProgress(KEY, np); }

  function fim({ erros, vistos }) {
    const a = ativ;
    const est = estrelasDe(erros);
    let np = addXp({ ...p }, est * 5);
    if (vistos) { const v = { ...(np.vistas || {}) }; vistos.forEach((k) => { v[k] = (v[k] || 0) + 1; }); np.vistas = v; }
    const antes = np.nodes[a.id] || 0;
    np.nodes = { ...np.nodes, [a.id]: Math.max(antes, est) };
    let nova = null;
    if (!antes) {
      nova = FIGURINHAS[(np.stickers || []).length % FIGURINHAS.length];
      np.stickers = [...(np.stickers || []), nova];
    }
    atualizar(np);
    sfx.win();
    setTimeout(() => falar(est === 3 ? 'Parabéns! Três estrelas!' : 'Muito bem! Continue treinando!'), 300);
    setRes({ est, nova, ativ: a });
    setAtiv(null);
  }

  if (aula) {
    const a = aula.ativ && ATIVIDADES.find((x) => x.id === aula.ativ);
    return <Aula aula={AULAS_JQ[aula.id]} cor={aula.cor} onFechar={() => setAula(null)}
      onTreinar={a ? () => { setAula(null); setAtiv(a); } : undefined} />;
  }

  if (ativ) {
    const cor = MATERIAS_JQ.find((m) => m.id === ativ.materia).cor;
    const props = { atividade: ativ, cor, onSair: () => setAtiv(null), onFim: fim, vistas: p.vistas || {} };
    if (ativ.tipo === 'leitura') return <Leitura {...props} />;
    if (ativ.tipo === 'figuras') return <Figuras {...props} />;
    if (ativ.tipo === 'bandeira') return <Bandeira {...props} />;
    return <QuizKids {...props} />;
  }

  if (res) {
    return (
      <div className="center-screen resultado kid-res">
        <Confete />
        <div className="resultado-box">
          <Mascote quem="joca" humor="feliz" tamanho={130} fala={res.est === 3 ? 'Uhuuu! Você é demais!' : 'Muito bem!'} />
          <div className="estrelas-grandes">
            {[1, 2, 3].map((i) => <span key={i} className={i <= res.est ? 'on' : ''} style={{ animationDelay: `${i * 0.2}s` }}>⭐</span>)}
          </div>
          <h1>{res.ativ.titulo}</h1>
          {res.nova && <p className="figurinha-nova">Você ganhou uma figurinha nova! <span>{res.nova}</span></p>}
          <div className="acoes">
            <button className="btn btn-outline" onClick={() => { setRes(null); setAtiv(res.ativ); }}>🔁 Jogar de novo</button>
            <button className="btn btn-green" onClick={() => setRes(null)} autoFocus>Continuar ➜</button>
          </div>
        </div>
      </div>
    );
  }

  const totalEstrelas = Object.values(p.nodes).reduce((s, v) => s + v, 0);
  const progresso = (m) => {
    const as = ATIVIDADES.filter((a) => a.materia === m.id);
    return Math.round((as.reduce((s, a) => s + (p.nodes[a.id] || 0), 0) / (as.length * 3)) * 100);
  };

  return (
    <div className="app kid-app">
      <header className="topo">
        <Link href="/" className="topo-voltar">← Início</Link>
        <div className="topo-stats">
          <span>🔥 {currentStreak(p)}</span>
          <span>⭐ {totalEstrelas}</span>
          <span>🃏 {(p.stickers || []).length}</span>
          <ConfigVoz />
        </div>
      </header>

      {tela.nome === 'calendario' && (
        <main className="conteudo">
          <section className="hero">
            <Mascote quem="joca" tamanho={100} fala="Oi, Joaquim! Vamos estudar?" />
            <div>
              <h1>Olá, Joaquim!</h1>
              <p>{AVALIACAO_JQ.titulo}</p>
              <p className="muted small">{AVALIACAO_JQ.turma}</p>
            </div>
          </section>
          <h2 className="secao-titulo">📅 Calendário de provas</h2>
          <p className="muted">Toque no dia da prova para ver o que estudar e jogar.</p>
          <CalendarioProvas dias={diasDeProvaJQ()} progresso={progresso} abrir={(data) => setTela({ nome: 'dia', data, mat: 0 })} />

          <div className="card album">
            <h3>🃏 Meu álbum de figurinhas</h3>
            <p className="small muted">Cada jogo novo que você termina dá uma figurinha!</p>
            <div className="album-grid">
              {FIGURINHAS.map((f, i) => (
                <span key={i} className={`fig ${i < (p.stickers || []).length ? 'tem' : ''}`}>{i < (p.stickers || []).length ? p.stickers[i] : '?'}</span>
              ))}
            </div>
          </div>

          <div className="avisos card">
            <h3>📌 Importante</h3>
            <ul>{AVALIACAO_JQ.avisos.map((a) => <li key={a}>{a}</li>)}</ul>
          </div>
        </main>
      )}

      {tela.nome === 'dia' && (
        <DiaJQ p={p} data={tela.data} matIdx={tela.mat} setMat={(i) => setTela({ ...tela, mat: i })}
          voltar={() => setTela({ nome: 'calendario' })} jogar={setAtiv}
          verAula={(id, cor, ativId) => setAula({ id, cor, ativ: ativId })} />
      )}
    </div>
  );
}

function DiaJQ({ p, data, matIdx, setMat, voltar, jogar, verAula }) {
  const materias = MATERIAS_JQ.filter((m) => m.data === data);
  const m = materias[Math.min(matIdx, materias.length - 1)];
  const c = contagem(data);
  const atividades = ATIVIDADES.filter((a) => a.materia === m.id);

  return (
    <main className="conteudo">
      <button className="link-voltar" onClick={voltar}>← Calendário</button>
      <div className="dia-header" style={{ '--cor': m.cor }}>
        <div>
          <div className="dia-data">{diaSemana(data)}, {ddmm(data)}</div>
          <h1>{m.emoji} {m.nome}</h1>
        </div>
        <span className={`cal-conta ${c.tipo}`}>Prova {c.txt.toLowerCase()}</span>
      </div>

      {materias.length > 1 && (
        <div className="abas">
          {materias.map((mm, i) => (
            <button key={mm.id} className={`aba ${mm.id === m.id ? 'ativa' : ''}`} style={{ '--cor': mm.cor }} onClick={() => setMat(i)}>
              {mm.emoji} {mm.nome}
            </button>
          ))}
        </div>
      )}

      <div className="card estudar">
        <div className="estudar-head">
          <h3>📚 O que estudar</h3>
          <span className="muted small">📖 aula · ▶ jogo</span>
          <button className="ouvir" onClick={() => falar('O que estudar: ' + m.estudar.map((x) => (typeof x === 'string' ? x : x.t)).join('. '))}>🔊</button>
        </div>
        <ul className="estudar-lista">
          {m.estudar.map((x) => {
            const t = typeof x === 'string' ? x : x.t;
            const a = typeof x === 'string' ? null : ATIVIDADES.find((y) => y.id === x.ativ);
            const temAula = typeof x !== 'string' && x.aula && AULAS_JQ[x.aula];
            return (
              <li key={t}>
                <span>{t}</span>
                {(temAula || a) && (
                  <span className="estudar-btns">
                    {temAula && <button className="estudar-aula" onClick={() => verAula(x.aula, m.cor, x.ativ)}>📖 Estudar</button>}
                    {a && <button className="treinar" onClick={() => jogar(a)}>▶ Jogar</button>}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <h2 className="secao-titulo">🎮 Jogos</h2>
      <div className="jogos">
        {atividades.map((a) => {
          const est = p.nodes[a.id] || 0;
          return (
            <button key={a.id} className="jogo" style={{ '--cor': m.cor }} onClick={() => jogar(a)}>
              {a.folhinha && <span className="jogo-tag">📄 folhinha</span>}
              {a.livro && <span className="jogo-tag livro">📗 livro</span>}
              <span className="jogo-emoji">{a.emoji}</span>
              <span className="jogo-titulo">{a.titulo}</span>
              <span className="jogo-est">{[1, 2, 3].map((i) => <span key={i} className={i <= est ? 'on' : ''}>★</span>)}</span>
            </button>
          );
        })}
      </div>
    </main>
  );
}
