const CACHE_NAME = 'wird-shell-v25';
const APP_SHELL = ['./', './index.html', './feedback.html', './contact.html', './qibla.html', './online.js', './notify.js', './ui.js', './hifz-plan.html', './wird.2027_qr.webp', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(request).then(response => {
    if (response && response.ok) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
    }
    return response;
  }).catch(() => caches.match(request).then(cached => cached || caches.match('./index.html'))));
});

self.addEventListener('push', event => { let data = {}; try { data = event.data ? event.data.json() : {}; } catch(e) {} event.waitUntil(self.registration.showNotification(data.title || 'حان وقت الصلاة', { body: data.body || 'حان الآن وقت الصلاة', icon: './icon-192.png', badge: './icon-192.png', tag: data.tag || 'wird-prayer' })); });

// فتح التطبيق عند الضغط على الإشعار
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.matchAll({type:'window'}).then(list => list.length ? list[0].focus() : clients.openWindow('./index.html')));
});
