(function () {
  let ctx = null;

  function enabled() {
    return ChemStore.load().settings.sound;
  }

  function audio() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    return ctx;
  }

  function tone(freq, duration, type = "sine", gain = 0.05) {
    if (!enabled()) return;

    try {
      const context = audio();
      const osc = context.createOscillator();
      const volume = context.createGain();

      osc.type = type;
      osc.frequency.value = freq;
      volume.gain.value = gain;
      osc.connect(volume);
      volume.connect(context.destination);
      osc.start();

      volume.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration);
      osc.stop(context.currentTime + duration);
    } catch (error) {
      console.warn("Som indisponível.", error);
    }
  }

  window.ChemSounds = {
    click: () => tone(440, 0.08, "triangle", 0.035),
    success: () => {
      tone(560, 0.08, "sine", 0.045);
      setTimeout(() => tone(760, 0.1, "sine", 0.04), 80);
    },
    error: () => tone(180, 0.16, "sawtooth", 0.025),
    reward: () => {
      tone(660, 0.08, "triangle", 0.04);
      setTimeout(() => tone(880, 0.12, "triangle", 0.04), 90);
    }
  };
})();