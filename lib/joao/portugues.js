import { mc, tf, inp, pairs } from '../helpers';

export const p1 = [
  mc('Na frase "Meu irmão é uma pedra no meu sapato", a expressão quer dizer que o irmão:', ['Incomoda, causa problemas', 'É feito de pedra', 'Mora dentro do sapato', 'É muito pequeno'], 'É sentido figurado: a expressão não quer dizer exatamente o que as palavras dizem.'),
  mc('Qual frase está em sentido FIGURADO?', ['Ela tem um coração de ouro.', 'O anel de ouro é caro.', 'Comprei pão na padaria.', 'O cachorro latiu alto.'], '"Coração de ouro" = pessoa muito bondosa.'),
  mc('Qual frase está em sentido LITERAL (o significado real das palavras)?', ['O gato subiu no telhado.', 'Estou morrendo de fome.', 'Choveu canivetes ontem.', 'Ela é um doce de pessoa.']),
  mc('"Estou morrendo de fome" quer dizer:', ['Estou com muita fome', 'Estou morrendo de verdade', 'Não tenho fome', 'Comi demais']),
  mc('"Choveu canivetes" quer dizer:', ['Choveu muito forte', 'Caíram facas do céu', 'Não choveu', 'Choveu bem pouquinho']),
  mc('"Ela ficou de cabelo em pé" quer dizer que ela ficou:', ['Assustada ou muito nervosa', 'Penteada', 'Com o cabelo bonito', 'Feliz']),
  mc('"Pisar em ovos" quer dizer:', ['Agir com muito cuidado', 'Quebrar ovos', 'Cozinhar', 'Dançar']),
  tf('Na frase "Ele tem um coração de pedra", a palavra "pedra" está em sentido figurado.', true, 'Quer dizer que a pessoa é insensível, não que o coração seja de pedra.'),
  mc('O que é um CARTUM?', ['Um desenho de humor, geralmente em um só quadro, que critica ou faz rir de situações do dia a dia', 'Uma carta formal', 'Um poema com rimas', 'Uma notícia de jornal sem imagens']),
  mc('Diferente da charge, o cartum:', ['Trata de temas gerais, que não dependem de uma notícia específica', 'Sempre fala de um político', 'Nunca tem desenho', 'Tem sempre várias páginas']),
  mc('No cartum, o humor geralmente aparece pela combinação de:', ['Imagem e, às vezes, pouco texto', 'Muitas páginas de texto', 'Somente números', 'Rimas e estrofes']),
  mc('Leia: "Lucas acordou atrasado, vestiu a camisa do avesso e correu para o ponto. Quando chegou, viu o ônibus indo embora." Como Lucas provavelmente se sentiu?', ['Frustrado', 'Tranquilo', 'Orgulhoso', 'Aliviado']),
  mc('No mesmo texto, por que Lucas vestiu a camisa do avesso?', ['Porque estava com pressa', 'Porque estava na moda', 'Porque a mãe mandou', 'Porque estava frio']),
  mc('Leia: "A formiga trabalhou o verão inteiro guardando comida. A cigarra passou o verão cantando. Quando o inverno chegou, a cigarra não tinha o que comer." A lição do texto é:', ['É importante se preparar para o futuro', 'Cantar é proibido', 'O inverno é a melhor estação', 'Formigas não gostam de música']),
];

