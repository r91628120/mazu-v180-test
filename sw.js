const CACHE = "mazu-v190-testsite-v1";
const BUILD_VERSION = "1.9.0-testsite.1";
const CORE_HASHES = {"./fixed-asset-codec.js":"e87967898818bb688bdf3b2e51d7405ed04d5382d164f795e70e88e27dd5bc45","./index.html":"06b9ed687325c6001fb99038bf179a07c63f420af7a5411cd130bc8ccb4a74b3","./update-manager.js":"f8494fa9b9212ccf17d24cc7eefcb5c2b0d2cf8af82b4c67a78c8f3b661f064d","./pilgrimage.js":"60421d8b47e2afca233d7013aba0568204739322d70a72e10f9babca693bc8bd","./journey.css":"a5cde03f87dcba7a1b94e9ed195fbc1c209f0beb3abc125b74596fce08865ed2","./pilgrimage-assistant.js":"61aa14f37e94f900d52643208e244b5a6d250ca5734eeac437f7a0b0d5bb0d4e","./journey-store.js":"867d32af85d7ebd407c86ee6db3857279c0a856bfc080e2a182ca03659247f02","./journey-ui.js":"c0e6320d08230c2b5292e521b9c53bab4b88de5f892ecee20a41ba96c4814c3d","./pilgrimage-story.js":"635bf0ac56db8aba3aed6c8e252dbba0fede9050350a87860972cca5ff6b42ff","./annual-archive-policy.js":"9d9ec73f393af19b600dc522bd97268330cff8d1c89b3970e94567dedef11520","./annual-archive-store.js":"09046068c7ceb968f9303585b26840b62e3c0ca8a9a648363a9b3fc89bcb3a3c","./annual-archive-lifecycle.js":"a3ef23c64f5dc4a41f21fecd1f28637e730335b78c99c139da5590a0a8b8fdc6","./annual-backup-codec.js":"dff7492e4dc05df8050cc96f71cf81365cff597b1ebfc1293bb1d2f9db1ddc67","./annual-encounter.js":"ac43bd8ef55f3c9c3112537211a02d4b5e3b77f13eb0a17d80cd16cbb083e680","./annual-encounter.css":"b2abc83e10a5157e591b5863ce1e58772427ff23ac6121a1dfb142459823d3ff","./passport.js":"239265f4543f22802d25e13747e19bc491355ee4e08bf5aa509c6cea7e13b559","./pilgrimage-story.css":"b9c7ecfeaf31d20b2fdb2bb0df067af08638a31fceef9dbd15d82164f3d0d654","./audio-player.js":"bf4deb2ad7849076bd6652fcb4eb44bf735e0effefc41f219647824a96ef2bab","./smart-install.js":"0a5858041773dcaa98fa4a563d062da7215121bc2bed344a3604cb675b745025","./annual-album.js":"87e2a4f72c099a64bca7a40a9d12e078fc029ee40071e01019448cf37ba55706","./annual-album.css":"409a277a082e640f2b522d3ef59e26e8bada0b00936f08d0e5130a1024b794ef","./annual-album-pdf.js":"c965508a1a3a6b2df4046ecd8894e8bb5d5409af40079b1d0a83504a9f82083d","./vendor/jspdf.umd.min.js":"0e2ca540064bc064b338700e82e1507772297a5ebf66bb85b83d7890abfa5131","./pilgrimage-light-map.html":"2f1fb3d642043f1881f5fd252adc3a5a5ec3ddb43371e7ad87eb5965339638bd","./pilgrimage-light-map.js":"03ad22b92e4db376ad808b8db989fa783fcd469c7df38bf7fd2d62b2bbef6d69","./pilgrimage-light-map.css":"c4cb3119f2b81529b32609c94c56bee501a5cc1a3cd292a9cf920e9f974119c1","./experience.js":"a8c72e3912f1c312a4f8791e88ce5676bede67333aeb5a610b7c092bb1515988","./research-survey.js":"4a5fdfdb5d79f20c877f525b6fd65a6912abb680a430c1d51c34f6474dfd81f2","./achievement-ui.js":"4882b5e82b736b5b3518aa4d9079299bb5ec7a736f90e18298f6d70b7f920185"};
const ASSETS = [
  "./assets/annual-pilgrimage-story-page-background.webp",
  "./assets/annual-pilgrimage-story-cover.webp",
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
  for (const [path, expected] of Object.entries({"./assets/annual-pilgrimage-story-page-background.webp":"8e7dd2cb5cc077e4502375453959430757fb92f0101fae11239da6cd56e0bfe4","./assets/annual-pilgrimage-story-cover.webp":"9cbe0e8baff7ee4571172d22a9b3c992267c244f533c77df4d8d6b94f502fdee","./assets/pilgrimage-story/encounter-stamp-frame-cute.webp":"e529698d33a6d0074cdb4c3caf21f60abd629a85a935a2c8d2c2b0db1a716fdc"})) {
    const response = await cache.match(path);
    if (!response) return false;
    const bytes = await crypto.subtle.digest("SHA-256", await response.arrayBuffer());
    if (Array.from(new Uint8Array(bytes), b=>b.toString(16).padStart(2,"0")).join("") !== expected) return false;
  }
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
