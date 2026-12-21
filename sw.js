// Dead Highway Offline Service Worker (PWA)
// Precaches all core game code, styles, icons, and Option C sprites so the game
// plays 100% offline from the iPhone Home Screen, while auto-updating when online.

const CACHE_NAME = "dead-highway-v28";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./firebase-config.js",
  "./leaderboard.js",
  "./audio.js",
  "./game.js",
  "./manifest.json",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./sprites/soldier_pistol.png",
  "./sprites/soldier_shotgun.png",
  "./sprites/soldier_rifle.png",
  "./sprites/soldier_minigun.png",
  "./sprites/zombie_shambler.png",
  "./sprites/zombie_runner.png",
  "./sprites/zombie_hazmat.png",
  "./sprites/zombie_brute.png",
  "./sprites/zombie_boss.png",
];

// Normalize URLs by stripping cache-busting query params (?v=...) for stable offline matches
function stripSearch(url) {
  const u = new URL(url, self.location.origin);
  u.search = "";
  return u.href;
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isAssetImage =
    url.pathname.includes("/sprites/") || url.pathname.includes("/icons/");

  if (isAssetImage) {
    // Cache-first for sprites & icons (instant offline rendering)
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(stripSearch(req.url), copy));
          }
          return res;
        });
      })
    );
    return;
  }

  // Network-first with offline cache fallback for HTML, JS, CSS, and manifest
  // Ensures phones automatically receive updates when online, and still launch seamlessly offline!
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(stripSearch(req.url), copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(req, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          if (req.mode === "navigate") {
            return caches.match("./index.html", { ignoreSearch: true });
          }
          return new Response("Offline", { status: 503 });
        })
      )
  );
});
