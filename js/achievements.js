(function () {
  const defs = [
    { id: "primeiro-acerto", title: "Primeiro Acerto", icon: "fa-check", xp: 20, desc: "Acerte qualquer atividade.", test: (s) => s.stats.correct >= 1 },
    { id: "dez-acertos", title: "10 Acertos", icon: "fa-bolt", xp: 40, desc: "Some 10 respostas corretas.", test: (s) => s.stats.correct >= 10 },
    { id: "cem-questoes", title: "100 Questões", icon: "fa-layer-group", xp: 120, desc: "Responda 100 questões.", test: (s) => s.stats.questions >= 100 },
    { id: "combo-10", title: "10 Acertos Seguidos", icon: "fa-fire", xp: 90, desc: "Mantenha uma sequência de 10.", test: (s) => s.stats.bestStreak >= 10 },
    { id: "sequencia-3", title: "Trinca Diária", icon: "fa-calendar-check", xp: 60, desc: "Estude por 3 dias seguidos.", test: (s) => s.user.streak >= 3 },
    { id: "sequencia-7", title: "Semana de Química", icon: "fa-calendar-days", xp: 140, desc: "Estude por 7 dias seguidos.", test: (s) => s.user.streak >= 7 },
    { id: "nivel-3", title: "Laboratório Aberto", icon: "fa-flask", xp: 50, desc: "Chegue ao nível 3.", test: (s) => s.user.level >= 3 },
    { id: "nivel-5", title: "Pesquisador", icon: "fa-microscope", xp: 120, desc: "Chegue ao nível 5.", test: (s) => s.user.level >= 5 },
    { id: "massa-especialista", title: "Especialista em Massa Molecular", icon: "fa-atom", xp: 80, desc: "Acerte 12 atividades de massa molecular.", test: (s) => s.stats.byModule.massa.correct >= 12 },
    { id: "mol-guardiao", title: "Guardião do Mol", icon: "fa-infinity", xp: 80, desc: "Acerte 12 atividades de mol.", test: (s) => s.stats.byModule.mol.correct >= 12 },
    { id: "balanceamento-mestre", title: "Mestre do Balanceamento", icon: "fa-scale-balanced", xp: 90, desc: "Acerte 12 atividades de balanceamento.", test: (s) => s.stats.byModule.balanceamento.correct >= 12 },
    { id: "esteq-rei", title: "Rei da Estequiometria", icon: "fa-crown", xp: 110, desc: "Acerte 12 atividades de estequiometria.", test: (s) => s.stats.byModule.estequiometria.correct >= 12 },
    { id: "modulo-massa", title: "Massa Concluída", icon: "fa-medal", xp: 70, desc: "Finalize o módulo Massa Molecular.", test: (s) => s.stats.completedModules.includes("massa") },
    { id: "modulo-mol", title: "Mol Concluído", icon: "fa-medal", xp: 70, desc: "Finalize o módulo Número de Mol.", test: (s) => s.stats.completedModules.includes("mol") },
    { id: "modulo-balanceamento", title: "Balanceamento Concluído", icon: "fa-medal", xp: 80, desc: "Finalize o módulo Balanceamento.", test: (s) => s.stats.completedModules.includes("balanceamento") },
    { id: "modulo-esteq", title: "Estequiometria Concluída", icon: "fa-medal", xp: 90, desc: "Finalize o módulo Estequiometria.", test: (s) => s.stats.completedModules.includes("estequiometria") },
    { id: "todos-modulos", title: "Trilha Completa", icon: "fa-trophy", xp: 200, desc: "Conclua os quatro módulos.", test: (s) => s.stats.completedModules.length >= 4 },
    { id: "quiz-10", title: "Maratonista do Quiz", icon: "fa-circle-question", xp: 60, desc: "Jogue 10 quizzes.", test: (s) => (s.stats.gamesPlayed.quiz || 0) >= 10 },
    { id: "flash-10", title: "Memória Atômica", icon: "fa-clone", xp: 50, desc: "Use flashcards 10 vezes.", test: (s) => (s.stats.gamesPlayed.flashcards || 0) >= 10 },
    { id: "drag-5", title: "Organizador Molecular", icon: "fa-hand-pointer", xp: 50, desc: "Complete 5 atividades de arrastar.", test: (s) => (s.stats.gamesPlayed.dragdrop || 0) >= 5 },
    { id: "tempo", title: "Contra o Tempo", icon: "fa-stopwatch", xp: 60, desc: "Jogue uma corrida contra o tempo.", test: (s) => (s.stats.gamesPlayed.time || 0) >= 1 },
    { id: "sobrevivente", title: "Sobrevivente", icon: "fa-heart-pulse", xp: 70, desc: "Jogue Sobrevivência.", test: (s) => (s.stats.gamesPlayed.survival || 0) >= 1 },
    { id: "diario", title: "Desafio Diário", icon: "fa-sun", xp: 90, desc: "Vença um desafio diário.", test: (s) => s.stats.dailyWins >= 1 },
    { id: "favorito", title: "Biblioteca Pessoal", icon: "fa-star", xp: 30, desc: "Favorite um conteúdo.", test: (s) => s.favorites.length >= 1 },
    { id: "modo-escuro", title: "Turno da Noite", icon: "fa-moon", xp: 25, desc: "Ative o modo escuro.", test: (s) => s.settings.darkMode },
    { id: "estudo-30", title: "30 Minutos de Estudo", icon: "fa-clock", xp: 80, desc: "Acumule 30 minutos estudando.", test: (s) => s.stats.studySeconds >= 1800 },
    { id: "estudo-120", title: "Duas Horas no Lab", icon: "fa-hourglass-half", xp: 150, desc: "Acumule 2 horas estudando.", test: (s) => s.stats.studySeconds >= 7200 },
    { id: "revisao", title: "Aprendi com o Erro", icon: "fa-rotate-left", xp: 50, desc: "Revise sua lista de erros.", test: (s) => s.history.some((h) => h.type === "revisao") },
    { id: "precisao-80", title: "Precisão 80%", icon: "fa-bullseye", xp: 100, desc: "Tenha 80% de acerto com 25 questões.", test: (s) => s.stats.questions >= 25 && s.stats.correct / s.stats.questions >= 0.8 },
    { id: "xp-1000", title: "Mil XP", icon: "fa-gem", xp: 100, desc: "Acumule 1000 XP.", test: (s) => s.user.xp >= 1000 }
  ];

  function unlock(id) {
    const state = ChemStore.load();
    const achievement = defs.find((item) => item.id === id);
    if (!achievement || state.achievements.includes(id)) return false;

    state.achievements.push(id);
    state.user.xp += achievement.xp || 0;
    state.stats.totalXpEarned += achievement.xp || 0;

    if (window.ChemXP) state.user.level = ChemXP.levelFromXP(state.user.xp);

    ChemStore.save(state);

    if (window.ChemUI) {
      ChemUI.toast(`Medalha desbloqueada: ${achievement.title} +${achievement.xp} XP`);
    }

    if (window.confetti) {
      confetti({ particleCount: 80, spread: 65, origin: { y: 0.75 } });
    }

    return true;
  }

  function evaluate(state = ChemStore.load()) {
    defs.forEach((achievement) => {
      if (!state.achievements.includes(achievement.id) && achievement.test(state)) {
        unlock(achievement.id);
      }
    });
  }

  window.ChemAchievements = {
    defs,
    evaluate,
    unlock
  };
})();