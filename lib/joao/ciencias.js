import { mc, tf, pairs } from '../helpers';

export const c1 = [
  mc('O movimento de ROTAÇÃO é quando a Terra:', ['Gira em torno de si mesma', 'Gira em torno do Sol', 'Gira em torno da Lua', 'Fica parada']),
  mc('Quanto tempo a Terra leva para dar uma volta completa em torno de si mesma?', ['Cerca de 24 horas', '365 dias', '30 dias', '7 dias']),
  mc('O movimento de rotação é responsável por:', ['Os dias e as noites', 'As estações do ano', 'As fases da Lua', 'Os anos bissextos']),
  tf('Quando é dia no Brasil, pode ser noite no Japão, por causa da rotação.', true, 'Enquanto um lado da Terra está virado para o Sol (dia), o outro está no escuro (noite).'),
  mc('Por que o Sol parece "nascer" sempre do lado leste?', ['Porque a Terra gira de oeste para leste', 'Porque o Sol gira em torno da Terra', 'Porque a Lua empurra o Sol', 'Porque o leste é mais quente']),
  tf('O Sol se move ao redor da Terra, e é isso que forma o dia e a noite.', false, 'É a Terra que gira em torno de si mesma (rotação). O Sol só PARECE se mover.'),
  mc('A parte da Terra que está virada para o Sol está:', ['De dia', 'De noite', 'No inverno', 'Em eclipse']),
  mc('A linha imaginária em torno da qual a Terra gira chama-se:', ['Eixo de rotação (eixo terrestre)', 'Linha do Equador', 'Órbita', 'Meridiano']),
  mc('A contagem do DIA (24 horas) foi criada com base em:', ['Uma volta completa da Terra em torno de si mesma', 'Uma volta da Lua em torno da Terra', 'Uma volta da Terra em torno do Sol', 'A duração do inverno']),
  tf('Por causa da rotação, a sombra de um poste muda de tamanho e de posição ao longo do dia.', true),
  mc('Ao meio-dia, quando o Sol está bem alto no céu, a sombra de uma pessoa fica:', ['Bem curta', 'Bem comprida', 'Igual o dia todo', 'Azul']),
  mc('Antigamente, os relógios de sol marcavam as horas usando:', ['A sombra produzida pela luz do Sol', 'A luz da Lua', 'O barulho do vento', 'A água da chuva']),
];

export const c2 = [
  mc('TRANSLAÇÃO é o movimento que a Terra faz:', ['Ao redor do Sol', 'Em torno de si mesma', 'Ao redor da Lua', 'Para cima e para baixo']),
  mc('Quanto tempo dura uma volta completa da Terra ao redor do Sol?', ['Cerca de 365 dias e 6 horas', '24 horas', '29 dias e meio', '12 horas']),
  mc('O ano bissexto, com 366 dias, acontece a cada:', ['4 anos', '2 anos', '10 anos', '100 anos']),
  mc('Por que existe o ano bissexto?', ['Para juntar as 6 horas que sobram a cada ano (6 h × 4 = 24 h = 1 dia)', 'Porque a Terra fica mais lenta', 'Porque a Lua atrasa', 'Para ter mais feriados']),
  mc('No ano bissexto, o dia a mais fica em:', ['Fevereiro (dia 29)', 'Dezembro', 'Janeiro', 'Julho']),
  mc('As estações do ano acontecem por causa da translação e da:', ['Inclinação do eixo da Terra', 'Distância da Lua', 'Rotação da Lua', 'Quantidade de chuva']),
  pairs('Ligue o movimento ao que ele produz', [
    ['Rotação da Terra', 'Dias e noites'], ['Translação da Terra', 'O ano'], ['Lua girando ao redor da Terra', 'Fases da Lua (o mês)'], ['Inclinação do eixo + translação', 'Estações do ano'],
  ]),
  tf('O caminho que a Terra percorre em volta do Sol se chama órbita.', true),
  mc('Quais são as quatro estações do ano?', ['Primavera, verão, outono e inverno', 'Manhã, tarde, noite e madrugada', 'Nova, crescente, cheia e minguante', 'Norte, sul, leste e oeste']),
  tf('Quando é verão no Brasil (hemisfério sul), é inverno nos Estados Unidos (hemisfério norte).', true),
  mc('Enquanto faz a translação, a Terra também:', ['Continua girando em torno de si mesma (rotação)', 'Para de girar', 'Gira em volta da Lua', 'Fica sem luz']),
  tf('As estações acontecem porque, no verão, a Terra fica muito mais perto do Sol.', false, 'A principal causa é a INCLINAÇÃO do eixo da Terra, que faz cada hemisfério receber mais ou menos luz em cada época.'),
  mc('Em um ano, a Terra faz aproximadamente quantas rotações?', ['365', '24', '12', '30']),
];

