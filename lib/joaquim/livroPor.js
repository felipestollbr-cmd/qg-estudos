// Atividades do Livro de Língua Portuguesa · 1º ano · Volume 4 (Sistema Positivo)
// Cap. 10 Receitas do coração (p. 5–20) · Cap. 11 Poemas: palavras para brincar (p. 21–32)
// Cap. 12 Histórias para ler e contar (p. 33–44).
// Enunciados adaptados com palavras nossas. O PRIMEIRO item de "op" é o correto.

const it = (img, txt, op, pag, extra = {}) => ({ img, txt, op, pag, ...extra });

// ---------- Cap. 10 · RECEITA ----------
export const RECEITA = [
  it('🥭', 'Uma receita ensina a:', ['Preparar um alimento', 'Contar uma história', 'Brincar de roda'], 'Livro p. 6'),
  it('📋', 'A receita é dividida em duas partes. Quais são?', ['Ingredientes e modo de preparo', 'Título e desenho', 'Começo e fim'], 'Livro p. 8'),
  it('🥚', 'A parte da receita que mostra TUDO o que vamos usar (ovo, farinha, açúcar…) se chama:', ['Ingredientes', 'Modo de preparo', 'Título'], 'Livro p. 8'),
  it('👩‍🍳', 'A parte da receita que ensina O QUE FAZER, passo a passo, se chama:', ['Modo de preparo', 'Ingredientes', 'Título'], 'Livro p. 8'),
  it('🥭', 'No suco de manga do livro, qual aparelho a gente usa para bater as frutas?', ['Liquidificador', 'Torradeira', 'Cafeteira'], 'Livro p. 7'),
  it('🧊', 'Na receita, "gelo a gosto" quer dizer:', ['Coloque a quantidade de gelo que você quiser', 'Não pode usar gelo', 'Use 100 pedras de gelo'], 'Livro p. 7'),
  it('💧', 'Meio litro de água é o mesmo que:', ['A metade de um litro', 'Um litro inteiro', 'Dois litros'], 'Livro p. 7'),
  it('🥄', 'Qual colher é a MAIOR?', ['Colher de sopa', 'Colher de café', 'Colher de chá'], 'Livro p. 7'),
  it('☕', 'Qual colher é a MENOR?', ['Colher de café', 'Colher de sopa', 'Colher de sobremesa'], 'Livro p. 7'),
  it('🥛', '"ML" numa receita é a abreviação de:', ['Mililitro', 'Muito leite', 'Meio limão'], 'Livro p. 6'),
  it('🍪', 'Por que o modo de preparo dos Bolinhos de amor tem números (1, 2, 3, 4)?', ['Para mostrar a ordem dos passos', 'Para contar os bolinhos', 'Para enfeitar'], 'Livro p. 13'),
  it('🍪', 'Nos Bolinhos de amor, o que vem PRIMEIRO no modo de fazer?', ['Juntar e amassar os ingredientes', 'Assar no forno', 'Passar a gema por cima'], 'Livro p. 14'),
  it('🔥', 'Nos Bolinhos de amor, o que vem por ÚLTIMO?', ['Assar no forno', 'Juntar os ingredientes', 'Fazer as bolinhas'], 'Livro p. 14'),
  it('🥄', 'Em "1 colher (SOPA) de fermento", a palavra SOPA informa:', ['O tamanho da colher', 'O sabor do bolinho', 'O nome da receita'], 'Livro p. 13'),
  it('❤️', 'Na "receita cheia de amor" do livro, os ingredientes são:', ['Carinho, paciência, abraços e alegria', 'Farinha, ovos e leite', 'Manga e iogurte'], 'Livro p. 15'),
  it('🍓', 'A receita que mistura várias frutas picadas numa tigela se chama:', ['Salada de frutas', 'Bolo de cenoura', 'Suco de uva'], 'Livro p. 9'),
  it('🍴', 'Colheres, xícaras, tigelas e panelas são:', ['Utensílios de cozinha', 'Ingredientes', 'Alimentos'], 'Livro p. 20'),
  it('🧁', '"2 xícaras de farinha" — o número 2 mostra:', ['A quantidade', 'O modo de preparo', 'O título'], 'Livro p. 18'),
];

