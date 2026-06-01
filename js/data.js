/* ============================================================
   Os 4 Jejuns Bíblicos — Conteúdo completo
   Todo o material do app vive aqui (separado da lógica).
   ============================================================ */

window.J4J_DATA = (function () {

  /* ----------- 4 JEJUNS ----------- */
  const fasts = [

    /* =========================== DANIEL =========================== */
    {
      id: 'daniel',
      name: 'Daniel',
      duration: 21,
      unit: 'dias',
      tagline: 'O jejum da clareza mental e da disciplina',
      shortDesc: 'Para quem quer foco, sabedoria e desinflamação profunda.',
      verseRef: 'Daniel 1:12',
      verseText: '"Experimenta os teus servos dez dias, e que se nos dêem legumes a comer e água a beber."',
      ornament: '✦',

      story:
        'Daniel foi levado cativo para a Babilônia quando ainda era jovem. Escolhido para servir na corte do rei Nabucodonosor, deveria comer das iguarias da mesa real — comidas ricas, vinhos e carnes oferecidas aos ídolos. Mas Daniel propôs no seu coração não se contaminar. Pediu ao chefe dos eunucos apenas dez dias de prova: que ele e seus três companheiros comessem somente legumes e bebessem água. No final dos dez dias, a Escritura registra que o semblante deles "parecia melhor, e estavam mais gordos de carne do que todos os jovens que comiam das iguarias do rei" (Dn 1:15). Mais tarde, em Daniel capítulo 10, ele realiza um jejum prolongado de vinte e um dias em busca de revelação espiritual — sem comer pão agradável, sem carne, sem vinho, sem unção. Ao fim, recebe uma das visões mais profundas do Antigo Testamento. Este é o jejum que une corpo e espírito num único movimento de consagração.',

      food: {
        eat: [
          'Legumes folhosos (couve, espinafre, alface, rúcula)',
          'Raízes e tubérculos (cenoura, beterraba, batata-doce, mandioca)',
          'Grãos integrais (arroz integral, quinoa, aveia em flocos)',
          'Leguminosas (feijão, lentilha, grão-de-bico)',
          'Sementes (abóbora, girassol, linhaça, chia)',
          'Frutas frescas (maçã, banana, mamão, abacate, frutas vermelhas)',
          'Oleaginosas em pouca quantidade (castanhas, nozes, amêndoas)'
        ],
        drink: [
          'Água pura, à vontade',
          'Chás naturais sem açúcar (camomila, hortelã, gengibre)',
          'Água com limão pela manhã'
        ],
        avoid: [
          'Toda carne (vermelha, branca, peixe)',
          'Vinho e bebidas alcoólicas',
          'Açúcar refinado e doces',
          'Pães brancos e massas refinadas',
          'Café e estimulantes',
          'Laticínios',
          'Alimentos processados, frituras e fast-food',
          'Refrigerantes e sucos industrializados'
        ]
      },

      preparation: [
        'Dois a três dias antes, reduza gradualmente café, açúcar e carnes para evitar sintomas fortes de abstinência.',
        'Aumente a ingestão de água nos dias que antecedem.',
        'Faça uma lista de compras com legumes, grãos, sementes e frutas para a primeira semana.',
        'Separe um caderno ou use o Diário do app para registrar cada dia.',
        'Defina o horário diário de oração — o jejum sem oração é apenas dieta.'
      ],

      breaking: [
        'No dia 22, comece com caldos leves de legumes e frutas frescas.',
        'No dia 23, introduza ovos ou peixes leves, em pouca quantidade.',
        'Aguarde mais 2 a 3 dias antes de retornar a carnes vermelhas, laticínios ou alimentos pesados.',
        'Evite festas e excessos imediatamente após — o estômago precisa de reentrada gradual.',
        'Mantenha pelo menos uma refeição leve por dia na semana seguinte como hábito de continuidade.'
      ],

      schedule: [
        {
          phase: 'Semana 1 — Desintoxicação',
          days: 'Dias 1 a 7',
          focus: 'O corpo se limpa. Dor de cabeça, irritação e fome intensa nos primeiros dias são normais.',
          tip: 'Beba muita água, descanse mais, mantenha a oração curta e constante.'
        },
        {
          phase: 'Semana 2 — Clareza',
          days: 'Dias 8 a 14',
          focus: 'A mente clareia, o sono melhora, a fome diminui. A oração ganha profundidade.',
          tip: 'Acrescente leituras bíblicas mais longas. É o momento de buscar direção.'
        },
        {
          phase: 'Semana 3 — Revelação',
          days: 'Dias 15 a 21',
          focus: 'A intimidade espiritual atinge seu auge. Daniel teve sua visão no fim deste período.',
          tip: 'Reserve tempo de silêncio diário. Escute mais do que peça.'
        }
      ],

      prayer:
        'Senhor, assim como Daniel propôs no seu coração não se contaminar com a comida do rei, eu proponho hoje me afastar do que enfraquece meu corpo e nubla minha mente. Limpa em mim aquilo que tem me feito viver pesado. Dá-me sabedoria como deste a Daniel, e que ao fim destes vinte e um dias eu seja achado mais forte, mais lúcido e mais perto de Ti. Que minha boca, ao recusar a iguaria, abra-se para a Tua palavra. Em nome de Jesus, amém.',

      dailyVerses: [
        { day: 1,  ref: 'Daniel 1:8',    text: '"Daniel, porém, assentou no seu coração não se contaminar com a porção das iguarias do rei."' },
        { day: 2,  ref: 'Daniel 1:12',   text: '"Experimenta os teus servos dez dias, e que se nos dêem legumes a comer e água a beber."' },
        { day: 3,  ref: 'Salmo 34:8',    text: '"Provai e vede que o Senhor é bom; bem-aventurado o homem que nele confia."' },
        { day: 4,  ref: 'Mateus 4:4',    text: '"Nem só de pão viverá o homem, mas de toda palavra que sai da boca de Deus."' },
        { day: 5,  ref: 'Provérbios 3:5',text: '"Confia no Senhor de todo o teu coração e não te estribes no teu próprio entendimento."' },
        { day: 6,  ref: 'Salmo 63:1',    text: '"Ó Deus, tu és o meu Deus, de madrugada te buscarei; a minha alma tem sede de ti."' },
        { day: 7,  ref: 'Daniel 1:15',   text: '"E ao fim dos dez dias pareceram os seus semblantes melhores, e eles estavam mais gordos de carne."' },
        { day: 8,  ref: 'Isaías 40:31',  text: '"Os que esperam no Senhor renovarão as suas forças, subirão com asas como águias."' },
        { day: 9,  ref: 'Salmo 51:10',   text: '"Cria em mim, ó Deus, um coração puro, e renova em mim um espírito reto."' },
        { day: 10, ref: 'Salmo 119:105', text: '"Lâmpada para os meus pés é a tua palavra, e luz para o meu caminho."' },
        { day: 11, ref: 'Tiago 1:5',     text: '"Se algum de vós tem falta de sabedoria, peça-a a Deus, que a todos dá liberalmente."' },
        { day: 12, ref: 'Salmo 27:14',   text: '"Espera no Senhor, anima-te, e ele fortalecerá o teu coração."' },
        { day: 13, ref: 'Filipenses 4:13',text: '"Posso todas as coisas naquele que me fortalece."' },
        { day: 14, ref: 'Salmo 46:10',   text: '"Aquietai-vos e sabei que eu sou Deus."' },
        { day: 15, ref: 'Daniel 10:2-3', text: '"Naqueles dias eu, Daniel, estive triste por três semanas. Manjar desejável não comi."' },
        { day: 16, ref: 'Daniel 10:12',  text: '"Não temas, Daniel, porque desde o primeiro dia em que aplicaste o teu coração a compreender as tuas palavras foram ouvidas."' },
        { day: 17, ref: 'Salmo 25:14',   text: '"O segredo do Senhor é para os que o temem, e ele lhes faz saber a sua aliança."' },
        { day: 18, ref: 'Jeremias 33:3', text: '"Clama a mim, e responder-te-ei e anunciar-te-ei coisas grandes e firmes que não sabes."' },
        { day: 19, ref: 'Salmo 73:28',   text: '"Mas para mim, bom é aproximar-me de Deus."' },
        { day: 20, ref: 'Isaías 58:8',   text: '"Então romperá a tua luz como a alva, e a tua cura apressadamente brotará."' },
        { day: 21, ref: 'Daniel 12:3',   text: '"Os que forem sábios resplandecerão como o resplendor do firmamento."' }
      ],

      closingVerse: { ref: 'Daniel 12:3', text: '"Os que forem sábios resplandecerão como o resplendor do firmamento, e os que a muitos ensinam a justiça, como as estrelas sempre e eternamente."' }
    },

    /* =========================== ESTER =========================== */
    {
      id: 'ester',
      name: 'Ester',
      duration: 3,
      unit: 'dias',
      tagline: 'O jejum da decisão e da coragem',
      shortDesc: 'Para momentos de virada, decisões importantes e batalha espiritual.',
      verseRef: 'Ester 4:16',
      verseText: '"Não comereis nem bebereis por três dias, nem de dia nem de noite; também eu e as minhas moças jejuaremos."',
      ornament: '✧',

      story:
        'Ester era uma jovem judia órfã, criada por seu primo Mardoqueu, que se tornou rainha da Pérsia sem que ninguém soubesse de sua origem. Quando o ímpio Hamã tramou o extermínio de todo o povo judeu, Mardoqueu pediu que Ester intercedesse diante do rei. Mas entrar diante do rei sem ser chamada era pena de morte. Ester respondeu: "Vai, ajunta a todos os judeus que se acharem em Susã, e jejuai por mim; não comais nem bebais por três dias, nem de dia nem de noite; eu e as minhas moças também jejuaremos. Então, irei ter com o rei, ainda que não é segundo a lei; se perecer, perecerei." Três dias depois, Ester entrou — e Deus virou a sentença. O povo foi salvo. Este é o jejum dos momentos críticos: quando uma decisão pesa mais do que o estômago.',

      food: {
        eat: [
          'Apenas água (jejum total tradicional)',
          'Versão adaptada para sensíveis: pequenas porções de fruta fresca uma vez ao dia',
          'Versão para iniciantes: caldos leves de legumes sem sal'
        ],
        drink: [
          'Água pura, à vontade',
          'Chá de gengibre ou hortelã sem açúcar (versão adaptada)'
        ],
        avoid: [
          'Toda comida sólida (na versão tradicional)',
          'Bebidas estimulantes (café, refrigerante, energético)',
          'Açúcar e doces',
          'Distrações desnecessárias — celular, redes sociais, notícias'
        ]
      },

      preparation: [
        'Um dia antes, aumente a ingestão de água e faça uma refeição leve à noite.',
        'Defina claramente a decisão ou matéria espiritual sobre a qual está jejuando.',
        'Comunique a sua família — esses três dias pedem silêncio e foco.',
        'Reserve momentos de oração intensa: ao acordar, ao meio-dia e ao deitar.',
        'Se possível, faça o jejum acompanhado, como Ester fez com suas moças.'
      ],

      breaking: [
        'Quebre o jejum com pequenas porções de fruta fresca ou caldo morno.',
        'Aguarde 2 a 3 horas antes da primeira refeição leve (sopa, fruta, ovo cozido).',
        'Evite carne vermelha, frituras e doces nas próximas 24 horas.',
        'Beba bastante água nas horas seguintes para reidratar o corpo.'
      ],

      schedule: [
        {
          phase: 'Dia 1 — Entrega',
          days: 'Primeiras 24 horas',
          focus: 'Apresentar a Deus a causa do jejum. Renúncia consciente. A fome é a primeira oração.',
          tip: 'Use cada sensação de fome como gatilho para uma oração curta.'
        },
        {
          phase: 'Dia 2 — Quebrantamento',
          days: '24h a 48h',
          focus: 'O corpo se aquieta. A mente passa pelo silêncio. As prioridades aparecem com nitidez.',
          tip: 'Reserve um tempo longo em silêncio — caminhe, leia os Salmos, escute.'
        },
        {
          phase: 'Dia 3 — Decisão',
          days: '48h a 72h',
          focus: 'Como Ester, este é o dia de "ir ao rei". Aja com a coragem que veio do alto.',
          tip: 'Ao final do terceiro dia, registre por escrito a decisão tomada e o que ouviu.'
        }
      ],

      prayer:
        'Senhor, estou diante de uma decisão. Como Ester, levanto este jejum como ato de fé antes de agir. Cala em mim toda voz que não venha de Ti — a voz do medo, do cálculo, da opinião alheia. Levanta em mim a coragem que não tenho por mim mesmo. Vai à minha frente como foste à frente dela. Se perecer, perecerei — mas que eu não perca a Tua presença, nem a coragem de obedecer ao que me chamaste a fazer. Em nome de Jesus, amém.',

      dailyVerses: [
        { day: 1, ref: 'Ester 4:14',     text: '"E quem sabe se para tal tempo como este chegaste a este reino?"' },
        { day: 2, ref: 'Ester 4:16',     text: '"Se perecer, perecerei."' },
        { day: 3, ref: 'Salmo 27:1',     text: '"O Senhor é a minha luz e a minha salvação; a quem temerei?"' }
      ],

      extraVerses: [
        { ref: 'Isaías 41:10', text: '"Não temas, porque eu sou contigo; não te assombres, porque eu sou teu Deus."' },
        { ref: 'Josué 1:9',    text: '"Esforça-te, e tem bom ânimo; não temas, nem te espantes."' },
        { ref: '2 Timóteo 1:7',text: '"Porque Deus não nos deu o espírito de temor, mas de fortaleza, e de amor, e de moderação."' }
      ],

      closingVerse: { ref: 'Ester 8:16', text: '"E os judeus tiveram luz, e alegria, e gozo, e honra."' }
    },

    /* =========================== ELIAS =========================== */
    {
      id: 'elias',
      name: 'Elias',
      duration: 40,
      unit: 'dias',
      tagline: 'O jejum da força sobrenatural',
      shortDesc: 'Para quem precisa atravessar um deserto pessoal com força que não vem de você.',
      verseRef: '1 Reis 19:8',
      verseText: '"E levantou-se, e comeu, e bebeu; e, com a força daquela comida, caminhou quarenta dias e quarenta noites até Horebe."',
      ornament: '✶',

      story:
        'Depois de uma vitória espiritual estrondosa no Monte Carmelo, Elias fugiu da rainha Jezabel que jurou matá-lo. Cansado, deprimido, com vontade de morrer, ele se deitou debaixo de um zimbro no deserto e pediu a Deus que tirasse a sua vida. Foi nesse momento de exaustão total que um anjo o tocou, preparou um bolo cozido sobre brasas e um jarro de água, e disse: "Levanta-te e come, porque mui longo te será o caminho." Elias comeu, bebeu e, na força daquela única refeição, caminhou quarenta dias e quarenta noites até o monte Horebe, onde encontrou Deus — não no terremoto, não no fogo, mas numa voz mansa e delicada. Este é o jejum de quem precisa atravessar um período longo de aridez com uma força que não nasce dentro de si. É o jejum do anjo que sustenta.',

      food: {
        eat: [
          'Versão adaptada e segura: uma refeição diária ao entardecer (jejum 23/1 ou 20/4)',
          'Pão integral simples (referência ao "bolo cozido")',
          'Legumes cozidos sem tempero forte',
          'Frutas frescas',
          'Pequena porção de proteína magra (peixe, ovo) se necessário',
          'Sementes e oleaginosas em pouca quantidade'
        ],
        drink: [
          'Água em abundância — pelo menos 2,5 a 3 litros por dia',
          'Chás sem açúcar',
          'Caldos leves entre as refeições, se necessário'
        ],
        avoid: [
          'Carne vermelha, vinho e bebidas alcoólicas',
          'Açúcar refinado, doces e sobremesas',
          'Frituras, fast-food e processados',
          'Café excessivo',
          'Festas e ambientes de excesso durante o período'
        ]
      },

      preparation: [
        'Procure orientação médica antes de iniciar — quarenta dias é período longo.',
        'Faça uma semana de transição: reduza gradualmente carne, café e açúcar.',
        'Defina o motivo do jejum: que deserto você está atravessando?',
        'Tenha pão simples, frutas e água sempre disponíveis em casa.',
        'Comunique a família para que respeitem seu período de recolhimento espiritual.'
      ],

      breaking: [
        'Aumente gradualmente as porções da refeição diária na última semana.',
        'No dia 41, faça duas refeições leves (almoço e jantar pequenos).',
        'Reintroduza carnes brancas e laticínios devagar nos dias seguintes.',
        'Carne vermelha, álcool e doces só após uma semana completa de reentrada.',
        'Mantenha o costume de uma refeição mais leve por dia — o corpo se acostumou bem.'
      ],

      schedule: [
        {
          phase: 'Fase 1 — Junípero',
          days: 'Dias 1 a 10',
          focus: 'Reconhecimento do cansaço. Como Elias debaixo do zimbro, é hora de confessar a exaustão.',
          tip: 'Permita-se descansar mais. Durma melhor. Reduza compromissos não essenciais.'
        },
        {
          phase: 'Fase 2 — O pão do anjo',
          days: 'Dias 11 a 25',
          focus: 'O corpo se adapta. Surge uma força que você não reconhece — não vem de você.',
          tip: 'Anote no diário toda força anormal, toda paz que não tem explicação.'
        },
        {
          phase: 'Fase 3 — O caminho',
          days: 'Dias 26 a 35',
          focus: 'A marcha continua. Mantenha o passo. Este é o trecho de obediência calada.',
          tip: 'Não busque sinais espetaculares. Mantenha a rotina simples e fiel.'
        },
        {
          phase: 'Fase 4 — Horebe',
          days: 'Dias 36 a 40',
          focus: 'O encontro. Aquiete-se para ouvir a voz mansa e delicada que vem depois do silêncio.',
          tip: 'Reserve a última semana para mais silêncio, menos palavras, mais escuta.'
        }
      ],

      prayer:
        'Pai, o caminho é longo demais pra mim. Como Elias debaixo do junípero, eu confesso o cansaço — confesso que cheguei até aqui no limite e que não tenho mais força própria. Manda o teu anjo. Dá-me o pão e a água que sustentam quarenta dias. Que a força que eu não tenho seja a Tua força em mim. Que ao fim eu chegue ao Teu monte e ouça a Tua voz mansa e delicada, e que essa voz seja mais alta dentro de mim do que o terremoto, o fogo e o vento que sopra lá fora. Em nome de Jesus, amém.',

      dailyVerses: [
        { day: 1, ref: '1 Reis 19:4',  text: '"Basta agora, ó Senhor; toma a minha alma."' },
        { day: 1, ref: '1 Reis 19:5',  text: '"Eis que um anjo o tocou e lhe disse: Levanta-te e come."' },
        { day: 1, ref: '1 Reis 19:7',  text: '"Levanta-te e come, porque mui longo te será o caminho."' },
        { day: 1, ref: '1 Reis 19:8',  text: '"Com a força daquela comida caminhou quarenta dias e quarenta noites."' },
        { day: 1, ref: '1 Reis 19:12', text: '"E depois do fogo um cicio tranquilo e suave."' }
      ],

      extraVerses: [
        { ref: 'Salmo 23:4',     text: '"Ainda que eu andasse pelo vale da sombra da morte, não temeria mal algum, porque tu estás comigo."' },
        { ref: 'Isaías 40:29',   text: '"Dá força ao cansado, e multiplica as forças ao que não tem nenhum vigor."' },
        { ref: 'Salmo 121:1-2',  text: '"Levantarei os meus olhos para os montes; de onde virá o meu socorro? O meu socorro vem do Senhor."' },
        { ref: '2 Coríntios 12:9',text:'"A minha graça te basta, porque o meu poder se aperfeiçoa na fraqueza."' },
        { ref: 'Habacuque 3:19', text: '"O Senhor Deus é a minha força, e fará os meus pés como os das cervas."' }
      ],

      closingVerse: { ref: 'Isaías 40:31', text: '"Mas os que esperam no Senhor renovarão as forças, subirão com asas como águias; correrão e não se cansarão, caminharão e não se fatigarão."' }
    },

    /* =========================== MOISÉS =========================== */
    {
      id: 'moises',
      name: 'Moisés',
      duration: 40,
      unit: 'dias',
      tagline: 'O jejum do encontro',
      shortDesc: 'Para quem busca um encontro profundo com Deus e renovação total.',
      verseRef: 'Êxodo 34:28',
      verseText: '"E esteve ali com o Senhor quarenta dias e quarenta noites; não comeu pão e não bebeu água."',
      ornament: '✻',

      story:
        'Moisés subiu ao monte Sinai duas vezes. Na primeira, ficou quarenta dias e quarenta noites recebendo a Lei escrita pelo dedo de Deus. Ao descer e ver o povo adorando o bezerro de ouro, quebrou as tábuas em ira santa. Subiu de novo, e novamente passou quarenta dias e quarenta noites diante do Senhor — sem comer pão, sem beber água. Era jejum sustentado pela própria presença divina. Quando desceu da segunda vez, seu rosto brilhava de tal forma que o povo não conseguia olhar para ele, e ele precisou cobrir o rosto com um véu. Este é o jejum mais radical das Escrituras — e, na sua versão adaptada e moderna, é o jejum daqueles que querem mais do que respostas: querem o próprio Deus. É o jejum do "marca-me com o teu fogo".',

      food: {
        eat: [
          'Versão moderna adaptada (segura): uma refeição leve diária à noite',
          'Caldos de legumes, sopas claras, vegetais cozidos',
          'Pequenas porções de proteína magra (ovo, peixe)',
          'Frutas frescas e oleaginosas em pouca quantidade',
          'Pão integral simples como ancoragem'
        ],
        drink: [
          'Água em abundância — 3 litros por dia mínimo',
          'Chás sem açúcar',
          'Nada de bebidas estimulantes ou alcoólicas'
        ],
        avoid: [
          'Toda forma de excesso',
          'Carne vermelha, vinho, doces',
          'Distrações pesadas (entretenimento excessivo, redes sociais sem limite, festas)',
          'Atividade física extenuante na fase final',
          'Discussões e conflitos desnecessários durante o período'
        ]
      },

      preparation: [
        'Consulta médica é fortemente recomendada antes de iniciar.',
        'Faça duas semanas de preparação: reduza progressivamente carne, álcool, café e açúcar.',
        'Aumente água, sono e tempo de oração nas duas semanas antes.',
        'Escolha um espaço físico em casa que será seu "monte" — onde você ora.',
        'Reduza ao mínimo compromissos sociais por quarenta dias.'
      ],

      breaking: [
        'A reentrada deve ser tão cuidadosa quanto a preparação — dez dias graduais.',
        'Primeiros 3 dias: duas refeições leves de caldos, frutas, vegetais.',
        'Dias 4 a 7: introduza ovos, peixe, pão integral.',
        'Dias 8 a 10: retorne aos laticínios e carnes brancas.',
        'Só depois de duas semanas: carne vermelha e bebidas com moderação.',
        'Mantenha por mais um mês o costume da refeição única leve à noite.'
      ],

      schedule: [
        {
          phase: 'Fase 1 — Subida ao monte',
          days: 'Dias 1 a 10',
          focus: 'Deixar para trás. Como Moisés que subiu deixando o povo no acampamento, deixe distrações no sopé.',
          tip: 'Faça uma lista do que precisa ser deixado nesta subida. Renuncie a uma coisa por semana.'
        },
        {
          phase: 'Fase 2 — Nuvem',
          days: 'Dias 11 a 20',
          focus: 'A neblina. Pode parecer que Deus não fala. Mas a nuvem é sinal de presença, não de ausência.',
          tip: 'Não exija sinais. Permaneça. A nuvem cobriu Moisés por seis dias antes da voz vir.'
        },
        {
          phase: 'Fase 3 — Tábuas',
          days: 'Dias 21 a 30',
          focus: 'Deus começa a escrever no seu coração as palavras desta temporada. Anote tudo.',
          tip: 'Mantenha o diário aberto. O que Deus tem dito é tábua nova; não confie só na memória.'
        },
        {
          phase: 'Fase 4 — Rosto que brilha',
          days: 'Dias 31 a 40',
          focus: 'A descida se aproxima. Você não voltará igual. Prepare-se para um rosto marcado pela presença.',
          tip: 'Pense em quem você quer ser depois deste jejum. Peça que isso esteja escrito no seu rosto.'
        }
      ],

      prayer:
        'Senhor, eu quero subir. Como Moisés no Sinai, eu deixo pra trás a comida que me prende ao chão. Quarenta dias na Tua presença, pra descer com o rosto marcado por Ti. Não me devolve igual. Que cada dia neste monte risque algo velho de mim e escreva algo Teu. Cobre-me com a Tua nuvem nos dias em que não Te ouvir, e fala comigo nos dias em que a Tua voz vier. Que ao descer, o povo ao meu redor saiba — sem que eu precise dizer — que estive contigo. Em nome de Jesus, amém.',

      dailyVerses: [
        { day: 1, ref: 'Êxodo 24:18',  text: '"E entrou Moisés no meio da nuvem, e subiu ao monte; e Moisés esteve no monte quarenta dias e quarenta noites."' },
        { day: 1, ref: 'Êxodo 34:28',  text: '"E esteve ali com o Senhor quarenta dias e quarenta noites; não comeu pão e não bebeu água."' },
        { day: 1, ref: 'Êxodo 34:29',  text: '"Não sabia Moisés que a pele do seu rosto resplandecia depois que Deus falara com ele."' }
      ],

      extraVerses: [
        { ref: 'Deuteronômio 9:9', text: '"Quando eu subi ao monte, a receber as tábuas de pedra, fiquei no monte quarenta dias e quarenta noites."' },
        { ref: 'Êxodo 33:13',      text: '"Faze-me, pois, agora, saber o teu caminho, e conhecer-te-ei."' },
        { ref: 'Êxodo 33:15',      text: '"Se a tua presença não for conosco, não nos faças subir daqui."' },
        { ref: 'Salmo 27:4',       text: '"Uma coisa pedi ao Senhor, e a buscarei: que possa morar na casa do Senhor todos os dias da minha vida."' },
        { ref: '2 Coríntios 3:18', text: '"Mas todos nós, com cara descoberta, refletindo como um espelho a glória do Senhor, somos transformados de glória em glória."' }
      ],

      closingVerse: { ref: '2 Coríntios 3:18', text: '"Mas todos nós, com cara descoberta, refletindo como um espelho a glória do Senhor, somos transformados de glória em glória."' }
    }
  ];

  /* ----------- VERSÍCULOS DE APOIO (rotação diária) ----------- */
  const supportVerses = [
    { ref: 'Mateus 6:17-18', text: '"Tu, porém, quando jejuares, unge a tua cabeça, e lava o rosto, para não pareceres aos homens que jejuas, mas a teu Pai, que está em secreto."' },
    { ref: 'Isaías 58:6',    text: '"Porventura não é este o jejum que escolhi: que soltes as ligaduras da impiedade, que desfaças as ataduras do jugo?"' },
    { ref: 'Joel 2:12',      text: '"Convertei-vos a mim com todo o vosso coração, e com jejuns, e com choro, e com pranto."' },
    { ref: 'Atos 13:2',      text: '"E, servindo eles ao Senhor, e jejuando, disse o Espírito Santo: Apartai-me a Barnabé e a Saulo."' },
    { ref: 'Salmo 35:13',    text: '"Humilhei a minha alma com jejum, e a minha oração voltava para o meu seio."' },
    { ref: 'Salmo 109:24',   text: '"De jejuar estão enfraquecidos os meus joelhos, e a minha carne emagrece."' },
    { ref: 'Mateus 17:21',   text: '"Mas esta casta de demônios não se expulsa senão pela oração e pelo jejum."' },
    { ref: 'Esdras 8:23',    text: '"Nós, pois, jejuamos, e pedimos isto ao nosso Deus, e ele atendeu às nossas súplicas."' },
    { ref: 'Marcos 9:29',    text: '"Esta casta com nada pode sair, senão com oração e jejum."' },
    { ref: 'Jonas 3:5',      text: '"E os homens de Nínive creram em Deus; e proclamaram um jejum, e vestiram-se de sacos."' },
    { ref: 'Isaías 58:8',    text: '"Então romperá a tua luz como a alva, e a tua cura apressadamente brotará."' },
    { ref: 'Salmo 42:1-2',   text: '"Como o cervo brama pelas correntes das águas, assim suspira a minha alma por ti, ó Deus."' },
    { ref: 'Lucas 4:2',      text: '"E durante quarenta dias foi tentado pelo diabo. E naqueles dias não comeu coisa alguma."' },
    { ref: 'Neemias 1:4',    text: '"Assentei-me e chorei, e lamentei por alguns dias; e estive jejuando e orando perante o Deus dos céus."' },
    { ref: 'Isaías 58:11',   text: '"O Senhor te guiará continuamente, e fartará a tua alma até em lugares áridos."' }
  ];

  /* ----------- RECEITAS / SUBSTITUIÇÕES (Daniel-friendly) ----------- */
  const recipes = [
    {
      name: 'Tigela de Daniel',
      desc: 'Base de quinoa ou arroz integral com legumes assados, sementes de abóbora e azeite.',
      ingredients: ['1 xícara de quinoa cozida', '1 abobrinha em rodelas', '1 cenoura ralada', '1 punhado de espinafre', '2 colheres de sementes de abóbora', 'Azeite extravirgem a gosto', 'Limão e sal marinho']
    },
    {
      name: 'Sopa de lentilha simples',
      desc: 'Quentinha, sustenta bem nos primeiros dias.',
      ingredients: ['1 xícara de lentilha', 'Cebola picada', '2 dentes de alho', '1 cenoura em cubos', '1 talo de salsão (opcional)', 'Cúrcuma, sal e azeite']
    },
    {
      name: 'Café da manhã do profeta',
      desc: 'Para começar o dia leve e desinflamado.',
      ingredients: ['Mamão com chia e linhaça', '1 colher de aveia em flocos', 'Punhado de castanhas', 'Chá de gengibre sem açúcar']
    },
    {
      name: 'Salada quente de grão-de-bico',
      desc: 'Almoço prático e nutritivo.',
      ingredients: ['1 xícara de grão-de-bico cozido', 'Tomate cereja', 'Pepino', 'Folhas verdes', 'Azeite, limão, ervas frescas']
    },
    {
      name: 'Vitamina verde',
      desc: 'Para os dias de mais cansaço — bebida única do dia.',
      ingredients: ['1 banana', '1 punhado de espinafre', '1 colher de pasta de amendoim sem açúcar', 'Água ou leite vegetal sem açúcar', 'Canela a gosto']
    },
    {
      name: 'Caldo de quebra de jejum',
      desc: 'Para o primeiro dia após o jejum — gentil com o estômago.',
      ingredients: ['Cenoura, cebola, alho-poró', 'Aipo (salsão)', 'Gengibre fresco', 'Sal marinho', 'Cozinhar 40 min e coar']
    }
  ];

  /* ----------- DICAS PARA INICIANTES ----------- */
  const beginnerTips = {
    expect: [
      'Fome real nos 2-3 primeiros dias — passa.',
      'Dor de cabeça leve, especialmente se você consome muito café.',
      'Irritabilidade no início — o corpo está protestando, não a sua fé.',
      'A partir do dia 4-5: clareza mental, mais energia e sono melhor.',
      'Mais sensibilidade espiritual: leituras bíblicas "saltam" da página.'
    ],
    warning: [
      'Tontura forte e persistente',
      'Náusea contínua por mais de um dia',
      'Coração acelerado em repouso',
      'Desmaio ou pré-síncope',
      'Confusão mental severa'
    ],
    tips: [
      'Beba água continuamente — pequenos goles ao longo do dia, não muita de uma vez.',
      'Durma mais. O corpo se cura dormindo.',
      'Reduza esforço físico. Caminhadas leves, sim. Treino pesado, não.',
      'Tenha o material de oração à mão (Bíblia, caderno) — substitua os "intervalos de comida" por oração.',
      'Evite sair pra ver comida nos primeiros dias. Não tente provar a si mesmo.',
      'Comece em uma semana de menos compromissos sociais.',
      'Quebrar o jejum mal feito é pior que não jejuar — leve a sério a reentrada.'
    ],
    medicalWarning:
      'Pessoas com diabetes, hipertensão grave, transtornos alimentares, gestantes, lactantes, crianças e adolescentes em crescimento NÃO devem iniciar jejuns prolongados sem acompanhamento médico. Em caso de dúvida, procure orientação profissional antes de começar.'
  };

  /* ----------- BIBLIOTECA DE ORAÇÕES (resumo dos 4 + extras) ----------- */
  const prayersExtra = [
    {
      title: 'Oração de entrega ao começar o jejum',
      text: 'Senhor, hoje começo este jejum. Aceita o pouco que tenho a oferecer: meu apetite, meu tempo, meu silêncio. Não venho negociar. Venho me entregar. Que estes dias me aproximem de Ti mais do que qualquer abundância pudesse fazer. Em nome de Jesus, amém.'
    },
    {
      title: 'Oração para os momentos de fraqueza',
      text: 'Pai, a fome me lembra que sou pó. A fraqueza me lembra que dependo de Ti. Eu não consigo, mas o Teu Espírito em mim consegue. Sustenta-me até o fim. Em nome de Jesus, amém.'
    },
    {
      title: 'Oração de gratidão ao quebrar o jejum',
      text: 'Senhor, obrigado por me sustentar nestes dias. Obrigado pelo que me ensinaste no silêncio, no vazio, na fome. Que o que recebi aqui não se perca quando eu voltar à mesa cheia. Em nome de Jesus, amém.'
    }
  ];

  return { fasts, supportVerses, recipes, beginnerTips, prayersExtra };
})();
