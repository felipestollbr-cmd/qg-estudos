// Progresso salvo no próprio aparelho (localStorage), separado por criança.
import { todayKey } from './datas';

const base = () => ({ xp: 0, streak: 0, lastDay: null, day: null, dayXp: 0, nodes: {}, mistakes: {}, best: {}, stickers: [] });

export function loadProgress(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? { ...base(), ...JSON.parse(raw) } : base();
  } catch {
    return base();
  }
}
export function saveProgress(key, p) {
  try { localStorage.setItem(key, JSON.stringify(p)); } catch {}
}

export function addXp(p, amount) {
  const t = todayKey();
  let { streak, lastDay } = p;
  if (lastDay !== t) {
    const y = new Date(); y.setDate(y.getDate() - 1);
    streak = lastDay === todayKey(y) ? streak + 1 : 1;
    lastDay = t;
  }
  const dayXp = p.day === t ? p.dayXp + amount : amount;
  return { ...p, xp: p.xp + amount, streak, lastDay, day: t, dayXp };
}

// Estatísticas do dia (para as Missões do dia)
export function dia(p) {
  const t = todayKey();
  return p.hoje && p.hoje.day === t ? p.hoje : { day: t, licoes: 0, simulados: 0, perfeitas: 0 };
}
export function registrar(p, campo) {
  const d = dia(p);
  return { ...p, hoje: { ...d, [campo]: (d[campo] || 0) + 1 } };
}

export function currentStreak(p) {
  if (!p.lastDay) return 0;
  const y = new Date(); y.setDate(y.getDate() - 1);
  return p.lastDay === todayKey() || p.lastDay === todayKey(y) ? p.streak : 0;
}
export function todayXp(p) {
  return p.day === todayKey() ? p.dayXp : 0;
}