// ---------- Cap. 10 · SÍLABAS (Palavras de cá pra lá) ----------
const junta = (img, sil, palavra, erradas, pag) => ({
  img, txt: `Junte as sílabas: ${sil.join(' - ')}`, fala: `Junte as sílabas: ${sil.join(', ')}. Que palavra forma?`,
  op: [palavra, ...erradas], depois: palavra, pag,
});
const ultima = (img, palavra, sil, erradas) => ({
  img, txt: `Qual é a ÚLTIMA sílaba de ${palavra.toUpperCase()}?`, op: [sil, ...erradas], pag: 'Livro p. 11',
});
export const SILABAS_LIVRO = [
  junta('🍊', ['RAN', 'LA', 'JA'], 'laranja', ['ranlaja', 'jaranla'], 'Livro p. 9'),
  junta('🍓', ['GO', 'RAN', 'MO'], 'morango', ['goranmo', 'ranmogo'], 'Livro p. 9'),
  junta('🍌', ['NA', 'BA', 'NA'], 'banana', ['nabana', 'bananana'], 'Livro p. 9'),
  junta('🍎', ['ÇÃ', 'MA'], 'maçã', ['çãma', 'mamã'], 'Livro p. 9'),
  junta('🧡', ['MÃO', 'MA'], 'mamão', ['mãoma', 'maçã'], 'Livro p. 9'),
  junta('🍍', ['A', 'XI', 'CA', 'BA'], 'abacaxi', ['axicaba', 'cabaxia'], 'Livro p. 9'),
  junta('🥗', ['SA', 'LA', 'DA'], 'salada', ['dalasa', 'lasada'], 'Livro p. 9'),
  junta('🍫', ['CHO', 'CO', 'LA', 'TE'], 'chocolate', ['cocholate', 'latechoco'], 'Livro p. 10'),
  junta('🍉', ['LAN', 'CI', 'ME', 'A'], 'melancia', ['lanmecia', 'ciamelan'], 'Livro p. 10'),
  junta('🫑', ['MEN', 'PI', 'TÃO'], 'pimentão', ['menpitão', 'tãopimen'], 'Livro p. 11'),
  junta('🥕', ['NOU', 'CE', 'RA'], 'cenoura', ['nouceira', 'racenou'], 'Livro p. 11'),
  junta('🥒', ['NO', 'PE', 'PI'], 'pepino', ['nopepi', 'pipeno'], 'Livro p. 11'),
  { img: '⭐', txt: 'Com as sílabas de CARAMBOLA (CA - RAM - BO - LA), qual palavra NOVA dá para formar?', op: ['bola', 'gato', 'casa'], pag: 'Livro p. 10' },
  { img: '🍬', txt: 'Com as sílabas de CARAMELO (CA - RA - ME - LO), qual palavra NOVA dá para formar?', op: ['cara', 'bola', 'pato'], pag: 'Livro p. 10' },
  ultima('🥭', 'manga', 'GA', ['MAN', 'MA']),
  ultima('🍌', 'banana', 'NA', ['BA', 'BAN']),
  ultima('🍇', 'goiaba', 'BA', ['GOI', 'A']),
  ultima('🍊', 'laranja', 'JA', ['LA', 'RAN']),
  ultima('🍇', 'uva', 'VA', ['U', 'UV']),
  ultima('🫐', 'jabuticaba', 'BA', ['JA', 'CA']),
];

