// DEAD HIGHWAY — Apocalyptic Interstate 66 Zombie Survival
(function () {
  "use strict";

  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");

  // HUD elements
  const hudEl = document.getElementById("hud");
  const bossHudEl = document.getElementById("boss-hud");
  const bossNameEl = document.getElementById("boss-name");
  const bossHpTextEl = document.getElementById("boss-hp-text");
  const bossBarFillEl = document.getElementById("boss-bar-fill");

  const stackBarEl = document.getElementById("upgrade-stack-bar");
  const stackChipsEl = document.getElementById("stack-chips");
  const rocketWidgetEl = document.getElementById("rocket-widget");
  const rocketCountEl = document.getElementById("rocket-count");
  const rocketStatusEl = document.getElementById("rocket-status");
  const alertBannerEl = document.getElementById("alert-banner");

  const hpTextEl = document.getElementById("hp-text");
  const hpFillEl = document.getElementById("hp-bar-fill");
  const hpTrailEl = document.getElementById("hp-bar-trail");
  const hpTrackEl = document.querySelector(".health-bar-track");

  const statWeaponEl = document.getElementById("stat-weapon");
  const statSoldiersEl = document.getElementById("stat-soldiers");
  const statFirerateEl = document.getElementById("stat-firerate");
  const statDamageEl = document.getElementById("stat-damage");

  const hudDiffEl = document.getElementById("hud-diff");
  const hudTimeOfDayEl = document.getElementById("hud-timeofday");
  const hudWaveEl = document.getElementById("hud-wave");
  const hudDistanceEl = document.getElementById("hud-distance");
  const hudWeatherEl = document.getElementById("hud-weather");
  const sandboxPillEl = document.getElementById("sandbox-pill");
  const dailyPillEl = document.getElementById("daily-pill");
  const activePerksBarEl = document.getElementById("active-perks-bar");
  const overlayPerk = document.getElementById("overlay-perk");
  const perkChoicesGridEl = document.getElementById("perk-choices-grid");
  const badgesPickerGridEl = document.getElementById("badges-picker-grid");
  const badgesCountLabelEl = document.getElementById("badges-count-label");
  const hudScoreEl = document.getElementById("hud-score");
  const hudKillsEl = document.getElementById("hud-kills");
  const hudBestEl = document.getElementById("hud-best");
  const hudStreakEl = document.getElementById("hud-streak");
  const hudOverdriveLabelEl = document.getElementById("hud-overdrive-label");
  const hudOverdriveFillEl = document.getElementById("hud-overdrive-fill");
  const startBestBadgeEl = document.getElementById("start-best-badge");
  const startBestDiffEl = document.getElementById("start-best-diff");
  const startBestValEl = document.getElementById("start-best-val");
  const startPlayerPillEl = document.getElementById("start-player-pill");
  const startPlayerNameEl = document.getElementById("start-player-name");
  const overlayName = document.getElementById("overlay-name");
  const nameSetupForm = document.getElementById("name-setup-form");
  const nameSetupInput = document.getElementById("name-setup-input");
  const nameSetupError = document.getElementById("name-setup-error");
  const settingsNameInput = document.getElementById("settings-name-input");
  const btnSettingsNameSave = document.getElementById("btn-settings-name-save");
  const settingsNameSaved = document.getElementById("settings-name-saved");
  const settingsNameError = document.getElementById("settings-name-error");
  const lbDiffLabelEl = document.getElementById("lb-diff-label");
  const lbModeBadgeEl = document.getElementById("lb-mode-badge");
  const lbDailyNoteEl = document.getElementById("lb-daily-note");
  const lbListEl = document.getElementById("lb-list");
  const btnLbRefresh = document.getElementById("btn-lb-refresh");
  const overlayDaily = document.getElementById("overlay-daily");
  const dailyModalDateEl = document.getElementById("daily-modal-date");
  const dailyModalBestEl = document.getElementById("daily-modal-best");
  const dailyModalWaveEl = document.getElementById("daily-modal-wave");
  const btnDailyGo = document.getElementById("btn-daily-go");
  const btnDailyRanks = document.getElementById("btn-daily-ranks");
  const btnDailyBack = document.getElementById("btn-daily-back");
  const goBestLabelEl = document.getElementById("go-best-label");
  const goSandboxNoteEl = document.getElementById("go-sandbox-note");
  const overlayScores = document.getElementById("overlay-scores");
  const btnOpenScoresStart = document.getElementById("btn-open-scores-start");
  const btnOpenScoresPause = document.getElementById("btn-open-scores-pause");
  const btnScoresClose = document.getElementById("btn-scores-close");
  const scoreDiffCards = Array.from(document.querySelectorAll(".score-diff-card"));

  // Offscreen canvas for Night Mode darkness & dynamic tactical headlights
  const lightCanvas = document.createElement("canvas");
  const lightCtx = lightCanvas.getContext("2d");

  // Overlays & Settings views
  const overlayStart = document.getElementById("overlay-start");
  const overlayPause = document.getElementById("overlay-pause");
  const overlayGameOver = document.getElementById("overlay-gameover");
  const pauseMainView = document.getElementById("pause-main-view");
  const pauseSettingsView = document.getElementById("pause-settings-view");

  const goCauseEl = document.getElementById("gameover-cause");
  const goScoreEl = document.getElementById("go-score");
  const goBestEl = document.getElementById("go-best");
  const goKillsEl = document.getElementById("go-kills");
  const goWaveEl = document.getElementById("go-wave");
  const goBossesEl = document.getElementById("go-bosses");
  const goLostEl = document.getElementById("go-lost");

  // Buttons
  const btnStart = document.getElementById("btn-start");
  const btnStartDaily = document.getElementById("btn-start-daily");
  const btnOpenSettingsStart = document.getElementById("btn-open-settings-start");
  const btnOpenSettingsPause = document.getElementById("btn-open-settings-pause");
  const btnSettingsBack = document.getElementById("btn-settings-back");
  const btnTestAudio = document.getElementById("btn-test-audio");
  const audioStatusTextEl = document.getElementById("audio-status-text");
  const audioMeterFillEl = document.getElementById("audio-meter-fill");
  const btnResume = document.getElementById("btn-resume");
  const btnRestartPause = document.getElementById("btn-restart-pause");
  const btnMainMenuPause = document.getElementById("btn-main-menu-pause");
  const btnRestart = document.getElementById("btn-restart");
  const btnMainMenuGo = document.getElementById("btn-main-menu-go");
  const btnMute = document.getElementById("btn-mute");
  const btnPause = document.getElementById("btn-pause");
  const btnAdminHud = document.getElementById("btn-admin-hud");
  const diffButtons = Array.from(document.querySelectorAll(".diff-btn"));
  const controlButtons = Array.from(document.querySelectorAll(".ctrl-mode-btn"));
  const densityButtons = Array.from(document.querySelectorAll(".density-btn"));
  const deviceProfilePillEl = document.getElementById("device-profile-pill");
  const deviceDetectedTextEl = document.getElementById("device-detected-text");
  const controlsActivePillEl = document.getElementById("controls-active-pill");
  const startControlModeLabelEl = document.getElementById("start-control-mode-label");
  const startControlMoveHintEl = document.getElementById("start-control-move-hint");
  const btnStartControlsPreview = document.getElementById("btn-start-controls-preview");
  const settingsControlsSectionEl = document.getElementById("settings-controls-section");

  // Admin & Sandbox UI elements
  const adminLockBadgeEl = document.getElementById("admin-lock-badge");
  const adminLockedAreaEl = document.getElementById("admin-locked-area");
  const adminUnlockedAreaEl = document.getElementById("admin-unlocked-area");
  const btnAdminUnlockOpen = document.getElementById("btn-admin-unlock-open");
  const adminPasswordBoxEl = document.getElementById("admin-password-box");
  const adminPasswordInputEl = document.getElementById("admin-password-input");
  const btnAdminSubmit = document.getElementById("btn-admin-submit");
  const adminAuthMsgEl = document.getElementById("admin-auth-msg");
  const btnLaunchSandbox = document.getElementById("btn-launch-sandbox");
  const btnAdminLock = document.getElementById("btn-admin-lock");

  const adminPanelEl = document.getElementById("admin-panel");
  const btnAdminClose = document.getElementById("btn-admin-close");
  const admGodBtn = document.getElementById("adm-god");
  const admSandboxBtn = document.getElementById("adm-sandbox");
  const admFreezeSpawnsBtn = document.getElementById("adm-freeze-spawns");
  const admWeaponEl = document.getElementById("adm-weapon");
  const admSoldiersEl = document.getElementById("adm-soldiers");
  const admFirerateEl = document.getElementById("adm-firerate");
  const admDamageEl = document.getElementById("adm-damage");
  const admRocketsEl = document.getElementById("adm-rockets");
  const admHpEl = document.getElementById("adm-hp");
  const admApplyBtn = document.getElementById("adm-apply");
  const admSpawnBossBtn = document.getElementById("adm-spawn-boss");
  const admSpawnCrateBtn = document.getElementById("adm-spawn-crate");
  const admWeatherBtn = document.getElementById("adm-weather");
  const admDayNightBtn = document.getElementById("adm-daynight");
  const admSpawnBarrelsBtn = document.getElementById("adm-spawn-barrels");
  const admSpawnChoiceBtn = document.getElementById("adm-spawn-choice");
  const admAirstrikeBtn = document.getElementById("adm-airstrike");
  const admSpawnConvoyBtn = document.getElementById("adm-spawn-convoy");
  const admSpawnSemiBtn = document.getElementById("adm-spawn-semi");
  const admPerkDraftBtn = document.getElementById("adm-perk-draft");
  const admClearZombiesBtn = document.getElementById("adm-clear-zombies");

  // User Customizable HUD Editor elements
  const btnOpenHudEditor = document.getElementById("btn-open-hud-editor");
  const hudLayoutSummaryEl = document.getElementById("hud-layout-summary");
  const hudEditorDockEl = document.getElementById("hud-editor-dock");
  const btnHedFlip = document.getElementById("btn-hed-flip");
  const hedTabButtons = Array.from(document.querySelectorAll(".hed-tab-btn"));
  const hedRocketOptionsEl = document.getElementById("hed-rocket-options");
  const hedAlertsOptionsEl = document.getElementById("hed-alerts-options");
  const hedStyleButtons = Array.from(document.querySelectorAll(".hed-pill-btn"));
  const hedPresetButtons = Array.from(document.querySelectorAll(".hed-preset-btn"));
  const hedAlertModeButtons = Array.from(document.querySelectorAll(".hed-alert-mode-btn"));
  const hedToggleDmgBtn = document.getElementById("hed-toggle-dmg");
  const hedToggleFloatBtn = document.getElementById("hed-toggle-float");
  const hedSizeSlider = document.getElementById("hed-size-slider");
  const hedSizeValEl = document.getElementById("hed-size-val");
  const hedOpacitySlider = document.getElementById("hed-opacity-slider");
  const hedOpacityValEl = document.getElementById("hed-opacity-val");
  const hedToggleVisBtn = document.getElementById("hed-toggle-vis");
  const btnHedReset = document.getElementById("btn-hed-reset");
  const btnHedDone = document.getElementById("btn-hed-done");

  const ADMIN_PASSCODE = "3445";

  const sound = new window.SoundEngine();
  const leaderboard = new window.LeaderboardService();

  const STORAGE_BEST_BY_DIFF_KEY = "dead_highway_best_scores_v4";
  const STORAGE_DIFF_KEY = "dead_highway_difficulty_v1";
  const STORAGE_CONTROL_KEY = "dead_highway_control_mode_v1";
  const STORAGE_PLAYER_NAME_KEY = "dead_highway_player_name_v1";
  const STORAGE_UI_DENSITY_KEY = "dead_highway_ui_density_v1";
  const STORAGE_BADGES_KEY = "dead_highway_badges_v1";
  const STORAGE_DAILY_BEST_KEY = "dead_highway_daily_best_v1";
  const STORAGE_HUD_LAYOUT_KEY = "dead_highway_hud_layout_v1";

  const PERK_DEFS = [
    {
      id: "cryo",
      icon: "❄️",
      title: "CRYO ROUNDS",
      tag: "CROWD CONTROL",
      desc: "Bullets chill zombies, slowing their movement speed by 28% for 2.4s.",
    },
    {
      id: "cluster",
      icon: "💥",
      title: "CLUSTER ROCKETS",
      tag: "ORDNANCE",
      desc: "Every Rocket splits on impact into 3 mini-bomblets blasting nearby zombies.",
    },
    {
      id: "ricochet",
      icon: "⚡",
      title: "RICOCHET SHOT",
      tag: "CHAIN FIRE",
      desc: "40% chance for bullets to bounce from a hit zombie into a nearby target.",
    },
    {
      id: "kevlar",
      icon: "🛡️",
      title: "KEVLAR PLATING",
      tag: "SURVIVABILITY",
      desc: "Permanently increases Max HP by +45 and immediately restores +45 HP.",
    },
    {
      id: "medic",
      icon: "🩸",
      title: "COMBAT MEDIC",
      tag: "SUSTAIN",
      desc: "Every 10 zombie kills automatically restores +6 Squad HP.",
    },
    {
      id: "incendiary",
      icon: "🔥",
      title: "INCENDIARY ROUNDS",
      tag: "BURN DPS",
      desc: "Bullets ignite zombies, dealing +25% bonus fire damage over 2 seconds.",
    },
  ];

  const BADGE_DEFS = [
    { id: "boss_slayer", icon: "☠", name: "BOSS SLAYER", hint: "Slay 3 Bosses in 1 run" },
    { id: "untouchable", icon: "🔥", name: "UNTOUCHABLE", hint: "Reach Wave 6 no-hit" },
    { id: "demolitionist", icon: "🚀", name: "DEMOLITION", hint: "10 kills in 1 blast" },
    { id: "blizzard", icon: "❄️", name: "BLIZZARD VET", hint: "Survive heavy snow" },
    { id: "overdrive_ace", icon: "⚡", name: "STREAK ACE", hint: "Hit x4 Streak (45 kills)" },
    { id: "air_marshal", icon: "✈️", name: "AIR MARSHAL", hint: "Call an A-10 Strike" },
  ];

  // ==================== OPTION C GRAPHIC-NOVEL SPRITE ASSETS ====================
  const SPRITE_MANIFEST = {
    soldier_pistol: "sprites/soldier_pistol.png?v=12",
    soldier_shotgun: "sprites/soldier_shotgun.png?v=12",
    soldier_rifle: "sprites/soldier_rifle.png?v=12",
    soldier_minigun: "sprites/soldier_minigun.png?v=12",
    zombie_shambler: "sprites/zombie_shambler.png?v=12",
    zombie_runner: "sprites/zombie_runner.png?v=12",
    zombie_hazmat: "sprites/zombie_hazmat.png?v=12",
    zombie_brute: "sprites/zombie_brute.png?v=12",
    zombie_boss: "sprites/zombie_boss.png?v=12",
  };

  const SPRITES = {};

  function buildFlashCanvas(img) {
    const off = document.createElement("canvas");
    off.width = img.naturalWidth || img.width;
    off.height = img.naturalHeight || img.height;
    const octx = off.getContext("2d");
    octx.drawImage(img, 0, 0);
    octx.globalCompositeOperation = "source-in";
    octx.fillStyle = "#ffffff";
    octx.fillRect(0, 0, off.width, off.height);
    return off;
  }

  function loadAllSprites() {
    Object.keys(SPRITE_MANIFEST).forEach((key) => {
      const img = new Image();
      const entry = { img, flash: null, ready: false, w: 0, h: 0 };
      SPRITES[key] = entry;
      img.onload = () => {
        entry.w = img.naturalWidth;
        entry.h = img.naturalHeight;
        entry.flash = buildFlashCanvas(img);
        entry.ready = true;
      };
      img.src = SPRITE_MANIFEST[key];
    });
  }

  function getSoldierSpriteMeta(weaponTier) {
    if (weaponTier === 2) {
      return { key: "soldier_shotgun", height: 64, muzzleX: -0.32, muzzleY: -0.34 };
    }
    if (weaponTier === 3 || weaponTier === 5) {
      return { key: "soldier_rifle", height: 68, muzzleX: 0.16, muzzleY: -0.47 };
    }
    if (weaponTier === 4) {
      return { key: "soldier_minigun", height: 74, muzzleX: 0.22, muzzleY: -0.48 };
    }
    return { key: "soldier_pistol", height: 66, muzzleX: 0.0, muzzleY: -0.48 };
  }

  function getZombieSpriteMeta(type) {
    if (type === "boss") {
      return {
        key: "zombie_boss",
        height: 142,
        eyes: [[0.464, 0.198], [0.534, 0.198]],
        eyeRad: 3.4,
      };
    }
    if (type === "brute") {
      return {
        key: "zombie_brute",
        height: 86,
        eyes: [[0.458, 0.164], [0.532, 0.164]],
        eyeRad: 2.2,
      };
    }
    if (type === "riot") {
      return {
        key: "zombie_brute",
        height: 68,
        eyes: [[0.458, 0.164], [0.532, 0.164]],
        eyeRad: 1.8,
      };
    }
    if (type === "spitter") {
      return {
        key: "zombie_hazmat",
        height: 58,
        eyes: [[0.375, 0.178], [0.485, 0.172]],
        eyeRad: 1.8,
      };
    }
    if (type === "hazmat") {
      return {
        key: "zombie_hazmat",
        height: 64,
        eyes: [[0.375, 0.178], [0.485, 0.172]],
        eyeRad: 1.9,
      };
    }
    if (type === "bloater") {
      return {
        key: "zombie_brute",
        height: 76,
        eyes: [[0.458, 0.164], [0.532, 0.164]],
        eyeRad: 2.3,
      };
    }
    if (type === "leaper") {
      return {
        key: "zombie_runner",
        height: 62,
        eyes: [[0.525, 0.172], [0.618, 0.175]],
        eyeRad: 2.0,
      };
    }
    if (type === "runner") {
      return {
        key: "zombie_runner",
        height: 60,
        eyes: [[0.525, 0.172], [0.618, 0.175]],
        eyeRad: 1.8,
      };
    }
    return {
      key: "zombie_shambler",
      height: 62,
      eyes: [[0.415, 0.168], [0.495, 0.145]],
      eyeRad: 1.8,
    };
  }

  function getZombieAnimTransform(z) {
    if (z.isBoss) {
      const sway = Math.sin(z.wobblePhase) * 0.055;
      const strideBob = Math.abs(Math.sin(z.wobblePhase)) * -6;
      const strideSquash = Math.sin(z.wobblePhase * 2) * 0.035;

      let throwOffsetY = 0;
      let throwRot = 0;
      let sx = 1 + strideSquash;
      let sy = 1 - strideSquash;

      if (z.throwWindupTimer > 0) {
        const pWind = 1 - clamp(z.throwWindupTimer / 1.35, 0, 1);
        throwOffsetY = -12 * pWind;
        throwRot = -0.14 * pWind + Math.sin(state.time * 42) * 0.03;
        sx = 1 + 0.1 * pWind;
        sy = 1 - 0.06 * pWind;
      } else if (z.throwFollowTimer > 0) {
        const pRel = clamp(z.throwFollowTimer / 0.45, 0, 1);
        throwOffsetY = 20 * pRel;
        throwRot = 0.16 * pRel;
        sx = 1 - 0.08 * pRel;
        sy = 1 + 0.14 * pRel;
      }

      return { tx: 0, ty: strideBob + throwOffsetY, rot: sway + throwRot, sx, sy };
    }

    const stepCycle = Math.sin(z.wobblePhase);
    const stepLift = Math.abs(stepCycle);
    const isRunner = z.type === "runner";
    const isBrute = z.type === "brute" || z.type === "riot";
    const swayAmt = isRunner ? 0.125 : isBrute ? 0.055 : 0.095;
    const bobAmt = isRunner ? 6.4 : isBrute ? 3.2 : 3.8;
    const lateralStride = isRunner ? 3.4 : isBrute ? 1.8 : 2.6;
    const squashAmt = isRunner ? 0.075 : 0.045;

    let sx = 1 + (stepLift - 0.5) * squashAmt;
    let sy = 1 - (stepLift - 0.5) * squashAmt;
    let ty = -stepLift * bobAmt;

    if (z.spitAnimTimer > 0) {
      const pSpit = z.spitAnimTimer / 0.42;
      ty += Math.sin(pSpit * Math.PI) * 7;
      sx += 0.12 * pSpit;
      sy -= 0.08 * pSpit;
    }

    return {
      tx: stepCycle * lateralStride,
      ty,
      rot: stepCycle * swayAmt,
      sx,
      sy,
    };
  }

  // Difficulty Presets
  const DIFFICULTIES = {
    easy: {
      key: "easy",
      label: "EASY",
      zombieHp: 0.78,
      zombieSpeed: 0.86,
      spawnRate: 0.86,
      bossHp: 0.75,
      blockadeHp: 0.82,
      playerDmgTaken: 0.8,
    },
    normal: {
      key: "normal",
      label: "NORMAL",
      zombieHp: 1.0,
      zombieSpeed: 1.0,
      spawnRate: 1.0,
      bossHp: 1.0,
      blockadeHp: 1.0,
      playerDmgTaken: 1.0,
    },
    hard: {
      key: "hard",
      label: "HARD",
      zombieHp: 1.32,
      zombieSpeed: 1.14,
      spawnRate: 1.2,
      bossHp: 1.35,
      blockadeHp: 1.22,
      playerDmgTaken: 1.25,
    },
  };

  // Weapon definitions
  const WEAPONS = [
    {
      name: "9MM PISTOL",
      short: "PISTOL",
      fireRate: 3.2,
      damage: 14,
      pellets: 1,
      spread: 0.02,
      bulletSpeed: 940,
      pierce: 0,
      color: "#fde68a",
      length: 14,
      width: 3.5,
      barrelLen: 15,
    },
    {
      name: "SCRAPYARD SMG",
      short: "SMG",
      fireRate: 5.5,
      damage: 13,
      pellets: 1,
      spread: 0.065,
      bulletSpeed: 1000,
      pierce: 0,
      color: "#fbbf24",
      length: 15,
      width: 3.5,
      barrelLen: 17,
    },
    {
      name: "RIOT SHOTGUN",
      short: "SHOTGUN",
      fireRate: 2.3,
      damage: 14,
      pellets: 4,
      spread: 0.25,
      bulletSpeed: 900,
      pierce: 0,
      color: "#fb923c",
      length: 12,
      width: 4,
      barrelLen: 20,
    },
    {
      name: "ASSAULT RIFLE",
      short: "RIFLE",
      fireRate: 5.0,
      damage: 24,
      pellets: 1,
      spread: 0.025,
      bulletSpeed: 1150,
      pierce: 1,
      color: "#38bdf8",
      length: 19,
      width: 4,
      barrelLen: 22,
    },
    {
      name: "VULCAN MINIGUN",
      short: "MINIGUN",
      fireRate: 8.4,
      damage: 19,
      pellets: 1,
      spread: 0.085,
      bulletSpeed: 1180,
      pierce: 1,
      color: "#f97316",
      length: 18,
      width: 4,
      barrelLen: 24,
    },
    {
      name: "RAIL-SHREDDER",
      short: "RAILGUN",
      fireRate: 4.5,
      damage: 50,
      pellets: 1,
      spread: 0.008,
      bulletSpeed: 1480,
      pierce: 3,
      color: "#e879f9",
      length: 26,
      width: 5,
      barrelLen: 26,
    },
  ];

  // Zombie archetypes (reduced base lateral steer for fair early-game movement)
  const ZOMBIE_TYPES = {
    shambler: {
      name: "Shambler",
      radius: 15,
      hp: 30,
      speed: 102,
      damage: 18,
      score: 25,
      skin: "#6d8c52",
      shirt: "#3f463d",
      accent: "#a3e635",
      baseSteer: 15,
    },
    runner: {
      name: "Runner",
      radius: 13,
      hp: 20,
      speed: 168,
      damage: 15,
      score: 35,
      skin: "#7c8d64",
      shirt: "#5c2727",
      accent: "#f87171",
      baseSteer: 24,
    },
    hazmat: {
      name: "Hazmat Walker",
      radius: 16,
      hp: 58,
      speed: 110,
      damage: 22,
      score: 55,
      skin: "#b5c952",
      shirt: "#ca8a04",
      accent: "#fde047",
      baseSteer: 14,
    },
    spitter: {
      name: "Acid Spitter",
      radius: 15,
      hp: 42,
      speed: 96,
      damage: 16,
      score: 65,
      skin: "#4ade80",
      shirt: "#14532d",
      accent: "#22c55e",
      baseSteer: 14,
    },
    riot: {
      name: "Riot-Shield Zombie",
      radius: 18,
      hp: 65,
      shieldHp: 90,
      speed: 84,
      damage: 24,
      score: 85,
      skin: "#64748b",
      shirt: "#1e293b",
      accent: "#38bdf8",
      baseSteer: 12,
    },
    brute: {
      name: "Highway Brute",
      radius: 23,
      hp: 150,
      speed: 74,
      damage: 30,
      score: 120,
      skin: "#596e4b",
      shirt: "#27272a",
      accent: "#ef4444",
      baseSteer: 9,
    },
    bloater: {
      name: "Volatile Bloater",
      radius: 21,
      hp: 115,
      speed: 74,
      damage: 24,
      score: 110,
      skin: "#b45309",
      shirt: "#7c2d12",
      accent: "#fb923c",
      baseSteer: 12,
    },
    leaper: {
      name: "Highway Leaper",
      radius: 14,
      hp: 46,
      speed: 132,
      damage: 20,
      score: 75,
      skin: "#7f1d1d",
      shirt: "#27272a",
      accent: "#fbbf24",
      baseSteer: 26,
    },
    boss: {
      name: "HIGHWAY TITAN",
      radius: 44,
      hp: 950,
      speed: 35,
      damage: 100, // 100% lethal player HP!
      score: 800,
      skin: "#47593d",
      shirt: "#2c1317",
      accent: "#ff2a2a",
      baseSteer: 14,
    },
  };

  const BOSS_TITLES = [
    "HIGHWAY TITAN",
    "INTERSTATE COLOSSUS",
    "QUARANTINE BEHEMOTH",
    "ASPHALT JUGGERNAUT",
    "OMEGA APEX",
  ];

  // Layout & Auto-Detected Device Profile state
  const view = {
    width: window.innerWidth,
    height: window.innerHeight,
    dpr: Math.min(window.devicePixelRatio || 1, 2),
    safeTop: 0,
    safeBottom: 0,
    roadLeft: 0,
    roadRight: 0,
    roadWidth: 0,
    laneCount: 4,
    laneWidth: 0,
    device: {
      profile: "desktop",
      label: "Desktop",
      layout: "desktop",
      heightTier: "lg",
      displayMode: "browser",
      isTouch: false,
      isIPhone: false,
    },
  };

  let safeProbeEl = null;
  function measureSafeAreaInsets() {
    try {
      if (!safeProbeEl) {
        safeProbeEl = document.createElement("div");
        safeProbeEl.style.cssText =
          "position:fixed;top:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none;" +
          "padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom);";
        document.body.appendChild(safeProbeEl);
      }
      const cs = window.getComputedStyle(safeProbeEl);
      return {
        top: Math.max(0, Math.round(parseFloat(cs.paddingTop) || 0)),
        bottom: Math.max(0, Math.round(parseFloat(cs.paddingBottom) || 0)),
      };
    } catch (_) {
      return { top: 0, bottom: 0 };
    }
  }

  function detectDeviceProfile() {
    const vv = window.visualViewport;
    const vw = Math.round(vv ? vv.width : window.innerWidth);
    const vh = Math.round(vv ? vv.height : window.innerHeight);
    const dpr = window.devicePixelRatio || 1;
    const ua = navigator.userAgent || "";
    const isTouch =
      (navigator.maxTouchPoints && navigator.maxTouchPoints > 0) ||
      (window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
    const isIPhone = /iPhone|iPod/i.test(ua);
    const isIPad =
      /iPad/i.test(ua) || (/Macintosh/i.test(ua) && isTouch && Math.min(vw, vh) >= 650);
    const isAndroid = /Android/i.test(ua);
    const isStandalone =
      (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
      window.navigator.standalone === true;

    const insets = measureSafeAreaInsets();
    const screenMax = Math.max(window.screen ? window.screen.width : vw, window.screen ? window.screen.height : vh);
    const minSide = Math.min(vw, vh);
    const isPortrait = vh >= vw;

    let profile = "desktop";
    let label = "Desktop";
    if (isIPhone) {
      if (insets.top >= 50 || (dpr >= 3 && screenMax >= 840)) {
        profile = "iphone-dynamic-island";
        label = screenMax >= 920 ? "iPhone Pro Max (Dynamic Island)" : "iPhone Pro (Dynamic Island)";
      } else if (insets.top >= 30 || screenMax >= 780) {
        profile = "iphone-notch";
        label = "iPhone (Face ID)";
      } else {
        profile = "iphone-compact";
        label = "iPhone Compact";
      }
    } else if (isIPad) {
      profile = "tablet";
      label = "iPad / Tablet";
    } else if (isAndroid && minSide < 650) {
      profile = "android-phone";
      label = "Android Phone";
    } else if (isTouch && minSide >= 650) {
      profile = "tablet";
      label = "Tablet";
    } else if (isTouch || vw <= 720) {
      profile = "mobile-web";
      label = "Mobile Screen";
    }

    const isPhone =
      profile === "iphone-dynamic-island" ||
      profile === "iphone-notch" ||
      profile === "iphone-compact" ||
      profile === "android-phone" ||
      profile === "mobile-web";

    let layout = "desktop";
    if (isPhone && !isPortrait && vh <= 520) {
      layout = "phone-landscape";
    } else if (isPhone || vw <= 720) {
      layout = "phone-portrait";
    } else if (profile === "tablet") {
      layout = "tablet";
    }

    const displayMode = isStandalone ? "standalone" : "browser";

    // Smart minimum safe-area floor for iPhone standalone PWAs in case WebKit reports 0px on first frame
    let fallbackTop = 0;
    let fallbackBottom = 0;
    if (isIPhone && isStandalone && isPortrait) {
      if (profile === "iphone-dynamic-island") {
        fallbackTop = 62;
        fallbackBottom = 28;
      } else if (profile === "iphone-notch") {
        fallbackTop = 47;
        fallbackBottom = 28;
      } else {
        fallbackTop = 22;
      }
    }

    const effectiveTop = Math.max(insets.top, fallbackTop);
    const effectiveBottom = Math.max(insets.bottom, fallbackBottom);
    const usableH = Math.max(300, vh - effectiveTop - effectiveBottom);
    let heightTier = "lg";
    if (usableH < 620) heightTier = "xs";
    else if (usableH < 730) heightTier = "sm";
    else if (usableH < 820) heightTier = "md";

    view.safeTop = effectiveTop;
    view.safeBottom = effectiveBottom;
    view.device = {
      profile,
      label,
      layout,
      heightTier,
      displayMode,
      isTouch: Boolean(isTouch),
      isIPhone,
      vw,
      vh,
      safeTop: effectiveTop,
      safeBottom: effectiveBottom,
      usableH,
      dpr: Number(dpr.toFixed(2)),
    };

    const root = document.documentElement;
    root.dataset.device = profile;
    root.dataset.layout = layout;
    root.dataset.heightTier = heightTier;
    root.dataset.display = displayMode;
    root.style.setProperty("--app-vw", `${vw}px`);
    root.style.setProperty("--app-vh", `${vh}px`);
    // Never overwrite CSS --safe-top with 0px; only provide fallback floor for max(env(...), fallback)
    root.style.setProperty("--safe-top-fallback", `${fallbackTop}px`);
    root.style.setProperty("--safe-bottom-fallback", `${fallbackBottom}px`);

    syncDeviceProfileUI();
    return view.device;
  }

  function syncDeviceProfileUI() {
    const d = view.device;
    if (deviceProfilePillEl) {
      const modeTag = state && state.uiDensity && state.uiDensity !== "auto"
        ? state.uiDensity.toUpperCase()
        : `AUTO • ${d.heightTier.toUpperCase()}`;
      deviceProfilePillEl.textContent = modeTag;
    }
    if (deviceDetectedTextEl) {
      const modeText = d.displayMode === "standalone" ? "Home Screen App" : "Browser";
      deviceDetectedTextEl.textContent = `Detected: ${d.label} (${d.vw}×${d.vh} • ${modeText})`;
    }
    densityButtons.forEach((btn) => {
      if (!state) return;
      btn.classList.toggle("active", btn.getAttribute("data-density") === state.uiDensity);
    });
  }

  function isCompactPhone() {
    return (
      view.device.layout === "phone-portrait" ||
      view.device.layout === "phone-landscape" ||
      view.width <= 720 ||
      (view.height > view.width && view.width <= 900)
    );
  }

  function getPlayerMinY() {
    if (view.device.layout === "phone-landscape") {
      return Math.max(82, Math.round(view.height * 0.2));
    }
    return isCompactPhone()
      ? Math.max(128 + view.safeTop, Math.round(view.height * 0.2) + Math.round(view.safeTop * 0.5))
      : Math.max(115, Math.round(view.height * 0.17));
  }

  function getPlayerMaxY() {
    return isCompactPhone()
      ? view.height - 108 - view.safeBottom
      : view.height - 86;
  }

  function getPlayerAnchorY() {
    if (view.device.layout === "phone-landscape") {
      return clamp(view.height - 92, getPlayerMinY(), getPlayerMaxY());
    }
    if (isCompactPhone()) {
      // Lift squad well above the bottom Upgrade/Rocket dock AND iOS Home Indicator!
      const bottomOffset = Math.max(185, Math.min(235, Math.round(view.height * 0.25))) + Math.round(view.safeBottom * 0.65);
      return clamp(view.height - bottomOffset, getPlayerMinY(), getPlayerMaxY());
    }
    return clamp(view.height - 116, getPlayerMinY(), getPlayerMaxY());
  }

  function resize() {
    const dev = detectDeviceProfile();
    view.width = dev.vw || window.innerWidth;
    view.height = dev.vh || window.innerHeight;
    view.dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(view.width * view.dpr);
    canvas.height = Math.floor(view.height * view.dpr);
    ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
    lightCanvas.width = Math.max(1, Math.floor(view.width));
    lightCanvas.height = Math.max(1, Math.floor(view.height));

    if (view.width <= 600) {
      // Wide, roomy highway on portrait phones so 4 lanes feel spacious
      view.roadWidth = Math.max(280, view.width - 24);
    } else {
      view.roadWidth = Math.max(330, Math.min(610, view.width * 0.58));
    }
    view.roadLeft = (view.width - view.roadWidth) / 2;
    view.roadRight = view.roadLeft + view.roadWidth;
    view.laneWidth = view.roadWidth / view.laneCount;

    if (state.player) {
      state.player.y = clamp(state.player.y, getPlayerMinY(), getPlayerMaxY());
      state.player.x = clamp(state.player.x, view.roadLeft + 34, view.roadRight - 34);
    }
    if (state.player && state.mode === "playing") {
      syncUpgradeStackUI();
    }
    if (typeof applyHudLayout === "function") {
      applyHudLayout();
    }
  }

  function laneCenter(laneIndex) {
    return view.roadLeft + view.laneWidth * (laneIndex + 0.5);
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  // Seeded PRNG (mulberry32) used during Daily Highway Challenge so everyone shares the exact same run!
  let seededRngFn = null;

  function hashSeedString(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function createSeededRng(seedStr) {
    let a = hashSeedString(seedStr) || 123456789;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function gameRandom() {
    return seededRngFn ? seededRngFn() : Math.random();
  }

  function rand(min, max) {
    return min + gameRandom() * (max - min);
  }

  function randInt(min, max) {
    return Math.floor(rand(min, max + 1));
  }

  // Input state
  const input = {
    left: false,
    right: false,
    up: false,
    down: false,
    pointerActive: false,
    pointerX: 0,
    pointerY: 0,
    touchActive: false,
    touchId: null,
    touchStartX: 0,
    touchStartY: 0,
    playerStartX: 0,
    playerStartY: 0,
    autoFire: true,
    fireHeld: false,
    lastTapTime: 0,
    lastTapX: 0,
    lastTapY: 0,
  };

  // Persistent Per-Difficulty High Scores (dual localStorage + cookie fallback for iOS Safari reliability)
  function createEmptyRecords() {
    return {
      easy: { score: 0, wave: 0 },
      normal: { score: 0, wave: 0 },
      hard: { score: 0, wave: 0 },
    };
  }

  function loadBestScores() {
    const records = createEmptyRecords();
    const mergeRecord = (diffKey, scoreVal, waveVal) => {
      if (!records[diffKey]) return;
      const s = Math.max(0, Math.floor(Number(scoreVal) || 0));
      const w = Math.max(0, Math.floor(Number(waveVal) || 0));
      if (s > records[diffKey].score) records[diffKey].score = s;
      if (w > records[diffKey].wave) records[diffKey].wave = w;
    };

    // Clear old pre-reset v1/v2/v3 score keys so everyone starts fresh at 0 on v4
    try {
      localStorage.removeItem("dead_highway_best_score_v1");
      localStorage.removeItem("dead_highway_best_scores_v2");
      localStorage.removeItem("dead_highway_best_scores_v3");
      localStorage.removeItem("dead_highway_local_lb_v1");
      localStorage.removeItem("dead_highway_pending_sync_v1");
    } catch (_) {}
    try {
      document.cookie = "dead_highway_best=; max-age=0; path=/; SameSite=Lax";
      document.cookie = "dead_highway_best_v2=; max-age=0; path=/; SameSite=Lax";
      document.cookie = "dead_highway_best_v3=; max-age=0; path=/; SameSite=Lax";
    } catch (_) {}

    // 1. Load v4 per-difficulty JSON from localStorage
    try {
      const raw = localStorage.getItem(STORAGE_BEST_BY_DIFF_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        for (const k of ["easy", "normal", "hard"]) {
          if (parsed && parsed[k]) {
            mergeRecord(k, parsed[k].score, parsed[k].wave);
          }
        }
      }
    } catch (_) {}

    // 2. Load v4 per-difficulty cookie fallback
    try {
      const match = document.cookie.match(/(?:^|;\s*)dead_highway_best_v4=([^;]+)/);
      if (match) {
        const parts = decodeURIComponent(match[1]).split("|");
        for (const part of parts) {
          const [k, s, w] = part.split(":");
          mergeRecord(k, s, w);
        }
      }
    } catch (_) {}

    return records;
  }

  function getCurrentBestScore(diffKey) {
    const key = diffKey || state.difficulty || "normal";
    return (state.bestScores[key] && state.bestScores[key].score) || 0;
  }

  function saveRecordsToStorage() {
    const r = state.bestScores;
    try {
      localStorage.setItem(STORAGE_BEST_BY_DIFF_KEY, JSON.stringify(r));
    } catch (_) {}
    try {
      const serialized = ["easy", "normal", "hard"]
        .map((k) => `${k}:${r[k].score}:${r[k].wave}`)
        .join("|");
      document.cookie = `dead_highway_best_v4=${encodeURIComponent(serialized)}; max-age=31536000; path=/; SameSite=Lax`;
    } catch (_) {}
  }

  function getTodayDayKey() {
    if (window.getTodayDayKey) return window.getTodayDayKey();
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function loadDailyBest() {
    const today = getTodayDayKey();
    try {
      const raw = localStorage.getItem(STORAGE_DAILY_BEST_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.dayKey === today) {
          return { dayKey: today, score: Math.max(0, Math.floor(parsed.score || 0)), wave: Math.max(0, Math.floor(parsed.wave || 0)) };
        }
      }
    } catch (_) {}
    return { dayKey: today, score: 0, wave: 0 };
  }

  function saveDailyBest(scoreVal, waveVal) {
    if (state.adminTainted || state.admin.sandboxMode || state.admin.godMode) return false;
    const today = state.dailyDayKey || getTodayDayKey();
    if (state.dailyBest.dayKey !== today) {
      state.dailyBest = { dayKey: today, score: 0, wave: 0 };
    }
    const s = Math.max(0, Math.floor(Number(scoreVal) || 0));
    const w = Math.max(1, Math.floor(Number(waveVal) || 1));
    let changed = false;
    if (s > state.dailyBest.score) {
      state.dailyBest.score = s;
      changed = true;
    }
    if (w > state.dailyBest.wave) {
      state.dailyBest.wave = w;
      changed = true;
    }
    if (!changed) return false;
    try {
      localStorage.setItem(STORAGE_DAILY_BEST_KEY, JSON.stringify(state.dailyBest));
    } catch (_) {}
    syncScoresModal();
    if (state.playerName && state.dailyBest.score > 0) {
      leaderboard.submitDailyScore(today, state.playerName, state.dailyBest.score, Math.max(1, state.dailyBest.wave), getEquippedBadgeIcon());
    }
    return true;
  }

  function loadBadgeState() {
    try {
      const raw = localStorage.getItem(STORAGE_BADGES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const unlocked = Array.isArray(parsed.unlocked) ? parsed.unlocked.filter((id) => BADGE_DEFS.some((b) => b.id === id)) : [];
        const equipped = typeof parsed.equipped === "string" && unlocked.includes(parsed.equipped) ? parsed.equipped : (unlocked[0] || "");
        return { unlocked, equipped };
      }
    } catch (_) {}
    return { unlocked: [], equipped: "" };
  }

  function saveBadgeState() {
    try {
      localStorage.setItem(STORAGE_BADGES_KEY, JSON.stringify(state.badges));
    } catch (_) {}
  }

  function getEquippedBadgeIcon() {
    if (!state || !state.badges || !state.badges.equipped) return "";
    const def = BADGE_DEFS.find((b) => b.id === state.badges.equipped);
    return def ? def.icon : "";
  }

  function unlockBadge(badgeId) {
    if (state.adminTainted || state.admin.sandboxMode || state.admin.godMode) return;
    const def = BADGE_DEFS.find((b) => b.id === badgeId);
    if (!def || state.badges.unlocked.includes(badgeId)) return;
    state.badges.unlocked.push(badgeId);
    if (!state.badges.equipped) {
      state.badges.equipped = badgeId;
    }
    saveBadgeState();
    syncPlayerNameUI();
    renderBadgesPicker();
    sound.playBadgeUnlock();
    showAlert(`🏅 BADGE UNLOCKED: ${def.icon} ${def.name}!`, false, 3.0);
    if (state.playerName) {
      leaderboard.updatePlayerIdentity(state.playerName, getEquippedBadgeIcon(), state.bestScores);
    }
  }

  function equipBadge(badgeId) {
    if (badgeId && !state.badges.unlocked.includes(badgeId)) return;
    state.badges.equipped = state.badges.equipped === badgeId ? "" : badgeId;
    saveBadgeState();
    syncPlayerNameUI();
    renderBadgesPicker();
    if (state.playerName) {
      leaderboard.updatePlayerIdentity(state.playerName, getEquippedBadgeIcon(), state.bestScores);
    }
  }

  function renderBadgesPicker() {
    if (!badgesPickerGridEl) return;
    badgesPickerGridEl.innerHTML = "";
    if (badgesCountLabelEl) {
      badgesCountLabelEl.textContent = `${state.badges.unlocked.length} / ${BADGE_DEFS.length} UNLOCKED`;
    }
    BADGE_DEFS.forEach((b) => {
      const unlocked = state.badges.unlocked.includes(b.id);
      const equipped = state.badges.equipped === b.id;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `badge-slot-btn${unlocked ? "" : " locked"}${equipped ? " equipped" : ""}`;
      btn.title = unlocked ? `Equip ${b.name} (${b.hint})` : `Locked: ${b.hint}`;
      btn.innerHTML = `<span class="badge-slot-icon">${unlocked ? b.icon : "🔒"}</span><span class="badge-slot-name">${b.name}</span><span class="badge-slot-hint">${b.hint}</span>`;
      if (unlocked) {
        btn.addEventListener("click", () => {
          sound.unlock(true);
          equipBadge(b.id);
        });
      }
      badgesPickerGridEl.appendChild(btn);
    });
  }

  function persistBestScore(scoreVal, waveVal) {
    // NEVER save or overwrite high scores when Admin / Sandbox powers were used in this run!
    if (state.adminTainted || state.admin.sandboxMode || state.admin.godMode) {
      return false;
    }
    if (state.isDailyRun) {
      saveDailyBest(scoreVal, waveVal);
    }
    const diffKey = state.difficulty || "normal";
    const rec = state.bestScores[diffKey];
    if (!rec) return false;

    const cleanScore = Math.max(0, Math.floor(Number(scoreVal) || 0));
    const cleanWave = Math.max(0, Math.floor(Number(waveVal !== undefined ? waveVal : state.wave) || 0));
    let changed = false;

    if (cleanScore > rec.score) {
      rec.score = cleanScore;
      changed = true;
    }
    if (cleanWave > rec.wave) {
      rec.wave = cleanWave;
      changed = true;
    }
    if (!changed) return false;

    saveRecordsToStorage();
    syncStartBestBadge();
    syncScoresModal();
    if (state.playerName && rec.score > 0) {
      leaderboard.submitScore(diffKey, state.playerName, rec.score, Math.max(1, rec.wave || 1), getEquippedBadgeIcon());
    }
    return true;
  }

  function loadPlayerName() {
    try {
      const saved = localStorage.getItem(STORAGE_PLAYER_NAME_KEY);
      const clean = window.sanitizePlayerName ? window.sanitizePlayerName(saved) : String(saved || "").trim();
      return clean.length >= 2 ? clean : "";
    } catch (_) {
      return "";
    }
  }

  function savePlayerName(rawName) {
    const clean = window.sanitizePlayerName ? window.sanitizePlayerName(rawName) : String(rawName || "").trim().slice(0, 16);
    if (clean.length < 2) return "";
    state.playerName = clean;
    try {
      localStorage.setItem(STORAGE_PLAYER_NAME_KEY, clean);
    } catch (_) {}
    syncPlayerNameUI();
    leaderboard.updatePlayerIdentity(clean, getEquippedBadgeIcon(), state.bestScores);
    return clean;
  }

  function syncPlayerNameUI() {
    const hasName = Boolean(state.playerName && state.playerName.length >= 2);
    if (startPlayerPillEl && startPlayerNameEl) {
      const badge = getEquippedBadgeIcon();
      startPlayerNameEl.textContent = hasName ? (badge ? `${badge} ${state.playerName}` : state.playerName) : "SURVIVOR";
      startPlayerPillEl.classList.toggle("hidden", !hasName);
    }
    if (settingsNameInput && document.activeElement !== settingsNameInput) {
      settingsNameInput.value = state.playerName || "";
    }
  }

  const SAMPLE_CALLSIGNS = ["Alex", "Jordan", "Taylor", "Riley", "Morgan", "Casey", "Sam", "Jamie", "Drew", "Avery"];

  function ensurePlayerNamePrompt() {
    if (state.playerName && state.playerName.length >= 2) {
      if (overlayName) overlayName.classList.add("hidden");
      return true;
    }
    if (overlayName) {
      overlayName.classList.remove("hidden");
      if (nameSetupInput) {
        nameSetupInput.value = "";
        nameSetupInput.placeholder = `e.g. ${SAMPLE_CALLSIGNS[Math.floor(Math.random() * SAMPLE_CALLSIGNS.length)]}`;
        setTimeout(() => nameSetupInput.focus(), 60);
      }
    }
    return false;
  }

  let lbRequestSeq = 0;
  async function renderLeaderboardList() {
    if (!lbListEl) return;
    const reqId = ++lbRequestSeq;
    const tab = state.leaderboardTab || state.difficulty || "normal";
    const isDaily = tab === "daily";
    const todayKey = getTodayDayKey();
    const labelText = isDaily ? `DAILY (${todayKey})` : DIFFICULTIES[tab].label;
    if (lbDiffLabelEl) lbDiffLabelEl.textContent = labelText;
    if (lbDailyNoteEl) lbDailyNoteEl.classList.toggle("hidden", !isDaily);
    lbListEl.innerHTML = `<div class="lb-empty">Loading ${labelText} rankings...</div>`;

    const res = isDaily
      ? await leaderboard.fetchDailyLeaderboard(todayKey)
      : await leaderboard.fetchLeaderboard(tab);

    // Ignore stale responses if the player switched tabs while loading
    if (reqId !== lbRequestSeq) return;

    if (lbModeBadgeEl) {
      if (res.mode === "cloud") {
        lbModeBadgeEl.textContent = "🟢 LIVE CLOUD";
        lbModeBadgeEl.classList.add("live");
      } else {
        lbModeBadgeEl.textContent = res.configured ? "⚠ OFFLINE CACHE" : "💾 LOCAL MODE";
        lbModeBadgeEl.classList.remove("live");
      }
    }

    lbListEl.innerHTML = "";
    if (!res.entries || res.entries.length === 0) {
      const empty = document.createElement("div");
      empty.className = "lb-empty";
      empty.textContent = isDaily
        ? `No survivors ranked in today's Daily Challenge (${todayKey}) yet — tap 📅 DAILY to claim #1!`
        : `No survivors ranked on ${labelText} yet — finish a run to claim #1!`;
      lbListEl.appendChild(empty);
      return;
    }

    res.entries.forEach((entry, idx) => {
      const rank = idx + 1;
      const row = document.createElement("div");
      row.className = "lb-row" + (entry.isMe ? " me" : "");
      row.setAttribute("role", "listitem");

      const rankEl = document.createElement("span");
      rankEl.className = "lb-rank" + (rank === 1 ? " top1" : rank === 2 ? " top2" : rank === 3 ? " top3" : "");
      rankEl.textContent = rank === 1 ? "🥇" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : `#${rank}`;

      const nameEl = document.createElement("span");
      nameEl.className = "lb-name";
      if (entry.badge) {
        const bSpan = document.createElement("span");
        bSpan.className = "lb-badge-icon";
        bSpan.textContent = entry.badge;
        nameEl.appendChild(bSpan);
      }
      nameEl.appendChild(document.createTextNode(entry.name));
      if (entry.isMe) {
        const you = document.createElement("span");
        you.className = "lb-you-tag";
        you.textContent = "YOU";
        nameEl.appendChild(you);
      }

      const waveEl = document.createElement("span");
      waveEl.className = "lb-wave";
      waveEl.textContent = `W${entry.wave}`;

      const scoreEl = document.createElement("span");
      scoreEl.className = "lb-score";
      scoreEl.textContent = entry.score.toLocaleString();

      row.appendChild(rankEl);
      row.appendChild(nameEl);
      row.appendChild(waveEl);
      row.appendChild(scoreEl);
      lbListEl.appendChild(row);
    });
  }

  function syncStartBestBadge() {
    if (!startBestBadgeEl || !startBestValEl) return;
    const diffKey = state.difficulty || "normal";
    const best = getCurrentBestScore(diffKey);
    if (startBestDiffEl) startBestDiffEl.textContent = DIFFICULTIES[diffKey].label;
    startBestValEl.textContent = best.toLocaleString();
    // Show badge if ANY difficulty has a saved score
    const anyScore = ["easy", "normal", "hard"].some((k) => getCurrentBestScore(k) > 0);
    startBestBadgeEl.classList.toggle("hidden", !anyScore);
  }

  function syncScoresModal() {
    for (const k of ["easy", "normal", "hard"]) {
      const rec = state.bestScores[k] || { score: 0, wave: 0 };
      const scoreEl = document.getElementById(`best-score-${k}`);
      const waveEl = document.getElementById(`best-wave-${k}`);
      if (scoreEl) scoreEl.textContent = rec.score.toLocaleString();
      if (waveEl) waveEl.textContent = rec.wave > 0 ? `BEST WAVE: W${rec.wave}` : (rec.score > 0 ? "SAVED RECORD" : "NO RUNS YET");
    }
    const dScoreEl = document.getElementById("best-score-daily");
    const dWaveEl = document.getElementById("best-wave-daily");
    if (dScoreEl) dScoreEl.textContent = (state.dailyBest ? state.dailyBest.score : 0).toLocaleString();
    if (dWaveEl) {
      const today = getTodayDayKey().slice(5);
      dWaveEl.textContent = state.dailyBest && state.dailyBest.wave > 0 ? `W${state.dailyBest.wave} • ${today}` : `SEED ${today}`;
    }
    const activeTab = state.leaderboardTab || state.difficulty;
    scoreDiffCards.forEach((card) => {
      const k = card.getAttribute("data-score-diff");
      const isAct = k === activeTab;
      card.classList.toggle("active", isAct);
      const tag = card.querySelector(".sdc-active-tag");
      if (tag) tag.classList.toggle("hidden", !isAct);
    });
  }

  function openDailyModal() {
    sound.unlock(true);
    const todayKey = getTodayDayKey();
    if (dailyModalDateEl) dailyModalDateEl.textContent = todayKey;
    const rec = state.dailyBest && state.dailyBest.dayKey === todayKey ? state.dailyBest : { score: 0, wave: 0 };
    if (dailyModalBestEl) dailyModalBestEl.textContent = (rec.score || 0).toLocaleString();
    if (dailyModalWaveEl) {
      dailyModalWaveEl.textContent = rec.wave > 0 ? `WAVE ${rec.wave}` : (rec.score > 0 ? "SAVED TODAY" : "NO RUNS YET");
    }
    overlayStart.classList.add("hidden");
    if (overlayDaily) overlayDaily.classList.remove("hidden");
  }

  function closeDailyModal() {
    if (overlayDaily) overlayDaily.classList.add("hidden");
    overlayStart.classList.remove("hidden");
  }

  function openScoresModal(from, forcedTab) {
    sound.unlock(true);
    state.scoresReturnTo = from;
    state.leaderboardTab = forcedTab || (state.isDailyRun ? "daily" : state.difficulty);
    syncScoresModal();
    if (from === "start") {
      overlayStart.classList.add("hidden");
      if (overlayDaily) overlayDaily.classList.add("hidden");
    } else if (from === "daily") {
      if (overlayDaily) overlayDaily.classList.add("hidden");
    } else if (from === "pause") {
      overlayPause.classList.add("hidden");
    }
    overlayScores.classList.remove("hidden");
    renderLeaderboardList();
  }

  function closeScoresModal() {
    overlayScores.classList.add("hidden");
    if (state.scoresReturnTo === "start") {
      overlayStart.classList.remove("hidden");
    } else if (state.scoresReturnTo === "daily") {
      if (overlayDaily) overlayDaily.classList.remove("hidden");
    } else {
      overlayPause.classList.remove("hidden");
    }
  }

  // Load saved difficulty & touch control mode
  function loadDifficulty() {
    try {
      const saved = localStorage.getItem(STORAGE_DIFF_KEY);
      return DIFFICULTIES[saved] ? saved : "normal";
    } catch (_) {
      return "normal";
    }
  }

  function loadControlMode() {
    try {
      const saved = localStorage.getItem(STORAGE_CONTROL_KEY);
      return saved === "direct" ? "direct" : "drag";
    } catch (_) {
      return "drag";
    }
  }

  function loadUiDensity() {
    try {
      const saved = localStorage.getItem(STORAGE_UI_DENSITY_KEY);
      return saved === "compact" || saved === "comfortable" ? saved : "auto";
    } catch (_) {
      return "auto";
    }
  }

  function setUiDensity(densityKey) {
    const clean = densityKey === "compact" || densityKey === "comfortable" ? densityKey : "auto";
    state.uiDensity = clean;
    document.documentElement.dataset.uiDensity = clean;
    try {
      localStorage.setItem(STORAGE_UI_DENSITY_KEY, clean);
    } catch (_) {}
    syncDeviceProfileUI();
  }

  function defaultHudLayout() {
    return {
      rocket: {
        customPos: false,
        xPct: 86,
        yPct: 86,
        scale: 1.0,
        opacity: 1.0,
        style: "card", // "card" | "round" | "pill"
        onlyWhenLoaded: false,
      },
      stack: {
        customPos: false,
        xPct: 22,
        yPct: 86,
        scale: 1.0,
        opacity: 1.0,
        hidden: false,
      },
      alerts: {
        customPos: false,
        xPct: 50,
        yPct: 24,
        scale: 1.0,
        opacity: 1.0,
        mode: "all", // "all" | "important" | "off"
        damageNumbers: true,
        floatingText: true,
      },
      boss: {
        customPos: false,
        xPct: 50,
        yPct: 16,
        scale: 1.0,
        opacity: 1.0,
        compact: false,
      },
      topHud: {
        scale: 1.0,
        opacity: 1.0,
        cleanSign: false,
      },
    };
  }

  function loadHudLayout() {
    const def = defaultHudLayout();
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_HUD_LAYOUT_KEY) || "{}");
      if (raw && typeof raw === "object") {
        if (raw.rocket && typeof raw.rocket === "object") {
          def.rocket.customPos = Boolean(raw.rocket.customPos);
          if (typeof raw.rocket.xPct === "number") def.rocket.xPct = clamp(raw.rocket.xPct, 2, 98);
          if (typeof raw.rocket.yPct === "number") def.rocket.yPct = clamp(raw.rocket.yPct, 6, 96);
          if (typeof raw.rocket.scale === "number") def.rocket.scale = clamp(raw.rocket.scale, 0.65, 1.55);
          if (typeof raw.rocket.opacity === "number") def.rocket.opacity = clamp(raw.rocket.opacity, 0.35, 1.0);
          if (raw.rocket.style === "round" || raw.rocket.style === "pill" || raw.rocket.style === "card") {
            def.rocket.style = raw.rocket.style;
          }
          def.rocket.onlyWhenLoaded = Boolean(raw.rocket.onlyWhenLoaded);
        }
        if (raw.stack && typeof raw.stack === "object") {
          def.stack.customPos = Boolean(raw.stack.customPos);
          if (typeof raw.stack.xPct === "number") def.stack.xPct = clamp(raw.stack.xPct, 2, 98);
          if (typeof raw.stack.yPct === "number") def.stack.yPct = clamp(raw.stack.yPct, 6, 96);
          if (typeof raw.stack.scale === "number") def.stack.scale = clamp(raw.stack.scale, 0.65, 1.35);
          if (typeof raw.stack.opacity === "number") def.stack.opacity = clamp(raw.stack.opacity, 0.35, 1.0);
          def.stack.hidden = Boolean(raw.stack.hidden);
        }
        if (raw.alerts && typeof raw.alerts === "object") {
          def.alerts.customPos = Boolean(raw.alerts.customPos);
          if (typeof raw.alerts.xPct === "number") def.alerts.xPct = clamp(raw.alerts.xPct, 4, 96);
          if (typeof raw.alerts.yPct === "number") def.alerts.yPct = clamp(raw.alerts.yPct, 6, 94);
          if (typeof raw.alerts.scale === "number") def.alerts.scale = clamp(raw.alerts.scale, 0.65, 1.35);
          if (typeof raw.alerts.opacity === "number") def.alerts.opacity = clamp(raw.alerts.opacity, 0.35, 1.0);
          if (raw.alerts.mode === "all" || raw.alerts.mode === "important" || raw.alerts.mode === "off") {
            def.alerts.mode = raw.alerts.mode;
          }
          if (typeof raw.alerts.damageNumbers === "boolean") def.alerts.damageNumbers = raw.alerts.damageNumbers;
          if (typeof raw.alerts.floatingText === "boolean") def.alerts.floatingText = raw.alerts.floatingText;
        }
        if (raw.boss && typeof raw.boss === "object") {
          def.boss.customPos = Boolean(raw.boss.customPos);
          if (typeof raw.boss.xPct === "number") def.boss.xPct = clamp(raw.boss.xPct, 4, 96);
          if (typeof raw.boss.yPct === "number") def.boss.yPct = clamp(raw.boss.yPct, 6, 94);
          if (typeof raw.boss.scale === "number") def.boss.scale = clamp(raw.boss.scale, 0.65, 1.3);
          if (typeof raw.boss.opacity === "number") def.boss.opacity = clamp(raw.boss.opacity, 0.35, 1.0);
          def.boss.compact = Boolean(raw.boss.compact);
        }
        if (raw.topHud && typeof raw.topHud === "object") {
          if (typeof raw.topHud.scale === "number") def.topHud.scale = clamp(raw.topHud.scale, 0.8, 1.15);
          if (typeof raw.topHud.opacity === "number") def.topHud.opacity = clamp(raw.topHud.opacity, 0.4, 1.0);
          def.topHud.cleanSign = Boolean(raw.topHud.cleanSign);
        }
      }
    } catch (_) {}
    return def;
  }

  function saveHudLayout() {
    try {
      localStorage.setItem(STORAGE_HUD_LAYOUT_KEY, JSON.stringify(state.hudLayout));
    } catch (_) {}
    syncHudLayoutSummary();
  }

  function syncHudLayoutSummary() {
    if (!hudLayoutSummaryEl) return;
    const r = state.hudLayout.rocket;
    const a = state.hudLayout.alerts;
    const styleLbl = r.style === "round" ? "Round" : r.style === "pill" ? "Pill" : "Card";
    const popLbl = a.mode === "off" ? "Popups Off" : a.mode === "important" ? "Waves+Boss" : "All Popups";
    const dmgLbl = a.damageNumbers ? "" : " • No Dmg#";
    hudLayoutSummaryEl.textContent = `Rocket: ${styleLbl} ${Math.round(r.scale * 100)}% • ${popLbl}${dmgLbl}`;
  }

  function positionCustomWidget(el, cfg) {
    if (!el) return;
    el.classList.toggle("hud-custom-pos", Boolean(cfg.customPos));
    if (!cfg.customPos) {
      el.style.left = "";
      el.style.top = "";
      el.style.right = "";
      el.style.bottom = "";
      return;
    }
    const vw = view.width || window.innerWidth;
    const vh = view.height || window.innerHeight;
    const safeTop = (view.device && view.device.safeTop) || 0;
    const safeBottom = (view.device && view.device.safeBottom) || 0;
    const baseW = el.offsetWidth || 120;
    const baseH = el.offsetHeight || 48;
    const visHalfW = (baseW * cfg.scale) * 0.5;
    const visHalfH = (baseH * cfg.scale) * 0.5;
    const minCx = Math.min(vw * 0.5, visHalfW + 8);
    const maxCx = Math.max(vw * 0.5, vw - visHalfW - 8);
    const minCy = Math.min(vh * 0.5, safeTop + visHalfH + 8);
    const maxCy = Math.max(vh * 0.5, vh - safeBottom - visHalfH - 8);
    const cx = clamp((cfg.xPct / 100) * vw, minCx, maxCx);
    const cy = clamp((cfg.yPct / 100) * vh, minCy, maxCy);
    el.style.left = `${Math.round(cx - baseW * 0.5)}px`;
    el.style.top = `${Math.round(cy - baseH * 0.5)}px`;
    el.style.right = "auto";
    el.style.bottom = "auto";
  }

  function applyHudLayout() {
    if (!state || !state.hudLayout) return;
    const { rocket: r, stack: s, alerts: a, boss: b, topHud: t } = state.hudLayout;

    if (rocketWidgetEl) {
      rocketWidgetEl.dataset.rocketStyle = r.style;
      rocketWidgetEl.style.setProperty("--rocket-scale", String(r.scale));
      rocketWidgetEl.style.setProperty("--rocket-opacity", String(r.opacity));
      const hideWhenEmpty =
        !state.hudEditing && r.onlyWhenLoaded && (!state.player || state.player.rocketAmmo <= 0);
      rocketWidgetEl.classList.toggle("rocket-auto-hidden", hideWhenEmpty);
      positionCustomWidget(rocketWidgetEl, r);
    }

    if (stackBarEl) {
      stackBarEl.style.setProperty("--stack-scale", String(s.scale));
      stackBarEl.style.setProperty("--stack-opacity", String(s.opacity));
      stackBarEl.classList.toggle("hud-user-hidden", !state.hudEditing && s.hidden);
      stackBarEl.classList.toggle("hud-edit-preview-hidden", state.hudEditing && s.hidden);
      positionCustomWidget(stackBarEl, s);
    }

    if (alertBannerEl) {
      alertBannerEl.style.setProperty("--alert-scale", String(a.scale));
      alertBannerEl.style.setProperty("--alert-opacity", String(a.opacity));
      alertBannerEl.classList.toggle("hud-edit-preview-hidden", state.hudEditing && a.mode === "off");
      positionCustomWidget(alertBannerEl, a);
    }

    if (bossHudEl) {
      bossHudEl.style.setProperty("--boss-scale", String(b.scale));
      bossHudEl.style.setProperty("--boss-opacity", String(b.opacity));
      bossHudEl.classList.toggle("boss-compact", Boolean(b.compact));
      positionCustomWidget(bossHudEl, b);
    }

    if (hudEl) {
      hudEl.style.setProperty("--top-hud-scale", String(t.scale));
      hudEl.style.setProperty("--top-hud-opacity", String(t.opacity));
      hudEl.classList.toggle("hud-clean-sign", Boolean(t.cleanSign));
    }

    syncHudLayoutSummary();
  }

  function getActiveHudCfg() {
    const key = state.hudEditorTarget || "rocket";
    return state.hudLayout[key] || state.hudLayout.rocket;
  }

  function selectHudEditorTarget(targetKey) {
    const valid = ["rocket", "stack", "alerts", "boss", "topHud"];
    state.hudEditorTarget = valid.includes(targetKey) ? targetKey : "rocket";
    const t = state.hudEditorTarget;

    hedTabButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-hed-target") === t);
    });
    if (rocketWidgetEl) rocketWidgetEl.classList.toggle("hud-edit-selected", t === "rocket");
    if (stackBarEl) stackBarEl.classList.toggle("hud-edit-selected", t === "stack");
    if (alertBannerEl) alertBannerEl.classList.toggle("hud-edit-selected", t === "alerts");
    if (bossHudEl) bossHudEl.classList.toggle("hud-edit-selected", t === "boss");
    if (hudEl) hudEl.classList.toggle("hud-edit-selected", t === "topHud");

    if (hedRocketOptionsEl) hedRocketOptionsEl.classList.toggle("hidden", t !== "rocket");
    if (hedAlertsOptionsEl) hedAlertsOptionsEl.classList.toggle("hidden", t !== "alerts");

    // Smart dock auto-placement: move dock to bottom when editing top-screen elements so nothing overlaps!
    if (hudEditorDockEl && !state.hudDockManualFlip) {
      const editTop = t === "alerts" || t === "boss" || t === "topHud";
      hudEditorDockEl.classList.toggle("dock-bottom", editTop);
    }

    syncHudEditorControls();
  }

  function syncHudEditorControls() {
    const t = state.hudEditorTarget || "rocket";
    const cfg = getActiveHudCfg();
    if (hedSizeSlider) {
      const limits = {
        rocket: [65, 155],
        stack: [65, 135],
        alerts: [65, 135],
        boss: [65, 130],
        topHud: [80, 115],
      }[t] || [65, 145];
      hedSizeSlider.min = String(limits[0]);
      hedSizeSlider.max = String(limits[1]);
      const pct = Math.round(cfg.scale * 100);
      hedSizeSlider.value = String(pct);
      if (hedSizeValEl) hedSizeValEl.textContent = `${pct}%`;
    }
    if (hedOpacitySlider) {
      hedOpacitySlider.min = t === "topHud" ? "40" : "35";
      const opPct = Math.round(cfg.opacity * 100);
      hedOpacitySlider.value = String(opPct);
      if (hedOpacityValEl) hedOpacityValEl.textContent = `${opPct}%`;
    }

    if (t === "rocket") {
      hedStyleButtons.forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-rocket-style") === cfg.style);
      });
      if (hedToggleVisBtn) {
        hedToggleVisBtn.classList.remove("hidden");
        hedToggleVisBtn.textContent = cfg.onlyWhenLoaded
          ? "👁️ ONLY SHOW WHEN LOADED: ON"
          : "👁️ ONLY SHOW WHEN LOADED: OFF";
        hedToggleVisBtn.classList.toggle("on", cfg.onlyWhenLoaded);
      }
    } else if (t === "stack") {
      if (hedToggleVisBtn) {
        hedToggleVisBtn.classList.remove("hidden");
        hedToggleVisBtn.textContent = cfg.hidden
          ? "👁️ UPGRADE BAR IN GAME: HIDDEN"
          : "👁️ UPGRADE BAR IN GAME: SHOWN";
        hedToggleVisBtn.classList.toggle("on", !cfg.hidden);
      }
    } else if (t === "alerts") {
      hedAlertModeButtons.forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-alert-mode") === cfg.mode);
      });
      if (hedToggleDmgBtn) {
        hedToggleDmgBtn.textContent = cfg.damageNumbers ? "💥 DMG NUMBERS: ON" : "💥 DMG NUMBERS: OFF";
        hedToggleDmgBtn.classList.toggle("on", cfg.damageNumbers);
      }
      if (hedToggleFloatBtn) {
        hedToggleFloatBtn.textContent = cfg.floatingText ? "✨ TEXT POPUPS: ON" : "✨ TEXT POPUPS: OFF";
        hedToggleFloatBtn.classList.toggle("on", cfg.floatingText);
      }
      if (hedToggleVisBtn) hedToggleVisBtn.classList.add("hidden");
    } else if (t === "boss") {
      if (hedToggleVisBtn) {
        hedToggleVisBtn.classList.remove("hidden");
        hedToggleVisBtn.textContent = cfg.compact
          ? "📏 COMPACT BOSS BAR: ON"
          : "📏 COMPACT BOSS BAR: OFF";
        hedToggleVisBtn.classList.toggle("on", cfg.compact);
      }
    } else if (t === "topHud") {
      if (hedToggleVisBtn) {
        hedToggleVisBtn.classList.remove("hidden");
        hedToggleVisBtn.textContent = cfg.cleanSign
          ? "🧼 MINIMAL HIGHWAY SIGN: ON"
          : "🧼 MINIMAL HIGHWAY SIGN: OFF";
        hedToggleVisBtn.classList.toggle("on", cfg.cleanSign);
      }
    }
  }

  let savedAlertPreviewState = null;

  function openHudEditor() {
    if (!hudEditorDockEl) return;
    sound.unlock(true);
    state.hudEditing = true;
    state.hudDockManualFlip = false;
    document.body.classList.add("hud-editing");
    overlayPause.classList.add("hidden");
    overlayStart.classList.add("hidden");

    // Show live HUD, Rocket, Upgrade Stack, Boss Bar, and Wave Popup preview so EVERY element can be dragged & styled!
    hudEl.classList.remove("hidden");
    if (stackBarEl) {
      stackBarEl.classList.remove("hidden", "hud-user-hidden");
      stackBarEl.classList.add("hud-edit-target");
    }
    if (rocketWidgetEl) {
      rocketWidgetEl.classList.remove("hidden", "empty", "rocket-auto-hidden");
      rocketWidgetEl.classList.add("ready", "hud-edit-target");
      if (rocketCountEl) rocketCountEl.textContent = "x2";
      if (rocketStatusEl) rocketStatusEl.textContent = "DRAG TO MOVE • TAP TO SELECT";
    }
    if (alertBannerEl) {
      savedAlertPreviewState = {
        text: alertBannerEl.textContent,
        wasHidden: alertBannerEl.classList.contains("hidden"),
        wasDanger: alertBannerEl.classList.contains("danger"),
      };
      alertBannerEl.textContent = "WAVE 3 — BOSS INBOUND!";
      alertBannerEl.classList.remove("hidden", "danger");
      alertBannerEl.classList.add("hud-edit-target");
    }
    if (bossHudEl) {
      bossHudEl.classList.remove("hidden");
      bossHudEl.classList.add("hud-edit-target");
    }

    hudEditorDockEl.classList.remove("hidden", "dragging-away", "dock-bottom");
    selectHudEditorTarget("rocket");
    applyHudLayout();
    requestAnimationFrame(applyHudLayout);
  }

  function closeHudEditor() {
    if (!state.hudEditing) return;
    saveHudLayout();
    state.hudEditing = false;
    document.body.classList.remove("hud-editing");
    if (hudEditorDockEl) hudEditorDockEl.classList.add("hidden");

    [rocketWidgetEl, stackBarEl, alertBannerEl, bossHudEl, hudEl].forEach((el) => {
      if (el) el.classList.remove("hud-edit-target", "hud-edit-selected", "hud-edit-preview-hidden");
    });

    if (alertBannerEl && savedAlertPreviewState) {
      alertBannerEl.textContent = savedAlertPreviewState.text;
      alertBannerEl.classList.toggle("danger", savedAlertPreviewState.wasDanger);
      alertBannerEl.classList.toggle("hidden", savedAlertPreviewState.wasHidden || state.alertTimer <= 0);
      savedAlertPreviewState = null;
    }

    if (state.settingsReturnTo === "start") {
      hudEl.classList.add("hidden");
      if (stackBarEl) stackBarEl.classList.add("hidden");
      if (rocketWidgetEl) rocketWidgetEl.classList.add("hidden");
      if (bossHudEl) bossHudEl.classList.add("hidden");
      if (alertBannerEl) alertBannerEl.classList.add("hidden");
    } else {
      if (bossHudEl && !getActiveBoss()) bossHudEl.classList.add("hidden");
      if (state.player) syncHud();
    }
    applyHudLayout();

    // Return seamlessly to Settings panel
    pauseMainView.classList.add("hidden");
    pauseSettingsView.classList.remove("hidden");
    overlayPause.classList.remove("hidden");
  }

  function bindHudEditorDrag(el, targetKey) {
    if (!el) return;
    let dragging = false;
    let dragPointerId = null;
    let offX = 0;
    let offY = 0;

    el.addEventListener("pointerdown", (e) => {
      if (!state.hudEditing) return;
      e.preventDefault();
      e.stopPropagation();
      selectHudEditorTarget(targetKey);
      dragging = true;
      dragPointerId = e.pointerId;
      try { el.setPointerCapture(e.pointerId); } catch (_) {}
      const rect = el.getBoundingClientRect();
      offX = e.clientX - (rect.left + rect.width * 0.5);
      offY = e.clientY - (rect.top + rect.height * 0.5);
      if (hudEditorDockEl) hudEditorDockEl.classList.add("dragging-away");
    });

    el.addEventListener("pointermove", (e) => {
      if (!dragging || !state.hudEditing || e.pointerId !== dragPointerId) return;
      e.preventDefault();
      const vw = view.width || window.innerWidth;
      const vh = view.height || window.innerHeight;
      const cx = e.clientX - offX;
      const cy = e.clientY - offY;
      const cfg = state.hudLayout[targetKey];
      if (!cfg) return;
      cfg.customPos = true;
      cfg.xPct = clamp((cx / vw) * 100, 2, 98);
      cfg.yPct = clamp((cy / vh) * 100, 6, 96);
      applyHudLayout();
    });

    const finishDrag = (e) => {
      if (!dragging || (dragPointerId !== null && e.pointerId !== dragPointerId)) return;
      dragging = false;
      dragPointerId = null;
      if (hudEditorDockEl) hudEditorDockEl.classList.remove("dragging-away");
      saveHudLayout();
    };
    el.addEventListener("pointerup", finishDrag);
    el.addEventListener("pointercancel", finishDrag);
  }

  // Game State
  const state = {
    mode: "start", // 'start' | 'playing' | 'paused' | 'gameover'
    settingsReturnTo: "pause", // 'pause' | 'start'
    scoresReturnTo: "start", // 'start' | 'pause'
    hudEditing: false,
    hudEditorTarget: "rocket",
    hudLayout: loadHudLayout(),
    difficulty: loadDifficulty(),
    leaderboardTab: loadDifficulty(),
    controlMode: loadControlMode(), // 'drag' (Relative Drag) | 'direct' (Direct Touch-Follow)
    uiDensity: loadUiDensity(), // 'auto' | 'compact' | 'comfortable'
    playerName: loadPlayerName(),
    badges: loadBadgeState(),
    dailyBest: loadDailyBest(),
    isDailyRun: false,
    dailyDayKey: "",
    damageTakenCount: 0,
    pendingPerkDraftTimer: 0,
    hazardSpawnTimer: 16,
    convoySpawnTimer: 20,
    time: 0,
    scrollOffset: 0,
    roadSpeed: 175,
    distanceMiles: 0,
    wave: 1,
    score: 0,
    bestScores: loadBestScores(),
    announcedNewBest: false,
    runStartBest: 0,
    adminTainted: false,
    admin: {
      unlocked: false,
      godMode: false,
      sandboxMode: false,
      freezeSpawns: false,
      panelOpen: false,
    },
    weather: {
      mode: "clear", // 'clear' | 'rain' | 'snow'
      timer: 26,
      rainIntensity: 0,
      snowIntensity: 0,
      snowAccumulation: 0, // 0..1 visible ground snow buildup
      lightningFlash: 0,
      rainDrops: [],
      rainSplashes: [],
      snowFlakes: [],
      snowPatches: [],
    },
    dayNight: {
      phase: 0.14, // 0..1 cycle: Dusk -> Night -> Dawn -> Day
      nightFactor: 0,
    },
    kills: 0,
    bossesSlain: 0,
    peakSquad: 1,
    upgradesLost: 0,
    lastCause: "",
    shakeTime: 0,
    shakeMag: 0,
    damageFlash: 0,
    alertTimer: 0,
    waveTimer: 0,
    zombieSpawnTimer: 0,
    upgradeSpawnTimer: 0,
    barrelSpawnTimer: 6.5,
    upgradeEventCount: 0,
    zombieGroanTimer: 2.5,
    gantryTimer: 5,
    wreckTimer: 0.6,
    player: null,
    bullets: [],
    rockets: [],
    shockwaves: [],
    barrels: [],
    roadHazards: [],
    convoys: [],
    airstrikes: [],
    tracerLines: [],
    acidPuddles: [],
    bossWarnings: [],
    thrownWrecks: [],
    zombies: [],
    upgrades: [],
    particles: [],
    decals: [],
    floatingTexts: [],
    damageNumbers: [],
    wrecks: [],
    gantries: [],
    embers: [],
    roadMarks: [],
  };

  function getDiff() {
    return DIFFICULTIES[state.difficulty] || DIFFICULTIES.normal;
  }

  function createPlayer() {
    const startY = getPlayerAnchorY();
    return {
      x: view.width / 2,
      y: startY,
      prevX: view.width / 2,
      prevY: startY,
      moveSpeed: 460,
      coreRadius: 21,
      hp: 100,
      maxHp: 100,
      weaponTier: 0,
      overclockDamage: 0, // part of 'weapon' upgrade category when max tier
      soldiers: 1,
      maxSoldiers: 8,
      fireRateBonus: 0, // additive multiplier e.g. 0.2 => +20%
      damageBonus: 0,
      fireCooldown: 0,
      rocketAmmo: 0,
      rocketCooldown: 0,
      killStreak: 0,
      overdriveCharge: 0, // 0..100
      overdriveTimer: 0, // > 0 => OVERDRIVE ACTIVE
      recoveryShieldTimer: 0, // > 0 => 3-second post-damage Recovery Shield
      invulnTimer: 0,
      recoil: 0,
      muzzleFlash: 0,
      // Ordered list of active unique upgrade categories: oldest -> newest.
      // Taking damage WIPES the ENTIRE category at the top (end) of this list!
      upgradeOrder: [],
      perks: {
        cryo: 0,
        cluster: 0,
        ricochet: 0,
        kevlar: 0,
        medic: 0,
        incendiary: 0,
      },
      medicKillCounter: 0,
    };
  }

  function initAmbientWorld() {
    state.embers = [];
    for (let i = 0; i < 42; i++) {
      state.embers.push({
        x: Math.random() * view.width,
        y: Math.random() * view.height,
        size: rand(1.2, 3.2),
        vx: rand(16, 48),
        vy: rand(45, 115),
        alpha: rand(0.25, 0.8),
        isFire: Math.random() < 0.35,
      });
    }

    state.roadMarks = [];
    for (let i = 0; i < 24; i++) {
      state.roadMarks.push(makeRoadMark(rand(-100, view.height + 100)));
    }

    state.wrecks = [];
    for (let i = 0; i < 6; i++) {
      state.wrecks.push(makeWreck(rand(-120, view.height + 100)));
    }

    initWeatherParticles();
  }

  function initWeatherParticles() {
    const wt = state.weather;
    wt.rainDrops = [];
    for (let i = 0; i < 95; i++) {
      wt.rainDrops.push({
        x: Math.random() * view.width,
        y: Math.random() * view.height,
        len: rand(16, 30),
        speed: rand(680, 980),
        vx: rand(-140, -90),
        alpha: rand(0.28, 0.65),
      });
    }
    wt.snowFlakes = [];
    for (let i = 0; i < 95; i++) {
      wt.snowFlakes.push({
        x: Math.random() * view.width,
        y: Math.random() * view.height,
        r: rand(1.4, 4.1),
        vy: rand(42, 118),
        vx: rand(-35, 25),
        swayPhase: rand(0, Math.PI * 2),
        swayAmp: rand(14, 38),
        alpha: rand(0.45, 0.92),
      });
    }
    wt.snowPatches = [];
    for (let i = 0; i < 26; i++) {
      wt.snowPatches.push(makeSnowPatch(rand(-100, view.height + 100)));
    }
  }

  function makeSnowPatch(y) {
    const edgeBias = Math.random();
    let x;
    if (edgeBias < 0.42) {
      x = view.roadLeft + rand(4, view.roadWidth * 0.24);
    } else if (edgeBias < 0.84) {
      x = view.roadRight - rand(4, view.roadWidth * 0.24);
    } else {
      x = rand(view.roadLeft + 24, view.roadRight - 24);
    }
    return {
      x,
      y,
      rx: rand(20, 56),
      ry: rand(10, 26),
      rot: rand(-0.35, 0.35),
      alpha: rand(0.45, 0.85),
    };
  }

  function setWeather(mode, announce) {
    const wt = state.weather;
    wt.mode = mode;
    wt.timer = rand(28, 42);
    if (announce && state.mode === "playing") {
      if (mode === "rain") {
        showAlert("🌧️ STORM ROLLING IN — HEAVY RAIN", false, 2.2);
      } else if (mode === "snow") {
        showAlert("❄️ BLIZZARD — SNOW BUILDING ON HIGHWAY", false, 2.4);
      } else {
        showAlert("☀️ SKIES CLEARING", false, 1.8);
      }
    }
    syncHud();
  }

  function cycleWeather(announce) {
    const order = ["clear", "rain", "snow"];
    const next = order[(order.indexOf(state.weather.mode) + 1) % order.length];
    setWeather(next, announce);
  }

  function updateDayNight(dt) {
    // Smooth 95-second apocalyptic Dusk -> Night -> Dawn -> Day cycle
    if (state.mode === "playing") {
      state.dayNight.phase = (state.dayNight.phase + dt / 95) % 1;
    }
    const ph = state.dayNight.phase;
    // Peak darkness between phase 0.38 and 0.68
    let nf = 0;
    if (ph >= 0.25 && ph < 0.42) {
      nf = (ph - 0.25) / 0.17;
    } else if (ph >= 0.42 && ph <= 0.68) {
      nf = 1;
    } else if (ph > 0.68 && ph <= 0.85) {
      nf = 1 - (ph - 0.68) / 0.17;
    }
    state.dayNight.nightFactor = clamp(nf, 0, 1);
  }

  function cycleDayNight() {
    // Jump cleanly between Dusk -> Night -> Day for instant testing
    if (state.dayNight.nightFactor < 0.5) {
      state.dayNight.phase = 0.52;
      state.dayNight.nightFactor = 1;
      showAlert("🌙 NIGHT FALLS — TACTICAL HEADLIGHTS ON!", false, 2.0);
    } else {
      state.dayNight.phase = 0.12;
      state.dayNight.nightFactor = 0;
      showAlert("🌅 DUSK LIGHT RESTORED", false, 1.6);
    }
    syncHud();
  }

  function updateWeather(dt) {
    const wt = state.weather;

    // Naturally cycle weather every 28-42s during active runs
    if (state.mode === "playing") {
      wt.timer -= dt;
      if (wt.timer <= 0) {
        const candidates = ["clear", "rain", "snow"].filter((m) => m !== wt.mode);
        const pick = candidates[randInt(0, candidates.length - 1)];
        setWeather(pick, true);
      }
    }

    // Smoothly ramp intensities
    const targetRain = wt.mode === "rain" ? 1 : 0;
    const targetSnow = wt.mode === "snow" ? 1 : 0;
    wt.rainIntensity += (targetRain - wt.rainIntensity) * Math.min(1, dt * 1.4);
    wt.snowIntensity += (targetSnow - wt.snowIntensity) * Math.min(1, dt * 1.2);

    // Snow builds up on the ground during snow, and gradually melts when clear/rain
    if (wt.mode === "snow") {
      wt.snowAccumulation = clamp(wt.snowAccumulation + dt * 0.065, 0, 1);
    } else if (wt.mode === "rain") {
      wt.snowAccumulation = clamp(wt.snowAccumulation - dt * 0.14, 0, 1);
    } else {
      wt.snowAccumulation = clamp(wt.snowAccumulation - dt * 0.055, 0, 1);
    }

    // Subtle occasional distant lightning flash during heavy rain
    if (wt.lightningFlash > 0) {
      wt.lightningFlash = Math.max(0, wt.lightningFlash - dt * 3.2);
    } else if (wt.rainIntensity > 0.7 && Math.random() < dt * 0.11) {
      wt.lightningFlash = rand(0.22, 0.45);
    }

    // Scroll ground snow patches North -> South with the highway
    if (wt.snowAccumulation > 0.01) {
      const roadScroll = state.mode === "playing" ? state.roadSpeed : 90;
      for (const sp of wt.snowPatches) {
        sp.y += roadScroll * dt;
        if (sp.y > view.height + 60) {
          Object.assign(sp, makeSnowPatch(-60));
        }
      }
    }

    // Animate falling rain streaks & splashes
    if (wt.rainIntensity > 0.02) {
      for (const r of wt.rainDrops) {
        r.x += r.vx * dt;
        r.y += r.speed * dt;
        if (r.y > view.height + 30 || r.x < -40) {
          r.y = rand(-40, -5);
          r.x = rand(0, view.width + 120);
        }
      }
      if (wt.rainSplashes.length < 28 && Math.random() < wt.rainIntensity * 0.85) {
        wt.rainSplashes.push({
          x: rand(view.roadLeft + 8, view.roadRight - 8),
          y: rand(40, view.height - 40),
          life: 0.24,
          maxLife: 0.24,
        });
      }
    }
    for (let i = wt.rainSplashes.length - 1; i >= 0; i--) {
      const s = wt.rainSplashes[i];
      s.y += (state.mode === "playing" ? state.roadSpeed : 80) * dt;
      s.life -= dt;
      if (s.life <= 0) wt.rainSplashes.splice(i, 1);
    }

    // Animate drifting snowflakes
    if (wt.snowIntensity > 0.02) {
      for (const f of wt.snowFlakes) {
        f.swayPhase += dt * 2.2;
        f.x += (f.vx + Math.sin(f.swayPhase) * f.swayAmp) * dt;
        f.y += f.vy * dt;
        if (f.y > view.height + 15) {
          f.y = -12;
          f.x = Math.random() * view.width;
        }
        if (f.x < -15) f.x = view.width + 10;
        if (f.x > view.width + 15) f.x = -10;
      }
    }
  }

  function makeRoadMark(y) {
    const kind = Math.random() < 0.55 ? "crack" : Math.random() < 0.7 ? "patch" : "oil";
    return {
      kind,
      x: rand(view.roadLeft + 24, view.roadRight - 24),
      y,
      w: rand(22, 62),
      h: rand(14, 48),
      rot: rand(-0.4, 0.4),
    };
  }

  function makeWreck(y) {
    const side = Math.random() < 0.5 ? -1 : 1;
    const margin = rand(26, 95);
    const x = side < 0 ? view.roadLeft - margin - 26 : view.roadRight + margin + 26;
    const isTruck = Math.random() < 0.25;
    const palette = ["#5c3a2e", "#4b5563", "#57534e", "#6b3c2c", "#3f4f44", "#784421"];
    return {
      x,
      y,
      w: isTruck ? 42 : 30,
      h: isTruck ? 94 : 58,
      rot: rand(-0.55, 0.55),
      color: palette[randInt(0, palette.length - 1)],
      smoking: Math.random() < 0.45,
      smokeTimer: rand(0, 0.3),
    };
  }

  function makeGantry() {
    const signs = [
      ["INTERSTATE 66 SOUTH", "QUARANTINE CHECKPOINT 4 MI"],
      ["BIOHAZARD ZONE", "BOSS SIGHTINGS EVERY 3 WAVES"],
      ["EVACUATION ROUTE", "HOLD THE SOUTHBOUND LANES"],
      ["CAUTION: ROADBLOCKS", "SHOOT BARRIERS FOR SUPPLIES"],
    ];
    const pick = signs[randInt(0, signs.length - 1)];
    return {
      y: -90,
      line1: pick[0],
      line2: pick[1],
    };
  }

  function getSoldierOffsets(count) {
    const clamped = clamp(Math.floor(count) || 1, 1, 24);
    const layouts = {
      1: [[0, 0]],
      2: [[-20, 2], [20, 2]],
      3: [[0, -10], [-26, 10], [26, 10]],
      4: [[-16, -9], [16, -9], [-32, 14], [32, 14]],
      5: [[0, -14], [-24, 4], [24, 4], [-38, 22], [38, 22]],
      6: [[-15, -13], [15, -13], [-32, 6], [32, 6], [-20, 24], [20, 24]],
      7: [[0, -16], [-24, -2], [24, -2], [-40, 14], [40, 14], [-18, 28], [18, 28]],
      8: [[-14, -15], [14, -15], [-32, 1], [32, 1], [-44, 18], [44, 18], [-19, 30], [19, 30]],
    };
    if (layouts[clamped]) return layouts[clamped];

    // Dynamic tactical grid for Admin / Sandbox squads (> 8 soldiers)
    const result = [];
    const cols = Math.min(6, Math.ceil(Math.sqrt(clamped * 1.4)));
    const rows = Math.ceil(clamped / cols);
    let idx = 0;
    for (let r = 0; r < rows; r++) {
      const inRow = Math.min(cols, clamped - idx);
      const spacingX = 24;
      const spacingY = 18;
      const startX = -((inRow - 1) * spacingX) / 2;
      const y = (r - (rows - 1) / 2) * spacingY;
      for (let c = 0; c < inRow; c++) {
        result.push([startX + c * spacingX, y]);
        idx++;
      }
    }
    return result;
  }

  function getStreakMultiplier() {
    const s = state.player ? state.player.killStreak : 0;
    if (s >= 45) return 4;
    if (s >= 25) return 3;
    if (s >= 10) return 2;
    return 1;
  }

  function getEffectiveFireRate() {
    const p = state.player;
    const base = WEAPONS[p.weaponTier].fireRate;
    const odMult = p.overdriveTimer > 0 ? 1.45 : 1.0;
    return base * (1 + p.fireRateBonus) * odMult;
  }

  function getEffectiveDamage() {
    const p = state.player;
    const odMult = p.overdriveTimer > 0 ? 1.35 : 1.0;
    return Math.round((WEAPONS[p.weaponTier].damage + p.damageBonus + p.overclockDamage) * odMult);
  }

  function getBaseSquadDpsEstimate() {
    const p = state.player;
    const w = WEAPONS[p.weaponTier];
    const baseRate = w.fireRate * (1 + p.fireRateBonus);
    const baseDmg = Math.round(w.damage + p.damageBonus + p.overclockDamage);
    return p.soldiers * baseRate * baseDmg * w.pellets;
  }

  function getSquadDpsEstimate() {
    const w = WEAPONS[state.player.weaponTier];
    return state.player.soldiers * getEffectiveFireRate() * getEffectiveDamage() * w.pellets;
  }

  function getActiveBoss() {
    for (let i = 0; i < state.zombies.length; i++) {
      if (state.zombies[i].isBoss) return state.zombies[i];
    }
    return null;
  }

  // ==================== SETTINGS & DIFFICULTY UI ====================
  function setupSettingsUI() {
    const vols = sound.getVolumes();
    const channels = ["master", "weapons", "music", "zombies", "footsteps", "damage"];

    channels.forEach((ch) => {
      const slider = document.getElementById(`vol-${ch}`);
      const valEl = document.getElementById(`val-${ch}`);
      if (!slider || !valEl) return;
      const pct = Math.round((vols[ch] !== undefined ? vols[ch] : 0.8) * 100);
      slider.value = String(pct);
      valEl.textContent = `${pct}%`;

      slider.addEventListener("input", () => {
        sound.init();
        const v = Number(slider.value);
        valEl.textContent = `${v}%`;
        sound.setVolume(ch, v / 100);
      });
    });

    diffButtons.forEach((btn) => {
      const key = btn.getAttribute("data-diff");
      btn.classList.toggle("active", key === state.difficulty);
      btn.addEventListener("click", () => {
        sound.unlock(true);
        setDifficulty(key);
      });
    });

    controlButtons.forEach((btn) => {
      const modeKey = btn.getAttribute("data-ctrl");
      btn.classList.toggle("active", modeKey === state.controlMode);
      btn.addEventListener("click", () => {
        sound.unlock(true);
        setControlMode(modeKey);
      });
    });
    syncControlModeUI();

    densityButtons.forEach((btn) => {
      const dKey = btn.getAttribute("data-density");
      btn.classList.toggle("active", dKey === state.uiDensity);
      btn.addEventListener("click", () => {
        sound.unlock(true);
        setUiDensity(dKey);
      });
    });
    document.documentElement.dataset.uiDensity = state.uiDensity;
    syncDeviceProfileUI();

    btnTestAudio.addEventListener("click", () => {
      sound.playTestChime();
    });

    // Editable Survivor Callsign in Settings
    const handleSettingsNameSave = () => {
      if (!settingsNameInput) return;
      const saved = savePlayerName(settingsNameInput.value);
      if (!saved) {
        if (settingsNameError) {
          settingsNameError.textContent = "Callsign must be 2–16 characters.";
          settingsNameError.classList.remove("hidden");
        }
        return;
      }
      if (settingsNameError) settingsNameError.classList.add("hidden");
      if (settingsNameSaved) {
        settingsNameSaved.classList.remove("hidden");
        setTimeout(() => settingsNameSaved.classList.add("hidden"), 1800);
      }
      sound.playUpgradeCollect();
    };
    if (btnSettingsNameSave) {
      btnSettingsNameSave.addEventListener("click", handleSettingsNameSave);
    }
    if (settingsNameInput) {
      settingsNameInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          handleSettingsNameSave();
        }
      });
    }

    // First-time required Callsign registration modal
    if (nameSetupForm && nameSetupInput) {
      nameSetupForm.addEventListener("submit", (e) => {
        e.preventDefault();
        sound.unlock(true);
        const saved = savePlayerName(nameSetupInput.value);
        if (!saved) {
          if (nameSetupError) {
            nameSetupError.textContent = "Please enter a name (2–16 characters).";
            nameSetupError.classList.remove("hidden");
          }
          nameSetupInput.focus();
          return;
        }
        if (nameSetupError) nameSetupError.classList.add("hidden");
        if (overlayName) overlayName.classList.add("hidden");
        sound.playUpgradeCollect();
      });
    }

    // Admin access unlock (Password: "3445")
    btnAdminUnlockOpen.addEventListener("click", () => {
      adminPasswordBoxEl.classList.toggle("hidden");
      adminAuthMsgEl.classList.add("hidden");
      if (!adminPasswordBoxEl.classList.contains("hidden")) {
        adminPasswordInputEl.value = "";
        adminPasswordInputEl.focus();
      }
    });

    const attemptAdminUnlock = () => {
      const code = (adminPasswordInputEl.value || "").trim();
      if (code === ADMIN_PASSCODE) {
        state.admin.unlocked = true;
        adminPasswordInputEl.value = "";
        adminPasswordBoxEl.classList.add("hidden");
        adminAuthMsgEl.classList.add("hidden");
        sound.playUpgradeCollect();
        syncAdminUI();
      } else {
        adminAuthMsgEl.textContent = "ACCESS DENIED — INVALID PASSWORD";
        adminAuthMsgEl.classList.remove("hidden");
        sound.playPlayerDamage(false);
        adminPasswordInputEl.select();
      }
    };

    btnAdminSubmit.addEventListener("click", attemptAdminUnlock);
    adminPasswordInputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        attemptAdminUnlock();
      }
    });

    btnAdminLock.addEventListener("click", () => {
      state.admin.unlocked = false;
      state.admin.godMode = false;
      state.admin.sandboxMode = false;
      state.admin.freezeSpawns = false;
      state.admin.panelOpen = false;
      syncAdminUI();
    });

    btnLaunchSandbox.addEventListener("click", () => {
      if (!state.admin.unlocked) return;
      startNewRun(true);
    });

    btnAdminHud.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!state.admin.unlocked) return;
      state.admin.panelOpen = !state.admin.panelOpen;
      if (state.admin.panelOpen) syncAdminInputsFromPlayer();
      syncAdminUI();
    });

    btnAdminClose.addEventListener("click", () => {
      state.admin.panelOpen = false;
      syncAdminUI();
    });

    admGodBtn.addEventListener("click", () => {
      if (!state.admin.unlocked) return;
      state.admin.godMode = !state.admin.godMode;
      if (state.admin.godMode) markAdminTainted();
      syncAdminUI();
      syncHud();
      showAlert(state.admin.godMode ? "🛡️ GOD MODE: ON (NO SCORE SAVE)" : "🛡️ GOD MODE: OFF", false, 1.5);
    });

    admSandboxBtn.addEventListener("click", () => {
      if (!state.admin.unlocked) return;
      state.admin.sandboxMode = !state.admin.sandboxMode;
      if (state.admin.sandboxMode) markAdminTainted();
      syncAdminUI();
      syncHud();
      showAlert(state.admin.sandboxMode ? "🧪 SANDBOX MODE: ON (HIGH SCORE DISABLED)" : "🧪 SANDBOX MODE: OFF", false, 1.8);
    });

    admFreezeSpawnsBtn.addEventListener("click", () => {
      if (!state.admin.unlocked) return;
      state.admin.freezeSpawns = !state.admin.freezeSpawns;
      if (state.admin.freezeSpawns) markAdminTainted();
      syncAdminUI();
      showAlert(state.admin.freezeSpawns ? "⏸ HORDE SPAWNS PAUSED" : "▶ HORDE SPAWNS RESUMED", false, 1.4);
    });

    admApplyBtn.addEventListener("click", applyAdminStats);

    admSpawnBossBtn.addEventListener("click", () => {
      if (!state.admin.unlocked || state.mode !== "playing") return;
      markAdminTainted();
      spawnBossZombie(Math.max(3, state.wave));
    });

    admSpawnCrateBtn.addEventListener("click", () => {
      if (!state.admin.unlocked || state.mode !== "playing") return;
      markAdminTainted();
      spawnSingleUpgrade(randInt(0, view.laneCount - 1), true);
      showAlert("📦 SPAWNED TEST CRATE", false, 1.2);
    });

    admWeatherBtn.addEventListener("click", () => {
      if (!state.admin.unlocked) return;
      cycleWeather(true);
    });

    if (admDayNightBtn) {
      admDayNightBtn.addEventListener("click", () => {
        if (!state.admin.unlocked) return;
        cycleDayNight();
      });
    }

    if (admSpawnBarrelsBtn) {
      admSpawnBarrelsBtn.addEventListener("click", () => {
        if (!state.admin.unlocked || state.mode !== "playing") return;
        markAdminTainted();
        spawnFuelBarrel(true);
        showAlert("🛢️ SPAWNED EXPLOSIVE FUEL BARRELS", false, 1.3);
      });
    }

    if (admSpawnChoiceBtn) {
      admSpawnChoiceBtn.addEventListener("click", () => {
        if (!state.admin.unlocked || state.mode !== "playing") return;
        markAdminTainted();
        spawnChoiceBarricade();
      });
    }

    if (admAirstrikeBtn) {
      admAirstrikeBtn.addEventListener("click", () => {
        if (!state.admin.unlocked || state.mode !== "playing") return;
        markAdminTainted();
        triggerAirstrike();
      });
    }

    if (admSpawnConvoyBtn) {
      admSpawnConvoyBtn.addEventListener("click", () => {
        if (!state.admin.unlocked || state.mode !== "playing") return;
        markAdminTainted();
        spawnMilitaryConvoy();
      });
    }

    if (admSpawnSemiBtn) {
      admSpawnSemiBtn.addEventListener("click", () => {
        if (!state.admin.unlocked || state.mode !== "playing") return;
        markAdminTainted();
        spawnJackknifedSemi(true);
      });
    }

    if (admPerkDraftBtn) {
      admPerkDraftBtn.addEventListener("click", () => {
        if (!state.admin.unlocked || state.mode !== "playing") return;
        markAdminTainted();
        openPerkDraft();
      });
    }

    renderBadgesPicker();
    admClearZombiesBtn.addEventListener("click", () => {
      if (!state.admin.unlocked || state.mode !== "playing") return;
      markAdminTainted();
      state.zombies = [];
      sound.setBossMode(false);
      syncHud();
      showAlert("💀 CLEARED ALL ZOMBIES", false, 1.3);
    });

    syncAdminUI();
  }

  function markAdminTainted() {
    if (!state.adminTainted) {
      state.adminTainted = true;
      if (sandboxPillEl) sandboxPillEl.classList.remove("hidden");
    }
  }

  function syncAdminInputsFromPlayer() {
    const p = state.player;
    if (!p) return;
    admWeaponEl.value = String(p.weaponTier);
    admSoldiersEl.value = String(p.soldiers);
    admFirerateEl.value = String(Math.round(p.fireRateBonus * 100));
    admDamageEl.value = String(Math.round(p.damageBonus));
    admRocketsEl.value = String(p.rocketAmmo);
    admHpEl.value = String(Math.ceil(p.hp));
  }

  function applyAdminStats() {
    const p = state.player;
    if (!state.admin.unlocked || !p) return;
    markAdminTainted();

    const tier = clamp(parseInt(admWeaponEl.value, 10) || 0, 0, WEAPONS.length - 1);
    const soldiers = clamp(parseInt(admSoldiersEl.value, 10) || 1, 1, 24);
    const frPct = clamp(parseInt(admFirerateEl.value, 10) || 0, 0, 2000);
    const dmg = clamp(parseInt(admDamageEl.value, 10) || 0, 0, 9999);
    const rockets = clamp(parseInt(admRocketsEl.value, 10) || 0, 0, 999);
    const hp = clamp(parseInt(admHpEl.value, 10) || 100, 1, 9999);

    p.weaponTier = tier;
    p.soldiers = soldiers;
    p.maxSoldiers = Math.max(8, soldiers);
    p.fireRateBonus = frPct / 100;
    p.damageBonus = dmg;
    p.rocketAmmo = rockets;
    p.maxHp = Math.max(100, hp);
    p.hp = hp;

    // Keep upgradeOrder clean with currently active categories
    p.upgradeOrder = [];
    if (p.weaponTier > 0) p.upgradeOrder.push("weapon");
    if (p.soldiers > 1) p.upgradeOrder.push("soldier");
    if (p.fireRateBonus > 0) p.upgradeOrder.push("firerate");
    if (p.damageBonus > 0) p.upgradeOrder.push("damage");

    sound.playUpgradeCollect();
    syncHud();
    syncUpgradeStackUI();
    showAlert("🛠 ADMIN STATS APPLIED (SANDBOX)", false, 1.5);
  }

  function syncAdminUI() {
    const unlocked = state.admin.unlocked;
    if (adminLockBadgeEl) {
      adminLockBadgeEl.textContent = unlocked ? "🔓 UNLOCKED" : "🔒 LOCKED";
      adminLockBadgeEl.classList.toggle("unlocked", unlocked);
    }
    if (adminLockedAreaEl) adminLockedAreaEl.classList.toggle("hidden", unlocked);
    if (adminUnlockedAreaEl) adminUnlockedAreaEl.classList.toggle("hidden", !unlocked);
    if (btnAdminHud) btnAdminHud.classList.toggle("hidden", !unlocked);
    if (adminPanelEl) {
      adminPanelEl.classList.toggle("hidden", !unlocked || !state.admin.panelOpen || state.mode !== "playing");
    }
    if (admGodBtn) {
      admGodBtn.textContent = `🛡️ GOD MODE: ${state.admin.godMode ? "ON" : "OFF"}`;
      admGodBtn.classList.toggle("active", state.admin.godMode);
    }
    if (admSandboxBtn) {
      admSandboxBtn.textContent = `🧪 SANDBOX: ${state.admin.sandboxMode ? "ON" : "OFF"}`;
      admSandboxBtn.classList.toggle("active", state.admin.sandboxMode);
    }
    if (admFreezeSpawnsBtn) {
      admFreezeSpawnsBtn.textContent = `⏸ PAUSE SPAWNS: ${state.admin.freezeSpawns ? "ON" : "OFF"}`;
      admFreezeSpawnsBtn.classList.toggle("active", state.admin.freezeSpawns);
    }
    if (sandboxPillEl) {
      const tainted = state.adminTainted || state.admin.sandboxMode || state.admin.godMode;
      sandboxPillEl.classList.toggle("hidden", !tainted);
    }
  }

  function setDifficulty(key) {
    if (!DIFFICULTIES[key]) return;
    state.difficulty = key;
    try {
      localStorage.setItem(STORAGE_DIFF_KEY, key);
    } catch (_) {}
    diffButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-diff") === key);
    });
    hudDiffEl.textContent = DIFFICULTIES[key].label;
    hudBestEl.textContent = getCurrentBestScore(key).toLocaleString();
    syncStartBestBadge();
    syncScoresModal();
  }

  function setControlMode(modeKey) {
    const clean = modeKey === "direct" ? "direct" : "drag";
    state.controlMode = clean;
    try {
      localStorage.setItem(STORAGE_CONTROL_KEY, clean);
    } catch (_) {}
    syncControlModeUI();
  }

  function syncControlModeUI() {
    const isDirect = state.controlMode === "direct";
    const label = isDirect ? "DIRECT FOLLOW" : "RELATIVE DRAG";
    controlButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-ctrl") === state.controlMode);
    });
    if (controlsActivePillEl) controlsActivePillEl.textContent = label;
    if (startControlModeLabelEl) startControlModeLabelEl.textContent = label;
    if (startControlMoveHintEl) {
      startControlMoveHintEl.textContent = isDirect ? "Tap/Hold Road / WASD" : "Slide / WASD";
    }
  }

  function openSettings(from, scrollToControls) {
    sound.unlock(true);
    state.settingsReturnTo = from;
    if (from === "start") {
      overlayStart.classList.add("hidden");
      overlayPause.classList.remove("hidden");
    }
    pauseMainView.classList.add("hidden");
    pauseSettingsView.classList.remove("hidden");
    if (scrollToControls && settingsControlsSectionEl) {
      requestAnimationFrame(() => {
        settingsControlsSectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  function closeSettings() {
    pauseSettingsView.classList.add("hidden");
    if (state.settingsReturnTo === "start") {
      overlayPause.classList.add("hidden");
      overlayStart.classList.remove("hidden");
    } else {
      pauseMainView.classList.remove("hidden");
    }
  }

  // ==================== BOSS-KILL ROGUELIKE PERK DRAFT ====================
  function syncPerksHud() {
    if (!activePerksBarEl || !state.player) return;
    const perks = state.player.perks || {};
    activePerksBarEl.innerHTML = "";
    let count = 0;
    PERK_DEFS.forEach((def) => {
      const stacks = perks[def.id] || 0;
      if (stacks <= 0) return;
      count++;
      const pill = document.createElement("span");
      pill.className = "perk-hud-pill";
      pill.title = `${def.title}: ${def.desc}`;
      pill.textContent = stacks > 1 ? `${def.icon} x${stacks}` : `${def.icon} ${def.title.split(" ")[0]}`;
      activePerksBarEl.appendChild(pill);
    });
    activePerksBarEl.classList.toggle("hidden", count === 0);
  }

  function openPerkDraft() {
    if (!overlayPerk || !perkChoicesGridEl || !state.player) return;
    if (state.mode !== "playing") return;
    state.mode = "perk";
    input.fireHeld = false;
    input.touchActive = false;
    input.pointerActive = false;

    const owned = state.player.perks || {};
    const unowned = PERK_DEFS.filter((d) => !(owned[d.id] > 0));
    const pool = unowned.length >= 2 ? unowned.slice() : PERK_DEFS.slice();
    const picks = [];
    for (let i = 0; i < 2 && pool.length > 0; i++) {
      const idx = Math.floor(gameRandom() * pool.length);
      picks.push(pool.splice(idx, 1)[0]);
    }

    perkChoicesGridEl.innerHTML = "";
    picks.forEach((def) => {
      const stacks = owned[def.id] || 0;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "perk-card-btn";
      btn.innerHTML =
        `<span class="perk-card-icon">${def.icon}</span>` +
        `<span class="perk-card-tag">${stacks > 0 ? `STACK LV.${stacks + 1}` : def.tag}</span>` +
        `<span class="perk-card-title">${def.title}</span>` +
        `<span class="perk-card-desc">${def.desc}</span>`;
      btn.addEventListener("click", () => selectPerk(def.id));
      perkChoicesGridEl.appendChild(btn);
    });

    overlayPerk.classList.remove("hidden");
  }

  function selectPerk(perkId) {
    const p = state.player;
    const def = PERK_DEFS.find((d) => d.id === perkId);
    if (!p || !def) return;
    sound.unlock(true);
    p.perks[perkId] = (p.perks[perkId] || 0) + 1;

    if (perkId === "kevlar") {
      p.maxHp += 45;
      p.hp = Math.min(p.maxHp, p.hp + 45);
    }

    sound.playPerkSelect();
    if (overlayPerk) overlayPerk.classList.add("hidden");
    state.mode = "playing";
    spawnFloatingText(p.x, p.y - 44, `${def.icon} ${def.title}!`, "#fde047", 20);
    showAlert(`⚡ PERK EQUIPPED: ${def.icon} ${def.title}!`, false, 2.3);
    syncPerksHud();
    syncHud();
  }

  // ==================== START / PAUSE / MAIN MENU / GAME OVER ====================
  function startNewRun(asSandbox, asDaily) {
    if (!ensurePlayerNamePrompt()) return;
    sound.unlock(true);
    sound.setBossMode(false);
    sound.startMusic();

    const isSandbox = Boolean(asSandbox && state.admin.unlocked);
    const isDaily = Boolean(asDaily && !isSandbox);
    state.isDailyRun = isDaily;
    state.dailyDayKey = isDaily ? getTodayDayKey() : "";
    if (isDaily) {
      setDifficulty("normal");
      seededRngFn = createSeededRng(`DEAD_HIGHWAY_DAILY_${state.dailyDayKey}`);
    } else {
      seededRngFn = null;
    }

    state.admin.sandboxMode = isSandbox;
    state.admin.godMode = isSandbox;
    state.admin.freezeSpawns = false;
    state.admin.panelOpen = isSandbox;
    state.adminTainted = isSandbox;

    state.mode = "playing";
    state.time = 0;
    state.scrollOffset = 0;
    state.roadSpeed = 175;
    state.distanceMiles = 0;
    state.wave = 1;
    state.score = 0;
    state.runStartBest = isDaily ? (state.dailyBest ? state.dailyBest.score : 0) : getCurrentBestScore();
    state.announcedNewBest = false;
    state.kills = 0;
    state.bossesSlain = 0;
    state.peakSquad = 1;
    state.upgradesLost = 0;
    state.damageTakenCount = 0;
    state.pendingPerkDraftTimer = 0;
    state.lastCause = "";
    state.shakeTime = 0;
    state.shakeMag = 0;
    state.damageFlash = 0;
    state.waveTimer = 0;
    state.zombieSpawnTimer = 0.7;
    state.upgradeSpawnTimer = 3.8;
    state.barrelSpawnTimer = 5.5;
    state.hazardSpawnTimer = 15;
    state.convoySpawnTimer = 18;
    state.upgradeEventCount = 0;
    state.zombieGroanTimer = 2.6;
    state.gantryTimer = 7.5;
    state.wreckTimer = 0.7;

    // Reset weather & day/night to clear dusk at run start
    state.weather.mode = "clear";
    state.weather.timer = rand(22, 34);
    state.weather.rainIntensity = 0;
    state.weather.snowIntensity = 0;
    state.weather.snowAccumulation = 0;
    state.weather.lightningFlash = 0;
    state.weather.rainSplashes = [];
    state.dayNight.phase = 0.14;
    state.dayNight.nightFactor = 0;

    state.player = createPlayer();
    input.pointerActive = false;
    input.touchActive = false;
    input.touchId = null;
    input.lastTapTime = 0;
    state.bullets = [];
    state.rockets = [];
    state.shockwaves = [];
    state.barrels = [];
    state.roadHazards = [];
    state.convoys = [];
    state.airstrikes = [];
    state.tracerLines = [];
    state.acidPuddles = [];
    state.bossWarnings = [];
    state.thrownWrecks = [];
    state.zombies = [];
    state.upgrades = [];
    state.particles = [];
    state.decals = [];
    state.floatingTexts = [];
    state.damageNumbers = [];
    state.gantries = [];

    overlayStart.classList.add("hidden");
    if (overlayDaily) overlayDaily.classList.add("hidden");
    overlayPause.classList.add("hidden");
    if (overlayPerk) overlayPerk.classList.add("hidden");
    pauseSettingsView.classList.add("hidden");
    pauseMainView.classList.remove("hidden");
    overlayGameOver.classList.add("hidden");
    hudEl.classList.remove("hidden");
    stackBarEl.classList.remove("hidden");
    rocketWidgetEl.classList.remove("hidden");
    bossHudEl.classList.add("hidden");
    if (dailyPillEl) {
      dailyPillEl.textContent = `📅 DAILY CHALLENGE • ${state.dailyDayKey}`;
      dailyPillEl.classList.toggle("hidden", !isDaily);
    }

    hudDiffEl.textContent = isDaily ? "DAILY" : getDiff().label;
    showAlert(
      isSandbox
        ? "🧪 ADMIN SANDBOX — HIGH SCORE SAVING DISABLED"
        : isDaily
        ? `📅 DAILY CHALLENGE (${state.dailyDayKey}) — SAME SEED FOR ALL!`
        : "WAVE 1 — HOLD THE HIGHWAY!",
      false,
      2.6
    );
    syncAdminInputsFromPlayer();
    syncAdminUI();
    syncPerksHud();
    syncHud();
    syncUpgradeStackUI();
    applyHudLayout();
  }

  function returnToMainMenu() {
    if (state.score > 0) {
      persistBestScore(state.score, state.wave);
    }
    sound.setBossMode(false);
    sound.stopMusic();

    state.mode = "start";
    state.admin.panelOpen = false;
    state.admin.sandboxMode = false;
    state.admin.godMode = false;
    state.admin.freezeSpawns = false;
    state.adminTainted = false;
    state.isDailyRun = false;
    seededRngFn = null;
    input.left = input.right = input.up = input.down = false;
    input.pointerActive = false;
    input.touchActive = false;
    input.fireHeld = false;

    overlayPause.classList.add("hidden");
    if (overlayDaily) overlayDaily.classList.add("hidden");
    if (overlayPerk) overlayPerk.classList.add("hidden");
    if (dailyPillEl) dailyPillEl.classList.add("hidden");
    if (activePerksBarEl) activePerksBarEl.classList.add("hidden");
    pauseSettingsView.classList.add("hidden");
    pauseMainView.classList.remove("hidden");
    overlayGameOver.classList.add("hidden");
    hudEl.classList.add("hidden");
    bossHudEl.classList.add("hidden");
    stackBarEl.classList.add("hidden");
    rocketWidgetEl.classList.add("hidden");
    alertBannerEl.classList.add("hidden");
    overlayStart.classList.remove("hidden");

    syncAdminUI();
    syncStartBestBadge();
  }

  function togglePause() {
    if (state.mode === "playing") {
      state.mode = "paused";
      pauseSettingsView.classList.add("hidden");
      pauseMainView.classList.remove("hidden");
      overlayPause.classList.remove("hidden");
      syncAdminUI();
    } else if (state.mode === "paused") {
      state.mode = "playing";
      pauseSettingsView.classList.add("hidden");
      pauseMainView.classList.remove("hidden");
      overlayPause.classList.add("hidden");
      syncAdminUI();
    }
  }

  function triggerGameOver(causeText) {
    state.mode = "gameover";
    sound.setBossMode(false);
    sound.stopMusic();

    state.lastCause = causeText || "The highway claimed your squad.";
    const wasSandbox = state.adminTainted || state.admin.sandboxMode || state.admin.godMode;
    if (!wasSandbox) {
      persistBestScore(state.score, state.wave);
    }

    goCauseEl.textContent = state.lastCause;
    goScoreEl.textContent = state.score.toLocaleString();
    if (goBestLabelEl) goBestLabelEl.textContent = `HIGH SCORE (${getDiff().label})`;
    goBestEl.textContent = getCurrentBestScore().toLocaleString();
    goKillsEl.textContent = state.kills.toLocaleString();
    goWaveEl.textContent = `W${state.wave} • ${state.distanceMiles.toFixed(1)} MI`;
    goBossesEl.textContent = String(state.bossesSlain);
    goLostEl.textContent = String(state.upgradesLost);
    if (goSandboxNoteEl) goSandboxNoteEl.classList.toggle("hidden", !wasSandbox);

    bossHudEl.classList.add("hidden");
    if (adminPanelEl) adminPanelEl.classList.add("hidden");
    overlayGameOver.classList.remove("hidden");
    syncHud();
  }

  function showAlert(text, isDanger, durationSec) {
    if (state.hudEditing) return;
    const alertCfg = state.hudLayout && state.hudLayout.alerts;
    if (alertCfg) {
      if (alertCfg.mode === "off") return;
      if (
        alertCfg.mode === "important" &&
        !isDanger &&
        !/WAVE|BOSS|DEFEATED|INBOUND|SEMI|AIRSTRIKE|DAILY|SANDBOX|NEW HIGH/i.test(String(text || ""))
      ) {
        return;
      }
    }
    alertBannerEl.textContent = text;
    alertBannerEl.classList.remove("hidden", "danger");
    if (isDanger) alertBannerEl.classList.add("danger");
    state.alertTimer = durationSec || 2.0;
    if (alertCfg && alertCfg.customPos) {
      positionCustomWidget(alertBannerEl, alertCfg);
    }
  }

  // ==================== HUD SYNC ====================
  function syncHud() {
    const p = state.player;
    if (!p) return;
    const hpPct = clamp((p.hp / p.maxHp) * 100, 0, 100);
    hpTextEl.textContent = `${Math.ceil(p.hp)} / ${p.maxHp}`;
    hpFillEl.style.width = `${hpPct}%`;
    hpTrailEl.style.width = `${hpPct}%`;
    hpTrackEl.setAttribute("aria-valuenow", String(Math.ceil(p.hp)));
    hpFillEl.classList.toggle("mid", hpPct <= 60 && hpPct > 35);
    hpFillEl.classList.toggle("low", hpPct <= 35);

    statWeaponEl.textContent = WEAPONS[p.weaponTier].name;
    statSoldiersEl.textContent = `${p.soldiers}`;
    statFirerateEl.textContent = `${getEffectiveFireRate().toFixed(1)}/s`;
    statDamageEl.textContent = `${getEffectiveDamage()}`;

    hudDiffEl.textContent = getDiff().label;
    if (hudTimeOfDayEl) {
      const nf = state.dayNight.nightFactor;
      hudTimeOfDayEl.textContent = nf >= 0.65 ? "🌙 NIGHT" : nf >= 0.2 ? "🌆 TWILIGHT" : "🌅 DUSK";
    }
    hudWaveEl.textContent = `WAVE ${state.wave}`;
    hudDistanceEl.textContent = `${state.distanceMiles.toFixed(1)} MI`;
    if (hudWeatherEl) {
      const wMap = { clear: "☀️ CLEAR", rain: "🌧️ RAIN", snow: "❄️ SNOW" };
      hudWeatherEl.textContent = wMap[state.weather.mode] || "☀️ CLEAR";
    }
    hudScoreEl.textContent = state.score.toLocaleString();
    hudKillsEl.textContent = state.kills.toLocaleString();

    // Sync Streak Multiplier & Overdrive Bar
    if (hudStreakEl && hudOverdriveLabelEl && hudOverdriveFillEl) {
      const mult = getStreakMultiplier();
      hudStreakEl.textContent = p.killStreak > 0 ? `🔥 x${mult} (${p.killStreak})` : `🔥 x1`;
      hudStreakEl.classList.toggle("hot", mult >= 2);
      const odActive = p.overdriveTimer > 0;
      const fillPct = odActive
        ? clamp((p.overdriveTimer / 6.5) * 100, 0, 100)
        : clamp(p.overdriveCharge, 0, 100);
      hudOverdriveFillEl.style.width = `${fillPct}%`;
      hudOverdriveFillEl.classList.toggle("active", odActive);
      hudOverdriveLabelEl.classList.toggle("active", odActive);
      hudOverdriveLabelEl.textContent = odActive
        ? `⚡ OVERDRIVE ${p.overdriveTimer.toFixed(1)}s`
        : `OVERDRIVE ${Math.round(p.overdriveCharge)}%`;
    }
    const canSaveBest = !state.adminTainted && !state.admin.sandboxMode && !state.admin.godMode;
    const prevBest = getCurrentBestScore();
    if (canSaveBest && (state.score > prevBest || state.wave > (state.bestScores[state.difficulty]?.wave || 0))) {
      const beatScore = state.score > prevBest;
      persistBestScore(state.score, state.wave);
      if (beatScore && state.runStartBest > 0 && !state.announcedNewBest) {
        state.announcedNewBest = true;
        showAlert(`🏆 NEW ${getDiff().label} HIGH SCORE!`, false, 2.2);
      }
    }
    hudBestEl.textContent = getCurrentBestScore().toLocaleString();

    // Sync Boss HUD bar
    const boss = getActiveBoss();
    if (boss) {
      bossHudEl.classList.remove("hidden");
      bossNameEl.textContent = `☠ ${boss.bossTitle} — WAVE ${boss.spawnWave} BOSS`;
      bossHpTextEl.textContent = `${Math.max(0, Math.ceil(boss.hp))} / ${boss.maxHp}`;
      bossBarFillEl.style.width = `${clamp((boss.hp / boss.maxHp) * 100, 0, 100)}%`;
    } else {
      bossHudEl.classList.add("hidden");
    }

    // Sync Rocket Launcher ordnance widget
    if (rocketWidgetEl && rocketCountEl && rocketStatusEl) {
      rocketCountEl.textContent = `x${p.rocketAmmo}`;
      const hasRockets = p.rocketAmmo > 0;
      rocketWidgetEl.classList.toggle("empty", !hasRockets);
      rocketWidgetEl.classList.toggle("ready", hasRockets);
      const titleEl = rocketWidgetEl.querySelector(".rocket-title");
      if (titleEl) {
        titleEl.textContent = isCompactPhone() ? (hasRockets ? "FIRE" : "ROCKET") : "ROCKET LAUNCHER";
      }
      rocketStatusEl.textContent = hasRockets
        ? "ARMED • DOUBLE-TAP OR PRESS R"
        : "RARE DROP • STACKS ROUNDS";
      if (!state.hudEditing && state.hudLayout && state.hudLayout.rocket) {
        rocketWidgetEl.classList.toggle("rocket-auto-hidden", state.hudLayout.rocket.onlyWhenLoaded && !hasRockets);
      }
    }
  }

  function formatCategorySummary(cat) {
    const p = state.player;
    const compact = isCompactPhone();
    if (cat === "weapon") {
      const oc = p.overclockDamage > 0 ? ` +${p.overclockDamage}` : "";
      return compact ? `🔫 ${WEAPONS[p.weaponTier].short}${oc}` : `WEAPON: ${WEAPONS[p.weaponTier].short}${oc}`;
    }
    if (cat === "soldier") {
      const extra = p.soldiers - 1;
      return compact ? `🪖 +${extra}` : `SOLDIERS (+${extra})`;
    }
    if (cat === "firerate") {
      return compact ? `⚡ +${Math.round(p.fireRateBonus * 100)}%` : `FIRE RATE (+${Math.round(p.fireRateBonus * 100)}%)`;
    }
    if (cat === "damage") {
      return compact ? `💥 +${p.damageBonus}` : `DAMAGE (+${p.damageBonus})`;
    }
    return cat.toUpperCase();
  }

  function syncUpgradeStackUI() {
    const order = state.player.upgradeOrder;
    stackChipsEl.innerHTML = "";
    if (!order.length) {
      const empty = document.createElement("span");
      empty.className = "stack-empty";
      empty.textContent = isCompactPhone() ? "NONE YET" : "NO UPGRADES YET — CLAIM CRATES AHEAD";
      stackChipsEl.appendChild(empty);
      return;
    }

    // Show newest category first on left with clear warning that next hit WIPES it completely
    const newestFirst = order.slice().reverse();
    newestFirst.forEach((cat, idx) => {
      const chip = document.createElement("span");
      chip.className = `stack-chip type-${cat}${idx === 0 ? " top" : ""}`;
      const label = formatCategorySummary(cat);
      chip.textContent = idx === 0 ? `⚠ ${label}` : label;
      stackChipsEl.appendChild(chip);
    });
  }

  function markCategoryMostRecent(cat) {
    const order = state.player.upgradeOrder;
    const existingIdx = order.indexOf(cat);
    if (existingIdx !== -1) {
      order.splice(existingIdx, 1);
    }
    order.push(cat);
  }

  // ==================== UPGRADES & FULL-CATEGORY WIPE ON DAMAGE ====================
  function collectUpgrade(u) {
    const p = state.player;
    sound.playUpgradeCollect();
    state.score += u.wasBlockaded ? 120 : 60;

    if (u.kind === "medkit") {
      const healed = Math.min(p.maxHp - p.hp, u.amount);
      p.hp = Math.min(p.maxHp, p.hp + u.amount);
      spawnFloatingText(u.x, u.y - 12, `+${Math.round(healed)} HP`, "#4ade80", 18);
      spawnBurst(u.x, u.y, "#4ade80", 16, 150);
      syncHud();
      return;
    }

    if (u.kind === "rocket") {
      // Strictly 1 round per drop; stacks indefinitely until player triggers launch
      p.rocketAmmo += 1;
      spawnFloatingText(p.x, p.y - 36, `🚀 +1 ROCKET (x${p.rocketAmmo})!`, "#f97316", 20);
      showAlert(`RARE ORDNANCE: +1 ROCKET LOADED (x${p.rocketAmmo}) — DOUBLE-TAP, R, OR RIGHT-CLICK`, false, 2.5);
      spawnBurst(u.x, u.y, "#f97316", 26, 200);
      syncHud();
      return;
    }

    if (u.kind === "airstrike") {
      triggerAirstrike();
      syncHud();
      return;
    }

    if (u.kind === "weapon") {
      if (p.weaponTier < WEAPONS.length - 1) {
        p.weaponTier += 1;
        spawnFloatingText(p.x, p.y - 34, `WEAPON UP: ${WEAPONS[p.weaponTier].name}!`, "#fbbf24", 19);
      } else {
        const bonus = 14;
        p.overclockDamage += bonus;
        spawnFloatingText(p.x, p.y - 34, `WEAPON OVERCLOCK +${bonus} DMG!`, "#e879f9", 19);
      }
      markCategoryMostRecent("weapon");
    } else if (u.kind === "soldier") {
      const added = Math.min(p.maxSoldiers - p.soldiers, u.amount);
      if (added > 0) {
        p.soldiers += added;
        state.peakSquad = Math.max(state.peakSquad, p.soldiers);
        spawnFloatingText(p.x, p.y - 34, `+${added} SOLDIER${added > 1 ? "S" : ""}!`, "#38bdf8", 19);
        markCategoryMostRecent("soldier");
      } else {
        const frBonus = 0.16;
        p.fireRateBonus += frBonus;
        spawnFloatingText(p.x, p.y - 34, `MAX SQUAD! +16% FIRE RATE`, "#c084fc", 18);
        markCategoryMostRecent("firerate");
      }
    } else if (u.kind === "firerate") {
      p.fireRateBonus += u.amount;
      const pct = Math.round(u.amount * 100);
      spawnFloatingText(p.x, p.y - 34, `+${pct}% FIRE RATE!`, "#c084fc", 18);
      markCategoryMostRecent("firerate");
    } else if (u.kind === "damage") {
      p.damageBonus += u.amount;
      spawnFloatingText(p.x, p.y - 34, `+${u.amount} DAMAGE!`, "#fb923c", 18);
      markCategoryMostRecent("damage");
    }

    spawnBurst(u.x, u.y, u.color, 20, 175);
    syncHud();
    syncUpgradeStackUI();
  }

  function damagePlayer(rawAmount, causeText, isLethalBoss) {
    const p = state.player;
    if (state.mode !== "playing") return;

    // 1. 3-second Recovery Shield protects against follow-up hits while regaining footing
    if (p.recoveryShieldTimer > 0 || p.invulnTimer > 0) {
      return;
    }

    // 2. Admin God Mode blocks all damage & upgrade loss!
    if (state.admin.godMode) {
      spawnFloatingText(p.x, p.y - 34, "🛡️ IMMUNE (GOD MODE)", "#4ade80", 14);
      p.invulnTimer = 0.45;
      return;
    }

    // Boss ALWAYS does 100% of player max HP; normal hits scale gently with difficulty
    const amount = isLethalBoss
      ? p.maxHp
      : Math.max(5, Math.round(rawAmount * getDiff().playerDmgTaken));

    p.hp = Math.max(0, p.hp - amount);
    state.damageTakenCount += 1;
    p.killStreak = 0;
    p.overdriveCharge = Math.max(0, p.overdriveCharge * 0.5);

    // Grant 3.0-second temporary Recovery Shield if player survived the hit!
    if (p.hp > 0) {
      p.recoveryShieldTimer = 3.0;
      p.invulnTimer = 3.0;
      sound.playShieldActivate();
    } else {
      p.invulnTimer = 0.95;
    }

    state.damageFlash = isLethalBoss ? 0.95 : 0.58;
    addShake(isLethalBoss ? 20 : 11, isLethalBoss ? 0.45 : 0.28);

    // WIPE the ENTIRE most recently upgraded category back to base!
    let wipedLabel = null;
    let wipedCat = null;
    let extraSoldierLost = false;

    if (p.upgradeOrder.length > 0) {
      wipedCat = p.upgradeOrder.pop();
      state.upgradesLost += 1;

      if (wipedCat === "weapon") {
        wipedLabel = `ALL WEAPON UPGRADES (→ PISTOL)`;
        p.weaponTier = 0;
        p.overclockDamage = 0;
      } else if (wipedCat === "soldier") {
        wipedLabel = `ALL EXTRA SOLDIERS (→ 1)`;
        p.soldiers = 1;
      } else if (wipedCat === "firerate") {
        wipedLabel = `ALL FIRE RATE (+${Math.round(p.fireRateBonus * 100)}% → 0%)`;
        p.fireRateBonus = 0;
      } else if (wipedCat === "damage") {
        wipedLabel = `ALL BONUS DAMAGE (+${p.damageBonus} → 0)`;
        p.damageBonus = 0;
      }
    }

    // No matter what, taking damage ALWAYS costs 1 soldier if you have more than 1
    if (wipedCat !== "soldier" && p.soldiers > 1) {
      p.soldiers = Math.max(1, p.soldiers - 1);
      extraSoldierLost = true;
      if (p.soldiers <= 1) {
        const sIdx = p.upgradeOrder.indexOf("soldier");
        if (sIdx !== -1) p.upgradeOrder.splice(sIdx, 1);
      }
    }

    if (wipedLabel && extraSoldierLost) {
      spawnFloatingText(p.x, p.y - 54, `WIPED: ${wipedLabel}!`, "#f87171", 17);
      spawnFloatingText(p.x, p.y - 78, `-1 SOLDIER!`, "#38bdf8", 17);
      showAlert(`HIT (-${amount} HP) • LOST ${wipedLabel} & -1 SOLDIER`, true, 2.8);
    } else if (wipedLabel) {
      spawnFloatingText(p.x, p.y - 54, `WIPED: ${wipedLabel}!`, "#f87171", 18);
      showAlert(`HIT (-${amount} HP) • LOST ${wipedLabel}`, true, 2.6);
    } else if (extraSoldierLost) {
      spawnFloatingText(p.x, p.y - 54, `-1 SOLDIER!`, "#38bdf8", 18);
      showAlert(`HIT (-${amount} HP) • LOST 1 SOLDIER`, true, 2.2);
    } else {
      showAlert(isLethalBoss ? `CRUSHED BY BOSS! -100% HP` : `DAMAGED! -${amount} HP`, true, 1.8);
    }

    spawnFloatingText(p.x, p.y - 24, `-${amount} HP`, "#ef4444", 21);
    spawnBurst(p.x, p.y, "#ef4444", isLethalBoss ? 38 : 22, isLethalBoss ? 290 : 210);
    sound.playPlayerDamage(Boolean(wipedLabel || extraSoldierLost));

    syncHud();
    syncUpgradeStackUI();

    if (p.hp <= 0) {
      triggerGameOver(causeText);
    }
  }

  // ==================== COMBAT HELPERS: STREAK, OVERDRIVE, PERKS, BADGES & BLOATER ====================
  function removeZombie(z) {
    const idx = state.zombies.indexOf(z);
    if (idx !== -1) state.zombies.splice(idx, 1);
  }

  function removeConvoy(cv) {
    const idx = state.convoys.indexOf(cv);
    if (idx !== -1) state.convoys.splice(idx, 1);
  }

  function detonateBloater(z) {
    if (z.bloaterPopped) return;
    z.bloaterPopped = true;
    const blastR = 128;
    const blastDmg = Math.round(Math.max(125 + state.wave * 36, getBaseSquadDpsEstimate() * 0.75));
    sound.playBloaterBurst();
    addShake(11, 0.28);
    state.shockwaves.push({
      x: z.x,
      y: z.y,
      radius: 12,
      maxRadius: blastR,
      life: 0.32,
      maxLife: 0.32,
    });
    spawnDecal(z.x, z.y, "#7c2d12", 36);
    spawnBurst(z.x, z.y, "#fb923c", 24, 260);
    spawnBurst(z.x, z.y, "#fde047", 14, 190);
    spawnFloatingText(z.x, z.y - 16, "☣ BIO-BLAST!", "#fb923c", 18);

    // Chain-detonate nearby fuel barrels (snapshot to stay safe during chain reactions)
    for (const br of state.barrels.slice()) {
      if (!br || br.exploded) continue;
      if (Math.hypot(br.x - z.x, br.y - z.y) <= blastR + br.radius) {
        br.hp = 0;
        explodeBarrel(br);
      }
    }

    // Blast nearby zombies & Bosses (snapshot so chain-popping neighboring Bloaters never invalidates indices!)
    for (const other of state.zombies.slice()) {
      if (!other || other === z || other.hp <= 0 || state.zombies.indexOf(other) === -1) continue;
      const dist = Math.hypot(other.x - z.x, other.y - z.y);
      if (dist <= blastR + other.radius) {
        const falloff = 1 - 0.3 * clamp(dist / (blastR + other.radius), 0, 1);
        const killed = applyDamageToZombie(other, Math.round(blastDmg * falloff), true, other.x, other.y - 6);
        if (killed) {
          removeZombie(other);
        }
      }
    }

    // Punish player if Bloater explodes right next to the squad!
    const p = state.player;
    if (p && Math.hypot(p.x - z.x, p.y - z.y) <= 84 + p.coreRadius) {
      damagePlayer(22, "Caught in a Volatile Bloater explosion!", false);
    }
  }

  function registerKill(z) {
    const p = state.player;
    state.kills += 1;
    p.killStreak += 1;
    const mult = getStreakMultiplier();
    const pts = Math.round(z.score * mult);
    state.score += pts;

    // Achievement: Overdrive Ace (hit x4 streak = 45 no-hit kills)
    if (p.killStreak >= 45) {
      unlockBadge("overdrive_ace");
    }

    // Combat Medic Boss Perk: restore +6 HP per stack every 10 kills
    if (p.perks && p.perks.medic > 0) {
      p.medicKillCounter = (p.medicKillCounter || 0) + 1;
      if (p.medicKillCounter >= 10) {
        p.medicKillCounter = 0;
        const healAmt = 6 * p.perks.medic;
        if (p.hp < p.maxHp) {
          const gained = Math.min(p.maxHp - p.hp, healAmt);
          p.hp = Math.min(p.maxHp, p.hp + healAmt);
          spawnFloatingText(p.x, p.y - 36, `🩸 +${Math.round(gained)} HP`, "#4ade80", 15);
        }
      }
    }

    // Charge Overdrive on kills (if not already active)
    if (p.overdriveTimer <= 0) {
      p.overdriveCharge = Math.min(100, p.overdriveCharge + (z.isBoss ? 40 : 4.5));
      if (p.overdriveCharge >= 100) {
        p.overdriveCharge = 0;
        p.overdriveTimer = 6.5;
        sound.playOverdrive();
        addShake(6, 0.2);
        spawnFloatingText(p.x, p.y - 46, "⚡ OVERDRIVE ACTIVATED!", "#fde047", 21);
        showAlert("⚡ OVERDRIVE! +45% FIRE RATE & +35% DAMAGE!", false, 2.4);
      }
    }

    sound.playZombieKill(z.isBoss);
    if (z.isBoss) {
      state.bossesSlain += 1;
      if (state.bossesSlain >= 3) {
        unlockBadge("boss_slayer");
      }
      sound.setBossMode(false);
      addShake(18, 0.48);
      spawnBurst(z.x, z.y, "#ef4444", 36, 260);
      spawnBurst(z.x, z.y, "#a3e635", 26, 220);
      spawnDecal(z.x, z.y, "#7f1d1d", z.radius * 1.05);
      spawnFloatingText(z.x, z.y - 18, `BOSS SLAIN! +${pts}`, "#fde047", 22);
      showAlert(`☠ ${z.bossTitle} DEFEATED! CHOOSE A BOSS PERK!`, false, 2.8);
      const bossLane = clamp(
        Math.floor((z.x - view.roadLeft) / view.laneWidth),
        0,
        view.laneCount - 1
      );
      spawnSingleUpgrade(bossLane, false, "weapon", Math.min(z.y, view.height * 0.45), false);
      state.pendingPerkDraftTimer = 0.72;
    } else if (z.type === "bloater") {
      detonateBloater(z);
    } else {
      const burstCol = z.type === "spitter" ? "#22c55e" : z.type === "hazmat" ? "#a3e635" : z.type === "riot" ? "#38bdf8" : z.type === "leaper" ? "#fbbf24" : "#4d7c0f";
      spawnBurst(z.x, z.y, burstCol, 12, 165);
      spawnDecal(z.x, z.y, z.type === "spitter" || z.type === "hazmat" ? "#65a30d" : "#365314", z.radius * 0.9);
    }
  }

  function applyDamageToZombie(z, rawDamage, isHeavyOrPiercing, hitX, hitY) {
    // Riot-Shield absorbs light bullets at 50% efficiency until shattered; heavy/piercing/explosives break it fast!
    if (z.shieldHp > 0) {
      const shieldDmg = isHeavyOrPiercing ? Math.round(rawDamage * 1.25) : Math.max(1, Math.round(rawDamage * 0.5));
      z.shieldHp -= shieldDmg;
      z.hitFlash = 0.09;
      z.shieldRecoil = 5.5;
      if (!z.shieldDents) z.shieldDents = [];
      if (z.shieldDents.length < 14) {
        z.shieldDents.push({
          dx: clamp((hitX - z.x) * 0.8, -18, 18),
          dy: rand(-9, 9),
          r: rand(2.2, 4.2),
        });
      }
      sound.playShieldHit();
      spawnDamageNumber(hitX, hitY - 6, shieldDmg, "#38bdf8", false);
      spawnBurst(hitX, hitY, "#bae6fd", 6, 155);
      if (z.shieldHp <= 0) {
        z.shieldHp = 0;
        sound.playBlockadeBreak();
        // Shatter steel & ballistic glass fragments outward
        spawnBurst(z.x, z.y + 12, "#38bdf8", 14, 220);
        spawnBurst(z.x, z.y + 12, "#94a3b8", 12, 190);
        spawnFloatingText(z.x, z.y - 18, "SHIELD DESTROYED!", "#7dd3fc", 15);
      }
      return false; // did not kill
    }

    z.hp -= rawDamage;
    z.hitFlash = 0.09;
    // Apply Boss Perk elemental statuses (Cryo slow & Incendiary burn)
    const perks = state.player && state.player.perks;
    if (perks && perks.cryo > 0) {
      z.cryoTimer = Math.max(z.cryoTimer || 0, 2.4);
    }
    if (perks && perks.incendiary > 0) {
      z.burnTimer = Math.max(z.burnTimer || 0, 2.0);
      z.burnDps = Math.max(z.burnDps || 0, Math.max(4, Math.round(rawDamage * 0.14 * perks.incendiary)));
    }
    sound.playZombieDamage(z.isBoss);
    spawnDamageNumber(
      hitX,
      hitY - 6,
      rawDamage,
      z.isBoss ? "#fde047" : "#f8fafc",
      z.isBoss || rawDamage >= 35
    );
    spawnBurst(
      hitX,
      hitY,
      z.isBoss ? "#f87171" : z.type === "spitter" || z.type === "hazmat" ? "#bef264" : "#84cc16",
      z.isBoss ? 5 : 4,
      115
    );
    if (z.hp <= 0) {
      registerKill(z);
      return true;
    }
    return false;
  }

  // ==================== SPAWNING & ADAPTIVE LATE-GAME SCALING ====================
  function getWaveSteerFactor() {
    // Wave 1 zombies barely drift side-to-side (20%), ramping steadily on higher waves
    if (state.wave <= 1) return 0.2;
    if (state.wave === 2) return 0.42;
    if (state.wave === 3) return 0.65;
    if (state.wave === 4) return 0.85;
    return Math.min(1.35, 1.0 + (state.wave - 5) * 0.07);
  }

  function getLateGameHpScale() {
    const w = state.wave;
    // Friendly early waves (1-2), steady exponential rise through Wave 8, then sustainable late-game scaling
    const waveCurve = Math.pow(1.27, Math.min(w, 8) - 1) * Math.pow(1.15, Math.max(0, w - 8));
    if (w < 3) return waveCurve;

    // Gentle adaptive Director scaling (using steady base DPS, never penalizing temporary Overdrive)
    const expectedDps = 65 * Math.pow(1.32, Math.min(w, 10) - 1) * Math.pow(1.12, Math.max(0, w - 10));
    const actualDps = Math.max(45, getBaseSquadDpsEstimate());
    const excessRatio = Math.max(0, actualDps / expectedDps - 1);
    const adaptiveBoost = 1 + Math.min(1.8, excessRatio * 0.28);
    return waveCurve * adaptiveBoost;
  }

  function spawnZombie(typeKey, lane, yOffset, forceElite) {
    const def = ZOMBIE_TYPES[typeKey];
    const diff = getDiff();
    const waveScaleHp = getLateGameHpScale();
    const waveScaleSpeed = 1 + Math.min(0.68, (state.wave - 1) * 0.062);

    // Wave 4+ Enraged Elite Mutants: faster, tankier, glowing crimson aura, 2x score!
    const eliteChance = state.wave >= 4 ? Math.min(0.32, 0.1 + (state.wave - 4) * 0.045) : 0;
    const isElite = forceElite !== undefined ? forceElite : Math.random() < eliteChance;

    const xBase = laneCenter(lane);
    const jitter = rand(-view.laneWidth * 0.26, view.laneWidth * 0.26);
    const eliteHpMult = isElite ? 1.85 : 1.0;
    const maxHp = Math.max(10, Math.round(def.hp * waveScaleHp * diff.zombieHp * eliteHpMult));
    const maxShield = def.shieldHp ? Math.round(def.shieldHp * waveScaleHp * diff.zombieHp * (isElite ? 1.45 : 1.0)) : 0;

    state.zombies.push({
      type: typeKey,
      isBoss: false,
      isElite,
      x: clamp(xBase + jitter, view.roadLeft + def.radius + 8, view.roadRight - def.radius - 8),
      y: -35 - (yOffset || 0),
      radius: isElite ? Math.round(def.radius * 1.12) : def.radius,
      hp: maxHp,
      maxHp,
      shieldHp: maxShield,
      maxShieldHp: maxShield,
      shieldRecoil: 0,
      shieldDents: [],
      spitTimer: typeKey === "spitter" ? rand(1.6, 2.8) : 0,
      spitAnimTimer: 0,
      leapTimer: typeKey === "leaper" ? rand(1.4, 2.5) : 0,
      leapWindupTimer: 0,
      leapAirTimer: 0,
      leapStartX: 0,
      leapStartY: 0,
      leapTargetX: 0,
      leapTargetY: 0,
      cryoTimer: 0,
      burnTimer: 0,
      burnTickTimer: 0,
      burnDps: 0,
      stepDustTimer: rand(0.15, 0.45),
      speed: def.speed * waveScaleSpeed * diff.zombieSpeed * (isElite ? 1.18 : 1.0) * rand(0.93, 1.07),
      damage: Math.round(def.damage * (isElite ? 1.3 : 1.0)),
      score: Math.round(def.score * (isElite ? 2.0 : 1.0)),
      skin: def.skin,
      shirt: def.shirt,
      accent: isElite ? "#ff2a2a" : def.accent,
      wobblePhase: rand(0, Math.PI * 2),
      wobbleRate: rand(4.5, 7.8) * (isElite ? 1.2 : 1.0),
      hitFlash: 0,
      steerStrength: def.baseSteer * getWaveSteerFactor() * (isElite ? 1.25 : 1.0),
    });
  }

  function spawnBossZombie(waveNum) {
    const def = ZOMBIE_TYPES.boss;
    const diff = getDiff();
    const bossIndex = Math.max(0, Math.floor(waveNum / 3) - 1);
    const title = BOSS_TITLES[bossIndex % BOSS_TITLES.length];

    // Balanced Boss HP: blends steady wave baseline with non-Overdrive squad DPS so every Boss (W3, W6, W9, W12+)
    // is a tense, lethal showdown that stays genuinely killable for well-upgraded squads!
    const levelHp = 850 + bossIndex * 1150 + bossIndex * bossIndex * 520;
    const targetTtk = 4.8 + Math.min(2.2, bossIndex * 0.45);
    const baseDps = Math.max(65, getBaseSquadDpsEstimate());
    const dpsTarget = baseDps * targetTtk;
    const blendedHp = Math.max(850, 0.45 * levelHp + 0.55 * dpsTarget);
    const maxHp = Math.round((blendedHp * diff.bossHp) / 10) * 10;

    // Steady ominous march scaled fairly to viewport height so mobile & desktop share the same fight window
    const heightScale = clamp(view.height / 820, 0.78, 1.15);
    const bossSpeed = (30 + Math.min(8, bossIndex * 1.5)) * (0.92 + diff.zombieSpeed * 0.08) * heightScale;

    state.zombies.push({
      type: "boss",
      isBoss: true,
      enraged: false,
      bossTitle: title,
      spawnWave: waveNum,
      x: view.roadLeft + view.roadWidth / 2,
      y: -75,
      radius: def.radius,
      hp: maxHp,
      maxHp,
      shieldHp: 0,
      maxShieldHp: 0,
      speed: bossSpeed,
      damage: 100, // Always 100% player HP!
      score: 700 + waveNum * 280,
      skin: def.skin,
      shirt: def.shirt,
      accent: def.accent,
      wobblePhase: 0,
      wobbleRate: 3.1,
      stompTimer: 0.9,
      attackTimer: rand(3.2, 4.4),
      throwWindupTimer: 0,
      throwFollowTimer: 0,
      hitFlash: 0,
      steerStrength: def.baseSteer,
    });

    sound.setBossMode(true);
    sound.playWaveHorn(true);
    sound.playZombieGroan(true);
    addShake(10, 0.45);
    showAlert(`☠ BOSS INCOMING: ${title} (${maxHp.toLocaleString()} HP • 100% DMG)!`, true, 3.6);
    syncHud();
  }

  function spawnZombieWaveCluster() {
    const w = state.wave;
    const diff = getDiff();
    const bossAlive = Boolean(getActiveBoss());
    // Escalating pack size on later waves (stays manageable early, intense Waves 5+)
    const minPack = 2 + Math.min(6, Math.floor((w - 1) * 0.7));
    const maxPack = 4 + Math.min(10, Math.floor((w - 1) * 1.15));
    const rawCount = bossAlive ? randInt(2, Math.min(4, 2 + Math.floor(w / 4))) : randInt(minPack, maxPack);
    const count = Math.max(1, Math.round(rawCount * diff.spawnRate));
    const preferredLane = randInt(0, view.laneCount - 1);

    // Richer mix of Brutes, Riot-Shields, Spitters, Volatile Bloaters, and Highway Leapers
    const bruteProb = w >= 3 ? Math.min(0.18, 0.05 + (w - 2) * 0.022) : 0;
    const bloaterProb = w >= 3 ? Math.min(0.13, 0.06 + (w - 3) * 0.015) : 0;
    const leaperProb = w >= 2 ? Math.min(0.14, 0.07 + (w - 2) * 0.015) : 0;
    const riotProb = w >= 2 ? Math.min(0.17, 0.08 + (w - 2) * 0.015) : 0;
    const spitterProb = w >= 2 ? Math.min(0.15, 0.08 + (w - 2) * 0.012) : 0;
    const hazmatProb = w >= 2 ? 0.09 : 0;
    const runnerProb = w >= 4 ? 0.16 : 0.14;

    for (let i = 0; i < count; i++) {
      let type = "shambler";
      const roll = gameRandom();
      let acc = bruteProb;
      if (roll < acc) {
        type = "brute";
      } else if (roll < (acc += bloaterProb)) {
        type = "bloater";
      } else if (roll < (acc += leaperProb)) {
        type = "leaper";
      } else if (roll < (acc += riotProb)) {
        type = "riot";
      } else if (roll < (acc += spitterProb)) {
        type = "spitter";
      } else if (roll < (acc += hazmatProb)) {
        type = "hazmat";
      } else if (roll < (acc += runnerProb)) {
        type = "runner";
      }

      const lane = gameRandom() < 0.48 ? preferredLane : randInt(0, view.laneCount - 1);
      spawnZombie(type, lane, i * rand(18, 40));
    }
  }

  // ==================== ROAD HAZARDS, MILITARY CONVOY & A-10 AIRSTRIKE ====================
  // Shared exact geometry for the articulated Jackknifed 18-Wheeler (used by BOTH drawing & OBB collision!)
  function getSemiLayout(hz) {
    const dir = hz.isLeft ? 1 : -1;
    const trL = clamp(hz.w - 38, 118, 204);
    const trW = clamp(hz.w * 0.21, 38, 46);
    const trCx = -10;
    const trCy = -22;
    const trAng = 0.14; // ~8 deg diagonal across 2 lanes
    const trCos = Math.cos(trAng);
    const trSin = Math.sin(trAng);
    const pivotX = trCx + trCos * (trL * 0.5 - 12);
    const pivotY = trCy + trSin * (trL * 0.5 - 12) + 8;
    const cabAng = 1.96; // ~112 deg sharp jackknife fold toward south-southwest
    const cabScale = clamp(hz.w / 225, 0.82, 1.0);
    return { dir, trL, trW, trCx, trCy, trAng, trCos, trSin, pivotX, pivotY, cabAng, cabScale };
  }

  // Exact circle-vs-oriented-box test against ONLY the solid steel trailer & crimson tractor cab
  function hitTestSemiCircle(hz, wx, wy, radius) {
    // Fast broadphase rejection
    if (Math.abs(wx - hz.x) > hz.w * 0.65 + radius || Math.abs(wy - hz.y) > hz.h * 0.72 + radius) {
      return false;
    }
    const L = getSemiLayout(hz);
    const lx = (wx - hz.x) * L.dir;
    const ly = wy - hz.y;

    // 1. Oriented 53-ft Freight Trailer box ([-trL/2, trL/2] x [-trW/2, trW/2])
    const tdx = lx - L.trCx;
    const tdy = ly - L.trCy;
    const trx = tdx * L.trCos + tdy * L.trSin;
    const try_ = -tdx * L.trSin + tdy * L.trCos;
    const tHw = L.trL * 0.5 - 1;
    const tHh = L.trW * 0.5 - 1;
    const tcx = clamp(trx, -tHw, tHw);
    const tcy = clamp(try_, -tHh, tHh);
    const td2 = (trx - tcx) * (trx - tcx) + (try_ - tcy) * (try_ - tcy);
    if (td2 <= radius * radius) return true;

    // 2. Oriented Long-Nose Tractor Cab box (x in [-11, 65], y in [-15, 15] in cab-local space)
    const cCos = Math.cos(L.cabAng);
    const cSin = Math.sin(L.cabAng);
    const cdx = lx - L.pivotX;
    const cdy = ly - L.pivotY;
    const crx = (cdx * cCos + cdy * cSin) / L.cabScale;
    const cry = (-cdx * cSin + cdy * cCos) / L.cabScale;
    const ccx = clamp(crx, -11, 65);
    const ccy = clamp(cry, -15, 15);
    const scaledR = radius / L.cabScale;
    const cd2 = (crx - ccx) * (crx - ccx) + (cry - ccy) * (cry - ccy);
    return cd2 <= scaledR * scaledR;
  }

  // Returns highway lane indices NOT blocked by any active Semi-Truck corridor at yRef
  function getSemiOpenLanes(yRef, padNorth, padSouth) {
    const all = [];
    for (let l = 0; l < view.laneCount; l++) all.push(l);
    if (state.roadHazards.length === 0) return all;

    const blocked = new Set();
    const halfCount = Math.floor(view.laneCount / 2);
    for (const hz of state.roadHazards) {
      // Upgrades travel slightly faster than semis, so also keep lanes behind a high-screen semi clear!
      const inVertCorridor =
        yRef <= hz.y + padSouth &&
        (yRef >= hz.y - padNorth || (yRef < hz.y && hz.y < view.height * 0.72));
      if (!inVertCorridor) continue;
      if (hz.isLeft) {
        for (let l = 0; l < halfCount; l++) blocked.add(l);
      } else {
        for (let l = halfCount; l < view.laneCount; l++) blocked.add(l);
      }
    }
    const open = all.filter((l) => !blocked.has(l));
    return open.length > 0 ? open : all;
  }

  function isSideClearForSemi(isLeft) {
    const roadMid = view.roadLeft + view.roadWidth * 0.5;
    for (const u of state.upgrades) {
      if (u.y > 295) continue;
      const uOnLeft = u.x < roadMid;
      if (uOnLeft === isLeft) return false;
    }
    for (const cv of state.convoys) {
      if (cv.y > 260) continue;
      const cvOnLeft = cv.x < roadMid;
      if (cvOnLeft === isLeft) return false;
    }
    return true;
  }

  function spawnJackknifedSemi(forceSpawn) {
    // Blocks either left 2 lanes or right 2 lanes; avoids spawning on top of existing loot/blockades/convoys!
    let isLeft = gameRandom() < 0.5;
    if (!forceSpawn) {
      const prefClear = isSideClearForSemi(isLeft);
      const altClear = isSideClearForSemi(!isLeft);
      if (!prefClear && altClear) {
        isLeft = !isLeft;
      } else if (!prefClear && !altClear) {
        // Both sides currently have upgrades/barricades near top — defer briefly so nothing overlaps!
        return false;
      }
    }
    const blockW = Math.min(view.roadWidth * 0.48, view.laneWidth * 1.92);
    const x = isLeft
      ? view.roadLeft + blockW * 0.5 + 4
      : view.roadRight - blockW * 0.5 - 4;
    state.roadHazards.push({
      x,
      y: -145,
      w: blockW,
      h: 132,
      isLeft,
      speed: 86 + Math.min(24, (state.wave - 1) * 2.8),
      smokeTimer: 0,
    });
    // Give newly spawned semi clean vertical separation from upcoming upgrade spawns
    state.upgradeSpawnTimer = Math.max(state.upgradeSpawnTimer, 2.2);
    sound.playBossWarning();
    showAlert(isLeft ? "🚛 JACKKNIFED SEMI LEFT — MERGE RIGHT!" : "🚛 JACKKNIFED SEMI RIGHT — MERGE LEFT!", true, 2.3);
    return true;
  }

  function spawnMilitaryConvoy() {
    const openLanes = getSemiOpenLanes(-110, 260, 260);
    const cleanLanes = openLanes.filter((l) => {
      const cx = laneCenter(l);
      return !state.upgrades.some((u) => u.y < 190 && Math.abs(u.x - cx) < view.laneWidth * 0.65);
    });
    const pool = cleanLanes.length > 0 ? cleanLanes : openLanes;
    const lane = pool[randInt(0, pool.length - 1)];
    const baseDps = Math.max(55, getBaseSquadDpsEstimate());
    const hp = Math.max(120, Math.round((baseDps * 2.1 * getDiff().blockadeHp) / 10) * 10);
    state.convoys.push({
      lane,
      x: laneCenter(lane),
      y: -110,
      w: Math.min(view.laneWidth * 0.78, 66),
      h: 98,
      hp,
      maxHp: hp,
      speed: 74 + Math.min(20, (state.wave - 1) * 2.2),
      hitFlash: 0,
    });
    showAlert("🚚 MILITARY SUPPLY CONVOY — BLAST IT OPEN FOR LOOT!", false, 2.5);
  }

  function triggerAirstrike() {
    sound.playAirstrikeFlyover();
    unlockBadge("air_marshal");
    addShake(12, 0.5);
    showAlert("✈️ A-10 WARTHOG AIRSTRIKE INBOUND — CLEAR THE HIGHWAY!", false, 2.6);

    // Build 14 staggered carpet-bomb impact nodes sweeping across all 4 lanes from South to North
    const drops = [];
    for (let i = 0; i < 14; i++) {
      const frac = i / 13;
      const lane = i % view.laneCount;
      drops.push({
        x: laneCenter(lane) + rand(-view.laneWidth * 0.18, view.laneWidth * 0.18),
        y: view.height * 0.78 - frac * (view.height * 0.72),
        delay: 0.25 + frac * 0.85,
        detonated: false,
      });
    }
    state.airstrikes.push({
      y: view.height + 140,
      speed: view.height * 1.45,
      life: 1.5,
      maxLife: 1.5,
      drops,
    });
  }

  function spawnFuelBarrel(forcePair) {
    const openLanes = getSemiOpenLanes(-45, 200, 180);
    const laneA = openLanes[randInt(0, openLanes.length - 1)];
    const makeOne = (lane, yOff) => {
      const hp = Math.max(24, Math.round(24 + state.wave * 6));
      state.barrels.push({
        x: clamp(laneCenter(lane) + rand(-14, 14), view.roadLeft + 24, view.roadRight - 24),
        y: -45 - (yOff || 0),
        radius: 17,
        hp,
        maxHp: hp,
        speed: 98 + Math.min(30, (state.wave - 1) * 3.5),
        blastRadius: 118,
        damage: Math.round(Math.max(130 + state.wave * 40 + state.player.damageBonus * 2, getBaseSquadDpsEstimate() * 0.95)),
        hitFlash: 0,
        exploded: false,
      });
    };
    makeOne(laneA, 0);
    if (forcePair || Math.random() < 0.34) {
      const candidates = openLanes.filter((l) => l !== laneA);
      if (candidates.length > 0) {
        const laneB = candidates[randInt(0, candidates.length - 1)];
        makeOne(laneB, rand(18, 42));
      }
    }
  }

  function explodeBarrel(barrel) {
    if (barrel.exploded) return;
    barrel.exploded = true;

    sound.playRocketExplosion();
    addShake(12, 0.3);

    state.shockwaves.push({
      x: barrel.x,
      y: barrel.y,
      radius: 12,
      maxRadius: barrel.blastRadius,
      life: 0.32,
      maxLife: 0.32,
    });
    spawnDecal(barrel.x, barrel.y, "#14100e", 34);
    spawnBurst(barrel.x, barrel.y, "#ef4444", 22, 260);
    spawnBurst(barrel.x, barrel.y, "#fde047", 14, 210);
    spawnFloatingText(barrel.x, barrel.y - 16, "💥 FUEL BLAST!", "#fb923c", 19);

    // Chain-react other fuel barrels inside blast radius!
    for (const other of state.barrels.slice()) {
      if (!other || other.exploded || other === barrel) continue;
      const dist = Math.hypot(other.x - barrel.x, other.y - barrel.y);
      if (dist <= barrel.blastRadius + other.radius) {
        other.hp = 0;
        explodeBarrel(other);
      }
    }

    // Damage blockades inside blast radius
    for (const u of state.upgrades) {
      if (!u.blockade || u.blockade.hp <= 0) continue;
      const bk = u.blockade;
      const bkX = u.x;
      const bkY = u.y + 30;
      if (Math.hypot(bkX - barrel.x, bkY - barrel.y) <= barrel.blastRadius + bk.width * 0.42) {
        bk.hp -= barrel.damage;
        bk.hitFlash = 0.14;
        spawnDamageNumber(bkX, bkY - 8, barrel.damage, "#fb923c", true);
        if (bk.hp <= 0) {
          bk.hp = 0;
          u.blockade = null;
          sound.playBlockadeBreak();
          spawnBlockadeShatter(bkX, bkY, bk.width);
          spawnFloatingText(bkX, bkY - 12, "BLOCKADE BREACHED!", "#fde047", 15);
          state.score += 50;
        }
      }
    }

    // Blast all zombies & bosses inside blast radius (snapshot so Bloater chain-blasts never crash indices!)
    for (const z of state.zombies.slice()) {
      if (!z || z.hp <= 0 || state.zombies.indexOf(z) === -1) continue;
      const dist = Math.hypot(z.x - barrel.x, z.y - barrel.y);
      const maxD = barrel.blastRadius + z.radius;
      if (dist <= maxD) {
        const falloff = 1 - 0.25 * clamp(dist / maxD, 0, 1);
        const dealt = Math.round(barrel.damage * falloff);
        const killed = applyDamageToZombie(z, dealt, true, z.x, z.y - 8);
        if (killed) removeZombie(z);
      }
    }
  }

  function spawnChoiceBarricade() {
    // Full-width side-by-side double-lane choice barricade (Heavy Big-Reward vs Light Fast-Breach!)
    const diff = getDiff();
    const dps = Math.max(48, getBaseSquadDpsEstimate());
    const heavyLeft = Math.random() < 0.5;
    const halfW = view.roadWidth * 0.47;

    const heavyKinds = state.player.weaponTier < WEAPONS.length - 1 ? ["weapon", "soldier", "rocket"] : ["soldier", "rocket", "damage"];
    const heavyKind = heavyKinds[randInt(0, heavyKinds.length - 1)];
    const lightKinds = ["firerate", "damage", "soldier"];
    const lightKind = lightKinds[randInt(0, lightKinds.length - 1)];

    const buildGate = (isLeft, isHeavy, kind) => {
      const spec = buildUpgradeSpec(true, kind, true);
      if (isHeavy && kind === "soldier") {
        spec.amount = 2;
        spec.label = "+2 SOLDIERS";
      }
      const ttk = isHeavy ? rand(1.75, 2.25) : rand(0.95, 1.3);
      const maxHp = Math.max(45, Math.round((dps * ttk * diff.blockadeHp) / 5) * 5);
      const x = isLeft ? view.roadLeft + view.roadWidth * 0.25 : view.roadLeft + view.roadWidth * 0.75;
      state.upgrades.push({
        lane: isLeft ? 0 : 2,
        x,
        y: -85,
        radius: 25,
        speed: 86 + Math.min(26, (state.wave - 1) * 3),
        kind: spec.kind,
        label: (isHeavy ? "HEAVY: " : "LIGHT: ") + spec.label,
        shortIcon: spec.shortIcon,
        amount: spec.amount,
        color: spec.color,
        isRare: Boolean(spec.isRare || isHeavy),
        blockade: {
          hp: maxHp,
          maxHp,
          width: halfW,
          height: 32,
          damage: isHeavy ? 28 : 20,
          hitFlash: 0,
        },
        wasBlockaded: true,
        pulse: rand(0, Math.PI * 2),
      });
    };

    buildGate(true, heavyLeft, heavyLeft ? heavyKind : lightKind);
    buildGate(false, !heavyLeft, !heavyLeft ? heavyKind : lightKind);
    showAlert("🚧 ROADBLOCK CHOICE — PICK YOUR SIDE!", false, 2.3);
  }

  function buildUpgradeSpec(isBlockaded, forceKind, allowRocket) {
    const p = state.player;
    let kind = forceKind;

    if (!kind) {
      // Rare A-10 Air-Support Strike radio drop (~5.5% on Wave 2+)
      if (allowRocket !== false && state.wave >= 2 && gameRandom() < 0.055) {
        return {
          kind: "airstrike",
          label: "RARE: ✈️ AIRSTRIKE",
          shortIcon: "📡",
          amount: 1,
          color: "#38bdf8",
          isRare: true,
        };
      }

      // Rare Rocket Launcher ordnance drop (~10% open, ~13% blockaded; strictly 1 per drop)
      const rocketChance = isBlockaded ? 0.13 : 0.09;
      if (allowRocket !== false && gameRandom() < rocketChance) {
        return {
          kind: "rocket",
          label: "RARE: +1 ROCKET",
          shortIcon: "🚀",
          amount: 1,
          color: "#ef4444",
          isRare: true,
        };
      }

      if (p.hp < p.maxHp * 0.78 && Math.random() < 0.2) {
        return {
          kind: "medkit",
          label: "+25 HP",
          shortIcon: "✚",
          amount: 25,
          color: "#4ade80",
        };
      }

      const pool = [];
      if (p.weaponTier < WEAPONS.length - 1) {
        pool.push("weapon", "weapon");
        if (isBlockaded) pool.push("weapon");
      } else {
        pool.push("weapon");
      }

      if (p.soldiers < p.maxSoldiers) {
        pool.push("soldier", "soldier", "soldier");
      } else {
        pool.push("firerate");
      }

      pool.push("firerate", "firerate", "damage", "damage");
      kind = pool[randInt(0, pool.length - 1)];
    }

    if (kind === "rocket") {
      return {
        kind: "rocket",
        label: "RARE: +1 ROCKET",
        shortIcon: "🚀",
        amount: 1,
        color: "#ef4444",
        isRare: true,
      };
    }

    if (kind === "weapon") {
      const nextName =
        p.weaponTier < WEAPONS.length - 1 ? WEAPONS[p.weaponTier + 1].short : "OVERCLOCK";
      return {
        kind: "weapon",
        label: nextName,
        shortIcon: "🔫",
        amount: 1,
        color: "#f59e0b",
      };
    }
    if (kind === "soldier") {
      const amt = isBlockaded && state.wave >= 3 && Math.random() < 0.32 ? 2 : 1;
      return {
        kind: "soldier",
        label: `+${amt} SOLDIER${amt > 1 ? "S" : ""}`,
        shortIcon: "🪖",
        amount: amt,
        color: "#38bdf8",
      };
    }
    if (kind === "firerate") {
      const amt = isBlockaded ? 0.22 : 0.14;
      return {
        kind: "firerate",
        label: `+${Math.round(amt * 100)}% ROF`,
        shortIcon: "⚡",
        amount: amt,
        color: "#c084fc",
      };
    }
    const dmgAmt = isBlockaded ? 8 + Math.floor(state.wave * 1.5) : 5 + Math.floor(state.wave);
    return {
      kind: "damage",
      label: `+${dmgAmt} DMG`,
      shortIcon: "💥",
      amount: dmgAmt,
      color: "#fb923c",
    };
  }

  function spawnSingleUpgrade(lane, forceBlockade, forceKind, yStart, allowRocket) {
    const yVal = yStart !== undefined ? yStart : -75;
    // Never trap a loot crate or blockade inside, immediately behind, or immediately in front of a semi-truck!
    const openLanes = getSemiOpenLanes(yVal, 210, 210);
    if (openLanes.length > 0 && openLanes.indexOf(lane) === -1) {
      lane = openLanes.reduce(
        (best, l) => (Math.abs(l - lane) < Math.abs(best - lane) ? l : best),
        openLanes[0]
      );
    }

    const diff = getDiff();
    const hasBlockade =
      forceBlockade !== undefined ? forceBlockade : Math.random() < (state.wave === 1 ? 0.58 : 0.68);
    const spec = buildUpgradeSpec(hasBlockade, forceKind, allowRocket);

    let blockade = null;
    if (hasBlockade) {
      const dps = Math.max(45, getBaseSquadDpsEstimate());
      const targetTTK =
        spec.kind === "weapon" || spec.kind === "rocket" ? rand(1.4, 1.95) : rand(0.95, 1.5);
      const maxHp = Math.max(40, Math.round((dps * targetTTK * diff.blockadeHp) / 5) * 5);
      blockade = {
        hp: maxHp,
        maxHp,
        width: Math.min(view.laneWidth * 0.86, 118),
        height: 30,
        damage: 24,
        hitFlash: 0,
      };
    }

    state.upgrades.push({
      lane,
      x: laneCenter(lane),
      y: yVal,
      radius: 23,
      speed: 94 + Math.min(34, (state.wave - 1) * 4),
      kind: spec.kind,
      label: spec.label,
      shortIcon: spec.shortIcon,
      amount: spec.amount,
      color: spec.color,
      isRare: Boolean(spec.isRare),
      blockade,
      wasBlockaded: Boolean(blockade),
      pulse: rand(0, Math.PI * 2),
    });
    return spec.kind;
  }

  function spawnUpgradeEvent() {
    state.upgradeEventCount += 1;
    const semiOnHighway = state.roadHazards.length > 0;
    // Every 3rd upgrade event from Wave 2+ spawns a full-width Choice Barricade — defer if a semi is active!
    if (state.wave >= 2 && state.upgradeEventCount % 3 === 0) {
      if (!semiOnHighway) {
        spawnChoiceBarricade();
        return;
      }
      // Keep the Choice Barricade queued for the next clear upgrade cycle
      state.upgradeEventCount -= 1;
    }

    const openLanes = getSemiOpenLanes(-75, 220, 220);
    const splitChoice = state.wave >= 2 && Math.random() < 0.35 && openLanes.length >= 2;
    const laneA = openLanes[randInt(0, openLanes.length - 1)];

    if (splitChoice) {
      const others = openLanes.filter((l) => l !== laneA);
      const laneB = others[randInt(0, others.length - 1)];
      const kindA = spawnSingleUpgrade(laneA, true, undefined, undefined, true);
      // Never spawn two rare rockets at once
      spawnSingleUpgrade(laneB, Math.random() < 0.45, undefined, undefined, kindA !== "rocket");
    } else {
      spawnSingleUpgrade(laneA, undefined, undefined, undefined, true);
    }
  }

  // ==================== SHOOTING ====================
  function fireSquadWeapons() {
    const p = state.player;
    const w = WEAPONS[p.weaponTier];
    const offsets = getSoldierOffsets(p.soldiers);
    const dmg = getEffectiveDamage();

    p.recoil = 4.5;
    p.muzzleFlash = 0.06;
    sound.playShot(p.weaponTier);

    const sm = getSoldierSpriteMeta(p.weaponTier);
    const sp = SPRITES[sm.key];
    const spW = sp && sp.ready ? sm.height * (sp.w / sp.h) : 34;

    for (let s = 0; s < offsets.length; s++) {
      const sx = p.x + offsets[s][0] + sm.muzzleX * spW;
      const sy = p.y + offsets[s][1] + sm.muzzleY * sm.height;

      for (let i = 0; i < w.pellets; i++) {
        let angle = -Math.PI / 2;
        if (w.pellets > 1) {
          const frac = i / (w.pellets - 1) - 0.5;
          angle += frac * w.spread + rand(-0.025, 0.025);
        } else {
          angle += rand(-w.spread, w.spread);
        }

        state.bullets.push({
          x: sx,
          y: sy,
          vx: Math.cos(angle) * w.bulletSpeed,
          vy: Math.sin(angle) * w.bulletSpeed,
          damage: dmg,
          pierce: w.pierce,
          isHeavy: w.pierce > 0 || p.overdriveTimer > 0,
          color: p.overdriveTimer > 0 ? "#fde047" : w.color,
          length: p.overdriveTimer > 0 ? w.length + 5 : w.length,
          width: p.overdriveTimer > 0 ? w.width + 1 : w.width,
          hitIds: new Set(),
        });
      }
    }
  }

  function fireRocket() {
    if (state.hudEditing) return;
    const p = state.player;
    if (state.mode !== "playing" || !p) return;
    if (p.rocketAmmo <= 0) {
      showAlert("NO ROCKETS — COLLECT RARE 🚀 DROPS!", true, 1.3);
      return;
    }
    if (p.rocketCooldown > 0) return;

    sound.init();
    p.rocketAmmo -= 1;
    p.rocketCooldown = 0.35;
    p.recoil = 8;
    addShake(4.8, 0.14);
    sound.playRocketLaunch();

    const rocketDmg = Math.round(Math.max(220 + state.wave * 65 + p.damageBonus * 4, getBaseSquadDpsEstimate() * 1.85));
    state.rockets.push({
      x: p.x,
      y: p.y - 24,
      vy: -290,
      accel: -980,
      maxSpeed: 900,
      radius: 11,
      blastRadius: 145,
      damage: rocketDmg,
      trailTimer: 0,
    });

    spawnBurst(p.x, p.y - 10, "#f97316", 12, 140);
    syncHud();
  }

  function detonateRocket(r) {
    sound.playRocketExplosion();
    addShake(15, 0.38);

    state.shockwaves.push({
      x: r.x,
      y: r.y,
      radius: 14,
      maxRadius: r.blastRadius,
      life: 0.36,
      maxLife: 0.36,
    });

    spawnDecal(r.x, r.y, "#141110", 42);
    spawnBurst(r.x, r.y, "#f97316", 26, 290);
    spawnBurst(r.x, r.y, "#fde047", 16, 220);
    spawnBurst(r.x, r.y, "#57534e", 14, 150);
    spawnFloatingText(r.x, r.y - 18, "💥 BOOM!", "#fde047", 22);

    // 1. Blast all intact blockades inside explosion radius (freeing their upgrades!)
    for (let uIdx = 0; uIdx < state.upgrades.length; uIdx++) {
      const u = state.upgrades[uIdx];
      if (!u.blockade || u.blockade.hp <= 0) continue;
      const bk = u.blockade;
      const bkX = u.x;
      const bkY = u.y + 30;
      const dx = bkX - r.x;
      const dy = bkY - r.y;
      const maxD = r.blastRadius + bk.width * 0.45;
      if (dx * dx + dy * dy <= maxD * maxD) {
        bk.hp -= r.damage;
        bk.hitFlash = 0.14;
        spawnDamageNumber(bkX, bkY - 8, r.damage, "#fb923c", true);
        if (bk.hp <= 0) {
          bk.hp = 0;
          u.blockade = null;
          sound.playBlockadeBreak();
          spawnBlockadeShatter(bkX, bkY, bk.width);
          spawnFloatingText(bkX, bkY - 12, "BLOCKADE BREACHED!", "#fde047", 15);
          state.score += 50;
        }
      }
    }

    // 1b. Chain-detonate any explosive fuel barrels inside rocket blast radius
    for (const barrel of state.barrels.slice()) {
      if (!barrel || barrel.exploded) continue;
      if (Math.hypot(barrel.x - r.x, barrel.y - r.y) <= r.blastRadius + barrel.radius) {
        barrel.hp = 0;
        explodeBarrel(barrel);
      }
    }

    // 1c. Damage Military Supply Convoys inside rocket blast radius
    for (const cv of state.convoys.slice()) {
      if (!cv || state.convoys.indexOf(cv) === -1) continue;
      if (Math.hypot(cv.x - r.x, cv.y - r.y) <= r.blastRadius + cv.w * 0.6) {
        cv.hp -= r.damage;
        cv.hitFlash = 0.14;
        spawnDamageNumber(cv.x, cv.y - 10, r.damage, "#fde047", true);
        if (cv.hp <= 0) {
          removeConvoy(cv);
          destroyMilitaryConvoy(cv);
        }
      }
    }

    // 2. Blast all zombies & bosses inside explosion radius (snapshot prevents Bloater chain-splice crashes!)
    let blastKills = 0;
    for (const z of state.zombies.slice()) {
      if (!z || z.hp <= 0 || state.zombies.indexOf(z) === -1) continue;
      const dx = z.x - r.x;
      const dy = z.y - r.y;
      const dist = Math.hypot(dx, dy);
      const maxD = r.blastRadius + z.radius;
      if (dist <= maxD) {
        // 100% damage at center down to 72% at outer blast edge; guaranteed Boss-buster punch against Bosses!
        const falloff = 1 - 0.28 * clamp(dist / maxD, 0, 1);
        const rawDealt = r.damage * falloff;
        const dealt = z.isBoss
          ? Math.round(Math.max(rawDealt, z.maxHp * 0.16 * falloff))
          : Math.round(rawDealt);
        const killed = applyDamageToZombie(z, dealt, true, z.x, z.y - z.radius * 0.4);
        if (killed) {
          blastKills++;
          removeZombie(z);
        }
      }
    }

    // Cluster Rockets Boss Perk: split into 3 secondary mini-bomblet explosions!
    const clusterStacks = state.player && state.player.perks ? state.player.perks.cluster : 0;
    if (clusterStacks > 0 && !r.isClusterSub) {
      const subDmg = Math.round(r.damage * (0.48 + 0.12 * (clusterStacks - 1)));
      const subRad = 92;
      for (let k = 0; k < 3; k++) {
        const ang = -Math.PI / 2 + (k - 1) * 2.1;
        const sx = clamp(r.x + Math.cos(ang) * 76, view.roadLeft + 24, view.roadRight - 24);
        const sy = clamp(r.y + Math.sin(ang) * 68, 24, view.height - 40);
        state.shockwaves.push({ x: sx, y: sy, radius: 8, maxRadius: subRad, life: 0.26, maxLife: 0.26 });
        spawnBurst(sx, sy, "#f97316", 14, 190);
        for (const z of state.zombies.slice()) {
          if (!z || z.hp <= 0 || state.zombies.indexOf(z) === -1) continue;
          if (Math.hypot(z.x - sx, z.y - sy) <= subRad + z.radius) {
            const killed = applyDamageToZombie(z, subDmg, true, z.x, z.y - 6);
            if (killed) {
              blastKills++;
              removeZombie(z);
            }
          }
        }
      }
    }

    if (blastKills >= 10) {
      unlockBadge("demolitionist");
    }
  }

  function destroyMilitaryConvoy(cv) {
    sound.playRocketExplosion();
    addShake(11, 0.3);
    spawnBurst(cv.x, cv.y, "#fde047", 28, 250);
    spawnBurst(cv.x, cv.y, "#4ade80", 18, 190);
    spawnFloatingText(cv.x, cv.y - 20, "🚚 CONVOY LOOT SHOWER!", "#fde047", 20);
    showAlert("🚚 CONVOY BREACHED — CLAIM THE SUPPLY SHOWER!", false, 2.3);
    state.score += 350;

    // Shower 3 unlocked crates across adjacent lanes (including a guaranteed Rocket or Medkit!)
    const laneCenterIdx = clamp(Math.floor((cv.x - view.roadLeft) / view.laneWidth), 0, view.laneCount - 1);
    const lanes = [
      clamp(laneCenterIdx - 1, 0, view.laneCount - 1),
      laneCenterIdx,
      clamp(laneCenterIdx + 1, 0, view.laneCount - 1),
    ];
    spawnSingleUpgrade(lanes[0], false, "soldier", Math.max(40, cv.y - 24), false);
    spawnSingleUpgrade(lanes[1], false, "rocket", Math.max(40, cv.y), true);
    spawnSingleUpgrade(lanes[2], false, state.player.hp < state.player.maxHp * 0.7 ? "medkit" : "damage", Math.max(40, cv.y - 16), false);
  }

  // ==================== PARTICLES, DAMAGE NUMBERS & FX ====================
  function addShake(mag, duration) {
    state.shakeMag = Math.max(state.shakeMag, mag);
    state.shakeTime = Math.max(state.shakeTime, duration);
  }

  function spawnBurst(x, y, color, count, speedMax) {
    // Keep total active particles bounded so chain explosions stay smooth on mobile
    if (state.particles.length > 260) {
      state.particles.splice(0, state.particles.length - 220);
    }
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = rand(35, speedMax);
      state.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: rand(2.2, 5.5),
        color,
        life: rand(0.22, 0.55),
        maxLife: 0.55,
        gravity: 0,
      });
    }
  }

  function spawnBlockadeShatter(x, y, width) {
    const colors = ["#9ca3af", "#6b7280", "#d97706", "#374151", "#f59e0b"];
    for (let i = 0; i < 28; i++) {
      const px = x + rand(-width * 0.45, width * 0.45);
      const ang = rand(-Math.PI, Math.PI);
      const spd = rand(60, 260);
      state.particles.push({
        x: px,
        y: y + rand(-10, 10),
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: rand(3.5, 8.5),
        color: colors[randInt(0, colors.length - 1)],
        life: rand(0.35, 0.75),
        maxLife: 0.75,
        gravity: 220,
      });
    }
  }

  function spawnDecal(x, y, color, radius) {
    state.decals.push({
      x,
      y,
      color,
      radius,
      alpha: 0.48,
    });
    if (state.decals.length > 55) {
      state.decals.shift();
    }
  }

  function spawnFloatingText(x, y, text, color, size) {
    if (state.hudLayout && state.hudLayout.alerts && !state.hudLayout.alerts.floatingText) return;
    state.floatingTexts.push({
      x,
      y,
      text,
      color,
      size: size || 16,
      life: 1.15,
      maxLife: 1.15,
      vy: -54,
    });
  }

  function spawnDamageNumber(x, y, amount, color, isHeavy) {
    if (state.hudLayout && state.hudLayout.alerts && !state.hudLayout.alerts.damageNumbers) return;
    if (state.damageNumbers.length >= 68) {
      state.damageNumbers.shift();
    }
    state.damageNumbers.push({
      x: x + rand(-14, 14),
      y: y + rand(-8, 6),
      vx: rand(-26, 26),
      vy: rand(-88, -58),
      text: `-${Math.round(amount)}`,
      color: color || "#ffffff",
      size: isHeavy ? 15 : 12,
      life: 0.56,
      maxLife: 0.56,
    });
  }

  // ==================== UPDATE LOOP ====================
  let nextZombieId = 1;

  function update(dt) {
    // Always animate ambient embers
    for (const e of state.embers) {
      e.x += e.vx * dt;
      e.y += e.vy * dt;
      if (e.x > view.width + 10) e.x = -10;
      if (e.y > view.height + 10) {
        e.y = -10;
        e.x = Math.random() * view.width;
      }
    }

    // Update live audio status meter whenever Settings panel is visible
    if (!pauseSettingsView.classList.contains("hidden") && audioStatusTextEl && audioMeterFillEl) {
      const st = sound.getStatus();
      if (st.muted) {
        audioStatusTextEl.textContent = "ENGINE: MUTED (PRESS M)";
        audioStatusTextEl.style.color = "#f87171";
        audioMeterFillEl.style.width = "0%";
      } else if (st.state === "running") {
        audioStatusTextEl.textContent = `ENGINE: RUNNING (${Math.round(st.sampleRate / 1000)}kHz • t=${st.currentTime.toFixed(1)}s)`;
        audioStatusTextEl.style.color = st.currentTime > 0 ? "#4ade80" : "#fbbf24";
        audioMeterFillEl.style.width = `${Math.round(st.level * 100)}%`;
      } else {
        audioStatusTextEl.textContent = `ENGINE: ${st.state.toUpperCase()} — CLICK TEST`;
        audioStatusTextEl.style.color = "#fbbf24";
        audioMeterFillEl.style.width = "0%";
      }
    }

    if (state.mode !== "playing") {
      if (state.mode === "start") {
        state.scrollOffset = (state.scrollOffset + 90 * dt) % 120;
      }
      return;
    }

    const p = state.player;
    const diff = getDiff();
    state.time += dt;
    state.roadSpeed = 175 + Math.min(115, (state.wave - 1) * 14);
    state.scrollOffset = (state.scrollOffset + state.roadSpeed * dt) % 120;
    state.distanceMiles += (state.roadSpeed * dt) / 2800;

    if (state.alertTimer > 0) {
      state.alertTimer -= dt;
      if (state.alertTimer <= 0) {
        alertBannerEl.classList.add("hidden");
      }
    }

    if (state.shakeTime > 0) {
      state.shakeTime -= dt;
      if (state.shakeTime <= 0) state.shakeMag = 0;
    }
    if (state.damageFlash > 0) {
      state.damageFlash = Math.max(0, state.damageFlash - dt * 1.4);
    }

    // Wave progression every 20 seconds (pause wave countdown while a Boss is alive or spawns frozen!)
    if (!getActiveBoss() && !state.admin.freezeSpawns) {
      state.waveTimer += dt;
      if (state.waveTimer >= 20) {
        state.waveTimer = 0;
        state.wave += 1;

        if (state.wave % 3 === 0) {
          // BOSS WAVE!
          spawnBossZombie(state.wave);
          spawnUpgradeEvent();
        } else {
          sound.playWaveHorn(false);
          showAlert(`WAVE ${state.wave} — HORDE SURGE!`, false, 2.3);
          spawnZombieWaveCluster();
          spawnUpgradeEvent();
        }
      }
    }

    // Periodic ambient zombie groans when zombies are present
    state.zombieGroanTimer -= dt;
    if (state.zombieGroanTimer <= 0 && state.zombies.length > 0) {
      state.zombieGroanTimer = rand(2.6, 5.0);
      sound.playZombieGroan(false);
    }

    // Update dynamic weather (clear / rain / snow + ground snow accumulation) & Day/Night cycle
    updateWeather(dt);
    updateDayNight(dt);

    // Road cracks / patches scrolling North -> South
    for (const m of state.roadMarks) {
      m.y += state.roadSpeed * dt;
      if (m.y > view.height + 80) {
        Object.assign(m, makeRoadMark(-80));
      }
    }

    // Shoulder wrecks scrolling North -> South
    state.wreckTimer -= dt;
    if (state.wreckTimer <= 0) {
      state.wreckTimer = rand(1.1, 2.3);
      state.wrecks.push(makeWreck(-120));
    }
    for (let i = state.wrecks.length - 1; i >= 0; i--) {
      const w = state.wrecks[i];
      w.y += state.roadSpeed * dt;
      if (w.smoking) {
        w.smokeTimer -= dt;
        if (w.smokeTimer <= 0) {
          w.smokeTimer = 0.22;
          state.particles.push({
            x: w.x + rand(-8, 8),
            y: w.y + rand(-8, 8),
            vx: rand(10, 26),
            vy: rand(-25, 10) + state.roadSpeed * 0.25,
            size: rand(5, 11),
            color: "rgba(90, 86, 82, 0.45)",
            life: 0.75,
            maxLife: 0.75,
            gravity: 0,
          });
        }
      }
      if (w.y > view.height + 140) {
        state.wrecks.splice(i, 1);
      }
    }

    // Overhead highway gantry signs
    state.gantryTimer -= dt;
    if (state.gantryTimer <= 0) {
      state.gantryTimer = rand(11, 17);
      state.gantries.push(makeGantry());
    }
    for (let i = state.gantries.length - 1; i >= 0; i--) {
      state.gantries[i].y += state.roadSpeed * 1.18 * dt;
      if (state.gantries[i].y > view.height + 120) {
        state.gantries.splice(i, 1);
      }
    }

    // Road splat decals scrolling South
    for (let i = state.decals.length - 1; i >= 0; i--) {
      state.decals[i].y += state.roadSpeed * dt;
      if (state.decals[i].y > view.height + 60) {
        state.decals.splice(i, 1);
      }
    }

    // Player 2D movement (left/right AND forward/backward) + low walking footstep audio
    const pad = 32;
    const minX = view.roadLeft + pad;
    const maxX = view.roadRight - pad;
    const minY = getPlayerMinY();
    const maxY = getPlayerMaxY();
    p.prevX = p.x;
    p.prevY = p.y;

    let moveX = 0;
    let moveY = 0;
    if (input.left) moveX -= 1;
    if (input.right) moveX += 1;
    if (input.up) moveY -= 1;
    if (input.down) moveY += 1;

    if (moveX !== 0 || moveY !== 0) {
      input.pointerActive = false;
      input.touchActive = false;
      const len = Math.hypot(moveX, moveY);
      p.x += (moveX / len) * p.moveSpeed * dt;
      p.y += (moveY / len) * p.moveSpeed * dt;
    } else if (input.pointerActive) {
      const targetX = clamp(input.pointerX, minX, maxX);
      const targetY = clamp(input.pointerY, minY, maxY);
      const diffX = targetX - p.x;
      const diffY = targetY - p.y;
      const dist = Math.hypot(diffX, diffY);
      if (dist > 0.5) {
        // Fast, silky follow so sliding or tapping to dodge wrecks & grab upgrades feels instant
        const speedMult =
          state.controlMode === "direct" && (input.touchActive || isCompactPhone())
            ? 2.85
            : input.touchActive
            ? 2.4
            : 1.65;
        const maxStep = p.moveSpeed * speedMult * dt;
        const step = Math.min(dist, maxStep);
        p.x += (diffX / dist) * step;
        p.y += (diffY / dist) * step;
      } else if (!input.touchActive && state.controlMode === "direct") {
        input.pointerActive = false;
      }
    }
    p.x = clamp(p.x, minX, maxX);
    p.y = clamp(p.y, minY, maxY);

    const isMoving = Math.hypot(p.x - p.prevX, p.y - p.prevY) > 1.2;
    sound.playFootstep(isMoving);

    if (p.invulnTimer > 0) p.invulnTimer = Math.max(0, p.invulnTimer - dt);
    if (p.recoveryShieldTimer > 0) p.recoveryShieldTimer = Math.max(0, p.recoveryShieldTimer - dt);
    if (p.rocketCooldown > 0) p.rocketCooldown = Math.max(0, p.rocketCooldown - dt);
    if (p.overdriveTimer > 0) p.overdriveTimer = Math.max(0, p.overdriveTimer - dt);
    if (p.recoil > 0) p.recoil = Math.max(0, p.recoil - dt * 26);
    if (p.muzzleFlash > 0) p.muzzleFlash = Math.max(0, p.muzzleFlash - dt);

    // Firing
    p.fireCooldown -= dt;
    if ((input.autoFire || input.fireHeld) && p.fireCooldown <= 0) {
      fireSquadWeapons();
      p.fireCooldown = 1 / getEffectiveFireRate();
    }

    // Spawners (respect Admin Sandbox Pause Spawns toggle)
    if (!state.admin.freezeSpawns) {
      state.zombieSpawnTimer -= dt;
      if (state.zombieSpawnTimer <= 0) {
        spawnZombieWaveCluster();
        const baseInterval = Math.max(0.46, (2.05 - (state.wave - 1) * 0.165) / diff.spawnRate);
        state.zombieSpawnTimer = rand(baseInterval * 0.8, baseInterval * 1.15);
      }

      state.upgradeSpawnTimer -= dt;
      if (state.upgradeSpawnTimer <= 0) {
        spawnUpgradeEvent();
        state.upgradeSpawnTimer = rand(5.0, 7.2);
      }

      state.barrelSpawnTimer -= dt;
      if (state.barrelSpawnTimer <= 0) {
        spawnFuelBarrel(false);
        state.barrelSpawnTimer = rand(6.2, 9.8);
      }

      // Jackknifed 18-Wheeler Bottleneck Hazard (Wave 3+)
      if (state.wave >= 3) {
        state.hazardSpawnTimer -= dt;
        if (state.hazardSpawnTimer <= 0 && state.roadHazards.length === 0) {
          const spawned = spawnJackknifedSemi(false);
          state.hazardSpawnTimer = spawned ? rand(18, 28) : 2.8;
        }
      }

      // Armored Military Supply Convoy Truck (Wave 2+)
      if (state.wave >= 2) {
        state.convoySpawnTimer -= dt;
        if (state.convoySpawnTimer <= 0 && state.convoys.length === 0) {
          spawnMilitaryConvoy();
          state.convoySpawnTimer = rand(22, 34);
        }
      }
    }

    // Delayed Boss-Kill Perk Draft popup (gives 0.7s to enjoy the Boss death burst!)
    if (state.pendingPerkDraftTimer > 0) {
      state.pendingPerkDraftTimer -= dt;
      if (state.pendingPerkDraftTimer <= 0 && state.mode === "playing") {
        openPerkDraft();
        return;
      }
    }

    // Achievement Checks: Untouchable (Wave 6+ no-hit) & Blizzard Veteran (snow >= 60%)
    if (state.wave >= 6 && state.damageTakenCount === 0) {
      unlockBadge("untouchable");
    }
    if (state.weather.snowAccumulation >= 0.6) {
      unlockBadge("blizzard");
    }

    // Update Ricochet tracer lines
    for (let i = state.tracerLines.length - 1; i >= 0; i--) {
      state.tracerLines[i].life -= dt;
      if (state.tracerLines[i].life <= 0) state.tracerLines.splice(i, 1);
    }

    // Update A-10 Air-Support Strikes (jet flyover + staggered 4-lane napalm carpet bombs!)
    for (let i = state.airstrikes.length - 1; i >= 0; i--) {
      const as = state.airstrikes[i];
      as.life -= dt;
      as.y -= as.speed * dt;
      for (const drop of as.drops) {
        if (!drop.detonated) {
          drop.delay -= dt;
          if (drop.delay <= 0) {
            drop.detonated = true;
            sound.playRocketExplosion();
            addShake(10, 0.22);
            const blastR = 112;
            const strikeDmg = Math.round(Math.max(240 + state.wave * 60, getBaseSquadDpsEstimate() * 1.45));
            state.shockwaves.push({ x: drop.x, y: drop.y, radius: 10, maxRadius: blastR, life: 0.3, maxLife: 0.3 });
            spawnDecal(drop.x, drop.y, "#141110", 28);
            spawnBurst(drop.x, drop.y, "#f97316", 16, 230);
            spawnBurst(drop.x, drop.y, "#fde047", 10, 170);

            // Breach blockades inside napalm drop
            for (const u of state.upgrades) {
              if (!u.blockade || u.blockade.hp <= 0) continue;
              if (Math.hypot(u.x - drop.x, (u.y + 30) - drop.y) <= blastR + u.blockade.width * 0.4) {
                u.blockade = null;
                sound.playBlockadeBreak();
                spawnBlockadeShatter(u.x, u.y + 30, 80);
              }
            }
            // Damage Convoys inside napalm drop
            for (const cv of state.convoys.slice()) {
              if (!cv || state.convoys.indexOf(cv) === -1) continue;
              if (Math.hypot(cv.x - drop.x, cv.y - drop.y) <= blastR + cv.w * 0.5) {
                cv.hp -= strikeDmg;
                if (cv.hp <= 0) {
                  removeConvoy(cv);
                  destroyMilitaryConvoy(cv);
                }
              }
            }
            // Shred zombies & chunk Bosses inside napalm drop (snapshot avoids Bloater chain-splice crashes!)
            for (const z of state.zombies.slice()) {
              if (!z || z.hp <= 0 || state.zombies.indexOf(z) === -1) continue;
              if (Math.hypot(z.x - drop.x, z.y - drop.y) <= blastR + z.radius) {
                const dmg = z.isBoss ? Math.round(Math.max(strikeDmg * 0.45, z.maxHp * 0.045)) : strikeDmg;
                const killed = applyDamageToZombie(z, dmg, true, z.x, z.y - 6);
                if (killed) removeZombie(z);
              }
            }
          }
        }
      }
      if (as.life <= 0) state.airstrikes.splice(i, 1);
    }

    // Update Jackknifed 18-Wheeler Road Hazards
    for (let i = state.roadHazards.length - 1; i >= 0; i--) {
      const hz = state.roadHazards[i];
      hz.y += hz.speed * dt;
      hz.smokeTimer -= dt;
      if (hz.smokeTimer <= 0 && hz.y > -60 && hz.y < view.height) {
        hz.smokeTimer = 0.08;
        // Emit fire sparks & smoke directly from the burning engine hood of the tractor cab
        const L = getSemiLayout(hz);
        const hoodX = hz.x + L.dir * (L.pivotX + Math.cos(L.cabAng) * 51 * L.cabScale);
        const hoodY = hz.y + L.pivotY + Math.sin(L.cabAng) * 51 * L.cabScale;
        state.particles.push({
          x: hoodX + rand(-8, 8),
          y: hoodY + rand(-6, 6),
          vx: rand(-22, 22),
          vy: rand(-48, -14),
          size: rand(6, 12),
          color: Math.random() < 0.45 ? "#f97316" : "rgba(60, 58, 55, 0.72)",
          life: rand(0.28, 0.55),
          maxLife: 0.55,
          gravity: 0,
        });
      }
      // Exact oriented trailer + tractor cab collision (with 2px player forgiveness — no invisible box corners!)
      if (hitTestSemiCircle(hz, p.x, p.y, Math.max(8, p.coreRadius - 2))) {
        damagePlayer(30, "Slammed into a burning jackknifed semi-truck!", false);
      }
      if (hz.y > view.height + 160) state.roadHazards.splice(i, 1);
    }

    // Update Armored Military Supply Convoys
    for (let i = state.convoys.length - 1; i >= 0; i--) {
      const cv = state.convoys[i];
      cv.y += cv.speed * dt;
      if (cv.hitFlash > 0) cv.hitFlash -= dt;
      const nearX = clamp(p.x, cv.x - cv.w / 2, cv.x + cv.w / 2);
      const nearY = clamp(p.y, cv.y - cv.h / 2, cv.y + cv.h / 2);
      if (Math.hypot(p.x - nearX, p.y - nearY) <= p.coreRadius) {
        damagePlayer(20, "Clipped by an armored supply convoy truck.", false);
      }
      if (cv.y > view.height + 130) state.convoys.splice(i, 1);
    }

    // Update bullets & hit checks (with per-hit damage numbers & hit audio!)
    for (let i = state.bullets.length - 1; i >= 0; i--) {
      const b = state.bullets[i];
      b.x += b.vx * dt;
      b.y += b.vy * dt;

      if (b.y < -40 || b.y > view.height + 40 || b.x < view.roadLeft - 60 || b.x > view.roadRight + 60) {
        state.bullets.splice(i, 1);
        continue;
      }

      let consumed = false;

      // 1. Check collision with active blockades on upgrades
      for (let uIdx = 0; uIdx < state.upgrades.length; uIdx++) {
        const u = state.upgrades[uIdx];
        if (!u.blockade || u.blockade.hp <= 0) continue;

        const bk = u.blockade;
        const bkX = u.x;
        const bkY = u.y + 30;
        if (
          b.x >= bkX - bk.width / 2 - 4 &&
          b.x <= bkX + bk.width / 2 + 4 &&
          b.y >= bkY - bk.height / 2 - 4 &&
          b.y <= bkY + bk.height / 2 + 4
        ) {
          bk.hp -= b.damage;
          bk.hitFlash = 0.1;
          sound.playBlockadeHit();
          spawnDamageNumber(b.x, bkY - 6, b.damage, "#fb923c", b.damage >= 35);
          spawnBurst(b.x, bkY + bk.height * 0.35, "#fbbf24", 3, 120);

          if (bk.hp <= 0) {
            bk.hp = 0;
            u.blockade = null;
            sound.playBlockadeBreak();
            addShake(5.5, 0.16);
            spawnBlockadeShatter(bkX, bkY, bk.width);
            spawnFloatingText(bkX, bkY - 12, "BLOCKADE BREACHED!", "#fde047", 15);
            state.score += 50;
          }
          consumed = true;
          break;
        }
      }

      if (consumed) {
        state.bullets.splice(i, 1);
        continue;
      }

      // 1b. Check collision with Explosive Red Fuel Barrels
      for (let brIdx = state.barrels.length - 1; brIdx >= 0; brIdx--) {
        const br = state.barrels[brIdx];
        if (br.exploded) continue;
        const dx = b.x - br.x;
        const dy = b.y - br.y;
        const hitR = br.radius + 5;
        if (dx * dx + dy * dy <= hitR * hitR) {
          br.hp -= b.damage;
          br.hitFlash = 0.09;
          sound.playBlockadeHit();
          spawnDamageNumber(b.x, b.y - 6, b.damage, "#fb923c", false);
          spawnBurst(b.x, b.y, "#f97316", 4, 120);
          if (br.hp <= 0) {
            explodeBarrel(br);
          }
          consumed = true;
          break;
        }
      }

      if (consumed) {
        state.bullets.splice(i, 1);
        continue;
      }

      // 1c. Check collision with Armored Military Supply Convoys (shoot open for loot shower!)
      for (const cv of state.convoys.slice()) {
        if (!cv || state.convoys.indexOf(cv) === -1) continue;
        if (
          b.x >= cv.x - cv.w / 2 - 4 &&
          b.x <= cv.x + cv.w / 2 + 4 &&
          b.y >= cv.y - cv.h / 2 - 4 &&
          b.y <= cv.y + cv.h / 2 + 4
        ) {
          cv.hp -= b.damage;
          cv.hitFlash = 0.09;
          sound.playBlockadeHit();
          spawnDamageNumber(b.x, b.y - 6, b.damage, "#fde047", b.damage >= 35);
          spawnBurst(b.x, b.y, "#fbbf24", 3, 115);
          if (cv.hp <= 0) {
            removeConvoy(cv);
            destroyMilitaryConvoy(cv);
          }
          consumed = true;
          break;
        }
      }
      if (consumed) {
        state.bullets.splice(i, 1);
        continue;
      }

      // 2. Check collision with zombies BEFORE the semi-truck so zombies in front of or beside the truck are always hittable!
      for (const z of state.zombies.slice()) {
        if (!z || z.hp <= 0 || state.zombies.indexOf(z) === -1) continue;
        if (!z.id) z.id = nextZombieId++;
        if (b.hitIds.has(z.id)) continue;

        const dx = b.x - z.x;
        const dy = b.y - z.y;
        const hitR = z.radius + 5;
        if (dx * dx + dy * dy <= hitR * hitR) {
          b.hitIds.add(z.id);
          const killed = applyDamageToZombie(z, b.damage, b.isHeavy, b.x, b.y);
          if (killed) removeZombie(z);

          // Ricochet Shot Boss Perk: 40% chance to bounce into nearest zombie within 160px!
          const ricoStacks = p.perks ? p.perks.ricochet : 0;
          if (ricoStacks > 0 && Math.random() < Math.min(0.85, 0.4 + 0.18 * (ricoStacks - 1))) {
            let bestTarget = null;
            let bestDist = 165;
            for (const cand of state.zombies) {
              if (!cand || cand === z || cand.hp <= 0) continue;
              const d2 = Math.hypot(cand.x - z.x, cand.y - z.y);
              if (d2 < bestDist) {
                bestDist = d2;
                bestTarget = cand;
              }
            }
            if (bestTarget && state.zombies.indexOf(bestTarget) !== -1) {
              state.tracerLines.push({ x1: z.x, y1: z.y, x2: bestTarget.x, y2: bestTarget.y, life: 0.12, maxLife: 0.12 });
              const ricoDmg = Math.max(4, Math.round(b.damage * 0.72));
              const rKilled = applyDamageToZombie(bestTarget, ricoDmg, b.isHeavy, bestTarget.x, bestTarget.y);
              if (rKilled) removeZombie(bestTarget);
            }
          }

          if (b.pierce > 0) {
            b.pierce -= 1;
          } else {
            consumed = true;
            break;
          }
        }
      }

      if (consumed) {
        state.bullets.splice(i, 1);
        continue;
      }

      // 3. Check collision with Jackknifed Semi-Truck solid steel trailer & cab (exact OBB silhouette!)
      for (let hIdx = 0; hIdx < state.roadHazards.length; hIdx++) {
        const hz = state.roadHazards[hIdx];
        if (hitTestSemiCircle(hz, b.x, b.y, 1.5)) {
          spawnBurst(b.x, b.y, "#fde047", 3, 120);
          consumed = true;
          break;
        }
      }

      if (consumed) {
        state.bullets.splice(i, 1);
      }
    }

    // Update flying Rocket Launcher projectiles
    for (let i = state.rockets.length - 1; i >= 0; i--) {
      const r = state.rockets[i];
      r.vy = Math.max(-r.maxSpeed, r.vy + r.accel * dt);
      r.y += r.vy * dt;

      // Exhaust smoke & flame trail
      r.trailTimer -= dt;
      if (r.trailTimer <= 0) {
        r.trailTimer = 0.018;
        state.particles.push({
          x: r.x + rand(-3, 3),
          y: r.y + 14,
          vx: rand(-22, 22),
          vy: rand(40, 110),
          size: rand(3.5, 7),
          color: Math.random() < 0.55 ? "#f97316" : "rgba(180, 175, 170, 0.7)",
          life: rand(0.18, 0.34),
          maxLife: 0.34,
          gravity: 0,
        });
      }

      let hit = false;

      // Check direct hit against intact blockades
      for (let uIdx = 0; uIdx < state.upgrades.length; uIdx++) {
        const u = state.upgrades[uIdx];
        if (!u.blockade || u.blockade.hp <= 0) continue;
        const bk = u.blockade;
        const bkX = u.x;
        const bkY = u.y + 30;
        if (
          r.x >= bkX - bk.width / 2 - r.radius &&
          r.x <= bkX + bk.width / 2 + r.radius &&
          r.y >= bkY - bk.height / 2 - r.radius &&
          r.y <= bkY + bk.height / 2 + r.radius
        ) {
          hit = true;
          break;
        }
      }

      // Check direct hit against Explosive Fuel Barrels
      if (!hit) {
        for (let brIdx = 0; brIdx < state.barrels.length; brIdx++) {
          const br = state.barrels[brIdx];
          if (br.exploded) continue;
          if (Math.hypot(r.x - br.x, r.y - br.y) <= br.radius + r.radius + 6) {
            hit = true;
            break;
          }
        }
      }

      // Check direct hit against Armored Military Supply Convoys
      if (!hit) {
        for (let cIdx = 0; cIdx < state.convoys.length; cIdx++) {
          const cv = state.convoys[cIdx];
          if (
            r.x >= cv.x - cv.w / 2 - r.radius &&
            r.x <= cv.x + cv.w / 2 + r.radius &&
            r.y >= cv.y - cv.h / 2 - r.radius &&
            r.y <= cv.y + cv.h / 2 + r.radius
          ) {
            hit = true;
            break;
          }
        }
      }

      // Check direct hit against zombies or Bosses
      if (!hit) {
        for (let zIdx = 0; zIdx < state.zombies.length; zIdx++) {
          const z = state.zombies[zIdx];
          const dx = r.x - z.x;
          const dy = r.y - z.y;
          const hitR = z.radius + r.radius + 6;
          if (dx * dx + dy * dy <= hitR * hitR) {
            hit = true;
            break;
          }
        }
      }

      // Check direct hit against Jackknifed 18-Wheeler solid steel trailer & tractor cab (exact OBB!)
      if (!hit) {
        for (let hIdx = 0; hIdx < state.roadHazards.length; hIdx++) {
          const hz = state.roadHazards[hIdx];
          if (hitTestSemiCircle(hz, r.x, r.y, r.radius + 1)) {
            hit = true;
            break;
          }
        }
      }

      if (hit) {
        detonateRocket(r);
        state.rockets.splice(i, 1);
      } else if (r.y < -50) {
        state.rockets.splice(i, 1);
      }
    }

    // Update explosion shockwave rings
    for (let i = state.shockwaves.length - 1; i >= 0; i--) {
      const sw = state.shockwaves[i];
      sw.life -= dt;
      const progress = 1 - clamp(sw.life / sw.maxLife, 0, 1);
      sw.radius = 14 + (sw.maxRadius - 14) * progress;
      if (sw.life <= 0) {
        state.shockwaves.splice(i, 1);
      }
    }

    // Update Explosive Fuel Barrels
    for (let i = state.barrels.length - 1; i >= 0; i--) {
      const br = state.barrels[i];
      if (br.exploded) {
        state.barrels.splice(i, 1);
        continue;
      }
      br.y += br.speed * dt;
      if (br.hitFlash > 0) br.hitFlash -= dt;

      if (Math.hypot(br.x - p.x, br.y - p.y) <= br.radius + p.coreRadius) {
        explodeBarrel(br);
        damagePlayer(18, "Caught in a red fuel barrel blast.", false);
        state.barrels.splice(i, 1);
        continue;
      }
      if (br.y > view.height + 60) {
        state.barrels.splice(i, 1);
      }
    }

    // Update Toxic Acid Puddles (from Acid Spitters)
    for (let i = state.acidPuddles.length - 1; i >= 0; i--) {
      const ap = state.acidPuddles[i];
      ap.y += state.roadSpeed * 0.62 * dt;
      ap.life -= dt;
      if (ap.life <= 0 || ap.y > view.height + 60) {
        state.acidPuddles.splice(i, 1);
        continue;
      }
      if (Math.hypot(ap.x - p.x, ap.y - p.y) <= ap.radius + p.coreRadius * 0.72) {
        damagePlayer(12, "Dissolved in a Spitter's toxic acid puddle.", false);
        spawnFloatingText(p.x, p.y - 42, "☣ ACID BURN!", "#4ade80", 15);
      }
    }

    // Update Boss Telegraphed Lane Warnings -> Launch Flaming Car Wrecks!
    for (let i = state.bossWarnings.length - 1; i >= 0; i--) {
      const bw = state.bossWarnings[i];
      bw.timer -= dt;
      if (bw.timer <= 0) {
        const activeBoss = getActiveBoss();
        if (activeBoss) {
          activeBoss.throwWindupTimer = 0;
          activeBoss.throwFollowTimer = 0.45;
          addShake(8, 0.22);
          spawnBurst(activeBoss.x, activeBoss.y + 18, "#f97316", 14, 175);
        }
        state.thrownWrecks.push({
          x: bw.x,
          y: Math.max(-40, activeBoss ? activeBoss.y + 16 : bw.sourceY),
          w: 36,
          h: 64,
          speed: 550,
          rot: 0,
          rotSpeed: rand(4.5, 7.5) * (Math.random() < 0.5 ? -1 : 1),
          trailTimer: 0,
        });
        sound.playRocketLaunch();
        state.bossWarnings.splice(i, 1);
      }
    }

    // Update Flaming Thrown Car Wrecks
    for (let i = state.thrownWrecks.length - 1; i >= 0; i--) {
      const tw = state.thrownWrecks[i];
      tw.y += tw.speed * dt;
      tw.rot += tw.rotSpeed * dt;
      tw.trailTimer -= dt;
      if (tw.trailTimer <= 0) {
        tw.trailTimer = 0.025;
        state.particles.push({
          x: tw.x + rand(-12, 12),
          y: tw.y - 10,
          vx: rand(-30, 30),
          vy: rand(-60, -10),
          size: rand(5, 10),
          color: Math.random() < 0.6 ? "#f97316" : "rgba(80, 75, 70, 0.75)",
          life: rand(0.2, 0.4),
          maxLife: 0.4,
          gravity: 0,
        });
      }
      if (Math.hypot(tw.x - p.x, tw.y - p.y) <= 26 + p.coreRadius) {
        damagePlayer(34, "Smashed by a Boss's flaming hurled car wreck!", false);
        sound.playBlockadeBreak();
        spawnBurst(tw.x, tw.y, "#f97316", 24, 240);
        state.thrownWrecks.splice(i, 1);
        continue;
      }
      if (tw.y > view.height + 90) {
        state.thrownWrecks.splice(i, 1);
      }
    }

    // Update zombies (snapshot prevents burn-death Bloater explosions from shifting indices mid-loop!)
    for (const z of state.zombies.slice()) {
      if (!z || state.zombies.indexOf(z) === -1) continue;
      if (z.hp <= 0) {
        removeZombie(z);
        continue;
      }

      // Elemental Boss Perk timers (Cryo slow & Incendiary burn damage ticks)
      if (z.cryoTimer > 0) z.cryoTimer = Math.max(0, z.cryoTimer - dt);
      if (z.burnTimer > 0) {
        z.burnTimer = Math.max(0, z.burnTimer - dt);
        z.burnTickTimer = (z.burnTickTimer || 0) - dt;
        if (z.burnTickTimer <= 0 && z.burnDps > 0) {
          z.burnTickTimer = 0.42;
          spawnBurst(z.x, z.y - 6, "#f97316", 2, 70);
          const burnedDead = applyDamageToZombie(z, z.burnDps, false, z.x, z.y - 8);
          if (burnedDead) {
            removeZombie(z);
            continue;
          }
        }
      }

      let moveSpeed = z.speed;
      if (z.cryoTimer > 0) {
        const cryoStacks = p.perks ? p.perks.cryo : 1;
        moveSpeed *= Math.max(0.45, 0.72 - 0.08 * Math.max(0, cryoStacks - 1));
      }
      if (z.isBoss) {
        if (z.throwWindupTimer > 0) {
          // Boss plants feet while hoisting a flaming car overhead, creating a real counter-fire window
          moveSpeed *= 0.25;
        } else if (z.y > view.height * 0.12 && z.y < view.height * 0.45) {
          // Heavy siege pace in the mid-highway engagement zone before final lethal push
          moveSpeed *= 0.78;
        }
      }

      // Highway Leaper crouch telegraph -> mid-air pounce arc!
      if (z.type === "leaper") {
        if (z.leapAirTimer > 0) {
          z.leapAirTimer = Math.max(0, z.leapAirTimer - dt);
          const tLeap = 1 - z.leapAirTimer / 0.36;
          z.x = z.leapStartX + (z.leapTargetX - z.leapStartX) * tLeap;
          z.y = z.leapStartY + (z.leapTargetY - z.leapStartY) * tLeap;
          moveSpeed = 0;
        } else if (z.leapWindupTimer > 0) {
          z.leapWindupTimer -= dt;
          moveSpeed *= 0.12;
          if (z.leapWindupTimer <= 0) {
            z.leapWindupTimer = 0;
            z.leapAirTimer = 0.36;
            z.leapStartX = z.x;
            z.leapStartY = z.y;
            sound.playLeaperPounce();
            spawnBurst(z.x, z.y + 8, "#fbbf24", 6, 110);
          }
        } else if (z.y > 55 && z.y < p.y - 120) {
          z.leapTimer -= dt;
          if (z.leapTimer <= 0) {
            z.leapTimer = rand(2.6, 3.8);
            z.leapWindupTimer = 0.65;
            const shiftLanes = (gameRandom() < 0.5 ? -1 : 1) * view.laneWidth * rand(0.65, 1.15);
            z.leapTargetX = clamp(z.x + shiftLanes, view.roadLeft + 26, view.roadRight - 26);
            z.leapTargetY = Math.min(p.y - 24, z.y + rand(110, 165));
          }
        }
      }

      z.y += moveSpeed * dt;
      z.wobblePhase += z.wobbleRate * dt;
      if (z.hitFlash > 0) z.hitFlash -= dt;
      if (z.shieldRecoil > 0) z.shieldRecoil = Math.max(0, z.shieldRecoil - dt * 28);
      if (z.spitAnimTimer > 0) z.spitAnimTimer = Math.max(0, z.spitAnimTimer - dt);

      // Animated running / stomping footfall dust puffs on the asphalt
      if (!z.isBoss && z.y > 10 && z.y < view.height - 20) {
        z.stepDustTimer -= dt;
        if (z.stepDustTimer <= 0) {
          z.stepDustTimer = z.type === "runner" ? rand(0.14, 0.24) : z.type === "brute" ? rand(0.35, 0.52) : rand(0.32, 0.55);
          state.particles.push({
            x: z.x + (Math.sin(z.wobblePhase) >= 0 ? 7 : -7),
            y: z.y + z.radius * 0.9,
            vx: rand(-14, 14),
            vy: rand(-12, 16),
            size: z.type === "brute" ? rand(4.5, 7.5) : rand(2.5, 4.5),
            color: state.weather.snowAccumulation > 0.25 ? "rgba(226, 238, 248, 0.55)" : "rgba(110, 102, 94, 0.38)",
            life: rand(0.22, 0.38),
            maxLife: 0.38,
            gravity: 0,
          });
        }
      }

      if (z.isBoss) {
        if (z.throwWindupTimer > 0) z.throwWindupTimer = Math.max(0, z.throwWindupTimer - dt);
        if (z.throwFollowTimer > 0) z.throwFollowTimer = Math.max(0, z.throwFollowTimer - dt);
        z.stompTimer -= dt;
        if (z.stompTimer <= 0 && z.y > 0) {
          z.stompTimer = 1.05;
          addShake(3.2, 0.12);
          spawnBurst(z.x + (Math.sin(z.wobblePhase) > 0 ? 18 : -18), z.y + 44, "rgba(150, 140, 130, 0.5)", 6, 75);
        }
        // Phase 2 Enrage at 50% HP: boss speeds up and summons an escort pack!
        if (!z.enraged && z.hp <= z.maxHp * 0.5) {
          z.enraged = true;
          z.speed *= 1.14;
          sound.playZombieGroan(true);
          addShake(10, 0.35);
          showAlert(`☠ ${z.bossTitle} ENRAGED — ESCORT HORDE!`, true, 2.4);
          spawnZombie("riot", 0, 10, true);
          spawnZombie("runner", 1, 22, true);
          spawnZombie("runner", 2, 22, true);
          spawnZombie("riot", 3, 10, true);
        }
        // Telegraphed Boss Attack: hurl 1 flaming car wreck (or 2 on Wave 6+ / Enraged!)
        if (z.y > 35 && z.y < view.height * 0.58) {
          z.attackTimer -= dt;
          if (z.attackTimer <= 0) {
            const doubleThrow = z.spawnWave >= 6 || z.enraged;
            z.attackTimer = doubleThrow ? rand(3.3, 4.6) : rand(4.2, 5.6);
            z.throwWindupTimer = 1.35; // Triggers visible overhead car-hoist throwing wind-up animation!
            const targetLane = clamp(
              Math.floor((p.x - view.roadLeft) / view.laneWidth),
              0,
              view.laneCount - 1
            );
            state.bossWarnings.push({
              lane: targetLane,
              x: laneCenter(targetLane),
              timer: 1.35,
              maxTimer: 1.35,
              sourceY: z.y + 20,
            });
            if (doubleThrow) {
              const secondLane = (targetLane + randInt(1, view.laneCount - 1)) % view.laneCount;
              state.bossWarnings.push({
                lane: secondLane,
                x: laneCenter(secondLane),
                timer: 1.45,
                maxTimer: 1.45,
                sourceY: z.y + 20,
              });
            }
            sound.playBossWarning();
            showAlert(
              doubleThrow ? "⚠ BOSS HURLING 2 WRECKS — DODGE RED LANES!" : "⚠ BOSS HURLING WRECK — DODGE RED LANE!",
              true,
              1.6
            );
          }
        }
      } else if (z.type === "spitter" && z.y > 45 && z.y < view.height * 0.72) {
        // Acid Spitter periodically drops a glowing toxic acid puddle onto the asphalt
        z.spitTimer -= dt;
        if (z.spitTimer <= 0) {
          z.spitTimer = rand(2.6, 4.0);
          z.spitAnimTimer = 0.42; // Triggers visible spit lunge animation!
          sound.playAcidSpit();
          const targetX = clamp(z.x + rand(-28, 28), view.roadLeft + 26, view.roadRight - 26);
          const targetY = Math.min(view.height - 90, z.y + rand(48, 95));
          state.acidPuddles.push({
            x: targetX,
            y: targetY,
            radius: 30,
            life: 5.2,
            maxLife: 5.2,
          });
          spawnBurst(targetX, targetY, "#4ade80", 8, 90);
        }
      }

      // Gentle lateral pursuit only after advancing past upper 28% of highway
      if (z.y > view.height * 0.28 && z.y < p.y + 8) {
        const dx = p.x - z.x;
        z.x += Math.sign(dx) * Math.min(Math.abs(dx), z.steerStrength * dt);
      }
      // Smoothly funnel non-boss zombies around jackknifed semi-trucks into the open lanes
      if (!z.isBoss && state.roadHazards.length > 0) {
        for (const hz of state.roadHazards) {
          if (hitTestSemiCircle(hz, z.x, z.y, z.radius * 0.75) && z.y < hz.y + 42) {
            const pushDir = hz.isLeft ? 1 : -1;
            z.x += pushDir * Math.max(175, z.speed * 1.45) * dt;
            z.y -= moveSpeed * 0.55 * dt;
          }
        }
      }
      z.x = clamp(z.x, view.roadLeft + z.radius + 6, view.roadRight - z.radius - 6);

      // Collision with player squad core
      const dx = z.x - p.x;
      const dy = z.y - p.y;
      const hitDist = z.radius + p.coreRadius;
      if (dx * dx + dy * dy <= hitDist * hitDist) {
        if (z.isBoss) {
          const cause = `Crushed instantly (100% DMG) by ${z.bossTitle} on Wave ${state.wave}.`;
          damagePlayer(p.maxHp, cause, true);
        } else {
          const cause = `Overrun by a ${ZOMBIE_TYPES[z.type].name} on Wave ${state.wave}.`;
          damagePlayer(z.damage, cause, false);
          spawnBurst(z.x, z.y, "#65a30d", 10, 140);
          removeZombie(z);
        }
        continue;
      }

      if (z.y > view.height + 80) {
        if (z.isBoss) {
          sound.setBossMode(false);
        }
        removeZombie(z);
      }
    }

    // Update upgrades & blockades
    for (let i = state.upgrades.length - 1; i >= 0; i--) {
      const u = state.upgrades[i];
      u.y += u.speed * dt;
      u.pulse += dt * 5.2;

      if (u.blockade) {
        const bk = u.blockade;
        if (bk.hitFlash > 0) bk.hitFlash -= dt;
        const bkX = u.x;
        const bkY = u.y + 30;

        const nearestX = clamp(p.x, bkX - bk.width / 2, bkX + bk.width / 2);
        const nearestY = clamp(p.y, bkY - bk.height / 2, bkY + bk.height / 2);
        const dx = p.x - nearestX;
        const dy = p.y - nearestY;
        if (dx * dx + dy * dy <= (p.coreRadius + 3) * (p.coreRadius + 3)) {
          damagePlayer(bk.damage, "Slammed by an intact highway blockade.", false);
          sound.playBlockadeBreak();
          spawnBlockadeShatter(bkX, bkY, bk.width);
          state.upgrades.splice(i, 1);
          continue;
        }
      } else {
        const dx = u.x - p.x;
        const dy = u.y - p.y;
        const pickupDist = u.radius + p.coreRadius + 10;
        if (dx * dx + dy * dy <= pickupDist * pickupDist) {
          collectUpgrade(u);
          state.upgrades.splice(i, 1);
          continue;
        }
      }

      if (u.y > view.height + 90) {
        state.upgrades.splice(i, 1);
      }
    }

    // Update particles
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const pt = state.particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vy += pt.gravity * dt;
      pt.life -= dt;
      if (pt.life <= 0) state.particles.splice(i, 1);
    }

    // Update floating alerts
    for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
      const ft = state.floatingTexts[i];
      ft.y += ft.vy * dt;
      ft.life -= dt;
      if (ft.life <= 0) state.floatingTexts.splice(i, 1);
    }

    // Update per-hit damage numbers
    for (let i = state.damageNumbers.length - 1; i >= 0; i--) {
      const dn = state.damageNumbers[i];
      dn.x += dn.vx * dt;
      dn.y += dn.vy * dt;
      dn.vy += 170 * dt;
      dn.life -= dt;
      if (dn.life <= 0) state.damageNumbers.splice(i, 1);
    }

    syncHud();
  }

  // ==================== RENDERING ====================
  function drawHighwayEnvironment() {
    const w = view.width;
    const h = view.height;
    const rl = view.roadLeft;
    const rr = view.roadRight;
    const rw = view.roadWidth;

    const wastelandGrad = ctx.createLinearGradient(0, 0, 0, h);
    wastelandGrad.addColorStop(0, "#241913");
    wastelandGrad.addColorStop(0.5, "#1b1411");
    wastelandGrad.addColorStop(1, "#14100e");
    ctx.fillStyle = wastelandGrad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "rgba(180, 120, 75, 0.045)";
    for (let y = (state.scrollOffset % 120) - 120; y < h + 120; y += 120) {
      ctx.fillRect(0, y, rl, 34);
      ctx.fillRect(rr, y + 48, w - rr, 34);
    }

    const shoulderW = 24;
    ctx.fillStyle = "#2b2522";
    ctx.fillRect(rl - shoulderW, 0, shoulderW, h);
    ctx.fillRect(rr, 0, shoulderW, h);

    for (const wreck of state.wrecks) {
      drawWreck(wreck);
    }

    const roadGrad = ctx.createLinearGradient(rl, 0, rr, 0);
    roadGrad.addColorStop(0, "#1c1e22");
    roadGrad.addColorStop(0.12, "#25282e");
    roadGrad.addColorStop(0.5, "#282c32");
    roadGrad.addColorStop(0.88, "#25282e");
    roadGrad.addColorStop(1, "#1c1e22");
    ctx.fillStyle = roadGrad;
    ctx.fillRect(rl, 0, rw, h);

    ctx.fillStyle = "rgba(0, 0, 0, 0.14)";
    for (let lane = 0; lane < view.laneCount; lane++) {
      const cx = laneCenter(lane);
      ctx.fillRect(cx - 18, 0, 9, h);
      ctx.fillRect(cx + 9, 0, 9, h);
    }

    for (const m of state.roadMarks) {
      ctx.save();
      ctx.translate(m.x, m.y);
      ctx.rotate(m.rot);
      if (m.kind === "patch") {
        ctx.fillStyle = "rgba(15, 17, 20, 0.45)";
        ctx.fillRect(-m.w / 2, -m.h / 2, m.w, m.h);
      } else if (m.kind === "oil") {
        ctx.fillStyle = "rgba(12, 16, 22, 0.52)";
        ctx.beginPath();
        ctx.ellipse(0, 0, m.w * 0.45, m.h * 0.35, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.strokeStyle = "rgba(10, 10, 12, 0.72)";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-m.w * 0.4, -m.h * 0.3);
        ctx.lineTo(-m.w * 0.08, 0);
        ctx.lineTo(m.w * 0.15, -m.h * 0.12);
        ctx.lineTo(m.w * 0.42, m.h * 0.25);
        ctx.stroke();
      }
      ctx.restore();
    }

    ctx.fillStyle = "rgba(229, 231, 235, 0.42)";
    ctx.fillRect(rl + 8, 0, 4, h);
    ctx.fillRect(rr - 12, 0, 4, h);

    const centerX = rl + rw / 2;
    ctx.fillStyle = "rgba(234, 179, 8, 0.56)";
    ctx.fillRect(centerX - 5, 0, 3.5, h);
    ctx.fillRect(centerX + 1.5, 0, 3.5, h);

    ctx.fillStyle = "rgba(229, 231, 235, 0.46)";
    const dashStep = 60;
    const dashLen = 30;
    const offset = state.scrollOffset % dashStep;
    for (const laneIdx of [1, 3]) {
      const lx = rl + view.laneWidth * laneIdx;
      for (let y = offset - dashStep; y < h + dashStep; y += dashStep) {
        ctx.fillRect(lx - 2, y, 4, dashLen);
      }
    }

    drawGuardrail(rl - 7, h);
    drawGuardrail(rr + 2, h);

    // Ground snow buildup blanket, shoulder drifts & powdered asphalt patches
    drawSnowBuildup();

    // Wet rain reflection & splashes on highway asphalt
    drawRainGroundEffects();

    for (const d of state.decals) {
      ctx.save();
      ctx.globalAlpha = d.alpha;
      ctx.fillStyle = d.color;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawGuardrail(x, h) {
    ctx.fillStyle = "#52525b";
    ctx.fillRect(x, 0, 5, h);
    ctx.fillStyle = "#7c2d12";
    ctx.fillRect(x + 1, 0, 2, h);

    const postStep = 60;
    const offset = state.scrollOffset % postStep;
    ctx.fillStyle = "#27272a";
    for (let y = offset - postStep; y < h + postStep; y += postStep) {
      ctx.fillRect(x - 2, y, 9, 6);
    }
  }

  function drawWreck(w) {
    ctx.save();
    ctx.translate(w.x, w.y);
    ctx.rotate(w.rot);

    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.fillRect(-w.w / 2 + 5, -w.h / 2 + 6, w.w, w.h);

    ctx.fillStyle = w.color;
    ctx.fillRect(-w.w / 2, -w.h / 2, w.w, w.h);

    ctx.strokeStyle = "#18181b";
    ctx.lineWidth = 2;
    ctx.strokeRect(-w.w / 2, -w.h / 2, w.w, w.h);

    ctx.fillStyle = "#111827";
    ctx.fillRect(-w.w * 0.36, -w.h * 0.28, w.w * 0.72, w.h * 0.22);
    ctx.fillRect(-w.w * 0.34, w.h * 0.14, w.w * 0.68, w.h * 0.16);

    if (w.smoking) {
      ctx.fillStyle = "rgba(249, 115, 22, 0.55)";
      ctx.beginPath();
      ctx.arc(0, -w.h * 0.35, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Accumulated snow dusting on abandoned wrecked cars during snowstorms
    const snowAcc = state.weather.snowAccumulation;
    if (snowAcc > 0.12) {
      ctx.fillStyle = `rgba(226, 238, 248, ${snowAcc * 0.72})`;
      ctx.fillRect(-w.w * 0.44, -w.h * 0.42, w.w * 0.88, w.h * 0.32);
      ctx.fillRect(-w.w * 0.4, w.h * 0.12, w.w * 0.8, w.h * 0.24);
    }

    ctx.restore();
  }

  function drawSnowBuildup() {
    const acc = state.weather.snowAccumulation;
    if (acc <= 0.01) return;

    const w = view.width;
    const h = view.height;
    const rl = view.roadLeft;
    const rr = view.roadRight;
    const rw = view.roadWidth;

    ctx.save();

    // 1. Snow blanket accumulating across the wasteland borders & gravel shoulders
    ctx.fillStyle = `rgba(218, 232, 245, ${acc * 0.72})`;
    ctx.fillRect(0, 0, rl, h);
    ctx.fillRect(rr, 0, w - rr, h);

    // 2. Light frost coat across highway asphalt
    ctx.fillStyle = `rgba(214, 228, 242, ${acc * 0.24})`;
    ctx.fillRect(rl, 0, rw, h);

    // 3. Organic scalloped snowbanks drifting inward from both guardrails
    const bankDepth = 10 + acc * 38;
    const step = 40;
    const off = state.scrollOffset % step;

    ctx.fillStyle = `rgba(235, 244, 252, ${acc * 0.82})`;
    // Left snowbank
    ctx.beginPath();
    ctx.moveTo(rl, -step);
    for (let y = off - step; y <= h + step; y += step) {
      const wave = Math.sin((y - off) * 0.04) * 7 * acc;
      ctx.lineTo(rl + bankDepth + wave, y);
    }
    ctx.lineTo(rl, h + step);
    ctx.closePath();
    ctx.fill();

    // Right snowbank
    ctx.beginPath();
    ctx.moveTo(rr, -step);
    for (let y = off - step; y <= h + step; y += step) {
      const wave = Math.cos((y - off) * 0.04) * 7 * acc;
      ctx.lineTo(rr - bankDepth - wave, y);
    }
    ctx.lineTo(rr, h + step);
    ctx.closePath();
    ctx.fill();

    // 4. Scrolling powdered snowdrifts scattered across the highway lanes
    for (const sp of state.weather.snowPatches) {
      ctx.save();
      ctx.translate(sp.x, sp.y);
      ctx.rotate(sp.rot);
      ctx.fillStyle = `rgba(232, 242, 250, ${sp.alpha * acc * 0.65})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, sp.rx * (0.6 + acc * 0.55), sp.ry * (0.6 + acc * 0.55), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 5. Partially cleared darker twin tire tracks worn through the snow in each lane
    ctx.fillStyle = `rgba(24, 28, 34, ${acc * 0.28})`;
    for (let lane = 0; lane < view.laneCount; lane++) {
      const cx = laneCenter(lane);
      ctx.fillRect(cx - 17, 0, 8, h);
      ctx.fillRect(cx + 9, 0, 8, h);
    }

    ctx.restore();
  }

  function drawRainGroundEffects() {
    const wt = state.weather;
    if (wt.rainIntensity <= 0.02 && wt.rainSplashes.length === 0) return;

    ctx.save();
    // Subtle dark wet sheen on highway asphalt
    if (wt.rainIntensity > 0.02) {
      ctx.fillStyle = `rgba(14, 24, 38, ${wt.rainIntensity * 0.22})`;
      ctx.fillRect(view.roadLeft, 0, view.roadWidth, view.height);
    }

    // Tiny raindrop splash ripples on wet asphalt
    for (const s of wt.rainSplashes) {
      const p = 1 - s.life / s.maxLife;
      const rad = 2 + p * 8;
      ctx.strokeStyle = `rgba(186, 224, 255, ${(1 - p) * 0.45 * wt.rainIntensity})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(s.x, s.y, rad, rad * 0.55, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawUpgradesAndBlockades() {
    for (const u of state.upgrades) {
      const pulseScale = 1 + Math.sin(u.pulse) * 0.055;
      const locked = Boolean(u.blockade);

      ctx.save();
      ctx.translate(u.x, u.y);

      const glowRadius = locked ? 26 : 34 * pulseScale;
      const grad = ctx.createRadialGradient(0, 0, 4, 0, 0, glowRadius);
      grad.addColorStop(0, u.color + "88");
      grad.addColorStop(1, u.color + "00");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, glowRadius, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "rgba(0,0,0,0.45)";
      ctx.fillRect(-20, -16, 44, 38);

      ctx.fillStyle = locked ? "#1f242d" : "#17202b";
      ctx.strokeStyle = u.color;
      ctx.lineWidth = locked ? 2 : 3;
      roundRect(ctx, -22, -20, 44, 38, 7);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = u.color;
      ctx.fillRect(-20, -18, 40, 5);

      ctx.font = "16px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(u.shortIcon, 0, -1);

      ctx.font = "800 11px JetBrains Mono, monospace";
      const labelW = ctx.measureText(u.label).width + 12;
      ctx.fillStyle = "rgba(10, 12, 16, 0.88)";
      roundRect(ctx, -labelW / 2, -37, labelW, 16, 4);
      ctx.fill();
      ctx.strokeStyle = u.color;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.fillText(u.label, 0, -28.5);

      if (!locked) {
        ctx.strokeStyle = u.isRare ? "#fbbf24" : u.color;
        ctx.globalAlpha = u.isRare ? 0.8 : 0.55;
        ctx.lineWidth = u.isRare ? 2.4 : 1.5;
        ctx.beginPath();
        ctx.arc(0, 0, 26 * pulseScale, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      if (u.isRare) {
        ctx.strokeStyle = "#fbbf24";
        ctx.lineWidth = 1.6;
        roundRect(ctx, -25, -23, 50, 44, 9);
        ctx.stroke();
      }

      ctx.restore();

      if (u.blockade) {
        drawBlockade(u.x, u.y + 30, u.blockade);
      }
    }
  }

  function drawBlockade(x, y, bk) {
    ctx.save();
    ctx.translate(x, y);

    const hw = bk.width / 2;
    const hh = bk.height / 2;
    const hpRatio = clamp(bk.hp / bk.maxHp, 0, 1);

    ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
    ctx.fillRect(-hw + 4, -hh + 6, bk.width, bk.height);

    ctx.fillStyle = bk.hitFlash > 0 ? "#fef3c7" : "#525866";
    ctx.strokeStyle = "#18181b";
    ctx.lineWidth = 2;
    roundRect(ctx, -hw, -hh, bk.width, bk.height, 4);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = bk.hitFlash > 0 ? "#ffffff" : "#717888";
    ctx.fillRect(-hw + 3, -hh + 2, bk.width - 6, 7);

    ctx.save();
    ctx.beginPath();
    ctx.rect(-hw + 3, -hh + 9, bk.width - 6, 9);
    ctx.clip();
    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(-hw + 3, -hh + 9, bk.width - 6, 9);
    ctx.fillStyle = "#18181b";
    for (let sx = -hw - 12; sx < hw + 12; sx += 16) {
      ctx.beginPath();
      ctx.moveTo(sx, -hh + 18);
      ctx.lineTo(sx + 8, -hh + 18);
      ctx.lineTo(sx + 14, -hh + 9);
      ctx.lineTo(sx + 6, -hh + 9);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    ctx.strokeStyle = "#d4d4d8";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let wx = -hw + 6; wx <= hw - 6; wx += 10) {
      ctx.ellipse(wx, -hh + 3, 5, 3.5, 0.3, 0, Math.PI * 2);
    }
    ctx.stroke();

    // Snow cap on concrete blockades when snow is accumulating
    if (state.weather.snowAccumulation > 0.18) {
      ctx.fillStyle = `rgba(235, 245, 255, ${state.weather.snowAccumulation * 0.85})`;
      ctx.fillRect(-hw + 3, -hh + 1, bk.width - 6, 5);
    }

    // Progressive structural cracks as it takes bullet damage
    if (hpRatio < 0.78) {
      ctx.strokeStyle = "#111317";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-hw * 0.4, -hh + 2);
      ctx.lineTo(-hw * 0.28, 0);
      ctx.lineTo(-hw * 0.36, hh - 2);
      ctx.stroke();
    }
    if (hpRatio < 0.45) {
      ctx.beginPath();
      ctx.moveTo(hw * 0.25, -hh + 2);
      ctx.lineTo(hw * 0.12, 2);
      ctx.lineTo(hw * 0.32, hh - 2);
      ctx.moveTo(-4, -hh + 3);
      ctx.lineTo(6, hh - 3);
      ctx.stroke();
    }

    const barW = bk.width - 12;
    ctx.fillStyle = "rgba(0, 0, 0, 0.85)";
    ctx.fillRect(-barW / 2, hh - 9, barW, 6);
    ctx.fillStyle = hpRatio > 0.5 ? "#f59e0b" : "#ef4444";
    ctx.fillRect(-barW / 2, hh - 9, barW * hpRatio, 6);

    ctx.font = "800 10px JetBrains Mono, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 3;
    const hpLabel = `🧱 ${Math.ceil(bk.hp)}`;
    ctx.strokeText(hpLabel, 0, hh + 9);
    ctx.fillText(hpLabel, 0, hh + 9);

    ctx.restore();
  }

  function drawBossSprite(z) {
    ctx.save();
    ctx.translate(z.x, z.y);

    const r = z.radius;
    const pulse = 1 + Math.sin(state.time * 6) * 0.06;
    const meta = getZombieSpriteMeta("boss");
    const sp = SPRITES[meta.key];

    // Pulsing crimson danger aura showing 100% lethal threat
    const aura = ctx.createRadialGradient(0, 8, r * 0.35, 0, 8, r * 1.65 * pulse);
    aura.addColorStop(0, "rgba(239, 68, 68, 0.48)");
    aura.addColorStop(1, "rgba(239, 68, 68, 0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 8, r * 1.65 * pulse, 0, Math.PI * 2);
    ctx.fill();

    // Lethal ground ring
    ctx.strokeStyle = "rgba(239, 68, 68, 0.78)";
    ctx.lineWidth = 2.5;
    ctx.setLineDash([10, 6]);
    ctx.beginPath();
    ctx.ellipse(0, 44, r * 1.25, r * 0.52, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Ground drop shadow under boots
    ctx.fillStyle = "rgba(0, 0, 0, 0.62)";
    ctx.beginPath();
    ctx.ellipse(0, 48, r * 1.15, r * 0.42, 0, 0, Math.PI * 2);
    ctx.fill();

    const tr = getZombieAnimTransform(z);
    ctx.translate(tr.tx, tr.ty);
    ctx.rotate(tr.rot);
    ctx.scale(tr.sx, tr.sy);

    if (sp && sp.ready) {
      const drawH = meta.height;
      const drawW = drawH * (sp.w / sp.h);
      ctx.drawImage(sp.img, -drawW / 2, -drawH / 2, drawW, drawH);
      if (z.hitFlash > 0 && sp.flash) {
        ctx.save();
        ctx.globalAlpha = 0.72;
        ctx.drawImage(sp.flash, -drawW / 2, -drawH / 2, drawW, drawH);
        ctx.restore();
      }
    } else {
      ctx.fillStyle = z.hitFlash > 0 ? "#ffffff" : "#2f171b";
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // While winding up a throw, draw the burning car wreck hoisted overhead in the Boss's grasp!
    if (z.throwWindupTimer > 0) {
      const pWind = 1 - clamp(z.throwWindupTimer / 1.35, 0, 1);
      ctx.save();
      ctx.translate(18, -34 - pWind * 14);
      ctx.rotate(-0.35 + Math.sin(state.time * 28) * 0.08);
      const fireAura = ctx.createRadialGradient(0, 0, 4, 0, 0, 34);
      fireAura.addColorStop(0, "rgba(254, 240, 138, 0.85)");
      fireAura.addColorStop(0.55, "rgba(249, 115, 22, 0.6)");
      fireAura.addColorStop(1, "rgba(239, 68, 68, 0)");
      ctx.fillStyle = fireAura;
      ctx.beginPath();
      ctx.arc(0, 0, 34, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#451a03";
      ctx.strokeStyle = "#f97316";
      ctx.lineWidth = 2;
      roundRect(ctx, -16, -24, 32, 48, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#18181b";
      ctx.fillRect(-11, -12, 22, 10);
      ctx.restore();
    }

    ctx.restore();

    // Boss world tag + compact HP bar
    const bw = Math.max(r * 2.5, 118);
    const bx = z.x - bw / 2;
    const by = z.y - meta.height * 0.52 - 14;

    ctx.fillStyle = "rgba(0, 0, 0, 0.88)";
    ctx.fillRect(bx, by, bw, 7);
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(bx, by, bw * clamp(z.hp / z.maxHp, 0, 1), 7);

    ctx.font = "800 10px JetBrains Mono, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 3;
    const tag = `☠ BOSS • ${Math.ceil(z.hp)} HP`;
    ctx.strokeText(tag, z.x, by - 9);
    ctx.fillStyle = "#fecaca";
    ctx.fillText(tag, z.x, by - 9);
  }

  function drawZombies() {
    // Depth-sort North-to-South so closer zombies layer cleanly over farther ones
    const sorted = state.zombies.slice().sort((a, b) => a.y - b.y);

    for (const z of sorted) {
      if (z.isBoss) {
        drawBossSprite(z);
        continue;
      }

      const meta = getZombieSpriteMeta(z.type);
      const sp = SPRITES[meta.key];
      const r = z.radius;
      const drawH = meta.height;
      const drawW = sp && sp.ready ? drawH * (sp.w / sp.h) : r * 2.4;

      ctx.save();
      ctx.translate(z.x, z.y);

      // Soft animated ground shadow that squishes dynamically with each running/walking step
      const stepCycle = Math.sin(z.wobblePhase);
      const stepLift = Math.abs(stepCycle);
      ctx.fillStyle = "rgba(0, 0, 0, 0.52)";
      ctx.beginPath();
      ctx.ellipse(stepCycle * 2.2, drawH * 0.37, drawW * (0.37 - stepLift * 0.05), drawH * 0.13, 0, 0, Math.PI * 2);
      ctx.fill();

      // Runner speed motion-lines behind sprinting feet
      if (z.type === "runner") {
        ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-10, -drawH * 0.35);
        ctx.lineTo(-10, -drawH * 0.62);
        ctx.moveTo(10, -drawH * 0.28);
        ctx.lineTo(10, -drawH * 0.55);
        ctx.stroke();
      }

      // Subtle crimson rage aura under Wave 4+ Enraged Elite Mutants
      if (z.isElite) {
        const rage = ctx.createRadialGradient(0, drawH * 0.15, 2, 0, drawH * 0.15, drawW * 0.72);
        rage.addColorStop(0, "rgba(239, 68, 68, 0.58)");
        rage.addColorStop(1, "rgba(239, 68, 68, 0)");
        ctx.fillStyle = rage;
        ctx.beginPath();
        ctx.arc(0, drawH * 0.15, drawW * 0.72, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle toxic underglow for Hazmat Walker & pulsing emerald glow for Acid Spitter
      if (z.type === "hazmat" || z.type === "spitter") {
        const isSpitter = z.type === "spitter";
        const tox = ctx.createRadialGradient(0, drawH * 0.2, 2, 0, drawH * 0.2, drawW * (isSpitter ? 0.65 : 0.45));
        tox.addColorStop(0, isSpitter ? "rgba(34, 197, 94, 0.5)" : "rgba(163, 230, 53, 0.25)");
        tox.addColorStop(1, "rgba(34, 197, 94, 0)");
        ctx.fillStyle = tox;
        ctx.beginPath();
        ctx.arc(0, drawH * 0.2, drawW * (isSpitter ? 0.65 : 0.45), 0, Math.PI * 2);
        ctx.fill();
      }

      // Volatile Bloater pulsing fiery-orange bio-hazard glow
      if (z.type === "bloater") {
        const pulseB = 1 + Math.sin(state.time * 9 + z.wobblePhase) * 0.12;
        const bio = ctx.createRadialGradient(0, 4, 4, 0, 4, drawW * 0.68 * pulseB);
        bio.addColorStop(0, "rgba(251, 146, 60, 0.72)");
        bio.addColorStop(0.6, "rgba(234, 88, 12, 0.32)");
        bio.addColorStop(1, "rgba(234, 88, 12, 0)");
        ctx.fillStyle = bio;
        ctx.beginPath();
        ctx.arc(0, 4, drawW * 0.68 * pulseB, 0, Math.PI * 2);
        ctx.fill();
      }

      // Highway Leaper crouch landing-reticle telegraph on the asphalt
      if (z.type === "leaper" && z.leapWindupTimer > 0) {
        ctx.save();
        ctx.translate(z.leapTargetX - z.x, z.leapTargetY - z.y);
        ctx.strokeStyle = "rgba(251, 191, 36, 0.85)";
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      // Cryo frost ring if chilled by Cryo Rounds perk
      if (z.cryoTimer > 0) {
        ctx.strokeStyle = "rgba(56, 189, 248, 0.78)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, drawH * 0.34, drawW * 0.42, drawH * 0.15, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Expressive walking / running / spitting / leaping gait animations (shared with night-eye overlay)
      const tr = getZombieAnimTransform(z);
      ctx.translate(tr.tx, tr.ty);
      ctx.rotate(tr.rot);
      let leapScale = 1;
      if (z.type === "leaper" && z.leapAirTimer > 0) {
        const tLeap = 1 - z.leapAirTimer / 0.36;
        leapScale = 1 + Math.sin(tLeap * Math.PI) * 0.45;
      } else if (z.type === "leaper" && z.leapWindupTimer > 0) {
        leapScale = 0.86;
      }
      ctx.scale(tr.sx * leapScale, tr.sy * leapScale);

      if (sp && sp.ready) {
        ctx.drawImage(sp.img, -drawW / 2, -drawH / 2, drawW, drawH);
        // Acid Spitter glowing neon-green bio-sacs overlay
        if (z.type === "spitter") {
          const sacR = z.spitAnimTimer > 0 ? 6.5 : 4.5;
          ctx.fillStyle = "rgba(74, 222, 128, 0.78)";
          ctx.beginPath();
          ctx.arc(-8, -4, sacR, 0, Math.PI * 2);
          ctx.arc(8, -4, sacR, 0, Math.PI * 2);
          ctx.fill();
        }
        // Volatile Bloater glowing explosive pustules
        if (z.type === "bloater") {
          const bR = 5.5 + Math.sin(state.time * 12) * 1.4;
          ctx.fillStyle = "rgba(253, 224, 71, 0.88)";
          ctx.beginPath();
          ctx.arc(-9, 2, bR, 0, Math.PI * 2);
          ctx.arc(10, -2, bR * 0.9, 0, Math.PI * 2);
          ctx.arc(0, 8, bR * 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
        if (z.hitFlash > 0 && sp.flash) {
          ctx.save();
          ctx.globalAlpha = 0.72;
          ctx.drawImage(sp.flash, -drawW / 2, -drawH / 2, drawW, drawH);
          ctx.restore();
        }
      } else {
        // Fallback while PNGs finish loading
        ctx.fillStyle = z.hitFlash > 0 ? "#ffffff" : z.skin;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Detailed Progressive-Damage Ballistic Riot Shield showing exact damage each hit until destroyed!
      if (z.type === "riot" && z.shieldHp > 0) {
        drawRiotShield(z);
      }

      ctx.restore();

      // Overhead health & shield bars
      const showHp = z.hp < z.maxHp || z.type === "brute" || z.type === "riot" || z.isElite;
      if (showHp) {
        const bw = Math.max(r * 2.1, 36);
        const bx = z.x - bw / 2;
        const by = z.y - drawH * 0.52 - 7;
        ctx.fillStyle = "rgba(0,0,0,0.82)";
        ctx.fillRect(bx, by, bw, 4.5);
        ctx.fillStyle = z.isElite ? "#ff3b3b" : z.type === "brute" ? "#ef4444" : z.type === "spitter" ? "#22c55e" : "#84cc16";
        ctx.fillRect(bx, by, bw * clamp(z.hp / z.maxHp, 0, 1), 4.5);

        if (z.shieldHp > 0 && z.maxShieldHp > 0) {
          ctx.fillStyle = "rgba(0,0,0,0.82)";
          ctx.fillRect(bx, by - 6, bw, 4);
          ctx.fillStyle = "#38bdf8";
          ctx.fillRect(bx, by - 6, bw * clamp(z.shieldHp / z.maxShieldHp, 0, 1), 4);
        }
      }
    }
  }

  function drawRiotShield(z) {
    const ratio = clamp(z.shieldHp / Math.max(1, z.maxShieldHp), 0, 1);
    const sw = 44;
    const sh = 26;
    const recoilY = -(z.shieldRecoil || 0);
    // Critical rattle when below 35% integrity
    const rattleX = ratio < 0.35 ? Math.sin(state.time * 55) * 1.4 : 0;

    ctx.save();
    ctx.translate(rattleX, 16 + recoilY);

    // Metallic bevel shield body (dark SWAT steel, shifts slightly scorched as damaged)
    ctx.fillStyle = z.hitFlash > 0 ? "#e0f2fe" : ratio < 0.35 ? "#27272a" : "#1e293b";
    ctx.strokeStyle = ratio > 0.5 ? "#38bdf8" : ratio > 0.25 ? "#f59e0b" : "#ef4444";
    ctx.lineWidth = 2.2;

    // Beveled tactical shield polygon
    ctx.beginPath();
    ctx.moveTo(-sw / 2 + 4, -sh / 2);
    ctx.lineTo(sw / 2 - 4, -sh / 2);
    ctx.lineTo(sw / 2, -sh / 2 + 5);
    ctx.lineTo(sw / 2, sh / 2 - 6);
    ctx.lineTo(sw / 2 - 6, sh / 2);
    ctx.lineTo(-sw / 2 + 6, sh / 2);
    ctx.lineTo(-sw / 2, sh / 2 - 6);
    ctx.lineTo(-sw / 2, -sh / 2 + 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner steel trim & rivets
    ctx.fillStyle = "#334155";
    ctx.fillRect(-sw / 2 + 4, -sh / 2 + 3, sw - 8, 4);
    ctx.fillStyle = "#94a3b8";
    for (const rx of [-sw / 2 + 6, sw / 2 - 6]) {
      for (const ry of [-sh / 2 + 6, sh / 2 - 6]) {
        ctx.beginPath();
        ctx.arc(rx, ry, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Ballistic armored glass viewport window
    ctx.fillStyle = ratio < 0.3 ? "#1e3a5f" : "#7dd3fc";
    ctx.fillRect(-13, -6, 26, 7);
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(-13, -6, 26, 7);

    // Bold stenciled POLICE / RIOT label
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "900 7.5px JetBrains Mono, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("RIOT", 0, 6.5);

    // Actual bullet impact dents accumulated from every hit!
    if (z.shieldDents && z.shieldDents.length > 0) {
      for (const d of z.shieldDents) {
        ctx.fillStyle = "#090b0f";
        ctx.beginPath();
        ctx.arc(d.dx, d.dy, d.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    }

    // Progressive Stage 1 cracks (< 75% shield HP): cracked ballistic glass + scratch
    if (ratio < 0.75) {
      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-7, -6);
      ctx.lineTo(-2, -2);
      ctx.lineTo(-5, 1);
      ctx.moveTo(-2, -2);
      ctx.lineTo(4, -5);
      ctx.stroke();
    }

    // Progressive Stage 2 heavy fractures (< 45% shield HP): jagged splits across steel plate
    if (ratio < 0.45) {
      ctx.strokeStyle = "#090b0f";
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(-sw / 2 + 5, -sh / 2 + 2);
      ctx.lineTo(-9, 1);
      ctx.lineTo(-14, sh / 2 - 2);
      ctx.moveTo(11, -sh / 2 + 3);
      ctx.lineTo(6, 2);
      ctx.lineTo(14, sh / 2 - 2);
      ctx.stroke();
    }

    // Progressive Stage 3 critical splintering (< 22% shield HP): glowing heat fracture ready to shatter!
    if (ratio < 0.22) {
      ctx.strokeStyle = "rgba(248, 113, 113, 0.85)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-sw / 2 + 3, 2);
      ctx.lineTo(0, -1);
      ctx.lineTo(sw / 2 - 3, 4);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawPlayerSquad() {
    const p = state.player;
    if (!p) return;

    // Gentle flicker only in the final 0.5s of Recovery Shield instead of full invisibility
    const blink =
      p.recoveryShieldTimer > 0 && p.recoveryShieldTimer < 0.65 && Math.floor(state.time * 22) % 2 === 0;
    const w = WEAPONS[p.weaponTier];
    const offsets = getSoldierOffsets(p.soldiers);

    ctx.save();
    ctx.translate(p.x, p.y);
    // Subtle core hitbox tactical ellipse on asphalt
    ctx.strokeStyle =
      p.recoveryShieldTimer > 0
        ? "rgba(56, 189, 248, 0.85)"
        : "rgba(245, 158, 11, 0.34)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 14, p.coreRadius + 8, p.coreRadius * 0.62, 0, 0, Math.PI * 2);
    ctx.stroke();

    const aimGrad = ctx.createLinearGradient(0, -24, 0, -245);
    aimGrad.addColorStop(0, w.color + "30");
    aimGrad.addColorStop(1, w.color + "00");
    ctx.strokeStyle = aimGrad;
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(0, -24);
    ctx.lineTo(0, -245);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    if (!blink) {
      // Depth-sort soldiers North-to-South for crisp overlapping depth
      const ordered = offsets
        .map((off, idx) => ({ ox: off[0], oy: off[1], idx }))
        .sort((a, b) => a.oy - b.oy);

      for (const s of ordered) {
        const sx = p.x + s.ox;
        const sy = p.y + s.oy + p.recoil;
        const isLeader = s.idx === 0;
        drawSoldier(sx, sy, w, p.weaponTier, isLeader, p.muzzleFlash > 0, s.idx);
      }
    }

    // 3-Second Post-Damage Recovery Shield Dome
    if (p.recoveryShieldTimer > 0) {
      const remaining = p.recoveryShieldTimer;
      const maxDur = 3.0;
      const frac = clamp(remaining / maxDur, 0, 1);
      const domeR = Math.max(42, 34 + Math.min(26, p.soldiers * 3.5));
      const expiringFlash = remaining < 0.85 ? 0.55 + Math.abs(Math.sin(state.time * 22)) * 0.45 : 1;

      ctx.save();
      ctx.translate(p.x, p.y + 4);
      ctx.globalAlpha = expiringFlash;

      // Translucent shield bubble fill
      const bubble = ctx.createRadialGradient(0, 0, domeR * 0.35, 0, 0, domeR);
      bubble.addColorStop(0, "rgba(56, 189, 248, 0.05)");
      bubble.addColorStop(0.75, "rgba(56, 189, 248, 0.22)");
      bubble.addColorStop(1, "rgba(125, 211, 252, 0.55)");
      ctx.fillStyle = bubble;
      ctx.beginPath();
      ctx.arc(0, 0, domeR, 0, Math.PI * 2);
      ctx.fill();

      // Radial countdown arc showing exact remaining seconds
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(0, 0, domeR, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac);
      ctx.stroke();

      // Countdown badge above shield
      ctx.font = "800 11px JetBrains Mono, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.strokeStyle = "#000000";
      ctx.lineWidth = 3;
      const badgeText = `🛡️ SHIELD ${remaining.toFixed(1)}s`;
      ctx.strokeText(badgeText, 0, -domeR - 10);
      ctx.fillStyle = "#7dd3fc";
      ctx.fillText(badgeText, 0, -domeR - 10);

      ctx.restore();
    }

    const barW = 78;
    const barH = 7;
    const bx = p.x - barW / 2;
    const by = p.y + 44;
    const hpRatio = clamp(p.hp / p.maxHp, 0, 1);

    ctx.fillStyle = "rgba(10, 12, 16, 0.85)";
    roundRect(ctx, bx - 2, by - 2, barW + 4, barH + 4, 3);
    ctx.fill();

    ctx.fillStyle = hpRatio > 0.55 ? "#22c55e" : hpRatio > 0.3 ? "#f59e0b" : "#ef4444";
    ctx.fillRect(bx, by, barW * hpRatio, barH);
    // Subtle thumb-steering zone hint below squad on phones so your finger never covers the squad
    if (isCompactPhone()) {
      ctx.save();
      ctx.font = "700 10px JetBrains Mono, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
      const hintText =
        state.controlMode === "direct"
          ? "✥  TAP OR DRAG ROAD TO MOVE • DBL-TAP ROCKET  ✥"
          : "✥  SLIDE ANY DIRECTION TO MOVE • DBL-TAP ROCKET  ✥";
      ctx.fillText(hintText, view.width / 2, view.height - 70 - view.safeBottom);
      ctx.restore();
    }
  }

  function drawSoldier(x, y, weapon, weaponTier, isLeader, showFlash, idx) {
    const sm = getSoldierSpriteMeta(weaponTier);
    const sp = SPRITES[sm.key];
    const drawH = isLeader ? sm.height + 4 : sm.height;
    const drawW = sp && sp.ready ? drawH * (sp.w / sp.h) : 34;

    ctx.save();
    ctx.translate(x, y);

    // Subtle golden commander glow ring under squad leader's boots
    if (isLeader) {
      ctx.strokeStyle = "rgba(251, 191, 36, 0.45)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, drawH * 0.37, drawW * 0.46, drawH * 0.14, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Ground drop shadow under boots
    ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
    ctx.beginPath();
    ctx.ellipse(0, drawH * 0.38, drawW * 0.38, drawH * 0.13, 0, 0, Math.PI * 2);
    ctx.fill();

    // Crisp fiery muzzle flash aligned right at the weapon barrel tip
    if (showFlash) {
      const mx = sm.muzzleX * drawW;
      const my = sm.muzzleY * drawH - 3;
      const flashColor = weaponTier === 5 ? "#e879f9" : "#fbbf24";
      const flare = ctx.createRadialGradient(mx, my - 4, 1, mx, my - 4, weaponTier === 2 ? 22 : 15);
      flare.addColorStop(0, "#ffffff");
      flare.addColorStop(0.45, flashColor);
      flare.addColorStop(1, "rgba(249, 115, 22, 0)");
      ctx.fillStyle = flare;
      ctx.beginPath();
      ctx.arc(mx, my - 4, weaponTier === 2 ? 22 : 15, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle marching step bob
    const marchPhase = state.time * 10 + (idx || 0) * 1.3;
    ctx.translate(0, -Math.abs(Math.sin(marchPhase)) * 1.8);

    if (sp && sp.ready) {
      ctx.drawImage(sp.img, -drawW / 2, -drawH / 2, drawW, drawH);
      // Subtle cyan-violet energy tint glow on Rail-Shredder max tier
      if (weaponTier === 5) {
        ctx.strokeStyle = "rgba(232, 121, 249, 0.55)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sm.muzzleX * drawW, sm.muzzleY * drawH);
        ctx.lineTo(sm.muzzleX * drawW, sm.muzzleY * drawH + 14);
        ctx.stroke();
      }
    } else {
      ctx.fillStyle = isLeader ? "#d97706" : "#4b5e46";
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawBullets() {
    for (const b of state.bullets) {
      ctx.save();
      ctx.translate(b.x, b.y);
      const angle = Math.atan2(b.vy, b.vx) + Math.PI / 2;
      ctx.rotate(angle);

      ctx.fillStyle = b.color;
      ctx.shadowColor = b.color;
      ctx.shadowBlur = 8;
      ctx.fillRect(-b.width / 2, -b.length / 2, b.width, b.length);

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(-b.width * 0.25, -b.length * 0.4, b.width * 0.5, b.length * 0.7);
      ctx.restore();
    }
  }

  function drawOverheadGantries() {
    for (const g of state.gantries) {
      const rl = view.roadLeft;
      const rw = view.roadWidth;

      ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
      ctx.fillRect(rl - 24, g.y + 42, rw + 48, 22);

      ctx.fillStyle = "#3f3f46";
      ctx.fillRect(rl - 34, g.y - 6, rw + 68, 12);
      ctx.fillStyle = "#27272a";
      ctx.fillRect(rl - 38, g.y - 12, 14, 26);
      ctx.fillRect(rl + rw + 24, g.y - 12, 14, 26);

      const signW = Math.min(rw * 0.68, 340);
      const signH = 44;
      const sx = rl + (rw - signW) / 2;
      const sy = g.y - signH / 2;

      ctx.fillStyle = "#14532d";
      ctx.strokeStyle = "#d1fae5";
      ctx.lineWidth = 2.5;
      roundRect(ctx, sx, sy, signW, signH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 12px JetBrains Mono, monospace";
      ctx.fillText(g.line1, rl + rw / 2, sy + 15);
      ctx.fillStyle = "#bbf7d0";
      ctx.font = "700 10px JetBrains Mono, monospace";
      ctx.fillText(g.line2, rl + rw / 2, sy + 31);
    }
  }

  function drawParticlesAndText() {
    for (const pt of state.particles) {
      ctx.save();
      ctx.globalAlpha = clamp(pt.life / pt.maxLife, 0, 1);
      ctx.fillStyle = pt.color;
      ctx.fillRect(pt.x - pt.size / 2, pt.y - pt.size / 2, pt.size, pt.size);
      ctx.restore();
    }

    // Per-hit damage indicator numbers
    for (const dn of state.damageNumbers) {
      ctx.save();
      ctx.globalAlpha = clamp(dn.life / dn.maxLife, 0, 1);
      ctx.font = `800 ${dn.size}px JetBrains Mono, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.strokeStyle = "rgba(0, 0, 0, 0.92)";
      ctx.lineWidth = 3;
      ctx.strokeText(dn.text, dn.x, dn.y);
      ctx.fillStyle = dn.color;
      ctx.fillText(dn.text, dn.x, dn.y);
      ctx.restore();
    }

    // Major floating combat callouts
    for (const ft of state.floatingTexts) {
      ctx.save();
      ctx.globalAlpha = clamp(ft.life / ft.maxLife, 0, 1);
      ctx.font = `900 ${ft.size}px Inter, system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.strokeStyle = "rgba(0, 0, 0, 0.92)";
      ctx.lineWidth = 4;
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }
  }

  function drawAtmosphere() {
    const wt = state.weather;

    // Ash & embers fade down during rain/blizzard
    const emberVis = clamp(1 - wt.rainIntensity * 0.85 - wt.snowIntensity * 0.85, 0.12, 1);
    for (const e of state.embers) {
      ctx.save();
      ctx.globalAlpha = e.alpha * emberVis;
      ctx.fillStyle = e.isFire ? "#fb923c" : "#a8a29e";
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Rainstorm overlay (slanted streaks + cool storm wash + lightning flash)
    if (wt.rainIntensity > 0.02) {
      ctx.save();
      ctx.fillStyle = `rgba(12, 26, 46, ${wt.rainIntensity * 0.18})`;
      ctx.fillRect(0, 0, view.width, view.height);

      ctx.strokeStyle = `rgba(186, 224, 255, ${0.52 * wt.rainIntensity})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (const r of wt.rainDrops) {
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x + (r.vx / r.speed) * r.len, r.y + r.len);
      }
      ctx.stroke();

      if (wt.lightningFlash > 0) {
        ctx.fillStyle = `rgba(219, 234, 254, ${wt.lightningFlash * 0.35})`;
        ctx.fillRect(0, 0, view.width, view.height);
      }
      ctx.restore();
    }

    // Snowstorm overlay (icy winter wash + swirling parallax snowflakes)
    if (wt.snowIntensity > 0.02) {
      ctx.save();
      ctx.fillStyle = `rgba(185, 212, 238, ${wt.snowIntensity * 0.12})`;
      ctx.fillRect(0, 0, view.width, view.height);

      for (const f of wt.snowFlakes) {
        ctx.globalAlpha = f.alpha * wt.snowIntensity;
        ctx.fillStyle = "#f0f9ff";
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    const vig = ctx.createRadialGradient(
      view.width / 2,
      view.height / 2,
      view.roadWidth * 0.35,
      view.width / 2,
      view.height / 2,
      Math.max(view.width, view.height) * 0.72
    );
    vig.addColorStop(0, "rgba(0,0,0,0)");
    vig.addColorStop(1, "rgba(6,5,5,0.58)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, view.width, view.height);

    if (state.damageFlash > 0) {
      ctx.fillStyle = `rgba(220, 38, 38, ${state.damageFlash * 0.46})`;
      ctx.fillRect(0, 0, view.width, view.height);
    }

    // Overdrive golden screen edge aura
    if (state.player && state.player.overdriveTimer > 0) {
      const pulse = 0.16 + Math.sin(state.time * 14) * 0.06;
      const odGrad = ctx.createRadialGradient(
        view.width / 2,
        view.height / 2,
        view.roadWidth * 0.35,
        view.width / 2,
        view.height / 2,
        Math.max(view.width, view.height) * 0.68
      );
      odGrad.addColorStop(0, "rgba(250, 204, 21, 0)");
      odGrad.addColorStop(1, `rgba(250, 204, 21, ${pulse})`);
      ctx.fillStyle = odGrad;
      ctx.fillRect(0, 0, view.width, view.height);
    }

    // Dynamic Night Mode darkness & Tactical Headlights + Glowing Zombie Eyes
    drawNightLighting();
  }

  function drawAcidPuddlesAndWarnings() {
    // 1. Boss Telegraphed Warning Lanes (flashing crimson stripes)
    for (const bw of state.bossWarnings) {
      const flash = 0.35 + Math.abs(Math.sin(state.time * 18)) * 0.42;
      const lx = view.roadLeft + bw.lane * view.laneWidth;
      ctx.save();
      ctx.fillStyle = `rgba(220, 38, 38, ${flash * 0.38})`;
      ctx.fillRect(lx + 4, 0, view.laneWidth - 8, view.height);
      ctx.strokeStyle = `rgba(248, 113, 113, ${flash})`;
      ctx.lineWidth = 3;
      ctx.setLineDash([14, 10]);
      ctx.strokeRect(lx + 6, 4, view.laneWidth - 12, view.height - 8);
      ctx.setLineDash([]);

      ctx.font = "900 12px JetBrains Mono, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#fef2f2";
      ctx.strokeStyle = "#7f1d1d";
      ctx.lineWidth = 3;
      ctx.strokeText("⚠ DODGE ⚠", bw.x, view.height * 0.36);
      ctx.fillText("⚠ DODGE ⚠", bw.x, view.height * 0.36);
      ctx.restore();
    }

    // 2. Glowing Bubbling Acid Puddles
    for (const ap of state.acidPuddles) {
      const alpha = clamp(ap.life / 1.2, 0, 1);
      const pulse = 1 + Math.sin(state.time * 7 + ap.x) * 0.06;
      ctx.save();
      ctx.globalAlpha = alpha;
      const grad = ctx.createRadialGradient(ap.x, ap.y, 4, ap.x, ap.y, ap.radius * pulse);
      grad.addColorStop(0, "rgba(134, 239, 172, 0.85)");
      grad.addColorStop(0.6, "rgba(34, 197, 94, 0.55)");
      grad.addColorStop(1, "rgba(21, 128, 61, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(ap.x, ap.y, ap.radius * pulse, ap.radius * 0.72 * pulse, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(187, 247, 208, 0.65)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(ap.x + Math.sin(state.time * 5) * 8, ap.y - 3, 3.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawBarrelsAndThrownWrecks() {
    // 1. Explosive Red Fuel Barrels
    for (const br of state.barrels) {
      if (br.exploded) continue;
      ctx.save();
      ctx.translate(br.x, br.y);

      // Shadow
      ctx.fillStyle = "rgba(0,0,0,0.5)";
      ctx.beginPath();
      ctx.ellipse(3, 10, 15, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      // Red rusted 55-gallon drum body
      ctx.fillStyle = br.hitFlash > 0 ? "#fef3c7" : "#b91c1c";
      ctx.strokeStyle = "#18181b";
      ctx.lineWidth = 2;
      roundRect(ctx, -13, -17, 26, 34, 5);
      ctx.fill();
      ctx.stroke();

      // Drum ribs & hazard yellow band
      ctx.fillStyle = "#f59e0b";
      ctx.fillRect(-12, -5, 24, 10);
      ctx.fillStyle = "#18181b";
      ctx.fillRect(-13, -7, 26, 2);
      ctx.fillRect(-13, 5, 26, 2);

      // Flame icon
      ctx.font = "12px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("🔥", 0, 0);

      // Barrel HP bar when damaged
      if (br.hp < br.maxHp) {
        ctx.fillStyle = "rgba(0,0,0,0.85)";
        ctx.fillRect(-15, -24, 30, 4);
        ctx.fillStyle = "#f97316";
        ctx.fillRect(-15, -24, 30 * clamp(br.hp / br.maxHp, 0, 1), 4);
      }

      ctx.restore();
    }

    // 2. Boss Hurled Flaming Car Wrecks
    for (const tw of state.thrownWrecks) {
      ctx.save();
      ctx.translate(tw.x, tw.y);

      // Fiery glow around flying wreck
      const aura = ctx.createRadialGradient(0, 0, 6, 0, 0, 44);
      aura.addColorStop(0, "rgba(251, 146, 60, 0.7)");
      aura.addColorStop(1, "rgba(239, 68, 68, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, 0, 44, 0, Math.PI * 2);
      ctx.fill();

      ctx.rotate(tw.rot);
      ctx.fillStyle = "#451a03";
      ctx.strokeStyle = "#f97316";
      ctx.lineWidth = 2.5;
      roundRect(ctx, -tw.w / 2, -tw.h / 2, tw.w, tw.h, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#18181b";
      ctx.fillRect(-tw.w * 0.35, -tw.h * 0.25, tw.w * 0.7, tw.h * 0.2);
      ctx.fillRect(-tw.w * 0.35, tw.h * 0.12, tw.w * 0.7, tw.h * 0.16);
      ctx.restore();
    }
  }

  function drawNightLighting() {
    const nf = state.dayNight.nightFactor;
    if (nf <= 0.03) return;

    const w = lightCanvas.width;
    const h = lightCanvas.height;
    if (w <= 1 || h <= 1) return;

    // 1. Fill offscreen lighting canvas with deep night darkness
    lightCtx.globalCompositeOperation = "source-over";
    lightCtx.clearRect(0, 0, w, h);
    lightCtx.fillStyle = `rgba(4, 8, 18, ${nf * 0.78})`;
    lightCtx.fillRect(0, 0, w, h);

    // 2. Cut out dynamic tactical lights using destination-out
    lightCtx.globalCompositeOperation = "destination-out";

    const punchCircle = (cx, cy, rad, strength) => {
      const g = lightCtx.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad);
      g.addColorStop(0, `rgba(0,0,0,${strength})`);
      g.addColorStop(0.55, `rgba(0,0,0,${strength * 0.55})`);
      g.addColorStop(1, "rgba(0,0,0,0)");
      lightCtx.fillStyle = g;
      lightCtx.beginPath();
      lightCtx.arc(cx, cy, rad, 0, Math.PI * 2);
      lightCtx.fill();
    };

    const p = state.player;
    if (p && state.mode === "playing") {
      // Tactical weapon/helmet flashlight cone projecting far North from the squad!
      const beamLen = Math.min(view.height * 0.62, 430);
      const beamSpread = 128 + Math.min(60, p.soldiers * 8);
      const beamGrad = lightCtx.createLinearGradient(p.x, p.y, p.x, p.y - beamLen);
      beamGrad.addColorStop(0, "rgba(0,0,0,0.96)");
      beamGrad.addColorStop(0.55, "rgba(0,0,0,0.72)");
      beamGrad.addColorStop(1, "rgba(0,0,0,0)");
      lightCtx.fillStyle = beamGrad;
      lightCtx.beginPath();
      lightCtx.moveTo(p.x - 24, p.y + 12);
      lightCtx.lineTo(p.x - beamSpread, p.y - beamLen);
      lightCtx.lineTo(p.x + beamSpread, p.y - beamLen);
      lightCtx.lineTo(p.x + 24, p.y + 12);
      lightCtx.closePath();
      lightCtx.fill();

      // Close warm ambient halo around squad + extra bloom when firing
      punchCircle(p.x, p.y, p.muzzleFlash > 0 ? 145 : 95, 0.95);
    }

    // Light from supply crates, rockets, explosions, acid puddles, and thrown flaming wrecks
    for (const u of state.upgrades) punchCircle(u.x, u.y, 68, 0.68);
    for (const r of state.rockets) punchCircle(r.x, r.y, 115, 0.95);
    for (const sw of state.shockwaves) punchCircle(sw.x, sw.y, sw.maxRadius * 1.45, 1.0);
    for (const ap of state.acidPuddles) punchCircle(ap.x, ap.y, 58, 0.55);
    for (const tw of state.thrownWrecks) punchCircle(tw.x, tw.y, 110, 0.9);
    for (const br of state.barrels) if (!br.exploded) punchCircle(br.x, br.y, 42, 0.45);
    for (const hz of state.roadHazards) {
      const dir = hz.isLeft ? 1 : -1;
      // Glowing engine fire + swept headlights on the jackknifed semi-truck
      punchCircle(hz.x + dir * hz.w * 0.2, hz.y + 22, 95, 0.78);
      punchCircle(hz.x + dir * hz.w * 0.08, hz.y + 62, 115, 0.58);
    }
    for (const cv of state.convoys) {
      // Warm military convoy headlights shining south
      punchCircle(cv.x, cv.y + cv.h * 0.65, 92, 0.62);
    }

    // Composite darkness mask onto main canvas
    ctx.drawImage(lightCanvas, 0, 0, view.width, view.height);

    // 3. Eerie glowing zombie eyes visible through the night (locked to each sprite's face & gait animation)
    if (nf > 0.25) {
      const eyeAlpha = clamp((nf - 0.2) * 1.15, 0, 0.95);
      for (const z of state.zombies) {
        const meta = getZombieSpriteMeta(z.isBoss ? "boss" : z.type);
        const sp = SPRITES[meta.key];
        const drawH = meta.height;
        const drawW = sp && sp.ready ? drawH * (sp.w / sp.h) : z.radius * 2.4;
        const tr = getZombieAnimTransform(z);
        const eyeColor = z.isBoss ? "#ff3b3b" : (z.accent || "#a3e635");
        const eyeRad = meta.eyeRad || (z.isBoss ? 3.4 : 1.8);

        ctx.save();
        ctx.globalAlpha = eyeAlpha;
        ctx.translate(z.x, z.y);
        ctx.translate(tr.tx, tr.ty);
        ctx.rotate(tr.rot);
        ctx.scale(tr.sx, tr.sy);

        ctx.fillStyle = eyeColor;
        ctx.shadowColor = eyeColor;
        ctx.shadowBlur = z.isBoss ? 14 : 7;
        for (const [u, v] of meta.eyes) {
          const ex = (u - 0.5) * drawW;
          const ey = (v - 0.5) * drawH;
          ctx.beginPath();
          ctx.arc(ex, ey, eyeRad, 0, Math.PI * 2);
          ctx.fill();
        }

        // Crisp bright pinpoint core inside each eye socket
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#ffffff";
        for (const [u, v] of meta.eyes) {
          const ex = (u - 0.5) * drawW;
          const ey = (v - 0.5) * drawH;
          ctx.beginPath();
          ctx.arc(ex, ey, eyeRad * 0.45, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }
    }
  }

  function drawRocketsAndShockwaves() {
    // Draw fiery explosion shockwaves
    for (const sw of state.shockwaves) {
      const alpha = clamp(sw.life / sw.maxLife, 0, 1);
      ctx.save();
      const grad = ctx.createRadialGradient(sw.x, sw.y, sw.radius * 0.2, sw.x, sw.y, sw.radius);
      grad.addColorStop(0, `rgba(254, 240, 138, ${alpha * 0.55})`);
      grad.addColorStop(0.55, `rgba(249, 115, 22, ${alpha * 0.42})`);
      grad.addColorStop(1, "rgba(239, 68, 68, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(253, 224, 71, ${alpha * 0.9})`;
      ctx.lineWidth = 4 * alpha + 1;
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Draw flying Rocket projectiles
    for (const r of state.rockets) {
      ctx.save();
      ctx.translate(r.x, r.y);

      // Flickering thruster flame behind rocket
      const flameLen = 14 + Math.random() * 10;
      ctx.fillStyle = "#f97316";
      ctx.beginPath();
      ctx.moveTo(-5, 11);
      ctx.lineTo(0, 11 + flameLen);
      ctx.lineTo(5, 11);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.moveTo(-2.5, 11);
      ctx.lineTo(0, 11 + flameLen * 0.58);
      ctx.lineTo(2.5, 11);
      ctx.closePath();
      ctx.fill();

      // Rear stabilizer fins
      ctx.fillStyle = "#dc2626";
      ctx.beginPath();
      ctx.moveTo(-5, 4);
      ctx.lineTo(-10, 12);
      ctx.lineTo(-4, 11);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(5, 4);
      ctx.lineTo(10, 12);
      ctx.lineTo(4, 11);
      ctx.closePath();
      ctx.fill();

      // Olive military rocket body
      ctx.fillStyle = "#52525b";
      ctx.strokeStyle = "#18181b";
      ctx.lineWidth = 1.5;
      ctx.fillRect(-5, -10, 10, 21);
      ctx.strokeRect(-5, -10, 10, 21);

      // Crimson warhead nose cone
      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.moveTo(-5, -10);
      ctx.lineTo(0, -21);
      ctx.lineTo(5, -10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Hazard yellow warhead band
      ctx.fillStyle = "#fbbf24";
      ctx.fillRect(-4.5, -8, 9, 3.5);

      ctx.restore();
    }
  }

  function roundRect(context, x, y, w, h, r) {
    context.beginPath();
    context.moveTo(x + r, y);
    context.lineTo(x + w - r, y);
    context.quadraticCurveTo(x + w, y, x + w, y + r);
    context.lineTo(x + w, y + h - r);
    context.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    context.lineTo(x + r, y + h);
    context.quadraticCurveTo(x, y + h, x, y + h - r);
    context.lineTo(x, y + r);
    context.quadraticCurveTo(x, y, x + r, y);
    context.closePath();
  }

  function drawRoadHazardsAndConvoys() {
    // 1. Burning Jackknifed 18-Wheeler Semi-Truck Bottlenecks
    for (const hz of state.roadHazards) {
      ctx.save();
      ctx.translate(hz.x, hz.y);
      const hw = hz.w * 0.5;
      const hh = hz.h * 0.5;
      const { dir, trL, trW, trCx, trCy, trAng, trCos, trSin, pivotX, pivotY, cabAng, cabScale } = getSemiLayout(hz);

      // Draw vehicle geometry in canonical left-blocking orientation, mirrored when blocking right lanes
      ctx.save();
      ctx.scale(dir, 1);

      // 1A. Dark rubber skid marks trailing from North into the wreck
      ctx.save();
      ctx.strokeStyle = "rgba(10, 10, 14, 0.55)";
      ctx.lineWidth = 4.5;
      ctx.lineCap = "round";
      const rearX = trCx - trCos * (trL * 0.42);
      const rearY = trCy - trSin * (trL * 0.42);
      ctx.beginPath();
      ctx.moveTo(rearX - 18, -hh - 34);
      ctx.quadraticCurveTo(rearX - 10, -hh - 4, rearX, rearY - 8);
      ctx.moveTo(rearX - 6, -hh - 36);
      ctx.quadraticCurveTo(rearX + 2, -hh - 4, rearX + 10, rearY + 6);
      ctx.moveTo(pivotX + 8, -hh - 26);
      ctx.quadraticCurveTo(pivotX + 12, -hh + 6, pivotX - 4, pivotY + 18);
      ctx.stroke();
      ctx.restore();

      // 1B. Spilled cargo crate & oil sheen in the crook of the jackknife
      ctx.save();
      const debX = -hw * 0.46;
      const debY = hh * 0.42;
      // Dark oil slick
      ctx.fillStyle = "rgba(12, 14, 20, 0.52)";
      ctx.beginPath();
      ctx.ellipse(debX + 14, debY + 4, 26, 13, -0.25, 0, Math.PI * 2);
      ctx.fill();
      // Broken wooden freight pallet / crate
      ctx.translate(debX, debY);
      ctx.rotate(-0.32);
      ctx.fillStyle = "rgba(0,0,0,0.45)";
      ctx.fillRect(-13, -8, 28, 19);
      ctx.fillStyle = "#92400e";
      ctx.strokeStyle = "#451a03";
      ctx.lineWidth = 1.5;
      ctx.fillRect(-14, -10, 26, 18);
      ctx.strokeRect(-14, -10, 26, 18);
      ctx.strokeStyle = "#b45309";
      ctx.beginPath();
      ctx.moveTo(-14, -10);
      ctx.lineTo(12, 8);
      ctx.moveTo(12, -10);
      ctx.lineTo(-14, 8);
      ctx.stroke();
      ctx.restore();

      // 1C. Headlight beams sweeping out from the jackknifed tractor cab onto the asphalt
      ctx.save();
      ctx.translate(pivotX, pivotY);
      ctx.rotate(cabAng);
      ctx.scale(cabScale, cabScale);
      const beamGrad = ctx.createLinearGradient(64, 0, 128, 0);
      beamGrad.addColorStop(0, "rgba(254, 243, 199, 0.42)");
      beamGrad.addColorStop(0.55, "rgba(253, 224, 71, 0.16)");
      beamGrad.addColorStop(1, "rgba(253, 224, 71, 0)");
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(64, -12);
      ctx.lineTo(128, -32);
      ctx.lineTo(128, -2);
      ctx.lineTo(64, -5);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(64, 5);
      ctx.lineTo(128, 2);
      ctx.lineTo(128, 32);
      ctx.lineTo(64, 12);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // 1D. Articulated 53-ft Freight Cargo Trailer
      ctx.save();
      ctx.translate(trCx, trCy);
      ctx.rotate(trAng);
      const tHw = trL * 0.5;
      const tHh = trW * 0.5;

      // Ground shadow under trailer
      ctx.fillStyle = "rgba(0, 0, 0, 0.54)";
      roundRect(ctx, -tHw + 5, -tHh + 7, trL, trW, 4);
      ctx.fill();

      // Dual rear tandem black rubber tires protruding slightly from trailer sides
      ctx.fillStyle = "#111114";
      ctx.strokeStyle = "#27272a";
      ctx.lineWidth = 1;
      for (const tx of [-tHw + 14, -tHw + 30]) {
        ctx.fillRect(tx, -tHh - 3.5, 11, 5);
        ctx.strokeRect(tx, -tHh - 3.5, 11, 5);
        ctx.fillRect(tx, tHh - 1.5, 11, 5);
        ctx.strokeRect(tx, tHh - 1.5, 11, 5);
      }

      // Main weathered metallic cargo trailer roof
      const roofGrad = ctx.createLinearGradient(0, -tHh, 0, tHh);
      roofGrad.addColorStop(0, "#64748b");
      roofGrad.addColorStop(0.22, "#94a3b8");
      roofGrad.addColorStop(0.55, "#6b7280");
      roofGrad.addColorStop(1, "#3f3f46");
      ctx.fillStyle = roofGrad;
      ctx.strokeStyle = "#18181b";
      ctx.lineWidth = 2;
      roundRect(ctx, -tHw, -tHh, trL, trW, 3.5);
      ctx.fill();
      ctx.stroke();

      // Aluminum roof rails along top & bottom edges
      ctx.fillStyle = "rgba(226, 232, 240, 0.35)";
      ctx.fillRect(-tHw + 2, -tHh + 1.5, trL - 4, 3);
      ctx.fillStyle = "rgba(15, 23, 42, 0.38)";
      ctx.fillRect(-tHw + 2, tHh - 4.5, trL - 4, 3);

      // Corrugated steel roof ribs
      ctx.strokeStyle = "rgba(15, 23, 42, 0.28)";
      ctx.lineWidth = 1.2;
      for (let rx = -tHw + 12; rx < tHw - 14; rx += 11) {
        ctx.beginPath();
        ctx.moveTo(rx, -tHh + 4);
        ctx.lineTo(rx, tHh - 4);
        ctx.stroke();
      }

      // Rusty apocalyptic weathering patch
      ctx.fillStyle = "rgba(124, 45, 18, 0.28)";
      ctx.fillRect(-tHw + 22, -tHh + 6, trL * 0.26, trW * 0.42);
      ctx.fillRect(tHw * 0.12, 2, trL * 0.22, trW * 0.34);

      // Front refrigeration (reefer) unit mounted on front nose of trailer
      ctx.fillStyle = "#e2e8f0";
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 1.4;
      roundRect(ctx, tHw - 11, -11, 13, 22, 2.5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(tHw - 7, -8, 6, 16);

      // Torn-open gash in trailer roof exposing dark interior & wooden crates
      const gashX = -tHw + trL * 0.32;
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.moveTo(gashX - 18, -8);
      ctx.lineTo(gashX - 4, -12);
      ctx.lineTo(gashX + 16, -6);
      ctx.lineTo(gashX + 12, 9);
      ctx.lineTo(gashX - 8, 11);
      ctx.lineTo(gashX - 20, 4);
      ctx.closePath();
      ctx.fill();
      // Wooden crates visible inside torn trailer roof
      ctx.fillStyle = "#b45309";
      ctx.fillRect(gashX - 11, -6, 11, 10);
      ctx.fillStyle = "#92400e";
      ctx.fillRect(gashX + 1, -3, 10, 9);
      // Torn jagged metal rim highlight
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(gashX - 18, -8);
      ctx.lineTo(gashX - 4, -12);
      ctx.lineTo(gashX + 16, -6);
      ctx.stroke();

      // Rear steel bumper + Red/White DOT reflective chevron tape + Brake taillights
      ctx.fillStyle = "#18181b";
      ctx.fillRect(-tHw - 3, -tHh + 1, 5, trW - 2);
      const stripeCount = 6;
      const stripeH = (trW - 6) / stripeCount;
      for (let s = 0; s < stripeCount; s++) {
        ctx.fillStyle = s % 2 === 0 ? "#ef4444" : "#f8fafc";
        ctx.fillRect(-tHw - 2.5, -tHh + 3 + s * stripeH, 3.2, stripeH);
      }
      // Glowing red brake taillights at rear corners
      ctx.fillStyle = "#ff2e2e";
      ctx.shadowColor = "#ef4444";
      ctx.shadowBlur = 7;
      ctx.fillRect(-tHw - 3, -tHh + 3, 2.5, 6);
      ctx.fillRect(-tHw - 3, tHh - 9, 2.5, 6);
      ctx.shadowBlur = 0;

      // Amber side clearance markers along trailer edge
      ctx.fillStyle = "#f59e0b";
      ctx.fillRect(-tHw + 10, tHh - 2, 4, 2);
      ctx.fillRect(0, tHh - 2, 4, 2);
      ctx.fillRect(tHw - 16, tHh - 2, 4, 2);
      ctx.restore();

      // 1E. Sharply Jackknifed Long-Nose 18-Wheeler Tractor Cab
      ctx.save();
      ctx.translate(pivotX, pivotY);
      ctx.rotate(cabAng);
      ctx.scale(cabScale, cabScale);

      // Tractor ground shadow
      ctx.fillStyle = "rgba(0, 0, 0, 0.56)";
      roundRect(ctx, -14, -17, 82, 40, 6);
      ctx.fill();

      // Exposed black steel chassis frame rails + fifth-wheel hitch plate
      ctx.fillStyle = "#18181b";
      ctx.fillRect(-15, -10, 28, 20);
      ctx.fillStyle = "#3f3f46";
      ctx.beginPath();
      ctx.arc(0, 0, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#09090b";
      ctx.beginPath();
      ctx.arc(0, 0, 3, 0, Math.PI * 2);
      ctx.fill();

      // Rear dual drive tires (2 tandem axles)
      ctx.fillStyle = "#09090b";
      ctx.strokeStyle = "#3f3f46";
      ctx.lineWidth = 1;
      for (const tx of [-13, -1]) {
        ctx.fillRect(tx, -18.5, 10, 7);
        ctx.strokeRect(tx, -18.5, 10, 7);
        ctx.fillRect(tx, 11.5, 10, 7);
        ctx.strokeRect(tx, 11.5, 10, 7);
      }

      // Silver cylindrical diesel saddle fuel tanks on both sides
      ctx.fillStyle = "#cbd5e1";
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 1.2;
      roundRect(ctx, 11, -18.5, 16, 5.5, 2.5);
      ctx.fill();
      ctx.stroke();
      roundRect(ctx, 11, 13, 16, 5.5, 2.5);
      ctx.fill();
      ctx.stroke();

      // Front steer tires (slightly angled into the skid)
      ctx.save();
      ctx.translate(50, -16);
      ctx.rotate(-0.22);
      ctx.fillStyle = "#09090b";
      ctx.strokeStyle = "#3f3f46";
      ctx.fillRect(-6, -3.2, 12, 6.4);
      ctx.strokeRect(-6, -3.2, 12, 6.4);
      ctx.restore();
      ctx.save();
      ctx.translate(50, 16);
      ctx.rotate(-0.22);
      ctx.fillStyle = "#09090b";
      ctx.strokeStyle = "#3f3f46";
      ctx.fillRect(-6, -3.2, 12, 6.4);
      ctx.strokeRect(-6, -3.2, 12, 6.4);
      ctx.restore();

      // Classic crimson sleeper berth + day cab body
      const cabGrad = ctx.createLinearGradient(0, -16, 0, 16);
      cabGrad.addColorStop(0, "#7f1d1d");
      cabGrad.addColorStop(0.32, "#dc2626");
      cabGrad.addColorStop(0.68, "#b91c1c");
      cabGrad.addColorStop(1, "#450a0a");
      ctx.fillStyle = cabGrad;
      ctx.strokeStyle = "#18181b";
      ctx.lineWidth = 1.8;
      roundRect(ctx, 7, -15.5, 31, 31, 4.5);
      ctx.fill();
      ctx.stroke();

      // Aerodynamic sleeper roof wind fairing + gold racing stripe
      ctx.fillStyle = "#991b1b";
      roundRect(ctx, 10, -12.5, 16, 25, 3);
      ctx.fill();
      ctx.strokeStyle = "rgba(251, 191, 36, 0.72)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(10, 0);
      ctx.lineTo(35, 0);
      ctx.stroke();

      // Twin vertical chrome exhaust smokestacks behind the cab doors
      for (const ey of [-16, 16]) {
        ctx.fillStyle = "#e2e8f0";
        ctx.strokeStyle = "#334155";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(24, ey, 3.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#0f172a";
        ctx.beginPath();
        ctx.arc(24, ey, 1.7, 0, Math.PI * 2);
        ctx.fill();
      }

      // Chrome side wing mirrors jutting out on brackets
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(35, -15.5);
      ctx.lineTo(38, -21);
      ctx.moveTo(35, 15.5);
      ctx.lineTo(38, 21);
      ctx.stroke();
      ctx.fillStyle = "#e2e8f0";
      ctx.fillRect(36, -23, 3.5, 5.5);
      ctx.fillRect(36, 17.5, 3.5, 5.5);

      // Sloped dark split windshield with cracked glass highlight
      ctx.fillStyle = "#0f172a";
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 1.1;
      roundRect(ctx, 33, -12.5, 8.5, 25, 2);
      ctx.fill();
      ctx.stroke();
      // Center windshield mullion bar
      ctx.fillStyle = "#7f1d1d";
      ctx.fillRect(33, -1.2, 8.5, 2.4);
      // Blue glass reflection + jagged crack on right pane
      ctx.fillStyle = "rgba(125, 211, 252, 0.34)";
      ctx.fillRect(34.5, -10.8, 5, 8);
      ctx.fillRect(34.5, 2.8, 5, 8);
      ctx.strokeStyle = "rgba(224, 242, 254, 0.8)";
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(36, 4);
      ctx.lineTo(38.5, 7);
      ctx.lineTo(35.5, 9.5);
      ctx.stroke();

      // Long tapered Peterbilt-style engine hood
      ctx.fillStyle = cabGrad;
      ctx.strokeStyle = "#18181b";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(41, -14);
      ctx.lineTo(61, -11.5);
      ctx.lineTo(61, 11.5);
      ctx.lineTo(41, 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Center chrome hood trim + hood intake louver
      ctx.fillStyle = "#e2e8f0";
      ctx.fillRect(42, -1.2, 18.5, 2.4);
      ctx.fillStyle = "#18181b";
      ctx.fillRect(45, -9, 10, 2.5);
      ctx.fillRect(45, 6.5, 10, 2.5);

      // Heavy chrome front bumper + radiator grille
      ctx.fillStyle = "#e2e8f0";
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 1.3;
      roundRect(ctx, 60.5, -15.5, 5.5, 31, 2);
      ctx.fill();
      ctx.stroke();

      // Glowing dual headlights + alternating flashing amber/red hazard beacons
      const flash = Math.sin(state.time * 16) > 0;
      ctx.fillStyle = "#fef9c3";
      ctx.shadowColor = "#fde047";
      ctx.shadowBlur = 9;
      ctx.fillRect(64.5, -12, 2.5, 5.5);
      ctx.fillRect(64.5, 6.5, 2.5, 5.5);
      ctx.shadowBlur = 0;

      // Flashing cab-roof amber hazard beacons
      ctx.fillStyle = flash ? "#fde047" : "#f97316";
      ctx.shadowColor = "#f59e0b";
      ctx.shadowBlur = flash ? 10 : 4;
      ctx.beginPath();
      ctx.arc(31, -8, 2.4, 0, Math.PI * 2);
      ctx.arc(31, 0, 2.4, 0, Math.PI * 2);
      ctx.arc(31, 8, 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Animated flickering engine fire bursting from under the crumpled hood
      const flicker = Math.sin(state.time * 26 + hz.y * 0.08);
      const fireR = 9.5 + flicker * 2.4;
      const fireGrad = ctx.createRadialGradient(51, -2, 1, 51, -2, fireR * 1.9);
      fireGrad.addColorStop(0, "rgba(254, 249, 195, 0.95)");
      fireGrad.addColorStop(0.38, "rgba(249, 115, 22, 0.85)");
      fireGrad.addColorStop(0.72, "rgba(220, 38, 38, 0.45)");
      fireGrad.addColorStop(1, "rgba(220, 38, 38, 0)");
      ctx.fillStyle = fireGrad;
      ctx.beginPath();
      ctx.arc(51, -2, fireR * 1.9, 0, Math.PI * 2);
      ctx.fill();

      // Crisp inner flame tongues
      ctx.fillStyle = "#fb923c";
      ctx.beginPath();
      ctx.ellipse(50, -3, fireR * 0.85, fireR * 0.55, flicker * 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.ellipse(51, -2, fireR * 0.48, fireR * 0.32, -flicker * 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore(); // end tractor cab

      ctx.restore(); // end horizontal mirror (dir)

      // 1F. Un-mirrored crisp weathered freight stencil on the cargo trailer roof
      ctx.save();
      ctx.translate(trCx * dir, trCy);
      ctx.rotate(trAng * dir);
      ctx.font = "900 9px JetBrains Mono, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "rgba(248, 250, 252, 0.72)";
      ctx.strokeStyle = "rgba(15, 23, 42, 0.85)";
      ctx.lineWidth = 2.4;
      const labelX = dir > 0 ? trL * 0.16 : -trL * 0.16;
      ctx.strokeText("I-66 FREIGHT", labelX, 0);
      ctx.fillText("I-66 FREIGHT", labelX, 0);
      ctx.restore();

      ctx.restore();
    }

    // 2. Armored Military Supply Convoy Trucks
    for (const cv of state.convoys) {
      ctx.save();
      ctx.translate(cv.x, cv.y);
      const hw = cv.w * 0.5;
      const hh = cv.h * 0.5;

      // Ground drop shadow
      ctx.fillStyle = "rgba(0, 0, 0, 0.54)";
      roundRect(ctx, -hw + 4, -hh + 6, cv.w, cv.h, 6);
      ctx.fill();

      // Warm south-facing headlight cones on asphalt
      const hlGrad = ctx.createLinearGradient(0, hh, 0, hh + 56);
      hlGrad.addColorStop(0, "rgba(254, 243, 199, 0.36)");
      hlGrad.addColorStop(1, "rgba(254, 243, 199, 0)");
      ctx.fillStyle = hlGrad;
      ctx.beginPath();
      ctx.moveTo(-hw + 8, hh);
      ctx.lineTo(-hw - 8, hh + 56);
      ctx.lineTo(hw + 8, hh + 56);
      ctx.lineTo(hw - 8, hh);
      ctx.closePath();
      ctx.fill();

      // 6 Rugged military off-road tires (rear tandem axles + front steer axle)
      ctx.fillStyle = "#09090b";
      ctx.strokeStyle = "#3f3f46";
      ctx.lineWidth = 1;
      for (const ty of [-hh + 11, -hh + 27, hh - 21]) {
        ctx.fillRect(-hw - 3.5, ty, 5.5, 13);
        ctx.strokeRect(-hw - 3.5, ty, 5.5, 13);
        ctx.fillRect(hw - 2, ty, 5.5, 13);
        ctx.strokeRect(hw - 2, ty, 5.5, 13);
      }

      // Main armored chassis body
      const bodyFill = cv.hitFlash > 0 ? "#fef08a" : "#3f6212";
      ctx.fillStyle = bodyFill;
      ctx.strokeStyle = "#1a2e05";
      ctx.lineWidth = 2;
      roundRect(ctx, -hw, -hh, cv.w, cv.h - 4, 6);
      ctx.fill();
      ctx.stroke();

      // Rear cargo bed tactical ribbed canvas canopy
      const bedH = cv.h * 0.58;
      const canvasGrad = ctx.createLinearGradient(-hw, 0, hw, 0);
      canvasGrad.addColorStop(0, cv.hitFlash > 0 ? "#fde047" : "#365314");
      canvasGrad.addColorStop(0.5, cv.hitFlash > 0 ? "#fef9c3" : "#4d7c0f");
      canvasGrad.addColorStop(1, cv.hitFlash > 0 ? "#fde047" : "#2f4a11");
      ctx.fillStyle = canvasGrad;
      ctx.strokeStyle = "#84cc16";
      ctx.lineWidth = 1.4;
      roundRect(ctx, -hw + 2.5, -hh + 3, cv.w - 5, bedH, 4);
      ctx.fill();
      ctx.stroke();

      // Canvas roof support ribs
      ctx.strokeStyle = "rgba(20, 36, 6, 0.45)";
      ctx.lineWidth = 1.6;
      for (let ry = -hh + 13; ry < -hh + bedH - 4; ry += 12) {
        ctx.beginPath();
        ctx.moveTo(-hw + 4, ry);
        ctx.lineTo(hw - 4, ry);
        ctx.stroke();
      }

      // Open rear tailgate edge showing wooden ammo crates peeking out
      ctx.fillStyle = "#78350f";
      ctx.fillRect(-hw + 8, -hh + 1, 14, 5);
      ctx.fillStyle = "#92400e";
      ctx.fillRect(hw - 22, -hh + 1, 14, 5);
      // Rear brake lights
      ctx.fillStyle = "#ef4444";
      ctx.fillRect(-hw + 3, -hh, 5, 2.5);
      ctx.fillRect(hw - 8, -hh, 5, 2.5);

      // Armored cab roof + circular turret/commander hatch
      const cabTop = -hh + bedH + 5;
      ctx.fillStyle = cv.hitFlash > 0 ? "#fef08a" : "#273b0d";
      ctx.strokeStyle = "#142006";
      ctx.lineWidth = 1.5;
      roundRect(ctx, -hw + 4, cabTop, cv.w - 8, 17, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#365314";
      ctx.beginPath();
      ctx.arc(-6, cabTop + 8.5, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Sloped armored split windshield with blast-cage bars
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(-hw + 7, cabTop + 13, cv.w - 14, 7.5);
      ctx.fillStyle = "rgba(56, 189, 248, 0.48)";
      ctx.fillRect(-hw + 8.5, cabTop + 14.5, (cv.w - 20) * 0.47, 4.5);
      ctx.fillRect(1.5, cabTop + 14.5, (cv.w - 20) * 0.47, 4.5);

      // Armored hood with dark cooling louvers
      const hoodTop = cabTop + 21;
      ctx.fillStyle = cv.hitFlash > 0 ? "#fef08a" : "#365314";
      ctx.fillRect(-hw + 6, hoodTop, cv.w - 12, hh - hoodTop - 5);
      ctx.fillStyle = "#18181b";
      ctx.fillRect(-hw + 11, hoodTop + 3, cv.w - 22, 2.2);
      ctx.fillRect(-hw + 11, hoodTop + 7, cv.w - 22, 2.2);

      // Heavy matte-black steel front ram bumper + glowing headlights
      ctx.fillStyle = "#18181b";
      ctx.strokeStyle = "#52525b";
      ctx.lineWidth = 1.2;
      roundRect(ctx, -hw - 1, hh - 6, cv.w + 2, 6, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#fef08a";
      ctx.shadowColor = "#fde047";
      ctx.shadowBlur = 7;
      ctx.fillRect(-hw + 6, hh - 3, 6, 3);
      ctx.fillRect(hw - 12, hh - 3, 6, 3);
      ctx.shadowBlur = 0;

      // Crisp military star + LOOT stencil on canopy roof
      ctx.font = "900 12px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.strokeStyle = "rgba(0,0,0,0.72)";
      ctx.lineWidth = 2.6;
      ctx.strokeText("★ LOOT", 0, -hh + bedH * 0.54);
      ctx.fillStyle = "#fef08a";
      ctx.fillText("★ LOOT", 0, -hh + bedH * 0.54);

      // HP bar above convoy
      const bw = cv.w + 12;
      const ratio = clamp(cv.hp / Math.max(1, cv.maxHp), 0, 1);
      ctx.fillStyle = "rgba(0,0,0,0.88)";
      ctx.fillRect(-bw / 2, -hh - 12, bw, 6);
      ctx.fillStyle = "#4ade80";
      ctx.fillRect(-bw / 2, -hh - 12, bw * ratio, 6);

      ctx.font = "800 9.5px JetBrains Mono, monospace";
      ctx.strokeStyle = "#000000";
      ctx.lineWidth = 2.8;
      const lbl = `🚚 ${Math.ceil(cv.hp)}`;
      ctx.strokeText(lbl, 0, -hh - 20);
      ctx.fillStyle = "#fef08a";
      ctx.fillText(lbl, 0, -hh - 20);
      ctx.restore();
    }
  }

  function drawAirstrikesAndTracers() {
    // 1. Golden Ricochet Shot Spark Bolts
    for (const tr of state.tracerLines) {
      const alpha = clamp(tr.life / tr.maxLife, 0, 1);
      ctx.save();
      ctx.strokeStyle = `rgba(253, 224, 71, ${alpha})`;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(tr.x1, tr.y1);
      ctx.lineTo(tr.x2, tr.y2);
      ctx.stroke();
      ctx.restore();
    }

    // 2. Screaming A-10 Warthog Air-Support Flyover & Target Crosshairs
    for (const as of state.airstrikes) {
      // Target reticles for upcoming napalm drops
      for (const drop of as.drops) {
        if (drop.detonated) continue;
        ctx.save();
        ctx.strokeStyle = "rgba(239, 68, 68, 0.72)";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(drop.x, drop.y, 16, 0, Math.PI * 2);
        ctx.moveTo(drop.x - 22, drop.y);
        ctx.lineTo(drop.x + 22, drop.y);
        ctx.moveTo(drop.x, drop.y - 22);
        ctx.lineTo(drop.x, drop.y + 22);
        ctx.stroke();
        ctx.restore();
      }

      // Twin-engine A-10 silhouette streaking across the highway
      const cx = view.roadLeft + view.roadWidth / 2;
      const jy = as.y;
      ctx.save();
      ctx.translate(cx, jy);

      // Ground shadow offset
      ctx.fillStyle = "rgba(0, 0, 0, 0.34)";
      ctx.beginPath();
      ctx.moveTo(28, -42);
      ctx.lineTo(132, 10);
      ctx.lineTo(132, 26);
      ctx.lineTo(42, 18);
      ctx.lineTo(48, 56);
      ctx.lineTo(8, 56);
      ctx.lineTo(14, 18);
      ctx.lineTo(-76, 26);
      ctx.lineTo(-76, 10);
      ctx.closePath();
      ctx.fill();

      // Jet body + straight A-10 wings + twin tail
      ctx.fillStyle = "#334155";
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -64);
      ctx.lineTo(14, -22);
      ctx.lineTo(116, -6);
      ctx.lineTo(116, 14);
      ctx.lineTo(16, 12);
      ctx.lineTo(22, 48);
      ctx.lineTo(44, 54);
      ctx.lineTo(44, 64);
      ctx.lineTo(-44, 64);
      ctx.lineTo(-44, 54);
      ctx.lineTo(-22, 48);
      ctx.lineTo(-16, 12);
      ctx.lineTo(-116, 14);
      ctx.lineTo(-116, -6);
      ctx.lineTo(-14, -22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Wingtip contrails + twin turbine afterburners
      ctx.fillStyle = "#f97316";
      ctx.beginPath();
      ctx.ellipse(-18, 36, 4.5, 16, 0, 0, Math.PI * 2);
      ctx.ellipse(18, 36, 4.5, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function render() {
    ctx.save();

    if (state.shakeTime > 0 && state.shakeMag > 0) {
      const sx = rand(-state.shakeMag, state.shakeMag);
      const sy = rand(-state.shakeMag, state.shakeMag);
      ctx.translate(sx, sy);
    }

    drawHighwayEnvironment();
    drawAcidPuddlesAndWarnings();
    drawRoadHazardsAndConvoys();
    drawUpgradesAndBlockades();
    drawBarrelsAndThrownWrecks();
    drawZombies();
    drawBullets();
    drawRocketsAndShockwaves();
    drawPlayerSquad();
    drawOverheadGantries();
    drawAirstrikesAndTracers();
    drawParticlesAndText();

    ctx.restore();

    drawAtmosphere();
  }

  // ==================== MAIN LOOP ====================
  let lastTimestamp = 0;

  function loop(ts) {
    // Always schedule next frame first so an unexpected error can never permanently freeze the game!
    requestAnimationFrame(loop);

    if (!lastTimestamp) lastTimestamp = ts;
    const dt = Math.min(0.05, Math.max(0, (ts - lastTimestamp) / 1000));
    lastTimestamp = ts;

    try {
      update(dt);
    } catch (err) {
      state.lastFrameError = String(err && err.message ? err.message : err);
      console.error("[DeadHighway] update error:", err);
    }

    try {
      render();
    } catch (err) {
      state.lastFrameError = String(err && err.message ? err.message : err);
      console.error("[DeadHighway] render error:", err);
      try {
        ctx.setTransform(view.dpr || 1, 0, 0, view.dpr || 1, 0, 0);
      } catch (_) {}
    }
  }

  // ==================== INPUT LISTENERS ====================
  window.addEventListener("resize", resize);
  window.addEventListener("orientationchange", () => setTimeout(resize, 120));
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", resize);
  }

  // Unlock Web Audio reliably on iOS Safari, standalone iPhone Home Screen PWAs, and Desktop.
  // iOS specifically trusts touchend/click/keydown to create & activate AudioContext;
  // touchstart/pointerdown only resume an existing context so iOS never locks a newborn context!
  const unlockAudioStrong = () => {
    sound.unlock(true);
  };
  const unlockAudioSoft = () => {
    sound.unlock(false);
  };
  window.addEventListener("touchend", unlockAudioStrong, { capture: true, passive: true });
  window.addEventListener("click", unlockAudioStrong, { capture: true, passive: true });
  window.addEventListener("keydown", unlockAudioStrong, { capture: true, passive: true });
  window.addEventListener("touchstart", unlockAudioSoft, { capture: true, passive: true });
  window.addEventListener("pointerdown", unlockAudioSoft, { capture: true, passive: true });

  window.addEventListener("keydown", (e) => {
    // Ignore hotkeys when typing into Admin password or Admin stat inputs
    const tag = e.target && e.target.tagName;
    if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;

    if (e.code === "ArrowLeft" || e.code === "KeyA") {
      input.left = true;
    } else if (e.code === "ArrowRight" || e.code === "KeyD") {
      input.right = true;
    } else if (e.code === "ArrowUp" || e.code === "KeyW") {
      input.up = true;
    } else if (e.code === "ArrowDown" || e.code === "KeyS") {
      input.down = true;
    } else if (e.code === "Space") {
      if (state.mode === "playing") {
        e.preventDefault();
        input.autoFire = !input.autoFire;
        showAlert(input.autoFire ? "AUTO-FIRE: ON" : "AUTO-FIRE: OFF (HOLD CLICK)", false, 1.3);
      } else if (state.mode === "start" || state.mode === "gameover") {
        e.preventDefault();
        startNewRun();
      }
    } else if (e.code === "KeyR" || e.code === "KeyE" || e.code === "ShiftLeft" || e.code === "ShiftRight") {
      if (state.mode === "playing") {
        e.preventDefault();
        fireRocket();
      }
    } else if (e.code === "KeyP" || e.code === "Escape") {
      if (state.hudEditing) {
        closeHudEditor();
      } else if (overlayScores && !overlayScores.classList.contains("hidden")) {
        closeScoresModal();
      } else if (overlayDaily && !overlayDaily.classList.contains("hidden")) {
        closeDailyModal();
      } else if (!pauseSettingsView.classList.contains("hidden")) {
        closeSettings();
      } else if (state.mode === "playing" || state.mode === "paused") {
        togglePause();
      }
    } else if (e.code === "KeyM") {
      sound.init();
      const muted = sound.toggleMute();
      btnMute.textContent = muted ? "🔇" : "🔊";
    }
  });

  window.addEventListener("keyup", (e) => {
    if (e.code === "ArrowLeft" || e.code === "KeyA") input.left = false;
    if (e.code === "ArrowRight" || e.code === "KeyD") input.right = false;
    if (e.code === "ArrowUp" || e.code === "KeyW") input.up = false;
    if (e.code === "ArrowDown" || e.code === "KeyS") input.down = false;
  });

  // Track active steering finger across the entire window so simultaneous 2nd-finger taps
  // on the Rocket button (or dragging past a HUD edge) NEVER interrupt steering!
  window.addEventListener("pointermove", (e) => {
    if (state.mode !== "playing" || state.hudEditing) return;
    if (e.pointerType !== "touch") return;
    if (!input.touchActive || e.pointerId !== input.touchId) return;
    input.pointerActive = true;
    if (state.controlMode === "direct") {
      const fingerOffset = isCompactPhone() ? 78 : 54;
      input.pointerX = e.clientX;
      input.pointerY = e.clientY - fingerOffset;
    } else {
      input.pointerX = input.playerStartX + (e.clientX - input.touchStartX) * 1.15;
      input.pointerY = input.playerStartY + (e.clientY - input.touchStartY) * 1.15;
    }
  });

  canvas.addEventListener("pointermove", (e) => {
    if (state.mode !== "playing" || state.hudEditing) return;
    if (e.pointerType === "touch") return;
    input.pointerActive = true;
    input.pointerX = e.clientX;
    input.pointerY = e.clientY;
  });

  canvas.addEventListener("pointerdown", (e) => {
    sound.unlock(e.pointerType !== "touch");
    if (state.mode !== "playing") return;
    if (e.button === 2) {
      fireRocket();
      return;
    }

    // Double-tap anywhere on the highway (touch or left-click) fires a loaded Rocket Launcher round!
    const now = performance.now();
    const dtTap = now - input.lastTapTime;
    const distTap = Math.hypot(e.clientX - input.lastTapX, e.clientY - input.lastTapY);
    if (dtTap > 0 && dtTap <= 340 && distTap <= 85) {
      input.lastTapTime = 0;
      if (state.player && state.player.rocketAmmo > 0) {
        fireRocket();
      }
    } else {
      input.lastTapTime = now;
      input.lastTapX = e.clientX;
      input.lastTapY = e.clientY;
    }

    if (e.pointerType === "touch") {
      // Only claim primary steering touch if one isn't already held (lets a 2nd finger double-tap without interrupting steering!)
      if (!input.touchActive) {
        input.touchActive = true;
        input.touchId = e.pointerId;
        input.touchStartX = e.clientX;
        input.touchStartY = e.clientY;
        input.playerStartX = state.player.x;
        input.playerStartY = state.player.y;
        input.pointerActive = true;
        if (state.controlMode === "direct") {
          const fingerOffset = isCompactPhone() ? 78 : 54;
          input.pointerX = e.clientX;
          input.pointerY = e.clientY - fingerOffset;
        } else {
          input.pointerX = state.player.x;
          input.pointerY = state.player.y;
        }
      }
    } else {
      input.pointerActive = true;
      input.pointerX = e.clientX;
      input.pointerY = e.clientY;
    }
    input.fireHeld = true;
  });

  canvas.addEventListener("contextmenu", (e) => {
    e.preventDefault();
  });

  if (rocketWidgetEl) {
    let lastRocketBtnAt = 0;
    const triggerRocketBtn = (e) => {
      if (state.hudEditing) return;
      e.stopPropagation();
      const now = performance.now();
      if (now - lastRocketBtnAt < 180) return;
      lastRocketBtnAt = now;
      sound.unlock(e.pointerType !== "touch");
      fireRocket();
      try { rocketWidgetEl.blur(); } catch (_) {}
    };
    // Fire immediately on touchstart / pointerdown so a 2nd thumb can fire Rockets
    // instantaneously while Thumb #1 keeps steering on iOS Safari & Android!
    rocketWidgetEl.addEventListener(
      "touchstart",
      (e) => {
        if (state.hudEditing) return;
        e.preventDefault();
        triggerRocketBtn(e);
      },
      { passive: false }
    );
    rocketWidgetEl.addEventListener("pointerdown", (e) => {
      if (state.hudEditing) return;
      e.preventDefault();
      triggerRocketBtn(e);
    });
    // Fallback for keyboard activation (Enter/Space) or accessibility click
    rocketWidgetEl.addEventListener("click", (e) => {
      if (state.hudEditing) return;
      triggerRocketBtn(e);
    });
  }

  // Interactive Customize HUD Editor bindings (Rocket, Upgrade Stack, Wave Popups, Boss Bar, Top HUD)
  bindHudEditorDrag(rocketWidgetEl, "rocket");
  bindHudEditorDrag(stackBarEl, "stack");
  bindHudEditorDrag(alertBannerEl, "alerts");
  bindHudEditorDrag(bossHudEl, "boss");
  if (hudEl) {
    hudEl.addEventListener("pointerdown", (e) => {
      if (!state.hudEditing) return;
      e.preventDefault();
      e.stopPropagation();
      selectHudEditorTarget("topHud");
    });
  }

  if (btnOpenHudEditor) {
    btnOpenHudEditor.addEventListener("click", openHudEditor);
  }
  if (btnHedFlip && hudEditorDockEl) {
    btnHedFlip.addEventListener("click", () => {
      state.hudDockManualFlip = true;
      hudEditorDockEl.classList.toggle("dock-bottom");
    });
  }
  hedTabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.hudDockManualFlip = false;
      selectHudEditorTarget(btn.getAttribute("data-hed-target"));
    });
  });
  hedStyleButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const style = btn.getAttribute("data-rocket-style") || "card";
      state.hudLayout.rocket.style = style;
      applyHudLayout();
      requestAnimationFrame(applyHudLayout);
      syncHudEditorControls();
      saveHudLayout();
    });
  });
  hedPresetButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = btn.getAttribute("data-rocket-preset");
      const r = state.hudLayout.rocket;
      if (preset === "btm-r") {
        r.customPos = false;
        r.xPct = 86;
        r.yPct = 86;
      } else if (preset === "btm-l") {
        r.customPos = true;
        r.xPct = 14;
        r.yPct = 86;
      } else if (preset === "mid-l") {
        r.customPos = true;
        r.xPct = 12;
        r.yPct = 58;
      } else if (preset === "mid-r") {
        r.customPos = true;
        r.xPct = 88;
        r.yPct = 58;
      }
      applyHudLayout();
      saveHudLayout();
    });
  });
  hedAlertModeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-alert-mode") || "all";
      state.hudLayout.alerts.mode = mode;
      applyHudLayout();
      syncHudEditorControls();
      saveHudLayout();
    });
  });
  if (hedToggleDmgBtn) {
    hedToggleDmgBtn.addEventListener("click", () => {
      state.hudLayout.alerts.damageNumbers = !state.hudLayout.alerts.damageNumbers;
      syncHudEditorControls();
      saveHudLayout();
    });
  }
  if (hedToggleFloatBtn) {
    hedToggleFloatBtn.addEventListener("click", () => {
      state.hudLayout.alerts.floatingText = !state.hudLayout.alerts.floatingText;
      syncHudEditorControls();
      saveHudLayout();
    });
  }
  if (hedSizeSlider) {
    hedSizeSlider.addEventListener("input", () => {
      const pct = Number(hedSizeSlider.value) || 100;
      const cfg = getActiveHudCfg();
      cfg.scale = pct / 100;
      if (hedSizeValEl) hedSizeValEl.textContent = `${pct}%`;
      applyHudLayout();
      saveHudLayout();
    });
  }
  if (hedOpacitySlider) {
    hedOpacitySlider.addEventListener("input", () => {
      const pct = Number(hedOpacitySlider.value) || 100;
      const cfg = getActiveHudCfg();
      cfg.opacity = pct / 100;
      if (hedOpacityValEl) hedOpacityValEl.textContent = `${pct}%`;
      applyHudLayout();
      saveHudLayout();
    });
  }
  if (hedToggleVisBtn) {
    hedToggleVisBtn.addEventListener("click", () => {
      const t = state.hudEditorTarget;
      if (t === "rocket") {
        state.hudLayout.rocket.onlyWhenLoaded = !state.hudLayout.rocket.onlyWhenLoaded;
      } else if (t === "stack") {
        state.hudLayout.stack.hidden = !state.hudLayout.stack.hidden;
      } else if (t === "boss") {
        state.hudLayout.boss.compact = !state.hudLayout.boss.compact;
      } else if (t === "topHud") {
        state.hudLayout.topHud.cleanSign = !state.hudLayout.topHud.cleanSign;
      }
      applyHudLayout();
      syncHudEditorControls();
      saveHudLayout();
    });
  }
  if (btnHedReset) {
    btnHedReset.addEventListener("click", () => {
      state.hudLayout = defaultHudLayout();
      applyHudLayout();
      syncHudEditorControls();
      saveHudLayout();
    });
  }
  if (btnHedDone) {
    btnHedDone.addEventListener("click", closeHudEditor);
  }

  const endPointer = (e) => {
    if (e.pointerType === "touch") {
      // Only end steering/firing when the primary steering finger lifts — 2nd-finger Rocket taps never interrupt!
      if (input.touchActive && e.pointerId === input.touchId) {
        input.touchActive = false;
        input.touchId = null;
        input.fireHeld = false;
        // In Relative Drag, stop immediately on finger lift; in Direct Follow, finish gliding to the tapped lane!
        if (state.controlMode !== "direct") {
          input.pointerActive = false;
        }
      }
    } else {
      input.fireHeld = false;
    }
  };
  window.addEventListener("pointerup", endPointer);
  window.addEventListener("pointercancel", endPointer);

  btnStart.addEventListener("click", () => startNewRun(false, false));
  if (btnStartDaily) btnStartDaily.addEventListener("click", openDailyModal);
  if (btnDailyGo) btnDailyGo.addEventListener("click", () => startNewRun(false, true));
  if (btnDailyRanks) btnDailyRanks.addEventListener("click", () => openScoresModal("daily", "daily"));
  if (btnDailyBack) btnDailyBack.addEventListener("click", closeDailyModal);
  btnRestart.addEventListener("click", () => startNewRun(false, state.isDailyRun));
  btnResume.addEventListener("click", togglePause);
  btnRestartPause.addEventListener("click", () => startNewRun(false, state.isDailyRun));
  btnMainMenuPause.addEventListener("click", returnToMainMenu);
  btnMainMenuGo.addEventListener("click", returnToMainMenu);
  btnPause.addEventListener("click", togglePause);

  btnOpenSettingsStart.addEventListener("click", () => openSettings("start", false));
  btnOpenSettingsPause.addEventListener("click", () => openSettings("pause", false));
  if (btnStartControlsPreview) {
    btnStartControlsPreview.addEventListener("click", () => openSettings("start", true));
  }
  btnSettingsBack.addEventListener("click", closeSettings);

  if (btnOpenScoresStart) btnOpenScoresStart.addEventListener("click", () => openScoresModal("start"));
  if (btnOpenScoresPause) btnOpenScoresPause.addEventListener("click", () => openScoresModal("pause"));
  if (startBestBadgeEl) startBestBadgeEl.addEventListener("click", () => openScoresModal("start"));
  if (startPlayerPillEl) {
    startPlayerPillEl.addEventListener("click", () => openSettings("start", false));
  }
  if (btnLbRefresh) {
    btnLbRefresh.addEventListener("click", () => {
      sound.unlock(true);
      renderLeaderboardList();
    });
  }
  if (btnScoresClose) btnScoresClose.addEventListener("click", closeScoresModal);
  scoreDiffCards.forEach((card) => {
    card.addEventListener("click", () => {
      sound.unlock(true);
      const k = card.getAttribute("data-score-diff");
      if (k === "daily") {
        state.leaderboardTab = "daily";
        syncScoresModal();
        renderLeaderboardList();
      } else if (k) {
        state.leaderboardTab = k;
        setDifficulty(k);
        renderLeaderboardList();
      }
    });
  });

  btnMute.addEventListener("click", () => {
    sound.init();
    const muted = sound.toggleMute();
    btnMute.textContent = muted ? "🔇" : "🔊";
  });

  // Save best score defensively if user refreshes/closes tab mid-run
  const flushBest = () => {
    if (state.score > 0) {
      persistBestScore(state.score, state.wave);
    }
  };
  window.addEventListener("pagehide", flushBest);
  window.addEventListener("beforeunload", flushBest);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      flushBest();
    } else if (document.visibilityState === "visible") {
      sound.resumeIfNeeded();
    }
  });
  window.addEventListener("pageshow", () => sound.resumeIfNeeded());
  window.addEventListener("focus", () => sound.resumeIfNeeded());

  // Register Offline PWA Service Worker (works on HTTPS & localhost)
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      const proto = window.location.protocol;
      const host = window.location.hostname;
      if (proto === "https:" || host === "localhost" || host === "127.0.0.1") {
        navigator.serviceWorker.register("./sw.js").catch(() => {
          // Non-fatal if browser blocks SW on local LAN HTTP
        });
      }
    });
  }

  // Developer Console Inspector (open Chrome/Safari DevTools Console and type: DeadHighway.status())
  window.DeadHighway = {
    status: () => ({
      mode: state.mode,
      playerName: state.playerName,
      difficulty: state.difficulty,
      controlMode: state.controlMode,
      uiDensity: state.uiDensity,
      device: view.device,
      wave: state.wave,
      score: state.score,
      kills: state.kills,
      squad: state.player
        ? {
            hp: state.player.hp,
            soldiers: state.player.soldiers,
            weapon: WEAPONS[state.player.weaponTier].name,
            baseDps: Math.round(getBaseSquadDpsEstimate()),
            rockets: state.player.rocketAmmo,
          }
        : null,
      zombiesAlive: state.zombies.length,
      bestScores: state.bestScores,
      audio: sound.getStatus(),
      leaderboardCloudReady: leaderboard.cloudReady,
      leaderboardError: leaderboard.lastError || null,
      lastFrameError: state.lastFrameError || null,
    }),
  };

  // Boot
  loadAllSprites();
  resize();
  // Re-measure once iOS WebKit finishes resolving env(safe-area-inset-top) on standalone PWA launch
  requestAnimationFrame(resize);
  setTimeout(resize, 250);
  initAmbientWorld();
  setupSettingsUI();
  applyHudLayout();
  hudBestEl.textContent = getCurrentBestScore().toLocaleString();
  syncStartBestBadge();
  syncPlayerNameUI();
  syncScoresModal();
  hudDiffEl.textContent = getDiff().label;
  ensurePlayerNamePrompt();
  // Silently connect to Firebase cloud leaderboard in background (if configured)
  leaderboard.init().then((ok) => {
    if (ok && state.playerName) {
      const badge = getEquippedBadgeIcon();
      for (const d of ["easy", "normal", "hard"]) {
        const rec = state.bestScores[d];
        if (rec && rec.score > 0) {
          leaderboard.submitScore(d, state.playerName, rec.score, Math.max(1, rec.wave || 1), badge);
        }
      }
      if (state.dailyBest && state.dailyBest.score > 0) {
        leaderboard.submitDailyScore(state.dailyBest.dayKey, state.playerName, state.dailyBest.score, Math.max(1, state.dailyBest.wave || 1), badge);
      }
    }
  });
  requestAnimationFrame(loop);
})();
