// Aulas teóricas do João Marcelo (5º ano). Cada aula = cenas narradas com um visual.
// vis: { tipo: 'cartaz' | 'lista' | 'conta' | 'ordens' | 'compara' | 'astro', ... }
import { AULAS_LIVRO } from './aulasLivro';
const C = (titulo, fala, vis) => ({ titulo, fala, vis });

export const AULAS = {
  ...AULAS_LIVRO,
  // ======================= MATEMÁTICA =======================
  'mat-1': {
    titulo: 'Multiplicação de números decimais', paginas: 'Livro de Matemática, Cap. 10 · págs. 13 a 18',
    cenas: [
      C('Para que serve?', 'No livro, a gente descobre que o peso é diferente da massa. Para achar o peso em newtons, multiplicamos a massa pela gravidade da Terra, que é nove vírgula oito. Por isso precisamos aprender a multiplicar números com vírgula!',
        { tipo: 'cartaz', emoji: '⚖️', linhas: ['Peso = massa × 9,8', 'Alice tem 27 kg', '27 × 9,8 = ?'] }),
      C('Jeito 1: multiplicando por partes', 'Um jeito é separar os números em ordens e multiplicar cada parte. Sete vezes oito décimos dá cinquenta e seis décimos. Sete vezes nove dá sessenta e três. Vinte vezes oito décimos dá dezesseis. Vinte vezes nove dá cento e oitenta. Somando tudo, chegamos a duzentos e sessenta e quatro vírgula seis.',
        { tipo: 'lista', itens: [['1️⃣', '7 × 8 décimos = 56 décimos = 5,6'], ['2️⃣', '7 × 9 unidades = 63'], ['3️⃣', '20 × 8 décimos = 160 décimos = 16'], ['4️⃣', '20 × 9 unidades = 180'], ['✅', '5,6 + 63 + 16 + 180 = 264,6']] }),
      C('Jeito 2: o jeito rápido', 'O jeito mais rápido tem quatro passos. Primeiro, arme a conta alinhando pela direita. Depois, multiplique como se não houvesse vírgula. Em seguida, conte quantos algarismos existem depois da vírgula nos dois números. Por último, coloque a vírgula no resultado, deixando essa mesma quantidade de algarismos.',
        { tipo: 'lista', itens: [['📝', 'Arme alinhando pela direita'], ['✖️', 'Multiplique sem pensar na vírgula'], ['🔢', 'Conte as casas depois da vírgula nos fatores'], ['📍', 'Coloque a vírgula no resultado com essas casas']] }),
      C('Vamos ver a conta sendo feita', 'Agora preste atenção na conta nove vírgula oito vezes vinte e sete, feita passo a passo, como no caderno.',
        { tipo: 'conta', a: '9,8', op: '×', b: '27' }),
      C('Quando os dois têm vírgula', 'Se os dois números têm vírgula, as casas decimais se somam. Em dois vírgula cinco vezes um vírgula cinco, cada um tem uma casa. Uma mais uma dá duas casas. Veja.',
        { tipo: 'conta', a: '2,5', op: '×', b: '1,5' }),
      C('Para não esquecer', 'Lembre: a prazo é o número de parcelas vezes o valor da parcela. Um quilo tem mil gramas e um litro tem mil mililitros. E a área do retângulo é o comprimento vezes a largura.',
        { tipo: 'cartaz', emoji: '💡', linhas: ['A prazo = parcelas × valor da parcela', '1 kg = 1.000 g · 1 L = 1.000 mL', 'Área = comprimento × largura'] }),
    ],
  },
  'mat-2': {
    titulo: 'Multiplicando por 10, 100 e 1.000', paginas: 'Livro de Matemática, Cap. 10 · págs. 21 a 24',
    cenas: [
      C('O quadro de ordens', 'Todo número decimal pode ser colocado no quadro de ordens. A vírgula fica sempre entre as unidades e os décimos. Vamos ver o que acontece quando multiplicamos vinte e três vírgula sessenta e quatro por dez.',
        { tipo: 'ordens', numero: '23,64', op: '×', fator: '10' }),
      C('Multiplicando por 1.000', 'Multiplicando por mil, cada algarismo anda três ordens para a esquerda. Quando faltar algarismo, completamos com zero.',
        { tipo: 'ordens', numero: '1,6', op: '×', fator: '1000' }),
      C('O atalho', 'Andar para a esquerda no quadro é o mesmo que a vírgula pular para a direita: uma casa para cada zero. Vezes dez, uma casa. Vezes cem, duas casas. Vezes mil, três casas.',
        { tipo: 'lista', itens: [['🔟', '3,54 × 10 = 35,4'], ['💯', '37,965 × 100 = 3.796,5'], ['🔢', '1,435 × 1.000 = 1.435'], ['0️⃣', '0,05 × 100 = 5']] }),
      C('Confira sempre', 'Multiplicar faz o número ficar maior. Se o resultado ficou menor, a vírgula andou para o lado errado!',
        { tipo: 'cartaz', emoji: '🧐', linhas: ['× 10, × 100, × 1.000', '→ o número fica MAIOR'] }),
    ],
  },
  'mat-3': {
    titulo: 'Divisão', paginas: 'Livro de Matemática, Cap. 11 · págs. 25 a 35',
    cenas: [
      C('Primeiro, estime', 'Antes de dividir, faça uma estimativa. Em oitocentos e setenta e quatro dividido por dois, oito centenas divididas por dois dão quatro centenas. Então o resultado vai ter quatro centenas: quatrocentos e alguma coisa.',
        { tipo: 'cartaz', emoji: '🤔', linhas: ['874 ÷ 2', '8 centenas ÷ 2 = 4 centenas', 'Resultado: 4__ (é 437)'] }),
      C('Dividindo por ordens', 'O livro ensina a dividir ordem por ordem, da esquerda para a direita. Vamos dividir trezentos e noventa e cinco carrinhos em cinco caixas. Repare: três centenas não dá para dividir por cinco, então o quociente começa com zero.',
        { tipo: 'conta', a: '395', op: '÷', b: '5' }),
      C('O zero no meio', 'Cuidado! Quando uma ordem não dá para dividir, escrevemos zero no quociente e continuamos. Veja dois mil cento e quinze dividido por três.',
        { tipo: 'conta', a: '2115', op: '÷', b: '3' }),
      C('Divisor com dois algarismos', 'Quando o divisor tem dois algarismos, juntamos as primeiras ordens até o divisor caber. Use a tabuada do divisor para escolher cada algarismo do quociente.',
        { tipo: 'conta', a: '285', op: '÷', b: '11', continuar: false }),
      C('Exata ou não exata? E a prova real', 'Se não sobra nada, a divisão é exata. Se sobra, o resto é sempre menor que o divisor. Para conferir, multiplique o divisor pelo quociente e some o resto: tem que dar o dividendo.',
        { tipo: 'lista', itens: [['✅', 'Exata: resto 0'], ['➗', 'Não exata: sobra resto (menor que o divisor)'], ['🔍', 'Prova real: divisor × quociente + resto = dividendo'], ['📌', '11 × 25 + 10 = 285 ✔']] }),
    ],
  },
  'mat-4': {
    titulo: 'Divisão de números decimais', paginas: 'Livro de Matemática, Cap. 12 · págs. 54 a 60',
    cenas: [
      C('Dividindo até o fim', 'Carol quer dividir quarenta e seis reais entre quatro filhos. Quando sobra resto nas unidades, trocamos por décimos, colocamos a vírgula no quociente e continuamos dividindo.',
        { tipo: 'conta', a: '46', op: '÷', b: '4' }),
      C('Dividindo por 10, 100 e 1.000', 'Na divisão por dez, cem ou mil, os algarismos andam para a direita no quadro de ordens. É o mesmo que a vírgula pular para a esquerda.',
        { tipo: 'ordens', numero: '7,36', op: '÷', fator: '100' }),
      C('Divisões equivalentes', 'Se multiplicarmos o dividendo e o divisor pelo mesmo número, o resultado não muda. Seis dividido por três dá dois, e sessenta dividido por trinta também dá dois.',
        { tipo: 'lista', itens: [['🟰', '6 ÷ 3 = 2 e 60 ÷ 30 = 2'], ['🟰', '14 ÷ 2 = 7 e 28 ÷ 4 = 7'], ['💡', 'O quociente não muda!']] }),
      C('Divisor com vírgula', 'Esse truque ajuda quando o divisor tem vírgula. Em dezenove vírgula cinco dividido por um vírgula cinco, multiplicamos os dois por dez e fazemos cento e noventa e cinco dividido por quinze.',
        { tipo: 'conta', a: '19,5', op: '÷', b: '1,5' }),
    ],
  },
  'mat-5': {
    titulo: 'Como resolver situações-problema', paginas: 'Livro de Matemática, Caps. 10 a 12',
    cenas: [
      C('Cinco passos', 'Para resolver um problema: leia com calma, descubra o que a pergunta quer, separe os números, escolha a operação, faça a conta e confira se a resposta faz sentido.',
        { tipo: 'lista', itens: [['👀', 'Leia com calma'], ['❓', 'O que a pergunta quer?'], ['🔢', 'Separe os números e as unidades'], ['➕', 'Escolha a operação e faça a conta'], ['✅', 'A resposta faz sentido?']] }),
      C('Pistas das operações', 'Algumas palavras dão pistas. Ao todo e juntos indicam adição. Sobrou, troco e diferença indicam subtração. Parcelas e vezes indicam multiplicação. Igualmente e cada um recebe indicam divisão.',
        { tipo: 'lista', itens: [['➕', '"ao todo", "juntos"'], ['➖', '"sobrou", "troco", "diferença", "falta"'], ['✖️', '"vezes", "parcelas de", "cada um custa"'], ['➗', '"igualmente", "repartir", "cada um recebe"']] }),
      C('Problemas com duas contas', 'Muitos problemas têm duas contas. Por exemplo: a lanchonete fez trezentos e vinte e nove lanches e embalou de seis em seis. Primeiro dividimos para achar quantos sobraram. Depois multiplicamos os que sobraram pelo preço.',
        { tipo: 'cartaz', emoji: '🥪', linhas: ['329 ÷ 6 = 54 e sobram 5', '5 × R$ 15,30 = R$ 76,50'] }),
    ],
  },
  'mat-6': {
    titulo: 'Arme e efetue', paginas: 'Revisão das quatro operações',
    cenas: [
      C('Adição', 'Na adição com vírgula, a regra de ouro é: vírgula embaixo de vírgula. Quando faltar casa, completamos com zero.',
        { tipo: 'conta', a: '12,5', op: '+', b: '3,75' }),
      C('Subtração', 'Na subtração também é vírgula embaixo de vírgula. Quando o número de cima for menor, pedimos emprestado ao vizinho.',
        { tipo: 'conta', a: '45,3', op: '−', b: '7,48' }),
      C('Multiplicação e divisão', 'Na multiplicação, alinhamos pela direita e contamos as casas decimais no final. Na divisão, dividimos ordem por ordem.',
        { tipo: 'cartaz', emoji: '📝', linhas: ['+ e − : vírgula embaixo de vírgula', '× : alinha pela direita, conta as casas', '÷ : ordem por ordem'] }),
    ],
  },

  // ======================= HISTÓRIA =======================
  'his-1': {
    titulo: 'O que é patrimônio cultural', paginas: 'História, Caps. 7 e 8 · livro págs. 03 a 34',
    cenas: [
      C('Uma herança de todos', 'Patrimônio quer dizer herança: algo que passa de geração em geração. Patrimônio cultural é tudo aquilo que é importante para a história e para a identidade de um povo.',
        { tipo: 'cartaz', emoji: '🏛️', linhas: ['Patrimônio = herança', 'Importante para a história e a identidade de um povo'] }),
      C('O que pode ser patrimônio?', 'Pode ser um prédio antigo, uma igreja, um museu, mas também uma festa, uma dança, uma música, uma comida ou um jeito de fazer as coisas.',
        { tipo: 'lista', itens: [['⛪', 'Construções: igrejas, casarões, museus'], ['🎉', 'Festas e celebrações'], ['💃', 'Danças e músicas'], ['🍲', 'Comidas e receitas'], ['🧶', 'Saberes e modos de fazer']] }),
      C('Memória e identidade', 'Preservar o patrimônio é guardar a memória de um povo para as próximas gerações. É o que faz um grupo se reconhecer e se sentir parte de uma comunidade.',
        { tipo: 'cartaz', emoji: '🧠', linhas: ['Memória: lembrar o passado', 'Identidade: quem nós somos'] }),
      C('A família também tem patrimônio', 'Fotos antigas, cartas, a receita da avó e objetos guardados contam a história da nossa família. Eles também são fontes para conhecer o passado.',
        { tipo: 'lista', itens: [['📷', 'Fotos antigas'], ['✉️', 'Cartas e documentos'], ['🥧', 'Receitas da família'], ['🧸', 'Objetos guardados']] }),
    ],
  },
  'his-2': {
    titulo: 'Patrimônio material, imaterial e natural', paginas: 'História, Caps. 7 e 8',
    cenas: [
      C('Material ou imaterial?', 'O patrimônio material é aquilo que podemos tocar, como prédios e objetos. O imaterial não dá para pegar com a mão: são festas, danças, músicas, saberes e modos de fazer.',
        { tipo: 'compara', esq: { emoji: '🏰', titulo: 'Material (dá para tocar)', itens: ['Cristo Redentor (RJ)', 'Cidade de Ouro Preto (MG)', 'Pelourinho (BA)', 'Igrejas, museus, objetos'] },
          dir: { emoji: '🎭', titulo: 'Imaterial (saberes e festas)', itens: ['Frevo (PE)', 'Roda de capoeira', 'Samba de roda (BA)', 'Círio de Nazaré (PA)', 'Ofício das baianas de acarajé'] } }),
      C('Patrimônio natural', 'Existe também o patrimônio natural: lugares da natureza muito importantes, como as Cataratas do Iguaçu e Fernando de Noronha.',
        { tipo: 'lista', itens: [['💦', 'Cataratas do Iguaçu (PR)'], ['🏝️', 'Fernando de Noronha (PE)'], ['🌳', 'Florestas e parques protegidos']] }),
      C('Cada um no seu lugar', 'Vamos lembrar onde ficam alguns patrimônios: o Círio de Nazaré, no Pará; o frevo, em Pernambuco; Ouro Preto, em Minas Gerais; o Cristo Redentor, no Rio de Janeiro; e o Pelourinho, na Bahia.',
        { tipo: 'lista', itens: [['🕯️', 'Círio de Nazaré → Pará'], ['☂️', 'Frevo → Pernambuco'], ['⛪', 'Ouro Preto → Minas Gerais'], ['🗿', 'Cristo Redentor → Rio de Janeiro'], ['🏘️', 'Pelourinho → Bahia']] }),
    ],
  },
  'his-3': {
    titulo: 'Proteger e preservar', paginas: 'História, Caps. 7 e 8',
    cenas: [
      C('Quem cuida?', 'No Brasil, quem protege o patrimônio é o IPHAN, o Instituto do Patrimônio Histórico e Artístico Nacional. Mas cuidar do patrimônio é dever de todos nós.',
        { tipo: 'cartaz', emoji: '🛡️', linhas: ['IPHAN', 'Instituto do Patrimônio Histórico e Artístico Nacional'] }),
      C('Tombamento e registro', 'Os bens materiais são tombados: ficam protegidos por lei e não podem ser destruídos. Os bens imateriais, como festas e saberes, são registrados.',
        { tipo: 'compara', esq: { emoji: '🏛️', titulo: 'Tombamento', itens: ['Para bens materiais', 'Prédios, cidades, objetos', 'Não podem ser destruídos'] },
          dir: { emoji: '📜', titulo: 'Registro', itens: ['Para bens imateriais', 'Festas, danças, saberes', 'Ajuda a manter a tradição viva'] } }),
      C('Patrimônio da humanidade', 'A UNESCO reconhece patrimônios importantes para o mundo todo, como o centro histórico de Ouro Preto. Eles pertencem a todos os povos.',
        { tipo: 'cartaz', emoji: '🌍', linhas: ['UNESCO', 'Patrimônio da humanidade'] }),
      C('E eu, o que posso fazer?', 'Visitar e respeitar os lugares históricos, não pichar nem sujar, e conhecer e participar das tradições da nossa região.',
        { tipo: 'lista', itens: [['👣', 'Visitar e respeitar'], ['🚫', 'Não pichar, não jogar lixo'], ['🎶', 'Participar das tradições'], ['🗣️', 'Contar essas histórias para outras pessoas']] }),
    ],
  },

  // ======================= CIÊNCIAS =======================
  'cie-1': {
    titulo: 'Rotação da Terra e a contagem do dia', paginas: 'Ciências, Cap. 7 · págs. 04 a 22',
    cenas: [
      C('A Terra gira', 'A Terra gira em torno de si mesma, como um pião. Esse movimento se chama rotação e dura cerca de vinte e quatro horas: um dia.',
        { tipo: 'astro', modo: 'rotacao' }),
      C('Dia e noite', 'O lado da Terra virado para o Sol fica iluminado: é dia. O outro lado fica no escuro: é noite. Por isso, quando é dia no Brasil, pode ser noite no Japão.',
        { tipo: 'lista', itens: [['☀️', 'Lado virado para o Sol → dia'], ['🌙', 'Lado contrário → noite'], ['🕛', 'Uma volta completa ≈ 24 horas']] }),
      C('O Sol nasce no leste', 'O Sol parece nascer sempre do lado leste e se pôr no oeste. Mas quem se mexe é a Terra, que gira de oeste para leste.',
        { tipo: 'cartaz', emoji: '🌅', linhas: ['O Sol parece se mover…', '…mas quem gira é a Terra!'] }),
      C('As sombras mudam', 'Durante o dia, as sombras mudam de tamanho e de posição. Ao meio-dia, com o Sol bem alto, a sombra fica curtinha. Os relógios de sol usavam essas sombras para marcar as horas.',
        { tipo: 'lista', itens: [['🌄', 'Manhã: sombra comprida'], ['🕛', 'Meio-dia: sombra curta'], ['🌇', 'Fim da tarde: sombra comprida de novo']] }),
    ],
  },
  'cie-2': {
    titulo: 'Translação da Terra e a contagem do ano', paginas: 'Ciências, Cap. 7',
    cenas: [
      C('Uma volta ao redor do Sol', 'Além de girar em torno de si, a Terra dá voltas ao redor do Sol. Esse movimento é a translação, e cada volta leva cerca de trezentos e sessenta e cinco dias e seis horas: um ano.',
        { tipo: 'astro', modo: 'orbita' }),
      C('O ano bissexto', 'Todo ano sobram seis horas. Em quatro anos, seis vezes quatro dá vinte e quatro horas, um dia inteiro! Esse dia a mais vai para fevereiro, no dia vinte e nove. É o ano bissexto, com trezentos e sessenta e seis dias.',
        { tipo: 'lista', itens: [['⏱️', 'Sobram 6 horas por ano'], ['✖️', '6 h × 4 anos = 24 h = 1 dia'], ['📅', '29 de fevereiro → ano bissexto (366 dias)']] }),
      C('As estações do ano', 'As estações acontecem por causa da translação e da inclinação do eixo da Terra. Por isso, quando é verão no Brasil, é inverno nos Estados Unidos.',
        { tipo: 'lista', itens: [['🌸', 'Primavera'], ['☀️', 'Verão'], ['🍂', 'Outono'], ['❄️', 'Inverno'], ['🧭', 'Causa: translação + eixo inclinado']] }),
    ],
  },
  'cie-3': {
    titulo: 'A Lua, suas fases e a contagem do mês', paginas: 'Ciências, Cap. 7',
    cenas: [
      C('O satélite da Terra', 'A Lua é o satélite natural da Terra. Ela não tem luz própria: o brilho que vemos é a luz do Sol refletida nela.',
        { tipo: 'cartaz', emoji: '🌕', linhas: ['Satélite natural da Terra', 'Reflete a luz do Sol'] }),
      C('As fases da Lua', 'Enquanto a Lua gira ao redor da Terra, vemos partes diferentes da sua face iluminada. As quatro fases principais são: nova, crescente, cheia e minguante.',
        { tipo: 'astro', modo: 'fases' }),
      C('A Lua e o mês', 'Cada fase dura mais ou menos uma semana, então o ciclo completo leva umas quatro semanas. Foi observando a Lua que os povos antigos criaram a ideia de mês.',
        { tipo: 'cartaz', emoji: '📆', linhas: ['Cada fase ≈ 7 dias · ciclo ≈ 4 semanas', '→ a ideia de MÊS'] }),
      C('A influência da Lua', 'A Lua influencia as marés, que é a subida e a descida do nível do mar. E quando a Lua tampa o Sol, acontece um eclipse solar. Quando a sombra da Terra cobre a Lua, é um eclipse lunar.',
        { tipo: 'lista', itens: [['🌊', 'Marés: o mar sobe e desce'], ['🌑☀️', 'Eclipse solar: a Lua tampa o Sol'], ['🌍🌕', 'Eclipse lunar: a sombra da Terra cobre a Lua']] }),
    ],
  },
  'cie-4': {
    titulo: 'O que posso ver no céu?', paginas: 'Ciências, Cap. 8 · págs. 24 a 38',
    cenas: [
      C('Estrelas e planetas', 'As estrelas têm luz própria, como o Sol, que é uma estrela. Os planetas não têm luz própria: refletem a luz de uma estrela. Vênus, por exemplo, é chamado de Estrela-d’Alva, mas é um planeta!',
        { tipo: 'compara', esq: { emoji: '⭐', titulo: 'Estrela', itens: ['Tem luz própria', 'O Sol é uma estrela'] }, dir: { emoji: '🪐', titulo: 'Planeta', itens: ['Reflete a luz de uma estrela', 'A Terra é o 3º planeta a partir do Sol'] } }),
      C('Constelações', 'Constelações são grupos de estrelas que, ligadas por linhas imaginárias, formam desenhos no céu. O Cruzeiro do Sul aparece na bandeira do Brasil e ajuda a achar o sul.',
        { tipo: 'cartaz', emoji: '✨', linhas: ['Constelação = desenho com estrelas', 'Cruzeiro do Sul → aponta o sul'] }),
      C('Outros corpos do céu', 'Cometas são feitos de gelo e poeira e formam uma cauda perto do Sol. As estrelas cadentes são meteoros, pedacinhos de rocha queimando na atmosfera. E os satélites artificiais foram construídos pelas pessoas.',
        { tipo: 'lista', itens: [['☄️', 'Cometa: gelo e poeira, com cauda'], ['🌠', 'Meteoro: a "estrela cadente"'], ['🛰️', 'Satélite artificial: feito pelo ser humano'], ['🌌', 'Via Láctea: a nossa galáxia']] }),
      C('Por que vemos menos estrelas na cidade?', 'Nas cidades grandes, as luzes e a poluição do ar atrapalham. Para observar melhor, usamos o telescópio.',
        { tipo: 'cartaz', emoji: '🔭', linhas: ['Luzes da cidade atrapalham', 'Telescópio: ver longe e com detalhes'] }),
    ],
  },
  'cie-5': {
    titulo: 'A astronomia na história e o céu de cada cultura', paginas: 'Ciências, Cap. 8',
    cenas: [
      C('Para que observar o céu?', 'Os povos antigos observavam o céu para marcar o tempo, saber a hora de plantar e colher e se orientar nas viagens pelo mar. Os primeiros calendários vieram do Sol e da Lua.',
        { tipo: 'lista', itens: [['📅', 'Marcar o tempo (calendários)'], ['🌱', 'Saber a época de plantar e colher'], ['⛵', 'Se orientar no mar']] }),
      C('Quem está no centro?', 'Antigamente se acreditava que a Terra ficava parada no centro e tudo girava ao seu redor: era o geocentrismo. Copérnico defendeu que o Sol fica no centro: o heliocentrismo. Galileu usou o telescópio e viu as luas de Júpiter.',
        { tipo: 'compara', esq: { emoji: '🌍', titulo: 'Geocentrismo', itens: ['Terra no centro', 'Ideia antiga'] }, dir: { emoji: '☀️', titulo: 'Heliocentrismo', itens: ['Sol no centro', 'Copérnico', 'Galileu e o telescópio'] } }),
      C('O céu de cada cultura', 'Cada povo enxerga figuras diferentes nas mesmas estrelas. Os povos indígenas tupi-guarani veem a constelação da Ema e usam o céu para saber a época de plantar e pescar. Os egípcios observavam a estrela Sírius para prever as cheias do rio Nilo.',
        { tipo: 'lista', itens: [['🪶', 'Tupi-guarani: constelação da Ema'], ['🐪', 'Egípcios: Sírius e as cheias do Nilo'], ['🔭', 'Hoje: telescópios espaciais (Hubble, James Webb)']] }),
    ],
  },

  // ======================= PORTUGUÊS =======================
  'por-1': {
    titulo: 'Leitura, sentido figurado e cartum', paginas: 'Português, Caps. 10, 11 e 12',
    cenas: [
      C('Sentido literal e figurado', 'No sentido literal, a palavra quer dizer exatamente o que ela é. No sentido figurado, ela ganha outro significado. "Estou morrendo de fome" não quer dizer que a pessoa vai morrer: quer dizer que está com muita fome!',
        { tipo: 'compara', esq: { emoji: '📏', titulo: 'Literal', itens: ['O gato subiu no telhado.', 'O anel de ouro é caro.'] }, dir: { emoji: '🎨', titulo: 'Figurado', itens: ['Ela tem um coração de ouro.', 'Choveu canivetes!', 'Pisar em ovos.'] } }),
      C('Expressões do dia a dia', 'Muitas expressões usam o sentido figurado. Ser uma pedra no sapato é incomodar. Ficar de cabelo em pé é ficar assustado. Pisar em ovos é agir com muito cuidado.',
        { tipo: 'lista', itens: [['🪨', 'Pedra no sapato → incomoda'], ['😱', 'Cabelo em pé → assustado'], ['🥚', 'Pisar em ovos → muito cuidado'], ['🌧️', 'Choveu canivetes → chuva forte']] }),
      C('O cartum', 'O cartum é um desenho de humor, quase sempre em um quadro só, que faz rir ou critica situações do dia a dia. Diferente da charge, ele não depende de uma notícia específica.',
        { tipo: 'cartaz', emoji: '🖼️', linhas: ['Cartum = humor em imagem', 'Pouco texto, tema geral'] }),
      C('Como interpretar um texto', 'Para entender um texto: leia com atenção, procure as pistas, pense no que o personagem sente e por que ele agiu daquele jeito.',
        { tipo: 'lista', itens: [['👀', 'Leia com atenção'], ['🔎', 'Procure pistas no texto'], ['💭', 'O que o personagem sente?'], ['❓', 'Por que aconteceu?']] }),
    ],
  },
  'por-2': {
    titulo: 'Conjunções', paginas: 'Português, Caps. 10 a 12',
    cenas: [
      C('O que é conjunção?', 'Conjunção é a palavra que liga outras palavras ou orações. Cada conjunção dá um sentido diferente à frase.',
        { tipo: 'cartaz', emoji: '🔗', linhas: ['Conjunção = palavra que LIGA', 'Estudei, MAS esqueci o caderno.'] }),
      C('Os sentidos das conjunções', 'E indica adição. Mas e porém indicam oposição. Porque e pois indicam causa. Ou indica alternativa. Portanto indica conclusão. E quando indica tempo.',
        { tipo: 'lista', itens: [['➕', 'e → adição'], ['↔️', 'mas, porém → oposição'], ['❓', 'porque, pois → causa'], ['🔀', 'ou → alternativa'], ['✅', 'portanto → conclusão'], ['⏰', 'quando → tempo']] }),
    ],
  },
  'por-3': {
    titulo: 'Concordância nominal', paginas: 'Português, Caps. 10 a 12',
    cenas: [
      C('Combinar as palavras', 'Na concordância nominal, o artigo, o adjetivo e o numeral combinam com o substantivo: no gênero, masculino ou feminino, e no número, singular ou plural.',
        { tipo: 'lista', itens: [['👧', 'A menina cansada'], ['👧👧', 'As meninas cansadas'], ['🐱', 'O gato pequeno'], ['🐱🐱', 'Os gatos pequenos']] }),
      C('Cuidado com os erros', '"Meus primo são legais" está errado. O certo é "meus primos são legais", porque meus e primos estão no plural.',
        { tipo: 'compara', esq: { emoji: '❌', titulo: 'Errado', itens: ['Meus primo', 'A bola vermelhas'] }, dir: { emoji: '✅', titulo: 'Certo', itens: ['Meus primos', 'A bola vermelha'] } }),
    ],
  },
  'por-4': {
    titulo: 'Verbo no imperativo', paginas: 'Português, Caps. 10 a 12',
    cenas: [
      C('Dar ordens, pedidos e conselhos', 'O modo imperativo é usado para dar ordens, fazer pedidos, dar conselhos e instruções. Aparece muito em receitas, manuais e placas.',
        { tipo: 'lista', itens: [['🍰', 'Receita: Misture os ovos.'], ['🧽', 'Conselho: Escove os dentes.'], ['🙏', 'Pedido: Feche a porta, por favor.']] }),
      C('Afirmativo e negativo', 'No imperativo negativo, colocamos o "não" antes do verbo: não corra, não pise na grama, não jogue lixo no chão.',
        { tipo: 'compara', esq: { emoji: '✅', titulo: 'Afirmativo', itens: ['Guarde a mochila.', 'Atravesse na faixa.'] }, dir: { emoji: '🚫', titulo: 'Negativo', itens: ['Não corra no corredor.', 'Não jogue lixo no chão.'] } }),
    ],
  },
  'por-5': {
    titulo: 'Aumentativo e diminutivo', paginas: 'Português, Caps. 10 a 12',
    cenas: [
      C('Grande e pequeno', 'O aumentativo indica algo grande, e o diminutivo, algo pequeno. Casa vira casarão e casinha. Boca vira bocarra e boquinha.',
        { tipo: 'lista', itens: [['🏠', 'casa → casarão / casinha'], ['👄', 'boca → bocarra / boquinha'], ['🧱', 'muro → muralha / murinho'], ['🐕', 'cão → canzarrão / cãozinho'], ['🍞', 'pão → pãozinho']] }),
      C('Não é só tamanho!', 'O aumentativo e o diminutivo também mostram sentimentos: carinho, como em "meu filhinho"; desprezo, como em "que filminho chato"; ou admiração, como em "que golaço!".',
        { tipo: 'lista', itens: [['💗', 'Carinho: meu filhinho'], ['😒', 'Desprezo: que filminho chato'], ['🤩', 'Admiração: que golaço!']] }),
    ],
  },
  'por-6': {
    titulo: 'Acentuação do I e do U', paginas: 'Português, Caps. 10 a 12 · regra especial',
    cenas: [
      C('A regra', 'O i e o u levam acento quando são a sílaba mais forte, formam hiato e ficam sozinhos na sílaba, ou acompanhados de s. Veja: sa-ú-de, ba-ú, sa-í-da, pa-ís.',
        { tipo: 'lista', itens: [['✅', 'sa-Ú-de'], ['✅', 'ba-Ú'], ['✅', 'sa-Í-da'], ['✅', 'pa-ÍS']] }),
      C('Quando NÃO acentua', 'Não tem acento quando vem antes de NH, como em rainha, ou quando o i ou o u dividem a sílaba com outra letra, como em ruim, juiz e raiz.',
        { tipo: 'compara', esq: { emoji: '✅', titulo: 'Com acento', itens: ['juíza (ju-í-za)', 'raízes (ra-í-zes)', 'país (nação)'] }, dir: { emoji: '🚫', titulo: 'Sem acento', itens: ['juiz (ju-iz)', 'raiz (ra-iz)', 'rainha (antes de NH)', 'pais (pai e mãe)'] } }),
    ],
  },
  'por-7': {
    titulo: 'G ou J?', paginas: 'Português, Caps. 10 a 12 · ortografia',
    cenas: [
      C('Com G', 'Escrevemos com G as palavras terminadas em agem, igem e ugem, como garagem, viagem e ferrugem, e as terminadas em ágio, égio, ígio, ógio e úgio, como relógio e colégio.',
        { tipo: 'lista', itens: [['🚗', 'garagem, viagem (o passeio)'], ['🦠', 'ferrugem, vertigem'], ['⏰', 'relógio, colégio, prestígio']] }),
      C('Com J', 'Escrevemos com J as palavras de origem indígena ou africana, como jiboia, pajé e canjica, as palavras derivadas de outras com J, como laranjeira e lojista, e as formas do verbo viajar: que eles viajem.',
        { tipo: 'lista', itens: [['🐍', 'jiboia, pajé, canjica'], ['🍊', 'laranja → laranjeira'], ['🏪', 'loja → lojista'], ['✈️', 'que eles viajem (verbo)']] }),
      C('Viagem ou viajem?', 'Viagem com G é o substantivo, o passeio: fiz uma viagem. Viajem com J é o verbo: espero que eles viajem amanhã.',
        { tipo: 'compara', esq: { emoji: '🧳', titulo: 'viaGem (substantivo)', itens: ['Fiz uma viagem incrível.'] }, dir: { emoji: '🚌', titulo: 'viaJem (verbo)', itens: ['Espero que eles viajem.'] } }),
    ],
  },
  'por-8': {
    titulo: 'Produção textual: carta de Natal', paginas: 'Português, Caps. 10 a 12',
    cenas: [
      C('As partes da carta', 'Uma carta tem cinco partes: local e data, saudação, corpo do texto, despedida e assinatura.',
        { tipo: 'lista', itens: [['📍', 'Local e data: Rio de Janeiro, 20 de dezembro de 2026.'], ['👋', 'Saudação: Querido vovô,'], ['📝', 'Corpo: a mensagem, os desejos e as novidades'], ['🤗', 'Despedida: Um abraço apertado,'], ['✍️', 'Assinatura: João Marcelo']] }),
      C('Remetente e destinatário', 'Quem escreve a carta é o remetente. Para quem a carta é escrita é o destinatário.',
        { tipo: 'compara', esq: { emoji: '✍️', titulo: 'Remetente', itens: ['Quem ESCREVE'] }, dir: { emoji: '📬', titulo: 'Destinatário', itens: ['Quem RECEBE'] } }),
      C('Uma boa carta de Natal', 'Use uma linguagem carinhosa, deseje boas festas, agradeça e conte lembranças do ano. Capriche na letra e na pontuação!',
        { tipo: 'cartaz', emoji: '🎄', linhas: ['Carinho + desejos + agradecimentos', 'Capriche na escrita!'] }),
    ],
  },

  // ======================= GEOGRAFIA =======================
  'geo-1': {
    titulo: 'Fontes de energia', paginas: 'Geografia, Caps. 7 e 8 · livro págs. 4 a 34',
    cenas: [
      C('Renováveis e não renováveis', 'As fontes renováveis se renovam na natureza e não acabam facilmente: o Sol, o vento, a água dos rios e a biomassa. As não renováveis podem acabar, porque levam milhões de anos para se formar: o petróleo, o carvão e o gás natural.',
        { tipo: 'compara', esq: { emoji: '♻️', titulo: 'Renováveis', itens: ['☀️ Solar', '💨 Eólica (vento)', '💧 Hidrelétrica (rios)', '🌾 Biomassa (bagaço, lenha)'] }, dir: { emoji: '⛽', titulo: 'Não renováveis', itens: ['🛢️ Petróleo', '⚫ Carvão mineral', '🔥 Gás natural', '☢️ Nuclear (urânio)'] } }),
      C('Cada fonte usa uma coisa', 'Os painéis solares usam a luz do Sol. Os aerogeradores usam o vento. As hidrelétricas usam a força da água. E a gasolina e o diesel vêm do petróleo.',
        { tipo: 'lista', itens: [['☀️', 'Solar → luz do Sol'], ['💨', 'Eólica → vento'], ['💧', 'Hidrelétrica → água dos rios'], ['🌾', 'Etanol → cana-de-açúcar'], ['🛢️', 'Gasolina e diesel → petróleo']] }),
    ],
  },
  'geo-2': {
    titulo: 'Energia no Brasil e no dia a dia', paginas: 'Geografia, Caps. 7 e 8',
    cenas: [
      C('A energia do Brasil', 'A principal fonte de eletricidade do Brasil são as usinas hidrelétricas, como Itaipu, na fronteira com o Paraguai. O Nordeste tem muitos parques eólicos, por causa dos ventos fortes. E as usinas nucleares Angra 1 e 2 ficam no Rio de Janeiro.',
        { tipo: 'lista', itens: [['💧', 'Hidrelétricas: a maior parte da nossa energia'], ['🏗️', 'Itaipu: Brasil e Paraguai'], ['💨', 'Parques eólicos: Nordeste'], ['☢️', 'Angra 1 e 2: Rio de Janeiro']] }),
      C('Toda energia tem impacto', 'As hidrelétricas alagam grandes áreas e afetam florestas, animais e comunidades. A queima de petróleo e carvão polui o ar.',
        { tipo: 'cartaz', emoji: '🌳', linhas: ['Hidrelétrica → alaga áreas', 'Combustíveis fósseis → poluem o ar'] }),
      C('Economizar é importante', 'Apagar a luz ao sair do cômodo, desligar a TV e tomar banhos mais curtos economiza energia e ajuda o meio ambiente.',
        { tipo: 'lista', itens: [['💡', 'Apague a luz ao sair'], ['📺', 'Desligue o que não está usando'], ['🚿', 'Banhos mais curtos'], ['🧊', 'Não fique com a geladeira aberta']] }),
    ],
  },
  'geo-3': {
    titulo: 'Evolução dos meios de transporte', paginas: 'Geografia, Caps. 7 e 8',
    cenas: [
      C('Do passo ao avião', 'Antigamente as pessoas andavam a pé, a cavalo, de carroça e de canoa. Com a máquina a vapor vieram o trem e o barco a vapor. Depois o automóvel e, em seguida, o avião, com o brasileiro Santos Dumont e seu 14-Bis.',
        { tipo: 'lista', itens: [['🚶', 'A pé, a cavalo, carroça, canoa'], ['🚂', 'Trem a vapor'], ['🚗', 'Automóvel'], ['✈️', 'Avião (Santos Dumont, 14-Bis)']] }),
      C('Terrestre, aquático e aéreo', 'Os transportes podem ser terrestres, como ônibus e trem; aquáticos, como barco e navio; ou aéreos, como avião e helicóptero. No Brasil, as cargas viajam principalmente de caminhão.',
        { tipo: 'compara', esq: { emoji: '🚌', titulo: 'Terrestre', itens: ['Ônibus, carro, trem, metrô', 'Caminhão (principal p/ cargas)'] }, dir: { emoji: '🛳️', titulo: 'Aquático e aéreo', itens: ['Barco, navio', 'Avião, helicóptero'] } }),
      C('Vantagens e problemas', 'Os transportes encurtaram as distâncias, mas o excesso de carros causa congestionamentos e poluição. A bicicleta não polui e faz bem à saúde!',
        { tipo: 'cartaz', emoji: '🚲', linhas: ['+ rapidez e distâncias menores', '− trânsito e poluição'] }),
    ],
  },
  'geo-4': {
    titulo: 'Evolução dos meios de comunicação', paginas: 'Geografia, Caps. 7 e 8',
    cenas: [
      C('Da fumaça à internet', 'Os povos antigos usavam sinais de fumaça, tambores e mensageiros. Depois vieram a carta, o telégrafo com código Morse, o telefone, o rádio, a televisão e a internet.',
        { tipo: 'lista', itens: [['💨', 'Sinais de fumaça e tambores'], ['✉️', 'Carta'], ['📟', 'Telégrafo (código Morse)'], ['☎️', 'Telefone (Graham Bell, 1876)'], ['📻', 'Rádio: só som'], ['📺', 'TV: som e imagem (no Brasil em 1950)'], ['🌐', 'Internet e celular']] }),
      C('Meios de comunicação de massa', 'Rádio, TV e internet atingem muitas pessoas ao mesmo tempo. Por isso são chamados de meios de comunicação de massa. A imprensa, de Gutenberg, facilitou a produção de livros e jornais.',
        { tipo: 'cartaz', emoji: '📡', linhas: ['Comunicação de massa', 'Muitas pessoas ao mesmo tempo'] }),
      C('Internet com segurança', 'Na internet, não compartilhe seus dados pessoais nem sua senha, não aceite desconhecidos e confira se a notícia é verdadeira antes de acreditar.',
        { tipo: 'lista', itens: [['🔒', 'Não conte sua senha'], ['🙅', 'Não aceite desconhecidos'], ['🔎', 'Confira se a notícia é verdadeira']] }),
    ],
  },

  // ======================= INGLÊS =======================
  'ing-1': {
    titulo: 'Music & musical instruments', paginas: 'Inglês, Unidades 7 e 8',
    cenas: [
      C('Music!', 'Em inglês, música é music, canção é song e cantor é singer. Para tocar um instrumento, usamos o verbo play: I play the guitar, eu toco violão. Toque no alto-falante para ouvir a pronúncia.',
        { tipo: 'lista', itens: [['🎵', 'music = música', 'music'], ['🎤', 'song = canção', 'song'], ['🧑‍🎤', 'singer = cantor', 'singer'], ['🎸', 'I play the guitar = Eu toco violão', 'I play the guitar']] }),
      C('Musical instruments', 'Agora os instrumentos: guitar é violão ou guitarra, drums é bateria, piano é piano, violin é violino, flute é flauta, trumpet é trompete e keyboard é teclado.',
        { tipo: 'lista', itens: [['🎸', 'guitar = violão / guitarra', 'guitar'], ['🥁', 'drums = bateria', 'drums'], ['🎹', 'piano / keyboard = piano / teclado', 'keyboard'], ['🎻', 'violin = violino', 'violin'], ['🪈', 'flute = flauta', 'flute'], ['🎺', 'trumpet = trompete', 'trumpet'], ['🎷', 'saxophone = saxofone', 'saxophone']] }),
    ],
  },
  'ing-2': {
    titulo: 'Music genres', paginas: 'Inglês, Unidades 7 e 8',
    cenas: [
      C('Gêneros musicais', 'Music genres são os gêneros musicais: pop, rock, jazz, samba, reggae, country e classical music, a música clássica.',
        { tipo: 'lista', itens: [['🎤', 'pop (popular music)', 'pop music'], ['🤘', 'rock', 'rock'], ['🎷', 'jazz', 'jazz'], ['🥁', 'samba (Brasil)', 'samba'], ['🇯🇲', 'reggae (Jamaica)', 'reggae'], ['🤠', 'country (Estados Unidos)', 'country'], ['🎻', 'classical music = música clássica', 'classical music']] }),
      C('Falando do que gostamos', 'Para perguntar o tipo de música que alguém gosta, dizemos: What kind of music do you like? E respondemos: I like pop music. Para dizer que não gosta: I don’t like rock.',
        { tipo: 'lista', itens: [['❓', 'What kind of music do you like?', 'What kind of music do you like?'], ['👍', 'I like pop music.', 'I like pop music'], ['👎', 'I don’t like rock.', "I don't like rock"], ['🎧', 'listen = ouvir · sing = cantar · dance = dançar', 'listen, sing, dance']] }),
    ],
  },
  'ing-3': {
    titulo: 'Celebrations & holidays', paginas: 'Inglês, Unidades 7 e 8',
    cenas: [
      C('Datas comemorativas', 'Celebrations são as datas comemorativas e holidays são os feriados. Vamos conhecer as principais em inglês.',
        { tipo: 'lista', itens: [['🎄', 'Christmas = Natal (December 25th)', 'Christmas'], ['🐰', 'Easter = Páscoa', 'Easter'], ['🎆', "New Year's Eve = Réveillon", "New Year's Eve"], ['🎭', 'Carnival = Carnaval', 'Carnival'], ['🎃', 'Halloween (October 31st)', 'Halloween'], ['🦃', 'Thanksgiving = Ação de Graças', 'Thanksgiving']] }),
      C('Dias especiais', "Mother's Day é o Dia das Mães, Father's Day é o Dia dos Pais, Children's Day é o Dia das Crianças, e birthday é aniversário.",
        { tipo: 'lista', itens: [['👩', "Mother's Day = Dia das Mães", "Mother's Day"], ['👨', "Father's Day = Dia dos Pais", "Father's Day"], ['🧒', "Children's Day = Dia das Crianças", "Children's Day"], ['🎂', 'Birthday = aniversário', 'Birthday']] }),
      C('Desejando felicidades', 'Para desejar Feliz Natal, dizemos Merry Christmas. Feliz Aniversário é Happy Birthday. E Feliz Ano-Novo é Happy New Year.',
        { tipo: 'lista', itens: [['🎄', 'Merry Christmas!', 'Merry Christmas'], ['🎂', 'Happy Birthday!', 'Happy Birthday'], ['🥂', 'Happy New Year!', 'Happy New Year']] }),
    ],
  },
};