// ---------- Cap. 10 e 11 · SINÔNIMOS E ANTÔNIMOS ----------
const sin = (img, a, b, erradas, pag = 'Livro p. 17') => it(img, `Qual é o SINÔNIMO (mesmo sentido) de ${a.toUpperCase()}?`, [b, ...erradas], pag);
const ant = (img, a, b, erradas, pag = 'Livro p. 17') => it(img, `Qual é o ANTÔNIMO (contrário) de ${a.toUpperCase()}?`, [b, ...erradas], pag);
export const SIN_ANT = [
  it('📖', 'Palavras com sentido PARECIDO, como "delicioso" e "gostoso", são:', ['Sinônimos', 'Antônimos', 'Rimas'], 'Livro p. 16'),
  it('📖', 'Palavras com sentido CONTRÁRIO, como "barato" e "caro", são:', ['Antônimos', 'Sinônimos', 'Versos'], 'Livro p. 16'),
  it('🍰', 'Uma pessoa disse "bolo DELICIOSO" e a outra "bolo GOSTOSO". Elas têm:', ['A mesma opinião', 'Opiniões contrárias'], 'Livro p. 16'),
  it('📚', 'Um disse "livro BARATO" e o outro "livro CARO". Eles têm:', ['Opiniões contrárias', 'A mesma opinião'], 'Livro p. 16'),
  sin('😄', 'alegre', 'contente', ['triste', 'bravo']),
  sin('😋', 'gostoso', 'saboroso', ['amargo', 'feio']),
  sin('📏', 'longo', 'comprido', ['curto', 'baixo']),
  sin('🥺', 'dengoso', 'manhoso', ['bravo', 'rápido']),
  sin('🗺️', 'longe', 'distante', ['perto', 'junto']),
  sin('😌', 'calmo', 'tranquilo', ['agitado', 'bravo']),
  sin('🐘', 'grande', 'enorme', ['pequeno', 'baixo'], 'Livro p. 20'),
  ant('🥛', 'cheio', 'vazio', ['lotado', 'grande']),
  ant('🏢', 'alto', 'baixo', ['grande', 'comprido']),
  ant('💪', 'forte', 'fraco', ['grande', 'bravo']),
  ant('👕', 'seca', 'molhada', ['limpa', 'nova']),
  ant('⬇️', 'descer', 'subir', ['abaixar', 'saltar']),
  ant('🔎', 'achar', 'perder', ['encontrar', 'observar']),
  ant('🧼', 'sujo', 'limpo', ['poluído', 'encardido']),
  ant('✨', 'novo', 'velho', ['atual', 'jovem']),
  ant('🥄', 'rasa', 'cheia', ['pequena', 'vazia'], 'Livro p. 20'),
];

// ---------- Cap. 11 · POEMA ----------
export const POEMA = [
  it('📝', 'Cada LINHA de um poema se chama:', ['Verso', 'Estrofe', 'Rima'], 'Livro p. 24'),
  it('🧱', 'Cada BLOCO (grupinho) de versos se chama:', ['Estrofe', 'Verso', 'Título'], 'Livro p. 24'),
  it('🎵', 'Palavras com o FINAL parecido, como brincAR e falAR, fazem:', ['Rima', 'Estrofe', 'Receita'], 'Livro p. 32'),
  it('🎈', 'O texto que brinca com as palavras, com ritmo e rimas, é o:', ['Poema', 'Conto', 'Receita'], 'Livro p. 32'),
  it('🪁', 'No poema "Convite" (José Paulo Paes), a poesia é brincar com:', ['Palavras', 'Brinquedos', 'Bichos'], 'Livro p. 24'),
  it('⚽', 'No poema, bola, papagaio e pião, de tanto brincar…', ['Se gastam', 'Ficam novos', 'Viram palavras'], 'Livro p. 25'),
  it('🔤', 'E as palavras? Quanto mais a gente brinca com elas…', ['Mais novas elas ficam', 'Mais se gastam', 'Mais somem'], 'Livro p. 25'),
  it('🪁', 'No poema, a palavra PAPAGAIO quer dizer:', ['Um brinquedo (pipa)', 'Uma ave'], 'Livro p. 25'),
  it('🎵', 'Qual palavra RIMA com FRIO?', ['rio', 'mar', 'sol'], 'Livro p. 24'),
  it('🎵', 'Qual palavra RIMA com PINTAR?', ['brincar', 'pintor', 'tinta'], 'Livro p. 24'),
  it('🎵', 'Qual palavra RIMA com BALÃO?', ['pião', 'bola', 'pipa'], 'Livro p. 24'),
  it('🚂', 'No poema 2 (Sônia Barros), o poema é comparado a um:', ['Trem', 'Avião', 'Barco'], 'Livro p. 26'),
  it('🚂', 'Quem pode entrar no trem da poesia?', ['Todo mundo: gente grande, criança e bicho', 'Só gente grande', 'Só os bichos'], 'Livro p. 27'),
  it('🎵', 'Qual palavra RIMA com TREM?', ['vem', 'gente', 'olhar'], 'Livro p. 27'),
  it('🎵', 'Qual palavra RIMA com NENÉM?', ['também', 'parar', 'trem'], 'Livro p. 27'),
  it('🎵', 'Qual palavra RIMA com GENTE?', ['transparente', 'trem', 'janela'], 'Livro p. 27'),
  it('🎵', 'Qual palavra RIMA com OLHAR?', ['parar', 'vem', 'nenêm'], 'Livro p. 27'),
  it('🔁', 'Os dois poemas do livro têm o mesmo título. Qual?', ['Convite', 'Trem', 'Bola'], 'Livro p. 27'),
];

