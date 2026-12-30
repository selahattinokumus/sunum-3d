const $=s=>document.querySelector(s),b=$('button'),d=$('#d');
const db=()=>new Promise((r,x)=>{const q=indexedDB.open('kilit',1);q.onupgradeneeded=()=>q.result.createObjectStore('k');q.onsuccess=()=>r(q.result);q.onerror=()=>x(q.error)});
const yaz=async v=>{const t=(await db()).transaction('k','readwrite');t.objectStore('k').put(v,'a');return new Promise((r,x)=>{t.oncomplete=r;t.onerror=()=>x(t.error)})};
const oku=async()=>{const q=(await db()).transaction('k').objectStore('k').get('a');return new Promise((r,x)=>{q.onsuccess=()=>r(q.result);q.onerror=()=>x(q.error)})};
const liste=async k=>{const r=await fetch('liste',{cache:'no-store'});if(!r.ok)throw Error('ag');const x=await r.arrayBuffer();await crypto.subtle.decrypt({name:'AES-GCM',iv:new Uint8Array(x,0,12)},k,new Uint8Array(x,12))};
async function gec(){await navigator.serviceWorker.register('sw.js');await navigator.serviceWorker.ready;location.replace('uyg/')}
const olur=window.isSecureContext&&'serviceWorker'in navigator;
if(!olur){d.textContent='Bu tarayıcı desteklenmiyor. Gizli pencere kullanıyorsanız normal pencerede açın.';b.disabled=true}
else oku().then(async k=>{if(k){await liste(k);b.disabled=true;d.textContent='Açılıyor';await gec()}}).catch(()=>{b.disabled=false;d.textContent=''});
$('form').onsubmit=async e=>{e.preventDefault();b.disabled=true;d.textContent='Kontrol ediliyor';try{
const p=$('#p').value.toLowerCase().replace(/[^a-z0-9]/g,''),s=await(await fetch('tuz',{cache:'no-store'})).arrayBuffer();
const h=await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveKey']);
const k=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:s,iterations:600000},h,{name:'AES-GCM',length:256},false,['decrypt']);
await liste(k);await yaz(k);d.textContent='Açılıyor';await gec()}catch(x){b.disabled=false;d.textContent=x.name==='OperationError'?'Parola yanlış, tekrar deneyin.':'Bağlantı kurulamadı, tekrar deneyin.'}};
