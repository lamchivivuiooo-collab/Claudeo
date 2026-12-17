// ---- PWA: service worker + update prompt
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){
addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').then(reg=>{
reg.addEventListener('updatefound',()=>{const w=reg.installing;w&&w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller){const d=document.createElement('div');d.className='act';d.innerHTML='🔄 Có bản mới. <button>Tải lại</button>';d.querySelector('button').onclick=()=>{try{save('auto')}catch(e){}location.reload()};$('log').prepend(d)}})})}).catch(()=>{}))}