// ---------- Cap. 11 · R e RR ----------
const comp = (img, palavra, txt, resp, outras, pag) => ({ img, txt, op: [resp, ...outras], depois: palavra, fala: 'Qual pedacinho completa a palavra?', pag });
export const R_RR_LIVRO = [
  ['🦜', 'arara', 'a__a__a', 'r'], ['🦒', 'girafa', 'gi__afa', 'r'], ['🦉', 'coruja', 'co__uja', 'r'],
  ['👑', 'coroa', 'co__oa', 'r'], ['🚗', 'carro', 'ca__o', 'rr'], ['🍭', 'pirulito', 'pi__ulito', 'r'],
  ['🫗', 'jarra', 'ja__a', 'rr'], ['🪳', 'barata', 'ba__ata', 'r'], ['🍚', 'arroz', 'a__oz', 'rr'],
  ['🐶', 'cachorro', 'cacho__o', 'rr'], ['🕷️', 'aranha', 'a__anha', 'r'], ['🍝', 'macarrão', 'maca__ão', 'rr'],
  ['🌍', 'terra', 'te__a', 'rr'], ['🐌', 'caracol', 'ca__acol', 'r'], ['🛒', 'carroça', 'ca__oça', 'rr'],
  ['🧱', 'parede', 'pa__ede', 'r'], ['🐊', 'jacaré', 'jaca__é', 'r'], ['🪨', 'borracha', 'bo__acha', 'rr'],
].map(([i, p, t, r]) => comp(i, p, t, r, [r === 'r' ? 'rr' : 'r'], 'Livro p. 28–30'))
  .concat([
    it('🔤', 'Em PARA e em CORREDOR, a letra R tem o mesmo som?', ['Não', 'Sim'], 'Livro p. 28'),
    it('🔤', 'O RR (dois erres) só aparece:', ['No meio da palavra, entre vogais', 'No começo da palavra', 'No fim da palavra'], 'Livro p. 28'),
    it('🕷️', 'Acrescente mais um R em ARANHA. Que palavra nova aparece?', ['arranha', 'aranhas', 'ranha'], 'Livro p. 30'),
    it('😝', 'Acrescente mais um R em CARETA:', ['carreta', 'caretas', 'cara'], 'Livro p. 30'),
    it('⛰️', 'Acrescente mais um R em MORO:', ['morro', 'mora', 'muro'], 'Livro p. 30'),
    it('🚗', 'Acrescente mais um R em CARO:', ['carro', 'cara', 'caros'], 'Livro p. 30'),
    it('🐕', 'Qual destes animais tem RR no nome?', ['cachorro', 'aranha', 'arara'], 'Livro p. 29'),
  ]);

