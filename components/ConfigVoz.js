'use client';
import { useEffect, useState } from 'react';
import { listarVozes, melhorVoz, definirVoz, velocidade, definirVelocidade, falar, motorNeural, definirMotor, estadoNeural, aoMudarNeural, prepararNeural } from '@/lib/som';

// Botão "🗣️ Voz": escolher a voz e a velocidade da leitura em voz alta.
export default function ConfigVoz({ className = '' }) {
  const [aberto, setAberto] = useState(false);
  const [vozes, setVozes] = useState([]);
  const [atual, setAtual] = useState('');
  const [vel, setVel] = useState(0.85);
  const [motor, setMotor] = useState('neural');
  const [neu, setNeu] = useState({ estado: 'off', pct: 0 });

  useEffect(() => {
    setMotor(motorNeural() ? 'neural' : 'aparelho');
    setNeu(estadoNeural());
    return aoMudarNeural((n) => setNeu({ ...n }));
  }, []);
  useEffect(() => { if (aberto && motor === 'neural') prepararNeural(); }, [aberto, motor]);

  useEffect(() => {
    if (!aberto) return;
    const carregar = () => { const l = listarVozes('pt'); setVozes(l); setAtual(melhorVoz('pt')?.name || ''); };
    carregar();
    setVel(velocidade());
    const t = setTimeout(carregar, 600);
    return () => clearTimeout(t);
  }, [aberto]);

  const testar = () => falar('Olá! Eu vou ler as lições com calma. Vamos estudar juntos?');
  const ordem = [...vozes].sort((a, b) => /natural|online/i.test(b.name) - /natural|online/i.test(a.name));

  return (
    <>
      <button className={`voz-btn ${className}`} onClick={() => setAberto(true)} title="Escolher a voz">🗣️ Voz</button>
      {aberto && (
        <div className="modal" onClick={() => setAberto(false)}>
          <div className="modal-box voz-box" onClick={(e) => e.stopPropagation()}>
            <h2>🗣️ Voz da leitura</h2>
            <div className="voz-motor">
              <label className={`voz-item ${motor === 'neural' ? 'sel' : ''}`}>
                <input type="radio" name="motor" checked={motor === 'neural'} onChange={() => { setMotor('neural'); definirMotor('neural'); }} />
                <span><b>Voz neural (mais humana)</b><br /><small className="muted">
                  {neu.estado === 'pronto' ? '✅ Pronta neste aparelho'
                    : neu.estado === 'baixando' ? `⏬ Baixando a voz… ${neu.pct || 0}% (só na primeira vez, cerca de 60 MB)`
                    : neu.estado === 'falhou' ? '⚠️ Não carregou agora. Usando a voz do aparelho.'
                    : neu.estado === 'indisponivel' ? '⚠️ Este navegador não aceita. Usando a voz do aparelho.'
                    : 'Baixa uma vez (cerca de 60 MB) e depois funciona rápido.'}
                </small></span>
                <em>recomendada</em>
              </label>
              <label className={`voz-item ${motor === 'aparelho' ? 'sel' : ''}`}>
                <input type="radio" name="motor" checked={motor === 'aparelho'} onChange={() => { setMotor('aparelho'); definirMotor('aparelho'); }} />
                <span><b>Voz do aparelho</b><br /><small className="muted">Mais leve. A qualidade depende do navegador.</small></span>
              </label>
            </div>
            {motor === 'aparelho' && <>
            <p className="small muted">As vozes vêm do próprio aparelho. As mais naturais costumam ter <b>&quot;Natural&quot;</b> ou <b>&quot;Online&quot;</b> no nome (no Edge e no Windows) ou <b>&quot;Google&quot;</b> (no Chrome).</p>
            {vozes.length === 0 && <p className="alert">Nenhuma voz em português encontrada neste navegador. Tente pelo Chrome ou pelo Edge.</p>}
            <div className="voz-lista">
              {ordem.map((v) => (
                <label key={v.name} className={`voz-item ${atual === v.name ? 'sel' : ''}`}>
                  <input type="radio" name="voz" checked={atual === v.name}
                    onChange={() => { setAtual(v.name); definirVoz(v.name); setTimeout(testar, 50); }} />
                  <span>{v.name}</span>
                  {/natural|online/i.test(v.name) && <em>recomendada</em>}
                </label>
              ))}
            </div>
            </>}
            <label className="voz-vel">
              Velocidade: <b>{vel <= 0.75 ? 'bem devagar' : vel <= 0.9 ? 'calma' : vel <= 1 ? 'normal' : 'rápida'}</b>
              <input type="range" min="0.6" max="1.1" step="0.05" value={vel}
                onChange={(e) => { const v = Number(e.target.value); setVel(v); definirVelocidade(v); }} />
            </label>
            <div className="acoes">
              <button className="btn btn-outline" onClick={testar}>🔊 Testar</button>
              <button className="btn btn-green" onClick={() => setAberto(false)}>Pronto</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
