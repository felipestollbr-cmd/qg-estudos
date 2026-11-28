// Autenticação simples por usuário/senha definidos nas variáveis de ambiente da Vercel.
// O cookie guarda um hash SHA-256 de usuário+senha+segredo (nunca a senha em si).
export const COOKIE = 'qg_auth';

export async function expectedToken() {
  const u = process.env.APP_USER;
  const p = process.env.APP_PASSWORD;
  const s = process.env.AUTH_SECRET || 'troque-este-segredo';
  if (!u || !p) return null;
  const data = new TextEncoder().encode(`${u.trim().toLowerCase()}:${p}:${s}`);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

// Comparação em tempo constante
export function safeEqual(a = '', b = '') {
  let r = a.length ^ b.length;
  const n = Math.max(a.length, b.length);
  for (let i = 0; i < n; i++) r |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return r === 0;
}