export const p2 = [
  mc('Conjunção é a palavra que:', ['Liga orações ou palavras', 'Dá nome aos seres', 'Indica uma ação', 'Dá qualidade ao nome']),
  mc('"Estudei muito, ___ tirei nota boa." Qual conjunção indica CONCLUSÃO?', ['portanto', 'mas', 'porque', 'ou']),
  mc('"Queria ir à praia, ___ choveu." Qual conjunção indica OPOSIÇÃO?', ['mas', 'e', 'porque', 'portanto']),
  mc('"Não fui à escola ___ estava doente." Qual conjunção indica CAUSA?', ['porque', 'mas', 'porém', 'ou']),
  mc('"Você quer suco ___ água?" Qual conjunção indica ALTERNATIVA?', ['ou', 'mas', 'porque', 'portanto']),
  mc('"Comprei pão ___ leite." Qual conjunção indica ADIÇÃO?', ['e', 'mas', 'ou', 'porque']),
  mc('Em "Ele é rápido, porém se cansa logo", a palavra "porém" tem o mesmo sentido de:', ['mas', 'porque', 'e', 'quando']),
  mc('Em "Quando o sinal bater, vamos para o recreio", a conjunção "quando" indica:', ['Tempo', 'Oposição', 'Alternativa', 'Adição']),
  mc('Complete: "Leve o guarda-chuva, ___ vai chover."', ['pois', 'mas', 'ou', 'porém']),
  tf('Em "Corri muito, mas perdi o ônibus", a palavra "mas" é uma conjunção.', true),
  pairs('Ligue a conjunção ao sentido', [
    ['e', 'Adição'], ['mas', 'Oposição'], ['porque', 'Causa'], ['ou', 'Alternativa'], ['portanto', 'Conclusão'],
  ]),
  mc('Qual frase tem uma conjunção de OPOSIÇÃO?', ['Estava cansado, mas terminou o dever.', 'Estava cansado e dormiu.', 'Dormiu porque estava cansado.', 'Quer dormir ou brincar?']),
];

export const p3 = [
  mc('Concordância nominal é quando:', ['Artigos, adjetivos e numerais combinam em gênero e número com o substantivo', 'O verbo combina com o sujeito', 'As palavras rimam', 'A frase tem ponto final']),
  mc('Escolha a frase correta:', ['As meninas estão cansadas.', 'As meninas estão cansado.', 'As menina estão cansadas.', 'A meninas estão cansada.']),
  mc('Complete: "Comprei duas camisas ___."', ['bonitas', 'bonita', 'bonito', 'bonitos']),
  mc('Complete: "Os ___ gatos dormiam."', ['pequenos', 'pequeno', 'pequenas', 'pequena']),
  mc('Qual está correta?', ['Os livros novos chegaram.', 'Os livro novos chegaram.', 'O livros novo chegaram.', 'Os livros novo chegaram.']),
  mc('Complete: "A professora ficou ___ com a turma."', ['orgulhosa', 'orgulhoso', 'orgulhosos', 'orgulhosas']),
  tf('A frase "Meus primo são legais" está correta.', false, 'O certo é "Meus primos são legais": meus (plural) combina com primos (plural).'),
  mc('Complete: "Ganhei ___ presentes no Natal."', ['muitos', 'muito', 'muita', 'muitas']),
  mc('Em "as flores amarelas", as palavras "as" e "amarelas" concordam com "flores" em:', ['Gênero (feminino) e número (plural)', 'Apenas no número', 'Apenas no gênero', 'Não concordam']),
  inp('Escreva a palavra entre parênteses do jeito certo: "As casas (velho) foram reformadas."', ['velhas'], '"Casas" é feminino e plural, então: velhas.'),
  inp('Complete com a forma correta de "alegre": "Os alunos estavam muito ___."', ['alegres']),
  mc('Qual frase tem ERRO de concordância?', ['A bola vermelhas sumiu.', 'A bola vermelha sumiu.', 'As bolas vermelhas sumiram.', 'Uma bola vermelha sumiu.']),
];

