// ---- Map: rendering, layers, touch input
let mode='pol',showLab=true,showBor=true,col=[],lastDay=-2,lastT=0,cw=0,ch=0;
const CONT={'Africa':'#b59a5a','Asia':'#9a9a5b','Europe':'#6f9a6a','North America':'#7aa36a','South America':'#5f9a5a','Oceania':'#a8a86a','Antarctica':'#dfe6ea','Seven seas (open ocean)':'#889'};
const MODES=[['pol','Chính trị'],['ter','Địa hình (theo châu lục)'],['eco','Kinh tế'],['pop','Dân số'],['mil','Quân sự'],['dip','Ngoại giao'],['inf','Hạ tầng']];
const lg=(v,a,b)=>Math.max(0,Math.min(1,(Math.log10(Math.max(v,1e-3))-a)/(b-a))),ramp=t=>`hsl(${215-175*t},55%,${26+t*32}%)`;
function recolor(){const st={};if(S)[...new Set(S.own)].forEach(o=>st[o]={g:gdpOf(o),p:pw(S.c[o].army),i:S.c[o].infra});
col=W.map((f,i)=>{const o=S?S.own[i]:i;if(mode==='ter')return CONT[f.cont]||'#999';if(mode==='pop')return ramp(lg(f.pop||1,4,9.2));if(!S||mode==='pol')return hue(o);
if(mode==='eco')return ramp(lg(st[o].g,-1,4.4));if(mode==='mil')return ramp(lg(st[o].p,.3,3.8));if(mode==='inf')return ramp(Math.min(1,st[o].i/8));
if(mode==='dip'){if(o===S.me)return '#d9a441';if(allied(S.me,o))return '#3fa35b';if(truce(S.me,o))return '#4f7fbf';const r=rel(S.me,o);return r>20?'#7fc47f':r<-20?'#c0504d':'#6b6f78'}return hue(o)})}
function setMode(m){mode=m;lastDay=-2;layUI()}
function size(){const d=devicePixelRatio||1,w=cv.clientWidth,h=cv.clientHeight;if(!w||(w===cw&&h===ch))return;if(cw){V.x+=(w-cw)/2;V.y+=(h-ch)/2}cw=w;ch=h;cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
function fit(){size();V.k=Math.min(cw/1800,ch/900)*1.02;V.x=(cw-1800*V.k)/2;V.y=(ch-900*V.k)/2}
function view(i){const f=W[i];lastDay=-2;V.k=Math.min(6,Math.max(V.k,1.6));V.x=cw/2-f.cx*V.k;V.y=ch/2-f.cy*V.k}
function viewCont(c){if(!c){fit();return}const fs=W.filter(f=>f.cont===c);let a=1e9,b=1e9,x=-1e9,y=-1e9;fs.forEach(f=>{a=Math.min(a,f.cx);x=Math.max(x,f.cx);b=Math.min(b,f.cy);y=Math.max(y,f.cy)});
V.k=Math.min(6,Math.min(cw/(x-a+140),ch/(y-b+140)));V.x=cw/2-(a+x)/2*V.k;V.y=ch/2-(b+y)/2*V.k}
function layUI(){$('lay').classList.remove('h');$('lb').innerHTML='<b>Chế độ</b>'+MODES.map(m=>`<button class="b ${mode===m[0]?'on':''}" onclick="setMode('${m[0]}')">${m[1]}</button>`).join('')+`<hr><div class=g2><button class="${showLab?'on':''}" onclick="showLab=!showLab;layUI()">Tên</button><button class="${showBor?'on':''}" onclick="showBor=!showBor;layUI()">Biên giới</button></div><hr><b>Khu vực</b><div class=g2>`+[['','🌍 Thế giới'],['Asia','Châu Á'],['Europe','Châu Âu'],['Africa','Châu Phi'],['North America','Bắc Mỹ'],['South America','Nam Mỹ'],['Oceania','Châu Đại Dương']].map(c=>`<button onclick="viewCont('${c[0]}')">${c[1]}</button>`).join('')+'</div><small>Địa hình chỉ tô theo châu lục (chưa có dữ liệu độ cao).</small>'}
function zoom(z,x,y){const nk=Math.max(Math.min(cw/1800,ch/900)*.8,Math.min(14,V.k*z));z=nk/V.k;V.x=x-(x-V.x)*z;V.y=y-(y-V.y)*z;V.k=nk}
function zoomBtn(z){zoom(z,cw/2,ch/2)}
function draw(now){requestAnimationFrame(draw);const dt=Math.min(100,now-(lastT||now));lastT=now;if(!W.length)return;size();
if(S&&speed&&!S.over){acc+=dt/1000*speed;let n=0;while(acc>=1&&n++<30){acc--;dayTick();if(!speed)break}}
if(S&&S.day!==lastDay){lastDay=S.day;recolor()}else if(!col.length||col.length!==W.length)recolor();
const d=devicePixelRatio||1;ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#0b2a4a';ctx.fillRect(0,0,cv.width,cv.height);
ctx.setTransform(V.k*d,0,0,V.k*d,V.x*d,V.y*d);ctx.lineJoin='round';
for(let i=0;i<W.length;i++){ctx.fillStyle=col[i];ctx.fill(P[i]);if(flash[i]>0){ctx.fillStyle=`rgba(255,255,255,${flash[i]})`;ctx.fill(P[i]);flash[i]-=.02}}
if(showBor){ctx.strokeStyle='#15181d';ctx.lineWidth=.8/V.k;for(let i=0;i<W.length;i++)if(W[i].type!=='Disputed')ctx.stroke(P[i]);
ctx.setLineDash([3/V.k,2/V.k]);ctx.strokeStyle='#e8c46a';for(let i=0;i<W.length;i++)if(W[i].type==='Disputed')ctx.stroke(P[i]);ctx.setLineDash([])}
if(sel>=0){ctx.strokeStyle='#ffd34d';ctx.lineWidth=2.5/V.k;ctx.stroke(P[sel])}
if(showLab&&V.k>.9){ctx.fillStyle='#fff';ctx.strokeStyle='#000a';ctx.lineWidth=2/V.k;ctx.font=`${10/V.k}px sans-serif`;ctx.textAlign='center';W.forEach(f=>{if(V.k>2.2||f.gd>600){ctx.strokeText(nm(f),f.cx,f.cy);ctx.fillText(nm(f),f.cx,f.cy)}})}
if(S)S.fleets.forEach(fl=>{const t=W[fl.f],x=fl.fx+(t.cx-fl.fx)*fl.t,y=fl.fy+(t.cy-fl.fy)*fl.t,c=fl.a===S.me?'#ffd34d':'#f55';ctx.strokeStyle=c;ctx.setLineDash([4/V.k,4/V.k]);ctx.lineWidth=1.5/V.k;ctx.beginPath();ctx.moveTo(fl.fx,fl.fy);ctx.lineTo(t.cx,t.cy);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=c;ctx.font=`${16/V.k}px serif`;ctx.fillText('⚔',x,y)})}
function pick2(px,py){const wx=(px-V.x)/V.k,wy=(py-V.y)/V.k;ctx.setTransform(1,0,0,1,0,0);for(let i=0;i<W.length;i++)if(ctx.isPointInPath(P[i],wx,wy))return i;return -1}
const pts=new Map();let pd=0,moved=0;const dist=()=>{const a=[...pts.values()];return Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])};
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);moved=0;pd=pts.size===2?dist():0};
cv.onpointermove=e=>{if(!pts.has(e.pointerId))return;const p=pts.get(e.pointerId);if(pts.size===1){V.x+=e.clientX-p[0];V.y+=e.clientY-p[1];moved+=Math.abs(e.clientX-p[0])+Math.abs(e.clientY-p[1])}pts.set(e.pointerId,[e.clientX,e.clientY]);
if(pts.size===2){const a=[...pts.values()],d=dist();if(pd)zoom(d/pd,(a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2);pd=d;moved=99}};
cv.onpointerup=e=>{const had=pts.has(e.pointerId),n=pts.size;pts.delete(e.pointerId);if(had&&n===1&&moved<8&&S){const i=pick2(e.clientX,e.clientY);if(i>=0){sel=i;cmin=false;snd.sel();ui()}}};
cv.onpointercancel=e=>pts.delete(e.pointerId);
cv.onwheel=e=>{e.preventDefault();zoom(e.deltaY<0?1.15:.87,e.clientX,e.clientY)};
['gesturestart','gesturechange'].forEach(g=>document.addEventListener(g,e=>e.preventDefault()));
document.addEventListener('touchmove',e=>{if(e.target===cv)e.preventDefault()},{passive:false});
document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{speed=+b.dataset.s;ui()});
function toggleFS(){const e=document.documentElement,fs=document.fullscreenElement||document.webkitFullscreenElement,rq=e.requestFullscreen||e.webkitRequestFullscreen;
if(rq){fs?(document.exitFullscreen||document.webkitExitFullscreen).call(document):rq.call(e);try{screen.orientation.lock('landscape').catch(()=>{})}catch(x){}}
else{document.body.classList.toggle('imm');toast('iPhone Safari không có fullscreen API: đã ẩn thanh công cụ. Thêm vào Màn hình chính để chạy toàn màn hình.')}}
new ResizeObserver(size).observe(cv);addEventListener('orientationchange',()=>setTimeout(size,200));if(window.visualViewport)visualViewport.addEventListener('resize',size);
load().then(()=>{fit();requestAnimationFrame(draw)}).catch(e=>modal('<h2>Lỗi tải dữ liệu</h2>Hãy chạy qua web server / GitHub Pages (không mở file://).<br>'+e));
