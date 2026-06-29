(function () {
  window.ChemModules = window.ChemModules || {};

  ChemModules.mol = {
    id: "mol",
    title: "Número de Mol",
    shortTitle: "Mol",
    icon: "fa-infinity",
    color: "#00a7a7",
    gradient: "linear-gradient(135deg, #00a7a7, #26b26f)",
    summary: "Aprenda a converter massa, partículas e quantidade de matéria usando o mol.",
    difficulty: "Intermediário",
    estimatedMinutes: 32,
    concepts: ["Mol", "Avogadro", "Massa molar", "Partículas", "Conversões"],
    lessons: [
      {
        id: "mol-1",
        title: "O que é mol",
        body: "Mol é uma unidade de quantidade de matéria. Um mol representa um pacote gigantesco de partículas.",
        formula: "1 mol = 6,02 x 10^23 partículas",
        example: "1 mol de moléculas de água contém 6,02 x 10^23 moléculas de H2O.",
        analogy: "Assim como uma dúzia significa 12 unidades, um mol significa 6,02 x 10^23 unidades.",
        curiosity: "A constante de Avogadro conecta o mundo microscópico ao mundo medido em laboratório.",
        mistakes: ["Tratar mol como massa.", "Esquecer que pode ser átomo, molécula ou íon.", "Arredondar demais o 6,02."]
      },
      {
        id: "mol-2",
        title: "Massa molar",
        body: "A massa molar é numericamente igual à massa molecular, mas expressa em g/mol.",
        formula: "n = m / M",
        example: "18 g de água correspondem a 1 mol, pois M(H2O) = 18 g/mol.",
        analogy: "Se cada caixa pesa 18 g, 36 g são 2 caixas.",
        curiosity: "Essa relação é uma das mais usadas em cálculos químicos.",
        mistakes: ["Usar massa molecular sem unidade.", "Inverter m e M.", "Não calcular a massa molar antes."]
      },
      {
        id: "mol-3",
        title: "Número de partículas",
        body: "Depois de achar o número de mols, você pode calcular partículas multiplicando pela constante de Avogadro.",
        formula: "N = n x 6,02 x 10^23",
        example: "2 mol de CO2 têm 1,204 x 10^24 moléculas.",
        analogy: "É como converter caixas em itens: caixas x itens por caixa.",
        curiosity: "Um mol de grãos de areia seria muito maior que qualquer praia.",
        mistakes: ["Somar com Avogadro em vez de multiplicar.", "Confundir N com nitrogênio.", "Esquecer potência de 10."]
      },
      {
        id: "mol-4",
        title: "Roteiro de conversão",
        body: "Identifique o que foi dado, escolha a fórmula e isole a incógnita. Em muitos exercícios, massa vira mol e mol vira partículas.",
        formula: "m = n x M | n = N / NA",
        example: "90 g de H2O: n = 90 / 18 = 5 mol.",
        analogy: "Você troca de moeda usando uma taxa fixa.",
        curiosity: "A estequiometria usa mol como língua comum entre substâncias.",
        mistakes: ["Misturar gramas diretamente com moléculas.", "Não escrever unidades.", "Usar massa molar da substância errada."]
      }
    ],
    activities: {
      guided: [
        { type: "choice", question: "Quantas partículas existem em 1 mol?", options: ["6,02 x 10^23", "1 x 10^23", "12", "22,4"], answer: 0, xp: 12, explanation: "1 mol corresponde à constante de Avogadro." },
        { type: "typing", question: "Quantos mols há em 36 g de H2O? M = 18 g/mol.", answers: ["2", "2 mol", "2mols"], xp: 14, explanation: "n = m / M = 36 / 18 = 2 mol." },
        { type: "choice", question: "Qual fórmula calcula mol a partir da massa?", options: ["n = m / M", "m = n / M", "N = M / n", "n = M / m"], answer: 0, xp: 12, explanation: "Quantidade de matéria é massa dividida pela massa molar." }
      ],
      quiz: [
        { type: "choice", question: "Qual a massa de 3 mol de CO2? M = 44 g/mol.", options: ["44 g", "88 g", "132 g", "144 g"], answer: 2, xp: 18, explanation: "m = n x M = 3 x 44 = 132 g." },
        { type: "choice", question: "2 mol equivalem a aproximadamente:", options: ["6,02 x 10^23 partículas", "1,204 x 10^24 partículas", "12,04 partículas", "3,01 x 10^23 partículas"], answer: 1, xp: 18, explanation: "2 x 6,02 x 10^23 = 1,204 x 10^24." },
        { type: "choice", question: "Em 9 g de H2O há:", options: ["0,5 mol", "1 mol", "2 mol", "18 mol"], answer: 0, xp: 18, explanation: "n = 9 / 18 = 0,5 mol." },
        { type: "choice", question: "Se n = 4 mol e M = 25 g/mol, então m =", options: ["6,25 g", "25 g", "100 g", "400 g"], answer: 2, xp: 16, explanation: "m = n x M = 4 x 25 = 100 g." }
      ],
      flashcards: [
        { front: "Mol", back: "Quantidade de matéria equivalente a 6,02 x 10^23 entidades." },
        { front: "Constante de Avogadro", back: "6,02 x 10^23 partículas por mol." },
        { front: "n = m / M", back: "Mols = massa dividida pela massa molar." },
        { front: "N = n x NA", back: "Partículas = mols vezes constante de Avogadro." }
      ],
      dragdrop: {
        prompt: "Ligue fórmula e uso.",
        pairs: [
          { term: "n = m / M", match: "Achar mol pela massa" },
          { term: "m = n x M", match: "Achar massa" },
          { term: "N = n x NA", match: "Achar partículas" },
          { term: "NA", match: "6,02 x 10^23" }
        ]
      },
      complete: [
        { type: "typing", question: "Complete: 54 g de H2O correspondem a ___ mol.", answers: ["3", "3 mol", "3mols"], xp: 16, explanation: "54 / 18 = 3." },
        { type: "typing", question: "Complete: 0,5 mol contém ___ x 10^23 partículas.", answers: ["3,01", "3.01", "3,011", "3.011"], xp: 18, explanation: "0,5 x 6,02 = 3,01." }
      ],
      typing: [
        { type: "typing", question: "Digite o número de mols em 88 g de CO2. M = 44 g/mol.", answers: ["2", "2 mol", "2mols"], xp: 18, explanation: "88 / 44 = 2 mol." },
        { type: "typing", question: "Digite a massa de 0,25 mol de NaCl. M = 58,5 g/mol.", answers: ["14,625", "14.625", "14,6", "14.6"], xp: 20, explanation: "m = 0,25 x 58,5 = 14,625 g." }
      ],
      truefalse: [
        { type: "truefalse", question: "Mol mede quantidade de matéria.", answer: true, xp: 10, explanation: "Sim, é uma unidade de quantidade." },
        { type: "truefalse", question: "A constante de Avogadro vale exatamente 12.", answer: false, xp: 10, explanation: "Usamos aproximadamente 6,02 x 10^23." },
        { type: "truefalse", question: "A massa molar é expressa em g/mol.", answer: true, xp: 10, explanation: "Essa é a unidade padrão nos exercícios." }
      ],
      challenge: [
        { type: "typing", question: "Desafio: quantos mols há em 180 g de glicose? M = 180 g/mol.", answers: ["1", "1 mol"], xp: 24, explanation: "180 / 180 = 1 mol." },
        { type: "typing", question: "Desafio: 3,01 x 10^23 moléculas correspondem a quantos mols?", answers: ["0,5", "0.5", "1/2"], xp: 28, explanation: "É metade de 6,02 x 10^23." }
      ]
    }
  };
})();