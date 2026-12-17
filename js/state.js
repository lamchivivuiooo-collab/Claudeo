// ---- state
function newGame(me,diff,year){S={me,diff,day:0,year,own:W.map((_,i)=>i),c:W.map((f,i)=>({gold:50+f.gd*2,tax:.2,stab:70,tech:0,infra:0,army:{inf:Math.round(5+f.gd/20),tank:0,air:0,ship:0}})),rel:{},al:{},truce:{},fleets:[],ev:0,over:0,logs:[]};
S.c[me].gold=200;sel=me;view(me);log('Bạn điều hành '+W[me].n);speed=0;ui()}
const alive=i=>S.own.includes(i),feats=i=>S.own.reduce((a,o,f)=>o===i?a.concat(f):a,[]);
const gdpOf=i=>feats(i).reduce((a,f)=>a+W[f].gd*(1+S.c[i].infra*.05),0),popOf=i=>feats(i).reduce((a,f)=>a+(W[f].pop||0),0);
const pw=a=>a.inf*1+a.tank*5+a.air*7+a.ship*9;
const upkeep=i=>pw(S.c[i].army)*.04,income=i=>gdpOf(i)*S.c[i].tax*.06*(S.c[i].stab/70)-upkeep(i);
const rk=(a,b)=>a+'_'+b,rel=(a,b)=>S.rel[rk(a,b)]||0,addRel=(a,b,v)=>{S.rel[rk(a,b)]=Math.max(-100,Math.min(100,rel(a,b)+v));S.rel[rk(b,a)]=S.rel[rk(a,b)]};
const allied=(a,b)=>S.al[rk(a,b)],truce=(a,b)=>(S.truce[rk(a,b)]||0)>S.day;
function log(t,w){unread++;S.logs.unshift(t);S.logs.length=Math.min(S.logs.length,60);const d=document.createElement('div');d.textContent=t;$('log').prepend(d);setTimeout(()=>d.remove(),6000);if(w)snd.warn()}
