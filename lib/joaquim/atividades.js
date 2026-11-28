// ====== JOAQUIM (1º ano A · Manhã · Prof.ª Patrícia Simonaci) ======
import { sample, shuffle, escolherNovas } from '../helpers';
import { gerar } from './matematica';
import { MAT_ORDEM, MAT_GEO, MAT_MEDIDAS, HIS_LIVRO, ING_LIVRO, GEO_LIVRO, CIE_LIVRO } from './livroOutras';
import { RECEITA, SILABAS_LIVRO, SIN_ANT, POEMA, R_RR_LIVRO, CONTO, NH } from './livroPor';

export const AVALIACAO_JQ = {
  titulo: '2ª Avaliação (AV) · 4º Bimestre · 2026',
  turma: '1º ano A · Manhã · Prof.ª Patrícia Simonaci',
  avisos: [
    'De 30/11 a 04/12 a saída será às 10h30.',
    'Estude também pelos livros, folhinhas e caderno.',
    'Resultado bimestral: 09/12 (8h às 12h).',
    'Recuperação final: 14/12 a 17/12 · Resultado final: 18/12.',
  ],
};

export const MATERIAS_JQ = [
  { id: 'por', nome: 'Português', emoji: '✏️', cor: '#1cb0f6', data: '2026-11-30',
    estudar: [
      { t: 'Receita: ingredientes e modo de preparo (Cap. 10)', aula: 'jq-receita', ativ: 'receita' },
      { t: 'Sílabas: juntar, separar e achar a última sílaba', aula: 'jq-silabas', ativ: 'silabas-livro' },
      { t: 'Sinônimo e antônimo', aula: 'jq-sinant', ativ: 'sin-ant' },
      { t: 'Poema: verso, estrofe e rima (Cap. 11)', aula: 'jq-poema', ativ: 'poema' },
      { t: 'Palavras com R e RR', aula: 'jq-rrr', ativ: 'r-rr' },
      { t: 'Conto: Chapeuzinho Vermelho (Cap. 12)', aula: 'jq-conto', ativ: 'conto' },
      { t: 'Palavras com NH', aula: 'jq-nh', ativ: 'nh' },
      { t: 'Famílias silábicas: inversão do R, consoante + R e + L, inversão do N, M e L', ativ: 'r-inv' },
      { t: 'Diminutivo e plural · Leitura e formação de frases', ativ: 'gramatica' },
    ] },
  { id: 'mat', nome: 'Matemática', emoji: '🔢', cor: '#58cc02', data: '2026-12-01',
    estudar: [
      { t: 'Ordinais, números até 80 e sequências (Cap. 10)', aula: 'jq-m-ordem', ativ: 'm-livro-ordem' },
      { t: 'Estimativa, gráfico e figuras geométricas (Cap. 11)', aula: 'jq-m-geo', ativ: 'm-livro-geo' },
      { t: 'Balança, dinheiro e números até 100 (Cap. 12)', aula: 'jq-m-medidas', ativ: 'm-livro-medidas' },
      { t: 'Adição e subtração com unidades e dezenas', ativ: 'm-contas' },
      { t: 'Material dourado, centena e números até 199', ativ: 'm-dourado' },
      { t: 'Antecessor, sucessor e números por extenso', ativ: 'm-numeros' },
      { t: 'Resolvendo problemas', ativ: 'm-problemas' },
    ] },
  { id: 'his', nome: 'História', emoji: '🪁', cor: '#ff9600', data: '2026-12-02',
    estudar: [
      { t: 'Jogos e brincadeiras (Cap. 7)', aula: 'jq-h-brincadeiras', ativ: 'h-livro' },
      { t: 'Diversão tem histórias (Cap. 8)', aula: 'jq-h-diversao', ativ: 'h-livro' },
      { t: 'Datas comemorativas de outubro, novembro e dezembro', ativ: 'h-quiz' },
    ] },
  { id: 'ing', nome: 'Inglês', emoji: '🧺', cor: '#ff6fb5', data: '2026-12-02',
    estudar: [
      { t: 'Unit 7 – Math is fun! (shapes, numbers 1–5, colors)', aula: 'jq-i-shapes', ativ: 'en' },
      { t: 'Unit 8 – A picnic (fruit, I like…)', aula: 'jq-i-picnic', ativ: 'en' },
      'Livro didático: páginas 19 a 32',
    ] },
  { id: 'geo', nome: 'Geografia', emoji: '🏫', cor: '#2bc4a8', data: '2026-12-03',
    estudar: [
      { t: 'Escola, um lugar de convivência (Cap. 7)', aula: 'jq-g-convivencia', ativ: 'g-livro' },
      { t: 'Diferentes tipos de escola (Cap. 8)', aula: 'jq-g-escolas', ativ: 'g-livro' },
    ] },
  { id: 'cie', nome: 'Ciências', emoji: '🧪', cor: '#ce82ff', data: '2026-12-04',
    estudar: [
      { t: 'Do que são feitas as coisas? (Cap. 7)', aula: 'jq-c-materiais', ativ: 'c-livro' },
      { t: 'Origem dos materiais e os 3 erres (Cap. 8)', aula: 'jq-c-origem', ativ: 'c-livro' },
    ] },
];

