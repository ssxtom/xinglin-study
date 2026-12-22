/* Bump CACHE_VERSION whenever any shipped file changes. */
const CACHE_VERSION = "pages-v2.2.0";
const CACHE_PREFIX = "xl-pages-";
const CACHE_NAME = CACHE_PREFIX + CACHE_VERSION;
const BASE = new URL("./", self.location.href);
const INDEX = BASE.href;
const INDEX_FILE = new URL("index.html", BASE).href;
const SPEECH = new URL("speech-v1.bin", BASE).href;
const SHELL_FILES = [
  "./",
  "app.css",
  "mobile.css",
  "enhancements.css",
  "qrcode.js",
  "unlock.js",
  "desk.js",
  "sync.js","journal.js","recall.js","feedback.js","cloud.js","recall.css",
  "app.webmanifest",
  "favicon.svg",
  "apple-touch-icon.png",
  "icon-192.png",
  "icon-512.png",
  "library-v3.bin",
];
const SHELL_URLS = SHELL_FILES.map((file) => new URL(file, BASE).href);
const SHELL_SET = new Set(SHELL_URLS);

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await Promise.all(
        SHELL_URLS.map(async (url) => {
          let response;
          for(let i=0;i<3;i++){
            try{response=await fetch(new Request(url,{cache:"reload"}));if(response.ok)break}catch(err){if(i===2)throw err}
            await new Promise(r=>setTimeout(r,500*(i+1)))
          }
          if (!response.ok) {
            throw new Error("Precache failed: " + url + " (" + response.status + ")");
          }
          await cache.put(url, response.clone());
        }),
      );

    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys()) {
        if (name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME) {
          await caches.delete(name);
        }
      }
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("message", (event) => {
  if (event.data === "SKIP_WAITING") self.skipWaiting();
});

function canonicalURL(url) {
  const clean = url.origin + url.pathname;
  return clean === INDEX_FILE ? INDEX : clean;
}

function inScope(url) {
  return (
    url.origin === self.location.origin &&
    url.href.startsWith(BASE.href)
  );
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  const key = canonicalURL(new URL(request.url));
  const cached = await cache.match(key);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok && response.status === 200) {
    await cache.put(key, response.clone()).catch(() => {});
  }
  return response;
}

async function navigation(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(INDEX);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) await cache.put(INDEX, response.clone()).catch(() => {});
  return response;
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (
    request.method !== "GET" ||
    !inScope(url) ||
    !["http:", "https:"].includes(url.protocol)
  ) {
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(
      navigation(request).catch(async () => {
        const cache = await caches.open(CACHE_NAME);
        return (await cache.match(INDEX)) || Response.error();
      }),
    );
    return;
  }

  if (canonicalURL(url) === SPEECH) {
    event.respondWith(
      cacheFirst(request).catch(
        () =>
          new Response("", {
            status: 503,
            statusText: "Audio unavailable offline",
          }),
      ),
    );
    return;
  }

  if (SHELL_SET.has(canonicalURL(url)) || url.pathname.endsWith(".bin")) {
    event.respondWith(
      cacheFirst(request).catch(async () => {
        const cache = await caches.open(CACHE_NAME);
        return (await cache.match(canonicalURL(url))) || Response.error();
      }),
    );
  }
});
