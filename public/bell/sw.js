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
  if (/^https:\/\/script\.google\.com\//.test(e.notification.data)) e.waitUntil(openAt(e.notification.data));
});

/** 홈 화면 아이콘으로 쓰는 기기면 그 앱에서 방을 연다. Google 주소를 열면 아이폰이 위아래에 Safari 막대를 붙인다. */
async function openAt(url) {
  const box = await caches.open('maia');
  if (!await box.match('app')) return self.clients.openWindow(url);
  const room = new URL(url).searchParams.get('room') || '';
  await box.put('want', new Response(JSON.stringify({ room: room, at: Date.now() })));
  const here = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true }))[0];
  if (here) try { const shown = await here.focus(); (shown || here).postMessage('want'); return; } catch (x) { /* 앞으로 가져오지 못하면 새로 연다 */ }
  return self.clients.openWindow('./' + (room ? '?room=' + encodeURIComponent(room) : ''));
}
