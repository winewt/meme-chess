(() => {
  'use strict';

  /* =========================================================
     CONSTANTS & PIECE DATA
  ========================================================= */
  const PIECE_STATS = {
    p: { name: 'Пешка', value: 1, maxHp: 40, damage: 15 },
    n: { name: 'Конь', value: 3, maxHp: 80, damage: 25 },
    b: { name: 'Слон', value: 3, maxHp: 80, damage: 25 },
    r: { name: 'Ладья', value: 5, maxHp: 110, damage: 35 },
    q: { name: 'Ферзь', value: 9, maxHp: 150, damage: 50 },
    k: { name: 'Король', value: 100, maxHp: 220, damage: 65 }
  };

  const PIECE_SYMBOLS = {
    w: { k: '♔', q: '♕', r: '♖', b: '♗', n: '♘', p: '♙' },
    b: { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' }
  };

  const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

  // Track name shown in the main menu (change the text here if the music file is renamed)
  const MENU_MUSIC_TITLE = 'Chill Gambit';
  const SETTINGS_STORAGE_KEY = 'memeChess.settings.v1';
  const AGREEMENT_STORAGE_KEY = 'memeChess.agreementAccepted';

  const SOUND_FILES = {
    'move': 'assets/sounds/move.mp3',
    'capture-start': 'assets/sounds/capture-start.mp3',
    'duel-hit': 'assets/sounds/duel-hit.mp3',
    'heal': 'assets/sounds/heal.mp3',
    'a-train-cant-stop': 'assets/sounds/a-train-cant-stop.mp3',
    'a-train-hit': 'assets/sounds/a-train-hit.mp3',
    'three-buttons': 'assets/sounds/three-buttons.mp3',
    'tck-van': 'assets/sounds/tck-van.mp3',
    'jojo-stand': 'assets/sounds/jojo-stand.mp3',
    'jojo-barrage': 'assets/sounds/jojo-barrage.mp3',
    'sniper-shot': 'assets/sounds/sniper-shot.mp3',
    'doom-gib': 'assets/sounds/doom-gib.mp3',
    'rebar': 'assets/sounds/rebar.mp3',
    'gunshot': 'assets/sounds/gunshot.mp3',
    'bgm-chill': 'assets/sounds/bgm-chill.mp3',
    'bgm-duel': 'assets/sounds/bgm-duel.mp3'
  };

  const PIECE_SQUARE_TABLES = {
    p: [
      [0, 0, 0, 0, 0, 0, 0, 0],
      [50, 50, 50, 50, 50, 50, 50, 50],
      [10, 10, 20, 30, 30, 20, 10, 10],
      [5, 5, 10, 25, 25, 10, 5, 5],
      [0, 0, 0, 20, 20, 0, 0, 0],
      [5, -5, -10, 0, 0, -10, -5, 5],
      [5, 10, 10, -20, -20, 10, 10, 5],
      [0, 0, 0, 0, 0, 0, 0, 0]
    ],
    n: [
      [-50, -40, -30, -30, -30, -30, -40, -50],
      [-40, -20, 0, 0, 0, 0, -20, -40],
      [-30, 0, 10, 15, 15, 10, 0, -30],
      [-30, 5, 15, 20, 20, 15, 5, -30],
      [-30, 0, 15, 20, 20, 15, 0, -30],
      [-30, 5, 10, 15, 15, 10, 5, -30],
      [-40, -20, 0, 5, 5, 0, -20, -40],
      [-50, -40, -30, -30, -30, -30, -40, -50]
    ],
    b: [
      [-20, -10, -10, -10, -10, -10, -10, -20],
      [-10, 0, 0, 0, 0, 0, 0, -10],
      [-10, 0, 5, 10, 10, 5, 0, -10],
      [-10, 5, 5, 10, 10, 5, 5, -10],
      [-10, 0, 10, 10, 10, 10, 0, -10],
      [-10, 10, 10, 10, 10, 10, 10, -10],
      [-10, 5, 0, 0, 0, 0, 5, -10],
      [-20, -10, -10, -10, -10, -10, -10, -20]
    ],
    r: [
      [0, 0, 0, 0, 0, 0, 0, 0],
      [5, 10, 10, 10, 10, 10, 10, 5],
      [-5, 0, 0, 0, 0, 0, 0, -5],
      [-5, 0, 0, 0, 0, 0, 0, -5],
      [-5, 0, 0, 0, 0, 0, 0, -5],
      [-5, 0, 0, 0, 0, 0, 0, -5],
      [-5, 0, 0, 0, 0, 0, 0, -5],
      [0, 0, 0, 5, 5, 0, 0, 0]
    ],
    q: [
      [-20, -10, -10, -5, -5, -10, -10, -20],
      [-10, 0, 0, 0, 0, 0, 0, -10],
      [-10, 0, 5, 5, 5, 5, 0, -10],
      [-5, 0, 5, 5, 5, 5, 0, -5],
      [0, 0, 5, 5, 5, 5, 0, -5],
      [-10, 5, 5, 5, 5, 5, 0, -10],
      [-10, 0, 5, 0, 0, 0, 0, -10],
      [-20, -10, -10, -5, -5, -10, -10, -20]
    ],
    k: [
      [-30, -40, -40, -50, -50, -40, -40, -30],
      [-30, -40, -40, -50, -50, -40, -40, -30],
      [-30, -40, -40, -50, -50, -40, -40, -30],
      [-30, -40, -40, -50, -50, -40, -40, -30],
      [-20, -30, -30, -40, -40, -30, -30, -20],
      [-10, -20, -20, -20, -20, -20, -20, -10],
      [20, 20, 0, 0, 0, 0, 20, 20],
      [20, 30, 10, 0, 0, 10, 30, 20]
    ]
  };

  /* =========================================================
     SVG ARTWORK GENERATORS
  ========================================================= */
  function getPieceSVG(color, type) {
    const fill = color === 'w' ? '#ffffff' : '#1f1e1c';
    const stroke = color === 'w' ? '#1c1b19' : '#e8e5dc';
    const detail = color === 'w' ? '#1c1b19' : '#d8d4ca';
    const baseFill = color === 'w' ? '#ece9e1' : '#141312';

    const shapes = {
      p: `
        <circle cx="22.5" cy="14" r="6" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/>
        <path d="M16.5 22c0-2.5 2.5-4.5 6-4.5s6 2 6 4.5c0 1.4-.7 2.5-1.6 3.2 2.4 2.4 4.1 6.1 4.6 10.3h-18c.5-4.2 2.2-7.9 4.6-10.3-.9-.7-1.6-1.8-1.6-3.2z" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <rect x="11" y="35.5" width="23" height="4.5" rx="2" fill="${baseFill}" stroke="${stroke}" stroke-width="2.2"/>
      `,
      r: `
        <path d="M12 10h4v4h4v-4h5v4h4v-4h4v8l-3 3v12l3 3v4H12v-4l3-3V21l-3-3v-8z" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <line x1="15" y1="21" x2="30" y2="21" stroke="${detail}" stroke-width="1.8"/>
        <line x1="15" y1="33" x2="30" y2="33" stroke="${detail}" stroke-width="1.8"/>
      `,
      n: `
        <path d="M14 36c.6-6.5 2.5-11 6-14-1.8.2-4.8.7-6.5 1.8-1.5-2.6.8-7.5 3.8-10.2l1.8-3.8 3.2 2.2c2.2-.8 5.2-.5 7.5 1.3 4.3 3.4 4.8 11.4 3.7 19.7l1.5 3v4H12.5v-4H14z" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="20.5" cy="15.5" r="1.4" fill="${detail}"/>
        <path d="M16 19.5c-1.1 1-1.6 2-1.8 2.8" stroke="${detail}" stroke-width="1.8" stroke-linecap="round"/>
        <rect x="11.5" y="36" width="22" height="4" rx="1.5" fill="${baseFill}" stroke="${stroke}" stroke-width="2.2"/>
      `,
      b: `
        <circle cx="22.5" cy="9" r="2.6" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
        <path d="M22.5 12c-5 4-7.5 8.8-7.5 13.5 0 3.6 1.8 6.4 4.5 7.8l-3 2.7v4h12v-4l-3-2.7c2.7-1.4 4.5-4.2 4.5-7.8 0-4.7-2.5-9.5-7.5-13.5z" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M19.5 19.5l6 6M25.5 19.5l-6 6" stroke="${detail}" stroke-width="2" stroke-linecap="round"/>
        <rect x="11.5" y="36" width="22" height="4" rx="1.5" fill="${baseFill}" stroke="${stroke}" stroke-width="2.2"/>
      `,
      q: `
        <circle cx="9" cy="14" r="2.2" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>
        <circle cx="15.5" cy="10.5" r="2.2" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>
        <circle cx="22.5" cy="9" r="2.4" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>
        <circle cx="29.5" cy="10.5" r="2.2" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>
        <circle cx="36" cy="14" r="2.2" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>
        <path d="M10 16.5l5 13.5 1-17 6.5 14 6.5-14 1 17 5-13.5-3.2 19.5H13.2L10 16.5z" fill="${fill}" stroke="${stroke}" stroke-width="2.1" stroke-linejoin="round"/>
        <rect x="11.5" y="36" width="22" height="4" rx="1.5" fill="${baseFill}" stroke="${stroke}" stroke-width="2.2"/>
      `,
      k: `
        <path d="M22.5 7v7M19 10.5h7" stroke="${stroke}" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M15.5 34c-3.8-3.8-5.5-9-3.5-13.2 1.8-3.6 6.2-4.2 10.5-.8 4.3-3.4 8.7-2.8 10.5.8 2 4.2.3 9.4-3.5 13.2H15.5z" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M22.5 20v14" stroke="${detail}" stroke-width="1.8"/>
        <rect x="11.5" y="35.5" width="22" height="4.5" rx="1.5" fill="${baseFill}" stroke="${stroke}" stroke-width="2.2"/>
      `
    };

    return `<svg class="piece-svg" viewBox="0 0 45 45" aria-hidden="true">${shapes[type] || ''}</svg>`;
  }

  function getStandSVG() {
    return `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="standGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#c86bff" stop-opacity="0.92"/>
            <stop offset="100%" stop-color="#5d26c1" stop-opacity="0.88"/>
          </linearGradient>
        </defs>
        <path d="M18 54 L14 34 L10 22 L20 12 L32 8 L44 14 L50 26 L44 36 L40 54 Z" fill="url(#standGrad)" stroke="#ffd859" stroke-width="2.2"/>
        <path d="M22 22 L28 24 L24 27 Z M36 22 L42 24 L38 27 Z" fill="#fff275"/>
        <path d="M18 32 L10 38 M44 32 L54 38" stroke="#ffd859" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `;
  }

  function getPistolSVG() {
    return `
      <svg class="king-pistol" viewBox="0 0 32 32" aria-hidden="true">
        <rect x="6" y="10" width="20" height="6" rx="1" fill="#3a3d42" stroke="#111" stroke-width="1.5"/>
        <rect x="8" y="16" width="6" height="10" rx="1" fill="#5c4028" stroke="#111" stroke-width="1.5"/>
        <rect x="14" y="16" width="4" height="3" fill="#222"/>
      </svg>
    `;
  }

  function getBloodSVG(seed) {
    const s = (seed * 9301 + 49297) % 233280;
    const ox = (s % 12) - 6;
    const oy = ((s >> 3) % 12) - 6;
    return `
      <svg class="blood-trail" viewBox="0 0 64 64" aria-hidden="true">
        <g transform="translate(${ox}, ${oy})">
          <rect x="18" y="22" width="24" height="18" fill="#8b0000"/>
          <rect x="14" y="28" width="12" height="14" fill="#a80707"/>
          <rect x="34" y="18" width="14" height="12" fill="#700000"/>
          <rect x="24" y="36" width="18" height="12" fill="#b30b0b"/>
          <rect x="10" y="18" width="6" height="6" fill="#990000"/>
          <rect x="46" y="38" width="6" height="6" fill="#990000"/>
          <rect x="28" y="12" width="6" height="6" fill="#b81414"/>
          <rect x="16" y="46" width="8" height="5" fill="#7a0000"/>
        </g>
      </svg>
    `;
  }

  const DUCK_CHILL_SFX_KEYS = new Set([
    'a-train-cant-stop',
    'a-train-hit',
    'three-buttons',
    'tck-van',
    'jojo-stand',
    'jojo-barrage',
    'sniper-shot',
    'gunshot'
  ]);

  /* =========================================================
     SOUND MANAGER (MP3 + WEB AUDIO API FALLBACK)
  ========================================================= */
  class SoundManager {
    constructor() {
      this.muted = false;
      this.timeStopMuted = false;
      this.ctx = null;
      this.buffers = {};
      this.audioElements = {};
      this.failedKeys = new Set();

      this.bgmMode = 'none'; // 'none' | 'chill' | 'duel'
      this.activeSfxCount = 0;
      this.bgmAudios = {};
      this.synthBgmTimer = null;
      this.synthBgmStep = 0;
      this.synthBgmActiveMode = 'none';
    }

    ensureContext() {
      if (this.muted) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    setMuted(muted) {
      this.muted = muted;
      this.syncBgmState();
    }

    setTimeStopMuted(muted) {
      this.timeStopMuted = muted;
      this.syncBgmState();
    }

    setBgmMode(mode) {
      if (this.bgmMode === mode) {
        this.syncBgmState();
        return;
      }
      this.bgmMode = mode;
      // Reset track position when switching between chill and duel
      if (mode !== 'chill' && this.bgmAudios['bgm-chill']) {
        try {
          this.bgmAudios['bgm-chill'].pause();
        } catch (_) {}
      }
      if (mode !== 'duel' && this.bgmAudios['bgm-duel']) {
        try {
          this.bgmAudios['bgm-duel'].pause();
          this.bgmAudios['bgm-duel'].currentTime = 0;
        } catch (_) {}
      }
      this.synthBgmStep = 0;
      this.syncBgmState();
    }

    beginSfxTracking() {
      this.activeSfxCount++;
      this.syncBgmState();
      let finished = false;
      return () => {
        if (finished) return;
        finished = true;
        this.activeSfxCount = Math.max(0, this.activeSfxCount - 1);
        this.syncBgmState();
      };
    }

    getBgmAudio(key, volume) {
      if (this.failedKeys.has(key) || !SOUND_FILES[key]) return null;
      if (!this.bgmAudios[key]) {
        try {
          const audio = new Audio();
          audio.preload = 'none';
          audio.loop = true;
          audio.volume = volume;
          audio.addEventListener('error', () => {
            this.failedKeys.add(key);
            this.syncBgmState();
          });
          audio.src = SOUND_FILES[key];
          this.bgmAudios[key] = audio;
        } catch (_) {
          this.failedKeys.add(key);
          return null;
        }
      }
      return this.failedKeys.has(key) ? null : this.bgmAudios[key];
    }

    stopSynthBgm() {
      if (this.synthBgmTimer) {
        clearInterval(this.synthBgmTimer);
        this.synthBgmTimer = null;
      }
      this.synthBgmActiveMode = 'none';
    }

    startSynthBgm(mode) {
      if (this.synthBgmActiveMode === mode && this.synthBgmTimer) return;
      this.stopSynthBgm();
      this.synthBgmActiveMode = mode;

      const stepMs = mode === 'chill' ? 700 : 190;
      const playStep = () => {
        if (this.muted || this.timeStopMuted) return;
        if (mode === 'chill' && (this.bgmMode !== 'chill' || this.activeSfxCount > 0)) return;
        if (mode === 'duel' && this.bgmMode !== 'duel') return;
        const ctx = this.ensureContext();
        if (!ctx) return;
        const now = ctx.currentTime;

        if (mode === 'chill') {
          const chords = [
            [261.63, 329.63, 392.0, 493.88], // Cmaj7
            [220.0, 261.63, 329.63, 392.0],  // Am7
            [174.61, 220.0, 261.63, 329.63], // Fmaj7
            [196.0, 246.94, 293.66, 329.63]  // G6
          ];
          const idx = Math.floor(this.synthBgmStep / 2) % chords.length;
          const chord = chords[idx];
          const note = chord[this.synthBgmStep % chord.length];
          this._tone(ctx, 'sine', note, note, now, 0.58, 0.032);
          if (this.synthBgmStep % 2 === 0) {
            this._tone(ctx, 'triangle', chord[0] * 0.5, chord[0] * 0.5, now, 0.62, 0.025);
          }
        } else if (mode === 'duel') {
          const lead = [329.63, 392.0, 493.88, 392.0, 440.0, 392.0, 349.23, 329.63];
          const bass = [164.81, 164.81, 196.0, 196.0, 146.83, 146.83, 130.81, 146.83];
          const s = this.synthBgmStep % lead.length;
          this._tone(ctx, 'square', lead[s], lead[s], now, 0.14, 0.045);
          this._tone(ctx, 'triangle', bass[s], bass[s], now, 0.16, 0.055);
        }
        this.synthBgmStep++;
      };

      playStep();
      this.synthBgmTimer = setInterval(playStep, stepMs);
    }

    syncBgmState() {
      const chillEl = this.bgmAudios['bgm-chill'];
      const duelEl = this.bgmAudios['bgm-duel'];

      // Chill BGM pauses only during special/prominent SFX, mute, or Knight Stand time-stop
      const shouldPlayChill = !this.muted && !this.timeStopMuted && this.bgmMode === 'chill' && this.activeSfxCount === 0;
      const shouldPlayDuel = !this.muted && !this.timeStopMuted && this.bgmMode === 'duel';

      if (!shouldPlayChill && chillEl) {
        try { chillEl.pause(); } catch (_) {}
      }
      if (!shouldPlayDuel && duelEl) {
        try { duelEl.pause(); } catch (_) {}
      }

      if (shouldPlayChill) {
        const audio = this.getBgmAudio('bgm-chill', 0.16);
        if (audio) {
          this.stopSynthBgm();
          const p = audio.play();
          if (p && typeof p.catch === 'function') {
            p.catch(() => {
              this.failedKeys.add('bgm-chill');
              if (!this.muted && !this.timeStopMuted && this.bgmMode === 'chill' && this.activeSfxCount === 0) {
                this.startSynthBgm('chill');
              }
            });
          }
        } else {
          this.startSynthBgm('chill');
        }
      } else if (shouldPlayDuel) {
        const audio = this.getBgmAudio('bgm-duel', 0.28);
        if (audio) {
          this.stopSynthBgm();
          const p = audio.play();
          if (p && typeof p.catch === 'function') {
            p.catch(() => {
              this.failedKeys.add('bgm-duel');
              if (!this.muted && !this.timeStopMuted && this.bgmMode === 'duel') {
                this.startSynthBgm('duel');
              }
            });
          }
        } else {
          this.startSynthBgm('duel');
        }
      } else {
        this.stopSynthBgm();
      }
    }

    play(key) {
      if (this.muted) return;
      this.ensureContext();
      const endSfx = DUCK_CHILL_SFX_KEYS.has(key) ? this.beginSfxTracking() : () => {};

      if (!this.failedKeys.has(key) && SOUND_FILES[key]) {
        try {
          if (!this.audioElements[key]) {
            const audio = new Audio();
            audio.preload = 'none';
            audio.addEventListener('error', () => {
              this.failedKeys.add(key);
            });
            audio.src = SOUND_FILES[key];
            this.audioElements[key] = audio;
          }
          const el = this.audioElements[key];
          if (el && !this.failedKeys.has(key)) {
            const onEnd = () => {
              el.removeEventListener('ended', onEnd);
              el.removeEventListener('error', onErr);
              clearTimeout(safetyTimer);
              endSfx();
            };
            const onErr = () => {
              el.removeEventListener('ended', onEnd);
              el.removeEventListener('error', onErr);
              clearTimeout(safetyTimer);
              this.failedKeys.add(key);
              const ms = this.playSynth(key);
              setTimeout(endSfx, ms);
            };
            const estMs = (Number.isFinite(el.duration) && el.duration > 0)
              ? Math.ceil(el.duration * 1000) + 120
              : 1400;
            const safetyTimer = setTimeout(onEnd, estMs);
            el.addEventListener('ended', onEnd);
            el.addEventListener('error', onErr);
            el.currentTime = 0;
            const playPromise = el.play();
            if (playPromise && typeof playPromise.catch === 'function') {
              playPromise.catch(() => {
                onErr();
              });
            }
            return;
          }
        } catch (_) {
          this.failedKeys.add(key);
        }
      }

      const synthMs = this.playSynth(key);
      setTimeout(endSfx, synthMs);
    }

    playSynth(key) {
      const ctx = this.ensureContext();
      if (!ctx) return 100;

      const now = ctx.currentTime;
      switch (key) {
        case 'move':
          this._tone(ctx, 'triangle', 220, 110, now, 0.08, 0.25);
          return 120;
        case 'capture-start':
          this._tone(ctx, 'square', 330, 330, now, 0.07, 0.16);
          this._tone(ctx, 'square', 440, 440, now + 0.08, 0.07, 0.16);
          this._tone(ctx, 'square', 660, 220, now + 0.16, 0.22, 0.18);
          return 400;
        case 'duel-hit':
          this._tone(ctx, 'sawtooth', 720, 140, now, 0.14, 0.24);
          this._noise(ctx, now + 0.04, 0.18, 0.3, 1800);
          this._tone(ctx, 'square', 180, 65, now + 0.06, 0.18, 0.26);
          return 280;
        case 'heal':
          [523, 659, 784, 1046].forEach((freq, i) => {
            this._tone(ctx, 'sine', freq, freq, now + i * 0.07, 0.14, 0.2);
          });
          return 380;
        case 'a-train-cant-stop':
          this._tone(ctx, 'sawtooth', 90, 360, now, 0.65, 0.22);
          this._tone(ctx, 'square', 180, 520, now + 0.15, 0.5, 0.12);
          return 700;
        case 'a-train-hit':
          this._noise(ctx, now, 0.24, 0.35, 900);
          this._tone(ctx, 'sawtooth', 260, 55, now, 0.25, 0.3);
          return 300;
        case 'three-buttons':
          [697, 770, 852].forEach((f, i) => {
            this._tone(ctx, 'sine', f, f, now + i * 0.11, 0.09, 0.18);
            this._tone(ctx, 'sine', 1209, 1209, now + i * 0.11, 0.09, 0.12);
          });
          return 380;
        case 'tck-van':
          this._tone(ctx, 'sawtooth', 75, 115, now, 0.6, 0.2);
          this._noise(ctx, now + 0.35, 0.28, 0.22, 1600);
          this._tone(ctx, 'square', 580, 440, now + 0.55, 0.2, 0.14);
          return 800;
        case 'jojo-stand':
          this._tone(ctx, 'sawtooth', 420, 48, now, 0.65, 0.26);
          this._tone(ctx, 'sine', 160, 40, now + 0.05, 0.7, 0.3);
          return 780;
        case 'jojo-barrage':
          for (let i = 0; i < 6; i++) {
            this._noise(ctx, now + i * 0.06, 0.05, 0.24, 1200);
            this._tone(ctx, 'square', 220 - i * 15, 80, now + i * 0.06, 0.05, 0.18);
          }
          return 420;
        case 'sniper-shot':
          this._noise(ctx, now, 0.25, 0.42, 2400);
          this._tone(ctx, 'sawtooth', 900, 90, now, 0.22, 0.28);
          return 300;
        case 'doom-gib':
          this._noise(ctx, now, 0.28, 0.36, 700);
          this._tone(ctx, 'sawtooth', 160, 42, now, 0.28, 0.3);
          return 320;
        case 'rebar':
          this._tone(ctx, 'triangle', 1200, 420, now, 0.35, 0.22);
          this._tone(ctx, 'square', 880, 290, now + 0.02, 0.3, 0.14);
          this._noise(ctx, now + 0.05, 0.22, 0.22, 1500);
          return 400;
        case 'gunshot':
          this._noise(ctx, now, 0.32, 0.45, 2200);
          this._tone(ctx, 'sawtooth', 320, 45, now, 0.22, 0.35);
          return 360;
        default:
          this._tone(ctx, 'sine', 440, 220, now, 0.1, 0.15);
          return 150;
      }
    }

    _tone(ctx, type, startFreq, endFreq, startTime, duration, volume) {
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(Math.max(20, startFreq), startTime);
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), startTime + duration);
        gain.gain.setValueAtTime(volume, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(startTime);
        osc.stop(startTime + duration + 0.02);
      } catch (_) {}
    }

    _noise(ctx, startTime, duration, volume, cutoff) {
      try {
        const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
        const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < sampleCount; i++) {
          data[i] = (Math.random() * 2 - 1) * (1 - i / sampleCount);
        }
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(cutoff, startTime);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(volume, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        src.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        src.start(startTime);
      } catch (_) {}
    }
  }

  /* =========================================================
     CHESS ENGINE & BOT AI
  ========================================================= */
  let nextPieceId = 1;

  function makePiece(color, type) {
    const stats = PIECE_STATS[type];
    return {
      id: nextPieceId++,
      color,
      type,
      hp: stats.maxHp,
      maxHp: stats.maxHp,
      aTrainCooldown: 0
    };
  }

  function createInitialBoard() {
    const board = Array.from({ length: 8 }, () => Array(8).fill(null));
    const backRank = ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'];
    for (let c = 0; c < 8; c++) {
      board[0][c] = makePiece('b', backRank[c]);
      board[1][c] = makePiece('b', 'p');
      board[6][c] = makePiece('w', 'p');
      board[7][c] = makePiece('w', backRank[c]);
    }
    return board;
  }

  function cloneBoard(board) {
    return board.map(row => row.map(cell => (cell ? { ...cell } : null)));
  }

  function inBounds(r, c) {
    return r >= 0 && r < 8 && c >= 0 && c < 8;
  }

  function opponentOf(color) {
    return color === 'w' ? 'b' : 'w';
  }

  function findKing(board, color) {
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        if (p && p.color === color && p.type === 'k') {
          return { r, c };
        }
      }
    }
    return null;
  }

  function isSquareAttacked(board, targetR, targetC, byColor) {
    // Pawns
    const pawnDir = byColor === 'w' ? 1 : -1; // attack comes from row targetR + pawnDir
    const pr = targetR + pawnDir;
    if (inBounds(pr, targetC - 1)) {
      const p = board[pr][targetC - 1];
      if (p && p.color === byColor && p.type === 'p') return true;
    }
    if (inBounds(pr, targetC + 1)) {
      const p = board[pr][targetC + 1];
      if (p && p.color === byColor && p.type === 'p') return true;
    }

    // Knights
    const knightDeltas = [
      [-2, -1], [-2, 1], [-1, -2], [-1, 2],
      [1, -2], [1, 2], [2, -1], [2, 1]
    ];
    for (const [dr, dc] of knightDeltas) {
      const nr = targetR + dr;
      const nc = targetC + dc;
      if (inBounds(nr, nc)) {
        const p = board[nr][nc];
        if (p && p.color === byColor && p.type === 'n') return true;
      }
    }

    // King
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const kr = targetR + dr;
        const kc = targetC + dc;
        if (inBounds(kr, kc)) {
          const p = board[kr][kc];
          if (p && p.color === byColor && p.type === 'k') return true;
        }
      }
    }

    // Orthogonal sliders (Rook, Queen)
    const orthoDirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    for (const [dr, dc] of orthoDirs) {
      let r = targetR + dr;
      let c = targetC + dc;
      while (inBounds(r, c)) {
        const p = board[r][c];
        if (p) {
          if (p.color === byColor && (p.type === 'r' || p.type === 'q')) return true;
          break;
        }
        r += dr;
        c += dc;
      }
    }

    // Diagonal sliders (Bishop, Queen)
    const diagDirs = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
    for (const [dr, dc] of diagDirs) {
      let r = targetR + dr;
      let c = targetC + dc;
      while (inBounds(r, c)) {
        const p = board[r][c];
        if (p) {
          if (p.color === byColor && (p.type === 'b' || p.type === 'q')) return true;
          break;
        }
        r += dr;
        c += dc;
      }
    }

    return false;
  }

  function isKingInCheck(board, color) {
    const kPos = findKing(board, color);
    if (!kPos) return false;
    return isSquareAttacked(board, kPos.r, kPos.c, opponentOf(color));
  }

  function getAttackingSquares(board, color) {
    const kPos = findKing(board, color);
    if (!kPos) return [];
    const attackers = [];
    const byColor = opponentOf(color);
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        if (!p || p.color !== byColor) continue;
        const pseudo = getPseudoLegalMoves(board, r, c, { wK: false, wQ: false, bK: false, bQ: false }, null, true);
        if (pseudo.some(m => m.toR === kPos.r && m.toC === kPos.c)) {
          attackers.push({ r, c, piece: p });
        }
      }
    }
    return attackers;
  }

  function getPseudoLegalMoves(board, r, c, castlingRights, enPassantTarget, attacksOnly = false) {
    const piece = board[r][c];
    if (!piece) return [];
    const moves = [];
    const color = piece.color;
    const enemy = opponentOf(color);

    if (piece.type === 'p') {
      const dir = color === 'w' ? -1 : 1;
      const startRow = color === 'w' ? 6 : 1;
      const promoRow = color === 'w' ? 0 : 7;

      if (!attacksOnly && inBounds(r + dir, c) && !board[r + dir][c]) {
        moves.push({
          fromR: r, fromC: c, toR: r + dir, toC: c,
          isCapture: false, isPromotion: (r + dir === promoRow)
        });
        if (r === startRow && inBounds(r + 2 * dir, c) && !board[r + 2 * dir][c]) {
          moves.push({
            fromR: r, fromC: c, toR: r + 2 * dir, toC: c,
            isCapture: false, isDoublePush: true
          });
        }
      }

      for (const dc of [-1, 1]) {
        const nr = r + dir;
        const nc = c + dc;
        if (!inBounds(nr, nc)) continue;
        const target = board[nr][nc];
        if (target && target.color === enemy) {
          moves.push({
            fromR: r, fromC: c, toR: nr, toC: nc,
            isCapture: true, captureR: nr, captureC: nc,
            isPromotion: (nr === promoRow)
          });
        } else if (!attacksOnly && enPassantTarget && enPassantTarget.r === nr && enPassantTarget.c === nc) {
          const epPawn = board[enPassantTarget.pawnR][enPassantTarget.pawnC];
          if (epPawn && epPawn.color === enemy && epPawn.type === 'p') {
            moves.push({
              fromR: r, fromC: c, toR: nr, toC: nc,
              isCapture: true, isEnPassant: true,
              captureR: enPassantTarget.pawnR, captureC: enPassantTarget.pawnC
            });
          }
        }
      }
      return moves;
    }

    if (piece.type === 'n') {
      const deltas = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
      for (const [dr, dc] of deltas) {
        const nr = r + dr;
        const nc = c + dc;
        if (!inBounds(nr, nc)) continue;
        const target = board[nr][nc];
        if (!target) {
          moves.push({ fromR: r, fromC: c, toR: nr, toC: nc, isCapture: false });
        } else if (target.color === enemy) {
          moves.push({ fromR: r, fromC: c, toR: nr, toC: nc, isCapture: true, captureR: nr, captureC: nc });
        }
      }
      return moves;
    }

    if (piece.type === 'b' || piece.type === 'r' || piece.type === 'q') {
      const dirs = [];
      if (piece.type === 'b' || piece.type === 'q') dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
      if (piece.type === 'r' || piece.type === 'q') dirs.push([-1, 0], [1, 0], [0, -1], [0, 1]);
      for (const [dr, dc] of dirs) {
        let nr = r + dr;
        let nc = c + dc;
        while (inBounds(nr, nc)) {
          const target = board[nr][nc];
          if (!target) {
            moves.push({ fromR: r, fromC: c, toR: nr, toC: nc, isCapture: false });
          } else {
            if (target.color === enemy) {
              moves.push({ fromR: r, fromC: c, toR: nr, toC: nc, isCapture: true, captureR: nr, captureC: nc });
            }
            break;
          }
          nr += dr;
          nc += dc;
        }
      }
      return moves;
    }

    if (piece.type === 'k') {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = r + dr;
          const nc = c + dc;
          if (!inBounds(nr, nc)) continue;
          const target = board[nr][nc];
          if (!target) {
            moves.push({ fromR: r, fromC: c, toR: nr, toC: nc, isCapture: false });
          } else if (target.color === enemy) {
            moves.push({ fromR: r, fromC: c, toR: nr, toC: nc, isCapture: true, captureR: nr, captureC: nc });
          }
        }
      }

      if (!attacksOnly && castlingRights) {
        const homeRow = color === 'w' ? 7 : 0;
        if (r === homeRow && c === 4 && !isKingInCheck(board, color)) {
          const canK = color === 'w' ? castlingRights.wK : castlingRights.bK;
          const canQ = color === 'w' ? castlingRights.wQ : castlingRights.bQ;

          if (canK && !board[homeRow][5] && !board[homeRow][6]) {
            const rook = board[homeRow][7];
            if (rook && rook.color === color && rook.type === 'r') {
              if (!isSquareAttacked(board, homeRow, 5, enemy) && !isSquareAttacked(board, homeRow, 6, enemy)) {
                moves.push({ fromR: r, fromC: c, toR: homeRow, toC: 6, isCapture: false, isCastle: 'K' });
              }
            }
          }
          if (canQ && !board[homeRow][3] && !board[homeRow][2] && !board[homeRow][1]) {
            const rook = board[homeRow][0];
            if (rook && rook.color === color && rook.type === 'r') {
              if (!isSquareAttacked(board, homeRow, 3, enemy) && !isSquareAttacked(board, homeRow, 2, enemy)) {
                moves.push({ fromR: r, fromC: c, toR: homeRow, toC: 2, isCapture: false, isCastle: 'Q' });
              }
            }
          }
        }
      }
      return moves;
    }

    return moves;
  }

  function applyMoveToState(board, castlingRights, move, promoType = 'q') {
    const nextBoard = cloneBoard(board);
    const nextCastling = { ...castlingRights };
    const moving = nextBoard[move.fromR][move.fromC];
    if (!moving) return { board: nextBoard, castlingRights: nextCastling, enPassantTarget: null, captured: null };

    let captured = null;
    if (move.isCapture) {
      captured = nextBoard[move.captureR][move.captureC];
      nextBoard[move.captureR][move.captureC] = null;
    }

    nextBoard[move.fromR][move.fromC] = null;
    if (move.isPromotion) {
      const pType = move.promoType || promoType;
      const stats = PIECE_STATS[pType];
      moving.type = pType;
      moving.maxHp = stats.maxHp;
      moving.hp = stats.maxHp;
      moving.aTrainCooldown = 0;
    }
    nextBoard[move.toR][move.toC] = moving;

    if (move.isCastle === 'K') {
      const rook = nextBoard[move.toR][7];
      nextBoard[move.toR][7] = null;
      nextBoard[move.toR][5] = rook;
    } else if (move.isCastle === 'Q') {
      const rook = nextBoard[move.toR][0];
      nextBoard[move.toR][0] = null;
      nextBoard[move.toR][3] = rook;
    }

    // Update castling rights
    if (moving.type === 'k') {
      if (moving.color === 'w') { nextCastling.wK = false; nextCastling.wQ = false; }
      else { nextCastling.bK = false; nextCastling.bQ = false; }
    }
    if (moving.type === 'r') {
      if (move.fromR === 7 && move.fromC === 0) nextCastling.wQ = false;
      if (move.fromR === 7 && move.fromC === 7) nextCastling.wK = false;
      if (move.fromR === 0 && move.fromC === 0) nextCastling.bQ = false;
      if (move.fromR === 0 && move.fromC === 7) nextCastling.bK = false;
    }
    if (captured && captured.type === 'r') {
      if (move.captureR === 7 && move.captureC === 0) nextCastling.wQ = false;
      if (move.captureR === 7 && move.captureC === 7) nextCastling.wK = false;
      if (move.captureR === 0 && move.captureC === 0) nextCastling.bQ = false;
      if (move.captureR === 0 && move.captureC === 7) nextCastling.bK = false;
    }

    let nextEP = null;
    if (move.isDoublePush) {
      const midR = (move.fromR + move.toR) / 2;
      nextEP = { r: midR, c: move.fromC, pawnR: move.toR, pawnC: move.toC };
    }

    return { board: nextBoard, castlingRights: nextCastling, enPassantTarget: nextEP, captured };
  }

  function getLegalMoves(board, r, c, castlingRights, enPassantTarget) {
    const piece = board[r][c];
    if (!piece) return [];
    const pseudo = getPseudoLegalMoves(board, r, c, castlingRights, enPassantTarget, false);
    const legal = [];
    for (const m of pseudo) {
      // Never allow standard capture of enemy king (chess rules forbid king capture)
      if (m.isCapture) {
        const cap = board[m.captureR][m.captureC];
        if (cap && cap.type === 'k') continue;
      }
      const sim = applyMoveToState(board, castlingRights, m, 'q');
      if (!isKingInCheck(sim.board, piece.color)) {
        legal.push(m);
      }
    }
    return legal;
  }

  function getAllLegalMoves(board, color, castlingRights, enPassantTarget) {
    const all = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        if (p && p.color === color) {
          const moves = getLegalMoves(board, r, c, castlingRights, enPassantTarget);
          for (const m of moves) all.push(m);
        }
      }
    }
    return all;
  }

  function syncCastlingRightsWithBoard(board, castlingRights) {
    const next = { ...castlingRights };
    const wK = board[7][4];
    if (!wK || wK.color !== 'w' || wK.type !== 'k') { next.wK = false; next.wQ = false; }
    if (!board[7][7] || board[7][7].color !== 'w' || board[7][7].type !== 'r') next.wK = false;
    if (!board[7][0] || board[7][0].color !== 'w' || board[7][0].type !== 'r') next.wQ = false;

    const bK = board[0][4];
    if (!bK || bK.color !== 'b' || bK.type !== 'k') { next.bK = false; next.bQ = false; }
    if (!board[0][7] || board[0][7].color !== 'b' || board[0][7].type !== 'r') next.bK = false;
    if (!board[0][0] || board[0][0].color !== 'b' || board[0][0].type !== 'r') next.bQ = false;
    return next;
  }

  function isInsufficientMaterial(board) {
    const pieces = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        if (p && p.type !== 'k') {
          pieces.push({ color: p.color, type: p.type, sqColor: (r + c) % 2 });
        }
      }
    }
    if (pieces.length === 0) return true;
    if (pieces.length === 1 && (pieces[0].type === 'n' || pieces[0].type === 'b')) return true;
    if (pieces.length === 2 && pieces[0].type === 'b' && pieces[1].type === 'b' && pieces[0].sqColor === pieces[1].sqColor) {
      return true;
    }
    return false;
  }

  function boardKey(board, turn, castling, ep) {
    let s = turn + '|';
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        s += p ? (p.color + p.type) : '.';
      }
    }
    s += `|${castling.wK ? 1 : 0}${castling.wQ ? 1 : 0}${castling.bK ? 1 : 0}${castling.bQ ? 1 : 0}`;
    if (ep) s += `|${ep.r},${ep.c}`;
    return s;
  }

  function formatMoveNotation(boardBefore, move, promoType, isCheck, isMate) {
    const piece = boardBefore[move.fromR][move.fromC];
    if (!piece) return '';
    if (move.isCastle === 'K') return 'O-O' + (isMate ? '#' : isCheck ? '+' : '');
    if (move.isCastle === 'Q') return 'O-O-O' + (isMate ? '#' : isCheck ? '+' : '');

    const dest = FILES[move.toC] + (8 - move.toR);
    let prefix = piece.type === 'p' ? '' : piece.type.toUpperCase();
    if (piece.type === 'p' && move.isCapture) {
      prefix = FILES[move.fromC];
    }
    const cap = move.isCapture ? 'x' : '';
    const promo = move.isPromotion ? '=' + (promoType || 'q').toUpperCase() : '';
    const suffix = isMate ? '#' : isCheck ? '+' : '';
    return `${prefix}${cap}${dest}${promo}${suffix}`;
  }

  /* BOT EVALUATION & MINIMAX */
  const BOT_LEVELS = {
    1: {
      name: 'Очень лёгкий',
      desc: 'Смотрит на один ход вперёд, часто ошибается и подставляет фигуры.',
      depth: 1, maxMs: 400, quiesce: false, positional: false, kingSafety: false,
      randomMoveChance: 0.35, noise: 170, abilityMargin: 140
    },
    2: {
      name: 'Лёгкий',
      desc: 'Видит ответное взятие, но иногда играет неточно.',
      depth: 2, maxMs: 800, quiesce: false, positional: true, kingSafety: false,
      randomMoveChance: 0.08, noise: 70, abilityMargin: 100
    },
    3: {
      name: 'Средний',
      desc: 'Считает 2–3 хода вперёд. Базовый уровень бота.',
      depth: 3, adaptive: true, maxMs: 1500, quiesce: false, positional: true, kingSafety: false,
      randomMoveChance: 0, noise: 0, abilityMargin: 70
    },
    4: {
      name: 'Сложный',
      desc: 'Считает глубже, доводит размены до конца и заботится о короле.',
      depth: 3, endgameDepthBonus: 1, maxMs: 2500, quiesce: true, positional: true, kingSafety: true,
      randomMoveChance: 0, noise: 0, abilityMargin: 50
    },
    5: {
      name: 'Максимальный',
      desc: 'Глубокий перебор до 4–5 ходов, выбирает сильнейшие ходы без поблажек.',
      depth: 4, endgameDepthBonus: 1, maxMs: 4500, quiesce: true, positional: true, kingSafety: true,
      randomMoveChance: 0, noise: 0, abilityMargin: 30
    }
  };

  const SEARCH_TIMEOUT = { timeout: true };
  let searchCtx = null; // { deadline, nodes }

  function countPieces(board) {
    let n = 0;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (board[r][c]) n++;
      }
    }
    return n;
  }

  function kingSafetyScore(board) {
    // Positive = better for Black. Pawn shield in front of each king.
    let total = 0;
    for (const color of ['w', 'b']) {
      const k = findKing(board, color);
      if (!k) continue;
      const dir = color === 'b' ? 1 : -1;
      let s = 0;
      for (let dc = -1; dc <= 1; dc++) {
        const c = k.c + dc;
        if (c < 0 || c > 7) continue;
        let shielded = false;
        for (let step = 1; step <= 2; step++) {
          const rr = k.r + dir * step;
          if (!inBounds(rr, c)) break;
          const p = board[rr][c];
          if (p && p.color === color && p.type === 'p') {
            s += step === 1 ? 14 : 8;
            shielded = true;
            break;
          }
        }
        if (!shielded) s -= 10;
      }
      total += color === 'b' ? s : -s;
    }
    return total;
  }

  function evaluateBoardForBlack(board, opts = {}) {
    let score = 0;
    const vals = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000 };
    let wBishops = 0;
    let bBishops = 0;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        if (!p) continue;
        let total = vals[p.type];
        if (opts.positional !== false) {
          const pstRow = p.color === 'w' ? r : 7 - r;
          total += PIECE_SQUARE_TABLES[p.type][pstRow][c];
        }
        if (p.type === 'b') {
          if (p.color === 'w') wBishops++; else bBishops++;
        }
        score += (p.color === 'b' ? total : -total);
      }
    }
    if (opts.kingSafety) {
      score += kingSafetyScore(board);
      if (bBishops >= 2) score += 30;
      if (wBishops >= 2) score -= 30;
    }
    return score;
  }

  function orderMoves(board, moves) {
    const vals = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
    return moves.slice().sort((a, b) => {
      let sa = 0;
      let sb = 0;
      if (a.isCapture) {
        const attacker = board[a.fromR][a.fromC];
        const victim = board[a.captureR][a.captureC];
        sa += 10 * (victim ? vals[victim.type] : 1) - (attacker ? vals[attacker.type] : 1);
      }
      if (b.isCapture) {
        const attacker = board[b.fromR][b.fromC];
        const victim = board[b.captureR][b.captureC];
        sb += 10 * (victim ? vals[victim.type] : 1) - (attacker ? vals[attacker.type] : 1);
      }
      if (a.isPromotion) sa += 9;
      if (b.isPromotion) sb += 9;
      return sb - sa;
    });
  }

  function quiesce(board, castling, ep, alpha, beta, maximizingBlack, opts, qDepth) {
    const stand = evaluateBoardForBlack(board, opts);
    if (qDepth <= 0) return stand;
    const color = maximizingBlack ? 'b' : 'w';
    const caps = orderMoves(board, getAllLegalMoves(board, color, castling, ep).filter(m => m.isCapture));
    if (maximizingBlack) {
      let best = stand;
      if (best >= beta) return best;
      if (best > alpha) alpha = best;
      for (const m of caps) {
        const sim = applyMoveToState(board, castling, m, 'q');
        const val = quiesce(sim.board, sim.castlingRights, sim.enPassantTarget, alpha, beta, false, opts, qDepth - 1);
        if (val > best) best = val;
        if (val > alpha) alpha = val;
        if (alpha >= beta) break;
      }
      return best;
    }
    let best = stand;
    if (best <= alpha) return best;
    if (best < beta) beta = best;
    for (const m of caps) {
      const sim = applyMoveToState(board, castling, m, 'q');
      const val = quiesce(sim.board, sim.castlingRights, sim.enPassantTarget, alpha, beta, true, opts, qDepth - 1);
      if (val < best) best = val;
      if (val < beta) beta = val;
      if (alpha >= beta) break;
    }
    return best;
  }

  function minimax(board, castling, ep, depth, alpha, beta, maximizingBlack, opts = {}) {
    if (searchCtx && (++searchCtx.nodes & 127) === 0 && performance.now() > searchCtx.deadline) {
      throw SEARCH_TIMEOUT;
    }
    const color = maximizingBlack ? 'b' : 'w';
    const legal = getAllLegalMoves(board, color, castling, ep);
    if (legal.length === 0) {
      if (isKingInCheck(board, color)) {
        return maximizingBlack ? (-99000 - depth * 100) : (99000 + depth * 100);
      }
      return 0;
    }
    if (depth <= 0) {
      return opts.quiesce
        ? quiesce(board, castling, ep, alpha, beta, maximizingBlack, opts, 4)
        : evaluateBoardForBlack(board, opts);
    }

    const ordered = orderMoves(board, legal);
    if (maximizingBlack) {
      let best = -Infinity;
      for (const m of ordered) {
        const sim = applyMoveToState(board, castling, m, 'q');
        const val = minimax(sim.board, sim.castlingRights, sim.enPassantTarget, depth - 1, alpha, beta, false, opts);
        if (val > best) best = val;
        if (val > alpha) alpha = val;
        if (beta <= alpha) break;
      }
      return best;
    } else {
      let best = Infinity;
      for (const m of ordered) {
        const sim = applyMoveToState(board, castling, m, 'q');
        const val = minimax(sim.board, sim.castlingRights, sim.enPassantTarget, depth - 1, alpha, beta, true, opts);
        if (val < best) best = val;
        if (val < beta) beta = val;
        if (beta <= alpha) break;
      }
      return best;
    }
  }

  function botSearchOptions(level) {
    const cfg = BOT_LEVELS[level] || BOT_LEVELS[3];
    return { positional: cfg.positional, kingSafety: cfg.kingSafety, quiesce: cfg.quiesce };
  }

  // Returns { move, score, depth } or null when Black has no legal moves.
  function chooseBestBotMove(board, castling, ep, level = 3) {
    const cfg = BOT_LEVELS[level] || BOT_LEVELS[3];
    const legal = getAllLegalMoves(board, 'b', castling, ep);
    if (legal.length === 0) return null;
    const ordered = orderMoves(board, legal);
    const opts = botSearchOptions(level);

    // Beginner levels sometimes just play a random legal move
    if (cfg.randomMoveChance > 0 && Math.random() < cfg.randomMoveChance) {
      return { move: legal[Math.floor(Math.random() * legal.length)], score: null, depth: 1 };
    }

    let targetDepth = cfg.depth;
    if (cfg.adaptive && ordered.length > 26) targetDepth = cfg.depth - 1;
    if (cfg.endgameDepthBonus && countPieces(board) <= 10) targetDepth += cfg.endgameDepthBonus;

    // Levels 4-5 prune at the root; lower levels keep exact scores so ties/noise stay fair
    const rootPrune = cfg.depth >= 3 && cfg.quiesce;
    let rootOrder = ordered;
    let result = null;
    searchCtx = { deadline: performance.now() + cfg.maxMs, nodes: 0 };

    try {
      for (let d = 1; d <= targetDepth; d++) {
        let bestScore = -Infinity;
        let bestMoves = [];
        const scored = [];
        for (const m of rootOrder) {
          const sim = applyMoveToState(board, castling, m, 'q');
          const alpha = rootPrune ? bestScore : -Infinity;
          let score = minimax(sim.board, sim.castlingRights, sim.enPassantTarget, d - 1, alpha, Infinity, false, opts);
          scored.push({ m, score });
          const ranked = cfg.noise ? score + (Math.random() * 2 - 1) * cfg.noise : score;
          if (cfg.noise) score = ranked;
          if (score > bestScore) {
            bestScore = score;
            bestMoves = [m];
          } else if (score === bestScore && !rootPrune) {
            bestMoves.push(m);
          }
        }
        result = {
          move: bestMoves[Math.floor(Math.random() * bestMoves.length)],
          score: bestScore,
          depth: d
        };
        if (rootPrune) {
          // Search the best move first on the next iteration for better pruning
          rootOrder = [result.move].concat(rootOrder.filter(m => m !== result.move));
        }
      }
    } catch (err) {
      if (err !== SEARCH_TIMEOUT) throw err;
    } finally {
      searchCtx = null;
    }

    if (!result) {
      result = { move: ordered[0], score: null, depth: 0 };
    }
    return result;
  }

  /* =========================================================
     BOARD FX CANVAS ANIMATIONS (DOOM GIBS, REBAR, SNIPER, A-TRAIN, TCK VAN)
  ========================================================= */
  class BoardFX {
    constructor(canvas, sound) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.sound = sound;
      this.particles = [];
      this.beams = [];
      this.rebars = [];
      this.vanAnim = null;
      this.afterimages = [];
      this.rafId = null;
      this.lastTs = 0;
      this.resize();
    }

    resize() {
      this.canvas.width = 600;
      this.canvas.height = 600;
    }

    squareCenter(r, c) {
      const cell = this.canvas.width / 8;
      return { x: (c + 0.5) * cell, y: (r + 0.5) * cell, cell };
    }

    spawnDoomGib(r, c) {
      const { x, y, cell } = this.squareCenter(r, c);
      const colors = ['#990000', '#cc0000', '#ff1a1a', '#660000', '#d8d2c5', '#8c8c8c'];
      for (let i = 0; i < 38; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 70 + Math.random() * 220;
        const size = 4 + Math.floor(Math.random() * 7);
        this.particles.push({
          x: x + (Math.random() - 0.5) * cell * 0.4,
          y: y + (Math.random() - 0.5) * cell * 0.4,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 90,
          gravity: 520,
          floorY: y + cell * 0.45,
          size,
          color: colors[Math.floor(Math.random() * colors.length)],
          life: 0.75 + Math.random() * 0.45,
          maxLife: 1.2
        });
      }
      this.sound.play('doom-gib');
      this.ensureLoop();
    }

    spawnATrainTrail(fromR, fromC, toR, toC) {
      const start = this.squareCenter(fromR, fromC);
      const end = this.squareCenter(toR, toC);
      const steps = Math.max(Math.abs(toR - fromR), Math.abs(toC - fromC)) * 3;
      for (let i = 0; i <= steps; i++) {
        const t = steps === 0 ? 1 : i / steps;
        this.afterimages.push({
          x: start.x + (end.x - start.x) * t,
          y: start.y + (end.y - start.y) * t,
          size: start.cell * 0.72,
          life: 0.55,
          maxLife: 0.55,
          delay: i * 0.015
        });
      }
      this.beams.push({
        x1: start.x, y1: start.y, x2: end.x, y2: end.y,
        color: '#46d8ff', width: 14, life: 0.48, maxLife: 0.48
      });
      this.ensureLoop();
    }

    spawnSniperShot(fromR, fromC, toR, toC) {
      const start = this.squareCenter(fromR, fromC);
      const end = this.squareCenter(toR, toC);
      this.beams.push({
        x1: start.x, y1: start.y, x2: end.x, y2: end.y,
        color: '#ffdf4d', width: 6, life: 0.35, maxLife: 0.35
      });
      for (let i = 0; i < 16; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 80 + Math.random() * 170;
        this.particles.push({
          x: end.x, y: end.y,
          vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
          gravity: 0, floorY: 9999,
          size: 4, color: i % 2 === 0 ? '#ffe066' : '#ff4d4d',
          life: 0.35, maxLife: 0.35
        });
      }
      this.ensureLoop();
    }

    spawnRebarEvent() {
      this.rebars = [];
      for (let i = 0; i < 3; i++) {
        this.rebars.push({
          x: 80 + Math.random() * 440,
          y: -80 - i * 90,
          vy: 780 + Math.random() * 200,
          targetY: 220 + Math.random() * 300,
          angle: (Math.random() - 0.5) * 0.35,
          length: 130 + Math.random() * 60,
          landed: false,
          life: 1.4
        });
      }
      this.ensureLoop();
    }

    playTckVanSequence(targets, onHitTarget, onComplete) {
      const cell = this.canvas.width / 8;
      const waypoints = [];
      const first = targets[0];
      const entryY = (first.r + 0.5) * cell;
      waypoints.push({ x: -80, y: entryY });
      for (const t of targets) {
        waypoints.push({ x: (t.c + 0.5) * cell, y: (t.r + 0.5) * cell, target: t });
      }
      const last = targets[targets.length - 1];
      waypoints.push({ x: 690, y: (last.r + 0.5) * cell });

      this.vanAnim = {
        waypoints,
        segIndex: 0,
        progress: 0,
        speed: 360,
        pauseTimer: 0,
        onHitTarget,
        onComplete,
        hitSet: new Set()
      };
      this.ensureLoop();
    }

    clearAll() {
      this.particles = [];
      this.beams = [];
      this.rebars = [];
      this.afterimages = [];
      this.vanAnim = null;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    ensureLoop() {
      if (!this.rafId) {
        this.lastTs = performance.now();
        this.rafId = requestAnimationFrame(ts => this.tick(ts));
      }
    }

    tick(ts) {
      const dt = Math.min(0.05, (ts - this.lastTs) / 1000);
      this.lastTs = ts;
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      // Beams
      for (let i = this.beams.length - 1; i >= 0; i--) {
        const b = this.beams[i];
        b.life -= dt;
        if (b.life <= 0) {
          this.beams.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, b.life / b.maxLife);
        ctx.strokeStyle = b.color;
        ctx.lineWidth = b.width * (b.life / b.maxLife);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(b.x1, b.y1);
        ctx.lineTo(b.x2, b.y2);
        ctx.stroke();
        ctx.restore();
      }

      // Afterimages (A-Train speed trail)
      for (let i = this.afterimages.length - 1; i >= 0; i--) {
        const a = this.afterimages[i];
        if (a.delay > 0) {
          a.delay -= dt;
          continue;
        }
        a.life -= dt;
        if (a.life <= 0) {
          this.afterimages.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = (a.life / a.maxLife) * 0.65;
        ctx.fillStyle = '#38d9ff';
        const s = a.size;
        ctx.fillRect(a.x - s / 2, a.y - s / 2, s, s);
        ctx.restore();
      }

      // Particles
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.life -= dt;
        if (p.life <= 0) {
          this.particles.splice(i, 1);
          continue;
        }
        p.vy += p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.y > p.floorY) {
          p.y = p.floorY;
          p.vy *= -0.35;
          p.vx *= 0.7;
        }
        ctx.save();
        ctx.globalAlpha = Math.min(1, p.life / 0.25);
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
        ctx.restore();
      }

      // Falling Rebar
      for (let i = this.rebars.length - 1; i >= 0; i--) {
        const rb = this.rebars[i];
        if (!rb.landed) {
          rb.y += rb.vy * dt;
          if (rb.y >= rb.targetY) {
            rb.y = rb.targetY;
            rb.landed = true;
            for (let s = 0; s < 10; s++) {
              const ang = Math.random() * Math.PI * 2;
              this.particles.push({
                x: rb.x, y: rb.y,
                vx: Math.cos(ang) * 140, vy: Math.sin(ang) * 140 - 40,
                gravity: 300, floorY: rb.y + 30,
                size: 4, color: s % 2 === 0 ? '#ffd166' : '#adb5bd',
                life: 0.4, maxLife: 0.4
              });
            }
          }
        } else {
          rb.life -= dt;
          if (rb.life <= 0) {
            this.rebars.splice(i, 1);
            continue;
          }
        }
        ctx.save();
        ctx.globalAlpha = rb.landed ? Math.min(1, rb.life / 0.35) : 1;
        ctx.translate(rb.x, rb.y);
        ctx.rotate(rb.angle);
        ctx.fillStyle = '#5c636a';
        ctx.fillRect(-6, -rb.length / 2, 12, rb.length);
        ctx.fillStyle = '#8b949e';
        for (let rib = -rb.length / 2 + 6; rib < rb.length / 2; rib += 10) {
          ctx.fillRect(-7, rib, 14, 3);
        }
        ctx.restore();
      }

      // TCK Pixel Van
      if (this.vanAnim) {
        const va = this.vanAnim;
        if (va.pauseTimer > 0) {
          va.pauseTimer -= dt;
          const pt = va.waypoints[va.segIndex];
          this.drawPixelVan(ctx, pt.x, pt.y, 1, true);
        } else {
          const from = va.waypoints[va.segIndex];
          const to = va.waypoints[va.segIndex + 1];
          const dx = to.x - from.x;
          const dy = to.y - from.y;
          const dist = Math.hypot(dx, dy) || 1;
          va.progress += (va.speed * dt) / dist;
          const dir = dx >= 0 ? 1 : -1;

          if (va.progress >= 1) {
            va.segIndex++;
            va.progress = 0;
            if (to.target && !va.hitSet.has(to.target)) {
              va.hitSet.add(to.target);
              if (va.onHitTarget) va.onHitTarget(to.target, va.hitSet.size);
              va.pauseTimer = va.hitSet.size === 1 ? 0.22 : 0.45;
            }
            if (va.segIndex >= va.waypoints.length - 1) {
              const done = va.onComplete;
              this.vanAnim = null;
              if (done) done();
            } else {
              this.drawPixelVan(ctx, to.x, to.y, dir, va.pauseTimer > 0);
            }
          } else {
            const vx = from.x + dx * va.progress;
            const vy = from.y + dy * va.progress;
            this.drawPixelVan(ctx, vx, vy, dir, false);
          }
        }
      }

      if (this.particles.length || this.beams.length || this.rebars.length || this.afterimages.length || this.vanAnim) {
        this.rafId = requestAnimationFrame(t => this.tick(t));
      } else {
        this.rafId = null;
      }
    }

    drawPixelVan(ctx, x, y, dir, doorOpen) {
      ctx.save();
      ctx.translate(x, y);
      if (dir < 0) ctx.scale(-1, 1);

      // Shadow
      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      ctx.fillRect(-44, 16, 88, 10);

      // Van Body (olive tactical minibus)
      ctx.fillStyle = '#3b4a33';
      ctx.fillRect(-42, -24, 72, 40);
      ctx.fillStyle = '#4e6143';
      ctx.fillRect(-40, -22, 68, 12);

      // Nose / Cab
      ctx.fillStyle = '#3b4a33';
      ctx.fillRect(28, -10, 16, 26);
      // Windshield
      ctx.fillStyle = '#8ecae6';
      ctx.fillRect(28, -19, 12, 11);

      // Side door when packing second piece
      if (doorOpen) {
        ctx.fillStyle = '#111510';
        ctx.fillRect(-10, -14, 24, 28);
      } else {
        ctx.fillStyle = '#2a3524';
        ctx.fillRect(-10, -14, 24, 28);
        // Pixel "ТЦК" stencil
        ctx.fillStyle = '#f8f9fa';
        ctx.font = 'bold 12px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('ТЦК', 2, 4);
      }

      // Headlight
      ctx.fillStyle = '#ffe066';
      ctx.fillRect(42, 4, 4, 6);

      // Wheels
      ctx.fillStyle = '#141414';
      ctx.fillRect(-32, 10, 16, 12);
      ctx.fillRect(18, 10, 16, 12);
      ctx.fillStyle = '#777';
      ctx.fillRect(-27, 14, 6, 4);
      ctx.fillRect(23, 14, 6, 4);

      ctx.restore();
    }
  }

  /* =========================================================
     UNDERTALE DUEL CONTROLLER
  ========================================================= */
  class DuelController {
    constructor(sound, onGlobalHealsChange) {
      this.sound = sound;
      this.onGlobalHealsChange = onGlobalHealsChange;

      this.overlay = document.getElementById('duel-overlay');
      this.canvas = document.getElementById('duel-canvas');
      this.ctx = this.canvas.getContext('2d');

      this.attackerIconEl = document.getElementById('duel-attacker-icon');
      this.attackerNameEl = document.getElementById('duel-attacker-name');
      this.attackerHpFill = document.getElementById('duel-attacker-hp-fill');
      this.attackerHpText = document.getElementById('duel-attacker-hp-text');

      this.defenderIconEl = document.getElementById('duel-defender-icon');
      this.defenderNameEl = document.getElementById('duel-defender-name');
      this.defenderHpFill = document.getElementById('duel-defender-hp-fill');
      this.defenderHpText = document.getElementById('duel-defender-hp-text');

      this.timerBox = document.getElementById('duel-timer-box');
      this.phaseLabel = document.getElementById('duel-phase-label');
      this.buffsRow = document.getElementById('duel-buffs-row');

      this.heartHpFill = document.getElementById('duel-heart-hp-fill');
      this.heartHpText = document.getElementById('duel-heart-hp-text');
      this.healsCountEl = document.getElementById('duel-heals-count');

      this.attackBtn = document.getElementById('ut-attack-btn');
      this.talkBtn = document.getElementById('ut-talk-btn');
      this.healBtn = document.getElementById('ut-heal-btn');
      this.mercyBtn = document.getElementById('ut-mercy-btn');

      this.attackBarWrap = document.getElementById('attack-bar-wrap');
      this.attackCursorEl = document.getElementById('attack-cursor');
      this.attackStrikeBtn = document.getElementById('attack-strike-btn');
      this.talkOptionsWrap = document.getElementById('talk-options-wrap');

      this.state = null;
      this.rafId = null;
      this.keys = new Set();
      this.pointerTarget = null;
      this.pointerActive = false;

      this.bindEvents();
    }

    bindEvents() {
      window.addEventListener('keydown', e => {
        if (!this.state) return;
        const k = e.key.toLowerCase();
        if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
          this.keys.add(k);
          this.pointerActive = false;
          if (this.state.phase === 'survive') {
            e.preventDefault();
          }
        }
        if (this.state.phase === 'attack_bar' && (k === ' ' || k === 'enter')) {
          e.preventDefault();
          this.executeTimingStrike();
        }
      });

      window.addEventListener('keyup', e => {
        this.keys.delete(e.key.toLowerCase());
      });

      const updatePointer = clientX => e => {
        if (!this.state || this.state.phase !== 'survive') return;
        const rect = this.canvas.getBoundingClientRect();
        const x = ((clientX(e) - rect.left) / rect.width) * this.canvas.width;
        const y = ((e.clientY !== undefined ? e.clientY : e.touches[0].clientY) - rect.top) / rect.height * this.canvas.height;
        this.pointerTarget = { x, y };
        this.pointerActive = true;
      };

      this.canvas.addEventListener('mousemove', e => {
        if (!this.state || this.state.phase !== 'survive') return;
        const rect = this.canvas.getBoundingClientRect();
        this.pointerTarget = {
          x: ((e.clientX - rect.left) / rect.width) * this.canvas.width,
          y: ((e.clientY - rect.top) / rect.height) * this.canvas.height
        };
        this.pointerActive = true;
      });

      this.canvas.addEventListener('mouseleave', () => {
        this.pointerActive = false;
      });

      this.canvas.addEventListener('touchstart', e => {
        if (!this.state || this.state.phase !== 'survive') return;
        e.preventDefault();
        const t = e.touches[0];
        const rect = this.canvas.getBoundingClientRect();
        this.pointerTarget = {
          x: ((t.clientX - rect.left) / rect.width) * this.canvas.width,
          y: ((t.clientY - rect.top) / rect.height) * this.canvas.height
        };
        this.pointerActive = true;
      }, { passive: false });

      this.canvas.addEventListener('touchmove', e => {
        if (!this.state || this.state.phase !== 'survive') return;
        e.preventDefault();
        const t = e.touches[0];
        const rect = this.canvas.getBoundingClientRect();
        this.pointerTarget = {
          x: ((t.clientX - rect.left) / rect.width) * this.canvas.width,
          y: ((t.clientY - rect.top) / rect.height) * this.canvas.height
        };
        this.pointerActive = true;
      }, { passive: false });

      this.canvas.addEventListener('touchend', () => {
        this.pointerActive = false;
      });

      this.attackBtn.addEventListener('click', () => this.onChooseAttack());
      this.attackStrikeBtn.addEventListener('click', () => this.executeTimingStrike());
      this.talkBtn.addEventListener('click', () => this.onChooseTalk());
      this.healBtn.addEventListener('click', () => this.onChooseHeal());
      this.mercyBtn.addEventListener('click', () => this.onChooseMercy());

      this.talkOptionsWrap.querySelectorAll('[data-talk]').forEach(btn => {
        btn.addEventListener('click', () => this.applyTalkEffect(btn.dataset.talk));
      });

      void updatePointer;
    }

    start(config) {
      // config: { attackerPiece, defenders: [piece...], globalHeals, allowMercy, onResolve }
      // attackerPiece / defenders are the REAL board pieces: their hp is read here and
      // written back as the duel goes on, so chess-piece HP persists between fights.
      this.sound.setBgmMode('duel');
      this.sound.play('capture-start');
      const totalEnemyHp = config.defenders.reduce((sum, d) => sum + d.hp, 0);
      const totalEnemyMaxHp = config.defenders.reduce((sum, d) => sum + d.maxHp, 0);
      const mainDef = config.defenders[0];

      this.state = {
        attacker: config.attackerPiece,
        defenders: config.defenders,
        enemyHp: totalEnemyHp,
        enemyMaxHp: totalEnemyMaxHp,
        globalHeals: config.globalHeals,
        allowMercy: config.allowMercy,
        onResolve: config.onResolve,
        heart: {
          x: this.canvas.width / 2,
          y: this.canvas.height / 2,
          radius: 7,
          hp: config.attackerPiece.hp,       // the heart IS the attacking piece: real HP, no separate 60
          maxHp: config.attackerPiece.maxHp,
          invuln: 0
        },
        phase: 'survive',
        timeLeft: 10,
        elapsed: 0,
        projectiles: [],
        beams: [],
        zones: [],
        emitTimers: config.defenders.map(() => 0),
        buffs: {
          speedMult: 1,
          nextDmgMult: 1,
          waveShorten: 0
        },
        attackBar: { pos: 0, dir: 1, speed: 1.55 },
        slashTimer: 0,
        lastDamageText: null
      };

      this.attackerIconEl.innerHTML = getPieceSVG(config.attackerPiece.color, config.attackerPiece.type);
      this.attackerNameEl.textContent = PIECE_STATS[config.attackerPiece.type].name;
      this.defenderIconEl.innerHTML = getPieceSVG(mainDef.color, mainDef.type);
      this.defenderNameEl.textContent = config.defenders.length > 1
        ? `${PIECE_STATS[mainDef.type].name} +${config.defenders.length - 1}`
        : PIECE_STATS[mainDef.type].name;

      this.attackBarWrap.classList.add('hidden');
      this.talkOptionsWrap.classList.add('hidden');
      this.overlay.classList.remove('hidden');
      this.keys.clear();
      this.pointerActive = false;

      this.updateHUD();
      this.setActionButtonsEnabled(false);

      this.lastTs = performance.now();
      this.rafId = requestAnimationFrame(ts => this.loop(ts));
    }

    abort() {
      const wasActive = Boolean(this.state);
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      this.state = null;
      this.keys.clear();
      this.pointerActive = false;
      this.attackBarWrap.classList.add('hidden');
      this.talkOptionsWrap.classList.add('hidden');
      this.overlay.classList.add('hidden');
      if (wasActive) {
        this.sound.setBgmMode('chill');
      }
    }

    updateHUD() {
      const s = this.state;
      if (!s) return;

      const aPct = Math.max(0, Math.min(100, (s.attacker.hp / s.attacker.maxHp) * 100));
      this.attackerHpFill.style.width = `${aPct}%`;
      this.attackerHpText.textContent = `HP ${Math.ceil(s.attacker.hp)} / ${s.attacker.maxHp}`;

      const dPct = Math.max(0, Math.min(100, (s.enemyHp / s.enemyMaxHp) * 100));
      this.defenderHpFill.style.width = `${dPct}%`;
      this.defenderHpText.textContent = `HP ${Math.ceil(s.enemyHp)} / ${s.enemyMaxHp}`;

      s.heart.hp = s.attacker.hp;
      s.heart.maxHp = s.attacker.maxHp;
      const hPct = Math.max(0, Math.min(100, (s.attacker.hp / s.attacker.maxHp) * 100));
      this.heartHpFill.style.width = `${hPct}%`;
      this.heartHpText.textContent = `${Math.ceil(s.attacker.hp)} / ${s.attacker.maxHp}`;
      this.healsCountEl.textContent = String(s.globalHeals);

      this.timerBox.textContent = s.phase === 'survive' ? `${Math.max(0, s.timeLeft).toFixed(1)}с` : '0.0с';
      this.phaseLabel.textContent = s.phase === 'survive' ? 'Уклонение' : 'Выбор действия';

      this.buffsRow.innerHTML = '';
      if (s.buffs.speedMult < 1) {
        const tag = document.createElement('span');
        tag.className = 'buff-tag';
        tag.textContent = 'Снаряды -35%';
        this.buffsRow.appendChild(tag);
      }
      if (s.buffs.nextDmgMult > 1) {
        const tag = document.createElement('span');
        tag.className = 'buff-tag';
        tag.textContent = 'Удар +35%';
        this.buffsRow.appendChild(tag);
      }
      if (s.buffs.waveShorten > 0) {
        const tag = document.createElement('span');
        tag.className = 'buff-tag';
        tag.textContent = `Волна -${s.buffs.waveShorten}с`;
        this.buffsRow.appendChild(tag);
      }
    }

    setActionButtonsEnabled(enabled) {
      const s = this.state;
      this.attackBtn.disabled = !enabled;
      this.talkBtn.disabled = !enabled;
      this.healBtn.disabled = !enabled || !s || s.globalHeals <= 0 || !this.canHeal();
      this.mercyBtn.disabled = !enabled || !s || !s.allowMercy;
    }

    canHeal() {
      const s = this.state;
      return Boolean(s) && s.attacker.hp < s.attacker.maxHp;
    }

    enterMenuPhase() {
      if (!this.state) return;
      this.state.phase = 'menu';
      this.state.projectiles = [];
      this.state.beams = [];
      this.state.zones = [];
      this.state.buffs.speedMult = 1; // wave speed debuff consumed after that survival wave
      this.updateHUD();
      this.setActionButtonsEnabled(true);
    }

    startNextSurvivalWave() {
      if (!this.state) return;
      this.attackBarWrap.classList.add('hidden');
      this.talkOptionsWrap.classList.add('hidden');
      this.state.phase = 'survive';
      this.state.timeLeft = Math.max(5, 10 - this.state.buffs.waveShorten);
      this.state.buffs.waveShorten = 0;
      this.state.projectiles = [];
      this.state.beams = [];
      this.state.zones = [];
      this.state.emitTimers = this.state.defenders.map(() => 0);
      this.state.heart.x = this.canvas.width / 2;
      this.state.heart.y = this.canvas.height / 2;
      this.setActionButtonsEnabled(false);
      this.updateHUD();
    }

    onChooseAttack() {
      if (!this.state || this.state.phase !== 'menu') return;
      this.state.phase = 'attack_bar';
      this.state.attackBar = { pos: 0, dir: 1, speed: 1.6 };
      this.setActionButtonsEnabled(false);
      this.attackBarWrap.classList.remove('hidden');
    }

    executeTimingStrike() {
      if (!this.state || this.state.phase !== 'attack_bar') return;
      const s = this.state;
      const distFromCenter = Math.abs(s.attackBar.pos - 0.5) * 2; // 0 at center, 1 at edge
      const accuracyMult = distFromCenter <= 0.12 ? 1.25 : distFromCenter <= 0.4 ? 1.05 : 0.8;
      const baseDamage = PIECE_STATS[s.attacker.type].damage;
      const dmg = Math.max(1, Math.round(baseDamage * accuracyMult * s.buffs.nextDmgMult));
      s.buffs.nextDmgMult = 1;

      this.damageDefenders(dmg);
      s.slashTimer = 0.4;
      s.lastDamageText = { text: `-${dmg}`, life: 0.65 };
      this.attackBarWrap.classList.add('hidden');
      this.sound.play('duel-hit');
      this.updateHUD();

      if (s.enemyHp <= 0) {
        s.phase = 'resolving';
        setTimeout(() => {
          this.finish('win');
        }, 420);
      } else {
        s.phase = 'resolving';
        setTimeout(() => {
          this.startNextSurvivalWave();
        }, 450);
      }
    }

    // Spread strike damage over the defending pieces in order and keep enemyHp in sync
    damageDefenders(dmg) {
      const s = this.state;
      let left = dmg;
      for (const d of s.defenders) {
        if (left <= 0) break;
        const take = Math.min(d.hp, left);
        d.hp -= take;
        left -= take;
      }
      s.enemyHp = s.defenders.reduce((sum, d) => sum + Math.max(0, d.hp), 0);
    }

    onChooseTalk() {
      if (!this.state || this.state.phase !== 'menu') return;
      this.state.phase = 'talk_menu';
      this.setActionButtonsEnabled(false);
      this.talkOptionsWrap.classList.remove('hidden');
    }

    applyTalkEffect(kind) {
      if (!this.state || this.state.phase !== 'talk_menu') return;
      if (kind === 'slow') {
        this.state.buffs.speedMult = 0.65;
      } else if (kind === 'weaken') {
        this.state.buffs.nextDmgMult = 1.35;
      } else if (kind === 'shorten') {
        this.state.buffs.waveShorten = Math.min(5, this.state.buffs.waveShorten + 5);
      }
      this.sound.play('move');
      this.startNextSurvivalWave();
    }

    onChooseHeal() {
      if (!this.state || this.state.phase !== 'menu') return;
      if (this.state.globalHeals <= 0 || !this.canHeal()) return;
      this.state.globalHeals--;
      this.state.attacker.hp = Math.min(this.state.attacker.maxHp, this.state.attacker.hp + 30);
      this.state.heart.hp = this.state.attacker.hp;
      this.sound.play('heal');
      this.onGlobalHealsChange(this.state.globalHeals);
      this.updateHUD();
      this.startNextSurvivalWave();
    }

    onChooseMercy() {
      if (!this.state || this.state.phase !== 'menu' || !this.state.allowMercy) return;
      this.finish('mercy');
    }

    finish(outcome) {
      if (!this.state) return;
      const resolve = this.state.onResolve;
      const globalHeals = this.state.globalHeals;
      this.abort();
      resolve({ outcome, globalHeals });
    }

    loop(ts) {
      if (!this.state) return;
      const dt = Math.min(0.05, (ts - this.lastTs) / 1000);
      this.lastTs = ts;
      const s = this.state;

      if (s.phase === 'survive') {
        s.timeLeft -= dt;
        s.elapsed += dt;
        this.updateHeart(dt);
        this.emitProjectiles(dt);
        this.updateProjectiles(dt);
        this.updateBeams(dt);
        this.updateZones(dt);
        this.updateHUD();

        if (s.attacker.hp <= 0) {
          this.finish('lose');
          return;
        }
        if (s.timeLeft <= 0) {
          this.enterMenuPhase();
        }
      } else if (s.phase === 'attack_bar') {
        s.attackBar.pos += s.attackBar.dir * s.attackBar.speed * dt;
        if (s.attackBar.pos >= 1) {
          s.attackBar.pos = 1;
          s.attackBar.dir = -1;
        } else if (s.attackBar.pos <= 0) {
          s.attackBar.pos = 0;
          s.attackBar.dir = 1;
        }
        this.attackCursorEl.style.left = `calc(${(s.attackBar.pos * 100).toFixed(2)}% - 3px)`;
      }

      if (s.slashTimer > 0) s.slashTimer -= dt;
      if (s.lastDamageText) {
        s.lastDamageText.life -= dt;
        if (s.lastDamageText.life <= 0) s.lastDamageText = null;
      }

      this.render();
      this.rafId = requestAnimationFrame(t => this.loop(t));
    }

    updateHeart(dt) {
      const h = this.state.heart;
      if (h.invuln > 0) h.invuln = Math.max(0, h.invuln - dt);

      let vx = 0;
      let vy = 0;
      if (this.keys.has('w') || this.keys.has('arrowup')) vy -= 1;
      if (this.keys.has('s') || this.keys.has('arrowdown')) vy += 1;
      if (this.keys.has('a') || this.keys.has('arrowleft')) vx -= 1;
      if (this.keys.has('d') || this.keys.has('arrowright')) vx += 1;

      const speed = 230;
      if (vx !== 0 || vy !== 0) {
        const len = Math.hypot(vx, vy);
        h.x += (vx / len) * speed * dt;
        h.y += (vy / len) * speed * dt;
      } else if (this.pointerActive && this.pointerTarget) {
        const dx = this.pointerTarget.x - h.x;
        const dy = this.pointerTarget.y - h.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 1) {
          const step = Math.min(dist, 460 * dt);
          h.x += (dx / dist) * step;
          h.y += (dy / dist) * step;
        }
      }

      const margin = h.radius + 4;
      h.x = Math.max(margin, Math.min(this.canvas.width - margin, h.x));
      h.y = Math.max(margin, Math.min(this.canvas.height - margin, h.y));
    }

    emitProjectiles(dt) {
      const s = this.state;
      const w = this.canvas.width;
      const h = this.canvas.height;
      const spdMult = s.buffs.speedMult;
      const groupScale = s.defenders.length > 1 ? 1 + (s.defenders.length - 1) * 0.12 : 1;

      s.defenders.forEach((def, idx) => {
        s.emitTimers[idx] -= dt * groupScale;
        if (s.emitTimers[idx] > 0) return;

        switch (def.type) {
          case 'p': {
            // Pawn: four attack styles that rotate every ~2.4s and speed up over time
            const phase = Math.floor(s.elapsed / 2.4) % 4;
            const ramp = Math.max(0.55, 1 - s.elapsed * 0.03);
            if (phase === 0) {
              // Rain: two pellets at once, different speeds
              s.emitTimers[idx] = 0.46 * ramp;
              for (let k = 0; k < 2; k++) {
                s.projectiles.push({
                  x: 20 + Math.random() * (w - 40), y: -8,
                  vx: (Math.random() - 0.5) * 50 * spdMult,
                  vy: (115 + Math.random() * 80) * spdMult,
                  r: 6, kind: 'pellet'
                });
              }
            } else if (phase === 1) {
              // Phalanx: a marching row of pawns with a two-cell gap
              s.emitTimers[idx] = 1.0 * ramp;
              const cols = 10;
              const gap = 1 + Math.floor(Math.random() * (cols - 3));
              for (let col = 0; col < cols; col++) {
                if (col === gap || col === gap + 1) continue;
                s.projectiles.push({
                  x: 16 + col * ((w - 32) / (cols - 1)), y: -8,
                  vx: 0, vy: 135 * spdMult, r: 6, kind: 'pellet'
                });
              }
            } else if (phase === 2) {
              // Diagonal captures: pellets from the top corners aimed near the heart
              s.emitTimers[idx] = 0.4 * ramp;
              const left = Math.random() < 0.5;
              const sx = left ? -8 : w + 8;
              const a = Math.atan2(s.heart.y + (Math.random() - 0.5) * 50 + 8, s.heart.x + (Math.random() - 0.5) * 70 - sx);
              s.projectiles.push({
                x: sx, y: -8,
                vx: Math.cos(a) * 165 * spdMult, vy: Math.sin(a) * 165 * spdMult,
                r: 6, kind: 'pellet'
              });
            } else {
              // Charge: a big pawn rushes at the heart, flanked by two slow pellets
              s.emitTimers[idx] = 0.85 * ramp;
              const sx = 20 + Math.random() * (w - 40);
              const a = Math.atan2(s.heart.y + 8, s.heart.x - sx);
              s.projectiles.push({
                x: sx, y: -10,
                vx: Math.cos(a) * 215 * spdMult, vy: Math.sin(a) * 215 * spdMult,
                r: 9, kind: 'pellet'
              });
              for (const off of [-40, 40]) {
                s.projectiles.push({ x: sx + off, y: -8, vx: 0, vy: 110 * spdMult, r: 5.5, kind: 'pellet' });
              }
            }
            break;
          }

          case 'n': {
            // Knight: zig-zag L-shaped shots and telegraphed "fork" landing zones
            const phase = Math.floor(s.elapsed / 2.6) % 3;
            const baseSpd = 150 * spdMult;
            const spawnEdge = () => {
              const side = Math.floor(Math.random() * 4);
              if (side === 0) return { x: Math.random() * w, y: -8, vx: 0, vy: baseSpd };
              if (side === 1) return { x: w + 8, y: Math.random() * h, vx: -baseSpd, vy: 0 };
              if (side === 2) return { x: Math.random() * w, y: h + 8, vx: 0, vy: -baseSpd };
              return { x: -8, y: Math.random() * h, vx: baseSpd, vy: 0 };
            };
            const forkZones = count => {
              const offs = [[2, 1], [2, -1], [-2, 1], [-2, -1], [1, 2], [1, -2], [-1, 2], [-1, -2]];
              offs.sort(() => Math.random() - 0.5);
              let made = 0;
              for (const [dx, dy] of offs) {
                const zx = s.heart.x + dx * 46;
                const zy = s.heart.y + dy * 50;
                if (zx < 16 || zx > w - 16 || zy < 16 || zy > h - 16) continue;
                s.zones.push({ x: zx, y: zy, r: 21, warn: 0.8, active: 0.3 });
                if (++made >= count) break;
              }
            };
            if (phase === 0) {
              // Zig-zag: each shot turns twice like a knight's path
              s.emitTimers[idx] = 0.4;
              const e = spawnEdge();
              s.projectiles.push({ ...e, r: 6.5, kind: 'knight', turnsLeft: 2, turnTimer: 0.35 + Math.random() * 0.3, turned: false });
            } else if (phase === 1) {
              // Fork: landing zones in knight-move squares around the heart
              s.emitTimers[idx] = 1.45;
              forkZones(4);
            } else {
              // Combo: two turning shots plus a zone right under the heart
              s.emitTimers[idx] = 0.95;
              for (let k = 0; k < 2; k++) {
                const e = spawnEdge();
                s.projectiles.push({ ...e, r: 6.5, kind: 'knight', turnsLeft: 1, turnTimer: 0.3 + Math.random() * 0.3, turned: false });
              }
              s.zones.push({ x: s.heart.x, y: s.heart.y, r: 22, warn: 0.85, active: 0.28 });
            }
            break;
          }

          case 'b': {
            s.emitTimers[idx] = 0.62;
            const corner = Math.floor(Math.random() * 4);
            const cx = corner % 2 === 0 ? 0 : w;
            const cy = corner < 2 ? 0 : h;
            const targetAngle = Math.atan2(h / 2 - cy, w / 2 - cx);
            for (let k = -1; k <= 1; k++) {
              const ang = targetAngle + k * 0.28;
              const spd = 155 * spdMult;
              s.projectiles.push({
                x: cx, y: cy,
                vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
                r: 6, kind: 'cross'
              });
            }
            break;
          }

          case 'r': {
            // Rook: walls, cross beams aimed at the heart, a sweeping barrage, two-sided walls
            const phase = Math.floor(s.elapsed / 2.3) % 4;
            const wall = (horiz, fromStart, gapIdx, spd) => {
              if (horiz) {
                for (let row = 0; row < 7; row++) {
                  if (row === gapIdx) continue;
                  s.projectiles.push({
                    x: fromStart ? -8 : w + 8, y: 22 + row * ((h - 44) / 6),
                    vx: (fromStart ? 1 : -1) * spd * spdMult, vy: 0, r: 6.5, kind: 'wall'
                  });
                }
              } else {
                for (let col = 0; col < 8; col++) {
                  if (col === gapIdx) continue;
                  s.projectiles.push({
                    x: 24 + col * ((w - 48) / 7), y: fromStart ? -8 : h + 8,
                    vx: 0, vy: (fromStart ? 1 : -1) * spd * spdMult, r: 6.5, kind: 'wall'
                  });
                }
              }
            };
            if (phase === 0) {
              s.emitTimers[idx] = 0.85;
              wall(Math.random() < 0.5, Math.random() < 0.5, 1 + Math.floor(Math.random() * 5), 175);
            } else if (phase === 1) {
              // Cross: a horizontal and a vertical beam closing in on the heart
              s.emitTimers[idx] = 1.2;
              s.beams.push({ horiz: true, pos: Math.max(20, Math.min(h - 20, s.heart.y + (Math.random() - 0.5) * 36)), thickness: 20, warn: 0.5, active: 0.25 });
              s.beams.push({ horiz: false, pos: Math.max(20, Math.min(w - 20, s.heart.x + (Math.random() - 0.5) * 36)), thickness: 20, warn: 0.62, active: 0.25 });
            } else if (phase === 2) {
              // Sweep: vertical beams fire one after another across the arena
              s.emitTimers[idx] = 1.75;
              const n = 5;
              const ltr = Math.random() < 0.5;
              for (let i = 0; i < n; i++) {
                const idxPos = ltr ? i : n - 1 - i;
                s.beams.push({
                  horiz: false, pos: 40 + idxPos * ((w - 80) / (n - 1)),
                  thickness: 24, warn: 0.5 + i * 0.17, active: 0.2
                });
              }
            } else {
              // Pincer: walls from both sides with different gaps
              s.emitTimers[idx] = 1.05;
              const horiz = Math.random() < 0.6;
              wall(horiz, true, 1 + Math.floor(Math.random() * 5), 165);
              wall(horiz, false, 1 + Math.floor(Math.random() * 5), 165);
            }
            break;
          }

          case 'q': {
            s.emitTimers[idx] = 0.4;
            const pattern = Math.floor((s.elapsed * 0.7)) % 3;
            if (pattern === 0) {
              // Spiral from center-top / edges
              const ang = s.elapsed * 4.5;
              for (let k = 0; k < 2; k++) {
                const a = ang + k * Math.PI;
                s.projectiles.push({
                  x: w / 2 + Math.cos(a) * (w * 0.48),
                  y: h / 2 + Math.sin(a) * (h * 0.48),
                  vx: -Math.cos(a) * 165 * spdMult,
                  vy: -Math.sin(a) * 165 * spdMult,
                  r: 6, kind: 'queen'
                });
              }
            } else if (pattern === 1) {
              // Aimed 3-way burst toward heart
              const sx = Math.random() < 0.5 ? 0 : w;
              const sy = Math.random() * h;
              const baseAng = Math.atan2(s.heart.y - sy, s.heart.x - sx);
              for (let k = -1; k <= 1; k++) {
                const a = baseAng + k * 0.22;
                s.projectiles.push({
                  x: sx, y: sy,
                  vx: Math.cos(a) * 195 * spdMult,
                  vy: Math.sin(a) * 195 * spdMult,
                  r: 6, kind: 'queen'
                });
              }
            } else {
              // Cross beams + diagonal pellets
              s.beams.push({
                horiz: Math.random() < 0.5,
                pos: Math.max(20, Math.min((h - 20), s.heart.y + (Math.random() - 0.5) * 40)),
                thickness: 16, warn: 0.5, active: 0.24
              });
            }
            break;
          }

          case 'k': {
            s.emitTimers[idx] = 0.28;
            const mode = Math.floor(s.elapsed * 1.1) % 2;
            if (mode === 0) {
              const side = Math.floor(Math.random() * 4);
              let sx, sy;
              if (side === 0) { sx = Math.random() * w; sy = -8; }
              else if (side === 1) { sx = w + 8; sy = Math.random() * h; }
              else if (side === 2) { sx = Math.random() * w; sy = h + 8; }
              else { sx = -8; sy = Math.random() * h; }
              const base = Math.atan2(s.heart.y - sy, s.heart.x - sx);
              for (let k = -1; k <= 1; k++) {
                const a = base + k * 0.18;
                s.projectiles.push({
                  x: sx, y: sy,
                  vx: Math.cos(a) * 225 * spdMult,
                  vy: Math.sin(a) * 225 * spdMult,
                  r: 6.5, kind: 'king'
                });
              }
            } else {
              if (Math.random() < 0.45) {
                s.beams.push({
                  horiz: Math.random() < 0.5,
                  pos: 24 + Math.random() * (h - 48),
                  thickness: 20, warn: 0.42, active: 0.26
                });
              }
              const ang = s.elapsed * 6.2;
              s.projectiles.push({
                x: w / 2 + Math.cos(ang) * 240,
                y: h / 2 + Math.sin(ang) * 165,
                vx: -Math.cos(ang) * 210 * spdMult,
                vy: -Math.sin(ang) * 210 * spdMult,
                r: 6.5, kind: 'king'
              });
            }
            break;
          }
        }
      });
    }

    updateProjectiles(dt) {
      const s = this.state;
      const heart = s.heart;
      const w = this.canvas.width;
      const h = this.canvas.height;

      for (let i = s.projectiles.length - 1; i >= 0; i--) {
        const p = s.projectiles[i];
        if (p.kind === 'knight' && p.turnsLeft > 0) {
          p.turnTimer -= dt;
          if (p.turnTimer <= 0) {
            p.turned = true;
            p.turnsLeft--;
            p.turnTimer = 0.32 + Math.random() * 0.25;
            // Right-angle turn, picking the side that heads closer to the heart (L-shaped path)
            const cand = [
              { vx: -p.vy * 1.15, vy: p.vx * 1.15 },
              { vx: p.vy * 1.15, vy: -p.vx * 1.15 }
            ];
            const toHx = heart.x - p.x;
            const toHy = heart.y - p.y;
            cand.sort((m, n) => (n.vx * toHx + n.vy * toHy) - (m.vx * toHx + m.vy * toHy));
            const pick = Math.random() < 0.8 ? cand[0] : cand[1];
            p.vx = pick.vx;
            p.vy = pick.vy;
          }
        }

        p.x += p.vx * dt;
        p.y += p.vy * dt;

        if (p.x < -30 || p.x > w + 30 || p.y < -30 || p.y > h + 30) {
          s.projectiles.splice(i, 1);
          continue;
        }

        if (heart.invuln <= 0) {
          const dist = Math.hypot(p.x - heart.x, p.y - heart.y);
          if (dist < p.r + heart.radius - 1) {
            this.damageHeart();
            s.projectiles.splice(i, 1);
          }
        }
      }
    }

    updateBeams(dt) {
      const s = this.state;
      const heart = s.heart;
      for (let i = s.beams.length - 1; i >= 0; i--) {
        const b = s.beams[i];
        if (b.warn > 0) {
          b.warn -= dt;
        } else {
          b.active -= dt;
          if (heart.invuln <= 0) {
            const half = b.thickness / 2;
            const hit = b.horiz
              ? Math.abs(heart.y - b.pos) < half + heart.radius - 2
              : Math.abs(heart.x - b.pos) < half + heart.radius - 2;
            if (hit) {
              this.damageHeart();
            }
          }
          if (b.active <= 0) {
            s.beams.splice(i, 1);
          }
        }
      }
    }

    updateZones(dt) {
      const s = this.state;
      const heart = s.heart;
      for (let i = s.zones.length - 1; i >= 0; i--) {
        const z = s.zones[i];
        if (z.warn > 0) {
          z.warn -= dt;
        } else {
          z.active -= dt;
          if (heart.invuln <= 0 && Math.hypot(heart.x - z.x, heart.y - z.y) < z.r + heart.radius - 2) {
            this.damageHeart();
          }
          if (z.active <= 0) s.zones.splice(i, 1);
        }
      }
    }

    damageHeart(multiplier = 1) {
      // Damage comes from the defenders' real damage stat and is taken from the
      // attacking piece's real HP (this is the HP that persists between fights).
      const s = this.state;
      const alive = s.defenders.filter(d => d.hp > 0);
      const src = alive.length ? alive : s.defenders;
      const avgDamage = src.reduce((sum, d) => sum + PIECE_STATS[d.type].damage, 0) / src.length;
      const dmg = Math.max(1, Math.round(avgDamage * multiplier * (0.9 + Math.random() * 0.2)));
      s.attacker.hp = Math.max(0, s.attacker.hp - dmg);
      s.heart.hp = s.attacker.hp;
      s.heart.invuln = 0.72;
      this.sound.play('doom-gib');
    }

    render() {
      const s = this.state;
      const ctx = this.ctx;
      const w = this.canvas.width;
      const h = this.canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Subtle arena grid
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      for (let x = 46; x < w; x += 46) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 50; y < h; y += 50) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      // Beams
      for (const b of s.beams) {
        if (b.warn > 0) {
          ctx.strokeStyle = Math.floor(b.warn * 16) % 2 === 0 ? 'rgba(255,60,60,0.75)' : 'rgba(255,255,0,0.45)';
          ctx.lineWidth = 2;
          ctx.setLineDash([8, 6]);
          ctx.beginPath();
          if (b.horiz) { ctx.moveTo(0, b.pos); ctx.lineTo(w, b.pos); }
          else { ctx.moveTo(b.pos, 0); ctx.lineTo(b.pos, h); }
          ctx.stroke();
          ctx.setLineDash([]);
        } else {
          ctx.fillStyle = '#ffffff';
          if (b.horiz) ctx.fillRect(0, b.pos - b.thickness / 2, w, b.thickness);
          else ctx.fillRect(b.pos - b.thickness / 2, 0, b.thickness, h);
        }
      }

      // Telegraphed landing zones (knight forks)
      for (const z of s.zones) {
        ctx.save();
        if (z.warn > 0) {
          ctx.strokeStyle = Math.floor(z.warn * 14) % 2 === 0 ? 'rgba(255,60,60,0.8)' : 'rgba(255,255,0,0.55)';
          ctx.lineWidth = 2;
          ctx.setLineDash([5, 4]);
          ctx.beginPath();
          ctx.arc(z.x, z.y, z.r, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(z.x, z.y, z.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Projectiles
      for (const p of s.projectiles) {
        ctx.save();
        ctx.translate(p.x, p.y);
        if (p.kind === 'knight') {
          ctx.fillStyle = p.turned ? '#00e5ff' : '#ffffff';
          ctx.rotate(Math.PI / 4);
          ctx.fillRect(-p.r, -p.r, p.r * 2, p.r * 2);
        } else if (p.kind === 'queen' || p.kind === 'king') {
          ctx.fillStyle = p.kind === 'king' ? '#ffdd57' : '#ffffff';
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Player Heart
      if (s.phase === 'survive') {
        const heart = s.heart;
        const blink = heart.invuln > 0 && Math.floor(heart.invuln * 20) % 2 === 0;
        if (!blink) {
          this.drawPixelHeart(ctx, heart.x, heart.y);
        }
      }

      // Attack Slash & Damage pop
      if (s.slashTimer > 0) {
        ctx.save();
        ctx.strokeStyle = '#ff3b30';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.25, h * 0.2);
        ctx.lineTo(w * 0.75, h * 0.8);
        ctx.stroke();
        ctx.restore();
      }

      if (s.lastDamageText) {
        ctx.save();
        ctx.fillStyle = '#ff453a';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(s.lastDamageText.text, w / 2, h / 2 - 20);
        ctx.restore();
      }
    }

    drawPixelHeart(ctx, x, y) {
      ctx.save();
      ctx.translate(Math.round(x - 8), Math.round(y - 7));
      ctx.fillStyle = '#ff1f1f';
      const rows = [
        '..██..██..',
        '.████████.',
        '██████████',
        '██████████',
        '.████████.',
        '..██████..',
        '...████...',
        '....██....'
      ];
      for (let r = 0; r < rows.length; r++) {
        for (let c = 0; c < rows[r].length; c++) {
          if (rows[r][c] === '█') {
            ctx.fillRect(c * 1.6, r * 1.6, 1.8, 1.8);
          }
        }
      }
      ctx.restore();
    }
  }

  /* =========================================================
     MAIN GAME CONTROLLER
  ========================================================= */
  class MemeChessGame {
    constructor() {
      this.sound = new SoundManager();
      this.duel = new DuelController(this.sound, heals => {
        this.globalHeals = heals;
        this.updateHealsUI();
      });

      // DOM refs
      this.startScreen = document.getElementById('start-screen');
      this.menuScreen = document.getElementById('menu-screen');
      this.gameScreen = document.getElementById('game-screen');
      this.difficultyPicker = document.getElementById('difficulty-picker');
      this.difficultyNameEl = document.getElementById('difficulty-name');
      this.difficultyDescEl = document.getElementById('difficulty-desc');
      this.botAbilitiesCheckbox = document.getElementById('bot-abilities-checkbox');
      this.playBtn = document.getElementById('play-btn');
      this.menuMusicTitleEl = document.getElementById('menu-music-title');
      this.menuSoundBtn = document.getElementById('menu-sound-btn');
      this.botPlayerNameEl = document.querySelector('.player-bar-black .player-name');
      this.agreementCard = document.getElementById('agreement-card');
      this.ellipsisBtn = document.getElementById('ellipsis-btn');
      this.ellipsisReply = document.getElementById('ellipsis-reply');
      this.agreeCheckbox = document.getElementById('agree-checkbox');
      this.enterDodgeZone = document.getElementById('enter-dodge-zone');
      this.enterBtn = document.getElementById('enter-btn');

      this.statusBadge = document.getElementById('status-badge');
      this.globalHealsCount = document.getElementById('global-heals-count');
      this.soundToggleBtn = document.getElementById('sound-toggle-btn');
      this.surrenderBtn = document.getElementById('surrender-btn');

      this.boardStage = document.getElementById('board-stage');
      this.chessboardEl = document.getElementById('chessboard');
      this.fxCanvas = document.getElementById('fx-canvas');
      this.boardFX = new BoardFX(this.fxCanvas, this.sound);
      this.calloutBanner = document.getElementById('callout-banner');

      this.whiteCapturedEl = document.getElementById('white-captured');
      this.blackCapturedEl = document.getElementById('black-captured');
      this.selectedPieceInfoEl = document.getElementById('selected-piece-info');
      this.moveHistoryEl = document.getElementById('move-history');

      this.btnATrain = document.getElementById('btn-ability-atrain');
      this.btnStand = document.getElementById('btn-ability-stand');
      this.btnSniper = document.getElementById('btn-ability-sniper');
      this.cdATrainEl = document.getElementById('cd-atrain');
      this.cdStandEl = document.getElementById('cd-stand');
      this.cdSniperEl = document.getElementById('cd-sniper');
      this.activeModeBar = document.getElementById('active-mode-bar');
      this.activeModeLabel = document.getElementById('active-mode-label');
      this.cancelAbilityBtn = document.getElementById('cancel-ability-btn');

      this.tckPhoneBtn = document.getElementById('tck-phone-btn');
      this.tckModal = document.getElementById('tck-modal');
      this.tckLcdInput = document.getElementById('tck-lcd-input');
      this.tckCallBtn = document.getElementById('tck-call-btn');
      this.tckClearBtn = document.getElementById('tck-clear-btn');
      this.tckCloseBtn = document.getElementById('tck-close-btn');

      this.promoModal = document.getElementById('promotion-modal');
      this.endgameOverlay = document.getElementById('endgame-overlay');
      this.endgameIcon = document.getElementById('endgame-icon');
      this.endgameTitle = document.getElementById('endgame-title');
      this.endgameReason = document.getElementById('endgame-reason');
      this.newGameBtn = document.getElementById('new-game-btn');
      this.backStartBtn = document.getElementById('back-start-btn');

      this.sessionId = 0;
      this.timeouts = [];

      // Settings chosen in the main menu (persist between games, used by "Реванш")
      this.settings = this.loadSettings();
      this.matchSettings = { ...this.settings };
      this.currentScreen = 'start';
      this.userGesture = false;
      this.pendingMenuMusic = false;

      this.setupStartScreen();
      this.setupMenuScreen();
      this.setupGameControls();
      this.resetState();

      // Agreement is shown only on the first entry; afterwards we go straight to the menu
      if (this.hasAcceptedAgreement()) {
        this.showScreen('menu');
      }
    }

    /* ---------- SCREENS, SETTINGS ---------- */
    loadSettings() {
      const defaults = { difficulty: 3, botAbilities: false };
      try {
        const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          const lvl = Number(parsed.difficulty);
          return {
            difficulty: lvl >= 1 && lvl <= 5 ? Math.round(lvl) : defaults.difficulty,
            botAbilities: Boolean(parsed.botAbilities)
          };
        }
      } catch (_) {}
      return defaults;
    }

    saveSettings() {
      try {
        window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(this.settings));
      } catch (_) {}
    }

    hasAcceptedAgreement() {
      if (this.agreementAccepted) return true;
      try {
        return window.sessionStorage.getItem(AGREEMENT_STORAGE_KEY) === '1';
      } catch (_) {
        return false;
      }
    }

    markAgreementAccepted() {
      this.agreementAccepted = true;
      try {
        window.sessionStorage.setItem(AGREEMENT_STORAGE_KEY, '1');
      } catch (_) {}
    }

    showScreen(name) {
      this.currentScreen = name;
      this.startScreen.classList.toggle('active', name === 'start');
      this.menuScreen.classList.toggle('active', name === 'menu');
      this.gameScreen.classList.toggle('active', name === 'game');

      if (name === 'menu') {
        this.syncMenuControls();
        if (this.userGesture) {
          this.sound.ensureContext();
          this.sound.setBgmMode('chill');
        } else {
          // Browsers block audio before the first click; start the music on the first interaction
          this.sound.setBgmMode('none');
          this.pendingMenuMusic = true;
        }
      } else if (name === 'start') {
        this.sound.setBgmMode('none');
      }
    }

    startMatch() {
      this.matchSettings = { ...this.settings };
      this.sound.ensureContext();
      this.showScreen('game');
      this.resetState();
      this.sound.setBgmMode('chill');
    }

    updateBotLabel() {
      const cfg = BOT_LEVELS[this.matchSettings.difficulty] || BOT_LEVELS[3];
      const abil = this.matchSettings.botAbilities ? ' · ✦ способности' : '';
      this.botPlayerNameEl.textContent = `Бот (Чёрные) · ур. ${this.matchSettings.difficulty} ${cfg.name}${abil}`;
    }

    scheduleTimeout(fn, ms) {
      const sid = this.sessionId;
      const id = setTimeout(() => {
        if (this.sessionId === sid) fn();
      }, ms);
      this.timeouts.push(id);
      return id;
    }

    clearAllTimeouts() {
      for (const id of this.timeouts) clearTimeout(id);
      this.timeouts = [];
    }

    /* ---------- START SCREEN ---------- */
    setupStartScreen() {
      this.ellipsisBtn.addEventListener('click', () => {
        this.ellipsisReply.classList.remove('hidden');
      });

      const dodgeIfUnchecked = e => {
        if (this.agreeCheckbox.checked) return;
        if (e) e.preventDefault();
        this.agreementCard.classList.remove('shaking');
        void this.agreementCard.offsetWidth;
        this.agreementCard.classList.add('shaking');

        const zoneW = this.enterDodgeZone.clientWidth;
        const btnW = this.enterBtn.offsetWidth;
        const maxShift = Math.max(40, zoneW - btnW);
        const shiftX = -Math.floor(Math.random() * maxShift);
        const shiftY = Math.floor((Math.random() - 0.5) * 28);
        this.enterBtn.style.transform = `translate(${shiftX}px, ${shiftY}px)`;
      };

      this.enterBtn.addEventListener('mouseenter', dodgeIfUnchecked);
      this.enterBtn.addEventListener('mousedown', dodgeIfUnchecked);
      this.enterBtn.addEventListener('touchstart', dodgeIfUnchecked, { passive: false });
      this.enterBtn.addEventListener('click', e => {
        if (!this.agreeCheckbox.checked) {
          dodgeIfUnchecked(e);
          return;
        }
        this.userGesture = true;
        this.sound.ensureContext();
        this.markAgreementAccepted();
        this.showScreen('menu');
      });

      this.agreeCheckbox.addEventListener('change', () => {
        if (this.agreeCheckbox.checked) {
          this.enterBtn.style.transform = 'translate(0px, 0px)';
          this.agreementCard.classList.remove('shaking');
        }
      });
    }

    /* ---------- MAIN MENU ---------- */
    setupMenuScreen() {
      this.menuMusicTitleEl.textContent = MENU_MUSIC_TITLE;

      window.addEventListener('pointerdown', () => {
        this.userGesture = true;
        if (this.pendingMenuMusic && this.currentScreen === 'menu') {
          this.pendingMenuMusic = false;
          this.sound.ensureContext();
          this.sound.setBgmMode('chill');
        }
      }, true);

      this.difficultyPicker.querySelectorAll('[data-level]').forEach(btn => {
        btn.addEventListener('click', () => {
          this.settings.difficulty = Number(btn.dataset.level);
          this.saveSettings();
          this.syncMenuControls();
        });
      });

      this.botAbilitiesCheckbox.addEventListener('change', () => {
        this.settings.botAbilities = this.botAbilitiesCheckbox.checked;
        this.saveSettings();
      });

      this.playBtn.addEventListener('click', () => {
        this.userGesture = true;
        this.startMatch();
      });

      this.menuSoundBtn.addEventListener('click', () => this.toggleMute());
    }

    syncMenuControls() {
      const lvl = this.settings.difficulty;
      const cfg = BOT_LEVELS[lvl];
      this.difficultyPicker.querySelectorAll('[data-level]').forEach(btn => {
        const active = Number(btn.dataset.level) === lvl;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-checked', String(active));
      });
      this.difficultyNameEl.textContent = `${lvl} / 5 — ${cfg.name}`;
      this.difficultyDescEl.textContent = cfg.desc;
      this.botAbilitiesCheckbox.checked = this.settings.botAbilities;
      this.syncSoundButtons();
    }

    toggleMute() {
      this.sound.setMuted(!this.sound.muted);
      this.syncSoundButtons();
    }

    syncSoundButtons() {
      const label = this.sound.muted ? 'Звук: Выкл' : 'Звук: Вкл';
      this.soundToggleBtn.textContent = label;
      this.soundToggleBtn.setAttribute('aria-pressed', String(this.sound.muted));
      this.menuSoundBtn.textContent = label;
      this.menuScreen.classList.toggle('music-muted', this.sound.muted);
    }

    /* ---------- GAME CONTROLS ---------- */
    setupGameControls() {
      this.soundToggleBtn.addEventListener('click', () => this.toggleMute());

      this.surrenderBtn.addEventListener('click', () => this.handleSurrender());

      this.btnATrain.addEventListener('click', () => this.activateATrainMode());
      this.btnStand.addEventListener('click', () => this.activateJoJoStand());
      this.btnSniper.addEventListener('click', () => this.activateSniperMode());
      this.cancelAbilityBtn.addEventListener('click', () => this.cancelTargetingMode());

      this.tckPhoneBtn.addEventListener('click', () => this.openTckDialer());
      this.tckModal.querySelectorAll('[data-char]').forEach(btn => {
        btn.addEventListener('click', () => this.pressTckDigit(btn.dataset.char));
      });
      this.tckClearBtn.addEventListener('click', () => {
        this.tckInput = [];
        this.renderTckLcd();
      });
      this.tckCloseBtn.addEventListener('click', () => {
        this.tckModal.classList.add('hidden');
      });
      this.tckCallBtn.addEventListener('click', () => this.executeTckRescue());

      this.promoModal.querySelectorAll('[data-piece]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (this.pendingPromotionResolve) {
            const res = this.pendingPromotionResolve;
            this.pendingPromotionResolve = null;
            this.promoModal.classList.add('hidden');
            res(btn.dataset.piece);
          }
        });
      });

      // «Реванш»: same difficulty and bot-abilities setting, full reset, no agreement
      this.newGameBtn.addEventListener('click', () => {
        this.endgameOverlay.classList.add('hidden');
        this.resetState();
        this.sound.setBgmMode('chill');
      });

      // «Главное меню»: straight to the menu, settings are kept, no agreement
      this.backStartBtn.addEventListener('click', () => {
        this.endgameOverlay.classList.add('hidden');
        this.resetState();
        this.showScreen('menu');
      });
    }

    /* ---------- STATE RESET ---------- */
    resetState() {
      this.sessionId++;
      this.clearAllTimeouts();
      this.duel.abort();
      this.boardFX.clearAll();
      this.calloutBanner.classList.add('hidden');
      this.calloutBanner.textContent = '';
      this.promoModal.classList.add('hidden');
      this.tckModal.classList.add('hidden');
      this.endgameOverlay.classList.add('hidden');
      this.boardStage.classList.remove('time-stop', 'board-shake');

      this.board = createInitialBoard();
      this.bloodSquares = Array.from({ length: 8 }, () => Array(8).fill(0));
      this.turn = 'w';
      this.castlingRights = { wK: true, wQ: true, bK: true, bQ: true };
      this.enPassantTarget = null;
      this.halfMoveClock = 0;
      this.positionCounts = new Map();
      this.recordPosition();

      this.selected = null;
      this.legalMoves = [];
      this.lastMove = null;
      this.capturedWhite = [];
      this.capturedBlack = [];
      this.moveHistory = [];

      this.globalHeals = 12;
      this.standCooldown = 0;
      this.sniperCooldown = 0;
      this.botStandCooldown = 0;
      this.botSniperCooldown = 0;
      this.standActive = null; // { r, c, pieceId, movesLeft }
      this.sound.setTimeStopMuted(false);
      this.abilityMode = null; // null | 'atrain' | 'sniper'
      this.abilityTargets = [];

      this.tckUsed = false;
      this.tckInput = [];
      this.isWhiteCheckmated = false;

      this.turnsUntilRebar = 5 + Math.floor(Math.random() * 4); // 5..8 moves
      this.busy = false;
      this.gameOver = false;
      this.surrenderPistolPos = null;
      this.pendingPromotionResolve = null;

      this.updateBotLabel();
      this.updateHealsUI();
      this.renderBoard();
      this.renderSidePanel();
      this.renderMoveHistory();
      this.renderCaptured();
      this.updateStatusBadge();
      this.updateTckPhoneButton();
    }

    recordPosition() {
      const k = boardKey(this.board, this.turn, this.castlingRights, this.enPassantTarget);
      this.positionCounts.set(k, (this.positionCounts.get(k) || 0) + 1);
    }

    addBloodTrail(r, c) {
      this.bloodSquares[r][c] = (this.bloodSquares[r][c] || 0) + 1 + r * 8 + c;
    }

    showCallout(text, durationMs = 1100) {
      this.calloutBanner.textContent = text;
      this.calloutBanner.classList.remove('hidden');
      this.scheduleTimeout(() => {
        this.calloutBanner.classList.add('hidden');
      }, durationMs);
    }

    updateHealsUI() {
      this.globalHealsCount.textContent = String(this.globalHeals);
    }

    /* ---------- RANDOM REBAR EVENT ---------- */
    maybeTriggerRebarEvent() {
      if (this.gameOver || this.standActive) return;
      this.turnsUntilRebar--;
      if (this.turnsUntilRebar <= 0) {
        this.turnsUntilRebar = 5 + Math.floor(Math.random() * 4);
        this.sound.play('rebar');
        this.boardStage.classList.remove('board-shake');
        void this.boardStage.offsetWidth;
        this.boardStage.classList.add('board-shake');
        this.boardFX.spawnRebarEvent();
      }
    }

    /* ---------- BOARD INTERACTION ---------- */
    onSquareClick(r, c) {
      if (this.busy || this.gameOver || this.isWhiteCheckmated) return;
      if (this.turn !== 'w' && !this.standActive) return;

      // Stand Time-Stop Active: only the Stand Knight can move!
      if (this.standActive) {
        const moveTarget = this.legalMoves.find(m => m.toR === r && m.toC === c);
        if (moveTarget) {
          this.executeStandMove(moveTarget);
        }
        return;
      }

      // Special Targeting Mode: A-Train or Sniper
      if (this.abilityMode === 'atrain') {
        const target = this.abilityTargets.find(t => t.r === r && t.c === c);
        if (target) {
          this.executeATrainDash(target);
          return;
        }
        this.cancelTargetingMode();
        return;
      }

      if (this.abilityMode === 'sniper') {
        const target = this.abilityTargets.find(t => t.r === r && t.c === c);
        if (target) {
          this.executeSniperShot(target);
          return;
        }
        this.cancelTargetingMode();
        return;
      }

      // Normal chess selection & move
      if (this.selected) {
        const chosen = this.legalMoves.find(m => m.toR === r && m.toC === c);
        if (chosen) {
          this.executePlayerMove(chosen);
          return;
        }
      }

      const clicked = this.board[r][c];
      if (clicked && clicked.color === 'w') {
        this.selected = { r, c };
        this.legalMoves = getLegalMoves(this.board, r, c, this.castlingRights, this.enPassantTarget);
      } else {
        this.selected = null;
        this.legalMoves = [];
      }
      this.renderBoard();
      this.renderSidePanel();
    }

    async executePlayerMove(move) {
      this.busy = true;
      const attacker = this.board[move.fromR][move.fromC];
      const boardSnapshot = cloneBoard(this.board);

      let promoType = 'q';
      if (move.isPromotion) {
        promoType = await this.promptPromotion();
      }

      if (move.isCapture) {
        const defender = this.board[move.captureR][move.captureC];
        const whiteInCheck = isKingInCheck(this.board, 'w');

        this.duel.start({
          attackerPiece: attacker,
          defenders: [defender],
          globalHeals: this.globalHeals,
          allowMercy: !whiteInCheck,
          onResolve: ({ outcome, globalHeals }) => {
            this.globalHeals = globalHeals;
            this.updateHealsUI();

            if (outcome === 'mercy') {
              // Cancel capture, stay on square, pass turn
              this.selected = null;
              this.legalMoves = [];
              this.finishPlayerTurn(false);
              return;
            }

            if (outcome === 'win') {
              // Defender destroyed, attacker heals 30% maxHp, move completes
              this.boardFX.spawnDoomGib(move.captureR, move.captureC);
              this.addBloodTrail(move.captureR, move.captureC);
              this.capturedBlack.push(defender.type);

              const result = applyMoveToState(this.board, this.castlingRights, move, promoType);
              this.board = result.board;
              this.castlingRights = syncCastlingRightsWithBoard(this.board, result.castlingRights);
              this.enPassantTarget = result.enPassantTarget;

              const movedPiece = this.board[move.toR][move.toC];
              if (movedPiece) {
                movedPiece.hp = Math.min(movedPiece.maxHp, movedPiece.hp + Math.round(movedPiece.maxHp * 0.3));
                if (movedPiece.type === 'r' && movedPiece.aTrainCooldown > 0) {
                  movedPiece.aTrainCooldown--;
                }
              }

              this.lastMove = { fromR: move.fromR, fromC: move.fromC, toR: move.toR, toC: move.toC };
              this.halfMoveClock = 0;
              this.pushMoveNotation(boardSnapshot, move, promoType);
              this.selected = null;
              this.legalMoves = [];
              this.finishPlayerTurn(true);
            } else {
              // Loss in normal duel -> mutual destruction
              this.boardFX.spawnDoomGib(move.fromR, move.fromC);
              this.boardFX.spawnDoomGib(move.captureR, move.captureC);
              this.addBloodTrail(move.fromR, move.fromC);
              this.addBloodTrail(move.captureR, move.captureC);

              this.capturedWhite.push(attacker.type);
              this.capturedBlack.push(defender.type);
              this.board[move.fromR][move.fromC] = null;
              this.board[move.captureR][move.captureC] = null;
              this.castlingRights = syncCastlingRightsWithBoard(this.board, this.castlingRights);
              this.enPassantTarget = null;
              this.halfMoveClock = 0;
              this.selected = null;
              this.legalMoves = [];
              this.moveHistory.push(`${formatMoveNotation(boardSnapshot, move, promoType, false, false)}`);

              // If White King died in mutual destruction -> Black wins
              if (!findKing(this.board, 'w')) {
                this.renderBoard();
                this.renderCaptured();
                this.renderMoveHistory();
                this.endGame('lose', 'Потеря короля');
                return;
              }
              this.finishPlayerTurn(true);
            }
          }
        });
        return;
      }

      // Non-capture normal move
      const result = applyMoveToState(this.board, this.castlingRights, move, promoType);
      this.board = result.board;
      this.castlingRights = syncCastlingRightsWithBoard(this.board, result.castlingRights);
      this.enPassantTarget = result.enPassantTarget;

      const moved = this.board[move.toR][move.toC];
      if (moved && moved.type === 'r' && moved.aTrainCooldown > 0) {
        moved.aTrainCooldown--;
      }

      this.halfMoveClock = attacker.type === 'p' ? 0 : this.halfMoveClock + 1;
      this.lastMove = { fromR: move.fromR, fromC: move.fromC, toR: move.toR, toC: move.toC };
      this.sound.play('move');
      this.pushMoveNotation(boardSnapshot, move, promoType);
      this.selected = null;
      this.legalMoves = [];
      this.finishPlayerTurn(true);
    }

    promptPromotion() {
      return new Promise(resolve => {
        this.pendingPromotionResolve = resolve;
        this.promoModal.classList.remove('hidden');
      });
    }

    pushMoveNotation(boardBefore, move, promoType) {
      const inChk = isKingInCheck(this.board, opponentOf(boardBefore[move.fromR][move.fromC].color));
      const oppLegal = getAllLegalMoves(this.board, opponentOf(boardBefore[move.fromR][move.fromC].color), this.castlingRights, this.enPassantTarget);
      const isMate = inChk && oppLegal.length === 0;
      this.moveHistory.push(formatMoveNotation(boardBefore, move, promoType, inChk, isMate));
    }

    finishPlayerTurn(decrementGlobalCooldowns) {
      if (decrementGlobalCooldowns) {
        if (this.standCooldown > 0) this.standCooldown--;
        if (this.sniperCooldown > 0) this.sniperCooldown--;
      }

      this.turn = 'b';
      this.recordPosition();
      this.renderBoard();
      this.renderCaptured();
      this.renderMoveHistory();
      this.renderSidePanel();

      if (this.checkEndConditionsAfterMove('b')) {
        this.busy = false;
        return;
      }

      this.maybeTriggerRebarEvent();
      this.updateStatusBadge();

      // Trigger Bot Turn
      this.scheduleTimeout(() => this.runBotTurn(), 380);
    }

    runBotTurn() {
      if (this.gameOver) {
        this.busy = false;
        return;
      }

      const level = this.matchSettings.difficulty;
      const choice = chooseBestBotMove(this.board, this.castlingRights, this.enPassantTarget, level);
      if (!choice) {
        this.checkEndConditionsAfterMove('b');
        this.busy = false;
        return;
      }

      // Optional special abilities: the bot only uses one when it beats its best normal move
      if (this.matchSettings.botAbilities) {
        const plan = this.planBotAbility(choice);
        if (plan) {
          this.executeBotAbility(plan);
          return;
        }
      }

      const botMove = choice.move;
      const boardSnapshot = cloneBoard(this.board);
      const moving = this.board[botMove.fromR][botMove.fromC];
      const result = applyMoveToState(this.board, this.castlingRights, botMove, 'q');
      this.board = result.board;
      this.castlingRights = syncCastlingRightsWithBoard(this.board, result.castlingRights);
      this.enPassantTarget = result.enPassantTarget;

      if (result.captured) {
        this.boardFX.spawnDoomGib(botMove.captureR, botMove.captureC);
        this.addBloodTrail(botMove.captureR, botMove.captureC);
        this.capturedWhite.push(result.captured.type);
      } else {
        this.sound.play('move');
      }

      const movedPiece = this.board[botMove.toR][botMove.toC];
      if (movedPiece && movedPiece.type === 'r' && movedPiece.aTrainCooldown > 0) {
        movedPiece.aTrainCooldown--;
      }

      this.halfMoveClock = (moving.type === 'p' || result.captured) ? 0 : this.halfMoveClock + 1;
      this.lastMove = { fromR: botMove.fromR, fromC: botMove.fromC, toR: botMove.toR, toC: botMove.toC };
      this.pushMoveNotation(boardSnapshot, botMove, 'q');

      this.completeBotTurn(true);
    }

    completeBotTurn(tickCooldowns) {
      if (tickCooldowns) {
        if (this.botStandCooldown > 0) this.botStandCooldown--;
        if (this.botSniperCooldown > 0) this.botSniperCooldown--;
      }
      this.turn = 'w';
      this.recordPosition();
      this.busy = false;
      this.maybeTriggerRebarEvent();

      this.renderBoard();
      this.renderCaptured();
      this.renderMoveHistory();
      this.renderSidePanel();
      this.checkWhiteCheckmateOrEnd();
    }

    /* =========================================================
       BOT SPECIAL ABILITIES (A-TRAIN, JOJO STAND, SNIPER)
       Same rules and cooldowns as the player's abilities.
       The bot never fires them randomly: every option is simulated and
       compared with its best normal move using the same search.
    ========================================================= */
    simulateAutoDuel(attacker, defender, barrageRatio) {
      // The bot's collisions are resolved automatically (no mini-game):
      // Stand barrage first, then alternating hits using the pieces' damage stats.
      const dHp0 = Math.max(1, defender.hp - Math.round(defender.hp * barrageRatio));
      let dHp = dHp0;
      let aHp = attacker.hp;
      const aDmg = PIECE_STATS[attacker.type].damage * 1.05;
      const dDmg = PIECE_STATS[defender.type].damage * 0.8;
      for (let i = 0; i < 40; i++) {
        dHp -= aDmg;
        if (dHp <= 0) return { attackerWins: true, attackerHp: aHp, defenderHp: 0, defenderHpAfterBarrage: dHp0 };
        aHp -= dDmg;
        if (aHp <= 0) return { attackerWins: false, attackerHp: 0, defenderHp: Math.max(1, dHp), defenderHpAfterBarrage: dHp0 };
      }
      return { attackerWins: aHp >= dHp, attackerHp: aHp, defenderHp: Math.max(1, dHp), defenderHpAfterBarrage: dHp0 };
    }

    getBotSniperTargets(bishR, bishC) {
      const targets = [];
      const dirs = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
      for (const [dr, dc] of dirs) {
        let nr = bishR + dr;
        let nc = bishC + dc;
        while (inBounds(nr, nc)) {
          const occ = this.board[nr][nc];
          if (occ) {
            if (occ.color === 'w') {
              const sim = cloneBoard(this.board);
              sim[nr][nc] = null;
              if (occ.type === 'k' || !isKingInCheck(sim, 'b')) {
                targets.push({ r: nr, c: nc, bishR, bishC, piece: occ });
              }
            }
            break;
          }
          nr += dr;
          nc += dc;
        }
      }
      return targets;
    }

    simulateBotATrain(rookR, rookC, path) {
      const board = cloneBoard(this.board);
      const rook = board[rookR][rookC];
      board[rookR][rookC] = null;
      const killed = [];
      let rookDied = false;
      let lastKill = null;
      for (const sq of path) {
        const p = board[sq.r][sq.c];
        if (p && p.color === 'w') {
          rook.hp -= Math.round(p.hp / 1.5);
          board[sq.r][sq.c] = null;
          killed.push({ r: sq.r, c: sq.c, piece: p });
          lastKill = { r: sq.r, c: sq.c };
          if (rook.hp <= 0) {
            rookDied = true;
            break;
          }
        }
      }
      const dest = path[path.length - 1];
      if (!rookDied) {
        rook.aTrainCooldown = 3;
        board[dest.r][dest.c] = rook;
      }
      return { board, killed, rookDied, lastKill, castling: syncCastlingRightsWithBoard(board, this.castlingRights) };
    }

    getBotATrainOptions(rookR, rookC) {
      const options = [];
      const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      for (const [dr, dc] of dirs) {
        let nr = rookR + dr;
        let nc = rookC + dc;
        const path = [];
        let enemies = 0;
        while (inBounds(nr, nc)) {
          const occ = this.board[nr][nc];
          if (occ && occ.color === 'b') break;
          if (occ && occ.color === 'w' && occ.type === 'k') break;
          path.push({ r: nr, c: nc });
          if (occ) enemies++;
          if (enemies > 3) break; // the bot never plans 4+ target dashes (those would need a duel)
          if (enemies >= 1) {
            const sim = this.simulateBotATrain(rookR, rookC, path);
            if (!isKingInCheck(sim.board, 'b')) {
              options.push({ kind: 'atrain', rookR, rookC, r: nr, c: nc, path: path.slice(), board: sim.board, castling: sim.castling });
            }
          }
          nr += dr;
          nc += dc;
        }
      }
      return options;
    }

    getBotStandPlans() {
      // Time stop: the Knight makes three invisible jumps and attacks only the piece on its final square
      const plans = [];
      if (this.botStandCooldown > 0 || isKingInCheck(this.board, 'b')) return plans;
      const deltas = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];

      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const p = this.board[r][c];
          if (!p || p.color !== 'b' || p.type !== 'n') continue;
          const without = cloneBoard(this.board);
          without[r][c] = null;
          if (isKingInCheck(without, 'b')) continue; // pinned Knight

          let frontier = new Set([r * 8 + c]);
          for (let step = 0; step < 3; step++) {
            const next = new Set();
            for (const key of frontier) {
              for (const [dr, dc] of deltas) {
                const nr = (key >> 3) + dr;
                const nc = (key & 7) + dc;
                if (inBounds(nr, nc)) next.add(nr * 8 + nc);
              }
            }
            frontier = next;
          }

          for (const key of frontier) {
            const nr = key >> 3;
            const nc = key & 7;
            const occ = this.board[nr][nc];
            if (!occ || occ.color !== 'w' || occ.type === 'q' || occ.type === 'k') continue;

            const nb = cloneBoard(this.board);
            const knight = nb[r][c];
            nb[r][c] = null;
            const duel = this.simulateAutoDuel(knight, nb[nr][nc], 0.375);
            if (!duel.attackerWins) continue; // never plan a losing collision
            knight.hp = Math.min(knight.maxHp, duel.attackerHp + Math.round(knight.maxHp * 0.3));
            nb[nr][nc] = knight;
            if (isKingInCheck(nb, 'b')) continue;
            plans.push({
              kind: 'stand', fromR: r, fromC: c, toR: nr, toC: nc,
              board: nb, castling: syncCastlingRightsWithBoard(nb, this.castlingRights)
            });
          }
        }
      }
      return plans;
    }

    planBotAbility(choice) {
      const level = this.matchSettings.difficulty;
      const cfg = BOT_LEVELS[level] || BOT_LEVELS[3];
      const opts = botSearchOptions(level);

      // Already have a forced mate with a normal move -> no need for tricks
      if (choice.score !== null && choice.score > 90000) return null;

      const candidates = [];

      // Sniper: first white piece on a diagonal of a Bishop
      if (this.botSniperCooldown === 0) {
        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 8; c++) {
            const p = this.board[r][c];
            if (!p || p.color !== 'b' || p.type !== 'b') continue;
            for (const t of this.getBotSniperTargets(r, c)) {
              if (t.piece.type === 'k') return { kind: 'sniper', target: t }; // game-winning shot
              const b = cloneBoard(this.board);
              b[t.r][t.c] = null;
              candidates.push({ kind: 'sniper', target: t, board: b, castling: syncCastlingRightsWithBoard(b, this.castlingRights) });
            }
          }
        }
      }

      // A-Train: ready Rooks only
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const p = this.board[r][c];
          if (p && p.color === 'b' && p.type === 'r' && p.aTrainCooldown === 0) {
            for (const o of this.getBotATrainOptions(r, c)) candidates.push(o);
          }
        }
      }

      // JoJo Stand: capture sequences with the Knight
      for (const plan of this.getBotStandPlans()) candidates.push(plan);

      if (candidates.length === 0) return null;

      // Cheap static pre-filter, then search the best few with the same depth as a normal move
      for (const cand of candidates) cand.staticScore = evaluateBoardForBlack(cand.board, opts);
      candidates.sort((a, b) => b.staticScore - a.staticScore);
      const shortlist = candidates.slice(0, 8);

      const depth = Math.max(0, (choice.depth || 1) - 1);
      const baseline = choice.score === null ? evaluateBoardForBlack(this.board, opts) : choice.score;

      let best = null;
      searchCtx = { deadline: performance.now() + Math.max(600, cfg.maxMs * 0.6), nodes: 0 };
      try {
        for (const cand of shortlist) {
          const score = minimax(cand.board, cand.castling, null, depth, -Infinity, Infinity, false, opts);
          if (!best || score > best.score) best = { cand, score };
        }
      } catch (err) {
        if (err !== SEARCH_TIMEOUT) throw err;
      } finally {
        searchCtx = null;
      }

      if (!best || best.score < baseline + cfg.abilityMargin) return null;
      return best.cand;
    }

    executeBotAbility(plan) {
      if (plan.kind === 'sniper') this.executeBotSniper(plan.target);
      else if (plan.kind === 'atrain') this.executeBotATrain(plan);
      else if (plan.kind === 'stand') this.executeBotStand(plan);
    }

    executeBotSniper(t) {
      this.botSniperCooldown = 3;
      this.sound.play('sniper-shot');
      this.boardFX.spawnSniperShot(t.bishR, t.bishC, t.r, t.c);

      this.scheduleTimeout(() => {
        this.board[t.r][t.c] = null;
        this.capturedWhite.push(t.piece.type);
        this.boardFX.spawnDoomGib(t.r, t.c);
        this.addBloodTrail(t.r, t.c);
        this.castlingRights = syncCastlingRightsWithBoard(this.board, this.castlingRights);
        this.enPassantTarget = null;
        this.halfMoveClock = 0;
        this.moveHistory.push(`Bx${FILES[t.c]}${8 - t.r}`);

        if (t.piece.type === 'k') {
          this.renderBoard();
          this.renderCaptured();
          this.renderMoveHistory();
          this.endGame('lose', 'Потеря короля');
          return;
        }
        this.completeBotTurn(false);
      }, 220);
    }

    executeBotATrain(plan) {
      const { rookR, rookC, r: destR, c: destC, path } = plan;
      this.showCallout("I can't stop I can't stop", 1100);
      this.sound.play('a-train-cant-stop');

      this.scheduleTimeout(() => {
        this.sound.play('a-train-hit');
        this.boardFX.spawnATrainTrail(rookR, rookC, destR, destC);

        const sim = this.simulateBotATrain(rookR, rookC, path);
        this.board = sim.board;
        for (const k of sim.killed) {
          this.capturedWhite.push(k.piece.type);
          this.boardFX.spawnDoomGib(k.r, k.c);
          this.addBloodTrail(k.r, k.c);
        }
        if (sim.rookDied) {
          this.capturedBlack.push('r');
          this.boardFX.spawnDoomGib(sim.lastKill.r, sim.lastKill.c);
          this.addBloodTrail(sim.lastKill.r, sim.lastKill.c);
        } else {
          this.lastMove = { fromR: rookR, fromC: rookC, toR: destR, toC: destC };
        }

        this.castlingRights = syncCastlingRightsWithBoard(this.board, this.castlingRights);
        this.enPassantTarget = null;
        this.halfMoveClock = 0;
        this.moveHistory.push(`Rx${FILES[destC]}${8 - destR}`);
        this.completeBotTurn(true);
      }, 900);
    }

    executeBotStand(plan) {
      this.botStandCooldown = 3;
      this.sound.setTimeStopMuted(true);
      this.sound.play('jojo-stand');
      this.boardStage.classList.add('time-stop');

      // To the player it looks like the Knight simply jumped onto the target square
      this.scheduleTimeout(() => {
        const knight = this.board[plan.fromR][plan.fromC];
        const occ = this.board[plan.toR][plan.toC];
        let hit = false;

        if (knight && knight.color === 'b' && knight.type === 'n') {
          this.board[plan.fromR][plan.fromC] = null;
          if (!occ) {
            this.board[plan.toR][plan.toC] = knight;
            this.sound.play('move');
          } else if (occ.color === 'w' && occ.type !== 'q' && occ.type !== 'k') {
            hit = true;
            this.sound.play('jojo-barrage');
            const duel = this.simulateAutoDuel(knight, occ, 0.25 + Math.random() * 0.25);
            this.capturedWhite.push(occ.type);
            this.boardFX.spawnDoomGib(plan.toR, plan.toC);
            this.addBloodTrail(plan.toR, plan.toC);
            if (duel.attackerWins) {
              knight.hp = Math.min(knight.maxHp, duel.attackerHp + Math.round(knight.maxHp * 0.3));
              this.board[plan.toR][plan.toC] = knight;
            } else {
              // Mutual destruction, same as the player's lost duel
              this.capturedBlack.push('n');
              this.board[plan.toR][plan.toC] = null;
              this.boardFX.spawnDoomGib(plan.fromR, plan.fromC);
              this.addBloodTrail(plan.fromR, plan.fromC);
            }
          } else {
            // Safety net (plans never include Queen/King): Knight dies, target stays damaged
            hit = true;
            this.sound.play('jojo-barrage');
            occ.hp = Math.max(1, occ.hp - Math.round(occ.hp * (0.25 + Math.random() * 0.25)));
            this.capturedBlack.push('n');
            this.boardFX.spawnDoomGib(plan.fromR, plan.fromC);
            this.addBloodTrail(plan.fromR, plan.fromC);
          }
          if (this.board[plan.toR][plan.toC] === knight) {
            this.lastMove = { fromR: plan.fromR, fromC: plan.fromC, toR: plan.toR, toC: plan.toC };
          }
        }

        this.renderBoard();
        this.renderCaptured();

        this.scheduleTimeout(() => {
          this.sound.setTimeStopMuted(false);
          this.boardStage.classList.remove('time-stop');
          this.castlingRights = syncCastlingRightsWithBoard(this.board, this.castlingRights);
          this.enPassantTarget = null;
          this.halfMoveClock = hit ? 0 : this.halfMoveClock + 1;
          this.moveHistory.push(`N${hit ? 'x' : ''}${FILES[plan.toC]}${8 - plan.toR}`);
          this.completeBotTurn(false);
        }, 450);
      }, 800);
    }

    checkEndConditionsAfterMove(colorToMove) {
      if (!findKing(this.board, 'b')) {
        this.endGame('win', 'Уничтожение короля');
        return true;
      }
      if (!findKing(this.board, 'w')) {
        this.endGame('lose', 'Потеря короля');
        return true;
      }

      const legal = getAllLegalMoves(this.board, colorToMove, this.castlingRights, this.enPassantTarget);
      const inCheck = isKingInCheck(this.board, colorToMove);

      if (legal.length === 0) {
        if (inCheck) {
          if (colorToMove === 'b') {
            this.endGame('win', 'Мат');
            return true;
          }
        } else {
          this.endGame('draw', 'Пат');
          return true;
        }
      }

      if (this.halfMoveClock >= 100) {
        this.endGame('draw', 'Правило 50 ходов');
        return true;
      }
      if (isInsufficientMaterial(this.board)) {
        this.endGame('draw', 'Недостаточно материала');
        return true;
      }
      const k = boardKey(this.board, colorToMove, this.castlingRights, this.enPassantTarget);
      if ((this.positionCounts.get(k) || 0) >= 3) {
        this.endGame('draw', 'Троекратное повторение');
        return true;
      }

      this.updateStatusBadge();
      return false;
    }

    checkWhiteCheckmateOrEnd() {
      if (this.checkEndConditionsAfterMove('w')) return;

      const legal = getAllLegalMoves(this.board, 'w', this.castlingRights, this.enPassantTarget);
      const inCheck = isKingInCheck(this.board, 'w');
      if (legal.length === 0 && inCheck) {
        this.isWhiteCheckmated = true;
        this.updateStatusBadge();
        this.updateTckPhoneButton();
        if (this.tckUsed) {
          this.endGame('lose', 'Мат');
        }
      } else {
        this.isWhiteCheckmated = false;
        this.updateStatusBadge();
        this.updateTckPhoneButton();
      }
    }

    /* =========================================================
       ABILITY 1: ROOK — A-TRAIN
    ========================================================= */
    findReadyRook() {
      if (this.selected) {
        const p = this.board[this.selected.r][this.selected.c];
        if (p && p.color === 'w' && p.type === 'r' && p.aTrainCooldown === 0) {
          return { r: this.selected.r, c: this.selected.c, piece: p };
        }
      }
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const p = this.board[r][c];
          if (p && p.color === 'w' && p.type === 'r' && p.aTrainCooldown === 0) {
            return { r, c, piece: p };
          }
        }
      }
      return null;
    }

    getATrainDestinations(rookR, rookC) {
      const destinations = [];
      const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      for (const [dr, dc] of dirs) {
        let nr = rookR + dr;
        let nc = rookC + dc;
        const path = [];
        while (inBounds(nr, nc)) {
          const occ = this.board[nr][nc];
          if (occ && occ.color === 'w') break; // cannot pass through allied pieces
          if (occ && occ.color === 'b' && occ.type === 'k') break; // cannot kill/cross enemy king bypassing chess rules
          path.push({ r: nr, c: nc });

          // Verify King safety if we stop at (nr, nc) after destroying path enemies
          const simBoard = cloneBoard(this.board);
          const rookCopy = simBoard[rookR][rookC];
          simBoard[rookR][rookC] = null;
          for (const sq of path) simBoard[sq.r][sq.c] = null;
          simBoard[nr][nc] = rookCopy;
          if (!isKingInCheck(simBoard, 'w')) {
            destinations.push({ r: nr, c: nc, rookR, rookC, path: path.slice() });
          }

          nr += dr;
          nc += dc;
        }
      }
      return destinations;
    }

    activateATrainMode() {
      if (this.busy || this.gameOver || this.turn !== 'w' || this.standActive) return;
      const rookInfo = this.findReadyRook();
      if (!rookInfo) return;

      const dests = this.getATrainDestinations(rookInfo.r, rookInfo.c);
      if (dests.length === 0) return;

      this.selected = { r: rookInfo.r, c: rookInfo.c };
      this.legalMoves = [];
      this.abilityMode = 'atrain';
      this.abilityTargets = dests;
      this.renderBoard();
      this.renderSidePanel();
    }

    executeATrainDash(target) {
      this.busy = true;
      this.abilityMode = null;
      this.abilityTargets = [];

      const { rookR, rookC, r: destR, c: destC, path } = target;
      const rook = this.board[rookR][rookC];
      if (!rook) {
        this.busy = false;
        return;
      }

      // 1. Phrase + sound BEFORE movement starts
      this.showCallout("I can't stop I can't stop", 1100);
      this.sound.play('a-train-cant-stop');
      this.renderBoard();
      this.renderSidePanel();

      this.scheduleTimeout(() => {
        // 2. Movement starts + speed trail + hit sound
        this.sound.play('a-train-hit');
        this.boardFX.spawnATrainTrail(rookR, rookC, destR, destC);

        const enemiesOnPath = [];
        for (const sq of path) {
          const p = this.board[sq.r][sq.c];
          if (p && p.color === 'b') {
            enemiesOnPath.push({ r: sq.r, c: sq.c, piece: p });
          }
        }

        rook.aTrainCooldown = 3;

        if (enemiesOnPath.length <= 3) {
          let lastSq = { r: destR, c: destC };
          let rookDied = false;
          for (const e of enemiesOnPath) {
            const hpLoss = Math.round(e.piece.hp / 1.5);
            rook.hp -= hpLoss;
            this.board[e.r][e.c] = null;
            this.capturedBlack.push(e.piece.type);
            this.boardFX.spawnDoomGib(e.r, e.c);
            this.addBloodTrail(e.r, e.c);
            lastSq = { r: e.r, c: e.c };
            if (rook.hp <= 0) {
              rookDied = true;
              break;
            }
          }

          this.board[rookR][rookC] = null;
          if (rookDied) {
            this.boardFX.spawnDoomGib(lastSq.r, lastSq.c);
            this.addBloodTrail(lastSq.r, lastSq.c);
            this.capturedWhite.push('r');
          } else {
            this.board[destR][destC] = rook;
            this.lastMove = { fromR: rookR, fromC: rookC, toR: destR, toC: destC };
          }

          this.castlingRights = syncCastlingRightsWithBoard(this.board, this.castlingRights);
          this.enPassantTarget = null;
          this.halfMoveClock = enemiesOnPath.length > 0 ? 0 : this.halfMoveClock + 1;
          this.moveHistory.push(`R${FILES[destC]}${8 - destR}`);
          this.selected = null;
          this.finishPlayerTurn(true);
          return;
        }

        // 4 or more enemies on path: destroy first 3 instantly
        let thirdSq = { r: rookR, c: rookC };
        let rookDiedEarly = false;
        for (let i = 0; i < 3; i++) {
          const e = enemiesOnPath[i];
          rook.hp -= Math.round(e.piece.hp / 1.5);
          this.board[e.r][e.c] = null;
          this.capturedBlack.push(e.piece.type);
          this.boardFX.spawnDoomGib(e.r, e.c);
          this.addBloodTrail(e.r, e.c);
          thirdSq = { r: e.r, c: e.c };
          if (rook.hp <= 0) {
            rookDiedEarly = true;
            break;
          }
        }

        if (rookDiedEarly) {
          this.board[rookR][rookC] = null;
          this.boardFX.spawnDoomGib(thirdSq.r, thirdSq.c);
          this.addBloodTrail(thirdSq.r, thirdSq.c);
          this.capturedWhite.push('r');
          this.castlingRights = syncCastlingRightsWithBoard(this.board, this.castlingRights);
          this.enPassantTarget = null;
          this.selected = null;
          this.moveHistory.push(`Rx${FILES[thirdSq.c]}${8 - thirdSq.r}`);
          this.finishPlayerTurn(true);
          return;
        }

        // Remaining targets (from 4th onward) -> combined Undertale Duel!
        const remaining = enemiesOnPath.slice(3);
        const remainingPieces = remaining.map(e => e.piece);

        // Check if White King would be safe if Mercy stops Rook at thirdSq
        const mercyBoard = cloneBoard(this.board);
        mercyBoard[rookR][rookC] = null;
        mercyBoard[thirdSq.r][thirdSq.c] = rook;
        const allowMercy = !isKingInCheck(mercyBoard, 'w');

        this.duel.start({
          attackerPiece: rook,
          defenders: remainingPieces,
          globalHeals: this.globalHeals,
          allowMercy,
          onResolve: ({ outcome, globalHeals }) => {
            this.globalHeals = globalHeals;
            this.updateHealsUI();

            if (outcome === 'win') {
              for (const e of remaining) {
                this.board[e.r][e.c] = null;
                this.capturedBlack.push(e.piece.type);
                this.boardFX.spawnDoomGib(e.r, e.c);
                this.addBloodTrail(e.r, e.c);
              }
              this.board[rookR][rookC] = null;
              rook.hp = Math.min(rook.maxHp, rook.hp + Math.round(rook.maxHp * 0.3));
              this.board[destR][destC] = rook;
              this.lastMove = { fromR: rookR, fromC: rookC, toR: destR, toC: destC };
              this.moveHistory.push(`Rx${FILES[destC]}${8 - destR}`);
            } else if (outcome === 'lose') {
              this.board[rookR][rookC] = null;
              this.boardFX.spawnDoomGib(thirdSq.r, thirdSq.c);
              this.addBloodTrail(thirdSq.r, thirdSq.c);
              this.capturedWhite.push('r');
              for (const e of remaining) {
                this.board[e.r][e.c] = null;
                this.capturedBlack.push(e.piece.type);
                this.boardFX.spawnDoomGib(e.r, e.c);
                this.addBloodTrail(e.r, e.c);
              }
              this.moveHistory.push(`Rx${FILES[destC]}${8 - destR}`);
            } else {
              // Mercy: Rook stops after first 3 destroyed pieces
              this.board[rookR][rookC] = null;
              this.board[thirdSq.r][thirdSq.c] = rook;
              this.lastMove = { fromR: rookR, fromC: rookC, toR: thirdSq.r, toC: thirdSq.c };
              this.moveHistory.push(`R${FILES[thirdSq.c]}${8 - thirdSq.r}`);
            }

            this.castlingRights = syncCastlingRightsWithBoard(this.board, this.castlingRights);
            this.enPassantTarget = null;
            this.halfMoveClock = 0;
            this.selected = null;
            this.finishPlayerTurn(true);
          }
        });
      }, 900);
    }

    /* =========================================================
       ABILITY 2: KNIGHT — JOJO STAND
    ========================================================= */
    findReadyKnight() {
      if (this.standCooldown > 0) return null;
      if (this.selected) {
        const p = this.board[this.selected.r][this.selected.c];
        if (p && p.color === 'w' && p.type === 'n') {
          return { r: this.selected.r, c: this.selected.c, piece: p };
        }
      }
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const p = this.board[r][c];
          if (p && p.color === 'w' && p.type === 'n') {
            return { r, c, piece: p };
          }
        }
      }
      return null;
    }

    canKnightUseStand(r, c) {
      if (this.standCooldown > 0) return false;
      if (isKingInCheck(this.board, 'w')) return false;
      // Ensure Knight isn't pinned (moving it won't expose own King)
      const sim = cloneBoard(this.board);
      sim[r][c] = null;
      if (isKingInCheck(sim, 'w')) return false;
      return true;
    }

    // Time stop: choose one knight jump at a time. Enemy pieces remain hidden and are only
    // attacked if the Knight is still on their square after the third jump.
    getStandKnightMoves(r, c) {
      const deltas = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
      const moves = [];
      for (const [dr, dc] of deltas) {
        const nr = r + dr;
        const nc = c + dc;
        if (!inBounds(nr, nc)) continue;
        const occ = this.board[nr][nc];
        if (occ && occ.color === 'w') continue;
        if (!occ) {
          const sim = cloneBoard(this.board);
          const knight = sim[r][c];
          sim[r][c] = null;
          sim[nr][nc] = knight;
          if (isKingInCheck(sim, 'w')) continue;
        }
        moves.push({ fromR: r, fromC: c, toR: nr, toC: nc, isCapture: false });
      }
      return moves;
    }

    activateJoJoStand() {
      if (this.busy || this.gameOver || this.turn !== 'w' || this.standActive) return;
      const knightInfo = this.findReadyKnight();
      if (!knightInfo) return;
      if (!this.canKnightUseStand(knightInfo.r, knightInfo.c)) return;

      this.sound.setTimeStopMuted(true);
      this.sound.play('jojo-stand');
      this.abilityMode = null;
      this.abilityTargets = [];
      this.standCooldown = 3;
      this.standActive = {
        r: knightInfo.r,
        c: knightInfo.c,
        startR: knightInfo.r,
        startC: knightInfo.c,
        pieceId: knightInfo.piece.id,
        movesLeft: 3,
        hiddenPieces: []
      };
      this.selected = { r: knightInfo.r, c: knightInfo.c };
      this.legalMoves = this.getStandKnightMoves(knightInfo.r, knightInfo.c);

      this.boardStage.classList.add('time-stop');
      this.updateStatusBadge();
      this.renderBoard();
      this.renderSidePanel();
    }

    executeStandMove(move) {
      const knight = this.board[move.fromR][move.fromC];
      if (!knight || !this.standActive) return;

      const hiddenEnemy = this.board[move.toR][move.toC];

      // First and second jumps only reposition the Knight. Hide any enemy piece under
      // the Knight temporarily so it can be restored if the Knight moves away.
      if (this.standActive.movesLeft > 1) {
        const previousHidden = this.standActive.hiddenPieces.findIndex(p => p.r === move.fromR && p.c === move.fromC);
        this.board[move.fromR][move.fromC] = null;
        if (previousHidden !== -1) {
          this.board[move.fromR][move.fromC] = this.standActive.hiddenPieces[previousHidden].piece;
          this.standActive.hiddenPieces.splice(previousHidden, 1);
        }
        if (hiddenEnemy) {
          this.standActive.hiddenPieces.push({ r: move.toR, c: move.toC, piece: hiddenEnemy });
          this.board[move.toR][move.toC] = null;
        }
        this.board[move.toR][move.toC] = knight;
        this.standActive.r = move.toR;
        this.standActive.c = move.toC;
        this.standActive.movesLeft--;
        this.selected = { r: move.toR, c: move.toC };
        this.legalMoves = this.getStandKnightMoves(move.toR, move.toC);
        this.lastMove = { fromR: move.fromR, fromC: move.fromC, toR: move.toR, toC: move.toC };
        this.sound.play('move');
        this.renderBoard();
        this.renderSidePanel();
        return;
      }

      if (!hiddenEnemy) {
        // Empty final square: the Knight simply appears there
        this.board[move.fromR][move.fromC] = null;
        this.board[move.toR][move.toC] = knight;
        this.lastMove = { fromR: move.fromR, fromC: move.fromC, toR: move.toR, toC: move.toC };
        this.sound.play('move');
        this.moveHistory.push(`N${FILES[move.toC]}${8 - move.toR}`);
        this.endJoJoStandAndPassTurn();
        return;
      }

      // Collision with the hidden enemy piece on the final square
      const dmgRatio = 0.25 + Math.random() * 0.25; // 25% - 50%

      if (hiddenEnemy.type === 'q' || hiddenEnemy.type === 'k') {
        // Queen or King only: Stand barrage deals 25-50% HP, Knight dies, enemy stays on square
        this.sound.play('jojo-barrage');
        const dmg = Math.max(1, Math.round(hiddenEnemy.hp * dmgRatio));
        hiddenEnemy.hp = Math.max(1, hiddenEnemy.hp - dmg);

        this.board[move.fromR][move.fromC] = null;
        this.capturedWhite.push('n');
        this.boardFX.spawnDoomGib(move.fromR, move.fromC);
        this.addBloodTrail(move.fromR, move.fromC);
        this.moveHistory.push(`Nx${FILES[move.toC]}${8 - move.toR}`);
        this.endJoJoStandAndPassTurn();
        return;
      }

      // Pawn, Knight, Bishop or Rook: reduce enemy HP by 25-50% and start Undertale duel!
      this.busy = true;
      const reduction = Math.round(hiddenEnemy.hp * dmgRatio);
      hiddenEnemy.hp = Math.max(1, hiddenEnemy.hp - reduction);

      this.duel.start({
        attackerPiece: knight,
        defenders: [hiddenEnemy],
        globalHeals: this.globalHeals,
        allowMercy: true,
        onResolve: ({ outcome, globalHeals }) => {
          this.globalHeals = globalHeals;
          this.updateHealsUI();
          this.busy = false;

          if (outcome === 'win') {
            this.boardFX.spawnDoomGib(move.toR, move.toC);
            this.addBloodTrail(move.toR, move.toC);
            this.capturedBlack.push(hiddenEnemy.type);

            this.board[move.fromR][move.fromC] = null;
            knight.hp = Math.min(knight.maxHp, knight.hp + Math.round(knight.maxHp * 0.3));
            this.board[move.toR][move.toC] = knight;
            this.lastMove = { fromR: move.fromR, fromC: move.fromC, toR: move.toR, toC: move.toC };
            this.moveHistory.push(`Nx${FILES[move.toC]}${8 - move.toR}`);
            this.halfMoveClock = 0;
          } else if (outcome === 'lose') {
            this.boardFX.spawnDoomGib(move.fromR, move.fromC);
            this.boardFX.spawnDoomGib(move.toR, move.toC);
            this.addBloodTrail(move.fromR, move.fromC);
            this.addBloodTrail(move.toR, move.toC);
            this.capturedWhite.push('n');
            this.capturedBlack.push(hiddenEnemy.type);
            this.board[move.fromR][move.fromC] = null;
            this.board[move.toR][move.toC] = null;
            this.moveHistory.push(`Nx${FILES[move.toC]}${8 - move.toR}`);
            this.halfMoveClock = 0;
          } else {
            // Mercy: both stay, the Knight returns to its original square
            this.board[move.fromR][move.fromC] = null;
            this.board[this.standActive.startR][this.standActive.startC] = knight;
            this.moveHistory.push(`N${FILES[move.toC]}${8 - move.toR}`);
          }
          this.endJoJoStandAndPassTurn();
        }
      });
    }

    endJoJoStandAndPassTurn() {
      if (this.standActive) {
        for (const hidden of this.standActive.hiddenPieces) {
          if (!this.board[hidden.r][hidden.c]) this.board[hidden.r][hidden.c] = hidden.piece;
        }
      }
      this.standActive = null;
      this.sound.setTimeStopMuted(false);
      this.boardStage.classList.remove('time-stop');
      this.selected = null;
      this.legalMoves = [];
      this.castlingRights = syncCastlingRightsWithBoard(this.board, this.castlingRights);
      this.enPassantTarget = null;
      this.busy = true;
      this.finishPlayerTurn(false);
    }

    /* =========================================================
       ABILITY 3: BISHOP — SNIPER
    ========================================================= */
    findReadyBishop() {
      if (this.sniperCooldown > 0) return null;
      if (this.selected) {
        const p = this.board[this.selected.r][this.selected.c];
        if (p && p.color === 'w' && p.type === 'b' && this.getSniperTargets(this.selected.r, this.selected.c).length > 0) {
          return { r: this.selected.r, c: this.selected.c, piece: p };
        }
      }
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const p = this.board[r][c];
          if (p && p.color === 'w' && p.type === 'b' && this.getSniperTargets(r, c).length > 0) {
            return { r, c, piece: p };
          }
        }
      }
      return null;
    }

    getSniperTargets(bishR, bishC) {
      const targets = [];
      const dirs = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
      for (const [dr, dc] of dirs) {
        let nr = bishR + dr;
        let nc = bishC + dc;
        while (inBounds(nr, nc)) {
          const occ = this.board[nr][nc];
          if (occ) {
            if (occ.color === 'b') {
              // If White is in check, sniping must either kill the King or resolve check
              const sim = cloneBoard(this.board);
              sim[nr][nc] = null;
              if (occ.type === 'k' || !isKingInCheck(sim, 'w')) {
                targets.push({ r: nr, c: nc, bishR, bishC, piece: occ });
              }
            }
            break; // blocked by first piece on diagonal
          }
          nr += dr;
          nc += dc;
        }
      }
      return targets;
    }

    activateSniperMode() {
      if (this.busy || this.gameOver || this.turn !== 'w' || this.standActive) return;
      const bishopInfo = this.findReadyBishop();
      if (!bishopInfo) return;
      const targets = this.getSniperTargets(bishopInfo.r, bishopInfo.c);
      if (targets.length === 0) return;

      this.selected = { r: bishopInfo.r, c: bishopInfo.c };
      this.legalMoves = [];
      this.abilityMode = 'sniper';
      this.abilityTargets = targets;
      this.renderBoard();
      this.renderSidePanel();
    }

    executeSniperShot(target) {
      this.busy = true;
      this.abilityMode = null;
      this.abilityTargets = [];
      this.sniperCooldown = 3;

      const { bishR, bishC, r: tr, c: tc, piece } = target;
      this.sound.play('sniper-shot');
      this.boardFX.spawnSniperShot(bishR, bishC, tr, tc);

      this.scheduleTimeout(() => {
        this.board[tr][tc] = null;
        this.capturedBlack.push(piece.type);
        this.boardFX.spawnDoomGib(tr, tc);
        this.addBloodTrail(tr, tc);
        this.castlingRights = syncCastlingRightsWithBoard(this.board, this.castlingRights);
        this.enPassantTarget = null;
        this.halfMoveClock = 0;
        this.moveHistory.push(`Bx${FILES[tc]}${8 - tr}`);
        this.selected = null;

        if (piece.type === 'k') {
          this.renderBoard();
          this.renderCaptured();
          this.renderMoveHistory();
          this.endGame('win', 'Уничтожение короля');
          return;
        }
        this.finishPlayerTurn(false);
      }, 220);
    }

    cancelTargetingMode() {
      this.abilityMode = null;
      this.abilityTargets = [];
      if (this.selected) {
        const p = this.board[this.selected.r][this.selected.c];
        if (p && p.color === 'w') {
          this.legalMoves = getLegalMoves(this.board, this.selected.r, this.selected.c, this.castlingRights, this.enPassantTarget);
        }
      }
      this.renderBoard();
      this.renderSidePanel();
    }

    /* =========================================================
       TCK CHECKMATE RESCUE PHONE
    ========================================================= */
    updateTckPhoneButton() {
      const canUse = this.isWhiteCheckmated && !this.tckUsed && !this.gameOver;
      this.tckPhoneBtn.disabled = !canUse;
      this.tckPhoneBtn.classList.toggle('mate-ready', canUse);
    }

    openTckDialer() {
      if (!this.isWhiteCheckmated || this.tckUsed || this.gameOver || this.busy) return;
      this.tckInput = [];
      this.renderTckLcd();
      this.tckModal.classList.remove('hidden');
    }

    pressTckDigit(ch) {
      if (this.tckInput.length >= 3) return;
      this.tckInput.push(ch);
      this.sound.play('move');
      this.renderTckLcd();
    }

    renderTckLcd() {
      const chars = [
        this.tckInput[0] || '_',
        this.tckInput[1] || '_',
        this.tckInput[2] || '_'
      ];
      this.tckLcdInput.textContent = chars.join(' ');
      this.tckCallBtn.disabled = !(this.tckInput.join('') === 'ТЦК');
    }

    executeTckRescue() {
      if (this.tckInput.join('') !== 'ТЦК' || this.tckUsed || !this.isWhiteCheckmated) return;
      this.tckUsed = true;
      this.busy = true;
      this.tckModal.classList.add('hidden');
      this.updateTckPhoneButton();

      this.sound.play('three-buttons');

      // Find checking pieces and pick up to 2 enemy non-King pieces
      const attackers = getAttackingSquares(this.board, 'w').filter(a => a.piece.type !== 'k');
      const targets = [];

      for (const a of attackers) {
        if (targets.length < 2) targets.push({ r: a.r, c: a.c, piece: a.piece });
      }

      if (targets.length < 2) {
        const wKing = findKing(this.board, 'w');
        const candidates = [];
        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 8; c++) {
            const p = this.board[r][c];
            if (!p || p.color !== 'b' || p.type === 'k') continue;
            if (targets.some(t => t.r === r && t.c === c)) continue;
            const dist = wKing ? Math.hypot(r - wKing.r, c - wKing.c) : 0;
            candidates.push({ r, c, piece: p, dist });
          }
        }
        candidates.sort((a, b) => (PIECE_STATS[b.piece.type].value - PIECE_STATS[a.piece.type].value) || (a.dist - b.dist));
        while (targets.length < 2 && candidates.length > 0) {
          targets.push(candidates.shift());
        }
      }

      if (targets.length === 0) {
        // Impossible to remove checking pieces
        this.busy = false;
        this.endGame('lose', 'Мат');
        return;
      }

      this.scheduleTimeout(() => {
        this.sound.play('tck-van');
        this.boardFX.playTckVanSequence(
          targets,
          target => {
            if (this.board[target.r][target.c]) {
              this.capturedBlack.push(target.piece.type);
              this.board[target.r][target.c] = null;
              this.boardFX.spawnDoomGib(target.r, target.c);
              this.addBloodTrail(target.r, target.c);
              this.renderBoard();
              this.renderCaptured();
            }
          },
          () => {
            this.castlingRights = syncCastlingRightsWithBoard(this.board, this.castlingRights);
            this.enPassantTarget = null;
            this.busy = false;

            // Re-evaluate checkmate / check / stalemate
            const legal = getAllLegalMoves(this.board, 'w', this.castlingRights, this.enPassantTarget);
            const stillInCheck = isKingInCheck(this.board, 'w');

            if (legal.length === 0) {
              if (stillInCheck) {
                this.endGame('lose', 'Мат');
              } else {
                this.endGame('draw', 'Пат');
              }
              return;
            }

            this.isWhiteCheckmated = false;
            this.turn = 'w';
            this.updateTckPhoneButton();
            this.updateStatusBadge();
            this.renderBoard();
            this.renderSidePanel();
          }
        );
      }, 360);
    }

    /* =========================================================
       SURRENDER («СДАТЬСЯ»)
    ========================================================= */
    handleSurrender() {
      if (this.gameOver || this.busy) return;
      this.busy = true;
      this.duel.abort();
      this.tckModal.classList.add('hidden');
      this.promoModal.classList.add('hidden');

      const wKing = findKing(this.board, 'w');
      if (wKing) {
        this.surrenderPistolPos = { r: wKing.r, c: wKing.c };
        this.renderBoard();
      }

      this.showCallout('gg, тима раков', 1200);

      this.scheduleTimeout(() => {
        this.sound.play('gunshot');
        if (wKing) {
          this.surrenderPistolPos = null;
          this.board[wKing.r][wKing.c] = null;
          this.capturedWhite.push('k');
          this.boardFX.spawnDoomGib(wKing.r, wKing.c);
          this.addBloodTrail(wKing.r, wKing.c);
          this.renderBoard();
          this.renderCaptured();
        }
        this.scheduleTimeout(() => {
          this.endGame('lose', 'Сдача');
        }, 650);
      }, 650);
    }

    /* =========================================================
       ENDGAME
    ========================================================= */
    endGame(result, reason) {
      this.gameOver = true;
      this.busy = false;
      this.standActive = null;
      this.abilityMode = null;
      this.sound.setTimeStopMuted(false);
      this.sound.setBgmMode('none');
      this.boardStage.classList.remove('time-stop');
      this.updateTckPhoneButton();
      this.updateStatusBadge();

      if (result === 'win') {
        this.endgameIcon.textContent = '♔';
        this.endgameTitle.textContent = 'Победа';
      } else if (result === 'lose') {
        this.endgameIcon.textContent = '♚';
        this.endgameTitle.textContent = 'Поражение';
      } else {
        this.endgameIcon.textContent = '½';
        this.endgameTitle.textContent = 'Ничья';
      }
      this.endgameReason.textContent = reason;
      this.endgameOverlay.classList.remove('hidden');
    }

    /* =========================================================
       UI RENDERING
    ========================================================= */
    renderBoard() {
      const frag = document.createDocumentFragment();
      const whiteInCheck = isKingInCheck(this.board, 'w');
      const blackInCheck = !this.standActive && isKingInCheck(this.board, 'b');

      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const sq = document.createElement('div');
          sq.className = `square ${(r + c) % 2 === 0 ? 'light' : 'dark'}`;
          sq.dataset.r = String(r);
          sq.dataset.c = String(c);

          if (this.lastMove && ((this.lastMove.fromR === r && this.lastMove.fromC === c) || (this.lastMove.toR === r && this.lastMove.toC === c))) {
            sq.classList.add('last-move');
          }
          if (this.selected && this.selected.r === r && this.selected.c === c) {
            sq.classList.add('selected');
          }

          const piece = this.board[r][c];
          if (piece && piece.type === 'k') {
            if ((piece.color === 'w' && whiteInCheck) || (piece.color === 'b' && blackInCheck)) {
              sq.classList.add('in-check');
            }
          }

          // Coordinates on border squares
          if (c === 0) {
            const rankSpan = document.createElement('span');
            rankSpan.className = 'coord-rank';
            rankSpan.textContent = String(8 - r);
            sq.appendChild(rankSpan);
          }
          if (r === 7) {
            const fileSpan = document.createElement('span');
            fileSpan.className = 'coord-file';
            fileSpan.textContent = FILES[c];
            sq.appendChild(fileSpan);
          }

          // Permanent blood trail
          if (this.bloodSquares[r][c] > 0) {
            const bloodWrap = document.createElement('div');
            bloodWrap.innerHTML = getBloodSVG(this.bloodSquares[r][c]);
            sq.appendChild(bloodWrap.firstElementChild);
          }

          // Stand aura behind active Stand Knight
          if (this.standActive && this.standActive.r === r && this.standActive.c === c) {
            const aura = document.createElement('div');
            aura.className = 'stand-aura';
            aura.innerHTML = getStandSVG();
            sq.appendChild(aura);
          }

          // Piece rendering (hide enemy pieces during JoJo Stand time stop!)
          const hiddenByStand = Boolean(this.standActive && piece && piece.color === 'b');
          if (piece && !hiddenByStand) {
            const wrap = document.createElement('div');
            wrap.className = 'piece-wrap';
            wrap.innerHTML = getPieceSVG(piece.color, piece.type);

            const hpPct = Math.max(0, Math.min(100, (piece.hp / piece.maxHp) * 100));
            const hpBar = document.createElement('div');
            hpBar.className = 'piece-hp-bar';
            const hpFill = document.createElement('div');
            hpFill.className = 'piece-hp-fill' + (hpPct <= 35 ? ' low' : hpPct <= 65 ? ' mid' : '');
            hpFill.style.width = `${hpPct}%`;
            hpBar.appendChild(hpFill);
            wrap.appendChild(hpBar);

            sq.appendChild(wrap);
          }

          // Surrender King pistol
          if (this.surrenderPistolPos && this.surrenderPistolPos.r === r && this.surrenderPistolPos.c === c) {
            const pistolWrap = document.createElement('div');
            pistolWrap.innerHTML = getPistolSVG();
            sq.appendChild(pistolWrap.firstElementChild);
          }

          // Normal legal move indicators (green dots & green capture rings)
          const legalMatch = this.legalMoves.find(m => m.toR === r && m.toC === c);
          if (legalMatch) {
            if (legalMatch.isCapture) {
              const ring = document.createElement('div');
              ring.className = 'capture-ring';
              sq.appendChild(ring);
            } else {
              const dot = document.createElement('div');
              dot.className = 'move-dot';
              sq.appendChild(dot);
            }
          }

          // Ability target overlays
          if (this.abilityMode === 'atrain') {
            if (this.abilityTargets.some(t => t.r === r && t.c === c)) {
              const dot = document.createElement('div');
              dot.className = 'move-dot';
              sq.appendChild(dot);
            }
          } else if (this.abilityMode === 'sniper') {
            if (this.abilityTargets.some(t => t.r === r && t.c === c)) {
              const ret = document.createElement('div');
              ret.className = 'sniper-reticle';
              sq.appendChild(ret);
            }
          }

          sq.addEventListener('click', () => this.onSquareClick(r, c));
          frag.appendChild(sq);
        }
      }

      this.chessboardEl.innerHTML = '';
      this.chessboardEl.appendChild(frag);
    }

    renderSidePanel() {
      // Selected piece info
      if (this.selected && this.board[this.selected.r][this.selected.c]) {
        const p = this.board[this.selected.r][this.selected.c];
        if (this.standActive && p.color === 'b') {
          this.selectedPieceInfoEl.className = 'selected-piece-empty';
          this.selectedPieceInfoEl.textContent = 'Нет выбранной фигуры';
        } else {
          const stats = PIECE_STATS[p.type];
          this.selectedPieceInfoEl.className = 'selected-piece-detail';
          this.selectedPieceInfoEl.innerHTML = `
            ${getPieceSVG(p.color, p.type)}
            <div class="selected-piece-stats">
              <strong>${stats.name} (${p.color === 'w' ? 'Белые' : 'Чёрные'})</strong>
              <div>HP: ${Math.ceil(p.hp)} / ${p.maxHp}</div>
              <div>Урон: ${stats.damage}</div>
            </div>
          `;
        }
      } else {
        this.selectedPieceInfoEl.className = 'selected-piece-empty';
        this.selectedPieceInfoEl.textContent = 'Нет выбранной фигуры';
      }

      // Ability buttons & cooldown badges
      const playerTurnReady = !this.busy && !this.gameOver && !this.isWhiteCheckmated && this.turn === 'w' && !this.standActive;

      // A-Train
      const readyRook = this.findReadyRook();
      const anyWhiteRook = this.findAnyPiece('w', 'r');
      if (readyRook) {
        this.cdATrainEl.textContent = 'Готово';
        this.cdATrainEl.className = 'cd-badge ready';
        this.btnATrain.disabled = !playerTurnReady || this.getATrainDestinations(readyRook.r, readyRook.c).length === 0;
      } else if (anyWhiteRook) {
        this.cdATrainEl.textContent = `КД: ${anyWhiteRook.piece.aTrainCooldown}`;
        this.cdATrainEl.className = 'cd-badge';
        this.btnATrain.disabled = true;
      } else {
        this.cdATrainEl.textContent = 'Нет фигуры';
        this.cdATrainEl.className = 'cd-badge';
        this.btnATrain.disabled = true;
      }

      // JoJo Stand
      const readyKnight = this.findReadyKnight();
      if (this.standActive) {
        this.cdStandEl.textContent = 'Активно';
        this.cdStandEl.className = 'cd-badge active';
        this.btnStand.disabled = true;
      } else if (this.standCooldown > 0) {
        this.cdStandEl.textContent = `КД: ${this.standCooldown}`;
        this.cdStandEl.className = 'cd-badge';
        this.btnStand.disabled = true;
      } else if (readyKnight) {
        this.cdStandEl.textContent = 'Готово';
        this.cdStandEl.className = 'cd-badge ready';
        this.btnStand.disabled = !playerTurnReady || !this.canKnightUseStand(readyKnight.r, readyKnight.c);
      } else {
        this.cdStandEl.textContent = 'Нет фигуры';
        this.cdStandEl.className = 'cd-badge';
        this.btnStand.disabled = true;
      }

      // Bishop Sniper
      const readyBishop = this.findReadyBishop();
      const anyWhiteBishop = this.findAnyPiece('w', 'b');
      if (this.sniperCooldown > 0) {
        this.cdSniperEl.textContent = `КД: ${this.sniperCooldown}`;
        this.cdSniperEl.className = 'cd-badge';
        this.btnSniper.disabled = true;
      } else if (anyWhiteBishop) {
        this.cdSniperEl.textContent = 'Готово';
        this.cdSniperEl.className = 'cd-badge ready';
        this.btnSniper.disabled = !playerTurnReady || !readyBishop;
      } else {
        this.cdSniperEl.textContent = 'Нет фигуры';
        this.cdSniperEl.className = 'cd-badge';
        this.btnSniper.disabled = true;
      }

      // Active targeting mode bar
      if (this.abilityMode === 'atrain') {
        this.activeModeLabel.textContent = 'Выбор клетки рывка A-Train';
        this.activeModeBar.classList.remove('hidden');
      } else if (this.abilityMode === 'sniper') {
        this.activeModeLabel.textContent = 'Выбор цели Снайпера';
        this.activeModeBar.classList.remove('hidden');
      } else {
        this.activeModeBar.classList.add('hidden');
      }
    }

    findAnyPiece(color, type) {
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const p = this.board[r][c];
          if (p && p.color === color && p.type === type) return { r, c, piece: p };
        }
      }
      return null;
    }

    renderCaptured() {
      this.whiteCapturedEl.innerHTML = this.capturedBlack.map(t => PIECE_SYMBOLS.b[t]).join(' ');
      this.blackCapturedEl.innerHTML = this.capturedWhite.map(t => PIECE_SYMBOLS.w[t]).join(' ');
    }

    renderMoveHistory() {
      this.moveHistoryEl.innerHTML = '';
      for (let i = 0; i < this.moveHistory.length; i += 2) {
        const li = document.createElement('li');
        const wMove = this.moveHistory[i] || '';
        const bMove = this.moveHistory[i + 1] || '';
        li.textContent = bMove ? `${wMove}   ${bMove}` : wMove;
        this.moveHistoryEl.appendChild(li);
      }
      this.moveHistoryEl.scrollTop = this.moveHistoryEl.scrollHeight;
    }

    updateStatusBadge() {
      this.statusBadge.className = 'status-badge';
      if (this.gameOver) {
        this.statusBadge.textContent = 'Партия завершена';
        return;
      }
      if (this.standActive) {
        this.statusBadge.classList.add('time-stop-badge');
        this.statusBadge.textContent = 'Остановка времени — выберите клетку';
        return;
      }
      if (this.isWhiteCheckmated) {
        this.statusBadge.classList.add('in-check');
        this.statusBadge.textContent = 'Мат';
        return;
      }
      if (isKingInCheck(this.board, this.turn)) {
        this.statusBadge.classList.add('in-check');
        this.statusBadge.textContent = this.turn === 'w' ? 'Ход белых — Шах' : 'Ход чёрных — Шах';
        return;
      }
      this.statusBadge.textContent = this.turn === 'w' ? 'Ход белых' : 'Ход чёрных — бот думает…';
    }
  }

  /* =========================================================
     BOOT
  ========================================================= */
  window.addEventListener('DOMContentLoaded', () => {
    window.__memeChess = new MemeChessGame();
  });
})();
