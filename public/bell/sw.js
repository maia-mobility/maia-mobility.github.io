// 알림을 받아 띄우고, 누르면 그 방을 연다.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let say = {};
  try { say = e.data.json(); } catch (x) { /* 읽을 수 없어도 하나는 띄워야 브라우저가 알림을 끊지 않는다 */ }
  e.waitUntil(self.registration.showNotification(say.t || 'MAIA Lab', { body: say.b || '새 메시지가 왔어요', icon: 'icon.png', badge: 'badge.png', tag: say.g || 'maia', renotify: true, data: say.u || '' }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  if (/^https:\/\/script\.google\.com\//.test(e.notification.data)) e.waitUntil(self.clients.openWindow(e.notification.data));
});