export function diasDeProvaJQ() {
  const map = new Map();
  for (const m of MATERIAS_JQ) {
    if (!map.has(m.data)) map.set(m.data, []);
    map.get(m.data).push(m);
  }
  return [...map.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([data, materias]) => ({ data, materias }));
}

// ---------- itens de quiz (o PRIMEIRO de "op" é o correto) ----------
const it = (img, txt, op, extra = {}) => ({ img, txt, op, ...extra });
const comp = (img, palavra, txt, resp, outras) => ({ img, txt, op: [resp, ...outras], depois: palavra, fala: 'Qual pedacinho completa a palavra?' });

const VOG_M = ['a', 'e', 'i', 'o', 'u'].map((v) => ({ txt: `${v} + m = ?`, fala: `${v} com m`, op: [`${v}m`, ...['am', 'em', 'im', 'om', 'um'].filter((x) => x !== `${v}m`)], depois: `${v}m` }));
const AEIOU = (x) => ['a', 'e', 'i', 'o', 'u'].map((v) => v + x);
const resto = (lista, c) => lista.filter((x) => x !== c);

const M_INV = [
  ['💡', 'lâmpada', 'l__pada', 'am'], ['🥧', 'empada', '__pada', 'em'], ['🕊️', 'pombo', 'p__bo', 'om'], ['🍮', 'pudim', 'pud__', 'im'],
  ['💣', 'bomba', 'b__ba', 'om'], ['⏰', 'tempo', 't__po', 'em'], ['🥁', 'tambor', 't__bor', 'am'], ['☁️', 'nuvem', 'nuv__', 'em'],
  ['🚂', 'trem', 'tr__', 'em'], ['🥜', 'amendoim', 'amendo__', 'im'], ['🧑‍🚒', 'bombeiro', 'b__beiro', 'om'], ['🍬', 'bombom', 'b__bom', 'om'],
  ['🏕️', 'campo', 'c__po', 'am'], ['📒', 'álbum', 'álb__', 'um'],
].map(([i, p, t, r]) => comp(i, p, t, r, resto(AEIOU('m'), r).slice(0, 3)));

const R_RR = [
  ['🚗', 'carro', 'ca__o', 'rr'], ['🌍', 'terra', 'te__a', 'rr'], ['🐶', 'cachorro', 'cacho__o', 'rr'], ['🍝', 'macarrão', 'maca__ão', 'rr'],
  ['🍐', 'pera', 'pe__a', 'r'], ['🦒', 'girafa', 'gi__afa', 'r'], ['👑', 'coroa', 'co__oa', 'r'], ['🦜', 'arara', 'a__a__a', 'r'],
].map(([i, p, t, r]) => comp(i, p, t, r, [r === 'r' ? 'rr' : 'r']));

const R_INV = [
  ['🚪', 'porta', 'p__ta', 'or'], ['🐢', 'tartaruga', 't__taruga', 'ar'], ['🦋', 'borboleta', 'b__boleta', 'or'], ['🐻', 'urso', '__so', 'ur'],
  ['🍴', 'garfo', 'g__fo', 'ar'], ['🐷', 'porco', 'p__co', 'or'], ['✉️', 'carta', 'c__ta', 'ar'], ['🌲', 'árvore', '__vore', 'ár'],
].map(([i, p, t, r]) => comp(i, p, t, r, resto(['ar', 'er', 'ir', 'or', 'ur'], r.replace('á', 'a')).slice(0, 3)));

const CONS_R = [
  ['🐍', 'cobra', 'co__', 'bra', ['bla', 'ba']], ['📖', 'livro', 'li__', 'vro', ['vo', 'vlo']], ['🍽️', 'prato', '__to', 'pra', ['pa', 'pla']],
  ['🐯', 'tigre', 'ti__', 'gre', ['ge', 'gle']], ['🚜', 'trator', '__tor', 'tra', ['ta', 'tla']], ['🐊', 'crocodilo', '__codilo', 'cro', ['co', 'clo']],
  ['🦓', 'zebra', 'ze__', 'bra', ['ba', 'bla']], ['🍇', 'uva', 'u__', 'va', ['vra', 'vla']],
].map(([i, p, t, r, o]) => comp(i, p, t, r, o));