export const p4 = [
  mc('O modo IMPERATIVO é usado para:', ['Dar ordens, pedidos, conselhos ou instruções', 'Contar algo que já aconteceu', 'Fazer perguntas', 'Descrever pessoas']),
  mc('Qual frase está no imperativo AFIRMATIVO?', ['Feche a porta, por favor.', 'Eu fechei a porta.', 'Ela fecha a porta.', 'Não feche a porta.']),
  mc('Qual frase está no imperativo NEGATIVO?', ['Não corra no corredor.', 'Corra até a quadra.', 'Ele não correu.', 'Você corre muito.']),
  mc('Numa receita aparece: "Misture os ovos e o açúcar." O verbo "misture" está no:', ['Imperativo', 'Passado', 'Futuro', 'Infinitivo']),
  mc('Passe para o imperativo negativo: "Jogue lixo no chão."', ['Não jogue lixo no chão.', 'Não jogou lixo no chão.', 'Jogando lixo no chão.', 'Joguei lixo no chão.']),
  mc('Qual gênero textual usa MUITO o imperativo?', ['Receita e manual de instruções', 'Notícia', 'Biografia', 'Diário']),
  tf('"Não fale alto na biblioteca" é um exemplo de imperativo negativo.', true),
  tf('"Ontem eu estudei para a prova" está no imperativo.', false, 'Essa frase conta algo que já aconteceu (passado). O imperativo dá ordem, pedido ou conselho.'),
  mc('Complete com o imperativo: "___ os dentes depois das refeições." (escovar)', ['Escove', 'Escovou', 'Escovando', 'Escovarei']),
  mc('Complete: "Por favor, ___ a sua mochila." (guardar)', ['guarde', 'guardou', 'guardava', 'guardando']),
  mc('Em placas como "Não pise na grama", o imperativo serve para:', ['Orientar e proibir comportamentos', 'Contar uma história', 'Fazer uma pergunta', 'Elogiar alguém']),
  inp('Que palavra transforma "Atravesse fora da faixa" em imperativo NEGATIVO? ("___ atravesse fora da faixa.")', ['não'], 'Basta colocar o "não" antes do verbo: "Não atravesse fora da faixa."'),
];

export const p5 = [
  mc('Qual é o diminutivo de "casa"?', ['casinha', 'casarão', 'casona', 'casal']),
  mc('Qual é o aumentativo de "casa"?', ['casarão', 'casinha', 'caseiro', 'casal']),
  mc('Aumentativo de "boca":', ['bocarra', 'boquinha', 'bocal', 'bocado']),
  mc('Diminutivo de "pé":', ['pezinho', 'pezão', 'pezada', 'peão']),
  mc('Aumentativo de "cão":', ['canzarrão', 'cãozinho', 'canil', 'canino']),
  mc('Diminutivo de "livro":', ['livrinho', 'livrão', 'livraria', 'livreiro']),
  mc('Aumentativo de "nariz":', ['narigão', 'narizinho', 'narina', 'nasal']),
  mc('Diminutivo de "flor":', ['florzinha', 'florão', 'floresta', 'florido']),
  mc('Aumentativo de "muro":', ['muralha', 'murinho', 'mural', 'murado']),
  mc('Na frase "Que filminho chato!", o diminutivo expressa:', ['Desprezo (algo sem valor)', 'Tamanho pequeno', 'Carinho', 'Admiração']),
  mc('Em "Meu filhinho querido", o diminutivo expressa:', ['Carinho', 'Tamanho grande', 'Desprezo', 'Raiva']),
  mc('Em "Que golaço!", o aumentativo expressa:', ['Admiração (um gol muito bonito)', 'Um gol pequeno', 'Desprezo', 'Tristeza']),
  tf('O aumentativo e o diminutivo podem indicar não só tamanho, mas também carinho, desprezo ou admiração.', true),
  inp('Escreva o diminutivo de "pão".', ['pãozinho']),
  pairs('Ligue a palavra ao seu aumentativo', [
    ['casa', 'casarão'], ['boca', 'bocarra'], ['muro', 'muralha'], ['cão', 'canzarrão'], ['homem', 'homenzarrão'],
  ]),
];

