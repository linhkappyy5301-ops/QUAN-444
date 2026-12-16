// Optional pedestrian district hub; existing menus remain available.
(()=>{
'use strict';
const rankColor=['#aab4b5','#87d2a0','#7ac4ef','#d7a2ec','#f2cd71','#f78d64','#ff5669'];
const artCache=new Map();function art(name){if(!artCache.has(name)){const i=new Image();i.src='assets/saigon444/'+name+'.webp';artCache.set(name,i)}return artCache.get(name)}
let root,canvas,c,px=165,py=230,target=null,raf=0,last=0,near=null,spots=[],pressed=new Set(),open=false;
const W=960,H=540;
function close(){open=false;cancelAnimationFrame(raf);pressed.clear();root?.remove();root=null}
function enter(){
 if(open)return;ldRoll();spots=[
 {x:145,y:140,name:'TRỤ SỞ',art:'nha-pho',col:'#d9be89',action:ldHQ},
 {x:345,y:140,name:'XƯỞNG NÂNG CẤP',art:'sua-xe',col:'#e9a868',action:ldUpgrade},
 {x:565,y:140,name:'TIỆM TRANG BỊ',art:'chot-bao-ve',col:'#9bd2bd',action:ldInventory},
 {x:790,y:140,name:'TIỆM SKIN',art:'nha-pho',col:'#c4a2ec',action:()=>{ldHQ();const b=document.querySelector('#hqSkin, #hqSkins, #skinsBtn, [data-skins]');if(b)b.click();else if(globalThis.Q444Skins?.open)Q444Skins.open();else toast('Mở trang phục tại trụ sở')}}];
 ldOffers.slice(0,5).forEach((v,i)=>spots.push({x:150+i*165,y:390,name:v.title,art:['com-tam','banh-mi','oc'][i%3],col:rankColor[v.ri]||rankColor[0],rank:v.rank,action:()=>ldBrief(v)}));
 root=document.createElement('section');root.id='streetHub';root.style.cssText='position:fixed;inset:0;z-index:9999;background:#10151d;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:12px;box-sizing:border-box;color:#f3dfba;font:600 14px sans-serif';
 root.innerHTML='<header style="display:flex;justify-content:space-between;width:min(100%,960px);align-items:center"><b>QUẬN 444 · KHU PHỐ</b><button id="streetExit">VỀ TRỤ SỞ</button></header><canvas aria-label="Bản đồ khu phố" style="width:min(100%,960px);max-height:72vh;object-fit:contain;touch-action:none" width="960" height="540"></canvas><div id="streetTip" style="text-align:center">WASD / chạm điểm đến để đi</div><button id="streetAct" style="min-height:44px;width:min(100%,360px)">TƯƠNG TÁC · E</button><button id="streetFast">SỔ LỆNH NHANH</button>';
 document.body.appendChild(root);canvas=root.querySelector('canvas');c=canvas.getContext('2d');open=true;target=null;last=0;px=165;py=230;
 root.querySelector('#streetExit').onclick=()=>{close();ldHQ()};root.querySelector('#streetFast').onclick=()=>{close();ldBoard(false)};root.querySelector('#streetAct').onclick=act;
 canvas.addEventListener('pointerdown',e=>{const b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)*W/b.width,y=(e.clientY-b.top)*H/b.height;let pt=spots.find(p=>Math.hypot(p.x-x,p.y-y)<52);if(x>735&&y<95){const mx=(x-750)*960/185,my=(y-10)*540/80;pt=spots.reduce((a,b)=>Math.hypot(b.x-mx,b.y-my)<Math.hypot(a.x-mx,a.y-my)?b:a,spots[0])}target=pt||{x,y};if(pt)target={...pt,y:pt.y<250?pt.y+46:pt.y-38}});
 raf=requestAnimationFrame(frame)
}
function act(){if(near){const f=near.action;close();f()}}
function frame(t){if(!open)return;const dt=last?Math.min(.05,(t-last)/1000):0;last=t;let dx=(pressed.has('d')||pressed.has('arrowright')?1:0)-(pressed.has('a')||pressed.has('arrowleft')?1:0),dy=(pressed.has('s')||pressed.has('arrowdown')?1:0)-(pressed.has('w')||pressed.has('arrowup')?1:0);if(dx||dy)target=null;else if(target){const d=Math.hypot(target.x-px,target.y-py);if(d>4){dx=(target.x-px)/Math.max(1,d);dy=(target.y-py)/Math.max(1,d)}else target=null}
 const speed=pressed.has('shift')?145:83;px=Math.max(25,Math.min(935,px+dx*speed*dt));py=Math.max(170,Math.min(365,py+dy*speed*dt));near=spots.find(s=>Math.hypot(s.x-px,s.y-py)<65);
 c.fillStyle='#212831';c.fillRect(0,0,W,H);for(let x=0;x<W;x+=48)for(let y=0;y<H;y+=48){c.fillStyle=(x+y)%96?'#2a3138':'#262d35';c.fillRect(x,y,47,47)}
 c.fillStyle='#342d32';c.fillRect(0,200,W,145);c.strokeStyle='#8c7662';c.setLineDash([18,22]);c.beginPath();c.moveTo(0,272);c.lineTo(W,272);c.stroke();c.setLineDash([]);
 for(const p of spots){let top=p.y<250;const bx=p.x-63,by=top?p.y-95:p.y+4;c.fillStyle='#161a20';c.fillRect(bx+9,by+10,126,top?95:76);c.fillStyle='#56434a';c.fillRect(bx,by,126,top?95:76);c.fillStyle='#2a3439';c.fillRect(bx+9,by+16,108,32);c.fillStyle=p.col;c.fillRect(bx+8,by+4,110,4);c.fillStyle='#11151b';c.fillRect(bx+48,by+48,30,top?47:28);const im=art('props/'+p.art);if(im.naturalWidth){const hh=top?124:96,ww=hh*im.naturalWidth/im.naturalHeight;c.drawImage(im,p.x-ww/2,top?p.y-hh+4:p.y+7,ww,hh)}c.fillStyle='#171a20e9';c.fillRect(p.x-71,top?p.y-43:p.y+12,142,17);c.fillStyle=p.col;c.font='bold 12px sans-serif';c.textAlign='center';c.fillText(p.name.slice(0,22),p.x,top?p.y-33:p.y+26);c.beginPath();c.arc(p.x,p.y,12,0,7);c.fill();c.fillStyle='#17202a';c.fillText(p.rank||'E',p.x,p.y+4)}
 for(let i=0;i<7;i++){const x=(70+i*137+(t/42)*(i%2?1:-1)+9600)%960,y=207+(i%2)*132;c.fillStyle='#131d23';c.beginPath();c.ellipse(x,y,9,4,0,0,7);c.fill();const im=art('npc/'+['chu-bay','co-tu','ong-sau','hoa','bac','ba-ve-chai','be-ti'][i]);if(im.naturalWidth){const h=42,w=h*im.naturalWidth/im.naturalHeight;c.drawImage(im,x-w/2,y-h,w,h)}else{c.fillStyle='#ab805f';c.fillRect(x-5,y-24,10,17)}}
 const a=assets[chars[chosen||0].normal];if(a?.naturalWidth){const h=57,w=h*a.naturalWidth/a.naturalHeight;c.drawImage(a,px-w/2,py-h-(dx||dy?Math.abs(Math.sin(t/110))*3:0),w,h)}else{c.fillStyle='#efc36e';c.fillRect(px-8,py-30,16,30)}
 c.fillStyle='#12191eea';c.fillRect(744,8,208,90);c.strokeStyle='#a58c65';c.strokeRect(744,8,208,90);for(const p of spots){c.fillStyle=p.col;c.beginPath();c.arc(750+p.x/960*185,10+p.y/540*80,4,0,7);c.fill()}c.fillStyle='#fff';c.fillRect(750+px/960*185-2,10+py/540*80-2,4,4);
 root.querySelector('#streetTip').textContent=near?'Gần '+near.name+' · E / Tương tác':'WASD / chạm điểm đến · minimap theo hạng F → S';root.querySelector('#streetAct').disabled=!near;raf=requestAnimationFrame(frame)
}
window.addEventListener('keydown',e=>{if(!open)return;e.preventDefault();e.stopImmediatePropagation();const k=e.key.toLowerCase();if(k==='e'||k==='enter')act();else if(k==='escape'){close();ldHQ()}else pressed.add(k)},true);
window.addEventListener('keyup',e=>{if(open){pressed.delete(e.key.toLowerCase());e.stopImmediatePropagation()}},true);
function inject(){const host=document.querySelector('#dialog .ldHQOptions')||document.querySelector('#dialog .ldActions');if(!host||host.querySelector('#streetHubBtn'))return;const b=document.createElement('button');b.id='streetHubBtn';b.innerHTML='<b>ĐI DẠO KHU PHỐ</b><span>Ghé tiệm · nhận hợp đồng trực tiếp</span>';b.onclick=enter;host.prepend(b)}
const hq=ldHQ,board=ldBoard;ldHQ=function(){hq.apply(this,arguments);inject()};ldBoard=function(){board.apply(this,arguments);inject()};document.getElementById("headquarters").onclick=ldHQ;globalThis.Q444StreetHub={enter,get active(){return open}};
})();
