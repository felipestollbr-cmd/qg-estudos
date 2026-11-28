'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { MATERIAS, NIVEIS, AVALIACAO, diasDeProva, materia, simulado, niveisDe } from '@/lib/joao/materias';
import { GUIAS } from '@/lib/joao/guias';
import { AULAS } from '@/lib/joao/aulas';
import Aula from '../aula/Aula';
import { variar } from '@/lib/joao/variar';
import { chaveQ } from '@/lib/helpers';
import { loadProgress, saveProgress, addXp, currentStreak, todayXp, dia, registrar } from '@/lib/progresso';
import { contagem, ddmm, diaSemana } from '@/lib/datas';
import { sfx } from '@/lib/som';
import Licao from './Licao';
import Confete from '../Confete';
import Mascote from '../Mascote';
import CalendarioProvas from '../CalendarioProvas';
import ConfigVoz from '../ConfigVoz';

const KEY = 'qg-joao-marcelo-v1';
const META_DIA = 50;
const BAU_XP = 20;

export default function JoaoApp() {
  const [p, setP] = useState(null);
  const [tela, setTela] = useState({ nome: 'calendario' });
  const [sessao, setSessao] = useState(null);
  const [resultado, setResultado] = useState(null);
  const [bau, setBau] = useState(null);
  const [guia, setGuia] = useState(null); // { unidade, materia, nivel? }
  const [aula, setAula] = useState(null); // { id, materia, unidade }

  useEffect(() => { setP(loadProgress(KEY)); }, []);
  function atualizar(np) { setP(np); saveProgress(KEY, np); }

  if (!p) return <div className="center-screen"><div className="spinner" /></div>;

  function iniciar(modo, m, unidade, nivel, jaViuGuia) {
    if (modo === 'licao' && !jaViuGuia && GUIAS[unidade.id] && !(p.guias || {})[unidade.id]) {
      setGuia({ unidade, materia: m, nivel });
      return;
    }
    let questoes;
    if (modo === 'licao') questoes = unidade.partes ? unidade.partes[nivel].qs : unidade.make(NIVEIS[nivel].n, nivel, p.vistas || {});
    else if (modo === 'simulado') questoes = simulado(m, 15, p.vistas || {});
    else questoes = (p.mistakes[m.id] || []).slice(0, 10);
    if (!questoes.length) return;
    if (modo !== 'revisao') {
      const v = p.vistas || {};
      questoes = questoes.map((q) => ((v[q.q] || 0) > 0 && Math.random() < 0.85 ? variar(q) : q));
    }
    setSessao({ modo, materiaId: m.id, unidadeId: unidade?.id, nivel, questoes });
  }

  function abrirBau(u) {
    let np = addXp({ ...p, baus: { ...(p.baus || {}), [u.id]: true } }, BAU_XP);
    atualizar(np);
    sfx.bau();
    setBau(u);
  }

  function fim(res) {
    const s = sessao;
    let np = { ...p };
    let ganho = 0;
    if (!res.falhou) {
      if (s.modo === 'simulado') ganho = Math.round((res.acertos / res.total) * 30);
      else ganho = 10 + (res.acertos === res.total ? 5 : 0);
      np = addXp(np, ganho);
      np = registrar(np, s.modo === 'simulado' ? 'simulados' : 'licoes');
      if (res.acertos === res.total) np = registrar(np, 'perfeitas');
      if (s.modo === 'licao') {
        const atual = np.nodes[s.unidadeId] || 0;
        np.nodes = { ...np.nodes, [s.unidadeId]: Math.max(atual, s.nivel + 1) };
      }
      if (s.modo === 'simulado') {
        const pct = Math.round((res.acertos / res.total) * 100);
        np.best = { ...np.best, [s.materiaId]: Math.max(np.best[s.materiaId] || 0, pct) };
      }
      sfx.win();
    }
    const vistas = { ...(np.vistas || {}) };
    for (const q of s.questoes) { const k = chaveQ(q.orig || q); vistas[k] = (vistas[k] || 0) + 1; }
    np.vistas = vistas;
    let lista = [...(np.mistakes[s.materiaId] || [])];
    if (s.modo === 'revisao') {
      const certas = new Set(res.certasDePrimeira.map((q) => q.q));
      lista = lista.filter((q) => !certas.has(q.q));
    }
    for (const q of res.erradas) if (!lista.some((x) => x.q === q.q)) lista.unshift(q);
    np.mistakes = { ...np.mistakes, [s.materiaId]: lista.slice(0, 40) };
    atualizar(np);
    setResultado({ ...res, ganho, modo: s.modo, materiaId: s.materiaId });
    setSessao(null);
  }

  if (sessao) {
    const m = materia(sessao.materiaId);
    return <Licao sessao={sessao} cor={m.cor} rascunho={m.id === 'mat'} onSair={() => setSessao(null)} onFim={fim} />;
  }
  if (resultado) return <Resultado r={resultado} onOk={() => setResultado(null)} />;
  if (aula) {
    const treinar = aula.unidade ? () => {
      const u = aula.unidade; const m = aula.materia; setAula(null);
      const nv = niveisDe(u); iniciar('licao', m, u, Math.min(p.nodes[u.id] || 0, nv.length - 1), true);
    } : null;
    return <Aula aula={AULAS[aula.id]} cor={aula.materia.cor} onFechar={() => setAula(null)} onTreinar={treinar} />;
  }

  return (
    <div className="app">
      <Topo p={p} />
      <div className="app-grid">
        {tela.nome === 'calendario' && (
          <main className="conteudo">
            <section className="hero">
              <Mascote quem="joao" tamanho={92} />
              <div>
                <h1>Olá, João Marcelo!</h1>
                <p>{AVALIACAO.titulo}</p>
                <p className="muted small">{AVALIACAO.turma}</p>
              </div>
            </section>
            <h2 className="secao-titulo">📅 Calendário de provas</h2>
            <p className="muted">Toque no dia da prova para ver o que estudar e começar as lições.</p>
            <CalendarioProvas dias={diasDeProva()} progresso={(m) => progressoMateria(p, m)} abrir={(data) => setTela({ nome: 'dia', data, mat: 0 })} />
            <div className="avisos card">
              <h3>📌 Importante</h3>
              <ul>{AVALIACAO.avisos.map((a) => <li key={a}>{a}</li>)}</ul>
            </div>
          </main>
        )}
        {tela.nome === 'dia' && (
          <Dia p={p} data={tela.data} matIdx={tela.mat} setMat={(i) => setTela({ ...tela, mat: i })}
            voltar={() => setTela({ nome: 'calendario' })} iniciar={iniciar} abrirBau={abrirBau}
            verGuia={(u, m) => setGuia({ unidade: u, materia: m })}
            verAula={(id, m, u) => setAula({ id, materia: m, unidade: u })} />
        )}
        <Lateral p={p} />
      </div>
      {guia && (
        <Guia unidade={guia.unidade} cor={guia.materia.cor}
          comecar={guia.nivel != null ? () => {
            const np = { ...p, guias: { ...(p.guias || {}), [guia.unidade.id]: true } };
            atualizar(np); const g = guia; setGuia(null); iniciar('licao', g.materia, g.unidade, g.nivel, true);
          } : null}
          fechar={() => setGuia(null)} />
      )}
      {bau && (
        <div className="modal" onClick={() => setBau(null)}>
          <Confete />
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="bau-aberto">🎁</div>
            <h2>Baú aberto!</h2>
            <p>Você concluiu a unidade <strong>{bau.titulo}</strong> e ganhou <strong>+{BAU_XP} XP</strong>!</p>
            <button className="btn btn-green btn-wide" onClick={() => setBau(null)} autoFocus>Oba!</button>
          </div>
        </div>
      )}
    </div>
  );
}

