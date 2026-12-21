const CACHE = "hemocount-v2.3-beta5-20261221-voice-guard-sre-ref1-HEMO_BUILD_ID-" + self.registration.scope;
const ASSETS = ["./","./index.html","./mobile-shell.js","./count-voice.js","./app.js","./sre-patterns.js","./sre-engine.js","./sre-ui.js","./sre.css","./counter-core.js","./counter-workspace.css","./calculators.js","./manual-count.js","./field-counter.js","./atlas-reference.js","./visual-report.js","./cloud.js","./auth-config.js","./auth.css","./updates.js","./manifest.json","./assets/logo.png","./assets/icon-192.png","./assets/icon-512.png","./assets/maskable-512.png","./assets/apple-touch-icon.png","./assets/favicon.png"];
const urls = new Set(ASSETS.map(path => new URL(path,self.registration.scope).href));
self.addEventListener("install",event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS.map(path => new Request(path,{cache:"reload"}))))));
self.addEventListener("activate",event => event.waitUntil(self.clients.claim()));
self.addEventListener("message",event => { if (event.data?.type === "ACTIVATE_UPDATE") self.skipWaiting(); });
self.addEventListener("fetch",event => {
  const req=event.request;
  if (req.method!=="GET" || !urls.has(req.url) || req.headers.has("Authorization")) return;
  // Each activated version uses its complete cached shell. Never cache API responses.
  event.respondWith(caches.open(CACHE).then(async cache => (await cache.match(req)) || fetch(req)));
});
