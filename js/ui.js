(function () {
  const gameNames = {
    quiz: "Quiz",
    flashcards: "Flashcards",
    dragdrop: "Arrastar e Soltar",
    complete: "Complete a Equação",
    typing: "Digite a Resposta",
    truefalse: "Verdadeiro ou Falso",
    time: "Corrida Contra o Tempo",
    survival: "Sobrevivência",
    daily: "Desafio Diário"
  };

  const nav = [
    ["#/", "home", "fa-house", "Início"],
    ["#/stats", "stats", "fa-chart-line", "Estatísticas"],
    ["#/tools", "tools", "fa-calculator", "Ferramentas"],
    ["#/glossary", "glossary", "fa-book", "Glossário"],
    ["#/achievements", "achievements", "fa-medal", "Medalhas"],
    ["#/review", "review", "fa-rotate-left", "Revisão"],
    ["#/favorites", "favorites", "fa-star", "Favoritos"],
    ["#/settings", "settings", "fa-gear", "Configurações"]
  ];

  const glossary = [
    ["Átomo", "Menor unidade de um elemento que mantém suas propriedades químicas."],
    ["Mol", "Unidade de quantidade de matéria equivalente a 6,02 x 10^23 entidades."],
    ["Massa molar", "Massa de 1 mol de uma substância, em g/mol."],
    ["Coeficiente", "Número antes da fórmula em uma equação química."],
    ["Índice", "Número pequeno na fórmula que indica quantidade de átomos."],
    ["Reagente", "Substância consumida em uma reação."],
    ["Produto", "Substância formada em uma reação."],
    ["Estequiometria", "Cálculo das quantidades envolvidas em uma reação química."],
    ["Constante de Avogadro", "Valor aproximado de 6,02 x 10^23 partículas por mol."],
    ["Relação molar", "Proporção entre substâncias dada por uma equação balanceada."]
  ];

  let charts = [];

  function h(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[char]));
  }

  function state() {
    return ChemStore.load();
  }

  function modules() {
    return Object.values(window.ChemModules || {});
  }

  function moduleById(id) {
    return ChemModules[id];
  }

  function accuracy(correct, total) {
    if (!total) return 0;
    return Math.round((correct / total) * 100);
  }

  function time(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}min ${String(sec).padStart(2, "0")}s`;
  }

  function destroyCharts() {
    charts.forEach((chart) => chart.destroy());
    charts = [];
  }

  function shell(active, title, subtitle, content) {
    destroyCharts();

    const s = state();
    const xp = ChemXP.progress(s.user.xp);
    document.documentElement.dataset.theme = s.settings.darkMode ? "dark" : "light";

    document.getElementById("app").innerHTML = `
      <div class="app-shell">
        <aside class="sidebar">
          <a class="brand" href="#/">
            <div class="logo"><i class="fa-solid fa-atom"></i></div>
            <div><h1>Atomica</h1><span>Química gamificada</span></div>
          </a>

          <div class="sidebar-profile">
            <div class="profile-row">
              <div class="avatar">${h(s.user.avatar)}</div>
              <div>
                <strong>${h(s.user.name)}</strong>
                <div class="small-label">Nível ${s.user.level} | ${s.user.xp} XP</div>
              </div>
            </div>
            <div class="xp-bar mt"><div class="xp-fill" style="width:${xp.percent}%"></div></div>
            <div class="xp-meta"><span>${xp.inside}/${xp.needed} XP</span><span>${xp.percent}%</span></div>
          </div>

          <nav class="nav">
            ${nav.map(([url, key, icon, label]) => `
              <a class="nav-link ${active === key ? "active" : ""}" href="${url}">
                <i class="fa-solid ${icon}"></i><span>${label}</span>
              </a>
            `).join("")}
          </nav>
        </aside>

        <section class="workspace">
          <header class="topbar">
            <div class="page-title">
              <h2>${h(title)}</h2>
              <p>${h(subtitle)}</p>
            </div>
            <div class="top-actions">
              <a class="btn ghost" href="#/search" title="Pesquisar"><i class="fa-solid fa-magnifying-glass"></i></a>
              <button class="btn icon" data-action="theme" title="Modo escuro"><i class="fa-solid ${s.settings.darkMode ? "fa-sun" : "fa-moon"}"></i></button>
              <span class="badge gold"><i class="fa-solid fa-fire"></i>${s.user.streak} dia(s)</span>
            </div>
          </header>
          <main class="view view-transition">${content}</main>
        </section>
      </div>
    `;

    bindCommon();
  }

  function bindCommon() {
    document.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => window.ChemSounds && ChemSounds.click(), { once: true });
    });

    const theme = document.querySelector("[data-action='theme']");
    if (theme) {
      theme.addEventListener("click", () => {
        const s = state();
        s.settings.darkMode = !s.settings.darkMode;
        ChemStore.save(s);
        ChemAchievements.evaluate(s);
        ChemRouter.resolve();
      });
    }
  }

  function toast(message) {
    const node = document.createElement("div");
    node.className = "toast";
    node.textContent = message;
    document.body.appendChild(node);
    setTimeout(() => node.remove(), 3200);
  }

  function moduleProgress(moduleId) {
    const s = state();
    const data = s.stats.byModule[moduleId] || { answered: 0, correct: 0 };
    const lessons = (moduleById(moduleId).lessons || []).length;
    const viewed = s.stats.lessonsViewed.filter((id) => id.startsWith(moduleId.slice(0, 3)) || id.startsWith(moduleId)).length;
    const lessonPercent = lessons ? Math.min(100, Math.round((viewed / lessons) * 100)) : 0;
    const exercisePercent = Math.min(100, data.answered * 4);
    return Math.round((lessonPercent + exercisePercent) / 2);
  }

  function renderHome() {
    const s = state();
    const xp = ChemXP.progress(s.user.xp);
    const lastModule = s.history.find((item) => item.moduleId)?.moduleId || "massa";

    shell("home", "Início", "Seu laboratório de estudo em Química.", `
      <section class="hero">
        <div class="hero-main">
          <span class="badge"><i class="fa-solid fa-flask"></i> Produto educacional completo</span>
          <h2>Aprenda Química por missões, XP e desafios.</h2>
          <p>Estude massa molecular, mol, balanceamento e estequiometria com atividades guiadas, jogos, revisão de erros e progresso salvo automaticamente.</p>
          <div class="hero-actions">
            <a class="btn primary" href="#/module/massa"><i class="fa-solid fa-play"></i>Começar</a>
            <a class="btn" href="#/module/${lastModule}"><i class="fa-solid fa-forward"></i>Continuar</a>
            <a class="btn" href="#/game/daily"><i class="fa-solid fa-sun"></i>Desafio diário</a>
          </div>
        </div>

        <div class="card pad profile-card">
          <div class="profile-row">
            <div class="avatar">${h(s.user.avatar)}</div>
            <div>
              <strong>${h(s.user.name)}</strong>
              <div class="small-label">Nível ${s.user.level}</div>
            </div>
            <span class="badge gold"><i class="fa-solid fa-medal"></i>${s.achievements.length}</span>
          </div>
          <div>
            <div class="stat-row"><strong>${s.user.xp} XP</strong><span class="text-muted">Próximo nível</span></div>
            <div class="xp-bar mt"><div class="xp-fill" style="width:${xp.percent}%"></div></div>
            <div class="xp-meta"><span>${xp.inside}/${xp.needed}</span><span>${xp.percent}%</span></div>
          </div>
          <div class="stat-row"><span>Sequência diária</span><strong>${s.user.streak} dia(s)</strong></div>
          <div class="stat-row"><span>Última atividade</span><strong>${h(s.user.lastActivity)}</strong></div>
        </div>
      </section>

      <section class="dashboard-grid">
        <div class="card metric"><i class="fa-solid fa-circle-check"></i><strong>${s.stats.correct}</strong><span>acertos</span></div>
        <div class="card metric"><i class="fa-solid fa-list-check"></i><strong>${s.stats.questions}</strong><span>questões</span></div>
        <div class="card metric"><i class="fa-solid fa-bullseye"></i><strong>${accuracy(s.stats.correct, s.stats.questions)}%</strong><span>taxa de acerto</span></div>
        <div class="card metric"><i class="fa-solid fa-clock"></i><strong>${time(s.stats.studySeconds)}</strong><span>tempo estudado</span></div>
      </section>

      <div class="section-head">
        <div><h3>Módulos</h3><p>Complete a trilha e desbloqueie novos desafios.</p></div>
        <a class="btn" href="#/stats"><i class="fa-solid fa-chart-simple"></i>Ver desempenho</a>
      </div>

      <section class="module-grid">
        ${modules().map((mod) => moduleCard(mod, s)).join("")}
      </section>
    `);
  }

  function moduleCard(mod, s) {
    const unlocked = s.unlocked.modules.includes(mod.id);
    const progress = moduleProgress(mod.id);
    const stats = s.stats.byModule[mod.id] || { answered: 0, correct: 0 };

    return `
      <article class="card module-card ${unlocked ? "" : "locked"}" style="--module-gradient:${mod.gradient}">
        <div class="module-icon"><i class="fa-solid ${mod.icon}"></i></div>
        <span class="badge">${mod.difficulty}</span>
        <h4>${h(mod.title)}</h4>
        <p>${h(mod.summary)}</p>
        <div class="progress-mini"><span style="width:${progress}%"></span></div>
        <div class="stat-row small-label"><span>${progress}% concluído</span><span>${stats.correct}/${stats.answered} acertos</span></div>
        <div class="action-row mt">
          ${unlocked
            ? `<a class="btn primary" href="#/module/${mod.id}"><i class="fa-solid fa-arrow-right"></i>Entrar</a>`
            : `<button class="btn" disabled><i class="fa-solid fa-lock"></i>Bloqueado</button>`}
        </div>
      </article>
    `;
  }

  function renderModule(id) {
    const mod = moduleById(id);
    const s = state();

    if (!mod) return renderHome();

    if (!s.unlocked.modules.includes(id)) {
      toast("Esse módulo ainda está bloqueado. Ganhe XP para liberar.");
      return renderHome();
    }

    const favorite = ChemStore.isFavorite(`module-${id}`);
    const completed = s.stats.completedModules.includes(id);

    shell(id, mod.title, mod.summary, `
      <section class="module-hero" style="--module-gradient:${mod.gradient}">
        <span class="badge"><i class="fa-solid ${mod.icon}"></i>${mod.difficulty} | ${mod.estimatedMinutes} min</span>
        <h2>${h(mod.title)}</h2>
        <p>${h(mod.summary)}</p>
        <div class="chip-row">
          ${mod.concepts.map((item) => `<span class="chip">${h(item)}</span>`).join("")}
        </div>
        <div class="action-row mt">
          <button class="btn" data-favorite-module="${mod.id}"><i class="fa-solid fa-star"></i>${favorite ? "Remover favorito" : "Favoritar"}</button>
          <button class="btn accent" data-complete-module="${mod.id}" ${completed ? "disabled" : ""}><i class="fa-solid fa-medal"></i>${completed ? "Concluído" : "Concluir módulo"}</button>
        </div>
      </section>

      <div class="tabs" data-tabs>
        <button class="tab active" data-tab="aulas"><i class="fa-solid fa-book-open"></i> Aulas</button>
        <button class="tab" data-tab="exercicios"><i class="fa-solid fa-pencil"></i> Exercícios</button>
        <button class="tab" data-tab="jogos"><i class="fa-solid fa-gamepad"></i> Jogos</button>
        <button class="tab" data-tab="extras"><i class="fa-solid fa-wand-magic-sparkles"></i> Extras</button>
      </div>

      <section class="tab-panel active" id="tab-aulas">
        <div class="lesson-grid">
          ${mod.lessons.map((lesson) => lessonCard(mod, lesson, s)).join("")}
        </div>
      </section>

      <section class="tab-panel" id="tab-exercicios">
        <div class="tool-grid">
          <div class="card pad tool-card">
            <h4>Exercícios guiados</h4>
            <p>Questões com feedback explicativo para consolidar a base.</p>
            <a class="btn primary" href="#/practice/${mod.id}/guided"><i class="fa-solid fa-route"></i>Iniciar</a>
          </div>
          <div class="card pad tool-card">
            <h4>Exercícios normais</h4>
            <p>Treino direto com pontuação e registro de erros.</p>
            <a class="btn primary" href="#/practice/${mod.id}/quiz"><i class="fa-solid fa-list-check"></i>Praticar</a>
          </div>
          <div class="card pad tool-card">
            <h4>Desafio</h4>
            <p>Problemas mais exigentes com XP maior.</p>
            <a class="btn accent" href="#/practice/${mod.id}/challenge"><i class="fa-solid fa-trophy"></i>Desafiar</a>
          </div>
        </div>
      </section>

      <section class="tab-panel" id="tab-jogos">
        <div class="tool-grid">
          ${Object.keys(gameNames).filter((game) => game !== "daily").map((game) => gameButton(game, mod.id, s)).join("")}
        </div>
      </section>

      <section class="tab-panel" id="tab-extras">
        ${id === "balanceamento" ? balanceEditor(mod) : ""}
        <div class="tool-grid mt">
          <div class="card pad tool-card">
            <h4>Calculadora científica</h4>
            <p>Use a calculadora e a ferramenta de massa molar.</p>
            <a class="btn" href="#/tools"><i class="fa-solid fa-calculator"></i>Abrir</a>
          </div>
          <div class="card pad tool-card">
            <h4>Revisão de erros</h4>
            <p>Volte nas questões que você errou e transforme erro em XP.</p>
            <a class="btn" href="#/review"><i class="fa-solid fa-rotate-left"></i>Revisar</a>
          </div>
        </div>
      </section>
    `);

    bindTabs();
    bindModuleActions(mod);
    if (id === "balanceamento") bindBalanceEditor(mod);
  }

  function lessonCard(mod, lesson, s) {
    const seen = s.stats.lessonsViewed.includes(lesson.id);

    return `
      <article class="card lesson-card">
        <span class="badge"><i class="fa-solid ${seen ? "fa-check" : "fa-book"}"></i>${seen ? "Vista" : "Nova aula"}</span>
        <h4>${h(lesson.title)}</h4>
        <p>${h(lesson.body)}</p>
        <div class="formula">${h(lesson.formula)}</div>
        <p><strong>Exemplo:</strong> ${h(lesson.example)}</p>
        <p><strong>Analogia:</strong> ${h(lesson.analogy)}</p>
        <p><strong>Curiosidade:</strong> ${h(lesson.curiosity)}</p>
        <ul>${lesson.mistakes.map((item) => `<li>${h(item)}</li>`).join("")}</ul>
        <button class="btn mt" data-lesson="${lesson.id}" ${seen ? "disabled" : ""}>
          <i class="fa-solid fa-check"></i>${seen ? "Concluída" : "Marcar como vista"}
        </button>
      </article>
    `;
  }

  function gameButton(game, moduleId, s) {
    const unlocked = s.unlocked.games.includes(game);

    return `
      <article class="card pad tool-card ${unlocked ? "" : "locked"}">
        <h4>${gameNames[game]}</h4>
        <p>${gameDescription(game)}</p>
        ${unlocked
          ? `<a class="btn primary" href="#/game/${game}/${moduleId}"><i class="fa-solid fa-play"></i>Jogar</a>`
          : `<button class="btn" disabled><i class="fa-solid fa-lock"></i>Bloqueado</button>`}
      </article>
    `;
  }

  function gameDescription(game) {
    return {
      quiz: "Escolha a alternativa correta e ganhe XP por acerto.",
      flashcards: "Vire cartões e marque o que você já dominou.",
      dragdrop: "Associe termos e respostas com interação direta.",
      complete: "Complete lacunas de fórmulas e equações.",
      typing: "Digite respostas numéricas ou conceituais.",
      truefalse: "Julgue afirmações rapidamente.",
      time: "Responda o máximo possível antes do tempo acabar.",
      survival: "Três vidas. Um erro custa caro."
    }[game] || "Atividade gamificada.";
  }

  function bindTabs() {
    document.querySelectorAll("[data-tab]").forEach((button) => {
      button.addEventListener("click", () => {
        document.querySelectorAll(".tab").forEach((tab) => tab.classList.remove("active"));
        document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.remove("active"));
        button.classList.add("active");
        document.getElementById(`tab-${button.dataset.tab}`).classList.add("active");
      });
    });
  }

  function bindModuleActions(mod) {
    document.querySelectorAll("[data-lesson]").forEach((button) => {
      button.addEventListener("click", () => {
        if (ChemStore.completeLesson(button.dataset.lesson)) {
          ChemXP.add(10, "Aula concluída", mod.id);
          ChemRouter.resolve();
        }
      });
    });

    const fav = document.querySelector("[data-favorite-module]");
    if (fav) {
      fav.addEventListener("click", () => {
        const added = ChemStore.toggleFavorite({
          id: `module-${mod.id}`,
          type: "Módulo",
          title: mod.title,
          path: `#/module/${mod.id}`
        });
        toast(added ? "Adicionado aos favoritos." : "Removido dos favoritos.");
        ChemAchievements.evaluate();
        ChemRouter.resolve();
      });
    }

    const complete = document.querySelector("[data-complete-module]");
    if (complete) {
      complete.addEventListener("click", () => {
        if (ChemStore.completeModule(mod.id)) {
          ChemXP.add(80, "Módulo concluído", mod.id);
          if (window.confetti) confetti({ particleCount: 140, spread: 90, origin: { y: 0.72 } });
          ChemRouter.resolve();
        }
      });
    }
  }

  function balanceEditor(mod) {
    return `
      <div class="card pad">
        <div class="section-head">
          <div><h3>Editor interativo de coeficientes</h3><p>Altere os coeficientes e confira se a equação está balanceada.</p></div>
        </div>
        <div class="coeff-grid">
          ${mod.balanceEditor.map((eq) => `
            <div class="equation-line" data-eq="${eq.id}">
              ${eq.species.map((species, index) => `
                <input class="input coeff" min="1" type="number" value="1" data-coeff="${index}" aria-label="Coeficiente de ${species}">
                <span class="species">${h(species)}</span>
                ${eq.operators[index] ? `<strong>${eq.operators[index]}</strong>` : ""}
              `).join("")}
              <button class="btn primary" data-check-balance="${eq.id}"><i class="fa-solid fa-check"></i>Conferir</button>
              <span class="feedback hidden"></span>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  function bindBalanceEditor(mod) {
    document.querySelectorAll("[data-check-balance]").forEach((button) => {
      button.addEventListener("click", () => {
        const eq = mod.balanceEditor.find((item) => item.id === button.dataset.checkBalance);
        const line = document.querySelector(`[data-eq="${eq.id}"]`);
        const values = [...line.querySelectorAll("[data-coeff]")].map((input) => Number(input.value));
        const ok = values.every((value, index) => value === eq.solution[index]);
        const feedback = line.querySelector(".feedback");

        feedback.classList.remove("hidden");
        feedback.textContent = ok ? "Perfeito. Coeficientes corretos." : `Ainda não. Tente a menor proporção inteira.`;
        feedback.className = `feedback ${ok ? "text-good" : "text-bad"}`;

        ChemStore.recordAnswer({
          moduleId: mod.id,
          game: "balance-editor",
          correct: ok,
          xp: ok ? 25 : 0,
          question: eq.equation,
          answer: values.join(", "),
          expected: eq.solution.join(", "),
          explanation: `Resposta: ${eq.solution.join(", ")}`
        });

        if (ok) ChemXP.add(25, "Editor de balanceamento", mod.id);
        else ChemSounds && ChemSounds.error();
      });
    });
  }

  function renderPractice(moduleId, mode) {
    const mod = moduleById(moduleId);
    if (!mod) return renderHome();

    const questions = mod.activities[mode] || mod.activities.quiz;
    const title = mode === "guided" ? "Exercícios Guiados" : mode === "challenge" ? "Desafio" : "Exercícios";

    shell(moduleId, title, mod.title, `
      <section class="game-hero" style="--module-gradient:${mod.gradient}">
        <span class="badge"><i class="fa-solid ${mod.icon}"></i>${h(mod.title)}</span>
        <h2>${h(title)}</h2>
        <p>Responda, receba feedback imediato e ganhe XP por acertos.</p>
      </section>
      <section class="mt" id="question-session"></section>
    `);

    startQuestionSession("question-session", questions, mod.id, mode);
  }

  function renderGame(game, moduleId) {
    const s = state();

    if (game !== "daily" && !s.unlocked.games.includes(game)) {
      toast("Esse jogo ainda está bloqueado.");
      return renderHome();
    }

    if (game === "daily") return renderDaily();

    const mod = moduleById(moduleId);
    if (!mod) return renderHome();

    shell(moduleId, gameNames[game], mod.title, `
      <section class="game-hero" style="--module-gradient:${mod.gradient}">
        <span class="badge"><i class="fa-solid fa-gamepad"></i>${h(gameNames[game])}</span>
        <h2>${h(gameNames[game])}</h2>
        <p>${gameDescription(game)}</p>
      </section>
      <section class="mt" id="game-stage"></section>
    `);

    if (game === "flashcards") return renderFlashcards(mod);
    if (game === "dragdrop") return renderDragDrop(mod);
    if (game === "time") return renderTimeAttack(mod);
    if (game === "survival") return renderSurvival(mod);

    const source = game === "quiz" ? mod.activities.quiz :
      game === "complete" ? mod.activities.complete :
      game === "typing" ? mod.activities.typing :
      game === "truefalse" ? mod.activities.truefalse :
      mod.activities.quiz;

    startQuestionSession("game-stage", source, mod.id, game);
  }

  function normalize(text) {
    return String(text ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "").trim();
  }

  function expectedAnswer(q) {
    if (q.type === "choice") return q.options[q.answer];
    if (q.type === "truefalse") return q.answer ? "Verdadeiro" : "Falso";
    return (q.answers || []).join(" | ");
  }

  function isCorrect(q, value) {
    if (q.type === "choice") return Number(value) === q.answer;
    if (q.type === "truefalse") return String(value) === String(q.answer);
    return (q.answers || []).some((answer) => normalize(answer) === normalize(value));
  }

  function startQuestionSession(targetId, questions, moduleId, game) {
    const target = document.getElementById(targetId);
    let index = 0;
    let score = 0;

    function render() {
      if (index >= questions.length) {
        target.innerHTML = `
          <div class="card pad">
            <h3>Sessão finalizada</h3>
            <p>Você acertou <strong>${score}</strong> de <strong>${questions.length}</strong>.</p>
            <div class="action-row">
              <a class="btn primary" href="#/module/${moduleId}"><i class="fa-solid fa-arrow-left"></i>Voltar ao módulo</a>
              <button class="btn" data-restart><i class="fa-solid fa-rotate"></i>Refazer</button>
            </div>
          </div>
        `;
        target.querySelector("[data-restart]").addEventListener("click", () => {
          index = 0;
          score = 0;
          render();
        });
        ChemAchievements.evaluate();
        return;
      }

      const q = questions[index];
      target.innerHTML = questionMarkup(q, index, questions.length);
      bindQuestion(target, q, (correct, answer) => {
        score += correct ? 1 : 0;

        ChemStore.recordAnswer({
          moduleId,
          game,
          correct,
          xp: correct ? q.xp || 10 : 0,
          question: q.question,
          answer,
          expected: expectedAnswer(q),
          explanation: q.explanation
        });

        if (correct) {
          ChemSounds && ChemSounds.success();
          ChemXP.add(q.xp || 10, "Resposta correta", moduleId);
        } else {
          ChemSounds && ChemSounds.error();
        }

        const box = target.querySelector(".exercise-box");
        box.insertAdjacentHTML("beforeend", `
          <div class="feedback ${correct ? "text-good" : "text-bad"}">
            <strong>${correct ? "Correto." : "Quase."}</strong> ${h(q.explanation || "")}
          </div>
          <button class="btn primary mt" data-next><i class="fa-solid fa-arrow-right"></i>${index + 1 >= questions.length ? "Finalizar" : "Próxima"}</button>
        `);

        target.querySelectorAll("button, input").forEach((el) => {
        if (!el.hasAttribute("data-next")) el.disabled = true;
      });

        target.querySelector("[data-next]").addEventListener("click", () => {
          index += 1;
          render();
        });
      });
    }

    render();
  }

  function questionMarkup(q, index, total) {
    return `
      <div class="exercise-box">
        <div class="stat-row mb">
          <span class="badge"><i class="fa-solid fa-flask"></i>${index + 1}/${total}</span>
          <span class="badge gold">+${q.xp || 10} XP</span>
        </div>
        <h3 class="question-title">${h(q.question)}</h3>
        ${q.type === "choice" ? `
          <div class="option-grid">
            ${q.options.map((option, i) => `<button class="option" data-answer="${i}">${h(option)}</button>`).join("")}
          </div>
        ` : q.type === "truefalse" ? `
          <div class="option-grid">
            <button class="option" data-answer="true">Verdadeiro</button>
            <button class="option" data-answer="false">Falso</button>
          </div>
        ` : `
          <form class="input-line" data-answer-form>
            <input class="input" autocomplete="off" placeholder="Digite sua resposta" required />
            <button class="btn primary"><i class="fa-solid fa-check"></i>Responder</button>
          </form>
        `}
      </div>
    `;
  }

  function bindQuestion(target, q, done) {
    target.querySelectorAll("[data-answer]").forEach((button) => {
      button.addEventListener("click", () => {
        const answer = button.dataset.answer;
        const correct = isCorrect(q, answer);
        button.classList.add(correct ? "correct" : "wrong");

        if (q.type === "choice") {
          const correctButton = target.querySelector(`[data-answer="${q.answer}"]`);
          if (correctButton) correctButton.classList.add("correct");
        }

        done(correct, q.type === "choice" ? q.options[Number(answer)] : answer === "true" ? "Verdadeiro" : "Falso");
      });
    });

    const form = target.querySelector("[data-answer-form]");
    if (form) {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const value = form.querySelector("input").value;
        done(isCorrect(q, value), value);
      });
    }
  }

  function renderFlashcards(mod) {
    const cards = mod.activities.flashcards;
    const target = document.getElementById("game-stage");
    let index = 0;
    let flipped = false;

    function render() {
      const card = cards[index % cards.length];
      target.innerHTML = `
        <div class="flashcard" data-flip>
          <div>
            <span class="badge">${index + 1}/${cards.length}</span>
            <strong>${h(flipped ? card.back : card.front)}</strong>
            <p class="text-muted">${flipped ? "Marque seu resultado." : "Clique para virar."}</p>
          </div>
        </div>
        <div class="action-row mt">
          <button class="btn" data-miss><i class="fa-solid fa-xmark"></i>Preciso revisar</button>
          <button class="btn primary" data-know><i class="fa-solid fa-check"></i>Acertei</button>
        </div>
      `;

      target.querySelector("[data-flip]").addEventListener("click", () => {
        flipped = !flipped;
        render();
      });

      target.querySelector("[data-know]").addEventListener("click", () => {
        ChemStore.recordAnswer({ moduleId: mod.id, game: "flashcards", correct: true, xp: 8, question: card.front, answer: "Acertei", expected: card.back });
        ChemXP.add(8, "Flashcard dominado", mod.id);
        index += 1;
        flipped = false;
        if (index >= cards.length) toast("Flashcards concluídos.");
        render();
      });

      target.querySelector("[data-miss]").addEventListener("click", () => {
        ChemStore.recordAnswer({ moduleId: mod.id, game: "flashcards", correct: false, xp: 0, question: card.front, answer: "Preciso revisar", expected: card.back, explanation: card.back });
        index += 1;
        flipped = false;
        render();
      });
    }

    render();
  }

  function renderDragDrop(mod) {
    const data = mod.activities.dragdrop;
    const target = document.getElementById("game-stage");
    const terms = [...data.pairs].sort(() => Math.random() - 0.5);
    const matches = [...data.pairs].sort(() => Math.random() - 0.5);

    target.innerHTML = `
      <div class="card pad">
        <h3>${h(data.prompt)}</h3>
        <div class="drag-area">
          <div class="drag-list">
            ${terms.map((pair) => `<div class="drag-item" draggable="true" data-term="${h(pair.term)}">${h(pair.term)}</div>`).join("")}
          </div>
          <div class="drop-list">
            ${matches.map((pair) => `<div class="drop-zone" data-match="${h(pair.match)}"><strong>${h(pair.match)}</strong><span class="text-muted"> solte aqui</span></div>`).join("")}
          </div>
        </div>
        <button class="btn primary mt" data-check-drag><i class="fa-solid fa-check"></i>Conferir</button>
      </div>
    `;

    let dragged = "";

    target.querySelectorAll(".drag-item").forEach((item) => {
      item.addEventListener("dragstart", () => dragged = item.dataset.term);
    });

    target.querySelectorAll(".drop-zone").forEach((zone) => {
      zone.addEventListener("dragover", (event) => {
        event.preventDefault();
        zone.classList.add("active");
      });
      zone.addEventListener("dragleave", () => zone.classList.remove("active"));
      zone.addEventListener("drop", (event) => {
        event.preventDefault();
        zone.classList.remove("active");
        zone.dataset.term = dragged;
        zone.innerHTML = `<strong>${h(zone.dataset.match)}</strong><span class="badge">${h(dragged)}</span>`;
      });
    });

    target.querySelector("[data-check-drag]").addEventListener("click", () => {
      const zones = [...target.querySelectorAll(".drop-zone")];
      const correct = zones.filter((zone) => {
        const pair = data.pairs.find((item) => item.term === zone.dataset.term);
        return pair && pair.match === zone.dataset.match;
      }).length;

      const ok = correct === data.pairs.length;
      const xp = ok ? 30 : correct * 5;

      ChemStore.recordAnswer({
        moduleId: mod.id,
        game: "dragdrop",
        correct: ok,
        xp,
        question: data.prompt,
        answer: `${correct}/${data.pairs.length}`,
        expected: "Todas as associações corretas",
        explanation: "Revise os pares do módulo."
      });

      if (xp) ChemXP.add(xp, "Arrastar e soltar", mod.id);
      toast(ok ? "Tudo certo." : `Você acertou ${correct} de ${data.pairs.length}.`);
    });
  }

  function randomPool(mod) {
    return [
      ...mod.activities.quiz,
      ...mod.activities.typing,
      ...mod.activities.truefalse,
      ...mod.activities.complete
    ];
  }

  function renderTimeAttack(mod) {
    const target = document.getElementById("game-stage");
    const pool = randomPool(mod);
    let seconds = 45;
    let score = 0;
    let active = true;

    target.innerHTML = `
      <div class="card pad">
        <div class="stat-row mb">
          <span class="badge gold"><i class="fa-solid fa-stopwatch"></i><span data-time>${seconds}</span>s</span>
          <span class="badge"><i class="fa-solid fa-check"></i><span data-score>0</span> acertos</span>
        </div>
        <div id="time-question"></div>
      </div>
    `;

    const timer = setInterval(() => {
      seconds -= 1;
      const timeNode = target.querySelector("[data-time]");
      if (timeNode) timeNode.textContent = seconds;

      if (seconds <= 0) {
        clearInterval(timer);
        active = false;
        ChemStore.addHistory({ type: "jogo", title: `Corrida finalizada com ${score} acertos`, moduleId: mod.id, game: "time", xp: score * 6 });
        target.innerHTML = `
          <div class="card pad">
            <h3>Tempo esgotado</h3>
            <p>Você fez <strong>${score}</strong> acertos e ganhou <strong>${score * 6}</strong> XP.</p>
            <a class="btn primary" href="#/module/${mod.id}"><i class="fa-solid fa-arrow-left"></i>Voltar</a>
          </div>
        `;
      }
    }, 1000);

    function next() {
      if (!active) return;
      const q = pool[Math.floor(Math.random() * pool.length)];
      const box = target.querySelector("#time-question");
      box.innerHTML = questionMarkup(q, score, "∞");
      bindQuestion(box, q, (correct, answer) => {
        ChemStore.recordAnswer({
          moduleId: mod.id,
          game: "time",
          correct,
          xp: correct ? 6 : 0,
          question: q.question,
          answer,
          expected: expectedAnswer(q),
          explanation: q.explanation
        });
        if (correct) {
          score += 1;
          ChemXP.add(6, "Corrida contra o tempo", mod.id);
          target.querySelector("[data-score]").textContent = score;
        }
        next();
      });
    }

    next();
  }

  function renderSurvival(mod) {
    const target = document.getElementById("game-stage");
    const pool = randomPool(mod);
    let lives = 3;
    let score = 0;

    function next() {
      if (lives <= 0) {
        target.innerHTML = `
          <div class="card pad">
            <h3>Fim da sobrevivência</h3>
            <p>Você resistiu por <strong>${score}</strong> acertos.</p>
            <a class="btn primary" href="#/module/${mod.id}"><i class="fa-solid fa-arrow-left"></i>Voltar</a>
          </div>
        `;
        return;
      }

      const q = pool[Math.floor(Math.random() * pool.length)];
      target.innerHTML = `
        <div class="stat-row mb">
          <span class="badge"><i class="fa-solid fa-heart"></i>${lives} vidas</span>
          <span class="badge gold">${score} acertos</span>
        </div>
        <section id="survival-question"></section>
      `;
      const box = target.querySelector("#survival-question");
      box.innerHTML = questionMarkup(q, score, "∞");
      bindQuestion(box, q, (correct, answer) => {
        ChemStore.recordAnswer({
          moduleId: mod.id,
          game: "survival",
          correct,
          xp: correct ? 12 : 0,
          question: q.question,
          answer,
          expected: expectedAnswer(q),
          explanation: q.explanation
        });

        if (correct) {
          score += 1;
          ChemXP.add(12, "Sobrevivência", mod.id);
        } else {
          lives -= 1;
        }
        next();
      });
    }

    next();
  }

  function renderDaily() {
    const s = state();
    const all = modules().flatMap((mod) => randomPool(mod).map((q) => ({ ...q, moduleId: mod.id, moduleTitle: mod.title, gradient: mod.gradient })));
    const day = new Date().getDate();
    const q = all[day % all.length];
    const done = s.stats.dailyDate === ChemStore.todayKey();

    shell("home", "Desafio Diário", "Uma questão especial por dia.", `
      <section class="game-hero" style="--module-gradient:${q.gradient}">
        <span class="badge"><i class="fa-solid fa-sun"></i>${h(q.moduleTitle)}</span>
        <h2>Desafio de hoje</h2>
        <p>${done ? "Você já venceu o desafio de hoje." : "Acerte para ganhar bônus diário."}</p>
      </section>
      <section class="mt" id="daily-stage"></section>
    `);

    if (done) {
      document.getElementById("daily-stage").innerHTML = `
        <div class="card pad">
          <h3>Desafio concluído</h3>
          <p>Volte amanhã para uma nova missão.</p>
          <a class="btn primary" href="#/"><i class="fa-solid fa-house"></i>Início</a>
        </div>
      `;
      return;
    }

    startQuestionSession("daily-stage", [{ ...q, xp: (q.xp || 10) + 50 }], q.moduleId, "daily");

    const before = s.stats.dailyWins;
    const watcher = ChemStore.subscribe((newState) => {
      if (newState.stats.dailyWins !== before) watcher();
    });

    const originalRecord = ChemStore.recordAnswer;
    ChemStore.recordAnswer = function patched(payload) {
      const result = originalRecord(payload);
      if (payload.game === "daily" && payload.correct) {
        const current = ChemStore.load();
        current.stats.dailyWins += 1;
        current.stats.dailyDate = ChemStore.todayKey();
        ChemStore.save(current);
        ChemStore.recordAnswer = originalRecord;
      }
      return result;
    };
  }

  function renderStats() {
    const s = state();
    const labels = modules().map((mod) => mod.shortTitle);
    const correct = modules().map((mod) => s.stats.byModule[mod.id].correct);
    const answered = modules().map((mod) => s.stats.byModule[mod.id].answered);

    shell("stats", "Estatísticas", "Acompanhe seu desempenho por módulo.", `
      <section class="dashboard-grid">
        <div class="card metric"><i class="fa-solid fa-clock"></i><strong>${time(s.stats.studySeconds)}</strong><span>tempo estudado</span></div>
        <div class="card metric"><i class="fa-solid fa-bullseye"></i><strong>${accuracy(s.stats.correct, s.stats.questions)}%</strong><span>taxa de acerto</span></div>
        <div class="card metric"><i class="fa-solid fa-list-check"></i><strong>${s.stats.questions}</strong><span>questões respondidas</span></div>
        <div class="card metric"><i class="fa-solid fa-fire"></i><strong>${s.stats.bestStreak}</strong><span>melhor sequência</span></div>
      </section>

      <section class="lesson-grid">
        <div class="card chart-wrap"><canvas id="chart-modules"></canvas></div>
        <div class="card chart-wrap"><canvas id="chart-xp"></canvas></div>
      </section>

      <div class="section-head"><h3>Detalhes por módulo</h3></div>
      <table class="card table">
        <thead><tr><th>Módulo</th><th>Respondidas</th><th>Acertos</th><th>Taxa</th><th>XP</th></tr></thead>
        <tbody>
          ${modules().map((mod) => {
            const data = s.stats.byModule[mod.id];
            return `<tr><td>${h(mod.title)}</td><td>${data.answered}</td><td>${data.correct}</td><td>${accuracy(data.correct, data.answered)}%</td><td>${data.xp}</td></tr>`;
          }).join("")}
        </tbody>
      </table>
    `);

    if (window.Chart) {
      charts.push(new Chart(document.getElementById("chart-modules"), {
        type: "bar",
        data: { labels, datasets: [{ label: "Acertos", data: correct, backgroundColor: "#2f80ed" }, { label: "Respondidas", data: answered, backgroundColor: "#ff7a59" }] },
        options: { responsive: true, maintainAspectRatio: false }
      }));

      charts.push(new Chart(document.getElementById("chart-xp"), {
        type: "doughnut",
        data: { labels, datasets: [{ label: "XP", data: modules().map((mod) => s.stats.byModule[mod.id].xp || 1), backgroundColor: ["#2f80ed", "#00a7a7", "#ff7a59", "#7c5cff"] }] },
        options: { responsive: true, maintainAspectRatio: false }
      }));
    }
  }

  function renderTools() {
    shell("tools", "Ferramentas", "Calculadora, massa molar e tabela periódica.", `
      <div class="tabs">
        <button class="tab active" data-tab="calc">Calculadora</button>
        <button class="tab" data-tab="molar">Massa molar</button>
        <button class="tab" data-tab="table">Tabela periódica</button>
      </div>

      <section class="tab-panel active" id="tab-calc">
        <div class="calculator">
          <div class="card pad">
            <div class="calc-display" id="calc-display">0</div>
            <div class="calc-buttons mt">
              ${["7","8","9","/","sqrt(","4","5","6","*","log(","1","2","3","-","sin(","0",".","(",")","+","C","pi","^","cos(","="].map((key) => `<button class="btn" data-calc="${key}">${key}</button>`).join("")}
            </div>
          </div>
          <div class="card pad">
            <h4>Funções disponíveis</h4>
            <p>Use operações básicas, raiz, seno, cosseno, logaritmo, potência e parênteses.</p>
            <p class="text-muted">Exemplo: sqrt(81)+2^3</p>
          </div>
        </div>
      </section>

      <section class="tab-panel" id="tab-molar">
        <div class="card pad">
          <h3>Calculadora de massa molar</h3>
          <form class="input-line mt" id="molar-form">
            <input class="input" id="molar-input" placeholder="Ex.: H2O, CO2, Ca(OH)2" required />
            <button class="btn primary"><i class="fa-solid fa-calculator"></i>Calcular</button>
          </form>
          <div id="molar-result" class="feedback hidden"></div>
        </div>
      </section>

      <section class="tab-panel" id="tab-table">
        <div class="periodic-toolbar card pad">
          <div>
            <h3>Tabela periódica interativa</h3>
            <p class="text-muted">Busca, filtros e detalhes atômicos reaproveitados do projeto antigo.</p>
          </div>
          <span class="badge gold" id="periodic-count">118 elementos</span>
        </div>

        <div class="periodic-controls card pad mt">
          <input class="input" id="periodic-search" placeholder="Buscar por nome, símbolo ou número" />
          <select class="select" id="periodic-category">
            <option value="">Todas as categorias</option>
            <option value="metal">Metais</option>
            <option value="nonmetal">Ametais</option>
            <option value="noble">Gases nobres</option>
            <option value="metalloid">Semimetais</option>
          </select>
          <select class="select" id="periodic-state">
            <option value="">Todos os estados</option>
            <option value="solid">Sólidos</option>
            <option value="liquid">Líquidos</option>
            <option value="gas">Gasosos</option>
          </select>
          <select class="select" id="periodic-group">
            <option value="">Todas as colunas</option>
            ${Array.from({ length: 18 }, (_, i) => `<option value="${i + 1}">Coluna ${i + 1}</option>`).join("")}
          </select>
          <select class="select" id="periodic-period">
            <option value="">Todas as linhas</option>
            ${Array.from({ length: 7 }, (_, i) => `<option value="${i + 1}">Linha ${i + 1}</option>`).join("")}
          </select>
          <button class="btn" data-periodic-clear><i class="fa-solid fa-filter-circle-xmark"></i>Limpar</button>
        </div>

        <div class="periodic-legend mt">
          <span class="chip"><span class="legend-dot pt-cat-metal"></span>Metais</span>
          <span class="chip"><span class="legend-dot pt-cat-nonmetal"></span>Ametais</span>
          <span class="chip"><span class="legend-dot pt-cat-noble"></span>Gases nobres</span>
          <span class="chip"><span class="legend-dot pt-cat-metalloid"></span>Semimetais</span>
        </div>

        <div class="periodic-stage mt">
          <div class="periodic-table-wrap card pad">
            <div id="periodic-table" class="periodic-grid"></div>
          </div>
          <aside id="periodic-detail" class="card pad periodic-detail"></aside>
        </div>
      </section>
    `);

    bindTabs();
    bindCalculator();
    bindMolar();
    bindPeriodic();
  }

  function bindCalculator() {
    let expr = "";
    const display = document.getElementById("calc-display");

    document.querySelectorAll("[data-calc]").forEach((button) => {
      button.addEventListener("click", () => {
        const key = button.dataset.calc;

        if (key === "C") expr = "";
        else if (key === "=") {
          try {
            const safe = expr
              .replace(/\^/g, "**")
              .replace(/sqrt/g, "Math.sqrt")
              .replace(/sin/g, "Math.sin")
              .replace(/cos/g, "Math.cos")
              .replace(/log/g, "Math.log10")
              .replace(/pi/g, "Math.PI");

            if (!/^[0-9+\-*/().,\s*MathPIlogsincqrt*]+$/.test(safe)) throw new Error();
            expr = String(Function(`"use strict"; return (${safe})`)());
          } catch {
            expr = "Erro";
          }
        } else {
          if (expr === "Erro" || expr === "0") expr = "";
          expr += key;
        }

        display.textContent = expr || "0";
      });
    });
  }

  function bindMolar() {
    document.getElementById("molar-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const input = document.getElementById("molar-input").value;
      const result = document.getElementById("molar-result");

      try {
        const parsed = Chemistry.parseFormula(input);
        result.classList.remove("hidden");
        result.innerHTML = `
          <strong>${h(input)} = ${parsed.mass.toFixed(3)} g/mol</strong>
          <p>${Object.entries(parsed.counts).map(([symbol, count]) => `${symbol}: ${count}`).join(" | ")}</p>
        `;
        ChemXP.add(4, "Usou a calculadora de massa molar", "massa");
      } catch (error) {
        result.classList.remove("hidden");
        result.textContent = error.message;
      }
    });
  }

  function periodicElements() {
    if (typeof elementosLista !== "undefined" && Array.isArray(elementosLista)) return elementosLista;

    return Chemistry.elements.map((el, index) => ({
      numero: index + 1,
      simbolo: el.symbol,
      nome: el.name,
      categoria: "metal",
      xpos: (index % 9) + 1,
      ypos: Math.floor(index / 9) + 1,
      massa: el.mass,
      estado: "solid",
      uso: el.use
    }));
  }

  function periodicLabel(value, type) {
    const labels = {
      category: {
        metal: "Metal",
        nonmetal: "Ametal",
        noble: "Gás nobre",
        metalloid: "Semimetal"
      },
      state: {
        solid: "Sólido",
        liquid: "Líquido",
        gas: "Gasoso",
        synthetic: "Sintético"
      }
    };

    return labels[type][value] || value;
  }

  function periodicRealPeriod(el) {
    if (el.numero >= 57 && el.numero <= 71) return 6;
    if (el.numero >= 89 && el.numero <= 103) return 7;
    return el.ypos;
  }

  function elementDistribution(el) {
    if (Array.isArray(el.distribuicao)) return el.distribuicao;
    if (typeof calcularDistribuicaoPadrao === "function") return calcularDistribuicaoPadrao(el.numero);

    const capacity = [2, 8, 18, 32, 32, 18, 8];
    let remaining = el.numero;
    const output = [];

    capacity.forEach((size) => {
      if (remaining <= 0) return;
      const amount = Math.min(size, remaining);
      output.push(amount);
      remaining -= amount;
    });

    return output;
  }

  function atomMarkup(el) {
    const shells = elementDistribution(el).filter(Boolean).slice(0, 7);

    return `
      <div class="atom-preview" aria-hidden="true">
        <div class="atom-nucleus"><span>${h(el.simbolo)}</span></div>
        ${shells.map((amount, shellIndex) => {
          const radius = 34 + shellIndex * 18;
          const dots = Array.from({ length: amount }, (_, dotIndex) => {
            const angle = (dotIndex * Math.PI * 2) / amount;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            return `<span class="atom-electron" style="left:calc(50% + ${x.toFixed(2)}px - 3px); top:calc(50% + ${y.toFixed(2)}px - 3px);"></span>`;
          }).join("");

          return `<div class="atom-shell" style="width:${radius * 2}px; height:${radius * 2}px; --speed:${4 + shellIndex * 2}s;">${dots}</div>`;
        }).join("")}
      </div>
    `;
  }

  function periodicDetailMarkup(el) {
    const massNumber = Math.round(Number(el.massa));
    const distribution = elementDistribution(el);
    const levelNames = ["K", "L", "M", "N", "O", "P", "Q"];
    const levelText = distribution.map((amount, index) => `${levelNames[index]}: ${amount}`).join(" | ");
    const sublevels = typeof obterSubniveis === "function" ? obterSubniveis(el.numero) : "";

    return `
      <div class="periodic-detail-head">
        <span class="badge">${periodicLabel(el.categoria, "category")}</span>
        <span class="badge">${periodicLabel(el.estado, "state")}</span>
      </div>
      ${atomMarkup(el)}
      <div class="element-identity">
        <span>${h(el.simbolo)}</span>
        <div>
          <h3>${h(el.nome)}</h3>
          <p>Número atômico ${el.numero}</p>
        </div>
      </div>
      <div class="azne-mini">
        <div><strong>${massNumber}</strong><span>A Massa</span></div>
        <div><strong>${el.numero}</strong><span>Z Prótons</span></div>
        <div><strong>${massNumber - el.numero}</strong><span>N Nêutrons</span></div>
        <div><strong>${el.numero}</strong><span>E Elétrons</span></div>
      </div>
      <div class="periodic-facts">
        <p><strong>Massa atômica:</strong> ${Number(el.massa).toFixed(3)}</p>
        <p><strong>Coluna:</strong> ${el.xpos} | <strong>Linha:</strong> ${periodicRealPeriod(el)}</p>
        <p><strong>Distribuição por níveis:</strong> ${h(levelText)}</p>
        <p><strong>Subníveis:</strong> <span>${sublevels}</span></p>
      </div>
    `;
  }

  function bindPeriodic() {
    const elements = periodicElements();
    const grid = document.getElementById("periodic-table");
    const detail = document.getElementById("periodic-detail");
    const count = document.getElementById("periodic-count");
    const controls = {
      search: document.getElementById("periodic-search"),
      category: document.getElementById("periodic-category"),
      state: document.getElementById("periodic-state"),
      group: document.getElementById("periodic-group"),
      period: document.getElementById("periodic-period")
    };

    if (!grid || !detail) return;

    grid.innerHTML = elements.map((el) => `
      <button class="element element-card pt-cat-${h(el.categoria)}" data-number="${el.numero}" style="grid-column:${el.xpos}; grid-row:${el.ypos};" title="${h(el.nome)}">
        <span class="el-num">${el.numero}</span>
        <strong class="el-sym">${h(el.simbolo)}</strong>
        <span class="el-name">${h(el.nome)}</span>
        <span class="el-mass">${Number(el.massa).toFixed(2)}</span>
      </button>
    `).join("");

    function selectElement(number) {
      const el = elements.find((item) => item.numero === Number(number));
      if (!el) return;

      grid.querySelectorAll(".element").forEach((card) => card.classList.toggle("active", Number(card.dataset.number) === el.numero));
      detail.innerHTML = periodicDetailMarkup(el);
    }

    function applyFilters() {
      const term = normalize(controls.search.value);
      const category = controls.category.value;
      const stateValue = controls.state.value;
      const group = controls.group.value;
      const period = controls.period.value;
      let visible = 0;

      grid.querySelectorAll(".element").forEach((card) => {
        const el = elements.find((item) => item.numero === Number(card.dataset.number));
        const haystack = normalize(`${el.numero} ${el.simbolo} ${el.nome}`);
        const matches = (!term || haystack.includes(term))
          && (!category || el.categoria === category)
          && (!stateValue || el.estado === stateValue)
          && (!group || String(el.xpos) === group)
          && (!period || String(periodicRealPeriod(el)) === period);

        card.classList.toggle("dimmed", !matches);
        if (matches) visible += 1;
      });

      if (count) count.textContent = `${visible} de ${elements.length} elementos`;
    }

    Object.values(controls).forEach((control) => control.addEventListener("input", applyFilters));

    document.querySelector("[data-periodic-clear]").addEventListener("click", () => {
      Object.values(controls).forEach((control) => control.value = "");
      applyFilters();
      selectElement(1);
    });

    grid.querySelectorAll(".element").forEach((button) => {
      button.addEventListener("click", () => {
        selectElement(button.dataset.number);
        ChemXP.add(2, "Consultou a tabela periódica", "massa");
      });
    });

    selectElement(1);
    applyFilters();
  }

  function renderGlossary() {
    shell("glossary", "Glossário", "Termos essenciais para revisar rápido.", `
      <section class="result-grid">
        ${glossary.map(([term, desc]) => `
          <article class="card pad">
            <h3>${h(term)}</h3>
            <p>${h(desc)}</p>
          </article>
        `).join("")}
      </section>
    `);
  }

  function renderAchievements() {
    const s = state();

    shell("achievements", "Medalhas", "Conquistas desbloqueadas durante sua evolução.", `
      <section class="achievement-grid">
        ${ChemAchievements.defs.map((ach) => {
          const unlocked = s.achievements.includes(ach.id);
          return `
            <article class="card achievement ${unlocked ? "unlocked" : ""}">
              <div class="medal"><i class="fa-solid ${ach.icon}"></i></div>
              <div>
                <h3>${h(ach.title)}</h3>
                <p>${h(ach.desc)}</p>
                <span class="badge gold">${unlocked ? "Desbloqueada" : `+${ach.xp} XP`}</span>
              </div>
            </article>
          `;
        }).join("")}
      </section>
    `);
  }

  function renderFavorites() {
    const favorites = state().favorites;

    shell("favorites", "Favoritos", "Conteúdos salvos para voltar depois.", `
      ${favorites.length ? `
        <section class="result-grid">
          ${favorites.map((item) => `
            <article class="card pad">
              <span class="badge">${h(item.type)}</span>
              <h3>${h(item.title)}</h3>
              <div class="action-row">
                <a class="btn primary" href="${item.path}"><i class="fa-solid fa-arrow-right"></i>Abrir</a>
                <button class="btn" data-remove-fav="${item.id}"><i class="fa-solid fa-trash"></i>Remover</button>
              </div>
            </article>
          `).join("")}
        </section>
      ` : `<div class="card empty">Nenhum favorito ainda.</div>`}
    `);

    document.querySelectorAll("[data-remove-fav]").forEach((button) => {
      button.addEventListener("click", () => {
        ChemStore.toggleFavorite({ id: button.dataset.removeFav });
        ChemRouter.resolve();
      });
    });
  }

  function renderReview() {
    const mistakes = state().mistakes;

    shell("review", "Revisão de Erros", "Transforme erros em aprendizado.", `
      ${mistakes.length ? `
        <section class="lesson-grid">
          ${mistakes.map((item) => `
            <article class="card pad">
              <span class="badge">${h(item.game)}</span>
              <h3>${h(item.question)}</h3>
              <p><strong>Sua resposta:</strong> ${h(item.answer)}</p>
              <p><strong>Esperado:</strong> ${h(item.expected)}</p>
              <p class="text-muted">${h(item.explanation)}</p>
              <button class="btn primary" data-clear-mistake="${item.id}"><i class="fa-solid fa-check"></i>Revisei</button>
            </article>
          `).join("")}
        </section>
      ` : `<div class="card empty">Sem erros para revisar no momento.</div>`}
    `);

    document.querySelectorAll("[data-clear-mistake]").forEach((button) => {
      button.addEventListener("click", () => {
        ChemStore.clearMistake(button.dataset.clearMistake);
        ChemStore.addHistory({ type: "revisao", title: "Erro revisado", xp: 8 });
        ChemXP.add(8, "Erro revisado");
        ChemRouter.resolve();
      });
    });
  }

  function renderHistory() {
    const items = state().history;

    shell("history", "Histórico", "Registro das suas atividades recentes.", `
      ${items.length ? `
        <table class="card table">
          <thead><tr><th>Data</th><th>Atividade</th><th>Módulo</th><th>XP</th></tr></thead>
          <tbody>
            ${items.map((item) => `
              <tr>
                <td>${new Date(item.date).toLocaleString("pt-BR")}</td>
                <td>${h(item.title)}</td>
                <td>${h(item.moduleId || "geral")}</td>
                <td>${item.xp || 0}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      ` : `<div class="card empty">Nenhuma atividade registrada ainda.</div>`}
    `);
  }

  function renderSettings() {
    const s = state();

    shell("settings", "Configurações", "Personalize sua experiência.", `
      <form class="card pad" id="settings-form">
        <div class="lesson-grid">
          <label>Nome
            <input class="input mt" name="name" value="${h(s.user.name)}" />
          </label>
          <label>Avatar
            <input class="input mt" name="avatar" value="${h(s.user.avatar)}" maxlength="4" />
          </label>
          <label>Fonte
            <select class="select mt" name="fontSize">
              ${["normal", "grande"].map((size) => `<option value="${size}" ${s.settings.fontSize === size ? "selected" : ""}>${size}</option>`).join("")}
            </select>
          </label>
          <label>Som
            <select class="select mt" name="sound">
              <option value="true" ${s.settings.sound ? "selected" : ""}>Ligado</option>
              <option value="false" ${!s.settings.sound ? "selected" : ""}>Desligado</option>
            </select>
          </label>
        </div>
        <label class="chip mt">
          <input type="checkbox" name="darkMode" ${s.settings.darkMode ? "checked" : ""}> Modo escuro
        </label>
        <div class="action-row mt">
          <button class="btn primary"><i class="fa-solid fa-save"></i>Salvar</button>
          <button class="btn accent" type="button" data-reset><i class="fa-solid fa-trash"></i>Reiniciar progresso</button>
        </div>
      </form>
    `);

    document.getElementById("settings-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(event.target);
      const current = state();

      current.user.name = data.get("name") || "Estudante";
      current.user.avatar = data.get("avatar") || "⚗️";
      current.settings.fontSize = data.get("fontSize");
      current.settings.sound = data.get("sound") === "true";
      current.settings.darkMode = data.get("darkMode") === "on";

      ChemStore.save(current);
      ChemAchievements.evaluate(current);
      toast("Configurações salvas.");
      ChemRouter.resolve();
    });

    document.querySelector("[data-reset]").addEventListener("click", () => {
      const ok = confirm("Deseja apagar todo o progresso salvo?");
      if (ok) {
        ChemStore.reset();
        ChemRouter.go("#/");
      }
    });
  }

  function renderSearch() {
    shell("search", "Pesquisa", "Encontre aulas, módulos e termos.", `
      <div class="card pad">
        <input class="input" id="search-input" placeholder="Digite massa, mol, coeficiente..." autofocus />
      </div>
      <section class="result-grid mt" id="search-results"></section>
    `);

    const input = document.getElementById("search-input");
    const results = document.getElementById("search-results");

    function collection() {
      const lessonItems = modules().flatMap((mod) => mod.lessons.map((lesson) => ({
        type: "Aula",
        title: `${mod.title}: ${lesson.title}`,
        text: `${lesson.body} ${lesson.formula} ${lesson.example}`,
        path: `#/module/${mod.id}`
      })));

      const moduleItems = modules().map((mod) => ({
        type: "Módulo",
        title: mod.title,
        text: `${mod.summary} ${mod.concepts.join(" ")}`,
        path: `#/module/${mod.id}`
      }));

      const glossaryItems = glossary.map(([term, desc]) => ({
        type: "Glossário",
        title: term,
        text: desc,
        path: "#/glossary"
      }));

      return [...moduleItems, ...lessonItems, ...glossaryItems];
    }

    function draw() {
      const q = normalize(input.value);
      const found = collection().filter((item) => normalize(`${item.title} ${item.text}`).includes(q)).slice(0, 12);

      results.innerHTML = q && found.length
        ? found.map((item) => `
          <article class="card pad">
            <span class="badge">${h(item.type)}</span>
            <h3>${h(item.title)}</h3>
            <p>${h(item.text).slice(0, 160)}...</p>
            <a class="btn primary" href="${item.path}"><i class="fa-solid fa-arrow-right"></i>Abrir</a>
          </article>
        `).join("")
        : `<div class="card empty">Digite para pesquisar.</div>`;
    }

    input.addEventListener("input", draw);
    draw();
  }

  window.ChemUI = {
    renderHome,
    renderModule,
    renderPractice,
    renderGame,
    renderStats,
    renderTools,
    renderGlossary,
    renderAchievements,
    renderFavorites,
    renderReview,
    renderHistory,
    renderSettings,
    renderSearch,
    toast
  };
})();
