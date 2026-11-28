'use client';
import { useEffect, useRef, useState } from 'react';
import { sfx } from '@/lib/som';
import ContaGuiada from './ContaGuiada';

// Rascunho quadriculado para "armar" as contas.
// Linha 0 = linha do "vai um" (números pequenos).
const TECLAS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', ',', '+', '−', '×', '÷', '='];

function vazio(rows = 8, cols = 10) {
  return {
    rows, cols,
    c: Array.from({ length: rows }, () => Array(cols).fill('')),
    b: Array.from({ length: rows }, () => Array(cols).fill(false)), // traço embaixo
    l: Array.from({ length: rows }, () => Array(cols).fill(false)), // traço à esquerda (chave)
  };
}
const clone = (g) => ({ rows: g.rows, cols: g.cols, c: g.c.map((r) => [...r]), b: g.b.map((r) => [...r]), l: g.l.map((r) => [...r]) });

// Lê a conta do enunciado: "Arme e efetue: 8,3 × 4"
export function lerConta(texto) {
  const m = String(texto).match(/(\d[\d.]*(?:,\d+)?)\s*([×÷+−-])\s*(\d[\d.]*(?:,\d+)?)/);
  if (!m) return null;
  const limpa = (s) => (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s) ? s.replace(/\./g, '') : s);
  return { a: limpa(m[1]), op: m[2] === '-' ? '−' : m[2], b: limpa(m[3]) };
}

function montar({ a, op, b }) {
  if (op === '÷') {
    const n = a.length;
    const cols = Math.max(10, n + Math.max(b.length, 4) + 2);
    const g = vazio(9, cols);
    [...a].forEach((ch, i) => { g.c[1][i] = ch; });
    const ini = n + 1;
    [...b].forEach((ch, i) => { g.c[1][ini + i] = ch; });
    for (let r = 1; r < 9; r++) g.l[r][ini] = true;
    for (let k = ini; k < Math.min(cols, ini + Math.max(b.length, 4)); k++) g.b[1][k] = true;
    return g;
  }
  let A = a, B = b;
  if (op === '+' || op === '−') {
    // vírgula embaixo de vírgula
    const parte = (s) => { const [i, d = ''] = s.split(','); return { i, d }; };
    const pa = parte(a), pb = parte(b);
    const md = Math.max(pa.d.length, pb.d.length);
    const fmt = (p) => p.i + (md ? (p.d.length ? ',' + p.d : ' ') + ' '.repeat(md - p.d.length) : '');
    A = fmt(pa); B = fmt(pb);
    if (md && !pa.d.length) A = pa.i + ' ' + ' '.repeat(md);
    if (md && !pb.d.length) B = pb.i + ' ' + ' '.repeat(md);
  }
  const w = Math.max(A.length, B.length);
  const cols = Math.max(10, w + 2);
  const g = vazio(8, cols);
  const coloca = (r, s) => { const ini = cols - s.length; [...s].forEach((ch, i) => { g.c[r][ini + i] = ch === ' ' ? '' : ch; }); };
  coloca(1, A);
  coloca(2, B);
  g.c[2][cols - w - 1] = op;
  for (let k = cols - w - 1; k < cols; k++) g.b[2][k] = true;
  return g;
}

