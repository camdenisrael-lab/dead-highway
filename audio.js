// Multi-channel Web Audio Synthesizer & Mixer for Dead Highway
// Channels: master, weapons, music, zombies, footsteps, damage
(function () {
  "use strict";

  const SETTINGS_KEY = "dead_highway_audio_settings_v2";

  const DEFAULT_VOLUMES = {
    master: 0.85,
    weapons: 0.85,
    music: 0.55,
    zombies: 0.8,
    footsteps: 0.55,
    damage: 0.9,
  };

  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.muted = false;
      this.volumes = this._loadVolumes();

      // Audio buses
      this.masterGain = null;
      this.compressor = null;
      this.analyser = null;
      this.analyserData = null;
      this.buses = {};

      // Throttles
      this.lastShotAt = -1;
      this.lastZombieHitAt = -1;
      this.lastBlockadeHitAt = -1;
      this.lastGroanAt = -10;
      this.lastStepAt = -1;

      // Music sequencer state
      this.musicInterval = null;
      this.musicPlaying = false;
      this.bossMode = false;
      this.musicStep = 0;

      // Cached noise buffer
      this.sharedNoise = null;

      // iOS Safari / Standalone Home Screen PWA unlock helpers
      this.silentAudioEl = null;
      this.iosUnlocked = false;
      this.lastUnlockCheckTime = 0;
      this.lastCtxTimeAtUnlock = 0;
    }

    _configureAudioSession() {
      try {
        if (navigator.audioSession && navigator.audioSession.type !== "playback") {
          navigator.audioSession.type = "playback";
        }
      } catch (_) {}
    }

    _kickSilentHtmlAudio() {
      try {
        if (!this.silentAudioEl) {
          const el = document.createElement("audio");
          el.setAttribute("playsinline", "");
          el.setAttribute("webkit-playsinline", "");
          el.preload = "auto";
          el.volume = 0.01;
          // 44-byte valid silent PCM WAV to wake iOS CoreAudio in standalone PWA & silent-switch mode
          el.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
          this.silentAudioEl = el;
        }
        const p = this.silentAudioEl.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch (_) {}
    }

    _playSilentWebAudioPulse() {
      if (!this.ctx) return;
      try {
        const buf = this.ctx.createBuffer(1, 1, this.ctx.sampleRate || 22050);
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        src.connect(this.ctx.destination);
        src.start(0);
      } catch (_) {}
    }

    _loadVolumes() {
      try {
        const raw = localStorage.getItem(SETTINGS_KEY);
        if (raw) {
          return Object.assign({}, DEFAULT_VOLUMES, JSON.parse(raw));
        }
      } catch (_) {}
      return Object.assign({}, DEFAULT_VOLUMES);
    }

    _saveVolumes() {
      try {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.volumes));
      } catch (_) {}
    }

    _resetThrottles() {
      this.lastShotAt = -10;
      this.lastZombieHitAt = -10;
      this.lastBlockadeHitAt = -10;
      this.lastGroanAt = -10;
      this.lastStepAt = -10;
    }

    init() {
      this._configureAudioSession();

      // If previous context was closed, recreate it cleanly
      if (this.ctx && this.ctx.state === "closed") {
        this.ctx = null;
      }

      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return false;
        this.ctx = new AudioCtx();
        this._resetThrottles();

        // Master compressor/limiter -> makeup gain -> master gain -> analyser -> speakers
        this.compressor = this.ctx.createDynamicsCompressor();
        this.compressor.threshold.setValueAtTime(-10, this.ctx.currentTime);
        this.compressor.knee.setValueAtTime(12, this.ctx.currentTime);
        this.compressor.ratio.setValueAtTime(8, this.ctx.currentTime);
        this.compressor.attack.setValueAtTime(0.003, this.ctx.currentTime);
        this.compressor.release.setValueAtTime(0.12, this.ctx.currentTime);

        this.makeupGain = this.ctx.createGain();
        this.makeupGain.gain.setValueAtTime(2.4, this.ctx.currentTime);

        this.masterGain = this.ctx.createGain();
        this.analyser = this.ctx.createAnalyser();
        this.analyser.fftSize = 128;
        this.analyserData = new Uint8Array(this.analyser.frequencyBinCount);

        this.compressor.connect(this.makeupGain);
        this.makeupGain.connect(this.masterGain);
        this.masterGain.connect(this.analyser);
        this.analyser.connect(this.ctx.destination);

        // Create category buses with immediate initial gain values (never stuck at 0 on suspended iOS ctx)
        for (const ch of ["weapons", "music", "zombies", "footsteps", "damage"]) {
          const g = this.ctx.createGain();
          const initVal = this.volumes[ch] !== undefined ? this.volumes[ch] : 0.8;
          g.gain.setValueAtTime(initVal, this.ctx.currentTime);
          g.connect(this.compressor);
          this.buses[ch] = g;
        }
        const initMaster = this.muted ? 0 : this.volumes.master;
        this.masterGain.gain.setValueAtTime(initMaster, this.ctx.currentTime);

        // Prebuild 1.2s white noise buffer
        const len = Math.floor(this.ctx.sampleRate * 1.2);
        this.sharedNoise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const data = this.sharedNoise.getChannelData(0);
        for (let i = 0; i < len; i++) {
          data[i] = Math.random() * 2 - 1;
        }

        // Automatically recover when iOS transitions out of 'interrupted' / 'suspended'
        this.ctx.onstatechange = () => {
          if (this.ctx && this.ctx.state === "running") {
            this.iosUnlocked = true;
            this.applyVolumes();
          }
        };
      }

      // Handle BOTH 'suspended' and iOS-specific 'interrupted' state
      if (this.ctx.state !== "running") {
        this.ctx.resume().catch(() => {});
      }
      return true;
    }

    // Called inside trusted user gestures (touchend, click, touchstart, keydown)
    unlock(isStrongGesture) {
      this._configureAudioSession();
      const nowMs = Date.now();

      // Detect iOS standalone PWA "zombie AudioContext" (stuck suspended/interrupted or clock frozen at 0)
      if (
        isStrongGesture &&
        this.ctx &&
        this.lastUnlockCheckTime > 0 &&
        nowMs - this.lastUnlockCheckTime > 450 &&
        (this.ctx.state !== "running" ||
          (this.ctx.currentTime === 0 && this.lastCtxTimeAtUnlock === 0))
      ) {
        this.forceReset();
        return true;
      }

      // On iOS, wait for a trusted gesture (touchend/click/keydown) to construct the AudioContext
      if (!this.ctx && !isStrongGesture) {
        return false;
      }

      const ok = this.init();
      if (!ok || !this.ctx) return false;

      if (!this.iosUnlocked || this.ctx.state !== "running") {
        this._kickSilentHtmlAudio();
        this._playSilentWebAudioPulse();
        this.ctx
          .resume()
          .then(() => {
            this.iosUnlocked = true;
            this.applyVolumes();
          })
          .catch(() => {});
      }

      this.lastUnlockCheckTime = nowMs;
      this.lastCtxTimeAtUnlock = this.ctx.currentTime;
      return true;
    }

    resumeIfNeeded() {
      if (!this.ctx) return;
      this._configureAudioSession();
      if (this.ctx.state !== "running") {
        this.ctx.resume().catch(() => {});
      }
    }

    forceReset() {
      const wasPlayingMusic = this.musicPlaying;
      const wasBoss = this.bossMode;
      if (this.ctx) {
        try {
          this.ctx.onstatechange = null;
          this.ctx.close();
        } catch (_) {}
      }
      this.ctx = null;
      this.masterGain = null;
      this.compressor = null;
      this.analyser = null;
      this.buses = {};
      this.iosUnlocked = false;
      this.lastUnlockCheckTime = 0;
      this.lastCtxTimeAtUnlock = 0;
      this._resetThrottles();

      this.init();
      this._kickSilentHtmlAudio();
      this._playSilentWebAudioPulse();
      if (this.ctx && this.ctx.state !== "running") {
        this.ctx.resume().catch(() => {});
      }
      if (wasPlayingMusic) {
        this.startMusic();
        this.setBossMode(wasBoss);
      }
    }

    applyVolumes() {
      if (!this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const masterVal = this.muted ? 0 : this.volumes.master;
      this.masterGain.gain.setTargetAtTime(masterVal, now, 0.015);
      for (const ch of Object.keys(this.buses)) {
        const val = this.volumes[ch] !== undefined ? this.volumes[ch] : 0.8;
        this.buses[ch].gain.setTargetAtTime(val, now, 0.015);
      }
    }

    setVolume(channel, value01) {
      const clamped = Math.max(0, Math.min(1, Number(value01) || 0));
      this.volumes[channel] = clamped;
      this._saveVolumes();
      this.applyVolumes();
    }

    getVolumes() {
      return Object.assign({}, this.volumes);
    }

    toggleMute() {
      this.muted = !this.muted;
      this.applyVolumes();
      return this.muted;
    }

    getStatus() {
      if (!this.ctx) return { state: "not-started", sampleRate: 0, level: 0 };
      let level = 0;
      if (this.analyser && this.analyserData) {
        this.analyser.getByteTimeDomainData(this.analyserData);
        let maxDev = 0;
        for (let i = 0; i < this.analyserData.length; i++) {
          const dev = Math.abs(this.analyserData[i] - 128);
          if (dev > maxDev) maxDev = dev;
        }
        level = Math.min(1, maxDev / 64);
      }
      return {
        state: this.ctx.state,
        sampleRate: this.ctx.sampleRate,
        currentTime: this.ctx.currentTime,
        level,
        muted: this.muted,
      };
    }

    _ready() {
      if (this.muted) return false;
      // Never lazily construct AudioContext outside a user gesture, and never flood
      // a suspended/interrupted iOS WebKit context with queued nodes at t=0!
      if (!this.ctx || this.ctx.state === "closed") return false;
      if (this.ctx.state !== "running") {
        this.ctx.resume().catch(() => {});
        return false;
      }
      return true;
    }

    _makeNoise(durationSec, offsetSec) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.sharedNoise;
      const maxOffset = Math.max(0, 1.15 - durationSec);
      const startOffset = offsetSec !== undefined ? offsetSec : Math.random() * maxOffset;
      return { src, startOffset };
    }

    // ==================== BACKGROUND APOCALYPSE MUSIC ====================
    startMusic() {
      this.init();
      this.musicPlaying = true;
      if (this.musicInterval) return;

      this.musicStep = 0;
      // 16th-note step at ~128 BPM (boss bumps urgency via denser bass/lead)
      const stepMs = 117;
      this.musicInterval = window.setInterval(() => {
        if (!this.musicPlaying || !this._ready()) return;
        this._playMusicStep(this.musicStep);
        this.musicStep = (this.musicStep + 1) % 32;
      }, stepMs);
    }

    stopMusic() {
      this.musicPlaying = false;
      if (this.musicInterval) {
        clearInterval(this.musicInterval);
        this.musicInterval = null;
      }
    }

    setBossMode(active) {
      this.bossMode = Boolean(active);
    }

    _playMusicStep(step) {
      const now = this.ctx.currentTime + 0.01;
      const bus = this.buses.music;
      if (!bus || this.volumes.music <= 0.001) return;

      // D-minor / Phrygian dark highway bassline (Hz)
      const normalBass = [
        73.42, 0, 73.42, 0, 73.42, 0, 87.31, 0,
        65.41, 0, 65.41, 0, 82.41, 0, 77.78, 0,
        73.42, 0, 73.42, 0, 98.0, 0, 87.31, 0,
        58.27, 0, 65.41, 0, 73.42, 0, 69.3, 0,
      ];
      const bossBass = [
        73.42, 73.42, 0, 73.42, 77.78, 0, 73.42, 0,
        65.41, 65.41, 0, 65.41, 87.31, 0, 77.78, 0,
        73.42, 73.42, 0, 98.0, 92.5, 0, 87.31, 0,
        58.27, 58.27, 65.41, 0, 77.78, 73.42, 69.3, 0,
      ];

      const bassFreq = this.bossMode ? bossBass[step] : normalBass[step];
      if (bassFreq > 0) {
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(bassFreq, now);
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(this.bossMode ? 520 : 360, now);
        filter.frequency.exponentialRampToValueAtTime(140, now + 0.14);

        gain.gain.setValueAtTime(0.42, now);
        gain.gain.setValueAtTime(0.32, now + 0.06);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.16);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(bus);
        osc.start(now);
        osc.stop(now + 0.17);
      }

      // Driving industrial kick drum on beats
      if (step % 4 === 0 || (this.bossMode && step % 8 === 6)) {
        const kick = this.ctx.createOscillator();
        const kGain = this.ctx.createGain();
        kick.type = "sine";
        kick.frequency.setValueAtTime(135, now);
        kick.frequency.exponentialRampToValueAtTime(36, now + 0.11);
        kGain.gain.setValueAtTime(0.55, now);
        kGain.gain.linearRampToValueAtTime(0.001, now + 0.13);
        kick.connect(kGain);
        kGain.connect(bus);
        kick.start(now);
        kick.stop(now + 0.14);
      }

      // Crisp snare / metallic clap on backbeats
      if (step % 8 === 4) {
        const { src, startOffset } = this._makeNoise(0.11);
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(1400, now);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
        src.connect(filter);
        filter.connect(gain);
        gain.connect(bus);
        src.start(now, startOffset, 0.12);
      }

      // Subtle hi-hat tick
      if (step % 2 === 1) {
        const { src, startOffset } = this._makeNoise(0.03);
        const hp = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();
        hp.type = "highpass";
        hp.frequency.setValueAtTime(6500, now);
        gain.gain.setValueAtTime(0.055, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
        src.connect(hp);
        hp.connect(gain);
        gain.connect(bus);
        src.start(now, startOffset, 0.035);
      }

      // Haunting synth lead pulse every half-bar
      const arpNotes = [293.66, 349.23, 329.63, 261.63, 293.66, 440.0, 392.0, 311.13];
      if (step % 4 === 2 || (this.bossMode && step % 4 === 0)) {
        const note = arpNotes[Math.floor(step / 4) % arpNotes.length];
        const lead = this.ctx.createOscillator();
        const lFilter = this.ctx.createBiquadFilter();
        const lGain = this.ctx.createGain();
        lead.type = this.bossMode ? "square" : "triangle";
        lead.frequency.setValueAtTime(this.bossMode ? note * 0.5 : note, now);
        lFilter.type = "lowpass";
        lFilter.frequency.setValueAtTime(1100, now);
        lGain.gain.setValueAtTime(this.bossMode ? 0.24 : 0.19, now);
        lGain.gain.linearRampToValueAtTime(0.001, now + 0.2);
        lead.connect(lFilter);
        lFilter.connect(lGain);
        lGain.connect(bus);
        lead.start(now);
        lead.stop(now + 0.2);
      }
    }

    // ==================== WEAPON AUDIO ====================
    playShot(weaponTier) {
      if (!this._ready()) return;
      const now = this.ctx.currentTime;
      if (now - this.lastShotAt < 0.045) return;
      this.lastShotAt = now;

      const bus = this.buses.weapons;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const { src: noise, startOffset } = this._makeNoise(0.14);
      const noiseFilter = this.ctx.createBiquadFilter();
      const noiseGain = this.ctx.createGain();
      noiseFilter.type = "bandpass";

      if (weaponTier === 0) {
        // 9mm Pistol crisp punch
        osc.type = "triangle";
        osc.frequency.setValueAtTime(280, now);
        osc.frequency.exponentialRampToValueAtTime(60, now + 0.075);
        gain.gain.setValueAtTime(0.32, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

        noiseFilter.frequency.setValueAtTime(1750, now);
        noiseGain.gain.setValueAtTime(0.28, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
      } else if (weaponTier === 1) {
        // SMG sharp rapid crack
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(340, now);
        osc.frequency.exponentialRampToValueAtTime(85, now + 0.055);
        gain.gain.setValueAtTime(0.24, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

        noiseFilter.frequency.setValueAtTime(2300, now);
        noiseGain.gain.setValueAtTime(0.23, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      } else if (weaponTier === 2) {
        // Riot Shotgun deep boom
        osc.type = "sine";
        osc.frequency.setValueAtTime(165, now);
        osc.frequency.exponentialRampToValueAtTime(34, now + 0.16);
        gain.gain.setValueAtTime(0.55, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);

        noiseFilter.frequency.setValueAtTime(920, now);
        noiseGain.gain.setValueAtTime(0.46, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      } else if (weaponTier === 3) {
        // Assault Rifle metallic bark
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(52, now + 0.09);
        gain.gain.setValueAtTime(0.34, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);

        noiseFilter.frequency.setValueAtTime(1500, now);
        noiseGain.gain.setValueAtTime(0.32, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      } else if (weaponTier === 4) {
        // Minigun heavy brrrt
        osc.type = "square";
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.exponentialRampToValueAtTime(64, now + 0.048);
        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

        noiseFilter.frequency.setValueAtTime(1950, now);
        noiseGain.gain.setValueAtTime(0.24, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      } else {
        // Rail-Shredder high-energy crack
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(580, now);
        osc.frequency.exponentialRampToValueAtTime(75, now + 0.13);
        gain.gain.setValueAtTime(0.36, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.135);

        noiseFilter.frequency.setValueAtTime(3000, now);
        noiseGain.gain.setValueAtTime(0.26, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
      }

      osc.connect(gain);
      gain.connect(bus);
      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(bus);

      osc.start(now);
      osc.stop(now + 0.18);
      noise.start(now, startOffset, 0.15);
    }

    playRocketLaunch() {
      if (!this._ready()) return;
      const now = this.ctx.currentTime;
      const bus = this.buses.weapons;

      // Pressurized ignition whoosh
      const { src, startOffset } = this._makeNoise(0.42);
      const bp = this.ctx.createBiquadFilter();
      const nGain = this.ctx.createGain();
      bp.type = "bandpass";
      bp.Q.setValueAtTime(1.6, now);
      bp.frequency.setValueAtTime(520, now);
      bp.frequency.exponentialRampToValueAtTime(2200, now + 0.16);
      bp.frequency.exponentialRampToValueAtTime(680, now + 0.4);

      nGain.gain.setValueAtTime(0.01, now);
      nGain.gain.linearRampToValueAtTime(0.55, now + 0.05);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.41);

      src.connect(bp);
      bp.connect(nGain);
      nGain.connect(bus);
      src.start(now, startOffset, 0.42);

      // Tube launch thump
      const osc = this.ctx.createOscillator();
      const oGain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.22);
      oGain.gain.setValueAtTime(0.48, now);
      oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(oGain);
      oGain.connect(bus);
      osc.start(now);
      osc.stop(now + 0.25);
    }

    playRocketExplosion() {
      if (!this._ready()) return;
      const now = this.ctx.currentTime;
      const bus = this.buses.weapons;

      // Deep sub-bass detonation shockwave
      const sub = this.ctx.createOscillator();
      const subGain = this.ctx.createGain();
      sub.type = "sine";
      sub.frequency.setValueAtTime(115, now);
      sub.frequency.exponentialRampToValueAtTime(24, now + 0.55);
      subGain.gain.setValueAtTime(0.85, now);
      subGain.gain.setValueAtTime(0.65, now + 0.1);
      subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
      sub.connect(subGain);
      subGain.connect(bus);
      sub.start(now);
      sub.stop(now + 0.6);

      // Roaring fiery explosion noise
      const { src, startOffset } = this._makeNoise(0.68);
      const lp = this.ctx.createBiquadFilter();
      const nGain = this.ctx.createGain();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(1600, now);
      lp.frequency.exponentialRampToValueAtTime(140, now + 0.64);
      nGain.gain.setValueAtTime(0.75, now);
      nGain.gain.setValueAtTime(0.5, now + 0.14);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.66);

      src.connect(lp);
      lp.connect(nGain);
      nGain.connect(bus);
      src.start(now, startOffset, 0.68);
    }

    playShieldHit() {
      if (!this._ready()) return;
      const now = this.ctx.currentTime;
      if (now - this.lastBlockadeHitAt < 0.045) return;
      this.lastBlockadeHitAt = now;

      const bus = this.buses.zombies;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(920 + Math.random() * 240, now);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.06);
      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
      osc.connect(gain);
      gain.connect(bus);
      osc.start(now);
      osc.stop(now + 0.07);
    }

    playAcidSpit() {
      if (!this._ready()) return;
      const now = this.ctx.currentTime;
      const bus = this.buses.zombies;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.16);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
      osc.connect(gain);
      gain.connect(bus);
      osc.start(now);
      osc.stop(now + 0.18);
    }

    playBossWarning() {
      if (!this._ready()) return;
      const now = this.ctx.currentTime;
      const bus = this.buses.damage;
      for (let i = 0; i < 3; i++) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const t = now + i * 0.18;
        osc.type = "square";
        osc.frequency.setValueAtTime(580, t);
        osc.frequency.linearRampToValueAtTime(760, t + 0.11);
        gain.gain.setValueAtTime(0.2, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
        osc.connect(gain);
        gain.connect(bus);
        osc.start(t);
        osc.stop(t + 0.13);
      }
    }

    playOverdrive() {
      if (!this._ready()) return;
      const now = this.ctx.currentTime;
      const bus = this.buses.damage;
      const chord = [440, 554.37, 659.25, 880];
      chord.forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const t = now + idx * 0.055;
        osc.type = "sawtooth";
        const lp = this.ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.setValueAtTime(2200, t);
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.22, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
        osc.connect(lp);
        lp.connect(gain);
        gain.connect(bus);
        osc.start(t);
        osc.stop(t + 0.36);
      });
    }

    playShieldActivate() {
      if (!this._ready()) return;
      const now = this.ctx.currentTime;
      const bus = this.buses.damage;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(660, now + 0.22);
      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
      osc.connect(gain);
      gain.connect(bus);
      osc.start(now);
      osc.stop(now + 0.28);
    }

    // ==================== LOW WALKING / FOOTSTEP SOUNDS ====================
    playFootstep(isStrafing) {
      if (!this._ready()) return;
      const now = this.ctx.currentTime;
      const minGap = isStrafing ? 0.21 : 0.31;
      if (now - this.lastStepAt < minGap) return;
      this.lastStepAt = now;

      const bus = this.buses.footsteps;
      // Low asphalt boot thud + subtle grit crunch
      const thud = this.ctx.createOscillator();
      const thudGain = this.ctx.createGain();
      thud.type = "sine";
      const baseF = 68 + Math.random() * 14;
      thud.frequency.setValueAtTime(baseF, now);
      thud.frequency.exponentialRampToValueAtTime(30, now + 0.07);
      thudGain.gain.setValueAtTime(isStrafing ? 0.24 : 0.17, now);
      thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);

      const { src, startOffset } = this._makeNoise(0.055);
      const lp = this.ctx.createBiquadFilter();
      const nGain = this.ctx.createGain();
      lp.type = "bandpass";
      lp.frequency.setValueAtTime(420 + Math.random() * 140, now);
      nGain.gain.setValueAtTime(isStrafing ? 0.14 : 0.09, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

      thud.connect(thudGain);
      thudGain.connect(bus);
      src.connect(lp);
      lp.connect(nGain);
      nGain.connect(bus);

      thud.start(now);
      thud.stop(now + 0.08);
      src.start(now, startOffset, 0.06);
    }

    // ==================== ZOMBIE & BLOCKADE SOUNDS ====================
    playZombieGroan(isBoss) {
      if (!this._ready()) return;
      const now = this.ctx.currentTime;
      if (!isBoss && now - this.lastGroanAt < 1.8) return;
      this.lastGroanAt = now;

      const bus = this.buses.zombies;
      const dur = isBoss ? 0.95 : 0.48;

      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc1.type = "sawtooth";
      osc2.type = "triangle";

      const startF = isBoss ? 68 : 112 + Math.random() * 32;
      osc1.frequency.setValueAtTime(startF, now);
      osc1.frequency.linearRampToValueAtTime(startF * 0.72, now + dur);

      osc2.frequency.setValueAtTime(startF * 1.04, now);
      osc2.frequency.linearRampToValueAtTime(startF * 0.66, now + dur);

      filter.type = "bandpass";
      filter.Q.setValueAtTime(isBoss ? 3.5 : 4.2, now);
      filter.frequency.setValueAtTime(isBoss ? 240 : 420, now);
      filter.frequency.linearRampToValueAtTime(isBoss ? 140 : 230, now + dur);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(isBoss ? 0.55 : 0.24, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(bus);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + dur + 0.03);
      osc2.stop(now + dur + 0.03);
    }

    playZombieDamage(isBoss) {
      if (!this._ready()) return;
      const now = this.ctx.currentTime;
      if (now - this.lastZombieHitAt < 0.05) return;
      this.lastZombieHitAt = now;

      const bus = this.buses.zombies;
      // Wet fleshy impact thud
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(isBoss ? 130 : 210 + Math.random() * 50, now);
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.055);
      gain.gain.setValueAtTime(isBoss ? 0.28 : 0.21, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

      const { src, startOffset } = this._makeNoise(0.045);
      const bp = this.ctx.createBiquadFilter();
      const ng = this.ctx.createGain();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(950, now);
      ng.gain.setValueAtTime(0.14, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

      osc.connect(gain);
      gain.connect(bus);
      src.connect(bp);
      bp.connect(ng);
      ng.connect(bus);

      osc.start(now);
      osc.stop(now + 0.065);
      src.start(now, startOffset, 0.05);
    }

    playZombieKill(isBoss) {
      if (!this._ready()) return;
      const now = this.ctx.currentTime;
      const bus = this.buses.zombies;

      if (isBoss) {
        // Massive boss death explosion + groan
        this.playBlockadeBreak();
        this.playZombieGroan(true);
        return;
      }

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(165, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.14);
      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

      const lp = this.ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(600, now);

      osc.connect(lp);
      lp.connect(gain);
      gain.connect(bus);
      osc.start(now);
      osc.stop(now + 0.16);
    }

    playBlockadeHit() {
      if (!this._ready()) return;
      const now = this.ctx.currentTime;
      if (now - this.lastBlockadeHitAt < 0.05) return;
      this.lastBlockadeHitAt = now;

      const bus = this.buses.zombies;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(260 + Math.random() * 80, now);
      osc.frequency.exponentialRampToValueAtTime(90, now + 0.045);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

      osc.connect(gain);
      gain.connect(bus);
      osc.start(now);
      osc.stop(now + 0.055);
    }

    playBlockadeBreak() {
      if (!this._ready()) return;
      const now = this.ctx.currentTime;
      const bus = this.buses.zombies;

      const { src, startOffset } = this._makeNoise(0.32);
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1100, now);
      filter.frequency.exponentialRampToValueAtTime(150, now + 0.3);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.45, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(bus);
      src.start(now, startOffset, 0.33);

      const thud = this.ctx.createOscillator();
      const thudGain = this.ctx.createGain();
      thud.type = "sine";
      thud.frequency.setValueAtTime(135, now);
      thud.frequency.exponentialRampToValueAtTime(32, now + 0.24);
      thudGain.gain.setValueAtTime(0.45, now);
      thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      thud.connect(thudGain);
      thudGain.connect(bus);
      thud.start(now);
      thud.stop(now + 0.26);
    }

    // ==================== UPGRADE & DAMAGE TAKEN SOUNDS ====================
    playUpgradeCollect() {
      if (!this._ready()) return;
      const now = this.ctx.currentTime;
      const bus = this.buses.damage;
      const notes = [440, 587.33, 880];
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "triangle";
        const t = now + idx * 0.055;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.28, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.17);
        osc.connect(gain);
        gain.connect(bus);
        osc.start(t);
        osc.stop(t + 0.18);
      });
    }

    playPlayerDamage(lostUpgrade) {
      if (!this._ready()) return;
      const now = this.ctx.currentTime;
      const bus = this.buses.damage;

      // Heavy crunch impact
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(155, now);
      osc.frequency.exponentialRampToValueAtTime(32, now + 0.32);
      gain.gain.setValueAtTime(0.55, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      osc.connect(gain);
      gain.connect(bus);
      osc.start(now);
      osc.stop(now + 0.35);

      const { src, startOffset } = this._makeNoise(0.2);
      const lp = this.ctx.createBiquadFilter();
      const ng = this.ctx.createGain();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(750, now);
      ng.gain.setValueAtTime(0.36, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      src.connect(lp);
      lp.connect(ng);
      ng.connect(bus);
      src.start(now, startOffset, 0.21);

      // Power-down klaxon when an entire upgrade category is wiped
      if (lostUpgrade) {
        const notes = [560, 390, 250, 145];
        notes.forEach((freq, idx) => {
          const o = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          o.type = "square";
          const t = now + 0.04 + idx * 0.075;
          o.frequency.setValueAtTime(freq, t);
          g.gain.setValueAtTime(0.22, t);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
          o.connect(g);
          g.connect(bus);
          o.start(t);
          o.stop(t + 0.12);
        });
      }
    }

    playWaveHorn(isBoss) {
      if (!this._ready()) return;
      const now = this.ctx.currentTime;
      const bus = this.buses.damage;

      const osc = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = "sawtooth";
      osc2.type = "sawtooth";
      const base = isBoss ? 82.41 : 110;
      const dur = isBoss ? 1.05 : 0.65;
      osc.frequency.setValueAtTime(base, now);
      osc.frequency.linearRampToValueAtTime(base * 0.88, now + dur);
      osc2.frequency.setValueAtTime(base * (isBoss ? 1.5 : 1.01), now);
      osc2.frequency.linearRampToValueAtTime(base * (isBoss ? 1.33 : 0.89), now + dur);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(isBoss ? 620 : 480, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(isBoss ? 0.36 : 0.28, now + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

      osc.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(bus);

      osc.start(now);
      osc2.start(now);
      osc.stop(now + dur + 0.04);
      osc2.stop(now + dur + 0.04);
    }

    playAirstrikeFlyover() {
      if (!this._ready()) return;
      const now = this.ctx.currentTime;
      const bus = this.buses.weapons;

      // 1. Screaming jet turbine Doppler pass (filtered broadband noise sweep)
      const { src: jetNoise, startOffset } = this._makeNoise(1.15);
      const bp = this.ctx.createBiquadFilter();
      const jGain = this.ctx.createGain();
      bp.type = "bandpass";
      bp.Q.setValueAtTime(2.6, now);
      bp.frequency.setValueAtTime(1900, now);
      bp.frequency.exponentialRampToValueAtTime(340, now + 1.15);
      jGain.gain.setValueAtTime(0.01, now);
      jGain.gain.linearRampToValueAtTime(0.55, now + 0.35);
      jGain.gain.exponentialRampToValueAtTime(0.001, now + 1.15);
      jetNoise.connect(bp);
      bp.connect(jGain);
      jGain.connect(bus);
      jetNoise.start(now, startOffset, 1.18);

      // 2. Iconic A-10 Warthog "BRRRRRRT!" low sawtooth rattle
      const brrt = this.ctx.createOscillator();
      const brrtLp = this.ctx.createBiquadFilter();
      const brrtGain = this.ctx.createGain();
      brrt.type = "sawtooth";
      brrt.frequency.setValueAtTime(72, now + 0.25);
      brrt.frequency.linearRampToValueAtTime(64, now + 0.85);
      brrtLp.type = "lowpass";
      brrtLp.frequency.setValueAtTime(520, now + 0.25);
      brrtGain.gain.setValueAtTime(0.001, now + 0.24);
      brrtGain.gain.linearRampToValueAtTime(0.45, now + 0.29);
      brrtGain.gain.setValueAtTime(0.42, now + 0.78);
      brrtGain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
      brrt.connect(brrtLp);
      brrtLp.connect(brrtGain);
      brrtGain.connect(bus);
      brrt.start(now + 0.24);
      brrt.stop(now + 0.92);
    }

    playBloaterBurst() {
      if (!this._ready()) return;
      const now = this.ctx.currentTime;
      if (this._lastBloaterAt && now - this._lastBloaterAt < 0.045) return;
      this._lastBloaterAt = now;
      const bus = this.buses.zombies;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(34, now + 0.32);
      gain.gain.setValueAtTime(0.58, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc.connect(gain);
      gain.connect(bus);
      osc.start(now);
      osc.stop(now + 0.36);

      const { src, startOffset } = this._makeNoise(0.28);
      const bp = this.ctx.createBiquadFilter();
      const ng = this.ctx.createGain();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(620, now);
      bp.frequency.exponentialRampToValueAtTime(180, now + 0.28);
      ng.gain.setValueAtTime(0.42, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      src.connect(bp);
      bp.connect(ng);
      ng.connect(bus);
      src.start(now, startOffset, 0.29);
    }

    playLeaperPounce() {
      if (!this._ready()) return;
      const now = this.ctx.currentTime;
      const bus = this.buses.zombies;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(680, now + 0.14);
      osc.frequency.exponentialRampToValueAtTime(190, now + 0.26);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.27);
      osc.connect(gain);
      gain.connect(bus);
      osc.start(now);
      osc.stop(now + 0.28);
    }

    playPerkSelect() {
      if (!this._ready()) return;
      const now = this.ctx.currentTime;
      const bus = this.buses.damage;
      const notes = [392.0, 493.88, 587.33, 783.99];
      notes.forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const t = now + idx * 0.06;
        osc.type = "triangle";
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.26, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
        osc.connect(gain);
        gain.connect(bus);
        osc.start(t);
        osc.stop(t + 0.36);
      });
    }

    playBadgeUnlock() {
      if (!this._ready()) return;
      const now = this.ctx.currentTime;
      const bus = this.buses.damage;
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const t = now + idx * 0.065;
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.24, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
        osc.connect(gain);
        gain.connect(bus);
        osc.start(t);
        osc.stop(t + 0.4);
      });
    }

    playTestChime() {
      if (this.ctx && (this.ctx.state !== "running" || this.ctx.currentTime === 0)) {
        this.forceReset();
      } else {
        this.unlock(true);
      }
      if (this.ctx && this.ctx.state !== "running") {
        this.ctx.resume().then(() => {
          this.playShot(2);
          setTimeout(() => this.playUpgradeCollect(), 180);
        }).catch(() => {});
      } else {
        this.playShot(2);
        setTimeout(() => this.playUpgradeCollect(), 180);
      }
    }
  }

  window.SoundEngine = SoundEngine;
})();
