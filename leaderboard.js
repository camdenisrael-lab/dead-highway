// Dead Highway — Global Leaderboard Service (Firebase Cloud Firestore + Offline Local Fallback)
// Supports per-difficulty leaderboards (easy/normal/hard), Callsign Badges, and Daily Challenge!
(function () {
  "use strict";

  const LOCAL_LB_KEY = "dead_highway_local_lb_v2";
  const LOCAL_DAILY_LB_KEY = "dead_highway_daily_lb_v1";
  const LOCAL_UID_KEY = "dead_highway_device_uid_v1";
  const PENDING_SYNC_KEY = "dead_highway_pending_sync_v2";
  const FIREBASE_SDK_VER = "11.6.0";
  const VALID_DIFFS = ["easy", "normal", "hard"];
  const ALLOWED_BADGES = new Set(["", "☠", "🔥", "🚀", "❄️", "⚡", "✈️"]);

  function sanitizeName(raw) {
    return String(raw || "")
      .replace(/\s+/g, " ")
      .replace(/[<>]/g, "")
      .trim()
      .slice(0, 16);
  }

  function sanitizeBadge(raw) {
    const s = String(raw || "").trim();
    return ALLOWED_BADGES.has(s) ? s : "";
  }

  function getTodayDayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function getOrCreateLocalUid() {
    try {
      let uid = localStorage.getItem(LOCAL_UID_KEY);
      if (uid && uid.length >= 6) return uid;
      uid = "local_" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      localStorage.setItem(LOCAL_UID_KEY, uid);
      return uid;
    } catch (_) {
      return "local_player";
    }
  }

  function loadLocalBoard() {
    const empty = { easy: [], normal: [], hard: [] };
    try {
      const raw = localStorage.getItem(LOCAL_LB_KEY);
      if (!raw) return empty;
      const parsed = JSON.parse(raw);
      for (const d of VALID_DIFFS) {
        if (Array.isArray(parsed[d])) {
          empty[d] = parsed[d]
            .filter((e) => e && typeof e.name === "string" && Number(e.score) > 0)
            .slice(0, 30);
        }
      }
    } catch (_) {}
    return empty;
  }

  function saveLocalBoard(board) {
    try {
      localStorage.setItem(LOCAL_LB_KEY, JSON.stringify(board));
    } catch (_) {}
  }

  function loadLocalDailyBoard(dayKey) {
    try {
      const raw = localStorage.getItem(LOCAL_DAILY_LB_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (parsed && parsed.dayKey === dayKey && Array.isArray(parsed.entries)) {
        return parsed.entries;
      }
    } catch (_) {}
    return [];
  }

  function saveLocalDailyBoard(dayKey, entries) {
    try {
      localStorage.setItem(LOCAL_DAILY_LB_KEY, JSON.stringify({ dayKey, entries }));
    } catch (_) {}
  }

  function loadPendingSync() {
    try {
      const raw = localStorage.getItem(PENDING_SYNC_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function savePendingSync(map) {
    try {
      localStorage.setItem(PENDING_SYNC_KEY, JSON.stringify(map));
    } catch (_) {}
  }

  function dedupeEntriesByName(entries) {
    const byName = new Map();
    for (const entry of entries) {
      if (!entry || !entry.name || entry.score <= 0) continue;
      const key = entry.name.toLowerCase();
      const prev = byName.get(key);
      if (!prev) {
        byName.set(key, Object.assign({}, entry));
      } else {
        if (entry.score > prev.score || (entry.score === prev.score && entry.wave > prev.wave)) {
          prev.score = entry.score;
          prev.wave = Math.max(prev.wave, entry.wave);
          prev.name = entry.name;
          prev.uid = entry.uid;
          if (entry.badge) prev.badge = entry.badge;
        } else {
          prev.wave = Math.max(prev.wave, entry.wave);
          if (!prev.badge && entry.badge) prev.badge = entry.badge;
        }
        if (entry.isMe) prev.isMe = true;
      }
    }
    return Array.from(byName.values())
      .sort((a, b) => b.score - a.score || (b.wave || 1) - (a.wave || 1))
      .slice(0, 25);
  }

  class LeaderboardService {
    constructor() {
      this.localUid = getOrCreateLocalUid();
      this.cloudUid = null;
      this.db = null;
      this.auth = null;
      this.fsMod = null;
      this.cloudReady = false;
      this.initPromise = null;
      this.lastError = "";
    }

    isConfigured() {
      const cfg = window.DEAD_HIGHWAY_FIREBASE_CONFIG;
      return Boolean(cfg && cfg.apiKey && cfg.projectId);
    }

    getMyUid() {
      return this.cloudUid || this.localUid;
    }

    async init() {
      if (!this.isConfigured()) return false;
      if (this.cloudReady) return true;
      if (this.initPromise) return this.initPromise;

      this.initPromise = (async () => {
        try {
          const cfg = window.DEAD_HIGHWAY_FIREBASE_CONFIG;
          const base = `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VER}`;
          const [appMod, authMod, fsMod] = await Promise.all([
            import(`${base}/firebase-app.js`),
            import(`${base}/firebase-auth.js`),
            import(`${base}/firebase-firestore.js`),
          ]);

          const app = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(cfg);
          const auth = authMod.getAuth(app);
          const db = fsMod.getFirestore(app);

          let user = auth.currentUser;
          if (!user) {
            const cred = await authMod.signInAnonymously(auth);
            user = cred.user;
          }

          this.auth = auth;
          this.db = db;
          this.fsMod = fsMod;
          this.cloudUid = user ? user.uid : null;
          this.cloudReady = Boolean(this.db && this.cloudUid);
          this.lastError = "";

          if (this.cloudReady) {
            await this.flushPendingSync();
          }
          return this.cloudReady;
        } catch (err) {
          this.lastError = err && err.message ? err.message : "Offline or Firebase unavailable";
          this.cloudReady = false;
          this.initPromise = null;
          return false;
        }
      })();

      return this.initPromise;
    }

    _upsertLocalEntry(difficulty, uid, name, score, wave, badge) {
      const diff = VALID_DIFFS.includes(difficulty) ? difficulty : "normal";
      const cleanName = sanitizeName(name);
      const cleanBadge = sanitizeBadge(badge);
      const cleanScore = Math.max(0, Math.floor(Number(score) || 0));
      const cleanWave = Math.max(1, Math.floor(Number(wave) || 1));
      if (cleanName.length < 2 || cleanScore <= 0) return;

      const board = loadLocalBoard();
      const list = board[diff] || [];
      const isSelf = uid === this.localUid || uid === this.cloudUid;
      const existing = list.find(
        (e) =>
          e.uid === uid ||
          (isSelf && e.isLocalSelf) ||
          (e.name && e.name.toLowerCase() === cleanName.toLowerCase())
      );
      if (existing) {
        existing.uid = uid;
        existing.name = cleanName;
        existing.badge = cleanBadge || existing.badge || "";
        existing.score = Math.max(existing.score, cleanScore);
        existing.wave = Math.max(existing.wave || 1, cleanWave);
        if (isSelf) existing.isLocalSelf = true;
      } else {
        list.push({
          uid,
          name: cleanName,
          badge: cleanBadge,
          score: cleanScore,
          wave: cleanWave,
          isLocalSelf: isSelf,
        });
      }
      const collapsed = dedupeEntriesByName(
        list.map((e) => ({
          uid: e.uid,
          name: sanitizeName(e.name) || "SURVIVOR",
          badge: sanitizeBadge(e.badge),
          score: Math.floor(e.score || 0),
          wave: Math.max(1, Math.floor(e.wave || 1)),
          isMe: Boolean(e.isLocalSelf),
        }))
      ).map((e) => ({
        uid: e.uid,
        name: e.name,
        badge: e.badge || "",
        score: e.score,
        wave: e.wave,
        isLocalSelf: e.isMe,
      }));
      board[diff] = collapsed;
      saveLocalBoard(board);
    }

    _upsertLocalDailyEntry(dayKey, uid, name, score, wave, badge) {
      const cleanName = sanitizeName(name);
      const cleanBadge = sanitizeBadge(badge);
      const cleanScore = Math.max(0, Math.floor(Number(score) || 0));
      const cleanWave = Math.max(1, Math.floor(Number(wave) || 1));
      if (cleanName.length < 2 || cleanScore <= 0) return;

      const list = loadLocalDailyBoard(dayKey);
      const isSelf = uid === this.localUid || uid === this.cloudUid;
      list.push({
        uid,
        name: cleanName,
        badge: cleanBadge,
        score: cleanScore,
        wave: cleanWave,
        isLocalSelf: isSelf,
      });
      const collapsed = dedupeEntriesByName(
        list.map((e) => ({
          uid: e.uid,
          name: sanitizeName(e.name) || "SURVIVOR",
          badge: sanitizeBadge(e.badge),
          score: Math.floor(e.score || 0),
          wave: Math.max(1, Math.floor(e.wave || 1)),
          isMe: Boolean(e.isLocalSelf),
        }))
      ).map((e) => ({
        uid: e.uid,
        name: e.name,
        badge: e.badge || "",
        score: e.score,
        wave: e.wave,
        isLocalSelf: e.isMe,
      }));
      saveLocalDailyBoard(dayKey, collapsed);
    }

    async submitScore(difficulty, name, score, wave, badge) {
      const diff = VALID_DIFFS.includes(difficulty) ? difficulty : "normal";
      const cleanName = sanitizeName(name);
      const cleanBadge = sanitizeBadge(badge);
      const cleanScore = Math.max(0, Math.floor(Number(score) || 0));
      const cleanWave = Math.max(1, Math.floor(Number(wave) || 1));
      if (cleanName.length < 2 || cleanScore <= 0) return false;

      this._upsertLocalEntry(diff, this.getMyUid(), cleanName, cleanScore, cleanWave, cleanBadge);

      if (!this.isConfigured()) return true;

      const ok = await this.init();
      if (!ok || !this.cloudReady) {
        const pending = loadPendingSync();
        const prev = pending[diff];
        pending[diff] = {
          name: cleanName,
          badge: cleanBadge,
          score: prev ? Math.max(prev.score, cleanScore) : cleanScore,
          wave: prev ? Math.max(prev.wave, cleanWave) : cleanWave,
        };
        savePendingSync(pending);
        return false;
      }

      try {
        const { doc, getDoc, setDoc, serverTimestamp } = this.fsMod;
        const ref = doc(this.db, `leaderboard_${diff}`, this.cloudUid);
        let bestScore = cleanScore;
        let bestWave = cleanWave;
        try {
          const snap = await getDoc(ref);
          if (snap.exists()) {
            const prev = snap.data();
            if (typeof prev.score === "number") bestScore = Math.max(bestScore, prev.score);
            if (typeof prev.wave === "number") bestWave = Math.max(bestWave, prev.wave);
          }
        } catch (_) {}

        const payload = {
          name: cleanName,
          score: Math.min(100000000, bestScore),
          wave: Math.min(999, Math.max(1, bestWave)),
          difficulty: diff,
          badge: cleanBadge,
          updatedAt: serverTimestamp(),
        };

        try {
          await setDoc(ref, payload);
        } catch (writeErr) {
          // Graceful fallback if user hasn't published updated badge rules in Firebase Console yet
          const fallbackPayload = {
            name: payload.name,
            score: payload.score,
            wave: payload.wave,
            difficulty: payload.difficulty,
            updatedAt: serverTimestamp(),
          };
          await setDoc(ref, fallbackPayload);
        }

        this._upsertLocalEntry(diff, this.cloudUid, cleanName, bestScore, bestWave, cleanBadge);
        return true;
      } catch (err) {
        this.lastError = err && err.message ? err.message : "Could not sync score";
        const pending = loadPendingSync();
        const prev = pending[diff];
        pending[diff] = {
          name: cleanName,
          badge: cleanBadge,
          score: prev ? Math.max(prev.score, cleanScore) : cleanScore,
          wave: prev ? Math.max(prev.wave, cleanWave) : cleanWave,
        };
        savePendingSync(pending);
        return false;
      }
    }

    async submitDailyScore(dayKey, name, score, wave, badge) {
      const cleanDay = /^\d{4}-\d{2}-\d{2}$/.test(dayKey || "") ? dayKey : getTodayDayKey();
      const cleanName = sanitizeName(name);
      const cleanBadge = sanitizeBadge(badge);
      const cleanScore = Math.max(0, Math.floor(Number(score) || 0));
      const cleanWave = Math.max(1, Math.floor(Number(wave) || 1));
      if (cleanName.length < 2 || cleanScore <= 0) return false;

      this._upsertLocalDailyEntry(cleanDay, this.getMyUid(), cleanName, cleanScore, cleanWave, cleanBadge);
      if (!this.isConfigured()) return true;

      const ok = await this.init();
      if (!ok || !this.cloudReady) return false;

      try {
        const { doc, getDoc, setDoc, serverTimestamp } = this.fsMod;
        const docId = `${cleanDay}_${this.cloudUid}`;
        const ref = doc(this.db, "leaderboard_daily", docId);
        let bestScore = cleanScore;
        let bestWave = cleanWave;
        try {
          const snap = await getDoc(ref);
          if (snap.exists()) {
            const prev = snap.data();
            if (typeof prev.score === "number") bestScore = Math.max(bestScore, prev.score);
            if (typeof prev.wave === "number") bestWave = Math.max(bestWave, prev.wave);
          }
        } catch (_) {}

        await setDoc(ref, {
          name: cleanName,
          score: Math.min(100000000, bestScore),
          wave: Math.min(999, Math.max(1, bestWave)),
          dayKey: cleanDay,
          badge: cleanBadge,
          updatedAt: serverTimestamp(),
        });

        this._upsertLocalDailyEntry(cleanDay, this.cloudUid, cleanName, bestScore, bestWave, cleanBadge);
        return true;
      } catch (err) {
        this.lastError = err && err.message ? err.message : "Could not sync daily score";
        return false;
      }
    }

    async flushPendingSync() {
      const pending = loadPendingSync();
      const keys = Object.keys(pending);
      if (keys.length === 0) return;
      const remaining = {};
      for (const diff of keys) {
        const item = pending[diff];
        if (!item || !item.score) continue;
        const synced = await this.submitScore(diff, item.name, item.score, item.wave, item.badge || "");
        if (!synced) remaining[diff] = item;
      }
      savePendingSync(remaining);
    }

    async updatePlayerIdentity(newName, newBadge, bestScoresByDiff) {
      const cleanName = sanitizeName(newName);
      const cleanBadge = sanitizeBadge(newBadge);
      if (cleanName.length < 2) return;

      const board = loadLocalBoard();
      const myUids = new Set([this.localUid, this.cloudUid].filter(Boolean));
      for (const d of VALID_DIFFS) {
        if (!Array.isArray(board[d])) continue;
        for (const row of board[d]) {
          if (myUids.has(row.uid) || row.isLocalSelf) {
            row.name = cleanName;
            row.badge = cleanBadge;
          }
        }
      }
      saveLocalBoard(board);

      if (bestScoresByDiff) {
        for (const d of VALID_DIFFS) {
          const rec = bestScoresByDiff[d];
          if (rec && rec.score > 0) {
            this._upsertLocalEntry(d, this.getMyUid(), cleanName, rec.score, Math.max(1, rec.wave || 1), cleanBadge);
          }
        }
      }

      if (!this.isConfigured() || !bestScoresByDiff) return;
      for (const d of VALID_DIFFS) {
        const rec = bestScoresByDiff[d];
        if (rec && rec.score > 0) {
          await this.submitScore(d, cleanName, rec.score, Math.max(1, rec.wave || 1), cleanBadge);
        }
      }
    }

    // Backward-compatible alias
    async updatePlayerName(newName, bestScoresByDiff, badge) {
      return this.updatePlayerIdentity(newName, badge || "", bestScoresByDiff);
    }

    async fetchLeaderboard(difficulty) {
      const diff = VALID_DIFFS.includes(difficulty) ? difficulty : "normal";

      if (this.isConfigured()) {
        const ok = await this.init();
        if (ok && this.cloudReady) {
          try {
            const { collection, query, orderBy, limit, getDocs } = this.fsMod;
            const q = query(
              collection(this.db, `leaderboard_${diff}`),
              orderBy("score", "desc"),
              limit(50)
            );
            const snap = await getDocs(q);
            const rawEntries = [];
            snap.forEach((docSnap) => {
              const d = docSnap.data();
              if (!d || typeof d.score !== "number") return;
              rawEntries.push({
                uid: docSnap.id,
                name: sanitizeName(d.name) || "SURVIVOR",
                badge: sanitizeBadge(d.badge),
                score: Math.floor(d.score),
                wave: Math.max(1, Math.floor(d.wave || 1)),
                isMe: docSnap.id === this.cloudUid,
              });
            });
            return { mode: "cloud", configured: true, entries: dedupeEntriesByName(rawEntries), error: "" };
          } catch (err) {
            this.lastError = err && err.message ? err.message : "Could not load global scores";
          }
        }
      }

      const board = loadLocalBoard();
      const myUids = new Set([this.localUid, this.cloudUid].filter(Boolean));
      const rawEntries = (board[diff] || []).map((e) => ({
        uid: e.uid,
        name: sanitizeName(e.name) || "SURVIVOR",
        badge: sanitizeBadge(e.badge),
        score: Math.floor(e.score || 0),
        wave: Math.max(1, Math.floor(e.wave || 1)),
        isMe: myUids.has(e.uid) || Boolean(e.isLocalSelf),
      }));
      return {
        mode: "local",
        configured: this.isConfigured(),
        entries: dedupeEntriesByName(rawEntries),
        error: this.lastError,
      };
    }

    async fetchDailyLeaderboard(dayKey) {
      const cleanDay = /^\d{4}-\d{2}-\d{2}$/.test(dayKey || "") ? dayKey : getTodayDayKey();

      if (this.isConfigured()) {
        const ok = await this.init();
        if (ok && this.cloudReady) {
          try {
            const { collection, query, where, limit, getDocs } = this.fsMod;
            // Single-field where() avoids composite index requirements — sort client-side!
            const q = query(
              collection(this.db, "leaderboard_daily"),
              where("dayKey", "==", cleanDay),
              limit(60)
            );
            const snap = await getDocs(q);
            const rawEntries = [];
            snap.forEach((docSnap) => {
              const d = docSnap.data();
              if (!d || typeof d.score !== "number") return;
              rawEntries.push({
                uid: docSnap.id,
                name: sanitizeName(d.name) || "SURVIVOR",
                badge: sanitizeBadge(d.badge),
                score: Math.floor(d.score),
                wave: Math.max(1, Math.floor(d.wave || 1)),
                isMe: docSnap.id === `${cleanDay}_${this.cloudUid}`,
              });
            });
            return { mode: "cloud", configured: true, dayKey: cleanDay, entries: dedupeEntriesByName(rawEntries), error: "" };
          } catch (err) {
            this.lastError = err && err.message ? err.message : "Could not load daily scores";
          }
        }
      }

      const list = loadLocalDailyBoard(cleanDay);
      const myUids = new Set([this.localUid, this.cloudUid].filter(Boolean));
      const rawEntries = list.map((e) => ({
        uid: e.uid,
        name: sanitizeName(e.name) || "SURVIVOR",
        badge: sanitizeBadge(e.badge),
        score: Math.floor(e.score || 0),
        wave: Math.max(1, Math.floor(e.wave || 1)),
        isMe: myUids.has(e.uid) || Boolean(e.isLocalSelf),
      }));
      return {
        mode: "local",
        configured: this.isConfigured(),
        dayKey: cleanDay,
        entries: dedupeEntriesByName(rawEntries),
        error: this.lastError,
      };
    }
  }

  window.LeaderboardService = LeaderboardService;
  window.sanitizePlayerName = sanitizeName;
  window.getTodayDayKey = getTodayDayKey;
})();
