const V="ikr-skiline-9b3e13e0",F=["./", "index.html", "model_full.js", "vision_bundle.mjs", "wasm/vision_wasm_internal.js", "wasm/vision_wasm_internal.wasm", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-mask.png"];
addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))));skipWaiting()});
addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("ikr-skiline-")&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
addEventListener("fetch",e=>{if(e.request.method!=="GET"||!e.request.url.startsWith(registration.scope))return;
  if(e.request.mode==="navigate"){ // 화면은 인터넷에서 새 판 먼저, 4초 안에 안 오면 저장해 둔 것(스키장용)
    e.respondWith((async()=>{const net=fetch(e.request.url,{cache:"no-cache"}),old=async()=>(await caches.open(V)).match("./"); try{const x=await Promise.race([net,new Promise(r=>setTimeout(r,4000,null))]);if(x&&x.ok)return x}catch(_){} return await old()||net})());return}
  e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
