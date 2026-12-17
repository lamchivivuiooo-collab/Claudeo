// ---- sim
function dayTick(){S.day++;const d=new Date(S.year,0,1+S.day);
S.own.forEach(o=>0);const owners=[...new Set(S.own)];
owners.forEach(i=>{const c=S.c[i];c.gold+=income(i);if(c.gold<0){c.gold=0;c.stab-=1;if(i===S.me&&S.day%10===0)log('Ngân sách cạn! Ổn định giảm',1)}c.stab=Math.min(100,c.stab+(c.tax<.25?.05:-.05))});
if(S.day%3===0)owners.forEach(i=>{if(i!==S.me)ai(i)});
S.fleets=S.fleets.filter(f=>{f.t+=1/f.dur;if(f.t<1)return true;battle(f);return false});
if(S.day%20===0&&rnd()<.6)event();
if(S.day%30===0)save('auto');
const mine=S.own.filter(o=>o===S.me).length;if(!S.over){if(!mine){S.over=1;modal('<h2>THẤT BẠI</h2>Quốc gia của bạn đã bị xóa sổ.<button class=b onclick="menuUI()">Menu</button>');snd.warn()}else if(mine>=W.length*.5){S.over=1;snd.win();modal('<h2>CHIẾN THẮNG!</h2>Bạn kiểm soát hơn 50% thế giới.<button class=b onclick="closeM()">Tiếp tục chơi</button>')}}}
function ai(i){const c=S.c[i];const spend=c.gold*.4;if(spend>20){const k=['inf','inf','tank','air','ship'][Math.random()*5|0];const n=Math.floor(spend/U[k][1]);c.army[k]+=n;c.gold-=n*U[k][1]}
if(c.tax<.3&&c.gold<30)c.tax+=.02;if(rnd()<.03*(S.diff+1))invest(i);
if(rnd()<.12*(.5+S.diff*.5)){const me=feats(i)[0];if(me==null)return;let best=-1,bd=60;S.own.forEach((o,f)=>{if(o===i||allied(i,o)||truce(i,o))return;const d=Math.hypot(W[f].cx-W[me].cx,W[f].cy-W[me].cy)/5;if(d<bd&&pw(c.army)>1.4*pw(S.c[o].army)){bd=d;best=f}});if(best>=0)launch(i,best,.6)}
else if(rnd()<.04){const o=S.own[Math.random()*S.own.length|0];if(o!==i&&rel(i,o)>-10){addRel(i,o,10)}}}
function invest(i){const c=S.c[i];if(c.gold>60){c.gold-=60;c.infra++}}
function launch(a,f,frac){const b=S.own[f];if(a===b)return 0;const A=S.c[a].army,force={};let n=0;for(const k in A){force[k]=Math.floor(A[k]*frac);A[k]-=force[k];n+=force[k]}if(!n)return 0;
const from=feats(a)[0],d=Math.hypot(W[f].cx-W[from].cx,W[f].cy-W[from].cy)/5;S.fleets.push({a,f,force,t:0,dur:Math.max(4,d/2.5),fx:W[from].cx,fy:W[from].cy});addRel(a,b,-40);
if(a===S.me||b===S.me){log(`${W[a].n} tấn công ${W[f].n}!`,1);snd.war()}return 1}
function battle(fl){const a=fl.a,f=fl.f,b=S.own[f];const att=pw(fl.force)*(.8+rnd()*.4)*(1+S.c[a].tech*.1)*(S.c[a].stab/80);
const def=pw(S.c[b].army)*(1.1+rnd()*.5)*(1+S.c[b].tech*.1)+W[f].gd*.2;
const back=(frac)=>{for(const k in fl.force)S.c[a].army[k]+=Math.floor(fl.force[k]*frac)};
if(att>def){back(.8);for(const k in S.c[b].army)S.c[b].army[k]=Math.floor(S.c[b].army[k]*.7);S.own[f]=a;S.c[a].stab-=2;flash[f]=1;
if(a===S.me||b===S.me){log(`${W[f].n} bị ${W[a].n} chiếm đóng`);a===S.me?snd.win():snd.warn()}}
else{back(.4);for(const k in S.c[b].army)S.c[b].army[k]=Math.floor(S.c[b].army[k]*.85);if(a===S.me||b===S.me)log(`${W[a].n} thất bại tại ${W[f].n}`,1)}}
