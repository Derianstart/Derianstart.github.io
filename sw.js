self.addEventListener('push',e=>e.waitUntil(self.registration.showNotification('Derian reminder',{body:'Half of an order’s time has passed. Open Derian to send or ask for an update.',icon:'derian-logo.png'})));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow('market.html'))});
