// ---- data
async function load(){const r=await fetch('data/world.json');W=await r.json();
W.forEach((f,i)=>{const polys=f.g.t==='Polygon'?[f.g.c]:f.g.c,p=new Path2D();let best=0,bb;
polys.forEach(po=>{po.forEach((ring,ri)=>{ring.forEach(([x,y],j)=>{const X=(x+180)*5,Y=(90-y)*5;j?p.lineTo(X,Y):p.moveTo(X,Y)});p.closePath()});
let a=0,mn=[1e9,1e9],mx=[-1e9,-1e9];po[0].forEach(([x,y])=>{mn=[Math.min(mn[0],x),Math.min(mn[1],y)];mx=[Math.max(mx[0],x),Math.max(mx[1],y)]});a=(mx[0]-mn[0])*(mx[1]-mn[1]);if(a>=best){best=a;bb=[(mn[0]+mx[0])/2,(mn[1]+mx[1])/2]}});
P[i]=p;f.cx=(bb[0]+180)*5;f.cy=(90-bb[1])*5;f.gd=(f.gdp||100)/1000});
fit();menuUI()}