function Topo({ p }) {
  return (
    <header className="topo">
      <Link href="/" className="topo-voltar">← Início</Link>
      <div className="topo-stats">
        <span title="Dias seguidos estudando">🔥 {currentStreak(p)}</span>
        <span title="XP total">⭐ {p.xp}</span>
        <span title="XP de hoje">🎯 {todayXp(p)}/{META_DIA}</span>
        <ConfigVoz />
      </div>
    </header>
  );
}

function Lateral({ p }) {
  const d = dia(p);
  const missoes = [
    { icone: '⚡', txt: `Ganhe ${META_DIA} XP`, v: todayXp(p), max: META_DIA },
    { icone: '📘', txt: 'Complete 3 lições', v: d.licoes, max: 3 },
    { icone: '📝', txt: 'Faça 1 simulado de prova', v: d.simulados, max: 1 },
    { icone: '💯', txt: 'Acerte tudo em uma lição', v: d.perfeitas, max: 1 },
  ];
  const feitas = missoes.filter((m) => m.v >= m.max).length;
  return (
    <aside className="lateral">
      <div className="card">
        <h3>Missões do dia</h3>
        {missoes.map((m) => (
          <div key={m.txt} className="missao">
            <span className="missao-ic">{m.icone}</span>
            <div className="missao-info">
              <span>{m.txt}</span>
              <span className="missao-barra"><span style={{ width: `${Math.min(100, (m.v / m.max) * 100)}%` }} /><em>{Math.min(m.v, m.max)} / {m.max}</em></span>
            </div>
            <span className="missao-bau">{m.v >= m.max ? '✅' : '🎁'}</span>
          </div>
        ))}
        {feitas === missoes.length && <p className="missao-ok">🏆 Todas as missões de hoje concluídas!</p>}
      </div>
    </aside>
  );
}

