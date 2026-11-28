// Aulas baseadas nos livros didáticos do João Marcelo (5º ano, Volume 4). Texto adaptado.
const C = (titulo, fala, vis) => ({ titulo, fala, vis });

export const AULAS_LIVRO = {
  // ======================= HISTÓRIA =======================
  'his-l': {
    titulo: 'Patrimônios pelo mundo (do livro)', paginas: 'Livro de História, Caps. 7 e 8',
    cenas: [
      C('Três tipos de patrimônio', 'No livro, os patrimônios aparecem em três grupos. O cultural material, que dá para tocar, como uma construção. O cultural imaterial, que são saberes, festas e formas de expressão. E o natural, que são paisagens e áreas da natureza muito importantes.',
        { tipo: 'lista', itens: [['🏛️', 'Cultural material: construções, objetos, cidades'], ['🎭', 'Cultural imaterial: festas, danças, saberes, músicas'], ['🌿', 'Natural: paisagens e áreas da natureza']] }),
      C('Exemplos materiais', 'A Grande Mesquita de Djenné, no Mali, é toda feita de barro. E o Santuário do Bom Jesus de Matosinhos, em Congonhas, Minas Gerais, tem as estátuas dos profetas esculpidas por Aleijadinho.',
        { tipo: 'lista', itens: [['🕌', 'Mesquita de Djenné (Mali) – feita de barro'], ['⛪', 'Bom Jesus de Matosinhos (Congonhas, MG) – profetas de Aleijadinho']] }),
      C('Exemplos imateriais', 'O Maracatu, de Pernambuco, o fandango caiçara, do litoral, e o repente e a literatura de cordel, do Nordeste, são patrimônios imateriais. Eles só continuam vivos se as pessoas continuarem praticando.',
        { tipo: 'lista', itens: [['🥁', 'Maracatu (PE)'], ['🎻', 'Fandango caiçara'], ['📜', 'Repente e literatura de cordel']] }),
      C('Exemplos naturais', 'Entre os patrimônios naturais estão as Ilhas Galápagos, no Equador, a Grande Barreira de Corais, na Austrália, o Monte Nimba, na África, e, no Brasil, a Amazônia e o Pantanal. Paraty, no Rio de Janeiro, é cultural e natural ao mesmo tempo!',
        { tipo: 'lista', itens: [['🐢', 'Ilhas Galápagos (Equador)'], ['🐠', 'Grande Barreira de Corais (Austrália)'], ['⛰️', 'Monte Nimba (África)'], ['🌳', 'Amazônia e Pantanal (Brasil)'], ['⛵', 'Paraty (RJ): cultural E natural']] }),
      C('Quem protege e os museus', 'A UNESCO reconhece os patrimônios da humanidade. No Brasil, quem protege é o Iphan. Os museus guardam e mostram objetos da nossa memória, e quem organiza as exposições é o curador. A princesa Ennigaldi, da antiga Mesopotâmia, é considerada a criadora de um dos primeiros museus da história.',
        { tipo: 'lista', itens: [['🌍', 'UNESCO: patrimônios da humanidade'], ['🇧🇷', 'Iphan: protege no Brasil'], ['🖼️', 'Curador: organiza as exposições'], ['👑', 'Ennigaldi: um dos primeiros museus']] }),
    ],
  },

  // ======================= CIÊNCIAS =======================
  'cie-l7': {
    titulo: 'Terra e Lua: o que o livro cobra', paginas: 'Livro de Ciências, Cap. 7',
    cenas: [
      C('Fusos horários', 'A rotação da Terra dura cerca de vinte e quatro horas. Como ela gira de oeste para leste, cada lugar vê o Sol nascer numa hora diferente. Por isso existem os fusos horários. O Brasil tem quatro fusos.',
        { tipo: 'cartaz', emoji: '🕓', linhas: ['Rotação ≈ 24 h', 'Gira de oeste para leste', 'Brasil: 4 fusos horários'] }),
      C('Solstícios e equinócios', 'Os solstícios marcam o começo do verão e do inverno. Os equinócios marcam o começo da primavera e do outono, quando o dia e a noite têm quase a mesma duração. No Hemisfério Sul, o verão começa por volta de vinte e um de dezembro e o inverno por volta de vinte e um de junho.',
        { tipo: 'compara', esq: { emoji: '☀️', titulo: 'Solstícios', itens: ['Verão: ~21 de dezembro', 'Inverno: ~21 de junho'] }, dir: { emoji: '⚖️', titulo: 'Equinócios', itens: ['Outono: ~21 de março', 'Primavera: ~23 de setembro', 'Dia ≈ noite'] } }),
      C('Tropical e temperada', 'Perto da linha do Equador, nas regiões tropicais, faz calor quase o ano todo e as estações são pouco marcadas. Nas regiões temperadas, as quatro estações são bem diferentes umas das outras.',
        { tipo: 'compara', esq: { emoji: '🌴', titulo: 'Tropical', itens: ['Calor quase o ano todo', 'Estações pouco marcadas'] }, dir: { emoji: '🍁', titulo: 'Temperada', itens: ['Quatro estações bem marcadas'] } }),
      C('A Lua no livro', 'Cada fase da Lua dura mais ou menos uma semana, então o ciclo inteiro leva umas quatro semanas. A Lua provoca as marés, pode aparecer até de dia, e alguns animais, como certos peixes e corais, seguem o ritmo dela.',
        { tipo: 'lista', itens: [['🌓', 'Cada fase ≈ 7 dias'], ['🔄', 'Ciclo ≈ 4 semanas'], ['🌊', 'Marés'], ['🐟', 'Animais que seguem a Lua'], ['🌑', 'Eclipses: solar e lunar']] }),
    ],
  },
  'cie-l8': {
    titulo: 'Olhando o céu: telescópios e constelações', paginas: 'Livro de Ciências, Cap. 8',
    cenas: [
      C('Observando desde a Antiguidade', 'Monumentos como Stonehenge, na Inglaterra, ajudavam a observar o céu e marcar datas. Em mil seiscentos e nove, Galileu Galilei apontou um telescópio para o céu.',
        { tipo: 'cartaz', emoji: '🗿', linhas: ['Stonehenge: observar o céu', 'Galileu: telescópio em 1609'] }),
      C('Tipos de telescópio', 'O telescópio refrator usa lentes. O refletor usa espelhos. E os telescópios espaciais ficam fora da atmosfera: o Hubble foi lançado em mil novecentos e noventa e o James Webb em dois mil e vinte e um.',
        { tipo: 'lista', itens: [['🔍', 'Refrator → lentes'], ['🪞', 'Refletor → espelhos'], ['🛰️', 'Hubble → 1990'], ['🌟', 'James Webb → 2021']] }),
      C('Constelações', 'Hoje existem oitenta e oito constelações oficiais. O Cruzeiro do Sul aponta o sul. Escorpião, com a estrela avermelhada Antares, aparece bem no inverno. Órion, onde estão as Três Marias, aparece no verão. As Três Marias são um asterismo: um desenho menor dentro de uma constelação.',
        { tipo: 'lista', itens: [['✝️', 'Cruzeiro do Sul → aponta o sul'], ['🦂', 'Escorpião + Antares → inverno'], ['🏹', 'Órion + Três Marias → verão'], ['⭐', 'Asterismo: desenho menor (Três Marias)'], ['🔢', '88 constelações oficiais']] }),
      C('O céu de cada povo', 'Os povos indígenas brasileiros enxergam no céu a constelação da Ema. E, para achar as constelações, usamos cartas celestes, que são mapas do céu.',
        { tipo: 'cartaz', emoji: '🪶', linhas: ['Constelação da Ema (povos indígenas)', 'Cartas celestes = mapas do céu'] }),
    ],
  },

  // ======================= PORTUGUÊS =======================
  'por-l12': {
    titulo: 'Cap. 12: regras de jogo, mancala e hiato', paginas: 'Livro de Português, Cap. 12 · págs. 47 a 68',
    cenas: [
      C('Regras de jogo', 'O capítulo começa com as regras do basquete em cadeira de rodas. Regra de jogo é um texto instrucional: a finalidade é ensinar a jogar. A linguagem é objetiva, com verbos no imperativo, e o texto separa materiais, número de jogadores, objetivo e regras.',
        { tipo: 'lista', itens: [['🎯', 'Finalidade: ensinar a jogar'], ['📢', 'Linguagem: objetiva, verbos no imperativo'], ['🧩', 'Materiais necessários'], ['👥', 'Número de jogadores'], ['🏁', 'Objetivo do jogo'], ['📋', 'Regras em ordem']] }),
      C('Aumentativo e diminutivo do livro', 'Palacete vem de palácio e chuvisco vem de chuva: são diminutivos. Cabeçorra vem de cabeça e felizardo vem de feliz: são aumentativos. Atenção: vizinho e caminho terminam em inho, mas não são diminutivos!',
        { tipo: 'compara', esq: { emoji: '🐭', titulo: 'Diminutivo', itens: ['palácio → palacete', 'chuva → chuvisco', 'mapa → mapinha'] }, dir: { emoji: '🐘', titulo: 'Aumentativo', itens: ['cabeça → cabeçorra', 'feliz → felizardo', 'caneta → canetão'] } }),
      C('Mancala e o jogo da onça', 'Mancala é um nome geral para muitos jogos de tabuleiro da África, que dependem de raciocínio. O antropólogo, que estuda os povos e suas culturas, ajudou a descrevê-los. Já o jogo da onça é brincado pelos Bororo, em Mato Grosso: uma pedra é a onça e as outras são cachorros.',
        { tipo: 'lista', itens: [['🪨', 'Mancala: jogos africanos de raciocínio'], ['🧑‍🔬', 'Antropólogo: estuda os povos e culturas'], ['🐆', 'Jogo da onça: onça × cachorros (Bororo, MT)']] }),
      C('Hiato e acento no I e no U', 'Hiato é quando duas vogais ficam juntas, mas em sílabas separadas, como pa-ís. O i e o u do hiato levam acento quando são a segunda vogal, estão sozinhos ou com s na sílaba e não vêm antes de nh. Por isso rainha e juiz não têm acento. E nas paroxítonas, depois de ditongo, não acentuamos: feiura.',
        { tipo: 'compara', esq: { emoji: '✅', titulo: 'Com acento', itens: ['pa-ís', 'ba-ú', 'sa-í-da', 'ju-í-zes', 'he-ro-í-na'] }, dir: { emoji: '🚫', titulo: 'Sem acento', itens: ['ra-i-nha (antes de NH)', 'ju-iz (não está sozinho)', 'fei-u-ra (depois de ditongo)'] } }),
      C('Portinari', 'O capítulo termina com a tela Futebol, de Candido Portinari, que viveu de mil novecentos e três a mil novecentos e sessenta e dois e pintou a história, a cultura e a natureza do Brasil.',
        { tipo: 'cartaz', emoji: '🎨', linhas: ['Candido Portinari (1903–1962)', 'Tela "Futebol"'] }),
    ],
  },

  // ======================= GEOGRAFIA =======================
  'geo-l7a': {
    titulo: 'Energias não renováveis (do livro)', paginas: 'Livro de Geografia, Cap. 7 · págs. 3 a 12',
    cenas: [
      C('A luz engarrafada', 'O capítulo começa com a invenção do brasileiro Alfredo Moser, em dois mil e dois: uma garrafa PET com água e um pouco de cloro, presa no telhado. A luz do Sol se refrata na água e ilumina a casa, sem gastar eletricidade.',
        { tipo: 'cartaz', emoji: '🍶', linhas: ['Alfredo Moser · 2002', 'Garrafa PET + água + cloro', 'Refração da luz do Sol'] }),
      C('Renovável ou não renovável?', 'As fontes são classificadas pelo tempo que levam para se renovar. As não renováveis levam milhões de anos para se formar e podem se esgotar: petróleo, gás natural, carvão mineral e energia nuclear.',
        { tipo: 'compara', esq: { emoji: '⛽', titulo: 'Não renováveis', itens: ['Petróleo', 'Gás natural', 'Carvão mineral', 'Nuclear (urânio)'] }, dir: { emoji: '♻️', titulo: 'Renováveis', itens: ['Solar', 'Eólica', 'Hidrelétrica', 'Biomassa', 'Ondas e geotérmica'] } }),
      C('Petróleo e gás natural', 'São combustíveis fósseis, formados por restos de seres vivos, como plânctons e algas, no fundo dos mares, com pouco oxigênio, calor e pressão. Do petróleo vêm a gasolina, o diesel, o plástico, a borracha, remédios e o asfalto. O gás natural é usado nas indústrias, no gás de cozinha e nos veículos.',
        { tipo: 'lista', itens: [['🦠', 'Formação: restos de plânctons e algas'], ['⛽', 'Gasolina, diesel, termelétricas'], ['🧴', 'Plástico, borracha, remédios, asfalto'], ['🔥', 'Gás: indústrias, cozinha, veículos']] }),
      C('Carvão e energia nuclear', 'O carvão mineral é uma rocha usada nas siderúrgicas, que fazem o aço, e nas termelétricas. No Brasil, as reservas são pequenas e ficam no Sul. A energia nuclear vem do urânio. O Brasil tem uma das maiores reservas de urânio, mas só duas usinas, em Angra dos Reis, no Rio de Janeiro.',
        { tipo: 'lista', itens: [['⚫', 'Carvão: siderúrgicas e termelétricas'], ['🧭', 'Reservas de carvão: Região Sul'], ['☢️', 'Nuclear: urânio'], ['🏭', '2 usinas: Angra dos Reis (RJ)']] }),
      C('O efeito estufa', 'O efeito estufa natural mantém a Terra quentinha para a vida. Mas queimar combustíveis fósseis solta muito dióxido de carbono e aumenta o efeito estufa e a poluição. Usar bicicleta no lugar do carro ajuda!',
        { tipo: 'compara', esq: { emoji: '🌍', titulo: 'Natural', itens: ['Mantém a temperatura boa', 'Fotossíntese absorve gases'] }, dir: { emoji: '🏭', titulo: 'Aumentado', itens: ['Queima de fósseis → CO₂', 'Mais calor e poluição'] } }),
    ],
  },
  'geo-l7b': {
    titulo: 'Energias renováveis e a matriz energética', paginas: 'Livro de Geografia, Cap. 7 · págs. 13 a 21',
    cenas: [
      C('Solar', 'As renováveis também são chamadas de alternativas ou sustentáveis. Na energia solar, painéis com células fotovoltaicas captam a luz. O inversor transforma a corrente, o relógio mede, e o que sobra vai para a rede e vira crédito. Não emite gases poluentes.',
        { tipo: 'lista', itens: [['☀️', 'Painéis com células fotovoltaicas'], ['🔌', 'Inversor: corrente contínua → alternada'], ['📟', 'Relógio mede a energia'], ['💳', 'Sobra vira crédito']] }),
      C('Eólica e hidrelétrica', 'A eólica usa a força do vento para girar hélices gigantes. O Brasil tem mais de quinhentos parques eólicos, a maioria no Nordeste. A hidrelétrica usa a água dos rios de planalto: cerca de sessenta por cento da energia elétrica do Brasil vem delas. As principais ficam no Sudeste e no Sul, como Itaipu.',
        { tipo: 'lista', itens: [['💨', 'Eólica: +500 parques, maioria no Nordeste'], ['💧', 'Hidrelétrica: ~60% da eletricidade do Brasil'], ['⛰️', 'Rios de planalto, com desníveis'], ['🏗️', 'Itaipu (Foz do Iguaçu)'], ['🗺️', 'Usinas concentradas no Sudeste e Sul']] }),
      C('Biomassa, ondas e calor da Terra', 'Biomassa é matéria orgânica, de planta ou animal. No Brasil, a maior aposta é o bagaço da cana, que gera eletricidade, etanol e biodiesel. Dendê, buriti, babaçu e andiroba também servem. Existe ainda a energia das ondas, testada no Ceará, e a geotérmica, que vem do calor do interior da Terra, como na Islândia.',
        { tipo: 'lista', itens: [['🌾', 'Bagaço de cana → eletricidade, etanol, biodiesel'], ['🌴', 'Dendê, buriti, babaçu, andiroba'], ['🌿', 'Capim-elefante (planta africana)'], ['🌊', 'Ondas: usina-piloto no Ceará'], ['🌋', 'Geotérmica: Islândia']] }),
      C('A matriz energética', 'Matriz energética é o conjunto de fontes que um país usa. No Brasil, em dois mil e vinte e dois, a maior parte veio do petróleo e derivados. Depois vieram os derivados da cana e a energia hidráulica. Um pouco mais da metade da nossa matriz ainda é não renovável. E lembre: toda energia causa algum impacto, como as áreas inundadas pelas hidrelétricas.',
        { tipo: 'lista', itens: [['🛢️', '1º Petróleo e derivados (~36%)'], ['🌾', '2º Derivados da cana (~15%)'], ['💧', '3º Hidráulica (~12%)'], ['⚖️', 'Pouco mais da metade: não renovável']] }),
    ],
  },
  'geo-l8a': {
    titulo: 'Evolução dos transportes (do livro)', paginas: 'Livro de Geografia, Cap. 8 · págs. 22 a 28',
    cenas: [
      C('Por que os transportes evoluíram?', 'A modernização dos transportes diminuiu o tempo de deslocamento e trouxe mais conforto e segurança. Podemos nos deslocar por rodovias, ferrovias, hidrovias e aerovias. E tudo mudou muito com a invenção da roda.',
        { tipo: 'lista', itens: [['🛣️', 'Rodovias'], ['🛤️', 'Ferrovias'], ['🌊', 'Hidrovias'], ['✈️', 'Aerovias']] }),
      C('Navio e trem', 'Os barcos começaram com troncos amarrados, depois vieram as velas, as caravelas e, por volta de mil oitocentos e dezessete, os barcos a vapor. Hoje usam óleo combustível. O primeiro trem com locomotiva a vapor viajou na Inglaterra, em mil oitocentos e quatro. No Brasil, os trens foram muito usados até os anos cinquenta, quando as rodovias tomaram o lugar.',
        { tipo: 'lista', itens: [['🛶', 'Troncos → velas → caravelas'], ['🚢', 'Vapor (~1817) → óleo combustível'], ['🚂', '1º trem a vapor: Inglaterra, 1804'], ['🇧🇷', 'Trens no Brasil até a década de 1950']] }),
      C('Automóvel e avião', 'Um dos primeiros carros, no final dos anos mil e oitocentos, tinha só três rodas. Hoje existem carros com computador de bordo e até carros autônomos em teste. O avião é o meio de transporte mais veloz e o segundo mais seguro do mundo: o primeiro é o elevador!',
        { tipo: 'lista', itens: [['🚗', 'Carro de 3 rodas (fim dos anos 1800)'], ['🤖', 'Carros autônomos'], ['✈️', 'Avião: o mais veloz'], ['🛗', 'Mais seguro: o elevador']] }),
      C('Rodovias no Brasil', 'A partir da década de mil novecentos e trinta, o Brasil começou um grande programa de construção de rodovias. Hoje carros, ônibus e caminhões ligam a cidade e o campo.',
        { tipo: 'cartaz', emoji: '🚚', linhas: ['Rodovias desde a década de 1930', 'Ligam cidade e campo'] }),
    ],
  },
  'geo-l8b': {
    titulo: 'Evolução da comunicação (do livro)', paginas: 'Livro de Geografia, Cap. 8 · págs. 28 a 34',
    cenas: [
      C('Individual ou de massa', 'Os meios de comunicação servem para trocar informações. Podem ser individuais, como a carta e o telefone, ou de massa, que chegam a muita gente ao mesmo tempo, como a televisão e o rádio. A internet pode ser as duas coisas.',
        { tipo: 'compara', esq: { emoji: '✉️', titulo: 'Individual', itens: ['Carta', 'Telefone', 'Internet (mensagem)'] }, dir: { emoji: '📺', titulo: 'De massa', itens: ['Televisão', 'Rádio', 'Internet (sites, vídeos)'] } }),
      C('O rádio', 'Vários inventores são lembrados: o italiano Guglielmo Marconi, Nikola Tesla e o padre brasileiro Roberto Landell de Moura. As primeiras transmissões ajudavam os barcos a se orientar. Hoje, o programa Prosa Rural, da Embrapa, leva informação para quem vive no campo.',
        { tipo: 'lista', itens: [['🇮🇹', 'Guglielmo Marconi'], ['⚡', 'Nikola Tesla'], ['🇧🇷', 'Padre Roberto Landell de Moura'], ['🚢', 'Ajudava barcos a se orientar'], ['🌽', 'Prosa Rural (Embrapa)']] }),
      C('TV, telefone e internet', 'A primeira TV comercial era um rádio com uma telinha. Os programas eram ao vivo. Os telefones surgiram no meio dos anos mil e oitocentos, fixos. O primeiro celular comercial foi o Motorola oito mil x, em mil novecentos e oitenta e quatro. E a internet usa fibra óptica e satélites.',
        { tipo: 'lista', itens: [['📺', '1ª TV: rádio com telinha'], ['☎️', 'Telefones fixos (meados de 1800)'], ['📱', '1º celular: Motorola 8000x (1984)'], ['🌐', 'Internet: fibra óptica e satélites']] }),
      C('Internet com segurança e desigualdade', 'Na internet: guarde suas senhas, deixe o perfil privado, não fale com estranhos e não aceite desafios perigosos. E o livro mostra que ainda há desigualdade: no campo, menos casas têm internet do que na cidade.',
        { tipo: 'lista', itens: [['🔒', 'Senha é segredo'], ['🙈', 'Perfil privado'], ['🚫', 'Nada de estranhos ou desafios perigosos'], ['🏙️', 'Cidade: mais casas conectadas que o campo']] }),
    ],
  },

  // ======================= INGLÊS =======================
  'ing-l7': {
    titulo: 'Unit 7 · Music (do livro)', paginas: 'Livro de Inglês, Unit 7 · págs. 31 a 43',
    cenas: [
      C('Instruments', 'No livro aparecem estes instrumentos. Toque no alto-falante para ouvir.',
        { tipo: 'lista', itens: [['🎸', 'electric guitar = guitarra', 'electric guitar'], ['🪕', 'acoustic guitar = violão', 'acoustic guitar'], ['🎹', 'piano', 'piano'], ['🪗', 'accordion = acordeão', 'accordion'], ['🎻', 'violin = violino', 'violin'], ['🎸', 'bass guitar = contrabaixo', 'bass guitar'], ['🎷', 'saxophone = saxofone', 'saxophone'], ['🥁', 'drums = bateria', 'drums']] }),
      C('Music genres', 'Os gêneros do livro são: classical, heavy metal, pop, rock, country e rap.',
        { tipo: 'lista', itens: [['🎻', 'classical', 'classical'], ['🤘', 'heavy metal', 'heavy metal'], ['🎤', 'pop', 'pop'], ['🎸', 'rock', 'rock'], ['🤠', 'country', 'country'], ['🧢', 'rap', 'rap']] }),
      C('I love music!', 'Na história, a mãe da Zara está no supermercado. Zara assiste a um show da Ariana Grande, a cantora favorita dela. O pai, Omar, prefere heavy metal e adora Metallica. E os dois cantam no chuveiro!',
        { tipo: 'lista', itens: [['🛒', 'Mom is at the supermarket.', 'Mom is at the supermarket'], ['📺', 'Zara is watching a concert.', 'Zara is watching a concert'], ['🎤', 'She is amazing! Her voice is fantastic!', 'She is amazing! Her voice is fantastic!'], ['🤘', 'I really prefer heavy metal.', 'I really prefer heavy metal'], ['🚿', 'Both sing in the shower.', 'Both sing in the shower']] }),
      C('Giving opinions', 'Para dar opinião sobre música: It is boring, é chato. It is exciting, é empolgante. It is moving, é emocionante. I can not stand it, eu não suporto. I hate it, eu odeio.',
        { tipo: 'lista', itens: [['🥱', "It's boring.", "It's boring"], ['🤩', "It's exciting!", "It's exciting!"], ['🥹', "It's moving.", "It's moving"], ['😖', "I can't stand it.", "I can't stand it"], ['😡', 'I hate it!', 'I hate it!']] }),
      C('Questions and idioms', 'Perguntas do livro: What is your favorite musical style? What is a musical style that you can not stand? E as expressões: you sound like a broken record é ser repetitivo; that is music to my ears é ouvir uma boa notícia; you have to face the music é enfrentar as consequências; it rings a bell é parecer familiar.',
        { tipo: 'lista', itens: [['❓', "What's your favorite musical style?", "What's your favorite musical style?"], ['💿', 'Broken record → repetitivo', 'You sound like a broken record'], ['👂', 'Music to my ears → boa notícia', "That's music to my ears"], ['😬', 'Face the music → enfrentar as consequências', 'You have to face the music'], ['🔔', 'It rings a bell → parece familiar', 'It rings a bell']] }),
    ],
  },
  'ing-l8': {
    titulo: 'Unit 8 · Celebrations (do livro)', paginas: 'Livro de Inglês, Unit 8 · págs. 44 a 56',
    cenas: [
      C('Holidays and dates', 'Veja as datas comemorativas do livro e quando acontecem.',
        { tipo: 'lista', itens: [['💘', "Valentine's Day → February 14th", "Valentine's Day, February fourteenth"], ['🐰', 'Easter → first Sunday after the first full moon after March 21st', 'Easter'], ['🇺🇸', 'Independence Day → July 4th', 'Independence Day, July fourth'], ['🦃', 'Thanksgiving → fourth Thursday in November', 'Thanksgiving, the fourth Thursday in November'], ['🎄', 'Christmas → December 25th', 'Christmas, December twenty-fifth'], ['🎆', "New Year's Eve → December 31st", "New Year's Eve, December thirty-first"]] }),
      C('My favorite holiday', 'No texto da Zara, o feriado favorito é o Independence Day. A família faz um piquenique com churrasco no parque ou na praia, come hambúrguer e cachorro-quente, a mãe faz um bolo com as cores da bandeira e, à noite, todos assistem aos fogos.',
        { tipo: 'lista', itens: [['🍔', 'hamburgers and hot dogs', 'hamburgers and hot dogs'], ['🎂', 'a special cake with the flag colors', 'a special cake'], ['🇺🇸', 'red, blue and white', 'red, blue and white'], ['🎆', 'They watch the fireworks.', 'They watch the fireworks']] }),
      C('What do you do?', 'Para perguntar: What is your favorite holiday? What do you usually do at Christmas? Uma resposta do livro: I wake up early to open presents.',
        { tipo: 'lista', itens: [['❓', 'What is your favorite holiday?', 'What is your favorite holiday?'], ['🎄', 'What do you usually do at Christmas?', 'What do you usually do at Christmas?'], ['🎁', 'I wake up early to open presents.', 'I wake up early to open presents']] }),
      C('Hanukkah and Kwanzaa', 'Hanukkah é uma festa judaica de oito dias, chamada Festival das Luzes, com a menorá, um castiçal. Kwanzaa é celebrado por famílias africanas e afrodescendentes de vinte e seis de dezembro a primeiro de janeiro. Foi criado em mil novecentos e sessenta e seis por Maulana Karenga. O nome vem do suaíli e quer dizer primeiros frutos. O kinara é um castiçal com sete velas.',
        { tipo: 'compara', esq: { emoji: '🕎', titulo: 'Hanukkah', itens: ['Festival of Lights', '8 days', 'Menorah'] }, dir: { emoji: '🕯️', titulo: 'Kwanzaa', itens: ['Dec 26th – Jan 1st', 'Created in 1966', '"First fruits" (Swahili)', 'Kinara: 7 candles'] } }),
    ],
  },
};
