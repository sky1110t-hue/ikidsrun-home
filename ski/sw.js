const V="ikr-skiline-c615f94b",F=["./", "index.html", "model_full.js", "vision_bundle.mjs", "wasm/vision_wasm_internal.js", "wasm/vision_wasm_internal.wasm", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-mask.png"];
addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))));skipWaiting()});
addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("ikr-skiline-")&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
addEventListener("fetch",e=>{if(e.request.method!=="GET"||!e.request.url.startsWith(registration.scope))return;e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
