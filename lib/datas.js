const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const DIAS_CURTOS = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];

export function parseISO(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}
export function todayKey(d = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
export function daysUntil(iso) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((parseISO(iso) - today) / 86400000);
}
export function ddmm(iso) {
  const [, m, d] = iso.split('-');
  return `${d}/${m}`;
}
export function diaSemana(iso, curto = false) {
  const i = parseISO(iso).getDay();
  return curto ? DIAS_CURTOS[i] : DIAS[i];
}
export function contagem(iso) {
  const n = daysUntil(iso);
  if (n < 0) return { txt: 'Já foi', tipo: 'passou' };
  if (n === 0) return { txt: 'É HOJE!', tipo: 'hoje' };
  if (n === 1) return { txt: 'Amanhã', tipo: 'perto' };
  return { txt: `em ${n} dias`, tipo: n <= 3 ? 'perto' : 'longe' };
}
