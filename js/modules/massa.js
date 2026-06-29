(function () {
  window.ChemModules = window.ChemModules || {};

  const atomicMasses = {
    H: 1.008, He: 4.003, Li: 6.94, Be: 9.012, B: 10.81, C: 12.011, N: 14.007, O: 15.999,
    F: 18.998, Ne: 20.18, Na: 22.99, Mg: 24.305, Al: 26.982, Si: 28.085, P: 30.974, S: 32.06,
    Cl: 35.45, Ar: 39.948, K: 39.098, Ca: 40.078, Fe: 55.845, Cu: 63.546, Zn: 65.38,
    Ag: 107.868, I: 126.904, Ba: 137.327, Au: 196.967, Hg: 200.592, Pb: 207.2
  };

  const elements = [
    ["H", "Hidrogênio", 1.008, "Gases e ácidos"], ["He", "Hélio", 4.003, "Gás nobre"],
    ["Li", "Lítio", 6.94, "Baterias"], ["Be", "Berílio", 9.012, "Ligas leves"],
    ["B", "Boro", 10.81, "Vidros especiais"], ["C", "Carbono", 12.011, "Vida orgânica"],
    ["N", "Nitrogênio", 14.007, "Ar atmosférico"], ["O", "Oxigênio", 15.999, "Respiração"],
    ["F", "Flúor", 18.998, "Compostos dentais"], ["Ne", "Neônio", 20.18, "Luminosos"],
    ["Na", "Sódio", 22.99, "Sal comum"], ["Mg", "Magnésio", 24.305, "Clorofila"],
    ["Al", "Alumínio", 26.982, "Metais leves"], ["Si", "Silício", 28.085, "Eletrônica"],
    ["P", "Fósforo", 30.974, "DNA e fertilizantes"], ["S", "Enxofre", 32.06, "Proteínas"],
    ["Cl", "Cloro", 35.45, "Sais e tratamento"], ["Ar", "Argônio", 39.948, "Gás nobre"],
    ["K", "Potássio", 39.098, "Impulsos nervosos"], ["Ca", "Cálcio", 40.078, "Ossos"],
    ["Fe", "Ferro", 55.845, "Hemoglobina"], ["Cu", "Cobre", 63.546, "Condutores"],
    ["Zn", "Zinco", 65.38, "Enzimas"], ["Ag", "Prata", 107.868, "Joias e sensores"],
    ["I", "Iodo", 126.904, "Tireoide"], ["Ba", "Bário", 137.327, "Contrastes"],
    ["Au", "Ouro", 196.967, "Eletrônica fina"], ["Hg", "Mercúrio", 200.592, "Metal líquido"],
    ["Pb", "Chumbo", 207.2, "Blindagens"]
  ].map(([symbol, name, mass, use]) => ({ symbol, name, mass, use }));

  function parseFormula(formula) {
    const clean = String(formula || "").replace(/\s/g, "");
    let i = 0;

    function readNumber() {
      let text = "";
      while (/\d/.test(clean[i])) text += clean[i++];
      return text ? Number(text) : 1;
    }

    function merge(target, source, mult) {
      Object.keys(source).forEach((symbol) => {
        target[symbol] = (target[symbol] || 0) + source[symbol] * mult;
      });
    }

    function group() {
      const counts = {};

      while (i < clean.length && clean[i] !== ")") {
        if (clean[i] === "(") {
          i += 1;
          const inside = group();
          if (clean[i] !== ")") throw new Error("Parêntese não fechado.");
          i += 1;
          merge(counts, inside, readNumber());
          continue;
        }

        const first = clean[i++];
        if (!/[A-Z]/.test(first)) throw new Error("Use símbolos químicos válidos, como H2O ou Ca(OH)2.");

        let symbol = first;
        if (/[a-z]/.test(clean[i])) symbol += clean[i++];

        if (!atomicMasses[symbol]) throw new Error(`Elemento ${symbol} não cadastrado.`);
        counts[symbol] = (counts[symbol] || 0) + readNumber();
      }

      return counts;
    }

    const counts = group();
    if (i !== clean.length) throw new Error("Fórmula inválida.");

    const mass = Object.keys(counts).reduce((sum, symbol) => sum + atomicMasses[symbol] * counts[symbol], 0);
    return { counts, mass };
  }

  window.Chemistry = { atomicMasses, elements, parseFormula };

  ChemModules.massa = {
    id: "massa",
    title: "Massa Molecular",
    shortTitle: "Massa",
    icon: "fa-atom",
    color: "#2f80ed",
    gradient: "linear-gradient(135deg, #2f80ed, #00a7a7)",
    summary: "Entenda como somar massas atômicas e calcular a massa de fórmulas químicas.",
    difficulty: "Iniciante",
    estimatedMinutes: 28,
    concepts: ["Massa atômica", "Tabela periódica", "Índices", "Soma das massas", "Fórmulas"],
    lessons: [
      {
        id: "massa-1",
        title: "Massa atômica",
        body: "A massa atômica indica a massa média dos átomos de um elemento. Ela aparece na tabela periódica e costuma ser medida em unidade de massa atômica.",
        formula: "Massa molecular = soma das massas atômicas de todos os átomos da fórmula",
        example: "Na água, H2O, existem 2 átomos de H e 1 átomo de O. Então: 2 x 1 + 16 = 18 u.",
        analogy: "É como montar uma cesta: se você coloca 2 maçãs e 1 laranja, o peso total é a soma dos pesos de cada item.",
        curiosity: "Os valores da tabela são médias porque muitos elementos têm isótopos naturais.",
        mistakes: ["Somar o índice ao invés de multiplicar.", "Ignorar parênteses.", "Arredondar cedo demais."]
      },
      {
        id: "massa-2",
        title: "Tabela periódica como mapa",
        body: "Cada quadrado da tabela traz o símbolo, o número atômico e a massa. Para cálculos escolares, geralmente usamos massas arredondadas.",
        formula: "C = 12, H = 1, O = 16, Na = 23, Cl = 35,5",
        example: "CO2: C vale 12 e O vale 16. Como há dois oxigênios, 12 + 2 x 16 = 44 u.",
        analogy: "A tabela funciona como uma lista de preços: cada elemento tem um valor que você consulta antes de somar.",
        curiosity: "Mendeleev deixou espaços vazios para elementos que ainda seriam descobertos.",
        mistakes: ["Usar número atômico no lugar da massa.", "Confundir símbolo Co com CO.", "Esquecer letras minúsculas."]
      },
      {
        id: "massa-3",
        title: "Parênteses e índices",
        body: "Quando uma fórmula tem parênteses, o índice fora deles multiplica todos os elementos do grupo interno.",
        formula: "Ca(OH)2 = Ca + 2 x O + 2 x H",
        example: "Ca(OH)2 = 40 + 2 x 16 + 2 x 1 = 74 u.",
        analogy: "É como comprar 2 kits iguais. Cada kit tem O e H, então tudo dentro do kit dobra.",
        curiosity: "Hidróxidos, sais hidratados e complexos usam muito essa lógica.",
        mistakes: ["Multiplicar só o último elemento.", "Esquecer o átomo fora do parêntese.", "Trocar índice por coeficiente."]
      },
      {
        id: "massa-4",
        title: "Da fórmula ao resultado",
        body: "O caminho seguro é listar os elementos, contar quantos átomos há de cada um, multiplicar pela massa e somar.",
        formula: "C6H12O6 = 6 x 12 + 12 x 1 + 6 x 16 = 180 u",
        example: "Glicose tem 6 carbonos, 12 hidrogênios e 6 oxigênios.",
        analogy: "Pense em uma nota fiscal: quantidade x valor unitário, depois soma total.",
        curiosity: "A massa molecular ajuda a converter gramas em mols.",
        mistakes: ["Pular a etapa de contagem.", "Usar vírgulas de modo inconsistente.", "Não conferir se todos os elementos entraram."]
      }
    ],
    activities: {
      guided: [
        { type: "choice", question: "Qual é a massa molecular aproximada de H2O?", options: ["17 u", "18 u", "20 u", "34 u"], answer: 1, xp: 12, explanation: "H2O tem 2 H e 1 O: 2 x 1 + 16 = 18 u." },
        { type: "choice", question: "Em CO2, por que o oxigênio é multiplicado por 2?", options: ["Porque O vale 2", "Porque há índice 2 após O", "Porque carbono vale 2", "Porque é gás"], answer: 1, xp: 12, explanation: "O índice indica a quantidade de átomos do elemento anterior." },
        { type: "typing", question: "Calcule a massa aproximada de NH3.", answers: ["17", "17u", "17 u", "17 g/mol"], xp: 14, explanation: "N = 14 e H3 = 3 x 1. Total = 17." }
      ],
      quiz: [
        { type: "choice", question: "Massa aproximada de NaCl:", options: ["35,5 u", "58,5 u", "23 u", "46 u"], answer: 1, xp: 16, explanation: "Na = 23 e Cl = 35,5. Total = 58,5 u." },
        { type: "choice", question: "Massa aproximada de CH4:", options: ["12 u", "14 u", "16 u", "20 u"], answer: 2, xp: 16, explanation: "C = 12 e H4 = 4. Total = 16 u." },
        { type: "choice", question: "Massa aproximada de H2SO4:", options: ["98 u", "96 u", "64 u", "118 u"], answer: 0, xp: 18, explanation: "2 x 1 + 32 + 4 x 16 = 98 u." },
        { type: "choice", question: "Massa aproximada de C6H12O6:", options: ["120 u", "160 u", "180 u", "198 u"], answer: 2, xp: 18, explanation: "6 x 12 + 12 x 1 + 6 x 16 = 180 u." }
      ],
      flashcards: [
        { front: "Massa atômica", back: "Massa média dos átomos de um elemento." },
        { front: "Índice", back: "Número pequeno que indica quantos átomos há na fórmula." },
        { front: "Massa molecular", back: "Soma das massas atômicas dos átomos da substância." },
        { front: "Ca(OH)2", back: "O índice 2 multiplica O e H." }
      ],
      dragdrop: {
        prompt: "Associe cada termo ao significado correto.",
        pairs: [
          { term: "H2O", match: "2 H e 1 O" },
          { term: "CO2", match: "1 C e 2 O" },
          { term: "Ca(OH)2", match: "1 Ca, 2 O e 2 H" },
          { term: "NaCl", match: "1 Na e 1 Cl" }
        ]
      },
      complete: [
        { type: "typing", question: "Complete: H2O = 2 x 1 + 1 x 16 = ___ u.", answers: ["18", "18u", "18 u"], xp: 14, explanation: "2 + 16 = 18." },
        { type: "typing", question: "Complete: CO2 = 12 + 2 x 16 = ___ u.", answers: ["44", "44u", "44 u"], xp: 14, explanation: "12 + 32 = 44." }
      ],
      typing: [
        { type: "typing", question: "Digite a massa aproximada de O2.", answers: ["32", "32u", "32 u", "32 g/mol"], xp: 16, explanation: "O2 tem 2 oxigênios: 2 x 16 = 32." },
        { type: "typing", question: "Digite a massa aproximada de HCl.", answers: ["36,5", "36.5", "36,5u", "36.5u"], xp: 16, explanation: "H = 1 e Cl = 35,5. Total = 36,5." }
      ],
      truefalse: [
        { type: "truefalse", question: "Em H2SO4 existem 4 átomos de oxigênio.", answer: true, xp: 10, explanation: "O índice 4 pertence ao oxigênio." },
        { type: "truefalse", question: "Em Ca(OH)2 existe apenas 1 átomo de hidrogênio.", answer: false, xp: 10, explanation: "O parêntese multiplicado por 2 gera 2 hidrogênios." },
        { type: "truefalse", question: "A massa molecular é obtida pela soma das massas dos átomos.", answer: true, xp: 10, explanation: "Essa é a ideia central do cálculo." }
      ],
      challenge: [
        { type: "typing", question: "Desafio: calcule a massa aproximada de Ca(OH)2.", answers: ["74", "74u", "74 u", "74 g/mol"], xp: 28, explanation: "Ca = 40, O2 = 32, H2 = 2. Total = 74." },
        { type: "typing", question: "Desafio: calcule a massa aproximada de Al2(SO4)3.", answers: ["342", "342u", "342 u"], xp: 35, explanation: "Al2 = 54, S3 = 96, O12 = 192. Total = 342." }
      ]
    }
  };
})();