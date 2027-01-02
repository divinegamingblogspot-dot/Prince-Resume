/* marketerr service worker: makes visited pages open offline. Bump VERSION to clear old caches (mk-v2: Dec 21 2026 release - Helix, merged pages, Nova). */
var VERSION='mk-v100', RUNTIME = VERSION + '-run', PRE = VERSION + '-pre', MAX = 90;
var PRECACHE = ['/offline.html', '/favicon.svg', '/images/icons/icon-192.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(PRE).then(function (c) { return c.addAll(PRECACHE); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) {
  /* let the browser ask for the page while this worker is still waking up */
  if (self.registration.navigationPreload) e.waitUntil(self.registration.navigationPreload.enable().catch(function () {}));
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== 'mk-games' && k.indexOf(VERSION) !== 0; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
/* phone alerts for the owner (Admin > Account). The push itself carries no text. */
self.addEventListener('push', function (e) { e.waitUntil(self.registration.showNotification('New enquiry', { body: 'Someone wrote to you. Tap to open your leads.', icon: '/images/icons/icon-192.png', badge: '/images/icons/icon-192.png', tag: 'lead', renotify: true, data: '/admin' })); });
self.addEventListener('notificationclick', function (e) { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (l) { for (var i = 0; i < l.length; i++) if (/\/admin/.test(l[i].url)) return l[i].focus(); return self.clients.openWindow('/admin'); })); });
function trim(cache) { return cache.keys().then(function (ks) { if (ks.length > MAX) return cache.delete(ks[0]).then(function () { return trim(cache); }); }); }
function skip(u) { return u.origin !== location.origin || /^\/(admin|portal|sw\.js|games\/([\w-]+\/)*(build|version)\.json)|\.apk$/.test(u.pathname) || u.search.indexOf('t=') > -1 && /portal/.test(u.pathname); }
self.addEventListener('fetch', function (e) {
  var req = e.request; if (req.method !== 'GET') return;
  var url = new URL(req.url); if (skip(url)) return;
  if (req.mode === 'navigate') {
    e.respondWith(Promise.resolve(e.preloadResponse).catch(function () {}).then(function (early) { return early || fetch(req); }).then(function (res) {
      if (res.ok) { var copy = res.clone(); caches.open(RUNTIME).then(function (c) { c.put(req, copy).then(function () { trim(c); }); }); }
      return res;
    }).catch(function () { return caches.match(req, { ignoreSearch: true }).then(function (m) { return m || caches.match('/offline.html'); }); }));
    return;
  }
  /* the game's code and styles: the newest copy first, the saved one only when offline */
  if (/^\/games\/.*\.(css|js)$/.test(url.pathname)) {
    e.respondWith(caches.open(RUNTIME).then(function (c) { return fetch(req).then(function (res) { if (res.ok) c.put(req, res.clone()); return res; }).catch(function () { return c.match(req, { ignoreSearch: true }); }); }));
    return;
  }
  if (/\.(css|js|woff2|svg|png|jpg|jpeg|webp|json|bin)$/.test(url.pathname)) {
    e.respondWith(caches.open(RUNTIME).then(function (c) {
      return c.match(req).then(function (hit) {
        var net = fetch(req).then(function (res) { if (res.ok) { c.put(req, res.clone()).then(function () { trim(c); }); } return res; }).catch(function () { return hit; });
        return hit || net;
      });
    }));
  }
});