export const c3 = [
  mc('A Lua é o ___ natural da Terra.', ['satélite', 'planeta', 'estrela', 'cometa']),
  tf('A Lua tem luz própria, assim como o Sol.', false, 'A Lua não tem luz própria: ela REFLETE a luz do Sol.'),
  mc('Por que conseguimos ver a Lua brilhando à noite?', ['Porque ela reflete a luz do Sol', 'Porque ela produz luz', 'Porque está pegando fogo', 'Por causa das luzes das cidades']),
  mc('Quais são as quatro fases principais da Lua?', ['Nova, crescente, cheia e minguante', 'Primavera, verão, outono e inverno', 'Manhã, tarde, noite e madrugada', 'Cheia, vazia, meia e inteira']),
  mc('Em qual fase a Lua quase não aparece no céu?', ['Lua nova', 'Lua cheia', 'Quarto crescente', 'Quarto minguante']),
  mc('Em qual fase vemos a Lua toda iluminada, como um círculo?', ['Lua cheia', 'Lua nova', 'Quarto crescente', 'Quarto minguante']),
  mc('Depois da lua nova, a parte iluminada vai AUMENTANDO. Essa fase é a:', ['Crescente', 'Minguante', 'Cheia', 'Nova']),
  mc('Depois da lua cheia, a parte iluminada vai DIMINUINDO. Essa fase é a:', ['Minguante', 'Crescente', 'Nova', 'Cheia']),
  mc('Um ciclo completo das fases da Lua dura cerca de:', ['Cerca de 4 semanas (cada fase dura uns 7 dias)', '24 horas', '365 dias', '2 dias']),
  mc('A ideia de "mês" surgiu da observação:', ['Das fases da Lua', 'Das estações do ano', 'Do dia e da noite', 'Das chuvas']),
  mc('A Lua influencia um fenômeno nos oceanos. Qual?', ['As marés (subida e descida do nível do mar)', 'A cor da água', 'O sal do mar', 'O tamanho dos peixes']),
  tf('Assim como a Terra, a Lua também faz movimentos de rotação e translação.', true),
  mc('Por que vemos sempre a mesma face da Lua?', ['Porque ela leva o mesmo tempo para girar em torno de si e em torno da Terra', 'Porque ela não gira', 'Porque o outro lado é invisível', 'Porque a Terra tampa o outro lado']),
  mc('Quando a Lua passa entre o Sol e a Terra e tampa o Sol, acontece um:', ['Eclipse solar', 'Eclipse lunar', 'Lua cheia', 'Arco-íris']),
  mc('Quando a sombra da Terra cobre a Lua, acontece um:', ['Eclipse lunar', 'Eclipse solar', 'Lua nova', 'Meteoro']),
  pairs('Ligue a fase da Lua à descrição', [
    ['Nova', 'Quase não aparece'], ['Crescente', 'Parte iluminada aumentando'], ['Cheia', 'Toda iluminada'], ['Minguante', 'Parte iluminada diminuindo'],
  ]),
  tf('As fases acontecem porque, enquanto a Lua gira ao redor da Terra, vemos partes diferentes da sua face iluminada pelo Sol.', true),
];

