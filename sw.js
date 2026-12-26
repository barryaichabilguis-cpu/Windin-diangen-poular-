/* Cache hors-ligne minimal : réseau d'abord (contenu frais), cache en secours (hors-ligne). */
var CACHE = 'jangirde-v14';
var PAGES = [
  './', 'index.html', 'style.css', 'guide.html', 'clavier.html', 'coran.html',
  'labo4.html',
  'fonts/ScheherazadeNew-Regular.woff2',
  'fonts/ScheherazadeNew-Bold.woff2',
  'terminologie.html',
  'edit.js',
  'lecons/lecon-01.html',
  'lecons/lecon-03.html',
  'lecons/lecon-04.html',
  'lecons/lecon-05.html',
  'lecons/lecon-06.html',
  'lecons/lecon-07.html',
  'lecons/lecon-08.html',
  'lecons/lecon-09.html',
  'lecons/lecon-10.html',
  'lecons/lecon-11.html',
  'lecons/lecon-12.html',
  'lecons/lecon-13.html',
  'lecons/lecon-14.html',
  'lecons/lecon-15.html',
  'lecons/lecon-16.html',
  'lecons/lecon-17.html',
  'lecons/lecon-18.html',
  'lecons/lecon-19.html',
  'lecons/lecon-20.html',
  'lecons/lecon-21.html',
  'lecons/lecon-22.html',
  'lecons/lecon-23.html',
  'lecons/lecon-24.html',
  'lecons/lecon-25.html',
  'lecons/lecon-26.html',
  'lecons/lecon-27.html',
  'lecons/lecon-28.html',
  'lecons/lecon-29.html',
  'lecons/lecon-30.html',
  'lecons/lecon-31.html',
  'lecons/lecon-32.html',
  'lecons/lecon-33.html',
  'lecons/lecon-34.html',
  'lecons/lecon-35.html',
  'lecons/lecon-36.html',
  'lecons/lecon-37.html',
  'lecons/lecon-38.html',
  'lecons/lecon-39.html',
  'lecons/lecon-40.html',
  'lecons/lecon-41.html'
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(PAGES); }));
  self.skipWaiting();
});
self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      return res;
    }).catch(function () {
      return caches.match(e.request).then(function (hit) {
        return hit || caches.match('./');
      });
    })
  );
});
