self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){var r=e.request;
  if(r.mode!=='navigate'||!/\/quest_[^\/]*\.html$/.test(new URL(r.url).pathname))return;
  e.respondWith(fetch(r).then(function(res){var h=new Headers(res.headers);
    h.set('Cross-Origin-Opener-Policy','same-origin');h.set('Cross-Origin-Embedder-Policy','credentialless');
    return new Response(res.body,{status:res.status,statusText:res.statusText,headers:h})}))});
