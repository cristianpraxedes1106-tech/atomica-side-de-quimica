(function () {
  const unlockRules = [
    { level: 2, module: "mol", message: "Número de Mol desbloqueado." },
    { level: 3, module: "balanceamento", message: "Balanceamento desbloqueado." },
    { level: 4, module: "estequiometria", message: "Cálculo Estequiométrico desbloqueado." },
    { level: 5, game: "time", message: "Corrida Contra o Tempo desbloqueada." },
    { level: 6, game: "survival", message: "Sobrevivência desbloqueada." },
    { level: 7, game: "daily", message: "Desafio Diário desbloqueado." }
  ];

  function xpForLevel(level) {
    if (level <= 1) return 0;
    return Math.round(90 * Math.pow(level - 1, 1.55));
  }

  function levelFromXP(xp) {
    let level = 1;
    while (xp >= xpForLevel(level + 1)) level += 1;
    return level;
  }

  function progress(xp) {
    const level = levelFromXP(xp);
    const current = xpForLevel(level);
    const next = xpForLevel(level + 1);
    const inside = xp - current;
    const needed = next - current;
    return {
      level,
      current,
      next,
      inside,
      needed,
      percent: Math.min(100, Math.round((inside / needed) * 100))
    };
  }

  function applyUnlocks(state, previousLevel) {
    unlockRules.forEach((rule) => {
      if (state.user.level >= rule.level && previousLevel < rule.level) {
        if (rule.module && !state.unlocked.modules.includes(rule.module)) {
          state.unlocked.modules.push(rule.module);
          ChemUI && ChemUI.toast(rule.message);
        }

        if (rule.game && !state.unlocked.games.includes(rule.game)) {
          state.unlocked.games.push(rule.game);
          ChemUI && ChemUI.toast(rule.message);
        }
      }
    });
  }

  function add(amount, reason = "Atividade concluída", moduleId = null) {
    const state = ChemStore.load();
    const previousLevel = state.user.level;
    const value = Number(amount) || 0;

    state.user.xp += value;
    state.stats.totalXpEarned += value;
    state.user.level = levelFromXP(state.user.xp);
    state.user.lastActivity = reason;

    if (moduleId && state.stats.byModule[moduleId]) {
      state.stats.byModule[moduleId].xp += value;
    }

    applyUnlocks(state, previousLevel);
    ChemStore.save(state);

    if (window.ChemUI && value > 0) {
      ChemUI.toast(`+${value} XP | ${reason}`);
    }

    if (state.user.level > previousLevel) {
      if (window.confetti) confetti({ particleCount: 110, spread: 80, origin: { y: 0.7 } });
      if (window.ChemSounds) ChemSounds.success();
      if (window.ChemUI) ChemUI.toast(`Nível ${state.user.level} alcançado!`);
    }

    if (window.ChemAchievements) ChemAchievements.evaluate(state);
    return state;
  }

  window.ChemXP = {
    xpForLevel,
    levelFromXP,
    progress,
    add
  };
})();