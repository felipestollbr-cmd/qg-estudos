# QG dos Estudos 📚

Plataforma de estudos do **João Marcelo (5º ano)** e do **Joaquim (1º ano)**, feita para a 2ª Avaliação do 4º bimestre de 2026.

## Publicar na Vercel

1. Suba esta pasta para um repositório no GitHub (privado).
2. Na Vercel: **Add New → Project** → importe o repositório (ela detecta Next.js sozinha).
3. Em **Settings → Environment Variables**, crie:
   | Variável | Exemplo |
   |---|---|
   | `APP_USER` | `familia` |
   | `APP_PASSWORD` | uma senha forte |
   | `AUTH_SECRET` | uma frase longa e aleatória (ex.: `openssl rand -hex 32`) |
4. Clique em **Deploy**. Trocar a senha = mudar `APP_PASSWORD` e fazer redeploy (todos os aparelhos são deslogados).

Pela linha de comando: `npm i -g vercel && vercel` (e depois `vercel env add APP_USER` etc.).

## Rodar no computador
```bash
npm install
cp .env.example .env.local   # edite usuário e senha
npm run dev                  # http://localhost:3000
```

## Personagens
Coloque as imagens (PNG com fundo transparente) em `public/personagens/`:
- `joca.png` → aparece na seção do Joaquim
- `joao.png` → aparece na seção do João Marcelo
- Opcional: `joca-feliz.png`, `joca-triste.png`, `joao-feliz.png`, `joao-triste.png` (acerto/erro)

Sem as imagens, aparece um personagem provisório (emoji). O nome exibido fica em `components/Mascote.js`.

## Onde editar o conteúdo
- **Calendário e matérias do João:** `lib/joao/materias.js` (questões em `lib/joao/*.js`; Matemática é gerada automaticamente em `lib/joao/matematica.js`)
- **Calendário e jogos do Joaquim:** `lib/joaquim/atividades.js` (Matemática gerada em `lib/joaquim/matematica.js`)

## Como funciona
- Login único (usuário/senha nas variáveis de ambiente); cookie httpOnly com hash, nunca a senha.
- O progresso (XP, ofensiva, estrelas, figurinhas, caderno de erros) fica salvo no próprio aparelho (localStorage), separado por criança.
- João: calendário → dia da prova → "o que estudar" + trilha estilo Duolingo (3 níveis + baú por unidade), vidas, XP, missões do dia, simulado com nota e revisão de erros.
- Joaquim: calendário → dia da prova → jogos com voz (leitura em voz alta pelo navegador), estrelas e álbum de figurinhas. Os jogos marcados "📄 folhinha" foram feitos a partir das folhinhas de casa.
# qg-estudos
