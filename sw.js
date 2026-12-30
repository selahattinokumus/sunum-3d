const K=new URL('uyg/',self.registration.scope).href,TA=self.registration.scope;
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
let key,L,zaman=0;
const oku=()=>new Promise((r,x)=>{const q=indexedDB.open('kilit',1);q.onupgradeneeded=()=>q.result.createObjectStore('k');q.onerror=()=>x(q.error);q.onsuccess=()=>{const g=q.result.transaction('k').objectStore('k').get('a');g.onsuccess=()=>{q.result.close();r(g.result)};g.onerror=()=>x(g.error)}});
const coz=async(b,k)=>crypto.subtle.decrypt({name:'AES-GCM',iv:new Uint8Array(b,0,12)},k,new Uint8Array(b,12));
async function liste(taze){if(!L||taze){key=await oku();if(!key)throw 0;const r=await fetch(TA+'liste',{cache:'no-store'});if(!r.ok)throw 1;L=JSON.parse(new TextDecoder().decode(await coz(await r.arrayBuffer(),key)));
const c=await caches.open('d'),iyi=new Set(Object.values(L).map(v=>TA+'d/'+v[0]));for(const q of await c.keys())if(!iyi.has(q.url))await c.delete(q)}return L}
async function indir(u){for(let i=0;;i++){try{const r=await fetch(u,i?{cache:'reload'}:{});if(r.ok)return r;if(i>4)throw 1}catch(e){if(i>4)throw e}await new Promise(f=>setTimeout(f,400*2**i))}}
async function ver(q){const git=q.mode==='navigate';try{let y=decodeURIComponent(q.url.slice(K.length).split(/[?#]/)[0])||'index.html';const v=(await liste(git))[y];if(!v)return new Response('',{status:404});
const u=TA+'d/'+v[0],c=await caches.open('d');let r=await c.match(u);if(!r){r=await indir(u);await c.put(u,r.clone()).catch(()=>{})}
return new Response(await coz(await r.arrayBuffer(),key),{headers:{'content-type':v[1],'cache-control':'no-store'}})}catch(e){return git?Response.redirect(TA,302):new Response('',{status:503})}}
self.addEventListener('fetch',e=>{if(e.request.url.startsWith(K))e.respondWith(ver(e.request))});