const CONS_L = [
  ['🌸', 'flor', '__or', 'fl', ['fr', 'f']], ['🚲', 'bicicleta', 'bici__ta', 'cle', ['cre', 'ce']], ['🪴', 'planta', '__nta', 'pla', ['pra', 'pa']],
  ['🌎', 'globo', '__bo', 'glo', ['gro', 'go']], ['👚', 'blusa', '__sa', 'blu', ['bru', 'bu']], ['⌨️', 'teclado', 'te__do', 'cla', ['cra', 'ca']],
  ['🎈', 'balão', '__lão', 'ba', ['bla', 'bra']],
].map(([i, p, t, r, o]) => comp(i, p, t, r, o));

const N_L_INV = [
  ['🌉', 'ponte', 'p__te', 'on', ['an', 'en']], ['🐘', 'elefante', 'elef__te', 'an', ['on', 'in']], ['🐆', 'onça', '__ça', 'on', ['an', 'un']],
  ['🐥', 'pinto', 'p__to', 'in', ['an', 'on']], ['🦷', 'dente', 'd__te', 'en', ['an', 'in']], ['🎁', 'presente', 'pres__te', 'en', ['an', 'on']],
  ['☀️', 'sol', 's__', 'ol', ['al', 'ul']], ['📄', 'papel', 'pap__', 'el', ['al', 'il']], ['🪣', 'balde', 'b__de', 'al', ['ol', 'el']],
  ['💍', 'anel', 'an__', 'el', ['al', 'ol']], ['👖', 'calça', 'c__ça', 'al', ['ol', 'ul']], ['🐙', 'polvo', 'p__vo', 'ol', ['al', 'el']],
  ['🍯', 'mel', 'm__', 'el', ['al', 'il']], ['🔵', 'azul', 'az__', 'ul', ['al', 'ol']],
].map(([i, p, t, r, o]) => comp(i, p, t, r, o));

const GRAMATICA = [
  it('🐱', 'Qual é o diminutivo de GATO?', ['gatinho', 'gatão', 'gatos']),
  it('⚽', 'Qual é o diminutivo de BOLA?', ['bolinha', 'bolão', 'bolas']),
  it('🏠', 'Qual é o diminutivo de CASA?', ['casinha', 'casarão', 'casas']),
  it('🐸', 'Qual é o diminutivo de SAPO?', ['sapinho', 'sapão', 'sapos']),
  it('🌸', 'Qual é o diminutivo de FLOR?', ['florzinha', 'florzona', 'flores']),
  it('🐘', 'O contrário (antônimo) de GRANDE é:', ['pequeno', 'enorme', 'alto']),
  it('😀', 'O contrário (antônimo) de FELIZ é:', ['triste', 'alegre', 'contente']),
  it('🔥', 'O contrário (antônimo) de QUENTE é:', ['frio', 'morno', 'fogo']),
  it('☀️', 'O contrário (antônimo) de DIA é:', ['noite', 'tarde', 'sol']),
  it('🚪', 'O contrário (antônimo) de ABERTO é:', ['fechado', 'aberto', 'porta']),
  it('🥛', 'O contrário (antônimo) de CHEIO é:', ['vazio', 'lotado', 'grande']),
  it('😊', 'Uma palavra com o MESMO sentido (sinônimo) de ALEGRE:', ['feliz', 'triste', 'bravo']),
  it('🌹', 'Sinônimo de BONITO:', ['lindo', 'feio', 'velho']),
  it('👦', 'Sinônimo de MENINO:', ['garoto', 'menina', 'homem']),
  it('🐆', 'Sinônimo de RÁPIDO:', ['veloz', 'lento', 'parado']),
  it('⚽⚽', 'Uma BOLA, duas…', ['bolas', 'bola', 'bolões']),
  it('🌼🌼', 'Uma FLOR, duas…', ['flores', 'flors', 'flor']),
  it('🍞🍞', 'Um PÃO, dois…', ['pães', 'pãos', 'pão']),
  it('🦁🦁', 'Um LEÃO, dois…', ['leões', 'leãos', 'leão']),
  it('🐱🐱', 'Um GATO, dois…', ['gatos', 'gato', 'gatas']),
];

