import { mc, tf, pairs } from '../helpers';

export const h1 = [
  mc('O que é patrimônio cultural?', ['Bens, costumes e saberes importantes para a história e a identidade de um povo', 'Apenas prédios muito antigos', 'Somente objetos caros guardados em bancos', 'Tudo o que é novo numa cidade'],
    'Patrimônio cultural é tudo o que tem valor para a memória e a identidade de um grupo: construções, objetos, festas, saberes, músicas, comidas…'),
  mc('Por que preservamos os patrimônios culturais?', ['Para guardar a memória e a identidade de um povo para as próximas gerações', 'Para que ninguém possa visitá-los', 'Porque é proibido usá-los', 'Para vendê-los a outros países']),
  tf('Um patrimônio cultural pode ser uma festa, uma comida ou um jeito de fazer algo.', true, 'Sim! Esses são os patrimônios imateriais.'),
  mc('A palavra "patrimônio" está ligada à ideia de:', ['Herança, algo que passa de geração em geração', 'Dinheiro guardado no banco', 'Algo descartável', 'Uma lei de trânsito']),
  tf('Só existe patrimônio cultural nas cidades grandes.', false, 'Toda comunidade tem seu patrimônio: festas, receitas, igrejas, praças, histórias…'),
  mc('Fotos antigas, receitas da avó e objetos guardados pela família ajudam a:', ['Contar a história e preservar a memória da família', 'Esquecer o passado', 'Bagunçar a casa', 'Nada, não têm importância']),
  mc('O patrimônio ajuda a formar a identidade de um povo. Identidade é:', ['Aquilo que faz um grupo se reconhecer e se diferenciar dos outros', 'O número do documento de alguém', 'Uma regra da escola', 'A capital de um país']),
  tf('Monumentos, igrejas e museus antigos podem ser patrimônios culturais.', true),
  mc('Quem é responsável por cuidar dos patrimônios culturais?', ['O governo e também toda a população', 'Apenas os turistas', 'Ninguém', 'Somente os arqueólogos']),
  tf('Pichar um monumento histórico é uma forma de preservá-lo.', false, 'Pichar danifica o patrimônio. Preservar é cuidar e respeitar.'),
  mc('Os museus são importantes porque:', ['Guardam e expõem objetos que contam a história', 'Servem apenas para vender lembrancinhas', 'Escondem a história das pessoas', 'Só podem ser visitados por adultos']),
  mc('Uma carta antiga escrita por um bisavô pode ajudar a:', ['Conhecer como as pessoas viviam no passado', 'Prever o futuro', 'Saber a previsão do tempo', 'Nada, é só papel velho']),
];

