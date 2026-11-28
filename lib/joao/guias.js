// Guias (📖) lidos antes de cada unidade — resumo com as nossas palavras do que o livro ensina.
// Blocos: { h: título, p: [parágrafos], ex: [linhas de exemplo], dica: texto }

export const GUIAS = {
  'mat-1': {
    titulo: 'Multiplicação de números decimais', paginas: 'Livro págs. 13 a 18',
    blocos: [
      { h: 'Para que serve?', p: ['No livro, a multiplicação de decimais aparece para calcular o peso: peso = massa × 9,8 (a gravidade da Terra). Também usamos para preços, medidas e quantidades.'] },
      { h: 'Jeito 1: pelo quadro de ordens', p: ['Separamos o número em ordens e multiplicamos cada parte. Exemplo do livro: 9,8 × 27.'],
        ex: ['7 × 8 décimos = 56 décimos = 5,6', '7 × 9 unidades = 63', '20 × 8 décimos = 160 décimos = 16,0', '20 × 9 unidades = 180', 'Somando: 5,6 + 63 + 16 + 180 = 264,6'] },
      { h: 'Jeito 2: o algoritmo (o mais rápido)', p: ['1) Arme um número embaixo do outro, alinhando pela DIREITA (não precisa alinhar a vírgula).', '2) Multiplique como se não houvesse vírgula.', '3) Conte quantos algarismos há depois da vírgula nos dois fatores, somando.', '4) No resultado, deixe essa mesma quantidade de algarismos depois da vírgula, contando da direita.'],
        ex: ['56 × 9,8 → 56 × 98 = 5488', '9,8 tem 1 casa decimal → 548,8'] },
      { h: 'Atenção!', p: ['Se os DOIS fatores têm vírgula, as casas se somam: 11,15 tem 2 casas, 2,5 × 1,5 tem 1 + 1 = 2 casas.'], ex: ['2,5 × 1,5 → 25 × 15 = 375 → 3,75'] },
      { h: 'Nos problemas do livro', p: ['À vista × a prazo: a prazo = número de parcelas × valor da parcela. A diferença é a prazo − à vista.', 'Converter unidades: 1 kg = 1.000 g (750 g = 0,75 kg) · 1 L = 1.000 mL (350 mL = 0,35 L).', 'Perímetro = soma de todos os lados. Área do retângulo = comprimento × largura.'] },
    ],
  },
  'mat-2': {
    titulo: 'Multiplicar por 10, 100 e 1.000', paginas: 'Livro págs. 21 a 24',
    blocos: [
      { h: 'O que o livro mostra', p: ['Quando multiplicamos por 10, cada algarismo é "empurrado" UMA ordem para a esquerda no quadro de ordens. A vírgula fica parada entre as unidades e os décimos.'],
        ex: ['23,64 = 2 dezenas + 3 unidades + 6 décimos + 4 centésimos', '× 10 = 236,4 = 2 centenas + 3 dezenas + 6 unidades + 4 décimos'] },
      { h: 'O atalho', p: ['É a mesma coisa que a vírgula andar para a DIREITA: uma casa para cada zero.'], ex: ['× 10 → 1 casa: 3,54 × 10 = 35,4', '× 100 → 2 casas: 37,965 × 100 = 3.796,5', '× 1.000 → 3 casas: 1,435 × 1.000 = 1.435'] },
      { h: 'Faltou algarismo? Complete com zero', ex: ['83,1 × 100 = 8.310', '1,6 × 1.000 = 1.600', '0,05 × 100 = 5'] },
      { dica: 'Multiplicar faz o número ficar MAIOR. Se o resultado ficou menor, a vírgula andou para o lado errado!' },
    ],
  },
  'mat-3': {
    titulo: 'Divisão', paginas: 'Livro págs. 25 a 35',
    blocos: [
      { h: 'Antes de dividir: estime', p: ['Olhe a primeira ordem e veja se dá para dividir. Ex.: 874 ÷ 2 → 8 centenas ÷ 2 = 4 centenas, então o resultado tem 4 centenas (437).', 'Se a primeira ordem for menor que o divisor, o resultado não terá aquela ordem: 265 ÷ 13 não terá centenas (dá 20 e pouco).'] },
      { h: 'Dividindo por ordens (como no livro)', p: ['Exemplo: 395 carrinhos em 5 caixas.'],
        ex: ['3 centenas ÷ 5 → não dá: escrevemos 0 no quociente', '3 centenas = 30 dezenas, + 9 = 39 dezenas ÷ 5 = 7 (7 × 5 = 35), sobram 4', '4 dezenas = 40 unidades, + 5 = 45 unidades ÷ 5 = 9, sobra 0', 'Resposta: 79 carrinhos em cada caixa'] },
      { h: 'Cuidado com o zero no meio!', p: ['Se uma ordem não dá para dividir, escreva 0 no quociente e continue.'], ex: ['6.560 ÷ 8 = 820 (as unidades dão 0)', '2.115 ÷ 3 = 705 (as dezenas dão 0)'] },
      { h: 'Divisor com 2 ou 3 algarismos', p: ['Junte as primeiras ordens até formar um número em que o divisor caiba. Use a tabuada do divisor (por exemplo, 13 × 1, 13 × 2, …) para escolher o algarismo do quociente.'] },
      { h: 'Exata ou não exata? E a prova real', p: ['Divisão exata: resto 0. Não exata: sobra resto, que SEMPRE é menor que o divisor.', 'Para conferir: divisor × quociente + resto = dividendo.'], ex: ['26.495 ÷ 7 = 3.785 → 7 × 3.785 = 26.495 ✔', '875 ÷ 4 = 218, resto 3 → 4 × 218 + 3 = 875 ✔'] },
      { h: 'Nos problemas', p: ['"Igualmente", "cada um", "prestações iguais" → divisão.', 'Se sobrar resto, pense: o que fazer com ele? (Sobram lanches? Precisa de mais um ônibus?)', 'Dúzia = 12, meia dúzia = 6, 1 tonelada = 1.000 kg.'] },
    ],
  },
  'mat-4': {
    titulo: 'Divisão de números decimais', paginas: 'Livro págs. 54 a 60',
    blocos: [
      { h: 'Dividindo até o fim', p: ['Quando sobra resto nas unidades, trocamos por décimos, colocamos a VÍRGULA no quociente e continuamos.'],
        ex: ['46 ÷ 4: 4 dezenas ÷ 4 = 1; 6 unidades ÷ 4 = 1, sobram 2', '2 unidades = 20 décimos → vírgula no quociente → 20 ÷ 4 = 5', 'Resultado: 11,5 → em dinheiro, R$ 11,50'] },
      { h: 'Dividir por 10, 100 e 1.000', p: ['A vírgula anda para a ESQUERDA: 1 casa para ÷10, 2 para ÷100, 3 para ÷1.000. Complete com zeros quando faltar algarismo.'], ex: ['25,3 ÷ 10 = 2,53', '7,36 ÷ 100 = 0,0736', '9 ÷ 1.000 = 0,009'] },
      { h: 'Divisões equivalentes', p: ['Se multiplicarmos o dividendo E o divisor pelo mesmo número, o resultado NÃO muda.'], ex: ['6 ÷ 3 = 2 e 60 ÷ 30 = 2', '14 ÷ 2 = 7 e 28 ÷ 4 = 7'] },
      { h: 'Divisor com vírgula', p: ['Use a regra acima para deixar o divisor inteiro: multiplique os dois por 10, 100…'], ex: ['19,5 ÷ 1,5 → × 10 → 195 ÷ 15 = 13', '34,7 ÷ 0,52 → × 100 → 3.470 ÷ 52', '85 ÷ 2,5 → × 2 → 170 ÷ 5 = 34'] },
    ],
  },
  'mat-5': {
    titulo: 'Situações-problema', paginas: 'Livro págs. 13 a 35 e 54 a 60',
    blocos: [
      { h: 'Passo a passo', p: ['1) Leia tudo com calma e descubra O QUE a pergunta quer.', '2) Separe os números e as unidades (R$, kg, m, L).', '3) Escolha a(s) operação(ões).', '4) Arme e efetue no rascunho.', '5) Confira se a resposta faz sentido e escreva com a unidade.'] },
      { h: 'Pistas das operações', ex: ['"ao todo", "juntos", "a mais" → +', '"sobrou", "troco", "diferença", "falta" → −', '"cada um custa…", "vezes", "parcelas de" → ×', '"igualmente", "repartir", "cada um recebe" → ÷'] },
      { dica: 'Muitos problemas têm 2 contas! Ex.: troco = valor pago − (quantidade × preço).' },
    ],
  },
  'mat-6': {
    titulo: 'Arme e efetue', paginas: 'Revisão',
    blocos: [
      { h: 'Adição e subtração', p: ['Vírgula embaixo de vírgula. Complete com zeros as casas que faltam.'], ex: ['12,5 + 3,75 → 12,50 + 3,75 = 16,25'] },
      { h: 'Multiplicação', p: ['Alinhe pela direita, multiplique sem vírgula e depois conte as casas decimais.'] },
      { h: 'Divisão', p: ['Divida ordem por ordem. Se o divisor tiver vírgula, multiplique os dois termos por 10, 100… até ele ficar inteiro.'] },
    ],
  },
  'mat-l10': {
    titulo: 'Atividades do livro – Capítulo 10', paginas: 'Livro págs. 13 a 24 · Livro de Atividades págs. 81 a 84',
    blocos: [
      { p: ['Aqui estão as atividades das páginas que a professora indicou, com os mesmos números do livro. Use o rascunho para armar as contas!'] },
      { h: 'Lembre', ex: ['Peso = massa × 9,8', 'Multiplicação de decimais: conte as casas dos fatores', '× 10, × 100, × 1.000: vírgula para a direita'] },
    ],
  },
  'mat-l11': {
    titulo: 'Atividades do livro – Capítulo 11', paginas: 'Livro págs. 25 a 35 · Livro de Atividades págs. 85 a 87',
    blocos: [
      { p: ['Atividades de divisão das páginas indicadas: estimativas, divisão por ordens, problemas e prova real.'] },
      { h: 'Lembre', ex: ['Estime antes: quantas centenas/dezenas terá o resultado?', 'Ordem que não dá → 0 no quociente', 'Prova real: divisor × quociente + resto = dividendo'] },
    ],
  },
  'mat-l12': {
    titulo: 'Atividades do livro – Capítulo 12', paginas: 'Livro págs. 54 a 60 · Livro de Atividades págs. 93 a 95',
    blocos: [
      { p: ['Divisões que vão "até o fim" (com vírgula no quociente), divisões por 10, 100 e 1.000 e divisores com vírgula.'] },
      { h: 'Lembre', ex: ['Sobrou resto? Troque por décimos e coloque a vírgula', '÷ 10, ÷ 100, ÷ 1.000: vírgula para a esquerda', 'Divisor com vírgula: multiplique os dois termos por 10 ou 100'] },
    ],
  },
};