const SEPARACAO = [
  it('🐸', 'Como separamos SAPO?', ['sa - po', 's - apo', 'sap - o']),
  it('🪆', 'Como separamos BONECA?', ['bo - ne - ca', 'bon - e - ca', 'b - o - neca']),
  it('🐴', 'Como separamos CAVALO?', ['ca - va - lo', 'cav - a - lo', 'c - ava - lo']),
  it('🐒', 'Como separamos MACACO?', ['ma - ca - co', 'mac - a - co', 'ma - cac - o']),
  it('🚗', 'Como separamos CARRO?', ['car - ro', 'ca - rro', 'carr - o']),
  it('🦋', 'Como separamos BORBOLETA?', ['bor - bo - le - ta', 'bo - rbo - le - ta', 'borb - o - le - ta']),
  it('🐱', 'Quantas sílabas tem a palavra GATO? (ga - to)', ['2', '1', '3']),
  it('🦒', 'Quantas sílabas tem a palavra GIRAFA? (gi - ra - fa)', ['3', '2', '4']),
  it('☀️', 'Quantas sílabas tem a palavra SOL?', ['1', '2', '3']),
  it('🐊', 'Quantas sílabas tem JACARÉ? (ja - ca - ré)', ['3', '2', '4']),
];

const TEXTOS = [
  it('🎂', 'Que tipo de texto ensina a fazer um bolo, com ingredientes e modo de preparo?', ['Receita', 'Poema', 'Conto']),
  it('🎶', 'Que tipo de texto tem versos e, muitas vezes, rimas?', ['Poema', 'Receita', 'Bilhete']),
  it('📚', 'Que tipo de texto costuma começar com "Era uma vez…"?', ['Conto', 'Receita', 'Lista de compras']),
  it('🐱', 'Leia: "Lia tem um gato branco chamado Floco." Qual é a cor do gato?', ['Branco', 'Preto', 'Amarelo'], { fala: 'Lia tem um gato branco chamado Floco. Qual é a cor do gato?' }),
  it('🐱', 'Leia: "Lia tem um gato branco chamado Floco." Qual é o nome do gato?', ['Floco', 'Lia', 'Branco'], { fala: 'Lia tem um gato branco chamado Floco. Qual é o nome do gato?' }),
  it('⚽', 'Leia: "Teo foi ao parque com o pai. Lá, eles jogaram bola." Com quem Teo foi ao parque?', ['Com o pai', 'Com a mãe', 'Sozinho'], { fala: 'Teo foi ao parque com o pai. Lá, eles jogaram bola. Com quem Teo foi ao parque?' }),
  it('⚽', 'Leia: "Teo foi ao parque com o pai. Lá, eles jogaram bola." O que eles fizeram no parque?', ['Jogaram bola', 'Tomaram sorvete', 'Andaram de bicicleta'], { fala: 'Teo foi ao parque com o pai. Lá, eles jogaram bola. O que eles fizeram no parque?' }),
  it('🌧️', 'Leia: "Choveu muito. Ana pegou o guarda-chuva e a capa." Por que Ana pegou o guarda-chuva?', ['Porque choveu', 'Porque fez sol', 'Porque estava com fome'], { fala: 'Choveu muito. Ana pegou o guarda-chuva e a capa. Por que Ana pegou o guarda-chuva?' }),
];

const PALAVRAS_BOMBOM = ['CAMPO', 'EMPADA', 'TEMPO', 'FIM', 'CARIMBO', 'NUVEM', 'BOMBA', 'TREM', 'SIMPLES', 'BOMBEIRO', 'UMBIGO', 'POMBO', 'PUDIM', 'ÁLBUM', 'TAMPA', 'AMENDOIM', 'LÂMPADA', 'LAMPIÃO'];
export const FRASE_BOMBOM = 'Bombom de amendoim é bom demais!';
export { PALAVRAS_BOMBOM };

function ouvirEncontrar(n) {
  return sample(PALAVRAS_BOMBOM, n).map((w) => ({
    txt: 'Ouça e toque na palavra certa',
    fala: w.toLowerCase(),
    autoFala: true,
    escondeTexto: true,
    op: [w, ...sample(PALAVRAS_BOMBOM.filter((x) => x !== w), 3)],
  }));
}

