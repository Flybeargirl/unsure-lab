/**
 * UNSURE LAB 4.0 · Dual-Track Procedural Web Audio Engine
 * Track 1: Tactile SFX (tap, pentatonic select, slide tick, swipe, 750ms charge, reveal, LUMI poke)
 * Track 2: Independent Ambient BGM (gentle procedural ocean-porcelain soundscape per channel)
 */
(function () {
  const PENTATONIC = [329.63, 392.0, 440.0, 523.25, 659.25]; // E4 G4 A4 C5 E5
  const BGM_CHORDS = {
    daylight: [261.63, 329.63, 392.0, 493.88],   // Cmaj7 warm sunlit
    voice:    [220.0, 261.63, 329.63, 392.0],    // Am7 cozy studio
    quiet:    [196.0, 246.94, 293.66, 369.99],   // Gmaj7 calm scale room
    terrarium:[293.66, 369.99, 440.0, 554.37]    // Dmaj7 bioluminescent float
  };

  let ctx = null;
  let sfxEnabled = true;
  let bgmEnabled = false;
  let bgmTimer = null;
  let bgmGain = null;
  let bgmScene = 'daylight';
  let lastTickTs = 0;

  let chargeOsc = null;
  let chargeGain = null;

  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function vibrate(pattern) {
    if (sfxEnabled && navigator.vibrate) {
      try { navigator.vibrate(pattern); } catch (_) {}
    }
  }

  function playTone(freq, dur, type, vol, slideTo) {
    if (!sfxEnabled) return;
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
    }
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol || 0.08, now + 0.014);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function startBgmLoop() {
    if (!bgmEnabled) return;
    const c = ensureCtx();
    if (!c) return;
    stopBgmLoop();
    bgmGain = c.createGain();
    bgmGain.gain.setValueAtTime(0.0001, c.currentTime);
    bgmGain.gain.linearRampToValueAtTime(0.045, c.currentTime + 1.2);
    bgmGain.connect(c.destination);

    let step = 0;
    const playStep = () => {
      if (!bgmEnabled || !ctx || !bgmGain) return;
      const notes = BGM_CHORDS[bgmScene] || BGM_CHORDS.daylight;
      const freq = notes[step % notes.length] * (step % 8 >= 4 ? 1.5 : 1);
      step++;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.28, now + 0.18);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 2.1);
      osc.connect(env);
      env.connect(bgmGain);
      osc.start(now);
      osc.stop(now + 2.2);
    };
    playStep();
    bgmTimer = setInterval(playStep, 1850);
  }

  function stopBgmLoop() {
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
    if (bgmGain && ctx) {
      try {
        bgmGain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
      } catch (_) {}
      bgmGain = null;
    }
  }

  window.AudioEngine = {
    unlock() { ensureCtx(); },
    isSfxOn() { return sfxEnabled; },
    isBgmOn() { return bgmEnabled; },
    toggleSfx() {
      sfxEnabled = !sfxEnabled;
      if (sfxEnabled) this.tap();
      return sfxEnabled;
    },
    toggleBgm() {
      bgmEnabled = !bgmEnabled;
      if (bgmEnabled) startBgmLoop();
      else stopBgmLoop();
      return bgmEnabled;
    },
    setBgmScene(scene) {
      if (bgmScene === scene) return;
      bgmScene = scene;
      if (bgmEnabled) startBgmLoop();
    },
    tap() {
      playTone(540, 0.065, 'triangle', 0.06, 620);
      vibrate(8);
    },
    back() {
      playTone(420, 0.075, 'sine', 0.055, 330);
      vibrate(6);
    },
    select(level1to5) {
      const idx = Math.max(0, Math.min(4, (level1to5 || 3) - 1));
      playTone(PENTATONIC[idx], 0.14, 'sine', 0.085);
      playTone(PENTATONIC[idx] * 2, 0.09, 'triangle', 0.025);
      vibrate(12);
    },
    slideTick(level1to5) {
      const now = Date.now();
      if (now - lastTickTs < 55) return;
      lastTickTs = now;
      const idx = Math.max(0, Math.min(4, (level1to5 || 3) - 1));
      playTone(PENTATONIC[idx] * 1.12, 0.055, 'sine', 0.045);
      vibrate(5);
    },
    swipe(dir) {
      playTone(dir === 'left' ? 380 : 480, 0.13, 'sine', 0.065, dir === 'left' ? 520 : 660);
      vibrate(14);
    },
    lumiPoke() {
      playTone(580, 0.09, 'sine', 0.08, 880);
      setTimeout(() => playTone(780, 0.12, 'sine', 0.06, 980), 65);
      vibrate([10, 25, 10]);
    },
    chargeStart() {
      if (!sfxEnabled) return;
      const c = ensureCtx();
      if (!c) return;
      this.chargeStop();
      chargeOsc = c.createOscillator();
      chargeGain = c.createGain();
      chargeOsc.type = 'sine';
      chargeOsc.frequency.setValueAtTime(240, c.currentTime);
      chargeGain.gain.setValueAtTime(0.001, c.currentTime);
      chargeGain.gain.linearRampToValueAtTime(0.085, c.currentTime + 0.12);
      chargeOsc.connect(chargeGain);
      chargeGain.connect(c.destination);
      chargeOsc.start();
    },
    chargeUpdate(progress01) {
      if (chargeOsc && ctx) {
        const freq = 240 + Math.min(1, Math.max(0, progress01)) * 440;
        chargeOsc.frequency.setTargetAtTime(freq, ctx.currentTime, 0.03);
      }
    },
    chargeStop() {
      if (chargeOsc && ctx) {
        try {
          chargeGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.06);
          chargeOsc.stop(ctx.currentTime + 0.08);
        } catch (_) {}
      }
      chargeOsc = null;
      chargeGain = null;
    },
    reveal() {
      this.chargeStop();
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        setTimeout(() => playTone(f, 0.42, 'sine', 0.075), i * 55);
      });
      vibrate([18, 30, 28]);
    }
  };
})();
