/* XUẤT KÍCH · HQ original rig + native boiler motion proof.
   Only the original trio and exact stage mural are eligible. No data,
   authored image, roster, hitbox, outfit, avatar, or combat logic changes. */
(()=>{'use strict';
const G=globalThis,D=document,reduce=matchMedia('(prefers-reduced-motion: reduce)');
const ids={0:{name:'duy',anchor:19.5},1:{name:'dung',anchor:9},2:{name:'linh',anchor:-12}};
const nativeURL=name=>'v10-private/team15/'+name+'.png';
const style=D.createElement('style');
style.textContent=`@layer readable444 {
 #room57 .wing78 .hqMachine1460{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;pointer-events:none;z-index:0!important;visibility:hidden}
 #room57 .wing78 .mate57[id] .hqIdle1460{position:absolute!important;pointer-events:none;z-index:1!important;visibility:hidden}
 #room57 .wing78 .mate57[id] b{z-index:2}
 @media(orientation:landscape) and (max-height:440px){
 html body #app #overlay #dialog #room57 .stage57.rooms78{height:clamp(144px,40dvh,164px)!important;min-height:144px!important}
 }
 @media(orientation:portrait) and (max-height:620px){
 html body #app #overlay #dialog #room57 .stage57.rooms78{height:clamp(126px,23.5dvh,143px)!important;min-height:126px!important}
 }
}`;
D.head.append(style);
let active=null,loaded=false,asset=null,stats={frames:0,last:0,painted:0,roomFrames:0};
const canvas=cls=>{const e=D.createElement('canvas');e.className=cls;e.setAttribute('aria-hidden','true');return e};
const paused=()=>reduce.matches||G.Q4J?.state?.reduce||D.body.classList.contains('ui57-still');
const showing=()=>{const panel=D.getElementById('dialog');return panel&&!panel.classList.contains('hidden')&&getComputedStyle(panel).display!=='none'&&(typeof mode==='undefined'||mode==='hq')};
function cropSphere(im,x,y,r,speed){
 const q=canvas(''),g=q.getContext('2d'),rr=Math.round(r);q.width=q.height=rr*2;
 g.drawImage(im,x-rr,y-rr,rr*2,rr*2,0,0,rr*2,rr*2);
 g.globalCompositeOperation='destination-in';const mask=g.createRadialGradient(rr,rr,rr*.88,rr,rr,rr);mask.addColorStop(0,'#fff');mask.addColorStop(1,'#fff0');g.fillStyle=mask;g.fillRect(0,0,rr*2,rr*2);
 return{q,x,y,r:rr,speed};
}
function flame(im){
 const x=405,y=219,w=250,h=135,q=canvas('');q.width=w;q.height=h;
 const g=q.getContext('2d',{willReadFrequently:true});g.drawImage(im,x,y,w,h,0,0,w,h);
 const img=g.getImageData(0,0,w,h),a=img.data;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const n=(y*w+x)*4,rr=a[n],gg=a[n+1],bb=a[n+2];
  // Only red/orange actual flame pigments, not teeth, rails or dark metal.
  const mask=Math.max(0,Math.min(1,(rr-150)/75))*Math.max(0,Math.min(1,(rr-gg-15)/55))*Math.max(0,Math.min(1,(105-bb)/64));
  const edge=Math.min(1,(x+1)/12,(w-x)/12,(y+1)/12,(h-y)/12);a[n+3]=Math.round(255*mask*edge*.82)}
 g.putImageData(img,0,0);return{q,x,y};
}
const im=new Image();im.src='assets/xuan-ve.webp?v=1402';
Promise.all([im.decode(),G.Q15Team?.ready]).then(()=>{
 if(!im.naturalWidth)return;
 const k=im.naturalWidth/720;
 asset={im,gears:[[258,82,25,.27],[378,106,23,-.30],[541,101,43,.28]].map(([x,y,r,s])=>cropSphere(im,x*k,y*k,r*k,s)),fire:flame(im)};
 loaded=true;sync();
}).catch(()=>{});
function restore(a){for(const item of a.items){item.pic.style.visibility=item.visibility;item.cv.style.visibility='hidden'}a.machine.style.visibility='hidden'}
function finish(){const a=active;if(!a)return;active=null;cancelAnimationFrame(a.raf);restore(a);a.machine.remove();for(const i of a.items)i.cv.remove();a.resize?.disconnect()}
function fitMachine(a){
 const cv=a.machine,w=a.wing.clientWidth,h=a.wing.clientHeight,dpr=Math.min(2,devicePixelRatio||1);
 if(!w||!h)return null;const W=Math.round(w*dpr),H=Math.round(h*dpr);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
 return{W,H};
}
function paintMachine(a,t){
 const dim=fitMachine(a);if(!dim||!asset)return false;const {W,H}=dim,c=a.machine.getContext('2d'),{im,gears,fire}=asset;
 const k=Math.max(W/im.naturalWidth,H/im.naturalHeight),x=(W-im.naturalWidth*k)/2,y=(H-im.naturalHeight*k)*.53;
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H);c.fillStyle='#211911';c.fillRect(0,0,W,H);
 c.save();c.translate(x,y);c.scale(k,k);c.drawImage(im,0,0);
 for(const gear of gears){c.save();c.translate(gear.x,gear.y);c.rotate(t*gear.speed);c.drawImage(gear.q,-gear.r,-gear.r);c.restore()}
 c.globalCompositeOperation='screen';c.globalAlpha=.11+.12*(.5+.5*Math.sin(t*2.3))+.035*Math.sin(t*3.81);c.drawImage(fire.q,fire.x,fire.y);c.restore();
 // Same original grade as .wing78.leaf1392; no new global bloom.
 const g=c.createLinearGradient(0,H,0,0);g.addColorStop(0,'#100a07da');g.addColorStop(.36,'#100a0700');g.addColorStop(1,'#0b080638');c.fillStyle=g;c.fillRect(0,0,W,H);
 a.machine.style.visibility='visible';stats.roomFrames++;return true
}
function eligible(item){
 const {i,pic,b}=item,e=ids[i];
 return !!(e&&b.isConnected&&pic.isConnected&&b.querySelector('img')===pic&&!b.classList.contains('locked78')&&(G.Q16Skins?.current(i)||'original')==='original'&&(pic.src.includes(nativeURL(e.name))||i===0&&G.QTiLe999?.nativeDuy(pic))&&pic.complete&&pic.naturalWidth&&G.Q15Team?.available({i,evo:false,skin:'original'}));
}
function paintActor(item,t){
 if(!eligible(item)){item.cv.style.visibility='hidden';item.pic.style.visibility=item.visibility;return false}
 const {cv,pic,b,i}=item,iw=pic.naturalWidth,ih=pic.naturalHeight;
 const r=pic.getBoundingClientRect(),parent=b.getBoundingClientRect();if(!r.width||!r.height)return false;
 const width=pic.offsetWidth,height=pic.offsetHeight,extra=4,dpr=Math.min(2,Math.max(1.75,devicePixelRatio||1));
 // Absolute overlay uses original image box, object-fit and bottom anchor.
 // Canvas retains just 4px bleed above/below for native breathing.
 const w=Math.round(width*dpr),h=Math.round((height+2*extra)*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 cv.style.left=(r.left-parent.left)+'px';cv.style.top=(r.top-parent.top-extra)+'px';cv.style.width=width+'px';cv.style.height=(height+2*extra)+'px';
 const c=cv.getContext('2d'),k=Math.min(width/iw,height/ih),drawingH=ih*k,foot=extra+height,face=(getComputedStyle(pic).scale||'').trim().startsWith('-')?-1:1,x=width*.5+face*(G.QTiLe999?.nativeAxis(pic)??ids[i].anchor)*k;
 c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,width,height+2*extra);
 // Feet stay on the exact original sole anchor, local soft contact only.
 c.save();const ry=Math.max(1.2,drawingH*.012),rx=Math.max(3,drawingH*.12);c.translate(width*.5,foot-.4);c.scale(rx,ry);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'#0b0807b3');g.addColorStop(1,'#0b080700');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
 c.save();c.translate(x,foot);const ok=G.Q15Team.draw(c,{i,skin:'original',evo:false,face,time:t+i*.69,height:drawingH,move:'idle',poseOnly:true,actor20:item.actor,run:0});c.restore();
 if(ok){cv.style.filter=getComputedStyle(pic).filter;cv.style.visibility='visible';pic.style.visibility='hidden';stats.painted++;return true}
 cv.style.visibility='hidden';pic.style.visibility=item.visibility;return false;
}
function tick(now){
 const a=active;if(!a)return;
 if(!showing()||!a.wing.isConnected||a.room!==D.getElementById('room57')){finish();return}
 a.raf=requestAnimationFrame(tick);
 const blocked=!loaded||paused()||D.hidden||a.wing.hidden||!!D.querySelector('dialog[open]')||!a.wing.getBoundingClientRect().height;
 if(blocked){restore(a);a.prev=null;return}
 if(a.prev===null)a.prev=now;if(now-a.prev<1000/24)return;
 a.t+=Math.min(.07,(now-a.prev)/1000);a.prev=now;
 paintMachine(a,a.t);for(const item of a.items)paintActor(item,a.t);
 stats.frames++;stats.last=a.t;
}
function sync(){
 const room=D.getElementById('room57'),wing=room?.querySelector('.paint78.leaf1392');if(active&&(!room||active.wing!==wing))finish();
 if(!showing()||!wing||active||!loaded)return;
 const machine=canvas('hqMachine1460'),items=[...wing.querySelectorAll('.mate57[id]')].map(b=>({b,pic:b.querySelector('img'),i:Number(b.id.split('-')[1])})).filter(a=>a.pic&&ids[a.i]).map(a=>({...a,cv:canvas('hqIdle1460'),visibility:a.pic.style.visibility,actor:{}}));
 if(items.length!==3)return;
 wing.prepend(machine);for(const item of items)item.b.append(item.cv);
 active={room,wing,machine,items,t:0,prev:null,raf:requestAnimationFrame(tick)};
}
const node=D.getElementById('dialog');if(node)new MutationObserver(sync).observe(node,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden']});sync();
G.QHQ1460={get stats(){return{...stats,live:!!active}},get active(){return !!active}};
})();
