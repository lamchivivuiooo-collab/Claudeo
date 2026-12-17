const $=id=>document.getElementById(id),cv=$('c'),ctx=cv.getContext('2d');
let W=[],P=[],S=null,V={x:0,y:0,k:1},sel=-1,tab=0,speed=0,acc=0,flash={};
const U={inf:['Bộ binh',10,1],tank:['Thiết giáp',40,5],air:['Tiêm kích',60,7],ship:['Tàu chiến',80,9]};
const hue=i=>`hsl(${(i*137.5)%360},45%,${38+(i%3)*8}%)`;
const rnd=Math.random,fmt=n=>n>=1e9?(n/1e9).toFixed(1)+'B':n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e3?(n/1e3).toFixed(1)+'K':Math.round(n);

addEventListener('error',e=>{const m=document.getElementById('modal');if(m){m.style.display='flex';m.innerHTML='<div><h2>Lỗi</h2>'+e.message+'</div>'}});
