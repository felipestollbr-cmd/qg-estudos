'use client';
import { contagem, ddmm, diaSemana, daysUntil } from '@/lib/datas';

export default function CalendarioProvas({ dias, progresso, abrir }) {
  const proxima = dias.find((d) => daysUntil(d.data) >= 0)?.data;
  return (
    <div className="cal-grid">
      {dias.map(({ data, materias }) => {
        const c = contagem(data);
        const prox = data === proxima;
        return (
          <button key={data} className={`cal-dia ${c.tipo} ${prox ? 'proxima' : ''}`} onClick={() => abrir(data)}
            style={{ '--cor': materias[0].cor }}>
            {prox && <span className="cal-flag">PRÓXIMA</span>}
            <span className="cal-topo">
              <span className="cal-sem">{diaSemana(data, true)}</span>
              <span className="cal-num">{ddmm(data)}</span>
            </span>
            <span className="cal-mats">
              {materias.map((m) => (
                <span key={m.id} className="cal-mat">
                  <span className="cal-nome"><span className="cal-emoji">{m.emoji}</span>{m.nome}</span>
                  <span className="cal-prog"><span style={{ width: `${progresso(m)}%`, background: m.cor }} /></span>
                </span>
              ))}
            </span>
            <span className={`cal-conta ${c.tipo}`}>{c.txt}</span>
          </button>
        );
      })}
    </div>
  );
}