const HISTORIA = [
  it('🪁', 'Que brinquedo voa com o vento, preso numa linha?', ['Pipa', 'Pião', 'Bola de gude']),
  it('🔢', 'Em qual brincadeira pulamos nas casinhas desenhadas no chão, do 1 ao 10?', ['Amarelinha', 'Pega-pega', 'Cabo de guerra']),
  it('🙈', 'Brincadeira em que uma criança conta e as outras se escondem:', ['Esconde-esconde', 'Amarelinha', 'Pipa']),
  it('🔮', 'Bolinhas de vidro coloridas usadas para jogar no chão:', ['Bola de gude', 'Peteca', 'Pião']),
  it('🌀', 'Brinquedo que gira no chão depois de soltar a cordinha:', ['Pião', 'Pipa', 'Boneca']),
  it('🏸', 'Brinquedo com penas que a gente joga com a mão para o alto:', ['Peteca', 'Pião', 'Carrinho']),
  it('🎮', 'Qual destes brinquedos é o mais NOVO (moderno)?', ['Videogame', 'Pião', 'Bola de gude']),
  it('👵', 'Os nossos avós também brincavam de pipa, pião e amarelinha quando eram crianças?', ['Sim', 'Não']),
  it('🧸', 'As brincadeiras mudam com o passar do tempo, mas muitas continuam até hoje. Isso é "diversão tem história"?', ['Sim', 'Não']),
  it('🤝', 'Brincar junto com os colegas ajuda a:', ['Fazer amigos e se divertir', 'Brigar', 'Ficar sozinho']),
  it('🎈', 'O Dia das Crianças é comemorado em:', ['12 de outubro', '25 de dezembro', '19 de novembro']),
  it('👩‍🏫', 'O Dia do Professor é comemorado em:', ['15 de outubro', '12 de outubro', '25 de dezembro']),
  it('🇧🇷', 'O Dia da Bandeira é comemorado em:', ['19 de novembro', '15 de outubro', '7 de setembro']),
  it('🏛️', 'Em 15 de novembro comemoramos a:', ['Proclamação da República', 'Páscoa', 'Dia das Mães']),
  it('✊🏿', 'Em 20 de novembro é o Dia da:', ['Consciência Negra', 'Bandeira', 'Árvore']),
  it('🎄', 'O Natal é comemorado em:', ['25 de dezembro', '12 de outubro', '15 de novembro']),
  it('🎅', 'Em que mês é o Natal?', ['Dezembro', 'Outubro', 'Novembro']),
  it('🟩', 'Na Bandeira do Brasil, o VERDE representa:', ['As florestas e a natureza', 'O ouro', 'O céu']),
  it('🟨', 'Na Bandeira do Brasil, o AMARELO representa:', ['As riquezas, como o ouro', 'A paz', 'Os rios']),
  it('🟦', 'Na Bandeira do Brasil, o AZUL representa:', ['O céu, os rios e as águas', 'As florestas', 'O ouro']),
  it('⬜', 'Na Bandeira do Brasil, o BRANCO representa:', ['A paz entre as pessoas', 'As florestas', 'O sol']),
  it('🇧🇷', 'O que está escrito na faixa da Bandeira do Brasil?', ['Ordem e Progresso', 'Feliz Natal', 'Brasil Campeão']),
];

