/* JBHAS push-sw.js — resevwa notifikasyon push. Li mache apa de sw.js ou a (scope diferan). */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));

self.addEventListener('push',e=>{
  let d={};
  try{d=e.data.json()}catch{d={title:'JBHAS',body:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.title||'JBHAS',{
    body:d.body||'',
    icon:'./icon-192.png',
    badge:'./icon-192.png',
    tag:d.tag||'jbhas',
    renotify:true,
    vibrate:[80,40,80],
    data:{url:d.url||''}
  }));
});

self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const root=new URL('../',self.registration.scope).href;
  e.waitUntil((async()=>{
    const all=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const c=all.find(x=>x.url.startsWith(root));
    if(c)return c.focus();
    return self.clients.openWindow(root);
  })());
});