export const c4 = [
  mc('O Sol é:', ['Uma estrela', 'Um planeta', 'Um satélite', 'Um cometa']),
  mc('Qual a diferença entre estrela e planeta?', ['Estrelas têm luz própria; planetas refletem a luz de uma estrela', 'Planetas têm luz própria; estrelas não', 'Não há diferença', 'Estrelas são menores que a Lua']),
  mc('Um grupo de estrelas que, ligadas por linhas imaginárias, formam figuras no céu é chamado de:', ['Constelação', 'Galáxia', 'Órbita', 'Cometa']),
  mc('Qual constelação aparece na bandeira do Brasil e ajuda a encontrar o sul?', ['Cruzeiro do Sul', 'Órion', 'Ursa Maior', 'Escorpião']),
  mc('As "estrelas cadentes" são, na verdade:', ['Meteoros: pedaços de rocha que queimam ao entrar na atmosfera', 'Estrelas caindo', 'Aviões', 'Satélites explodindo']),
  mc('Corpo celeste feito de gelo e poeira que forma uma "cauda" brilhante quando passa perto do Sol:', ['Cometa', 'Planeta', 'Satélite', 'Estrela']),
  mc('Qual planeta pode ser visto a olho nu e é chamado de "Estrela-d\'Alva"?', ['Vênus', 'Netuno', 'Urano', 'Saturno']),
  tf('Todos os pontos brilhantes que vemos no céu à noite são estrelas.', false, 'Alguns são planetas (como Vênus e Júpiter) e até satélites artificiais.'),
  mc('Qual instrumento ajuda a ver objetos distantes do céu com mais detalhes?', ['Telescópio', 'Microscópio', 'Termômetro', 'Estetoscópio']),
  mc('A Terra é o ___ planeta a partir do Sol.', ['3º', '1º', '5º', '8º']),
  mc('Os planetas do Sistema Solar giram ao redor:', ['Do Sol', 'Da Terra', 'Da Lua', 'De Júpiter']),
  mc('Por que vemos menos estrelas no céu das grandes cidades?', ['Por causa das luzes da cidade e da poluição do ar', 'Porque as estrelas fogem das cidades', 'Porque as cidades ficam mais longe do céu', 'Porque as estrelas só aparecem no campo']),
  mc('Satélites artificiais, como os de TV e GPS, são:', ['Equipamentos construídos pelo ser humano que giram ao redor da Terra', 'Pedaços da Lua', 'Estrelas pequenas', 'Cometas']),
  mc('A Via Láctea é:', ['A galáxia onde fica o nosso Sistema Solar', 'Uma constelação', 'Um planeta', 'Um cometa']),
];

export const c5 = [
  mc('Para que os povos antigos observavam o céu?', ['Para marcar o tempo, saber a época de plantar e colher e se orientar', 'Só para passar o tempo', 'Para prever resultados de jogos', 'Eles não observavam o céu']),
  mc('Os navegantes antigos usavam as estrelas para:', ['Se orientar no mar e saber a direção', 'Pescar mais peixes', 'Fazer o barco andar mais rápido', 'Iluminar o barco']),
  mc('Os primeiros calendários foram criados a partir da observação:', ['Do Sol e da Lua', 'Dos rios', 'Das montanhas', 'Dos animais']),
  mc('A ideia de que a Terra fica parada no centro do Universo e tudo gira ao seu redor se chama:', ['Geocentrismo', 'Heliocentrismo', 'Rotação', 'Translação'], 'Geo = Terra. Geocentrismo = Terra no centro.'),
  mc('Nicolau Copérnico defendeu que o Sol fica no centro e a Terra gira ao seu redor. Essa ideia é o:', ['Heliocentrismo', 'Geocentrismo', 'Eclipse', 'Equinócio'], 'Hélio = Sol. Heliocentrismo = Sol no centro.'),
  mc('Galileu Galilei ficou famoso por:', ['Usar o telescópio para observar o céu e descobrir luas de Júpiter', 'Inventar o avião', 'Descobrir o Brasil', 'Criar a internet']),
  tf('Os povos indígenas do Brasil também observam o céu e têm suas próprias constelações.', true),
  mc('Para muitos povos indígenas, a observação do céu ajuda a:', ['Saber a época de plantar, colher, pescar e das chuvas', 'Saber o horário da novela', 'Escolher roupas da moda', 'Nada']),
  tf('Culturas diferentes podem enxergar figuras diferentes nas mesmas estrelas.', true, 'É por isso que se fala no "céu de cada cultura".'),
  mc('A constelação da Ema é conhecida por qual cultura?', ['Indígena (tupi-guarani)', 'Grega', 'Egípcia', 'Chinesa']),
  mc('Os egípcios antigos observavam a estrela Sírius para prever:', ['As cheias do rio Nilo', 'Os eclipses', 'As guerras', 'O nascimento dos faraós']),
  tf('Antigamente se acreditava que o Sol girava ao redor da Terra.', true),
  mc('Um exemplo de telescópio espacial usado hoje é o:', ['James Webb (ou o Hubble)', 'Titanic', 'Concorde', 'Big Ben']),
  pairs('Ligue cada nome à sua ideia ou descoberta', [
    ['Geocentrismo', 'Terra no centro'], ['Heliocentrismo', 'Sol no centro'], ['Galileu', 'Telescópio e luas de Júpiter'], ['Cruzeiro do Sul', 'Ajuda a achar o sul'],
  ]),
];
