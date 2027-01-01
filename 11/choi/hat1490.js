// 14.9 · Hạt mực. Mảnh văng, tia lửa, giọt nước thay cho ô vuông nhiều màu.
// Cách làm học từ các bộ hạt kiểu three.quarks: nướng sẵn hình vào một tấm lớn
// rồi chỉ chép ảnh. Tự viết, không dùng thư viện. Số hạt và đường bay giữ nguyên.
(()=>{
 'use strict';
 const G=globalThis;if(G.QHat1490)return;
 const C=32,COLS=20,ROWS=20,TURN=8,INK='#150d08';
 let sheet=null,pen=null,next=0;const cells=new Map();
 function open(){sheet=document.createElement('canvas');sheet.width=COLS*C;sheet.height=ROWS*C;pen=sheet.getContext('2d')}
 // 0 mảnh vỡ · 1 tia · 2 đốm tròn. Hình cao tối đa 24 px, vẽ ra còn 5 tới 12 px.
 function shape(g,kind){
  g.beginPath();
  if(kind===0){g.moveTo(-10,2);g.lineTo(-1,-7);g.lineTo(9,-3);g.lineTo(0,4)}
  else if(kind===1){g.moveTo(-11,0);g.quadraticCurveTo(0,-4,11,0);g.quadraticCurveTo(0,4,-11,0)}
  else g.ellipse(0,0,6.5,5.5,0,0,Math.PI*2);
  g.closePath();
 }
 function cell(color,kind,turn){
  const key=color+kind+turn;let at=cells.get(key);if(at!=null)return at;
  if(!sheet)open();
  if(next>=COLS*ROWS){next=0;cells.clear();pen.clearRect(0,0,sheet.width,sheet.height)}
  at=next++;cells.set(key,at);
  const x=(at%COLS)*C,y=(at/COLS|0)*C,g=pen;
  g.save();g.beginPath();g.rect(x,y,C,C);g.clip();g.translate(x+C/2,y+C/2);g.rotate(turn/TURN*Math.PI);
  g.lineJoin='round';shape(g,kind);g.strokeStyle=INK;g.lineWidth=5;g.stroke();g.fillStyle=color;g.fill();
  // Nhuộm lại bằng mực nâu để màu gắt chìm vào bảng màu chung.
  g.globalAlpha=.3;g.fillStyle='#5a2c14';shape(g,kind);g.fill();
  g.globalAlpha=.35;g.fillStyle='#fff0c8';g.beginPath();g.ellipse(-1,-1.6,kind===1?5:2.6,1.3,-.3,0,Math.PI*2);g.fill();
  g.restore();return at;
 }
 function draw(c,list,pr,seen){
  for(let i=0;i<list.length;i++){
   const p=list[i],q=pr(p.x,p.y,p.z);if(!seen(q,96))continue;
   p.hat??=Math.abs(i*7+(p.x|0))%10;
   const kind=p.hat<4?0:p.hat<9?1:2,still=p.z<=0;
   // Tia xoay theo hướng bay; mảnh vỡ lộn khi còn trên không rồi nằm yên.
   let turn;
   if(kind===1){const a=pr(p.x+p.vx*.05,p.y+p.vy*.05,p.z+p.vz*.05);turn=Math.round(Math.atan2(a[1]-q[1],a[0]-q[0])/Math.PI*TURN)}
   else turn=still?p.hat:Math.floor(p.life*16)+p.hat;
   turn=(turn%TURN+TURN)%TURN;
   const at=cell(p.color,kind,turn),k=p.life/p.max,s=(5+p.size*1.7)*(k<.35?.45+k*1.57:1);
   c.globalAlpha=k<.25?Math.max(0,k*4):1;
   c.drawImage(sheet,(at%COLS)*C,(at/COLS|0)*C,C,C,q[0]-s/2,q[1]-s/2,s,s);
  }
  c.globalAlpha=1;
 }
 // Quầng sáng nướng sẵn cho vụ nổ và tia điện (kiểu bloom, không lọc cả màn hình).
 const glows=new Map();
 function glow(c,x,y,r,color,a){
  let im=glows.get(color);
  if(!im){im=document.createElement('canvas');im.width=im.height=96;const g=im.getContext('2d'),f=g.createRadialGradient(48,48,2,48,48,48);f.addColorStop(0,color+'dd');f.addColorStop(.35,color+'66');f.addColorStop(1,color+'00');g.fillStyle=f;g.fillRect(0,0,96,96);glows.set(color,im)}
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=a;c.drawImage(im,x-r,y-r*.72,r*2,r*1.44);c.restore();
 }
 G.QHat1490=Object.freeze({draw,glow,get cells(){return cells.size}});
})();
