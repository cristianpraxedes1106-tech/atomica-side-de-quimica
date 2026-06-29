(function () {
  let activeModule = null;

  function initTheme() {
    const state = ChemStore.load();
    document.documentElement.dataset.theme = state.settings.darkMode ? "dark" : "light";
  }

  function initStudyTimer() {
    setInterval(() => {
      const match = location.hash.match(/module\/([^/]+)/);
      activeModule = match ? match[1] : null;
      ChemStore.addStudy(30, activeModule);
      ChemAchievements.evaluate();
    }, 30000);
  }

  function initParticles() {
    const canvas = document.getElementById("particle-canvas");
    const ctx = canvas.getContext("2d");
    const particles = [];
    const count = 54;

    function resize() {
      canvas.width = innerWidth;
      canvas.height = innerHeight;
    }

    function makeParticle() {
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2.8 + 0.8,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        hue: [210, 176, 18, 340][Math.floor(Math.random() * 4)]
      };
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.fillStyle = `hsla(${p.hue}, 80%, 55%, 0.34)`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(100,112,132,${0.12 - dist / 1200})`;
            ctx.lineWidth = 1;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      });

      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < count; i += 1) particles.push(makeParticle());
    draw();
  }

  function initKeyboardShortcuts() {
    window.addEventListener("keydown", (event) => {
      if (event.ctrlKey && event.key.toLowerCase() === "k") {
        event.preventDefault();
        ChemRouter.go("#/search");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    ChemStore.updateStreak();
    initTheme();
    initParticles();
    initStudyTimer();
    initKeyboardShortcuts();
    ChemRouter.start();

    if (window.gsap) {
      gsap.from(".brand", { opacity: 0, y: -8, duration: 0.4 });
    }
  });
})();