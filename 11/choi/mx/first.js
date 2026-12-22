// Dạng đầu còn là bộ máy giữa xưởng, con mắt chưa bước xuống.
window.firstEye=(c,actor,t,d)=>{
 const a=actor,x=a.x,y=a.y-98+Math.sin(t*2)*4
 const r=d.w?1-d.w.left/d.w.len:0
 c.save();c.translate(x,y)
 const ball=(rx,ry,fill,stroke,w)=>{
 c.beginPath();c.ellipse(0,0,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill()
 if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}}
 for(let i=0;i<2;i++){
  const s=i?1:-1
  for(let j=0;j<4;j++){
   c.beginPath();c.moveTo(0,0);c.bezierCurveTo(s*(118-j*9),-135+j*40,s*125,38, (810-x)+s*55,268-y+28*j)
   for(const [w,col] of [[13,'#100905'],[9,'#8c3a20'],[2,'#d57635']]){c.strokeStyle=col;c.lineWidth=w;c.stroke()}
  }
 }
 c.scale(1+r*.1,1-r*.14)
 for(let i=0;i<32;i++){c.save();c.rotate(Math.PI*i/16+t*.13);c.fillStyle='#140d06';c.fillRect(68,-7,21,15);c.fillStyle='#ab7440';c.fillRect(68,-5,18,9);c.restore()}
 ball(78,78,'#291b0f','#dda663',2);ball(72,72,'#a26937','#0b0705',3);ball(63,61,'#271c0e','#d6ad67',1)
 for(let i=0;i<24;i++){c.save();c.rotate(i*Math.PI/12+t*.2);c.translate(67,0);ball(2.2,2.2,'#efcc7f','#261c0c',1);c.restore()}
 c.save();c.scale(1,actor.blink?.35:1)
 c.beginPath();c.moveTo(-64,0);c.quadraticCurveTo(0,-81,64,0);c.quadraticCurveTo(0,81,-64,0)
 c.fillStyle='#d9eb89';c.fill();c.strokeStyle='#110e09';c.lineWidth=5;c.stroke()
 c.translate((d.P.x<x?-1:1)*11,0)
 ball(34,35,'#79a42a','#243a17',2)
 for(let i=0;i<36;i++){c.rotate(Math.PI/18);c.beginPath();c.moveTo(15,0);c.lineTo(29+i%4,0);c.strokeStyle=i%2?'#3d6321':'#dffd65';c.lineWidth=2;c.stroke()}
 ball(11,31,'#1c180d','#f0ff7a',2);ball(4,7,'#ee5623');c.restore()
 c.restore()
}
