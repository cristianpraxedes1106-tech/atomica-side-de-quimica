(function () {
  window.ChemModules = window.ChemModules || {};

  ChemModules.estequiometria = {
    id: "estequiometria",
    title: "Cálculo Estequiométrico",
    shortTitle: "Estequiometria",
    icon: "fa-vial-circle-check",
    color: "#7c5cff",
    gradient: "linear-gradient(135deg, #7c5cff, #2f80ed)",
    summary: "Resolva relações entre reagentes e produtos usando mol, massa molar e proporções.",
    difficulty: "Avançado",
    estimatedMinutes: 45,
    concepts: ["Relação molar", "Regra de três", "Conversão massa-mol", "Reagente limitante", "Rendimento"],
    lessons: [
      {
        id: "est-1",
        title: "Relações molares",
        body: "Coeficientes da equação balanceada mostram a proporção em mol entre substâncias.",
        formula: "2H2 + O2 -> 2H2O significa 2 mol H2 : 1 mol O2 : 2 mol H2O",
        example: "Se reagem 4 mol de H2, formam-se 4 mol de H2O.",
        analogy: "É uma receita: 2 medidas de H2 combinam com 1 medida de O2.",
        curiosity: "A proporção vem da equação balanceada, não da fórmula isolada.",
        mistakes: ["Usar equação não balanceada.", "Comparar massas diretamente.", "Ignorar coeficientes."]
      },
      {
        id: "est-2",
        title: "Regra de três",
        body: "Depois de converter para mol, aplique a proporção da equação e converta para a unidade pedida.",
        formula: "mol conhecido / coeficiente conhecido = mol desejado / coeficiente desejado",
        example: "N2 + 3H2 -> 2NH3. Com 6 mol H2: 6/3 = x/2, x = 4 mol NH3.",
        analogy: "Se a receita dobra, todos os ingredientes e produtos dobram.",
        curiosity: "A estequiometria é usada em indústria para prever produção.",
        mistakes: ["Montar proporção invertida.", "Esquecer o coeficiente 1.", "Misturar grama com mol na mesma regra."]
      },
      {
        id: "est-3",
        title: "Massa para massa",
        body: "Quando o problema dá massa e pede massa, o caminho mais seguro é: massa -> mol -> proporção -> massa.",
        formula: "m / M -> mol -> proporção -> mol x M",
        example: "88 g CO2 são 2 mol. Em uma reação 1:1, isso corresponde a 2 mol da outra substância.",
        analogy: "Você traduz para mol, conversa em mol, depois traduz de volta.",
        curiosity: "Mol é a linguagem comum entre substâncias diferentes.",
        mistakes: ["Usar massas molares como se fossem coeficientes.", "Pular a conversão para mol.", "Não identificar a substância pedida."]
      },
      {
        id: "est-4",
        title: "Exemplos resolvidos",
        body: "Exemplo 1: 2H2 + O2 -> 2H2O. 4 g H2 = 2 mol H2, então forma 2 mol H2O = 36 g. Exemplo 2: CaCO3 -> CaO + CO2. 100 g CaCO3 = 1 mol, então forma 44 g CO2.",
        formula: "Sempre confira: balancear, converter, comparar, converter.",
        example: "Na combustão CH4 + 2O2 -> CO2 + 2H2O, 16 g CH4 formam 44 g CO2.",
        analogy: "É uma viagem com escalas obrigatórias: gramas, mols, proporção, gramas.",
        curiosity: "Cálculos de rendimento comparam o resultado real com o teórico.",
        mistakes: ["Usar reação sem balancear.", "Confundir produto com reagente.", "Não checar unidades no final."]
      }
    ],
    activities: {
      guided: [
        { type: "choice", question: "Em 2H2 + O2 -> 2H2O, a proporção H2:H2O é:", options: ["1:1", "2:1", "1:2", "3:2"], answer: 0, xp: 14, explanation: "2 mol H2 formam 2 mol H2O, então a proporção simplificada é 1:1." },
        { type: "typing", question: "N2 + 3H2 -> 2NH3. Quantos mols de NH3 se formam com 3 mol de H2?", answers: ["2", "2 mol"], xp: 18, explanation: "3 mol H2 formam 2 mol NH3." },
        { type: "choice", question: "Qual é o primeiro passo em um cálculo estequiométrico?", options: ["Balancear a equação", "Escolher uma cor", "Ignorar mol", "Somar todos os índices"], answer: 0, xp: 12, explanation: "Sem equação balanceada, a proporção fica errada." }
      ],
      quiz: [
        { type: "choice", question: "2H2 + O2 -> 2H2O. Quantos mols de O2 reagem com 4 mol de H2?", options: ["1", "2", "4", "8"], answer: 1, xp: 20, explanation: "A proporção H2:O2 é 2:1. Se H2 dobra para 4, O2 dobra para 2." },
        { type: "choice", question: "N2 + 3H2 -> 2NH3. Com 1 mol N2, formam-se:", options: ["1 mol NH3", "2 mol NH3", "3 mol NH3", "6 mol NH3"], answer: 1, xp: 18, explanation: "O coeficiente do NH3 é 2." },
        { type: "choice", question: "CH4 + 2O2 -> CO2 + 2H2O. 1 mol CH4 forma:", options: ["1 mol CO2", "2 mol CO2", "4 mol CO2", "0,5 mol CO2"], answer: 0, xp: 18, explanation: "A proporção CH4:CO2 é 1:1." },
        { type: "choice", question: "CaCO3 -> CaO + CO2. 2 mol CaCO3 formam quantos mols de CO2?", options: ["1", "2", "3", "4"], answer: 1, xp: 18, explanation: "A proporção é 1:1." }
      ],
      flashcards: [
        { front: "Relação molar", back: "Proporção entre substâncias dada pelos coeficientes." },
        { front: "Massa -> mol", back: "Use n = m / M." },
        { front: "Mol -> massa", back: "Use m = n x M." },
        { front: "Caminho massa-massa", back: "Massa, mol, proporção, mol, massa." }
      ],
      dragdrop: {
        prompt: "Associe etapa e função.",
        pairs: [
          { term: "Balancear", match: "Obter proporção correta" },
          { term: "Converter para mol", match: "Entrar na linguagem da reação" },
          { term: "Regra de três", match: "Aplicar coeficientes" },
          { term: "Converter para massa", match: "Responder em gramas" }
        ]
      },
      complete: [
        { type: "typing", question: "Complete: em N2 + 3H2 -> 2NH3, 6 mol de H2 formam ___ mol de NH3.", answers: ["4", "4 mol"], xp: 18, explanation: "6/3 = x/2. x = 4." },
        { type: "typing", question: "Complete: em CH4 + 2O2 -> CO2 + 2H2O, 2 mol de CH4 formam ___ mol de CO2.", answers: ["2", "2 mol"], xp: 18, explanation: "A proporção é 1:1." }
      ],
      typing: [
        { type: "typing", question: "2H2 + O2 -> 2H2O. Quantos gramas de água se formam com 4 g de H2? M(H2)=2, M(H2O)=18.", answers: ["36", "36g", "36 g"], xp: 26, explanation: "4 g H2 = 2 mol H2. A proporção com H2O é 1:1, então 2 mol H2O = 36 g." },
        { type: "typing", question: "CaCO3 -> CaO + CO2. 100 g de CaCO3 formam quantos g de CO2? M(CaCO3)=100, M(CO2)=44.", answers: ["44", "44g", "44 g"], xp: 26, explanation: "100 g CaCO3 = 1 mol. Proporção 1:1 gera 1 mol CO2 = 44 g." }
      ],
      truefalse: [
        { type: "truefalse", question: "Coeficientes da equação balanceada indicam relações em mol.", answer: true, xp: 10, explanation: "Eles são a base da proporção estequiométrica." },
        { type: "truefalse", question: "É seguro fazer regra de três com gramas de substâncias diferentes sem converter para mol.", answer: false, xp: 10, explanation: "Substâncias diferentes têm massas molares diferentes." },
        { type: "truefalse", question: "Mol ajuda a comparar quantidades de substâncias diferentes.", answer: true, xp: 10, explanation: "Por isso ele é central na estequiometria." }
      ],
      challenge: [
        { type: "typing", question: "Desafio: 16 g de CH4 formam quantos g de CO2? CH4 + 2O2 -> CO2 + 2H2O. M(CH4)=16, M(CO2)=44.", answers: ["44", "44g", "44 g"], xp: 34, explanation: "16 g CH4 = 1 mol, que forma 1 mol CO2 = 44 g." },
        { type: "typing", question: "Desafio: 10 mol de H2 formam quantos mols de NH3? N2 + 3H2 -> 2NH3.", answers: ["6,67", "6.67", "6,666", "6.666"], xp: 36, explanation: "10/3 = x/2. x = 20/3 = 6,67 mol." }
      ]
    }
  };
})();