var CACHE_NAME = 'zahlenzauber-v13';
var ASSETS = [
    './',
    './index.html',
    './impressum.html',
    './styles.css',
    './app.js',
    './vendor/qrcode.js',
    './manifest.json',
    './icons/icon-192.png',
    './icons/icon-512.png',
    './icons/maskable-512.png',
    './icons/apple-touch-icon.png'
];

self.addEventListener('message', function (event) {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});

self.addEventListener('install', function (event) {
    event.waitUntil(
        caches.open(CACHE_NAME).then(function (cache) {
            return cache.addAll(ASSETS);
        }).then(function () {
            return self.skipWaiting();
        })
    );
});

self.addEventListener('activate', function (event) {
    event.waitUntil(
        caches.keys().then(function (keys) {
            var isUpdate = keys.some(function (key) {
                return key !== CACHE_NAME;
            });
            return Promise.all(keys.map(function (key) {
                if (key !== CACHE_NAME) return caches.delete(key);
                return null;
            })).then(function () {
                return self.clients.claim();
            }).then(function () {
                if (!isUpdate) return null;
                return self.clients.matchAll({ type: 'window' }).then(function (clients) {
                    clients.forEach(function (client) {
                        try {
                            if (client.navigate) client.navigate(client.url);
                        } catch (e) { /* ignore */ }
                    });
                });
            });
        })
    );
});

self.addEventListener('fetch', function (event) {
    var request = event.request;
    if (request.method !== 'GET') return;
    var url = new URL(request.url);
    if (url.origin !== self.location.origin) return;

    event.respondWith(
        caches.match(request).then(function (cached) {
            if (cached) return cached;
            return fetch(request).then(function (response) {
                if (response && response.status === 200) {
                    var copy = response.clone();
                    caches.open(CACHE_NAME).then(function (cache) {
                        cache.put(request, copy);
                    });
                }
                return response;
            }).catch(function () {
                if (request.mode === 'navigate') return caches.match('./index.html');
                return new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } });
            });
        })
    );
});