const NUM_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
function ingles(n) {
  const nums = Array.from({ length: 10 }, (_, i) => i + 1).map((k) => ({
    img: '🔢', txt: `Como se diz ${k} em inglês?`, op: [NUM_EN[k], ...sample(NUM_EN.slice(1).filter((x) => x !== NUM_EN[k]), 2)], depoisEn: NUM_EN[k],
  }));
  const ouvir = [2, 3, 4, 5, 6, 7, 8, 9].map((k) => ({
    img: '🔊', txt: 'Ouça o número em inglês e toque nele', falaEn: NUM_EN[k], autoFala: true, op: [String(k), ...sample(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'].filter((x) => x !== String(k)), 2)],
  }));
  const contas = [[1, 1], [2, 1], [2, 2], [3, 2], [4, 1], [5, 5], [3, 3]].map(([a, b]) => ({
    img: '➕', txt: `${NUM_EN[a]} + ${NUM_EN[b]} = ?`, falaEn: `${NUM_EN[a]} plus ${NUM_EN[b]}`, op: [NUM_EN[a + b], ...sample(NUM_EN.slice(1).filter((x) => x !== NUM_EN[a + b]), 2)], depoisEn: NUM_EN[a + b],
  }));
  const pic = [['🍎', 'apple'], ['🍌', 'banana'], ['🥪', 'sandwich'], ['🧃', 'juice'], ['🍰', 'cake'], ['🍪', 'cookie'], ['💧', 'water'], ['🧺', 'basket'], ['🍓', 'strawberry'], ['🍊', 'orange']];
  const food = pic.map(([e, w]) => ({ img: e, txt: 'Como se diz em inglês?', op: [w, ...sample(pic.map((x) => x[1]).filter((x) => x !== w), 2)], depoisEn: w }));
  const extra = [
    { img: '🧺🌳', txt: '"Picnic" é:', op: ['Piquenique (lanche ao ar livre)', 'Piscina', 'Pipoca'] },
    { img: '😋', txt: '"Math is fun!" quer dizer:', op: ['Matemática é divertida!', 'Matemática é chata!', 'Vamos lanchar!'] },
  ];
  return shuffle([...sample(nums, 2), ...sample(ouvir, 2), ...sample(contas, 2), ...sample(food, 3), ...sample(extra, 1)]).slice(0, n);
}

const GEOGRAFIA = [
  it('🏫', 'Na escola a gente aprende e também convive com:', ['Colegas, professores e funcionários', 'Ninguém', 'Só os pais']),
  it('📚', 'Onde pegamos livros emprestados na escola?', ['Biblioteca', 'Quadra', 'Refeitório']),
  it('🍽️', 'Onde fazemos o lanche na escola?', ['Refeitório', 'Biblioteca', 'Banheiro']),
  it('⚽', 'Onde jogamos bola e fazemos educação física?', ['Quadra', 'Sala da diretora', 'Biblioteca']),
  it('👩‍🍳', 'Quem prepara a merenda da escola?', ['Merendeira', 'Porteiro', 'Motorista']),
  it('👩‍🏫', 'Quem ensina a turma na sala de aula?', ['Professora', 'Merendeira', 'Porteiro']),
  it('🙋', 'Para falar na sala de aula, o certo é:', ['Levantar a mão e esperar a vez', 'Gritar', 'Falar todo mundo junto']),
  it('🤝', 'Qual atitude é boa na escola?', ['Respeitar e ajudar os colegas', 'Empurrar na fila', 'Pegar o lanche do colega']),
  it('🗑️', 'Depois do lanche, o papel de bala vai:', ['Na lixeira', 'No chão', 'Debaixo da mesa']),
  it('🌾', 'Escola que fica no campo, perto de sítios e plantações:', ['Escola do campo (rural)', 'Escola da cidade', 'Escola no barco']),
  it('🪶', 'Escola na aldeia, onde as crianças também aprendem a língua e a cultura do seu povo:', ['Escola indígena', 'Escola do campo', 'Escola da praia']),
  it('🚤', 'Em lugares com muitos rios, como na Amazônia, algumas crianças vão para a escola de:', ['Barco', 'Avião', 'Trem']),
  it('🏙️', 'A escola que fica no meio de prédios, ruas e muitas casas é uma escola:', ['Da cidade (urbana)', 'Do campo', 'Indígena']),
  it('🤔', 'Todas as escolas são iguais?', ['Não, existem diferentes tipos de escola', 'Sim, todas são iguais']),
];

const CIENCIAS = [
  it('🌳', 'De onde vem a madeira?', ['Das árvores', 'Das pedras', 'Dos animais']),
  it('📄', 'O papel é feito de:', ['Madeira das árvores', 'Areia', 'Lã']),
  it('🥛', 'O vidro é feito principalmente de:', ['Areia', 'Madeira', 'Algodão']),
  it('🐑', 'A lã vem da:', ['Ovelha', 'Vaca', 'Galinha']),
  it('🐄', 'O leite que bebemos vem da:', ['Vaca', 'Árvore', 'Areia']),
  it('👕', 'O algodão, usado para fazer camisetas, vem de:', ['Uma planta', 'Um animal', 'Uma pedra']),
  it('🧴', 'O plástico é feito a partir do:', ['Petróleo', 'Leite', 'Algodão']),
  it('🐝', 'O mel é feito pela:', ['Abelha', 'Vaca', 'Ovelha']),
  it('🔩', 'Os metais, como o ferro, vêm:', ['Das rochas tiradas da terra', 'Das árvores', 'Dos animais']),
  it('🪑', 'Uma cadeira de madeira é feita de material que vem:', ['Das plantas (árvores)', 'Dos animais', 'Do petróleo']),
  it('🪟', 'Qual destes objetos é feito de VIDRO?', ['Janela', 'Camiseta', 'Ursinho de pelúcia']),
  it('🧸', 'Do que é feito o ursinho de pelúcia?', ['Tecido', 'Vidro', 'Metal']),
  it('🏭', 'O plástico não existe pronto na natureza: é fabricado pelo ser humano. Ele é um material:', ['Artificial', 'Natural']),
  it('♻️', 'Na coleta seletiva, a garrafa de VIDRO vai na lixeira:', ['Verde', 'Azul', 'Vermelha']),
  it('♻️', 'Na coleta seletiva, o PAPEL vai na lixeira:', ['Azul', 'Verde', 'Amarela']),
  it('♻️', 'Na coleta seletiva, o PLÁSTICO vai na lixeira:', ['Vermelha', 'Azul', 'Verde']),
];

export const chaveItem = (q) => q.txt + (q.img || '') + (q.falaEn || '');
const quiz = (lista) => (n, vistas) => escolherNovas(lista, n, vistas, chaveItem);
const mat = (tipos) => (n) => gerar(tipos, n);

export const ATIVIDADES = [
  // Português
  { id: 'juntar-m', materia: 'por', titulo: 'Vamos formar sílabas com M', emoji: '🔡', tipo: 'quiz', itens: () => shuffle(VOG_M), folhinha: true },
  { id: 'complete-m', materia: 'por', titulo: 'Complete: am, em, im, om, um', emoji: '💡', tipo: 'quiz', itens: quiz(M_INV), folhinha: true },
  { id: 'ouca', materia: 'por', titulo: 'Ouça e encontre (bombom)', emoji: '🍬', tipo: 'quiz', itens: ouvirEncontrar, folhinha: true },
  { id: 'leitura', materia: 'por', titulo: 'Leitura em voz alta (bombom)', emoji: '🗣️', tipo: 'leitura', folhinha: true },
  { id: 'figuras', materia: 'por', titulo: 'Figuras nas frases', emoji: '🐒', tipo: 'figuras', folhinha: true },
  { id: 'receita', materia: 'por', titulo: 'Receitas do coração', emoji: '🥭', tipo: 'quiz', itens: quiz(RECEITA), livro: true },
  { id: 'silabas-livro', materia: 'por', titulo: 'Sílabas de cá pra lá', emoji: '🍓', tipo: 'quiz', itens: quiz(SILABAS_LIVRO), livro: true },
  { id: 'sin-ant', materia: 'por', titulo: 'Sinônimos e antônimos', emoji: '↔️', tipo: 'quiz', itens: quiz(SIN_ANT), livro: true },
  { id: 'poema', materia: 'por', titulo: 'Poema: verso, estrofe e rima', emoji: '🎈', tipo: 'quiz', itens: quiz(POEMA), livro: true },
  { id: 'r-rr', materia: 'por', titulo: 'R ou RR?', emoji: '🚗', tipo: 'quiz', itens: quiz([...R_RR_LIVRO, ...R_RR.filter((a) => !R_RR_LIVRO.some((b) => b.txt === a.txt))]), livro: true },
  { id: 'conto', materia: 'por', titulo: 'Chapeuzinho Vermelho', emoji: '🐺', tipo: 'quiz', itens: quiz(CONTO), livro: true },
  { id: 'nh', materia: 'por', titulo: 'Palavras com NH', emoji: '🐔', tipo: 'quiz', itens: quiz(NH), livro: true },
  { id: 'r-inv', materia: 'por', titulo: 'Inversão do R: ar, er, ir, or, ur', emoji: '🦋', tipo: 'quiz', itens: quiz(R_INV) },
  { id: 'cons-r-l', materia: 'por', titulo: 'Consoante + R e consoante + L', emoji: '🐍', tipo: 'quiz', itens: (n) => sample([...CONS_R, ...CONS_L], n) },
  { id: 'n-l-inv', materia: 'por', titulo: 'Inversão do N e do L', emoji: '☀️', tipo: 'quiz', itens: quiz(N_L_INV) },
  { id: 'separacao', materia: 'por', titulo: 'Separação silábica', emoji: '✂️', tipo: 'quiz', itens: quiz(SEPARACAO) },
  { id: 'gramatica', materia: 'por', titulo: 'Diminutivo, antônimo, sinônimo e plural', emoji: '🐱', tipo: 'quiz', itens: quiz(GRAMATICA) },
  { id: 'textos', materia: 'por', titulo: 'Leitura e tipos de texto', emoji: '📚', tipo: 'quiz', itens: quiz(TEXTOS) },
  // Matemática
  { id: 'm-livro-ordem', materia: 'mat', titulo: 'Três Porquinhos: ordem e números até 80', emoji: '🐷', tipo: 'quiz', itens: quiz(MAT_ORDEM), livro: true },
  { id: 'm-livro-geo', materia: 'mat', titulo: 'Estimativa e figuras geométricas', emoji: '🔺', tipo: 'quiz', itens: quiz(MAT_GEO), livro: true },
  { id: 'm-livro-medidas', materia: 'mat', titulo: 'Balança, dinheiro e até 100', emoji: '⚖️', tipo: 'quiz', itens: quiz(MAT_MEDIDAS), livro: true },
  { id: 'm-contas', materia: 'mat', titulo: 'Adição e subtração', emoji: '➕', tipo: 'quiz', itens: mat(['soma', 'somaPeq', 'sub']) },
  { id: 'm-dourado', materia: 'mat', titulo: 'Material dourado e centena', emoji: '🟧', tipo: 'quiz', itens: mat(['dourado', 'centena']) },
  { id: 'm-numeros', materia: 'mat', titulo: 'Antecessor, sucessor e sequências', emoji: '🔢', tipo: 'quiz', itens: mat(['vizinhos', 'sequencia', 'contar']) },
  { id: 'm-escrita', materia: 'mat', titulo: 'Ordinais e números por extenso', emoji: '🥇', tipo: 'quiz', itens: mat(['ordinal', 'extenso']) },
  { id: 'm-problemas', materia: 'mat', titulo: 'Resolvendo problemas', emoji: '🧠', tipo: 'quiz', itens: mat(['problema', 'somaPeq']) },
  { id: 'm-geo', materia: 'mat', titulo: 'Formas, medidas e estimativa', emoji: '🔺', tipo: 'quiz', itens: mat(['formas', 'medidas']) },
  // História
  { id: 'bandeira', materia: 'his', titulo: 'Pinte a Bandeira do Brasil', emoji: '🇧🇷', tipo: 'bandeira', folhinha: true },
  { id: 'h-livro', materia: 'his', titulo: 'Jogos, brincadeiras e brinquedos', emoji: '🪀', tipo: 'quiz', itens: quiz(HIS_LIVRO), livro: true },
  { id: 'h-quiz', materia: 'his', titulo: 'Brincadeiras e datas comemorativas', emoji: '🪁', tipo: 'quiz', itens: quiz(HISTORIA) },
  // Inglês
  { id: 'en', materia: 'ing', titulo: 'Shapes, numbers & fruit', emoji: '🧺', tipo: 'quiz', itens: quiz(ING_LIVRO), livro: true },
  // Geografia
  { id: 'g-livro', materia: 'geo', titulo: 'Convivência e tipos de escola', emoji: '🤝', tipo: 'quiz', itens: quiz(GEO_LIVRO), livro: true },
  { id: 'g-quiz', materia: 'geo', titulo: 'A escola e os tipos de escola', emoji: '🏫', tipo: 'quiz', itens: quiz(GEOGRAFIA) },
  // Ciências
  { id: 'c-livro', materia: 'cie', titulo: 'Materiais, origem e 3 erres', emoji: '♻️', tipo: 'quiz', itens: quiz(CIE_LIVRO), livro: true },
  { id: 'c-quiz', materia: 'cie', titulo: 'Do que são feitas as coisas?', emoji: '🧪', tipo: 'quiz', itens: quiz(CIENCIAS) },
];

export const FIGURAS_FRASES = (() => {
  const s = (e, w, op) => ({ e, w, op });
  return [
    ['O ', s('🐭', 'rato', ['rato', 'gato', 'pato']), ' subiu no ', s('☎️', 'telefone', ['telefone', 'tomate', 'tapete']), '.'],
    ['O ', s('🐒', 'macaco', ['macaco', 'cavalo', 'sapato']), ' jogou o ', s('🥥', 'coco', ['coco', 'copo', 'bolo']), ' na cabeça do ', s('🦁', 'leão', ['leão', 'limão', 'pião']), '.'],
    ['O ', s('🐸', 'sapo', ['sapo', 'saco', 'pato']), ' pulou no ', s('🏞️', 'lago', ['lago', 'galo', 'bolo']), '.'],
    ['Tatiana joga ', s('🏸', 'peteca', ['peteca', 'boneca', 'panela']), ' com suas amigas.'],
    ['A ', s('🐱', 'gata', ['gata', 'pata', 'bota']), ' bebeu o ', s('🥛', 'leite', ['leite', 'lápis', 'livro']), '.'],
    ['O ', s('🐶', 'cachorro', ['cachorro', 'cavalo', 'coelho']), ' achou um ', s('🦴', 'osso', ['osso', 'ovo', 'urso']), '.'],
    ['A ', s('🐔', 'galinha', ['galinha', 'gaveta', 'girafa']), ' botou um ', s('🥚', 'ovo', ['ovo', 'uva', 'osso']), '.'],
  ];
})();

export const BANDEIRA = {
  partes: [
    { id: 'retangulo', nome: 'o retângulo', cor: 'verde', significado: 'as árvores, as florestas e a natureza do Brasil' },
    { id: 'losango', nome: 'o losango', cor: 'amarelo', significado: 'as riquezas do nosso país, como o ouro' },
    { id: 'circulo', nome: 'o círculo', cor: 'azul', significado: 'o céu, os rios e as águas do Brasil' },
    { id: 'faixa', nome: 'a faixa e as estrelas', cor: 'branco', significado: 'a paz entre as pessoas' },
  ],
  cores: { verde: '#009c3b', amarelo: '#ffdf00', azul: '#002776', branco: '#ffffff', vermelho: '#e53935', rosa: '#ff6fb5' },
};

export const FIGURINHAS = ['🦖', '🦕', '🐢', '🦄', '🚒', '🚀', '🦁', '🐬', '🦉', '🐙', '🦋', '🐼', '🦊', '🐸', '🏎️', '⚽', '🎸', '🌈', '🍕', '🐝', '🦈', '🐯', '🛸'];