const regraIU = 'Regra: o I e o U tônicos levam acento quando formam hiato e ficam SOZINHOS na sílaba (ou com S): sa-ú-de, ba-ú, sa-í-da, pa-ís. Não levam acento antes de NH (ra-i-nha) nem quando dividem a sílaba com outra letra (ru-im, ju-iz, ra-iz).';
export const p6 = [
  mc('Qual palavra está acentuada corretamente?', ['saúde', 'saude', 'sáude', 'saudé'], regraIU),
  mc('Por que "saúde" tem acento no U?', ['Porque o U é tônico e fica sozinho na sílaba, formando hiato (sa-ú-de)', 'Porque toda palavra com U tem acento', 'Porque termina em E', 'Porque tem 5 letras'], regraIU),
  mc('Qual destas palavras PRECISA de acento no I ou no U?', ['bau', 'rainha', 'ruim', 'juiz'], 'Correto: baú (ba-ú). As outras não levam acento. ' + regraIU),
  mc('Por que "rainha" NÃO tem acento no I?', ['Porque o I vem antes de NH', 'Porque o I não é tônico', 'Porque é palavra estrangeira', 'Porque já tem acento no A'], regraIU),
  mc('Por que "juiz" não tem acento, mas "juíza" tem?', ['Em ju-iz o I divide a sílaba com o Z; em ju-í-za o I fica sozinho na sílaba', 'Porque juíza é feminino', 'Porque juiz é curto', 'Porque juíza termina em A'], regraIU),
  mc('Complete: "O Brasil é um ___ muito grande."', ['país', 'pais', 'páis', 'paiz'], '"País" (nação) = pa-ís, com acento. "Pais" = pai e mãe.'),
  mc('Complete: "Meus ___ foram à reunião da escola."', ['pais', 'país', 'páis', 'paiz'], '"Pais" = pai e mãe (uma sílaba só: pais). "País" = nação.'),
  tf('A palavra "ruim" deve ser escrita com acento: "ruím".', false, 'Ru-im: o I divide a sílaba com o M, então não leva acento.'),
  mc('Qual grupo tem TODAS as palavras escritas corretamente?', ['saída, baú, faísca', 'saida, baú, faisca', 'saída, bau, faísca', 'saida, bau, faisca']),
  inp('Escreva corretamente, com acento: viuva', ['viúva']),
  inp('Escreva corretamente, com acento: conteudo', ['conteúdo']),
  inp('Escreva corretamente, com acento: saida', ['saída']),
  mc('Qual palavra NÃO leva acento?', ['moinho', 'egoísta', 'heroína', 'Luís'], 'Moinho: o I vem antes de NH, então não tem acento.'),
  mc('Qual palavra está ESCRITA ERRADA?', ['raíz', 'raízes', 'saúde', 'baú'], 'O certo é "raiz" (ra-iz: o I divide a sílaba com o Z). Já "raízes" (ra-í-zes) tem acento.'),
];

