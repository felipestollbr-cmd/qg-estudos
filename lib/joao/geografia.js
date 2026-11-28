import { mc, tf, pairs } from '../helpers';

export const g1 = [
  mc('Fonte de energia RENOVÁVEL é aquela que:', ['Se renova na natureza e não se esgota facilmente', 'Acaba rápido e não volta', 'Só existe no espaço', 'É sempre muito poluente']),
  mc('Qual destas é uma fonte RENOVÁVEL?', ['Energia solar', 'Petróleo', 'Carvão mineral', 'Gás natural']),
  mc('Qual destas é uma fonte NÃO renovável?', ['Petróleo', 'Vento (eólica)', 'Sol (solar)', 'Água dos rios (hidráulica)']),
  mc('A energia eólica é produzida pela força:', ['Do vento', 'Da água', 'Do Sol', 'Do carvão']),
  mc('Os painéis (placas) solares transformam em eletricidade:', ['A luz do Sol', 'A força do vento', 'A água dos rios', 'A lenha']),
  mc('A energia que vem de restos de plantas, bagaço de cana e lenha se chama:', ['Biomassa', 'Nuclear', 'Eólica', 'Solar']),
  mc('Gasolina e óleo diesel são obtidos a partir do:', ['Petróleo', 'Vento', 'Sol', 'Bagaço de cana']),
  mc('Por que petróleo, carvão e gás natural são NÃO renováveis?', ['Porque levam milhões de anos para se formar e podem acabar', 'Porque são caros', 'Porque não existem no Brasil', 'Porque só funcionam de dia']),
  tf('A queima de combustíveis como petróleo e carvão polui o ar.', true),
  pairs('Ligue a fonte de energia ao que ela usa', [
    ['Solar', 'Luz do Sol'], ['Eólica', 'Vento'], ['Hidrelétrica', 'Água dos rios'], ['Biomassa', 'Restos de plantas e lenha'], ['Nuclear', 'Urânio'],
  ]),
  mc('O etanol (álcool combustível), muito usado no Brasil, é produzido principalmente da:', ['Cana-de-açúcar', 'Areia', 'Carvão', 'Água do mar']),
  tf('A energia solar é renovável e não polui o ar enquanto produz eletricidade.', true),
];

export const g2 = [
  mc('Qual é a principal fonte de energia elétrica do Brasil?', ['Usinas hidrelétricas', 'Usinas nucleares', 'Carvão mineral', 'Energia das marés']),
  mc('Como funciona uma usina hidrelétrica?', ['A força da água dos rios gira turbinas que geram eletricidade', 'O Sol aquece a água e gera luz', 'O vento empurra a água', 'Queima-se carvão dentro do rio']),
  mc('Itaipu, uma das maiores hidrelétricas do mundo, fica no rio Paraná, na fronteira do Brasil com o:', ['Paraguai', 'Chile', 'Peru', 'Uruguai']),
  mc('As usinas nucleares do Brasil (Angra 1 e Angra 2) ficam em qual estado?', ['Rio de Janeiro', 'São Paulo', 'Bahia', 'Amazonas']),
  mc('Um impacto ambiental das grandes hidrelétricas é:', ['Alagar grandes áreas, afetando florestas, animais e comunidades', 'Acabar com o oxigênio do ar', 'Acabar com o vento', 'Esfriar o planeta']),
  mc('A região do Brasil com mais parques eólicos, por causa dos ventos fortes e constantes, é o:', ['Nordeste', 'Sul', 'Sudeste', 'Centro-Oeste']),
  mc('Qual atitude ajuda a economizar energia em casa?', ['Apagar a luz ao sair do cômodo', 'Deixar a TV ligada sem ninguém', 'Abrir a geladeira toda hora', 'Tomar banhos bem longos']),
  tf('Economizar energia ajuda o meio ambiente e diminui a conta de luz.', true),
  mc('Antes da eletricidade, as casas eram iluminadas com:', ['Velas, lampiões e lamparinas', 'Lâmpadas LED', 'Painéis solares', 'Celulares']),
  mc('No dia a dia, usamos energia para:', ['Iluminar, cozinhar, mover veículos e fazer máquinas funcionarem', 'Apenas assistir TV', 'Só nas fábricas', 'Nada']),
  tf('Os carros elétricos usam baterias carregadas com eletricidade em vez de gasolina.', true),
  mc('O conjunto de fontes de energia usadas por um país se chama:', ['Matriz energética', 'Tomada', 'Usina', 'Fiação']),
];

