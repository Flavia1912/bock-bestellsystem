// Bäcker Bock Bestellsystem – Service Worker
// Wird nur für System-Benachrichtigungen gebraucht (Android zeigt Benachrichtigungen nur über einen Service Worker).
// Kein Caching: die App lädt weiterhin immer frisch vom Server.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

// Tipp auf die Benachrichtigung → App in den Vordergrund holen (oder öffnen)
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      for (const c of list) { if ('focus' in c) return c.focus(); }
      if (self.clients.openWindow) return self.clients.openWindow('./');
    })
  );
});
