self.addEventListener('push',e=>e.waitUntil(
  self.registration.showNotification('Just us',{body:e.data&&e.data.text()==='call'?'Incoming call':'New message',icon:'icon.png'})));
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window'}).then(w=>w.length?w[0].focus():clients.openWindow('./')));
});
