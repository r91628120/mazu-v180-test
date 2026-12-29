const CACHE = "mazu-v180-testsite-v2";
const BUILD_VERSION = "1.8.0-testsite.2";
const CORE_HASHES = {"./index.html":"bf8e70cd0073ff9642b0fc6aac72c1dd8ef4d894a244371fe7c4e4a90e44ca20","./update-manager.js":"fb0914ac14547ade24ae088c2ffb20bddc2cce2b60ed1b102b7ab83b52a89d7f","./pilgrimage.js":"d38b3c355093037e8d012c62bbe935572c4aa113f1169ad9c4e49e525b4c0038","./journey.css":"a5cde03f87dcba7a1b94e9ed195fbc1c209f0beb3abc125b74596fce08865ed2","./pilgrimage-assistant.js":"a3b8ee6f29de1295bcb36ec8dc83e1c9c9f16ec0c5984d5f58c08a7c8fc23968","./journey-store.js":"5955a7f5eb5760a7e4dcb6c167f6eb2d576e60c515800464323fbc0081709a92","./journey-ui.js":"47319c750e120427e9b2037c836b1df72b8362fc379c0b051c1623a0ebf27a2e","./pilgrimage-story.js":"19492db19df5a8376ff2392eb7e172dbf527b9952c15837cc9ffb08a69f7c8ad","./annual-archive-policy.js":"87d40b0685d6b25a15546b57b853818175954a7ddb470b593ce51b0b3e7472d3","./annual-archive-store.js":"439b87af7abf8a516376808152982e726322b75abb8ce96343cdf26e7df6410b","./annual-archive-lifecycle.js":"44be2c71a3a1307b4be1742a9267749a775181d67bbb0f170d33b9f9b2361f84","./annual-backup-codec.js":"ad0f5fa0fcbee6b635d8210f14a7e57941aa39b7288c57f36092b2e7701c8bb5","./annual-encounter.js":"09a7458d5df7b6079caa107462ed97774f449e2cd42800833db60a97c7c0f987","./annual-encounter.css":"ae44973b743979c91e45000999b3af1296e0d7c2ef71b0a3e6aa748afe7b6c8a","./passport.js":"e7113905c2cf245b7e0567f49a78f5dbf3eb547fa0de341d722f04eba6aa46f1","./pilgrimage-story.css":"369be66677eed5fd42e00903f6bb3e3c55509fbbef34b99c310b4960a1d49801"};
const ASSETS = [
  "./",
  "./index.html",
  "./annual-archive-policy.js",
  "./annual-backup-codec.js",
  "./annual-archive-store.js",
  "./annual-archive-lifecycle.js",
  "./journey-store.js",
  "./journey-ui.js",
  "./journey.css",
  "./backup.css",
  "./experience.css",
  "./experience.js",
  "./pilgrimage-story.css",
  "./pilgrimage-story.js",
  "./annual-encounter.css",
  "./annual-encounter.js",
  "./assets/pilgrimage-story/pilgrimage-story-template.webp",
  "./assets/pilgrimage-story/encounter-stamp-locked.webp",
  "./assets/pilgrimage-story/encounter-stamp-frame.webp",
  "./pilgrimage.js",
  "./update-manager.js",
  "./passport.js",
  "./passport.css",
  "./passport-cover.css",
  "./passport-cover-image.css",
  "./version.json",
  "./temple_data.json",
  "./temple_culture.json",
  "./gps-state-machine.js",
  "./gps-coordinator.js",
  "./pilgrimage-trend-engine.js",
  "./wake-lock-manager.js",
  "./readiness-status.js",
  "./qr-code.js",
  "./audio-player.js",
  "./audio/manifest.json",
  "./audio/01-peace-bell.mp3",
  "./audio/02-mazu-blessing.mp3",
  "./audio/03-culture-walk.mp3",
  "./audio/04-happy-trip.mp3",
  "./audio/05-wind-chimes.mp3",
  "./audio/06-clear-alert.mp3",
  "./culture-guide.js",
  "./research-survey.js",
  "./share.js",
  "./achievement-engine.js",
  "./achievement-ui.js",
  "./achievement-share.js",
  "./assets/achievements/achievement_07.webp",
  "./assets/achievements/achievement_21.webp",
  "./assets/achievements/achievement_35.webp",
  "./pilgrimage-assistant.js",
  "./pilgrimage-assistant.css",
  "./smart-install.js",
  "./manifest.webmanifest",
  "./icons/mazu-q-192.png",
  "./icons/mazu-q-512.png",
  "./icons/mazu-external-192.png",
  "./icons/mazu-external-512.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/mazu-maskable-192.png",
  "./icons/mazu-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon.ico",
  "./icons/favicon-96.png",
  "./icons/favicon-192.png",
  "./assets/nav-memorial-stamp.svg",
  "./assets/nav-compass-color.svg",
  "./images/flag.jpg",
  "./images/install-guide-iphone.webp",
  "./images/install-guide-android.svg",
  "./images/passport-cover-mazu-q.webp",
  "./images/pilgrimage-journey.webp",
  "./images/home-hero-approved.webp",
  "./images/experience/experience-stamp-approved.webp",
  "./images/experience/experience-walk.webp",
  "./images/experience/experience-photo.webp",
  "./images/experience/experience-temple.webp",
  "./images/stamps/placeholder.svg",
  "./images/stamps/stamp-manifest.json",
  "./images/stamps/temple_01.webp",
  "./images/stamps/temple_02.webp",
  "./images/stamps/temple_03.webp",
  "./images/stamps/temple_04.webp",
  "./images/stamps/temple_05.webp",
  "./images/stamps/temple_06.webp",
  "./images/stamps/temple_07.webp",
  "./images/stamps/temple_08.webp",
  "./images/stamps/temple_09.webp",
  "./images/stamps/temple_10.webp",
  "./images/stamps/temple_11.webp",
  "./images/stamps/temple_12.webp",
  "./images/stamps/temple_13.webp",
  "./images/stamps/temple_14.webp",
  "./images/stamps/temple_15.webp",
  "./images/stamps/temple_16.webp",
  "./images/stamps/temple_17.webp",
  "./images/stamps/temple_18.webp",
  "./images/stamps/temple_19.webp",
  "./images/stamps/temple_20.webp",
  "./images/stamps/temple_21.webp",
  "./images/stamps/temple_22.webp",
  "./images/stamps/temple_23.webp",
  "./images/stamps/temple_24.webp",
  "./images/stamps/temple_25.webp",
  "./images/stamps/temple_26.webp",
  "./images/stamps/temple_27.webp",
  "./images/stamps/temple_28.webp",
  "./images/stamps/temple_29.webp",
  "./images/stamps/temple_30.webp",
  "./images/stamps/temple_31.webp",
  "./images/stamps/temple_32.webp",
  "./images/stamps/temple_33.webp",
  "./images/stamps/temple_34.webp",
  "./images/stamps/temple_35.webp",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "GET_VERSION") {
    event.waitUntil((async () => {
      const cache = await caches.open(CACHE);
      const complete = (await Promise.all(Object.entries(CORE_HASHES).map(async ([path, expected]) => {
        const response = await cache.match(path);
        if (!response) return false;
        const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode((await response.text()).replace(/\r\n/g, "\n")));
        const actual = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
        return actual === expected;
      }))).every(Boolean);
      event.ports[0]?.postMessage({ version: BUILD_VERSION, cache: CACHE, coreComplete: complete });
    })());
  }
  if (event.data?.type === "SKIP_WAITING") {
    event.waitUntil((async () => {
      const clients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
      // Never activate over another open page: it may contain unsaved work.
      if (clients.length > 1) {
        event.ports[0]?.postMessage({ accepted: false, reason: "multiple-windows" });
        return;
      }
      event.ports[0]?.postMessage({ accepted: true });
      await self.skipWaiting();
    })());
  }
});

self.addEventListener("activate", (event) => {
  // Retain previous caches for pages still running older code and safe recovery.
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  if (
    event.request.method !== "GET" ||
    new URL(event.request.url).origin !== self.location.origin
  )
    return;
  if (new URL(event.request.url).pathname.endsWith("/version.json")) return;
  if (event.request.mode === "navigate") {
    event.respondWith(
      caches.open(CACHE)
        .then((cache) => cache.match("./index.html"))
        .then((cached) => cached || caches.open(CACHE).then((cache) => cache.match("./")))
        .then((cached) => cached || fetch(event.request)),
    );
    return;
  }
  event.respondWith(
    caches.open(CACHE)
      .then((cache) => cache.match(event.request))
      .then((cached) => cached || fetch(event.request)),
  );
});
