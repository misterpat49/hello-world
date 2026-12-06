/* Device-local audio; shared card state drives effects without replaying old games. */
(() => {
  "use strict";
  const preferenceKey = "pendy-codenames-sound-enabled";
  const masterVolume = 0.65;
  // Unity peak after the shared output gain: full application volume for reveals.
  const revealVolume = 1 / masterVolume;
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
        output.gain.value = masterVolume;
        output.connect(compressor);
        compressor.connect(context.destination);
      }
      if (context.state === "suspended") context.resume().catch(() => {});
    } catch { /* Audio can be unavailable without affecting play. */ }
  }

  function tone(frequency, offset, duration, volume = 0.3, type = "sine", endFrequency = null, mellow = false, sustain = false, attack = 0.014) {
    const start = context.currentTime + offset;
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    if (endFrequency) oscillator.frequency.exponentialRampToValueAtTime(endFrequency, start + duration);
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(Math.max(0.0001, volume), start + attack);
    if (sustain) envelope.gain.setValueAtTime(volume, start + Math.max(0.02, duration - 0.22));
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

  function blackCardBuzz() {
    tone(130.81, 0, 1, 0.2, "sawtooth", null, false, true);
    tone(65.41, 0, 1, 0.07, "square", null, false, true);
  }

  function reveal(christmas) {
    if (christmas) { bell(1046.5, 0, 0.45, revealVolume); bell(1318.51, 0.09, 0.6, revealVolume); }
    else { tone(783.99, 0, 0.25, revealVolume); tone(1046.5, 0.08, 0.4, revealVolume); }
  }

  function shotSong() {
    // A five-second Deck the Halls excerpt; victory uses Jingle Bells.
    const C = 523.25, D = 587.33, E = 659.25, F = 698.46, G = 783.99, B = 493.88;
    const melody = [
      [G,1.5],[F,0.5],[E,1],[D,1],[C,1],[D,1],[E,1],[C,1],
      [D,0.5],[E,0.5],[F,0.5],[D,0.5],[E,1],[D,1],[C,1],[B,1],[C,2]
    ];
    const beat = 0.245;
    let offset = 0.55;
    melody.forEach(([frequency, beats]) => {
      bell(frequency, offset, beats * beat * 0.85, 0.25);
      offset += beats * beat;
    });
    [C, E, G].forEach(frequency => tone(frequency, 4.43, 0.53, 0.13, "sine", null, false, false, 0.04));
  }

  function victory(christmas, delay = 0) {
    if (christmas) {
      // Full traditional Jingle Bells chorus, with a bell-chord finish.
      const C = 523.25, D = 587.33, E = 659.25, F = 698.46, G = 783.99;
      const opening = [[E,1],[E,1],[E,2],[E,1],[E,1],[E,2],[E,1],[G,1],[C,1.5],[D,.5],[E,4]];
      const middle = [[F,1],[F,1],[F,1],[F,1],[F,1],[E,1],[E,1],[E,.5],[E,.5],[D,1],[D,1],[E,1],[D,2],[G,2]];
      const ending = [[F,1],[F,1],[F,1],[F,1],[F,1],[E,1],[E,1],[E,.5],[E,.5],[G,1],[G,1],[F,1],[D,1],[C,4]];
      const melody = [...opening, ...middle, ...opening, ...ending];
      let offset = delay;
      melody.forEach(([frequency, beats]) => {
        const duration = beats * 0.19;
        bell(frequency, offset, duration + 0.3, 0.35);
        offset += duration;
      });
      [C, E, G, C * 2].forEach(frequency => bell(frequency, offset, 1.5, 0.2));
    } else {
      [523.25, 659.25, 783.99, 1046.5, 880, 1046.5, 1318.51].forEach((frequency, index) =>
        tone(frequency, delay + index * 0.14, index === 6 ? 0.85 : 0.3, 0.3, "triangle"));
      [523.25, 659.25, 783.99].forEach(frequency => tone(frequency, delay + 0.84, 1, 0.13, "sine"));
    }
  }

  function play(effect, christmas) {
    if (!enabled || !context) return;
    const perform = () => {
      if (!enabled || context.state !== "running") return;
      try {
        if (effect === "assassin") blackCardBuzz();
        else if (effect === "victory") victory(christmas);
        else if (effect === "shot" || effect === "shot-victory") {
          reveal(christmas);
          shotSong();
          if (effect === "shot-victory") victory(christmas, 5);
        }
        else reveal(christmas);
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
    const shotReveal = state.takeAShot && newlyRevealed.some(card =>
      ["red", "blue"].includes(card.role) && (Array.isArray(state.shotCardIds?.[card.role])
        ? state.shotCardIds[card.role].includes(card.id)
        : state.shotCardIds?.[card.role] === card.id));
    previousCards = new Map(cards.map(card => [card.id, Boolean(card.revealed)]));
    previousGameOver = Boolean(state.gameOver);
    // Initial loads, new boards, corrections, view switches and repeated syncs stay silent.
    if (justWon && state.gameOverReason === "assassin") play("assassin", Boolean(state.christmasMode));
    else if (justWon && state.gameOverReason === "all-words") play(shotReveal ? "shot-victory" : "victory", Boolean(state.christmasMode));
    else if (newlyRevealed.length) play(newlyRevealed.some(card => card.role === "assassin") ? "assassin" : shotReveal ? "shot" : "reveal", Boolean(state.christmasMode));
  }

  function setEnabled(value) {
    enabled = Boolean(value);
    try { localStorage.setItem(preferenceKey, String(enabled)); } catch {}
    if (output && context) output.gain.setTargetAtTime(enabled ? masterVolume : 0, context.currentTime, 0.025);
    if (enabled) unlock();
  }

  window.CodenamesAudio = { sync, unlock, setEnabled, isEnabled: () => enabled };
  document.addEventListener("pointerdown", unlock, { passive: true });
  document.addEventListener("keydown", unlock, { passive: true });
})();
