(function () {
  const KEY = "atomica_estado_v1";
  const MODULE_IDS = ["massa", "mol", "balanceamento", "estequiometria"];
  let cache = null;
  const listeners = [];

  function todayKey(date = new Date()) {
    return date.toISOString().slice(0, 10);
  }

  function yesterdayKey() {
    const date = new Date();
    date.setDate(date.getDate() - 1);
    return todayKey(date);
  }

  function moduleStats() {
    return MODULE_IDS.reduce((acc, id) => {
      acc[id] = { answered: 0, correct: 0, xp: 0, time: 0 };
      return acc;
    }, {});
  }

  function defaultState() {
    return {
      version: 1,
      user: {
        name: "Estudante",
        avatar: "⚗️",
        xp: 0,
        level: 1,
        streak: 0,
        lastVisit: null,
        joined: new Date().toISOString(),
        lastActivity: "Nenhuma atividade ainda"
      },
      settings: {
        darkMode: false,
        sound: true,
        animations: true,
        fontSize: "normal"
      },
      unlocked: {
        modules: ["massa"],
        games: ["quiz", "flashcards", "dragdrop", "complete", "typing", "truefalse"]
      },
      stats: {
        studySeconds: 0,
        questions: 0,
        correct: 0,
        streakCorrect: 0,
        bestStreak: 0,
        totalXpEarned: 0,
        dailyWins: 0,
        dailyDate: null,
        completedModules: [],
        lessonsViewed: [],
        gamesPlayed: {},
        byModule: moduleStats()
      },
      achievements: [],
      favorites: [],
      mistakes: [],
      history: []
    };
  }

  function isObject(value) {
    return value && typeof value === "object" && !Array.isArray(value);
  }

  function merge(base, saved) {
    const output = { ...base };
    Object.keys(saved || {}).forEach((key) => {
      if (isObject(base[key]) && isObject(saved[key])) {
        output[key] = merge(base[key], saved[key]);
      } else {
        output[key] = saved[key];
      }
    });
    return output;
  }

  function emit() {
    listeners.forEach((fn) => fn(load()));
  }

  function load() {
    if (cache) return cache;

    try {
      const raw = localStorage.getItem(KEY);
      cache = raw ? merge(defaultState(), JSON.parse(raw)) : defaultState();
    } catch (error) {
      console.warn("Estado reiniciado por dados inválidos.", error);
      cache = defaultState();
    }

    MODULE_IDS.forEach((id) => {
      if (!cache.stats.byModule[id]) cache.stats.byModule[id] = { answered: 0, correct: 0, xp: 0, time: 0 };
    });

    return cache;
  }

  function save(state = cache) {
    cache = state || defaultState();
    localStorage.setItem(KEY, JSON.stringify(cache));
    emit();
    return cache;
  }

  function updateStreak() {
    const state = load();
    const today = todayKey();

    if (state.user.lastVisit === today) return state;

    state.user.streak = state.user.lastVisit === yesterdayKey() ? state.user.streak + 1 : 1;
    state.user.lastVisit = today;
    state.user.lastActivity = "Entrou hoje na plataforma";
    save(state);
    return state;
  }

  function addHistory(item) {
    const state = load();
    state.history.unshift({
      id: cryptoId(),
      date: new Date().toISOString(),
      ...item
    });
    state.history = state.history.slice(0, 120);
    save(state);
  }

  function recordAnswer(payload) {
    const state = load();
    const moduleId = payload.moduleId || "geral";
    const mod = state.stats.byModule[moduleId];

    state.stats.questions += 1;
    if (payload.correct) {
      state.stats.correct += 1;
      state.stats.streakCorrect += 1;
      state.stats.bestStreak = Math.max(state.stats.bestStreak, state.stats.streakCorrect);
    } else {
      state.stats.streakCorrect = 0;
      state.mistakes.unshift({
        id: cryptoId(),
        date: new Date().toISOString(),
        moduleId,
        game: payload.game || "atividade",
        question: payload.question,
        answer: payload.answer,
        expected: payload.expected,
        explanation: payload.explanation || ""
      });
      state.mistakes = state.mistakes.slice(0, 80);
    }

    if (mod) {
      mod.answered += 1;
      if (payload.correct) mod.correct += 1;
    }

    if (payload.game) {
      state.stats.gamesPlayed[payload.game] = (state.stats.gamesPlayed[payload.game] || 0) + 1;
    }

    state.user.lastActivity = payload.correct ? "Acertou uma atividade" : "Registrou um erro para revisar";

    state.history.unshift({
      id: cryptoId(),
      date: new Date().toISOString(),
      type: payload.correct ? "acerto" : "erro",
      title: payload.question,
      moduleId,
      game: payload.game || "atividade",
      xp: payload.xp || 0
    });
    state.history = state.history.slice(0, 120);

    save(state);
    return state;
  }

  function addStudy(seconds, moduleId) {
    const state = load();
    state.stats.studySeconds += seconds;
    if (moduleId && state.stats.byModule[moduleId]) {
      state.stats.byModule[moduleId].time += seconds;
    }
    save(state);
  }

  function completeLesson(lessonId) {
    const state = load();
    if (!state.stats.lessonsViewed.includes(lessonId)) {
      state.stats.lessonsViewed.push(lessonId);
      state.user.lastActivity = "Concluiu uma explicação";
      save(state);
      return true;
    }
    return false;
  }

  function completeModule(moduleId) {
    const state = load();
    if (!state.stats.completedModules.includes(moduleId)) {
      state.stats.completedModules.push(moduleId);
      state.user.lastActivity = "Concluiu um módulo";
      save(state);
      return true;
    }
    return false;
  }

  function toggleFavorite(item) {
    const state = load();
    const exists = state.favorites.some((fav) => fav.id === item.id);
    state.favorites = exists
      ? state.favorites.filter((fav) => fav.id !== item.id)
      : [{ ...item, date: new Date().toISOString() }, ...state.favorites];

    save(state);
    return !exists;
  }

  function isFavorite(id) {
    return load().favorites.some((fav) => fav.id === id);
  }

  function clearMistake(id) {
    const state = load();
    state.mistakes = state.mistakes.filter((item) => item.id !== id);
    save(state);
  }

  function reset() {
    cache = defaultState();
    save(cache);
    return cache;
  }

  function cryptoId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  window.ChemStore = {
    load,
    save,
    reset,
    updateStreak,
    addHistory,
    recordAnswer,
    addStudy,
    completeLesson,
    completeModule,
    toggleFavorite,
    isFavorite,
    clearMistake,
    todayKey,
    subscribe(fn) {
      listeners.push(fn);
      return () => listeners.splice(listeners.indexOf(fn), 1);
    }
  };
})();