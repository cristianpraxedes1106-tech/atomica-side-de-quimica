(function () {
  window.ChemModules = window.ChemModules || {};

  ChemModules.balanceamento = {
    id: "balanceamento",
    title: "Balanceamento",
    shortTitle: "Balancear",
    icon: "fa-scale-balanced",
    color: "#ff7a59",
    gradient: "linear-gradient(135deg, #ff7a59, #ef476f)",
    summary: "Use coeficientes para conservar átomos em reagentes e produtos.",
    difficulty: "Intermediário",
    estimatedMinutes: 36,
    concepts: ["Conservação da massa", "Coeficientes", "Reagentes", "Produtos", "Equações"],
    lessons: [
      {
        id: "bal-1",
        title: "Conservação da massa",
        body: "Em uma reação química, átomos não desaparecem. Eles apenas se reorganizam em novas substâncias.",
        formula: "Átomos nos reagentes = átomos nos produtos",
        example: "H2 + O2 -> H2O não está balanceada, porque há 2 oxigênios nos reagentes e 1 nos produtos.",
        analogy: "É como reorganizar peças de montar: as peças mudam de lugar, mas a quantidade total continua.",
        curiosity: "Lavoisier ajudou a consolidar a ideia de conservação da massa.",
        mistakes: ["Alterar índices da fórmula.", "Balancear só um elemento.", "Esquecer moléculas diatômicas."]
      },
      {
        id: "bal-2",
        title: "Coeficientes",
        body: "Coeficientes ficam antes da fórmula e multiplicam todos os átomos dela.",
        formula: "2H2O significa 4 H e 2 O",
        example: "2H2 + O2 -> 2H2O tem 4 H e 2 O em cada lado.",
        analogy: "Coeficiente é a quantidade de pacotes. O índice diz o que vem dentro de cada pacote.",
        curiosity: "Coeficientes podem ser temporariamente fracionários, mas a resposta final costuma usar inteiros.",
        mistakes: ["Trocar coeficiente por índice.", "Colocar coeficiente no meio da fórmula.", "Não simplificar ao final."]
      },
      {
        id: "bal-3",
        title: "Passo a passo",
        body: "Comece pelos elementos que aparecem em menos substâncias. Deixe H e O para o final quando aparecerem em muitos compostos.",
        formula: "1. Liste átomos | 2. Ajuste coeficientes | 3. Confira | 4. Simplifique",
        example: "Fe + O2 -> Fe2O3 fica 4Fe + 3O2 -> 2Fe2O3.",
        analogy: "É um ajuste fino: mexer em uma peça altera várias contagens.",
        curiosity: "Métodos algébricos ajudam em equações mais longas.",
        mistakes: ["Não conferir ambos os lados.", "Parar antes de igualar tudo.", "Criar substâncias que não existem."]
      },
      {
        id: "bal-4",
        title: "Editor mental",
        body: "Ao testar coeficientes, conte elementos após cada mudança. A melhor resposta é a menor proporção inteira.",
        formula: "CH4 + 2O2 -> CO2 + 2H2O",
        example: "Combustão do metano: C já está ok, H pede 2H2O, depois O pede 2O2.",
        analogy: "Pense em uma balança: ajuste pesos sem alterar o conteúdo de cada item.",
        curiosity: "Combustões completas geram CO2 e H2O.",
        mistakes: ["Balancear oxigênio antes do carbono na combustão.", "Usar coeficientes desnecessariamente grandes.", "Ignorar menor proporção."]
      }
    ],
    balanceEditor: [
      { id: "b1", equation: "H2 + O2 -> H2O", species: ["H2", "O2", "H2O"], operators: ["+", "->"], solution: [2, 1, 2] },
      { id: "b2", equation: "N2 + H2 -> NH3", species: ["N2", "H2", "NH3"], operators: ["+", "->"], solution: [1, 3, 2] },
      { id: "b3", equation: "Fe + O2 -> Fe2O3", species: ["Fe", "O2", "Fe2O3"], operators: ["+", "->"], solution: [4, 3, 2] },
      { id: "b4", equation: "CH4 + O2 -> CO2 + H2O", species: ["CH4", "O2", "CO2", "H2O"], operators: ["+", "->", "+"], solution: [1, 2, 1, 2] }
    ],
    activities: {
      guided: [
        { type: "choice", question: "O que pode ser alterado ao balancear uma equação?", options: ["Índices", "Símbolos", "Coeficientes", "Cargas nucleares"], answer: 2, xp: 12, explanation: "A fórmula das substâncias não muda. Ajustamos apenas coeficientes." },
        { type: "choice", question: "Em 3CO2 há quantos oxigênios?", options: ["2", "3", "5", "6"], answer: 3, xp: 12, explanation: "Cada CO2 tem 2 O. 3 x 2 = 6." },
        { type: "typing", question: "Complete o coeficiente do produto: 2H2 + O2 -> ___H2O.", answers: ["2"], xp: 14, explanation: "São necessárias 2 moléculas de água." }
      ],
      quiz: [
        { type: "choice", question: "Balanceie: N2 + H2 -> NH3", options: ["N2 + H2 -> NH3", "N2 + 3H2 -> 2NH3", "2N2 + H2 -> NH3", "N2 + 2H2 -> 3NH3"], answer: 1, xp: 18, explanation: "1 N2, 3 H2 e 2 NH3 conservam N e H." },
        { type: "choice", question: "Balanceie: CH4 + O2 -> CO2 + H2O", options: ["CH4 + O2 -> CO2 + H2O", "CH4 + 2O2 -> CO2 + 2H2O", "2CH4 + O2 -> CO2 + H2O", "CH4 + 3O2 -> CO2 + H2O"], answer: 1, xp: 20, explanation: "C=1, H=4, O=4 em ambos os lados." },
        { type: "choice", question: "Balanceie: Fe + O2 -> Fe2O3", options: ["2Fe + O2 -> Fe2O3", "4Fe + 3O2 -> 2Fe2O3", "Fe + 3O2 -> Fe2O3", "3Fe + O2 -> Fe2O3"], answer: 1, xp: 22, explanation: "4 Fe e 6 O em cada lado." },
        { type: "choice", question: "Por que não alteramos H2O para H2O2?", options: ["Porque muda a substância", "Porque fica bonito", "Porque coeficiente não existe", "Porque massa some"], answer: 0, xp: 16, explanation: "Alterar índice transforma água em peróxido de hidrogênio." }
      ],
      flashcards: [
        { front: "Coeficiente", back: "Número antes da fórmula que multiplica a substância inteira." },
        { front: "Índice", back: "Número pequeno dentro da fórmula que não deve ser alterado." },
        { front: "Conservação da massa", back: "A quantidade de átomos deve ser igual nos dois lados." },
        { front: "Menor proporção", back: "Coeficientes finais devem ser inteiros e simplificados." }
      ],
      dragdrop: {
        prompt: "Associe a equação ao conjunto de coeficientes.",
        pairs: [
          { term: "H2 + O2 -> H2O", match: "2, 1, 2" },
          { term: "N2 + H2 -> NH3", match: "1, 3, 2" },
          { term: "Fe + O2 -> Fe2O3", match: "4, 3, 2" },
          { term: "CH4 + O2 -> CO2 + H2O", match: "1, 2, 1, 2" }
        ]
      },
      complete: [
        { type: "typing", question: "Complete: ___Fe + 3O2 -> 2Fe2O3.", answers: ["4"], xp: 16, explanation: "2Fe2O3 contém 4 átomos de Fe." },
        { type: "typing", question: "Complete: N2 + ___H2 -> 2NH3.", answers: ["3"], xp: 16, explanation: "2NH3 tem 6 H, então precisa de 3H2." }
      ],
      typing: [
        { type: "typing", question: "Digite os coeficientes de H2 + O2 -> H2O separados por vírgula.", answers: ["2,1,2", "2 1 2", "2-1-2"], xp: 20, explanation: "2H2 + O2 -> 2H2O." },
        { type: "typing", question: "Digite os coeficientes de CH4 + O2 -> CO2 + H2O.", answers: ["1,2,1,2", "1 2 1 2", "1-2-1-2"], xp: 22, explanation: "CH4 + 2O2 -> CO2 + 2H2O." }
      ],
      truefalse: [
        { type: "truefalse", question: "Coeficientes multiplicam todos os átomos da fórmula.", answer: true, xp: 10, explanation: "2H2O tem 4 H e 2 O." },
        { type: "truefalse", question: "Podemos trocar O2 por O3 para balancear.", answer: false, xp: 10, explanation: "Isso muda a substância." },
        { type: "truefalse", question: "A equação balanceada conserva átomos.", answer: true, xp: 10, explanation: "Essa é a regra principal." }
      ],
      challenge: [
        { type: "typing", question: "Desafio: coeficientes de Al + O2 -> Al2O3.", answers: ["4,3,2", "4 3 2"], xp: 30, explanation: "4Al + 3O2 -> 2Al2O3." },
        { type: "typing", question: "Desafio: coeficientes de C2H6 + O2 -> CO2 + H2O.", answers: ["2,7,4,6", "2 7 4 6"], xp: 36, explanation: "2C2H6 + 7O2 -> 4CO2 + 6H2O." }
      ]
    }
  };
})();