function progressoMateria(p, m) {
  const total = m.unidades.reduce((s, u) => s + niveisDe(u).length, 0);
  const feito = m.unidades.reduce((s, u) => s + Math.min(p.nodes[u.id] || 0, niveisDe(u).length), 0);
  return Math.round((feito / total) * 100);
}

function Dia({ p, data, matIdx, setMat, voltar, iniciar, abrirBau, verGuia, verAula }) {
  const materias = MATERIAS.filter((m) => m.data === data);
  const m = materias[Math.min(matIdx, materias.length - 1)];
  const c = contagem(data);
  const erros = (p.mistakes[m.id] || []).length;
  const [aberto, setAberto] = useState(true);
  const OFF = [0, 60, 20, -50];

  return (
    <main className="conteudo">
      <button className="link-voltar" onClick={voltar}>← Calendário</button>
      <div className="dia-header" style={{ '--cor': m.cor, '--cor-d': m.corEscura }}>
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
        <button className="estudar-head" onClick={() => setAberto(!aberto)}>
          <h3>📚 O que estudar para a prova</h3><span className="muted small">📖 aula · ▶ exercícios</span><span>{aberto ? '▲' : '▼'}</span>
        </button>
        {aberto && (
          <ul className="estudar-lista">
            {m.estudar.map((it) => {
              const t = typeof it === 'string' ? it : it.t;
              const u = typeof it === 'string' ? null : m.unidades.find((x) => x.id === it.u);
              return (
                <li key={t}>
                  <span>{t}</span>
                  <span className="estudar-btns">
                    {it.aula && AULAS[it.aula] && <button className="estudar-aula" onClick={() => verAula(it.aula, m, u)}>📖 Estudar</button>}
                    {u && <button className="treinar" onClick={() => {
                      const feitos = p.nodes[u.id] || 0; const nv = niveisDe(u);
                      iniciar('licao', m, u, Math.min(feitos, nv.length - 1));
                    }}>▶ Treinar</button>}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className="acoes">
        <button className="btn btn-blue" onClick={() => iniciar('simulado', m)}>
          📝 Simulado da prova{p.best[m.id] ? ` · recorde ${p.best[m.id]}%` : ''}
        </button>
        <button className="btn btn-outline" disabled={!erros} onClick={() => iniciar('revisao', m)}>
          🔁 Revisar meus erros ({erros})
        </button>
      </div>

      <div className="trilha" style={{ '--cor': m.cor, '--cor-d': m.corEscura }}>
        {m.unidades.map((u, ui) => {
          const feitos = p.nodes[u.id] || 0;
          const niveis = niveisDe(u);
          const bauLivre = feitos >= niveis.length;
          const bauAberto = !!(p.baus || {})[u.id];
          return (
            <section key={u.id} className="unidade">
              <div className={`unidade-banner ${u.livro ? 'livro' : ''}`}>
                <span className="unidade-n">{u.livro ? 'DO LIVRO' : `UNIDADE ${ui + 1 - m.unidades.filter((x) => x.livro).length}`}</span>
                <h3>{u.titulo}</h3>
                {GUIAS[u.id] ? <button className="guia-btn" onClick={() => verGuia(u, m)}>📖 GUIA</button> : <span className="unidade-emoji">{u.emoji}</span>}
              </div>
              <div className="nos">
                {niveis.map((nv, li) => {
                  const feito = feitos > li;
                  const liberado = li <= feitos;
                  const atual = li === feitos;
                  const ultimo = li === niveis.length - 1;
                  return (
                    <div key={li} className="no-wrap" style={{ transform: `translateX(${OFF[li % 4]}px)` }}>
                      {atual && <span className="no-balao">COMEÇAR</span>}
                      <button
                        className={`no ${feito ? 'feito' : ''} ${liberado ? '' : 'trancado'} ${atual ? 'atual' : ''}`}
                        disabled={!liberado}
                        onClick={() => iniciar('licao', m, u, li)}
                        aria-label={`${u.titulo} – ${nv.nome}`}
                      >
                        {feito ? '✔' : liberado ? (ultimo && !u.livro ? '🏆' : u.livro ? '📗' : '★') : '🔒'}
                      </button>
                      <span className="no-nome">{nv.nome}</span>
                    </div>
                  );
                })}
                <div className="no-wrap" style={{ transform: `translateX(${OFF[niveis.length % 4]}px)` }}>
                  <button className={`bau ${bauLivre && !bauAberto ? 'pronto' : ''} ${bauAberto ? 'aberto' : ''}`}
                    disabled={!bauLivre || bauAberto} onClick={() => abrirBau(u)} aria-label="Baú de recompensa">
                    {bauAberto ? '✨' : '🎁'}
                  </button>
                  <span className="no-nome">{bauAberto ? 'Aberto' : 'Baú'}</span>
                </div>
                {ui === 0 && <Mascote quem="joao" tamanho={84} className="trilha-mascote" />}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}

function Resultado({ r, onOk }) {
  const m = materia(r.materiaId);
  const pct = r.total ? Math.round((r.acertos / r.total) * 100) : 0;
  const nota = (Math.round((r.acertos / r.total) * 100) / 10).toFixed(1).replace('.', ',');
  return (
    <div className="center-screen resultado" style={{ '--cor': m.cor }}>
      {!r.falhou && <Confete />}
      <div className="resultado-box">
        <Mascote quem="joao" humor={r.falhou ? 'triste' : 'feliz'} tamanho={120}
          fala={r.falhou ? 'Bora tentar de novo!' : pct >= 90 ? 'Incrível!' : 'Mandou bem!'} />
        <h1>{r.falhou ? 'Acabaram as vidas!' : r.modo === 'simulado' ? 'Simulado concluído!' : 'Lição concluída!'}</h1>
        <p className="muted">
          {r.falhou ? 'Sem problemas: leia as explicações e tente de novo. Errar faz parte de aprender!' :
            r.modo === 'simulado' ? `Se fosse a prova, sua nota seria ${nota}.` : 'Continue assim!'}
        </p>
        <div className="stats">
          <div className="stat amarelo"><span>XP</span><strong>+{r.ganho}</strong></div>
          <div className="stat verde"><span>Acertos</span><strong>{pct}%</strong></div>
          {r.modo !== 'simulado' && <div className="stat vermelho"><span>Vidas</span><strong>❤️ {Math.max(0, r.vidas)}</strong></div>}
        </div>
        {r.erradas.length > 0 && <p className="small muted">As questões que você errou foram para &quot;Revisar meus erros&quot;.</p>}
        <button className="btn btn-green btn-wide" onClick={onOk} autoFocus>Continuar</button>
      </div>
    </div>
  );
}

function Guia({ unidade, cor, comecar, fechar }) {
  const g = GUIAS[unidade.id];
  return (
    <div className="modal" onClick={fechar}>
      <div className="guia" style={{ '--cor': cor }} onClick={(e) => e.stopPropagation()}>
        <div className="guia-topo">
          <div>
            <span className="guia-tag">📖 GUIA</span>
            <h2>{g.titulo}</h2>
            <p className="muted small">{g.paginas}</p>
          </div>
          <button className="x-btn" onClick={fechar} aria-label="Fechar">✕</button>
        </div>
        <div className="guia-corpo">
          {g.blocos.map((b, i) => (
            <section key={i} className={b.dica ? 'guia-dica' : 'guia-bloco'}>
              {b.h && <h3>{b.h}</h3>}
              {b.p && b.p.map((t) => <p key={t}>{t}</p>)}
              {b.ex && <div className="guia-ex">{b.ex.map((t) => <div key={t}>{t}</div>)}</div>}
              {b.dica && <p>💡 {b.dica}</p>}
            </section>
          ))}
        </div>
        <div className="guia-pe">
          {comecar ? <button className="btn btn-green btn-wide" onClick={comecar} autoFocus>Entendi! Começar a lição</button>
                   : <button className="btn btn-blue btn-wide" onClick={fechar} autoFocus>Fechar</button>}
        </div>
      </div>
    </div>
  );
}
