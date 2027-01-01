const CACHE = "mazu-v187-testsite-v1";
const BUILD_VERSION = "1.8.7-testsite.1";
const CORE_HASHES = {"./fixed-asset-codec.js":"e87967898818bb688bdf3b2e51d7405ed04d5382d164f795e70e88e27dd5bc45","./index.html":"bf6e62ea86a59c6f972c9cae313593a647e378549295c5a95dd881631314b368","./update-manager.js":"cb2c9918c111f810b7b725a250ded359a05c8d5d944cfb229b9d8d1448d77706","./pilgrimage.js":"60421d8b47e2afca233d7013aba0568204739322d70a72e10f9babca693bc8bd","./journey.css":"a5cde03f87dcba7a1b94e9ed195fbc1c209f0beb3abc125b74596fce08865ed2","./pilgrimage-assistant.js":"61aa14f37e94f900d52643208e244b5a6d250ca5734eeac437f7a0b0d5bb0d4e","./journey-store.js":"c613a0a842c6409b76fffe43951be0d11cfea9dc0ffbb635ea07406d17d53ab8","./journey-ui.js":"d5b457cfab88999d8dd81d7323dc67c16f2641d877bd321420a94eec4fd9785c","./pilgrimage-story.js":"635bf0ac56db8aba3aed6c8e252dbba0fede9050350a87860972cca5ff6b42ff","./annual-archive-policy.js":"9d9ec73f393af19b600dc522bd97268330cff8d1c89b3970e94567dedef11520","./annual-archive-store.js":"32b4a7629892ae3f1caa8e52a50d2bbea1568dcbee2985b090e9f73bdb834077","./annual-archive-lifecycle.js":"a3ef23c64f5dc4a41f21fecd1f28637e730335b78c99c139da5590a0a8b8fdc6","./annual-backup-codec.js":"dff7492e4dc05df8050cc96f71cf81365cff597b1ebfc1293bb1d2f9db1ddc67","./annual-encounter.js":"aeb768f6891fe399e956c6f56738808597232177e8ff2d479d3b614ee43be74d","./annual-encounter.css":"b2abc83e10a5157e591b5863ce1e58772427ff23ac6121a1dfb142459823d3ff","./passport.js":"239265f4543f22802d25e13747e19bc491355ee4e08bf5aa509c6cea7e13b559","./pilgrimage-story.css":"b9c7ecfeaf31d20b2fdb2bb0df067af08638a31fceef9dbd15d82164f3d0d654","./audio-player.js":"bf4deb2ad7849076bd6652fcb4eb44bf735e0effefc41f219647824a96ef2bab","./smart-install.js":"0a5858041773dcaa98fa4a563d062da7215121bc2bed344a3604cb675b745025","./annual-album.js":"9d5312e44e3c5e49595e6a0fb0fa17355b52881f2d1f968fcae65c56714b5db0","./annual-album.css":"c26bfbfdd1f3e91f7181fae26a1c8fd10c9d1a9ba609f70a3abe4db36c99d0c2","./annual-album-pdf.js":"6c75778542b52efecce4d1c4fdf47290876df2079e41147a9131dbe0f6942af4","./vendor/jspdf.umd.min.js":"0e2ca540064bc064b338700e82e1507772297a5ebf66bb85b83d7890abfa5131","./pilgrimage-light-map.html":"2f1fb3d642043f1881f5fd252adc3a5a5ec3ddb43371e7ad87eb5965339638bd","./pilgrimage-light-map.js":"03ad22b92e4db376ad808b8db989fa783fcd469c7df38bf7fd2d62b2bbef6d69","./pilgrimage-light-map.css":"c4cb3119f2b81529b32609c94c56bee501a5cc1a3cd292a9cf920e9f974119c1","./experience.js":"a8c72e3912f1c312a4f8791e88ce5676bede67333aeb5a610b7c092bb1515988","./research-survey.js":"4a5fdfdb5d79f20c877f525b6fd65a6912abb680a430c1d51c34f6474dfd81f2","./achievement-ui.js":"4882b5e82b736b5b3518aa4d9079299bb5ec7a736f90e18298f6d70b7f920185"};
const ASSETS = [
  "./assets/pilgrimage-story/encounter-stamp-frame-cute.webp",
  "./pilgrimage-light-map.html",
  "./pilgrimage-light-map.js",
  "./pilgrimage-light-map.css",
  "./assets/pilgrimage-light-map.webp",
  "./assets/pilgrimage-light-map-positions.json",
  "./annual-album-pdf.js",
  "./vendor/jspdf.umd.min.js",
  "./assets/annual-pilgrimage-cover.webp",
  "./annual-album.js",
  "./annual-album.css",
  "./",
  "./index.html",
  "./annual-archive-policy.js",
  "./annual-backup-codec.js",
  "./fixed-asset-codec.js",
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

async function hasCompleteCore(cache) {
  const frame = await cache.match("./assets/pilgrimage-story/encounter-stamp-frame-cute.webp");
  if (!frame) return false;
  const bytes = await crypto.subtle.digest("SHA-256", await frame.arrayBuffer());
  if (Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, "0")).join("") !== "e529698d33a6d0074cdb4c3caf21f60abd629a85a935a2c8d2c2b0db1a716fdc") return false;
  return (await Promise.all(Object.entries(CORE_HASHES).map(async ([path, expected]) => {
    const response = await cache.match(path);
    if (!response) return false;
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode((await response.text()).replace(/\r\n/g, "\n")));
    const actual = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
    return actual === expected;
  }))).every(Boolean);
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(ASSETS);
    // Natural activation must verify the same core files as a prompted update.
    if (!(await hasCompleteCore(cache))) throw new Error("Incomplete service worker core");
  })());
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "GET_VERSION") {
    event.waitUntil((async () => {
      const cache = await caches.open(CACHE);
      const complete = await hasCompleteCore(cache);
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
    if (new URL(event.request.url).pathname.endsWith("/pilgrimage-light-map.html")) {
      event.respondWith(caches.open(CACHE).then(cache => cache.match("./pilgrimage-light-map.html")).then(cached => cached || fetch(event.request)));
      return;
    }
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