// ---------- Cap. 12 · CONTO (Chapeuzinho Vermelho) ----------
export const CONTO = [
  it('📚', 'A história de Chapeuzinho Vermelho é um:', ['Conto de fadas', 'Poema', 'Receita'], 'Livro p. 33'),
  it('📖', 'Muitos contos começam com:', ['"Era uma vez…"', '"Ingredientes:"', '"Modo de preparo"'], 'Livro p. 35'),
  it('🧣', 'Qual era a cor da capa da Chapeuzinho?', ['Vermelha', 'Amarela', 'Verde'], 'Livro p. 36'),
  it('🧵', 'Quem costurou a capa da Chapeuzinho?', ['A mãe', 'A própria Chapeuzinho', 'A avó'], 'Livro p. 36'),
  it('🧺', 'O que a Chapeuzinho levava para a vovó?', ['Broas, geleia e manteiga', 'Bolo de chocolate', 'Frutas e suco'], 'Livro p. 36'),
  it('🧺', 'Como ela levou os quitutes para a vovó?', ['Num cesto', 'Numa mochila', 'Num carrinho'], 'Livro p. 36'),
  it('👵', 'Por que a mãe mandou as broinhas para a vovó?', ['Porque a vovó não estava bem de saúde', 'Porque era aniversário', 'Porque a vovó pediu'], 'Livro p. 35'),
  it('⚠️', 'O que a mãe disse para a Chapeuzinho NÃO fazer?', ['Parar para conversar com ninguém e sair do caminho', 'Correr na floresta', 'Comer as broas'], 'Livro p. 35'),
  it('🐺', 'Quem apareceu no caminho da Chapeuzinho?', ['Um lobo', 'Um caçador', 'Um urso'], 'Livro p. 36'),
  it('🪓', 'O lobo não atacou a menina na floresta porque tinha medo dos:', ['Cortadores de lenha', 'Passarinhos', 'Coelhos'], 'Livro p. 37'),
  it('🦊', 'ASTÚCIA quer dizer:', ['Esperteza', 'Medo', 'Fome'], 'Livro p. 36'),
  it('🏃', 'Por que o lobo propôs uma aposta para ver quem chegava primeiro?', ['Para chegar antes na casa da vovó', 'Para deixar a vovó contente', 'Para brincar com a menina'], 'Livro p. 37'),
  it('🐺', 'A Chapeuzinho aceitou a proposta do lobo?', ['Sim', 'Não'], 'Livro p. 39'),
  it('👀', '"Que olhos grandes você tem!" — e o lobo respondeu que era para:', ['Enxergar melhor', 'Chorar', 'Dormir'], 'Livro p. 38'),
  it('👂', '"Que orelhas compridas!" — eram para:', ['Ouvir tudo', 'Enfeitar', 'Voar'], 'Livro p. 38'),
  it('🪞', 'ASPECTO quer dizer:', ['Aparência', 'Barulho', 'Cheiro'], 'Livro p. 38'),
  it('😴', 'Por que o caçador entrou na casa da vovó?', ['Ouviu um ronco muito alto e achou estranho', 'Estava com fome', 'Foi visitar a vovó'], 'Livro p. 39'),
  it('✂️', 'Por que o caçador NÃO atirou no lobo?', ['Achou que a vovó podia estar viva na barriga dele', 'Esqueceu a espingarda', 'Ficou com medo'], 'Livro p. 40'),
  it('✂️', 'Como o caçador salvou a Chapeuzinho e a vovó?', ['Cortou a barriga do lobo com uma tesoura', 'Chamou os bombeiros', 'Abriu a janela'], 'Livro p. 40'),
  it('🪨', 'O que colocaram na barriga do lobo?', ['Pedras', 'Broas', 'Água'], 'Livro p. 40'),
  it('🏞️', 'CÓRREGO quer dizer:', ['Riacho', 'Floresta', 'Caminho'], 'Livro p. 40'),
  it('💡', 'Que lição a Chapeuzinho aprendeu?', ['Não falar com estranhos nem desviar do caminho', 'Correr bem rápido', 'Comer broas todo dia'], 'Livro p. 41'),
  it('✅', 'Qual destas palavras TEM a ver com a história da Chapeuzinho?', ['Caçador', 'Dragão', 'Príncipe'], 'Livro p. 44'),
  it('✅', 'Qual destas palavras TEM a ver com a história?', ['Floresta', 'Porquinhos', 'Castelo'], 'Livro p. 44'),
];

// ---------- Cap. 12 · NH ----------
const nh = (img, palavra, txt) => comp(img, palavra, txt, 'nh', ['n', 'lh'], 'Livro p. 42–44');
export const NH = [
  nh('🪱', 'minhoca', 'mi__oca'), nh('🐔', 'galinha', 'gali__a'), nh('🛁', 'banheira', 'ba__eira'),
  nh('💰', 'dinheiro', 'di__eiro'), nh('☂️', 'sombrinha', 'sombri__a'), nh('💅', 'unha', 'u__a'),
  nh('🧣', 'chapeuzinho', 'chapeuzi__o'), nh('🛤️', 'caminho', 'cami__o'), nh('🏡', 'vizinho', 'vizi__o'),
  it('🥱', 'O menino está bocejando. Ele está com…', ['sono', 'sonho', 'sino'], 'Livro p. 42'),
  it('💭', 'O menino dormiu e viu um bolo enorme na cabeça. Ele teve um…', ['sonho', 'sono', 'sino'], 'Livro p. 42'),
  it('🍾', 'Qual palavra tem a sílaba NHA ou NHO?', ['garrafinha', 'nota', 'anel'], 'Livro p. 42'),
  it('🧍', 'Qual palavra tem a sílaba NHA ou NHO?', ['sozinho', 'piano', 'aluno'], 'Livro p. 42'),
  it('📱', 'Qual palavra tem a sílaba NHA ou NHO?', ['capinha', 'homem', 'chave'], 'Livro p. 42'),
  it('🔤', 'Qual é a última sílaba de CAMINHO?', ['NHO', 'MI', 'CA'], 'Livro p. 42'),
];