export const g3 = [
  mc('Antes dos veículos a motor, as pessoas se deslocavam por terra principalmente:', ['A pé, a cavalo e em carroças', 'De avião', 'De metrô', 'De carro elétrico']),
  mc('A invenção da máquina a vapor permitiu criar:', ['O trem (locomotiva a vapor) e o barco a vapor', 'O avião a jato', 'A bicicleta', 'O foguete']),
  mc('Qual brasileiro é famoso como pioneiro da aviação, com o 14-Bis?', ['Santos Dumont', 'Pedro Álvares Cabral', 'Dom Pedro II', 'Oswaldo Cruz']),
  mc('Qual meio de transporte é o mais rápido para viagens longas entre continentes?', ['Avião', 'Navio', 'Ônibus', 'Trem']),
  mc('O navio é um transporte:', ['Aquático', 'Aéreo', 'Terrestre', 'Espacial']),
  pairs('Ligue o transporte ao tipo', [['Ônibus', 'Terrestre'], ['Barco', 'Aquático'], ['Helicóptero', 'Aéreo']]),
  mc('Qual é o principal meio de transporte de cargas no Brasil?', ['Rodoviário (caminhões)', 'Ferroviário (trens)', 'Aéreo (aviões)', 'Bicicletas']),
  mc('O metrô é importante nas grandes cidades porque:', ['Leva muitas pessoas rapidamente, sem pegar trânsito', 'É o mais barato de construir', 'Voa sobre os prédios', 'Só funciona à noite']),
  tf('A evolução dos transportes diminuiu o tempo das viagens e aproximou lugares distantes.', true),
  mc('Um problema causado pelo excesso de carros nas cidades é:', ['Congestionamentos e poluição do ar', 'Mais árvores', 'Menos barulho', 'Ar mais limpo']),
  mc('Qual meio de transporte NÃO polui o ar e faz bem à saúde?', ['Bicicleta', 'Caminhão', 'Moto', 'Avião']),
  mc('Ordem do mais antigo para o mais recente:', ['Carroça → trem a vapor → automóvel → avião', 'Avião → carroça → trem → automóvel', 'Automóvel → carroça → avião → trem', 'Trem → avião → carroça → automóvel']),
  tf('Os povos indígenas usavam canoas para se deslocar pelos rios.', true),
];

export const g4 = [
  mc('Antes do telefone, uma forma comum de se comunicar à distância era:', ['A carta, levada pelo correio', 'O WhatsApp', 'O e-mail', 'A videochamada']),
  mc('O telégrafo enviava mensagens usando:', ['Sinais elétricos em código (código Morse)', 'Pombos', 'Fumaça', 'Satélites']),
  mc('Quem é conhecido por ter patenteado o telefone, em 1876?', ['Graham Bell', 'Santos Dumont', 'Thomas Edison', 'Albert Einstein']),
  mc('Qual meio de comunicação transmite som e imagem ao mesmo tempo e chegou ao Brasil em 1950?', ['Televisão', 'Rádio', 'Jornal', 'Telégrafo']),
  mc('O rádio transmite:', ['Apenas som', 'Som e imagem', 'Apenas texto escrito', 'Cheiros']),
  mc('A internet permitiu:', ['Comunicação instantânea com pessoas do mundo todo', 'Apenas enviar cartas em papel', 'Somente ouvir rádio', 'Nada de novo']),
  mc('Ordem do mais antigo para o mais recente:', ['Carta → telégrafo → telefone → televisão → internet', 'Internet → carta → telefone → TV', 'Telefone → carta → internet → telégrafo', 'TV → telégrafo → carta → internet']),
  mc('Meios de comunicação de MASSA são aqueles que:', ['Atingem muitas pessoas ao mesmo tempo, como TV, rádio e internet', 'Falam com uma pessoa só', 'São feitos de massa de pão', 'Funcionam só na escola']),
  tf('O celular reúne várias funções: telefone, câmera, internet e mensagens.', true),
  mc('Um cuidado importante ao usar a internet é:', ['Não compartilhar dados pessoais e conferir se a notícia é verdadeira', 'Aceitar qualquer pessoa desconhecida', 'Contar sua senha para os amigos', 'Acreditar em tudo o que lê']),
  mc('Povos antigos se comunicavam à distância usando:', ['Sinais de fumaça, tambores e mensageiros', 'Celulares', 'Rádio', 'Televisão']),
  tf('A invenção da imprensa (de Gutenberg) facilitou a produção de livros e jornais.', true),
  pairs('Ligue o meio de comunicação ao que ele transmite', [
    ['Rádio', 'Som'], ['Jornal impresso', 'Texto e imagens no papel'], ['Televisão', 'Som e imagem'], ['Telégrafo', 'Código Morse'],
  ]),
];
