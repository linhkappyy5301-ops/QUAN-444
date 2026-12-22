// Tỉ lệ hình ảnh ở cùng độ sâu với nhân vật 75 px. Không tác động bán kính hay AI.
(()=>{
 'use strict';
 const wild={
  bat:31,spit:45,pounce:57,crawler:46,fly:36,boss:149,
  bo:44,gac:65,hoa:59,meo:48,cot:55,loc:49,song:41,bao:32,mom:149,
  kim:81,vo:68,mai:93,nhieu:56,
  'ma-lon':30,'banh-mi-rang':43,'com-suon-quy':82,'oc-mat-nguoi':49,
  'cua-kim-sat':62,'ghe-mat-den':72,'pha-lau-song':64,'ma-ao-mua':99,
  'xe-may-quy':78,'than-bep-than':124
 };
 const dem=[118,149,131];
 function height(e){
  if(dem[e.dem])return dem[e.dem];
  const base=wild[e.sg]||wild[e.qKind]||wild[e.type]||wild.crawler;
  return e.mutated?Math.round(base*1.24):base;
 }
 // pr() chiếu độ cao thế giới lên màn hình, còn sprite dùng pixel.
 const z=(h,offset=17)=>(h+offset)/(IZ*IZOOM);
 const summon=id=>Math.max(34,Math.min(88,Math.round((wild[id]||wild.crawler)*.8)));
 function alpha(e,q,h){
  if(h<72||!player||depth(e.x,e.y)<=depth(player.x,player.y))return 1;
  const p=pr(player.x,player.y,player.z||0);
  const x=Math.abs(p[0]-q[0]),y=q[1]-p[1]+42;
  // Giữ rõ bóng người khi một dị thể lớn chắn trước máy quay.
  return 1-.42*Math.max(0,Math.min(1,(h*.48+14-x)/18,(h+10-y)/20,(y+8)/18));
 }
 function bar(e,q,h){
  const elite=e.dem!=null,w=elite?90:Math.round(Math.max(30,Math.min(60,h*.68))),b=elite?6:4;
  const x=Math.round(q[0]-w*.5),y=Math.round(q[1]-h-9);
  ctx.fillStyle='#190f18';ctx.fillRect(x-1,y-1,w+2,b+2);
  ctx.fillStyle=e.marked>0?'#8beeda':elite?'#ff745f':'#d97b71';
  ctx.fillRect(x,y,Math.round(w*clamp(e.hp/e.max,0,1)),b);
  if(elite){ctx.fillStyle='#190f18';ctx.fillRect(x+30,y,1,b);ctx.fillRect(x+60,y,1,b)}
 }
 globalThis.Q59Size={height,z,alpha,summon,bar};
})();
