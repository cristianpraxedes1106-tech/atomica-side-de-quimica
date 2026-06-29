(function () {
  function parts() {
    return location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  }

  function go(path) {
    location.hash = path.startsWith("#") ? path : `#/${path.replace(/^\/+/, "")}`;
  }

  function resolve() {
    const route = parts();

    if (!route.length) return ChemUI.renderHome();

    const [page, a, b] = route;

    if (page === "module") return ChemUI.renderModule(a);
    if (page === "practice") return ChemUI.renderPractice(a, b || "guided");
    if (page === "game") return ChemUI.renderGame(a, b);
    if (page === "stats") return ChemUI.renderStats();
    if (page === "tools") return ChemUI.renderTools();
    if (page === "glossary") return ChemUI.renderGlossary();
    if (page === "achievements") return ChemUI.renderAchievements();
    if (page === "favorites") return ChemUI.renderFavorites();
    if (page === "review") return ChemUI.renderReview();
    if (page === "history") return ChemUI.renderHistory();
    if (page === "settings") return ChemUI.renderSettings();
    if (page === "search") return ChemUI.renderSearch();

    return ChemUI.renderHome();
  }

  function start() {
    window.addEventListener("hashchange", resolve);
    if (!location.hash) location.hash = "#/";
    resolve();
  }

  window.ChemRouter = { go, start, resolve };
})();