export const h2 = [
  mc('O patrimônio MATERIAL é formado por:', ['Coisas concretas, que podemos tocar: prédios, objetos, cidades', 'Festas e danças', 'Saberes e modos de fazer', 'Músicas e lendas'],
    'Material = concreto, que dá para tocar.'),
  mc('O patrimônio IMATERIAL é formado por:', ['Saberes, festas, danças, músicas e modos de fazer', 'Igrejas e casarões', 'Estátuas e pontes', 'Museus e palácios'],
    'Imaterial = aquilo que não dá para pegar com a mão: celebrações, saberes, formas de expressão.'),
  mc('O Cristo Redentor, no Rio de Janeiro, é um patrimônio:', ['Material', 'Imaterial', 'Que não existe mais', 'Musical']),
  mc('O samba de roda do Recôncavo Baiano é um patrimônio:', ['Imaterial', 'Material', 'Arquitetônico', 'Mineral']),
  mc('A roda de capoeira é reconhecida como patrimônio:', ['Imaterial', 'Material', 'Arqueológico', 'Mineral']),
  mc('O frevo, dança e música de Pernambuco, é um exemplo de patrimônio:', ['Imaterial', 'Material', 'Natural', 'Arquitetônico']),
  mc('O ofício das baianas de acarajé é patrimônio imaterial. O que se preserva nesse caso?', ['O saber e o modo de fazer e vender o acarajé', 'Apenas o tabuleiro de madeira', 'O prédio onde elas moram', 'A panela usada']),
  mc('A cidade histórica de Ouro Preto (MG), com igrejas e casarões, é patrimônio:', ['Material', 'Imaterial', 'Musical', 'Que ninguém pode visitar']),
  tf('Uma receita tradicional passada de avó para neta pode ser considerada patrimônio imaterial.', true),
  tf('Um prédio antigo é um exemplo de patrimônio imaterial.', false, 'Prédio é concreto, dá para tocar: é patrimônio material.'),
  mc('Qual destes é patrimônio IMATERIAL?', ['O Círio de Nazaré, em Belém (PA)', 'O Pelourinho, em Salvador', 'O Theatro Municipal', 'Uma igreja antiga'], 'O Círio de Nazaré é uma festa religiosa, uma celebração: imaterial.'),
  mc('Qual destes é patrimônio MATERIAL?', ['O Pelourinho, centro histórico de Salvador', 'O jongo', 'A capoeira', 'O frevo']),
  mc('Além do cultural, existe o patrimônio NATURAL. Qual é um exemplo?', ['As Cataratas do Iguaçu', 'O samba', 'Uma igreja barroca', 'Um quadro famoso']),
  tf('Fernando de Noronha e as Cataratas do Iguaçu são exemplos de patrimônio natural.', true),
  pairs('Ligue cada patrimônio ao estado onde fica ou acontece', [
    ['Círio de Nazaré', 'Pará'], ['Frevo', 'Pernambuco'], ['Ouro Preto', 'Minas Gerais'], ['Cristo Redentor', 'Rio de Janeiro'], ['Pelourinho', 'Bahia'],
  ]),
];

export const h3 = [
  mc('O que é o IPHAN?', ['O órgão do governo federal que protege o patrimônio histórico e artístico do Brasil', 'Um tipo de museu', 'Uma festa popular', 'Um time de futebol']),
  mc('O que significa a sigla IPHAN?', ['Instituto do Patrimônio Histórico e Artístico Nacional', 'Instituto de Praias e Hotéis do Norte', 'Inspetoria de Prédios Habitacionais', 'Instituto de Pesquisa da História Animal']),
  mc('Quando um bem material é protegido por lei para não ser destruído nem descaracterizado, dizemos que ele foi:', ['Tombado', 'Vendido', 'Demolido', 'Esquecido']),
  mc('Para proteger um patrimônio IMATERIAL (como uma festa ou um saber), o IPHAN faz o:', ['Registro', 'Tombamento', 'Leilão', 'Demolição'], 'Bens materiais são tombados; bens imateriais são registrados.'),
  mc('Qual organização reconhece patrimônios da humanidade no mundo todo?', ['UNESCO', 'FIFA', 'NASA', 'Correios']),
  tf('Um prédio tombado pode ser derrubado pelo dono quando ele quiser.', false, 'O tombamento protege o bem: não pode ser destruído nem muito modificado.'),
  mc('Qual atitude ajuda a preservar o patrimônio?', ['Visitar, conhecer e respeitar os locais históricos', 'Jogar lixo em monumentos', 'Riscar paredes antigas', 'Levar pedaços de ruínas para casa']),
  tf('Conhecer e valorizar as festas e tradições da sua região também é preservar o patrimônio.', true),
  mc('Por que é importante que as tradições imateriais continuem sendo praticadas?', ['Porque, se ninguém mais praticar, elas podem desaparecer', 'Porque dão dinheiro só para o governo', 'Porque todos são obrigados por lei', 'Não é importante']),
  mc('Os patrimônios da humanidade reconhecidos pela UNESCO:', ['Pertencem a todos os povos, que devem ajudar a protegê-los', 'Pertencem só a quem mora perto', 'Podem ser vendidos pela UNESCO', 'Não pertencem a ninguém']),
  tf('Os arqueólogos estudam vestígios deixados por povos antigos, que também fazem parte do patrimônio.', true),
  mc('Qual destes é um patrimônio do Brasil reconhecido pela UNESCO?', ['O centro histórico de Ouro Preto', 'A Torre Eiffel', 'As pirâmides do Egito', 'O Coliseu']),
];