const gj = (q, certo, errado, e) => mc(q, [certo, errado], e);
export const p7 = [
  gj('Complete: "Fiz uma via_em incrível nas férias." (o passeio)', 'viagem', 'viajem', '"Viagem" (substantivo, o passeio) é com G: palavras terminadas em -agem.'),
  gj('Complete: "Espero que eles via_em amanhã." (verbo)', 'viajem', 'viagem', '"Viajem" é do verbo VIAJAR, que é escrito com J.'),
  gj('Qual é a escrita correta?', 'laranjeira', 'larangeira', 'Vem de "laranja" (com J), então continua com J.'),
  gj('Qual é a escrita correta?', 'garagem', 'garajem', 'Terminação -agem: com G.'),
  gj('Qual é a escrita correta?', 'relógio', 'relójio', 'Terminações -ógio, -égio, -ígio: com G.'),
  gj('Qual é a escrita correta?', 'jiboia', 'giboia', 'Palavras de origem indígena (tupi) costumam ser escritas com J: jiboia, pajé, jerimum.'),
  gj('Qual é a escrita correta?', 'canjica', 'cangica'),
  gj('Qual é a escrita correta?', 'gente', 'jente'),
  gj('Qual é a escrita correta?', 'girafa', 'jirafa'),
  gj('Qual é a escrita correta?', 'majestade', 'magestade'),
  gj('Qual é a escrita correta?', 'jeito', 'geito'),
  gj('Qual é a escrita correta?', 'sujeira', 'sugeira', 'Vem de "sujo" (com J).'),
  gj('Qual é a escrita correta?', 'tigela', 'tijela'),
  gj('Qual é a escrita correta?', 'gorjeta', 'gorgeta'),
  gj('Qual é a escrita correta?', 'ferrugem', 'ferrujem', 'Terminação -ugem: com G.'),
  gj('Qual é a escrita correta?', 'colégio', 'coléjio'),
  gj('Qual é a escrita correta?', 'pajé', 'pagé', 'Origem tupi: com J.'),
  gj('Qual é a escrita correta?', 'lojista', 'logista', 'Vem de "loja" (com J).'),
  tf('Palavras terminadas em -agem, -igem e -ugem geralmente são escritas com G (garagem, vertigem, ferrugem).', true),
  tf('Palavras derivadas de outras escritas com J continuam com J (laranja → laranjada).', true),
];

export const p8 = [
  mc('Qual é a ordem correta das partes de uma carta?', ['Local e data, saudação, corpo (mensagem), despedida e assinatura', 'Assinatura, corpo, local e data, saudação', 'Corpo, assinatura, saudação, data', 'Saudação, assinatura, data, corpo']),
  mc('Em "Querido Papai Noel,", essa parte da carta é a:', ['Saudação (vocativo)', 'Despedida', 'Assinatura', 'Data']),
  mc('"Rio de Janeiro, 1º de dezembro de 2026." Essa parte da carta é:', ['Local e data', 'Saudação', 'Corpo', 'Despedida']),
  mc('"Um grande abraço," é um exemplo de:', ['Despedida', 'Saudação', 'Local e data', 'Assunto']),
  mc('A parte da carta onde escrevemos a mensagem principal (pedidos, novidades, sentimentos) é o:', ['Corpo do texto', 'Envelope', 'Vocativo', 'Remetente']),
  mc('No final da carta, quem escreveu coloca seu nome. Essa parte é a:', ['Assinatura', 'Saudação', 'Data', 'Despedida']),
  mc('Quem escreve a carta é chamado de:', ['Remetente', 'Destinatário', 'Leitor', 'Carteiro']),
  mc('Para quem a carta é escrita é o:', ['Destinatário', 'Remetente', 'Autor', 'Carteiro']),
  tf('Depois da saudação ("Querido vovô"), usamos vírgula.', true),
  mc('Que linguagem combina com uma carta de Natal para a família?', ['Afetuosa e carinhosa, com cuidado na escrita', 'Grosseira', 'Cheia de abreviações sem sentido', 'Linguagem de lei']),
  mc('Uma boa carta de Natal pode conter:', ['Desejos de boas festas, agradecimentos e lembranças do ano', 'Apenas a lista do mercado', 'Somente números', 'Uma receita de bolo']),
  tf('A carta é um gênero textual usado para se comunicar com alguém que está distante.', true),
  mc('Qual é um bom exemplo de DESPEDIDA numa carta de Natal?', ['Com carinho, um Feliz Natal!', 'Querido vovô,', 'Rio de Janeiro, 20 de dezembro de 2026.', 'Era uma vez…']),
  pairs('Ligue a parte da carta ao exemplo', [
    ['Local e data', 'Rio de Janeiro, 20/12/2026'], ['Saudação', 'Querido Papai Noel,'], ['Despedida', 'Um abraço apertado,'], ['Assinatura', 'João Marcelo'],
  ]),
];
