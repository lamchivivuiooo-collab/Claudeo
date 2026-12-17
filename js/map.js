// ---- map view
function fit(){cv.width=innerWidth*devicePixelRatio;cv.height=innerHeight*devicePixelRatio;if(!V.k||V.k===1)V.k=Math.max(innerWidth/1800,.3);V.x=(innerWidth-1800*V.k)/2;V.y=(innerHeight-900*V.k)/2}
function view(i){const f=W[i];V.k=Math.min(4,Math.max(V.k,1.2));V.x=innerWidth/2-f.cx*V.k;V.y=innerHeight/2-f.cy*V.k}
function draw(){requestAnimationFrame(draw);if(!W.length)return;const d=devicePixelRatio;ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#0b2a4a';ctx.fillRect(0,0,cv.width,cv.height);
ctx.setTransform(V.k*d,0,0,V.k*d,V.x*d,V.y*d);ctx.lineJoin='round';
W.forEach((f,i)=>{const o=S?S.own[i]:i;ctx.fillStyle=hue(o);ctx.fill(P[i]);if(flash[i]>0){ctx.fillStyle=`rgba(255,255,255,${flash[i]})`;ctx.fill(P[i]);flash[i]-=.02}});
ctx.strokeStyle='#1a1a1a';ctx.lineWidth=.8/V.k;W.forEach((f,i)=>ctx.stroke(P[i]));
if(sel>=0){ctx.strokeStyle='#ffd34d';ctx.lineWidth=2.5/V.k;ctx.stroke(P[sel])}
if(V.k>1.1){ctx.fillStyle='#fff';ctx.font=`${11/V.k}px Georgia`;ctx.textAlign='center';W.forEach(f=>{if(V.k>2||f.gd>800)ctx.fillText(f.n,f.cx,f.cy)})}
if(S)S.fleets.forEach(fl=>{const t=W[fl.f],x=fl.fx+(t.cx-fl.fx)*fl.t,y=fl.fy+(t.cy-(fl.fy))*fl.t;ctx.strokeStyle=fl.a===S.me?'#ffd34d':'#f55';ctx.setLineDash([4/V.k,4/V.k]);ctx.lineWidth=1.5/V.k;ctx.beginPath();ctx.moveTo(fl.fx,fl.fy);ctx.lineTo(t.cx,t.cy);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=fl.a===S.me?'#ffd34d':'#f55';ctx.font=`${16/V.k}px serif`;ctx.fillText('⚔',x,y)});
if(S&&speed){acc+=speed/60;while(acc>=1&&!S.over){acc--;dayTick();if(speed===0)break}if(Math.floor(S.day)%1===0)ui()}}
function pick2(px,py){const wx=(px-V.x)/V.k,wy=(py-V.y)/V.k;ctx.setTransform(1,0,0,1,0,0);for(let i=0;i<W.length;i++)if(ctx.isPointInPath(P[i],wx,wy))return i;return -1}
const pts=new Map();let pd=0,moved=0;
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);moved=0;pd=pts.size===2?dist():0};
const dist=()=>{const a=[...pts.values()];return Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])};
cv.onpointermove=e=>{if(!pts.has(e.pointerId))return;const p=pts.get(e.pointerId);if(pts.size===1){V.x+=e.clientX-p[0];V.y+=e.clientY-p[1];moved+=Math.abs(e.clientX-p[0])+Math.abs(e.clientY-p[1])}pts.set(e.pointerId,[e.clientX,e.clientY]);
if(pts.size===2){const d=dist();zoom(d/pd,innerWidth/2,innerHeight/2);pd=d;moved=99}};
cv.onpointerup=e=>{pts.delete(e.pointerId);if(moved<6&&S){const i=pick2(e.clientX,e.clientY);if(i>=0){sel=i;snd.sel();$('panel').classList.remove('h');if(S.own[i]!==S.me&&tab===0)tab=0;ui()}}};
function zoom(z,x,y){const nk=Math.max(.25,Math.min(12,V.k*z));z=nk/V.k;V.x=x-(x-V.x)*z;V.y=y-(y-V.y)*z;V.k=nk}
cv.onwheel=e=>{e.preventDefault();zoom(e.deltaY<0?1.15:.87,e.clientX,e.clientY)};
document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{speed=+b.dataset.s;ui()});
$('tp').onclick=()=>$('panel').classList.toggle('h');$('menu').onclick=()=>{speed=0;menuUI()};
$('mus').onclick=()=>{AC=AC||new (window.AudioContext||window.webkitAudioContext)();musicOn=!musicOn;$('mus').classList.toggle('on',musicOn);music()};
addEventListener('resize',()=>{const k=V.k;fit();V.k=k});
load().then(()=>{fit();draw()}).catch(e=>modal('<h2>Lỗi tải dữ liệu</h2>Hãy chạy qua web server / GitHub Pages (không mở file://).<br>'+e));
