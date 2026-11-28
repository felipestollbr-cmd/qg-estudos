'use client';
import { useMemo } from 'react';

const CORES = ['#58cc02', '#1cb0f6', '#ff9600', '#ce82ff', '#ffc800', '#ff4b4b', '#ff6fb5'];

export default function Confete({ n = 60 }) {
  const pecas = useMemo(
    () => Array.from({ length: n }, (_, i) => ({
      left: Math.random() * 100,
      delay: Math.random() * 0.8,
      dur: 2 + Math.random() * 1.5,
      cor: CORES[i % CORES.length],
      rot: Math.random() * 360,
    })),
    [n]
  );
  return (
    <div className="confete" aria-hidden>
      {pecas.map((c, i) => (
        <span key={i} style={{ left: `${c.left}%`, background: c.cor, animationDelay: `${c.delay}s`, animationDuration: `${c.dur}s`, transform: `rotate(${c.rot}deg)` }} />
      ))}
    </div>
  );
}
