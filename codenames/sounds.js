/* Device-local audio; shared card state drives effects without replaying old games. */
(() => {
  "use strict";
  const preferenceKey = "pendy-codenames-sound-enabled";
  let enabled = true;
  try { enabled = localStorage.getItem(preferenceKey) !== "false"; } catch {}
  let context = null;
  let output = null;
  let previousCards = new Map();
  let previousGameOver = false;

  function unlock() {
    if (!enabled) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    try {
      if (!context) {
        context = new AudioContextClass();
        const compressor = context.createDynamicsCompressor();
        output = context.createGain();
        output.gain.value = 0.28;
        output.connect(compressor);
        compressor.connect(context.destination);
      }
      if (context.state === "suspended") context.resume().catch(() => {});
    } catch { /* Audio can be unavailable without affecting play. */ }
  }

  function tone(frequency, offset, duration, volume = 0.3, type = "sine", endFrequency = null, mellow = false) {
    const start = context.currentTime + offset;
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    if (endFrequency) oscillator.frequency.exponentialRampToValueAtTime(endFrequency, start + duration);
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(Math.max(0.0001, volume), start + 0.014);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    if (mellow) {
      const filter = context.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(900, start);
      filter.frequency.exponentialRampToValueAtTime(200, start + duration);
      oscillator.connect(filter);
      filter.connect(envelope);
    } else oscillator.connect(envelope);
    envelope.connect(output);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.04);
    oscillator.onended = () => { oscillator.disconnect(); envelope.disconnect(); };
  }

  function bell(frequency, offset, duration, volume = 0.3) {
    tone(frequency, offset, duration, volume);
    tone(frequency * 2, offset, duration * 0.6, volume * 0.24);
    tone(frequency * 3, offset, duration * 0.32, volume * 0.1);
  }

  function bahHumbug() {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      wompWomp();
      return;
    }
    try {
      const speech = new window.SpeechSynthesisUtterance("Bah humbug!");
      const voices = window.speechSynthesis.getVoices();
      const voice = voices.find(item => /^en\b/i.test(item.lang) && item.localService)
        || voices.find(item => /^en\b/i.test(item.lang));
      if (voice) speech.voice = voice;
      speech.lang = "en-US";
      speech.rate = 0.8;
      speech.pitch = 0.65;
      speech.volume = 0.9;
      window.speechSynthesis.speak(speech);
    } catch { wompWomp(); }
  }

  function wompWomp() {
    tone(196, 0, 0.55, 0.38, "sawtooth", 98, true);
    tone(174.61, 0.6, 0.95, 0.38, "sawtooth", 65.41, true);
  }

  function victory(christmas) {
    if (christmas) {
      // Opening phrase of the traditional Jingle Bells melody, played on bells.
      const melody = [[659.25,.18],[659.25,.18],[659.25,.36],[659.25,.18],[659.25,.18],[659.25,.36],
        [659.25,.18],[783.99,.18],[523.25,.27],[587.33,.09],[659.25,.64]];
      let offset = 0;
      melody.forEach(([frequency, beat]) => { bell(frequency, offset, beat + 0.35, 0.27); offset += beat; });
      [523.25, 659.25, 783.99].forEach(frequency => bell(frequency, offset, 1.2, 0.15));
    } else {
      [523.25, 659.25, 783.99, 1046.5, 880, 1046.5, 1318.51].forEach((frequency, index) =>
        tone(frequency, index * 0.14, index === 6 ? 0.85 : 0.3, 0.3, "triangle"));
      [523.25, 659.25, 783.99].forEach(frequency => tone(frequency, 0.84, 1, 0.13, "sine"));
    }
  }

  function play(effect, christmas) {
    if (!enabled || !context) return;
    const perform = () => {
      if (!enabled || context.state !== "running") return;
      try {
        if (effect === "assassin") christmas ? bahHumbug() : wompWomp();
        else if (effect === "victory") victory(christmas);
        else if (christmas) { bell(1046.5, 0, 0.45, 0.2); bell(1318.51, 0.09, 0.6, 0.2); }
        else { tone(783.99, 0, 0.25, 0.25); tone(1046.5, 0.08, 0.4, 0.24); }
      } catch { /* Keep audio failures separate from game state. */ }
    };
    if (context.state === "suspended") context.resume().then(perform).catch(() => {});
    else perform();
  }

  function sync(state) {
    const cards = state.cards || [];
    const sameBoard = cards.length > 0 && previousCards.size === cards.length && cards.every(card => previousCards.has(card.id));
    const newlyRevealed = sameBoard ? cards.filter(card => card.revealed && !previousCards.get(card.id)) : [];
    const justWon = sameBoard && state.gameOver && !previousGameOver;
    previousCards = new Map(cards.map(card => [card.id, Boolean(card.revealed)]));
    previousGameOver = Boolean(state.gameOver);
    // Initial loads, new boards, corrections, view switches and repeated syncs stay silent.
    if (justWon && state.gameOverReason === "assassin") play("assassin", Boolean(state.christmasMode));
    else if (justWon && state.gameOverReason === "all-words") play("victory", Boolean(state.christmasMode));
    else if (newlyRevealed.length) play(newlyRevealed.some(card => card.role === "assassin") ? "assassin" : "reveal", Boolean(state.christmasMode));
  }

  function setEnabled(value) {
    enabled = Boolean(value);
    try { localStorage.setItem(preferenceKey, String(enabled)); } catch {}
    if (output && context) output.gain.setTargetAtTime(enabled ? 0.28 : 0, context.currentTime, 0.025);
    if (enabled) unlock();
    else window.speechSynthesis?.cancel();
  }

  window.CodenamesAudio = { sync, unlock, setEnabled, isEnabled: () => enabled };
  document.addEventListener("pointerdown", unlock, { passive: true });
  document.addEventListener("keydown", unlock, { passive: true });
})();