function FolhaLivre({ enunciado }) {
  const [g, setG] = useState(() => vazio());
  const [sel, setSel] = useState({ r: 1, c: 0 });
  const [dir, setDir] = useState(1);
  const [hist, setHist] = useState([]);
  const [caneta, setCaneta] = useState(false);
  const [arrasto, setArrasto] = useState(null);
  const canvas = useRef(null);
  const grade = useRef(null);
  const desenhando = useRef(false);
  const conta = lerConta(enunciado);

  function mudar(fn) {
    setHist((h) => [...h.slice(-40), g]);
    const n = clone(g);
    fn(n);
    setG(n);
  }
  function colocar(ch, r = sel.r, c = sel.c) {
    if (r < 0 || c < 0 || r >= g.rows || c >= g.cols) return;
    mudar((n) => { n.c[r][c] = ch; });
    sfx.pop();
    const nc = Math.min(g.cols - 1, Math.max(0, c + dir));
    setSel({ r, c: nc });
  }
  function apagar() {
    mudar((n) => { n.c[sel.r][sel.c] = ''; });
    setSel({ r: sel.r, c: Math.min(g.cols - 1, Math.max(0, sel.c - dir)) });
  }
  const tracoCelula = () => mudar((n) => { n.b[sel.r][sel.c] = !n.b[sel.r][sel.c]; });
  const tracoLinha = () => mudar((n) => {
    const linha = n.c[sel.r];
    let ini = linha.findIndex((x) => x); if (ini < 0) ini = 0;
    const liga = !n.b[sel.r][Math.max(ini, sel.c)];
    for (let k = ini; k < n.cols; k++) n.b[sel.r][k] = liga;
  });
  const chave = () => mudar((n) => { for (let r = sel.r; r < n.rows; r++) n.l[r][sel.c] = !n.l[sel.r][sel.c]; });
  const maisLinha = () => mudar((n) => { n.rows += 1; n.c.push(Array(n.cols).fill('')); n.b.push(Array(n.cols).fill(false)); n.l.push(Array(n.cols).fill(false)); });
  function desfazer() { if (!hist.length) return; setG(hist[hist.length - 1]); setHist(hist.slice(0, -1)); }
  function limpar() { setHist((h) => [...h, g]); setG(vazio()); setSel({ r: 1, c: 0 }); limparDesenho(); }
  function montarConta() {
    if (!conta) return;
    setHist((h) => [...h, g]);
    const n = montar(conta);
    setG(n);
    if (conta.op === '÷') setSel({ r: 2, c: conta.a.length + 1 }); // quociente embaixo do divisor
    else { setSel({ r: 3, c: n.cols - 1 }); setDir(-1); } // resultado da direita para a esquerda
    sfx.right();
  }

  // ---- arrastar teclas para a grade (mouse e toque) ----
  function inicioArrasto(e, ch) {
    e.preventDefault();
    setArrasto({ ch, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY });
  }
  useEffect(() => {
    if (!arrasto) return;
    const move = (e) => setArrasto((a) => a && { ...a, x: e.clientX, y: e.clientY });
    const solta = (e) => {
      const a = arrasto;
      const andou = Math.hypot(e.clientX - a.x0, e.clientY - a.y0) > 8;
      if (andou) {
        const el = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-cel]');
        if (el) { const r = +el.dataset.r, c = +el.dataset.c; setSel({ r, c }); colocar(a.ch, r, c); }
      } else colocar(a.ch);
      setArrasto(null);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', solta, { once: true });
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', solta); };
  }); // eslint-disable-line react-hooks/exhaustive-deps

  // ---- teclado físico ----
  function onKey(e) {
    const mapa = { '*': '×', x: '×', X: '×', '/': '÷', '-': '−', '.': ',' };
    const k = mapa[e.key] || e.key;
    if (/^[0-9]$/.test(k) || TECLAS.includes(k)) { e.preventDefault(); e.stopPropagation(); colocar(k); }
    else if (e.key === 'Backspace' || e.key === 'Delete') { e.preventDefault(); apagar(); }
    else if (e.key.startsWith('Arrow')) {
      e.preventDefault();
      const d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
      setSel({ r: Math.min(g.rows - 1, Math.max(0, sel.r + d[0])), c: Math.min(g.cols - 1, Math.max(0, sel.c + d[1])) });
    }
  }

  // ---- caneta (desenho livre por cima da grade) ----
  useEffect(() => {
    const cv = canvas.current, gr = grade.current;
    if (!cv || !gr) return;
    const ajusta = () => {
      const img = cv.width ? cv.getContext('2d').getImageData(0, 0, cv.width, cv.height) : null;
      cv.width = gr.offsetWidth; cv.height = gr.offsetHeight;
      if (img) cv.getContext('2d').putImageData(img, 0, 0);
    };
    ajusta();
    const ro = new ResizeObserver(ajusta);
    ro.observe(gr);
    return () => ro.disconnect();
  }, [g.rows, g.cols]);
  function pos(e) { const r = canvas.current.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  function penDown(e) {
    if (!caneta) return;
    desenhando.current = true;
    canvas.current.setPointerCapture(e.pointerId);
    const ctx = canvas.current.getContext('2d');
    ctx.strokeStyle = '#1cb0f6'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(...pos(e));
  }
  function penMove(e) { if (!desenhando.current) return; const ctx = canvas.current.getContext('2d'); ctx.lineTo(...pos(e)); ctx.stroke(); }
  function penUp() { desenhando.current = false; }
  function limparDesenho() { const cv = canvas.current; cv?.getContext('2d').clearRect(0, 0, cv.width, cv.height); }

  return (
    <div className="folha-livre">
      {conta && <div className="rasc-topo"><button className="rasc-btn destaque" onClick={montarConta}>🧮 Montar a conta aqui</button></div>}

      <div className="rasc-grade-wrap">
        <div ref={grade} className="rasc-grade" tabIndex={0} onKeyDown={onKey}
          style={{ gridTemplateColumns: `repeat(${g.cols}, var(--cel))` }} aria-label="Quadriculado do rascunho">
          {g.c.map((linha, r) => linha.map((ch, c) => (
            <button key={`${r}-${c}`} data-cel data-r={r} data-c={c}
              className={`cel ${r === 0 ? 'vaium' : ''} ${sel.r === r && sel.c === c ? 'sel' : ''} ${g.b[r][c] ? 'bb' : ''} ${g.l[r][c] ? 'bl' : ''}`}
              onClick={() => setSel({ r, c })}>
              {ch}
            </button>
          )))}
        </div>
        <canvas ref={canvas} className={`rasc-canvas ${caneta ? 'ativa' : ''}`}
          onPointerDown={penDown} onPointerMove={penMove} onPointerUp={penUp} onPointerLeave={penUp} />
      </div>
      <p className="rasc-dica">Toque num quadradinho e depois num número, ou arraste o número até o quadradinho. A primeira linha é do &quot;vai um&quot;.</p>

      <div className="rasc-teclas">
        {TECLAS.map((t) => (
          <button key={t} className={`tecla ${/[0-9]/.test(t) ? '' : 'sinal'}`} onPointerDown={(e) => inicioArrasto(e, t)}>{t}</button>
        ))}
      </div>

      <div className="rasc-ferr">
        <button className="rasc-btn" onClick={apagar} title="Apagar o quadradinho">⌫ Apagar</button>
        <button className="rasc-btn" onClick={tracoLinha} title="Traço embaixo da linha toda">➖ Traço da conta</button>
        <button className="rasc-btn" onClick={tracoCelula} title="Traço embaixo de um quadradinho">▁ Traço curto</button>
        <button className="rasc-btn" onClick={chave} title="Linha da chave da divisão">⎸ Chave</button>
        <button className="rasc-btn" onClick={() => setDir(-dir)} title="Para que lado escrever">Escrever {dir === 1 ? '→' : '←'}</button>
        <button className={`rasc-btn ${caneta ? 'on' : ''}`} onClick={() => setCaneta(!caneta)}>🖊️ Caneta {caneta ? 'ligada' : ''}</button>
        <button className="rasc-btn" onClick={limparDesenho}>🧽 Apagar desenho</button>
        <button className="rasc-btn" onClick={maisLinha}>＋ Linha</button>
        <button className="rasc-btn" onClick={desfazer} disabled={!hist.length}>↶ Desfazer</button>
        <button className="rasc-btn perigo" onClick={limpar}>🗑️ Limpar tudo</button>
      </div>

      {arrasto && <div className="tecla fantasma" style={{ left: arrasto.x, top: arrasto.y }}>{arrasto.ch}</div>}
    </div>
  );
}

export default function Rascunho({ enunciado, onUsar }) {
  const auto = lerConta(enunciado);
  const [aba, setAba] = useState('guiada');
  const [manual, setManual] = useState(null);
  const [fa, setFa] = useState('');
  const [fb, setFb] = useState('');
  const [fop, setFop] = useState('+');
  const conta = manual || auto;
  const ateZero = /resto ser zero/.test(enunciado);
  function montarManual(e) {
    e.preventDefault();
    const ok = (x) => /^\d+(,\d+)?$/.test(x.trim());
    if (ok(fa) && ok(fb)) { setManual({ a: fa.trim(), op: fop, b: fb.trim() }); sfx.right(); } else sfx.wrong();
  }
  return (
    <div className="rascunho">
      <div className="rasc-abas">
        <button className={aba === 'guiada' ? 'on' : ''} onClick={() => setAba('guiada')}>🧮 Conta guiada</button>
        <button className={aba === 'livre' ? 'on' : ''} onClick={() => setAba('livre')}>✏️ Folha livre</button>
      </div>
      {aba === 'guiada' && (
        <>
          {!auto && (
            <form className="cg-montar" onSubmit={montarManual}>
              <p className="cg-prompt">Qual conta resolve o problema? Monte aqui:</p>
              <div className="cg-montar-linha">
                <input value={fa} onChange={(e) => setFa(e.target.value)} inputMode="decimal" placeholder="1º número" />
                <div className="cg-ops">{['+', '−', '×', '÷'].map((o) => <button type="button" key={o} className={fop === o ? 'on' : ''} onClick={() => setFop(o)}>{o}</button>)}</div>
                <input value={fb} onChange={(e) => setFb(e.target.value)} inputMode="decimal" placeholder="2º número" />
                <button className="btn btn-blue">Montar</button>
              </div>
            </form>
          )}
          {conta ? <ContaGuiada key={JSON.stringify(conta)} conta={conta} continuarAteZero={ateZero || !!manual} onUsar={onUsar} /> : null}
        </>
      )}
      {aba === 'livre' && <FolhaLivre enunciado={enunciado} />}
    </div>
  );
}
