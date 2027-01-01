import {makePhotoEnvironment} from './photo-env1459.mjs?v=1502';
/* 14.5.7 · Native field camera, one validated creature per mission.
   Artwork derived from approved in-engine B3 proof and the exact source creature atlas.
   Mission state lives in the existing QReview444 transaction / legacy photo log. */
const G=globalThis;
const W=1672,H=941,PX=80;
const baseRoutes=[
 {id:'b3-main',room:'Cống Ngầm B3 · Cửa cống',subject:{id:'long-mach',label:'Long Mạch',pose:'long-mach444/long-mach0.png',bodyM:11.45,span:1394,anchor:[956,685],bounds:[592,147,1168,685],x:1080,y:733,face:-1,behavior:'Mạch sáng'},plate:'assets/photo1457/b3.webp',spawn:[315,789],cover:{x1:368,x2:505,y1:749,y2:785,poly:[[366,786],[366,700],[390,681],[413,675],[504,678],[507,758],[481,785]]},walk:{x:[100,1572],y:[650,865]},window:[4.5,8],cycle:10},
 {id:'b3-flank',room:'Cống Ngầm B3 · Sàn bảo trì',subject:{id:'long-mach-con',label:'Long Mạch Con',pose:'long-mach444/long-mach-con0.png',bodyM:3.5,span:898,anchor:[600,774],bounds:[161,298,1059,774],x:742,y:722,face:-1,behavior:'Vảy phát sáng'},plate:'assets/photo1457/b3-maintenance.webp',spawn:[525,845],cover:{x1:368,x2:505,y1:749,y2:785,poly:[[366,786],[366,700],[390,681],[413,675],[504,678],[507,758],[481,785]]},walk:{x:[100,1572],y:[650,865]},window:[3.5,7.7],cycle:9},
 // Water-only specimen. A separate authored plate, not the dry B3 floor.
 {id:'ben-basin',room:'Bến Hàm Cá · Khoang nước',subject:{id:'map-loc',label:'Mập Lọc',pose:'long-mach444/map-loc0.png',bodyM:3,span:791,anchor:[600,767],bounds:[188,305,979,767],x:1160,y:772,face:-1,behavior:'Lướt qua vùng sáng'},plate:'assets/photo1457/ben.webp',spawn:[275,789],cover:{x1:327,x2:464,y1:750,y2:786,poly:[[327,786],[327,704],[346,689],[359,680],[464,679],[464,757],[449,785]]},walk:{x:[100,690],y:[650,885]},window:[4.2,8.2],cycle:10.5,water:true}
];
// Only the isolated trial namespace may open the nursery research hunt.
const nursery=G.Q444Trial==='gardenflow1504';
const nurseryRoutes=[
 { ...baseRoutes[0],id:'research-cua1504',environmentId:'b3-main',room:'Cống B3 · Cửa cống',
   subject:{id:'cua-kim-sat',label:'Cua Kìm Sắt',native:true,x:890,y:760,face:-1,behavior:'Càng mở'},cycle:9,window:[3.5,7.8] },
 { ...baseRoutes[1],id:'research-mua1504',environmentId:'b3-flank',room:'Cống B3 · Sàn bảo trì',
   subject:{id:'ma-ao-mua',label:'Ma Áo Mưa',native:true,x:870,y:755,face:-1,behavior:'Áo mưa động'},cycle:9,window:[3.5,7.8] }
];
const routes=nursery?nurseryRoutes:baseRoutes;
const offerField=nursery?'focusNursery1504':'focus1457',offerPrefix=nursery?'nursery1504-':'focus1457-';
const researchShot=shot=>!!(shot&&nurseryRoutes.some(r=>r.id===shot.route&&r.subject.id===shot.id)&&typeof shot.mission==='string'&&/^nursery1504-[0-9a-f]+-\d+$/.test(shot.mission));
const receiptKey=shot=>'photo444/'+shot?.id+(researchShot(shot)?'/nursery1504':shot?.rare?'/rare':'/base');
const routeById=id=>routes.find(r=>r.id===id);
const fresh=()=>({v:1,building:{lab:true},npc:'Dũng',inventory:['Máy ảnh'],shots:[],receipts:{}});
function photo(d=G.QReview444.snapshot()){const n=d.photo?.v===1?d.photo:fresh();if(!Array.isArray(n.shots))n.shots=[];if(!Array.isArray(n.inventory))n.inventory=['Máy ảnh'];if(!n.receipts||typeof n.receipts!=='object')n.receipts={};return n}
function mix(seed,n){let x=(seed^Math.imul(n+1,0x9e3779b1))>>>0;x=Math.imul(x^(x>>>16),0x21f0aaad);x=Math.imul(x^(x>>>15),0x735a2d97);return (x^(x>>>15))>>>0}
function shuffled(seed,round){let v=routes.map(r=>r.id),x=mix(seed,round);for(let i=v.length-1;i>0;i--){x=mix(x,i);let j=x%(i+1);[v[i],v[j]]=[v[j],v[i]]}return v}
function routeAt(seed,seq){const n=routes.length;if(n===2)return shuffled(seed,0)[seq%2];const k=Math.floor(seq/n),order=shuffled(seed,k);if(k>0){const prev=shuffled(seed,k-1);if(order[0]===prev[n-1])[order[0],order[1]]=[order[1],order[0]]}return order[seq%n]}
const validOffer=o=>o?.v===1&&Number.isSafeInteger(o.seed)&&o.seed>=0&&o.seed<=0xffffffff&&Number.isSafeInteger(o.seq)&&o.seq>=0&&o.seq<1000000&&!!routeById(o.route)&&o.route===routeAt(o.seed,o.seq)&&['active','done'].includes(o.status)&&o.id===offerPrefix+o.seed.toString(16)+'-'+o.seq;
function newOffer(){
 const cur=photo()[offerField];
 if(validOffer(cur)&&(cur.status==='active'||photo().livingEvidence?.status==='pending'&&photo().livingEvidence.proof===cur.proof))return cur;
 const seed=validOffer(cur)?cur.seed:crypto.getRandomValues(new Uint32Array(1))[0],seq=validOffer(cur)?cur.seq+1:0;
 const next={v:1,seed,seq,id:offerPrefix+seed.toString(16)+'-'+seq,route:routeAt(seed,seq),status:'active'};
 const ok=G.QReview444.change('photo:offer:'+next.id,d=>{const n=photo(d);if(validOffer(n[offerField])&&n[offerField].status==='active')return false;n[offerField]=next;d.photo=n;return true});
 const stored=photo()[offerField];return ok?next:validOffer(stored)&&stored.status==='active'?stored:null
}
function recordShot(shot,offer){
 if(!shot?.ok||shot.mission!==offer.id||shot.route!==offer.route||shot.id!==routeById(offer.route)?.subject.id||typeof shot.uid!=='string'||!shot.uid||typeof shot.img!=='string'||!shot.img.startsWith('data:image/jpeg;base64,')||shot.img.length>850000)return false;
 return G.QReview444.change('photo:shot:'+shot.uid,d=>{const n=photo(d);if(!validOffer(n[offerField])||n[offerField].id!==offer.id||n[offerField].status!=='active'||n.shots.some(s=>s.mission===offer.id))return false;n.shots.unshift({...shot,capturedDay:G.QReview444.dayKey()});n.shots=n.shots.slice(0,3);d.photo=n;return true})
}
function deliver(shot,offer){
 const crystals=G.QReview444.wallet().crystals;
 const research=nursery&&researchShot(shot),key=receiptKey(shot),before=photo(),repeat=!!before.receipts[key];
 if(!shot?.ok||shot.rare!==true||shot.mission!==offer.id||shot.route!==offer.route||shot.id!==routeById(offer.route)?.subject.id||nursery!==research)return false;
 const ok=G.QReview444.change(repeat?'photo:mission-complete:'+offer.id:'photo:receipt:'+key,d=>{
  const n=photo(d),m=n[offerField],s=n.shots.find(x=>x.uid===shot.uid&&x.mission===offer.id&&x.id===shot.id&&x.route===offer.route&&x.ok===true&&x.rare===true);
  if(!s||!validOffer(m)||m.id!==offer.id||m.status!=='active'||!!n.receipts[key]!==repeat)return false;
  if(!repeat){
   if(research)n.receipts[key]={proof:shot.uid,event:'photo.nursery',subject:shot.id,rare:true,mission:offer.id,route:offer.route};
   else{n.receipts[key]={proof:shot.uid,event:'photo.evidence',subject:shot.id,rare:true};if(!n.inventory.includes('Ống 105 mm'))n.inventory.push('Ống 105 mm')}
  }
  n[offerField]={...m,status:'done',proof:shot.uid};if(!research&&!repeat&&!n.livingEvidence){n.livingEvidence={v:1,proof:shot.uid,species:shot.id,mission:offer.id,status:'pending'}}d.photo=n;return true
 });
 if(!ok)return false;
 // A repeat valid shot may consume the pre-existing daily Mực reprint allowance,
 // but may never create a second species receipt or a Long Mạch mount grant.
 if(!research&&repeat&&G.QReview444.canReprint(shot.uid))G.QReview444.reprintPhoto(shot.uid);
 return {repeat,research,ink:G.QReview444.wallet().crystals===crystals+1}
}
let current=null;
export function enter(done){
 if(current||typeof done!=='function'||!G.QReview444||!G.Q15Team)return false;
 let offer=newOffer();if(!offer)return false;
 const host=document.createElement('dialog');host.id='photoReview444';host.style.cssText='position:fixed;inset:0;width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#101710;overflow:hidden';
 const pane=document.createElement('div');host.append(pane);const shadow=pane.attachShadow({mode:'open'});
 const world=document.createElement('canvas');world.width=W;world.height=H;const c=world.getContext('2d',{alpha:false});
 let F=routeById(offer.route),subject=F.subject,cover=F.cover;const actor={},keys=new Set(),life=new AbortController(),reduce=matchMedia('(prefers-reduced-motion:reduce)');
 const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));let im=new Image(),bg=new Image(),environment=()=>{};
 let p,raf=0,last=0,lastPaint=0,drag=null,noticeUntil=0,view={x:0,y:0,w:W,h:H},rendered=false,closed=false,loading=true,reviewMode=false,reviewIndex=0;
 const reset=()=>{p={x:F.spawn[0],y:F.spawn[1],face:F.spawn[0]>cover.x2?-1:1,crouch:false,aim:false,t:0,still:0,walk:false,shot:null,message:'',aimDX:0,aimDY:0};keys.clear();last=0;lastPaint=0;noticeUntil=0;rendered=false;reviewMode=false};
 reset();
 const root=document.createElement('div');root.id='photoFocus1457';root.innerHTML='<style>'+
 '#photoFocus1457{position:fixed;inset:0;z-index:100000;background:#101710;color:#eddfb9;font:700 14px/1.2 BangDo444;overflow:hidden;isolation:isolate;touch-action:none}#photoFocus1457 *{box-sizing:border-box}#photoFocus1457 canvas{position:absolute;inset:0;width:100%;height:100%;display:block}#photoFocus1457 button{font:700 15px/1.12 BangDo444;color:#f2dfb7;background:#212a1ee8;border:1px solid #9b8054;min-height:44px;min-width:44px;padding:6px 9px;cursor:pointer}#photoFocus1457 header{position:absolute;left:0;right:0;top:0;padding:max(8px,env(safe-area-inset-top)) 12px 12px;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:12px;align-items:center;background:linear-gradient(180deg,#11180ee8,#11180e8c 72%,transparent);pointer-events:none}#photoFocus1457 header button{pointer-events:auto}#photoFocus1457 .title1457{min-width:0}#photoFocus1457 .title1457 b{display:block;font:750 clamp(20px,3vw,30px)/1 ButDe444;color:#f2e1b6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#photoFocus1457 .title1457 small{font:700 11px/1.1 BangDo444;display:block;color:#c7d69a;margin-top:3px;letter-spacing:.06em}#photoFocus1457 .count1457{color:#e4d3a4;white-space:nowrap}#photoFocus1457 .goal1457{position:absolute;left:13px;top:71px;max-width:75%;border-left:3px solid #b8d282;padding:7px 10px;background:#141d13db;text-shadow:0 2px #10130c;pointer-events:none}#photoFocus1457 .goal1457 b{display:block;font:750 18px/1.1 ButDe444;color:#e8dda7}#photoFocus1457 .goal1457 span{display:block;font-size:12px;margin-top:3px;color:#cbd8a4}#photoFocus1457 footer{position:absolute;left:0;right:0;bottom:0;padding:12px 12px max(14px,env(safe-area-inset-bottom));display:flex;align-items:center;justify-content:space-between;gap:8px;background:linear-gradient(0deg,#11180ef0,#11180eab 75%,transparent)}#photoFocus1457 #primary1457{min-height:54px;min-width:116px;max-width:154px;border:0;background:url('+new URL('../tieu-ban-chien/asset/khung/a-het.webp',document.baseURI).href+') center/100% 100% no-repeat;font:750 20px/1 ButDe444;text-shadow:1px 2px #3c1d11}#photoFocus1457 #cover1457{min-width:65px}#photoFocus1457 #cover1457[aria-pressed=true]{border-color:#cfe88d;color:#d9eda6;background:#35472c}#photoFocus1457 .focus1457{position:absolute;inset:20% 20% 16%;pointer-events:none;display:none}#photoFocus1457.aim .focus1457{display:block}#photoFocus1457 .focus1457 i{position:absolute;width:22px;height:22px;border:2px solid #eadfb3}#photoFocus1457 .focus1457 i:nth-child(1){left:0;top:0;border-right:0;border-bottom:0}#photoFocus1457 .focus1457 i:nth-child(2){right:0;top:0;border-left:0;border-bottom:0}#photoFocus1457 .focus1457 i:nth-child(3){left:0;bottom:0;border-right:0;border-top:0}#photoFocus1457 .focus1457 i:nth-child(4){right:0;bottom:0;border-left:0;border-top:0}#photoFocus1457 .focus1457 b{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);color:#f4dfb7;font:24px BangDo444}#photoFocus1457 .focus1457 small{position:absolute;right:0;bottom:4px;color:#c8deb4;font:700 12px BangDo444}#photoFocus1457.ready .focus1457 i{border-color:#d7ee9a}#photoFocus1457 .review1457{display:none;position:absolute;inset:12% 5%;background:#1b2118f5;border:1px solid #aa8a5a;padding:12px;flex-direction:column;gap:9px;box-shadow:0 0 0 100vmax #0c100cb7}#photoFocus1457.review .review1457{display:flex}#photoFocus1457 .review1457 img{width:100%;min-height:0;flex:1;object-fit:contain;background:#111810;border:4px solid #c6ad80}#photoFocus1457 .review1457 h2{font:750 23px ButDe444;margin:0;color:#d6e9a3}#photoFocus1457 .review1457 button{align-self:flex-end} @media(orientation:landscape){#photoFocus1457 footer{padding:7px 12px}#photoFocus1457 .focus1457{inset:20% 29% 20%}}'+
 '</style><canvas aria-label="Hiện trường săn ảnh"></canvas><header><button id="cityReturn">‹ Về</button><div class="title1457"><b>SĂN ẢNH</b><small id="room1457">ĐANG VÀO CẢNH...</small></div><button type="button" id="album1457" class="count1457" aria-label="Mở ảnh đã chụp">Ảnh 0/1</button></header><section class="goal1457"><b id="subject1457">Kèo săn ảnh</b><span id="hint1457"></span></section><button id="sighting1457" hidden aria-label="Giơ máy hướng về dị thể"><canvas width="240" height="148" aria-hidden="true"></canvas><span>Dị thể →</span></button><div class="focus1457"><i></i><i></i><i></i><i></i><b>+</b><small>55 mm</small></div><footer><button id="cover1457" aria-pressed="false">Núp</button><button id="primary1457">Giơ máy</button></footer><section class="review1457"><h2 id="reviewTitle1457">Khoảnh khắc hiếm</h2><img alt="Ảnh thật do Dũng chụp"><p id="reviewNote1457"></p><div class="reviewActions1457"><button id="prev1457">‹ Ảnh</button><button id="next1457">Ảnh ›</button><a id="save1457" download>↓ JPEG</a><button id="again1457">Quay lại</button><button id="give1457">Nộp ảnh</button></div></section>';
 const finishStyle=document.createElement('style');
 finishStyle.textContent='#photoFocus1457 #cover1457,#photoFocus1457 #cityReturn{border:0!important;background:url('+new URL('../tieu-ban-chien/asset/khung/nut.webp',document.baseURI).href+') center/100% 100% no-repeat;color:#f2dfb7;text-shadow:0 2px #281a0f;min-width:72px;padding:8px 13px}#photoFocus1457 #cover1457[aria-pressed=true]{background-image:url('+new URL('../tieu-ban-chien/asset/khung/nut-xanh.webp',document.baseURI).href+')!important}#photoFocus1457 .focus1457 small{background:#11180e9c;padding:2px 5px}#photoFocus1457 .focus1457{inset:16% 5% 14%}@media(orientation:landscape){#photoFocus1457 .focus1457{inset:13% 15% 15%}}';
 finishStyle.textContent += '#photoFocus1457 .title1457 small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#photoFocus1457 .review1457{inset:0!important;margin:auto;width:min(660px,calc(100vw - 24px));height:max-content;max-height:calc(100dvh - 24px);padding:12px 14px;align-items:stretch;overflow:auto;background:linear-gradient(135deg,#252a1e,#161d14);border:1px solid #b59865}#photoFocus1457 .review1457 img{align-self:center;width:auto;max-width:100%;height:auto;max-height:calc(100dvh - 125px);flex:none;background:none;object-fit:contain;border:4px solid #c6ad80}#photoFocus1457 .review1457 h2{color:#e5e9b6;margin:0;font:750 22px/1.1 ButDe444}#photoFocus1457 .review1457 button{min-height:44px;background:url('+new URL('../tieu-ban-chien/asset/khung/nut.webp',document.baseURI).href+') center/100% 100% no-repeat;border:0;padding:8px 14px;color:#f3dfb0}';
 finishStyle.textContent+='#photoFocus1457 .review1457{max-height:calc(100dvh - 18px);overflow-y:auto}#photoFocus1457.review .review1457{inset:var(--photoTop,72px) 0 0!important;max-height:calc(100dvh - var(--photoTop,72px) - 12px)}#photoFocus1457 .review1457 img{max-height:calc(100dvh - 210px)}#photoFocus1457 #reviewNote1457{font:700 13px/1.7 BangDo444;margin:0;padding-block:3px;color:#d9d5b0}#photoFocus1457 .reviewActions1457{display:flex;flex-wrap:wrap;gap:5px;align-items:center;justify-content:flex-end}#photoFocus1457 .reviewActions1457 a{font:700 14px BangDo444;color:#d9ebac;padding:12px 6px;min-height:44px}#photoFocus1457 #give1457{background-image:url('+new URL('../tieu-ban-chien/asset/khung/nut-xanh.webp',document.baseURI).href+')!important}#photoFocus1457 button:disabled{opacity:.5;cursor:not-allowed}#photoFocus1457 .review1457 [hidden]{display:none!important}#photoFocus1457 header{gap:7px}#photoFocus1457 #album1457{font-size:13px;min-width:67px;padding:7px 8px}#photoFocus1457 .goal1457{max-width:82%}#photoFocus1457 .title1457 small{font-size:10px}#photoFocus1457 #cityReturn{white-space:normal;line-height:1.1;max-width:100px}#photoFocus1457 .focus1457 small{pointer-events:none}#photoFocus1457 .review1457 h2{line-height:1.15}@media(max-width:390px){#photoFocus1457 #cityReturn{min-width:58px;max-width:83px;padding-inline:5px}#photoFocus1457 header{gap:5px;padding-inline:7px}#photoFocus1457 #primary1457{min-width:100px}}';finishStyle.textContent+='#photoFocus1457 #sighting1457{position:absolute;right:10px;top:133px;width:clamp(106px,33vw,145px);height:auto;min-height:80px;padding:4px 4px 6px;display:grid;gap:4px;background:#111910e8;border:1px solid #97a86b;border-radius:0;box-shadow:0 2px 8px #070a04a8;font:700 12px BangDo444;color:#d6e9aa}#photoFocus1457 #sighting1457[hidden]{display:none!important}#photoFocus1457 #sighting1457 canvas{position:static;display:block;width:100%;height:auto;border:1px solid #8f8058}#photoFocus1457.aim #sighting1457,#photoFocus1457.review #sighting1457{display:none!important}@media(orientation:landscape){#photoFocus1457 #sighting1457{display:none!important}}';root.append(finishStyle);
const actSkin1464=document.createElement('style');actSkin1464.textContent='/* 1464 : aperture lab plate, field report and actual album. */\n#photoFocus1457{--act-ticket:url(assets/ink-ui444-ticket.svg);--act-plate:url(assets/ink-ui444-labplate.svg);--act-paper:url(assets/lab-paper444.webp);--act-red:url(../tieu-ban-chien/asset/khung/nut-do.webp);--act-green:url(../tieu-ban-chien/asset/khung/nut-xanh.webp)}\n#photoFocus1457 header{background:linear-gradient(0deg,#0c170d30,#12160f20),var(--act-plate) center/100% 100% no-repeat;border-bottom:1px solid #aa8859;box-shadow:0 2px 0 #10170d}\n#photoFocus1457 .title1457 b{color:#f8daa4;text-shadow:0 2px #1d1b10}\n#photoFocus1457 button:not(#sighting1457){background:var(--act-ticket) center/100% 100% no-repeat;border:1px solid transparent;box-shadow:none;color:#f6e1b7}\n#photoFocus1457 :is(#primary1457,#give1457,#begin){background:var(--act-red) center/100% 100% no-repeat!important;border-color:transparent;color:#fff0c8!important}\n#photoFocus1457 #cover1457[aria-pressed=true]{background:var(--act-green) center/100% 100% no-repeat;color:#e0f3af}\n#photoFocus1457 .goal1457{background:linear-gradient(90deg,#2e2117ec,#182419ee),var(--act-paper) center/220px repeat;border:1px solid #b58b52;border-left:3px solid #d0e389;box-shadow:0 2px #12160e}\n#photoFocus1457 .goal1457>b{color:#ffe0a6}\n#photoFocus1457 :is(.review1457,.brief1457){background:linear-gradient(140deg,#291e13f1,#1a281bf4),var(--act-paper) center/300px repeat;border:1px solid #b68f5a;box-shadow:inset 0 0 0 2px #19150c,inset 0 0 0 3px #ad7e4b,0 10px 30px #050a05cc}\n#photoFocus1457 .proofChoice444{border-top:1px dashed #c7a360}\n\n\n#photoFocus1457 button:focus-visible{outline:2px solid #d7f59e;outline-offset:-3px}\n#photoFocus1457 footer{background:linear-gradient(0deg,#100e0ce5,#121b1066 70%,transparent),var(--act-plate) center bottom/100% 57px no-repeat}\n';root.append(actSkin1464);
const typography1465=document.createElement('style');typography1465.textContent='/* 1465 • title and label legibility only, preserve accepted plates. */\n#photoFocus1457 .title1457 b{font-size:clamp(17px,4.25vw,23px);line-height:1.6;letter-spacing:0;overflow:visible;text-overflow:clip}\n#photoFocus1457 .title1457 small{font-size:clamp(10px,2.5vw,11px);line-height:1.6;letter-spacing:0;white-space:normal;overflow:visible;text-overflow:clip;overflow-wrap:normal;margin-top:0}\n#photoFocus1457 header{gap:7px;padding-top:max(6px,env(safe-area-inset-top));padding-bottom:6px}\n#photoFocus1457 header button{font-size:clamp(12px,3.1vw,15px);line-height:1.4;white-space:normal;padding-inline:7px;max-width:105px}\n#photoFocus1457 .goal1457 b{font-size:clamp(16px,4.4vw,19px);line-height:1.65}\n#photoFocus1457 .goal1457 span,#photoFocus1457 #hint1457{font-size:clamp(12px,3.2vw,14px);line-height:1.6}\n#photoFocus1457 #primary1457{font-size:clamp(17px,4.6vw,20px);line-height:1.28}\n#photoFocus1457 footer button{line-height:1.3}\n#photoFocus1457 :is(.review1457,.brief1457) h2{font-size:clamp(20px,5.4vw,25px);line-height:1.6}\n#photoFocus1457 :is(.review1457,.brief1457) :is(p,button,a),#photoFocus1457 .proofChoice444 :is(p,small,b){line-height:1.55}\n#photoFocus1457 .reviewActions1457 a,#photoFocus1457 .reviewActions1457 button{font-size:clamp(13px,3.5vw,15px);white-space:normal;overflow-wrap:normal}\n@media(max-width:350px){\n #photoFocus1457 header{gap:4px;padding-inline:5px}\n #photoFocus1457 header button{font-size:12px;padding-inline:5px;max-width:78px}\n #photoFocus1457 .title1457 b{font-size:17px}\n #photoFocus1457 .title1457 small{font-size:10px}\n}\n';root.append(typography1465);
 const proofChoice=document.createElement('section');proofChoice.className='proofChoice444';proofChoice.hidden=true;proofChoice.innerHTML='<h3>BẰNG CHỨNG SỐNG</h3><p>Ảnh này sẽ chỉ đường cho một kèo săn.</p><div><button type="button" data-evidence="chusau"><b>Báo Chú Sáu</b><small>Soi âm bản · đòn đầu +50%</small></button><button type="button" data-evidence="pho"><b>Cảnh báo phố</b><small>Tiệm sửa xe · bớt 1 quái</small></button></div>';root.querySelector('.reviewActions1457').before(proofChoice);
 finishStyle.textContent+='#photoFocus1457 .proofChoice444{flex:0 0 auto;border-top:1px solid #ad9362;padding:8px 0 0;display:grid;gap:4px;color:#f1dfb4}#photoFocus1457 .proofChoice444 h3{margin:0;color:#dbeaaa;font:750 18px/1 ButDe444}#photoFocus1457 .proofChoice444 p{margin:0;font:700 13px/1.2 BangDo444}#photoFocus1457 .proofChoice444 div{display:grid;grid-template-columns:1fr 1fr;gap:7px}#photoFocus1457 .proofChoice444 button{min-height:56px;display:grid;gap:2px;align-content:center;text-align:left;padding:8px 13px}#photoFocus1457 .proofChoice444 b{font:750 16px/1 ButDe444}#photoFocus1457 .proofChoice444 small{font:700 11px/1.2 BangDo444;color:#d7c9a6}#photoFocus1457.evidencePending .review1457 img{max-height:calc(100dvh - 320px)}#photoFocus1457.evidencePending .reviewActions1457{display:none}';
 proofChoice.onclick=e=>{const choice=e.target.closest('[data-evidence]')?.dataset.evidence;if(!['chusau','pho'].includes(choice))return;const old=photo().livingEvidence;if(old?.status!=='pending')return;if(G.QReview444.change('living-evidence:choice:'+old.proof,d=>{const n=photo(d),v=n.livingEvidence;if(v?.status!=='pending'||v.proof!==old.proof||n.receipts['photo444/'+v.species+'/rare']?.proof!==v.proof)return false;n.livingEvidence={...v,status:'ready',choice};d.photo=n;return true})){showReview(reviewIndex,choice==='chusau'?'Đã báo Chú Sáu. Lối Soi âm bản sẽ xuất hiện trong kèo săn tới.':'Đã cảnh báo phố. Lối Tiệm sửa xe sẽ xuất hiện trong kèo săn tới.')}else $('#reviewNote1457').textContent='Chưa gửi được. Thử lại.'};
 const $=q=>root.querySelector(q);
 const cv=root.firstElementChild?.tagName==='CANVAS'?root.firstElementChild:root.querySelector(':scope > canvas'),sighting=$('#sighting1457'),sightCtx=sighting.querySelector('canvas').getContext('2d'),g=cv.getContext('2d',{alpha:false}),hint=$('#hint1457'),primary=$('#primary1457'),coverButton=$('#cover1457');
 // The brief lives on the scene. Nothing covers the stick or stops a player
 // from trying the first action immediately.
 const guideKey='q444-photo-brief-1502';
 let guideOpen=true;
 try{guideOpen=G.Q98Save.local.getItem(guideKey)!=='1'}catch{}
 const card=$('.goal1457');
 card.insertAdjacentHTML('beforeend',`
  <button type="button" id="guide1502" aria-controls="steps1502" aria-label="Hướng dẫn săn ảnh">?</button>
  <ol id="steps1502">
   <li><i>1</i><span>Kéo cần tới thùng gỗ rồi <b>Núp</b>.</span></li>
   <li><i>2</i><span><b>Giơ máy</b> rồi giữ yên.</span></li>
   <li><i>3</i><span>Khung xanh thì <b>Chụp</b> và <b>Nộp ảnh</b>.</span></li>
  </ol>
  <div class="meter1502" aria-hidden="true"><i></i></div>`);
 const help=$('#guide1502'),steps=$('#steps1502'),meter=$('.meter1502 i');
 const pin=document.createElement('span');pin.id='hide1502';pin.setAttribute('aria-hidden','true');
 const center=document.createElement('button');center.id='center1502';center.textContent='Căn lại';center.hidden=true;
 const retry=document.createElement('button');retry.id='retry1502';retry.textContent='Tải lại cảnh';retry.hidden=true;
 root.insertBefore(pin,$('footer'));$('footer').insertBefore(center,primary);card.append(retry);
 const ui=document.createElement('style');
 ui.textContent=`
 #photoFocus1457 {--edge1502:clamp(8px,3.2vw,16px);--photoTop:66px}
 #photoFocus1457 .goal1457{top:var(--photoTop);left:var(--edge1502);padding:6px 11px 8px 11px;min-width:147px;max-width:calc(100% - 2 * var(--edge1502));line-height:1.3;z-index:2}
 #photoFocus1457 .goal1457>b{padding-right:39px;line-height:1.55}
 #photoFocus1457 #hint1457{max-width:60vw;line-height:1.45;margin:1px 0;color:#e2eab5;font-size:clamp(13px,3.55vw,15px)}
 #photoFocus1457 #guide1502{position:absolute;top:0;right:0;min-width:42px;width:42px;height:42px;min-height:42px;pointer-events:auto;background:none!important;color:#d1e99a!important;font:800 19px ButDe444;padding:0}
 #photoFocus1457 #steps1502{list-style:none;margin:5px 0 0;padding:5px 0 0;border-top:1px solid #a1824d97}
 #photoFocus1457 #steps1502 li{display:flex;gap:7px;align-items:baseline;padding-block:2px;color:#f5e6bf}
 #photoFocus1457 #steps1502 span{font:700 clamp(13px,3.5vw,15px)/1.48 BangDo444;color:inherit;margin:0}
 #photoFocus1457 #steps1502 b{display:inline;font:inherit;color:#cdec8e}
 #photoFocus1457 #steps1502 i{display:inline-block;min-width:18px;border:1px solid #ae895b;text-align:center;color:#f6d48d;font:700 13px/1.28 BangDo444}
 #photoFocus1457 #steps1502 .now i{background:#bdd581;color:#16231a}
 #photoFocus1457 #sighting1457{top:var(--photoTop);width:clamp(84px,26vw,128px);min-height:0;right:var(--edge1502)}
 #photoFocus1457.expanded1502 #sighting1457{top:calc(var(--photoTop) + var(--card1502) + 8px)}
 #photoFocus1457:not(.aim) footer{justify-content:flex-end;gap:clamp(5px,2vw,20px);padding-right:max(11px,env(safe-area-inset-right))}
 #photoFocus1457 .focus1457 b{position:fixed;opacity:.86}
 @media(max-width:360px){#photoFocus1457 #primary1457{min-width:89px;padding-inline:7px}#photoFocus1457 #cover1457{min-width:60px;padding-inline:6px}}
 @media(orientation:landscape){#photoFocus1457 .focus1457{inset:calc(var(--photoTop) + 4px) 18% 19%}}
 #photoFocus1457 .meter1502{position:absolute;bottom:0;left:0;right:0;height:3px;background:#160e07;display:none}
 #photoFocus1457.aim .meter1502{display:block}
 #photoFocus1457 .meter1502 i{display:block;transform-origin:left;height:100%;background:#e2a855}
 #photoFocus1457.ready .meter1502 i{background:#bef86c}
 #photoFocus1457.ready #primary1457{background:var(--act-green) center/100% 100% no-repeat!important;color:#e4ffad!important;filter:drop-shadow(0 0 6px #acdf6d85)}
 #photoFocus1457.ready .focus1457 i{border-color:#bfff78;border-width:3px}
 #photoFocus1457 #hide1502{position:absolute;transform:translate(-50%,-100%);pointer-events:none;padding:2px 7px;color:#e9fbbb;background:#131d13de;border-bottom:1px solid #d2e99d;font:700 14px/1.4 BangDo444;white-space:nowrap;filter:drop-shadow(0 2px 3px #0009)}
 #photoFocus1457 #hide1502::after{content:'';position:absolute;left:50%;top:100%;transform:translateX(-50%);border:7px solid transparent;border-top-color:#d2e99d}
 #photoFocus1457 #center1502{min-width:0;padding-inline:8px;max-width:29vw}
 #photoFocus1457 #retry1502{pointer-events:auto;display:block}
 #photoFocus1457 [hidden],#photoFocus1457.review :is(.goal1457,footer,.focus1457,#center1502,#hide1502){display:none!important}
 
 #photoFocus1457 .review1457{overflow:auto;overscroll-behavior:contain;touch-action:pan-y;z-index:5}
 #photoFocus1457.review{touch-action:pan-y}
 #photoFocus1457 .reviewActions1457{display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px}
 #photoFocus1457 .reviewActions1457>*{text-align:center}
 #photoFocus1457 .reviewActions1457 button{padding:6px 5px;align-self:stretch;min-width:0}
 #photoFocus1457 #again1457{grid-column:1/2}
 #photoFocus1457 #give1457{grid-column:2/4}
 #photoFocus1457 .review1457 img{max-height:max(78px,calc(100dvh - 258px))}
 #photoFocus1457.evidencePending .review1457 img{max-height:max(76px,calc(100dvh - 334px))}
 @media(orientation:portrait){
  #photoFocus1457:not(.aim):not(.expanded1502) #hint1457{max-width:55vw}
  #photoFocus1457 .focus1457{inset:23% 4% 16%}
 }
 @media(max-height:490px) and (orientation:landscape){
  #photoFocus1457 #steps1502 span{font-size:12px}
  #photoFocus1457 .goal1457{padding-block:3px;max-width:43vw}
  #photoFocus1457 .goal1457>b{font-size:15px}
  #photoFocus1457 #steps1502{margin:0;padding:1px 0}
  #photoFocus1457 .review1457{display:none}
  #photoFocus1457.review .review1457{display:grid;grid-template-columns:38% 1fr;align-items:center}
  #photoFocus1457 .review1457 img{grid-column:1;grid-row:1/5;max-height:calc(100dvh - 60px)!important}
  #photoFocus1457 .review1457 h2{font-size:17px;line-height:1.3}
 }
 `;
 root.append(ui);
 function fitHUD(){
  root.style.setProperty('--photoTop',($('header').offsetHeight+7)+'px');
  root.style.setProperty('--card1502',card.offsetHeight+'px');
 }
 function brief(open,remember=false){
  guideOpen=open;steps.hidden=!open;root.classList.toggle('expanded1502',open);
  help.setAttribute('aria-expanded',String(open));help.textContent=open?'×':'?';fitHUD();
  if(remember)try{G.Q98Save.local.setItem(guideKey,'1')}catch{}
 }
 help.onclick=()=>brief(!guideOpen,true);
 const dismiss=()=>{if(guideOpen)brief(false,true)};
 let walk=[],raiseAtCover=false,ax=0,ay=0;
 function clearInput(){
  keys.clear();drag=null;walk=[];raiseAtCover=false;
  control.reset();
 }
 const control=G.QStick1502.mount(root,{
  enabled:()=>!closed&&!p.aim&&!reviewMode&&!loading,
  tilt:.55,onStart:()=>{keys.clear();walk=[];raiseAtCover=false;p.message='';dismiss()},
  onMove:(x,y)=>{ax=x;ay=y}
 });
 const atCover=()=>p.x<cover.x1-11&&p.x>=cover.x1-95&&Math.abs(p.y-cover.y2)<80;
 const quiet=()=>p.crouch&&atCover()&&!walk.length&&!p.walk;
 function aim(on){
  clearInput();p.aim=on;p.aimDX=p.aimDY=p.still=0;p.message='';paint();updateHUD();
 }
 // From either side of the crate, use the clear aisle in front of it.
 // Walking, moving the stick or pressing Stop cancels the approach.
 function hide(raise=false){
  if(loading||reviewMode)return;
  dismiss();clearInput();p.message='';p.still=0;p.walk=false;
  if(atCover()){p.face=1;p.crouch=true;aim(raise);return}
  const x=cover.x1-54,y=cover.y2+7,aisle=cover.y2+43;
  p.crouch=false;raiseAtCover=raise;
  if(p.x<=cover.x1-12)walk.push([x,y]);
  else{
   if(p.x>=cover.x2+12)walk.push([p.x,aisle]);
   else if(p.y<=cover.y1)walk.push([x,p.y]);
   if(p.y>cover.y1||p.x>=cover.x2+12)walk.push([x,aisle]);
   walk.push([x,y]);
  }
  updateHUD();
 }
 function approach(dt){
  const [x,y]=walk[0],dx=x-p.x,dy=y-p.y,d=Math.hypot(dx,dy/.55),k=d?Math.min(1,dt*225/d):1;
  const u=p.x+dx*k,v=p.y+dy*k;
  if(!free(u,v)){clearInput();p.walk=false;return}
  if(Math.abs(dx)>.1)p.face=Math.sign(dx);p.walk=true;p.x=u;p.y=v;p.still=0;
  if(k===1)walk.shift();
  if(!walk.length){p.walk=false;p.face=1;p.crouch=atCover();aim(p.crouch&&raiseAtCover)}
 }
 center.onclick=()=>aim(true);
 retry.onclick=()=>{if(loading&&!retry.hidden)loadRoute()};

 const phase=()=>p.t%F.cycle;
 const rare=()=>phase()>=F.window[0]&&phase()<=F.window[1];
 const scaleOf=()=>PX*subject.bodyM/subject.span;
 let nativeFrames=null;
 const still=()=>reduce.matches||document.body.classList.contains('ui57-still')||!!G.Q4J?.state?.reduce;
 function poseState(){return{x:subject.x+(F.water&&!still()?Math.sin(p.t*.5)*55:0),y:subject.y+(F.water&&!still()?Math.sin(p.t*.5)*9:0),face:subject.face}}
 function subjectBounds(){const a=poseState(),s=scaleOf(),[l,t,r,b]=subject.bounds,[ax,ay]=subject.anchor;return{l:a.x+Math.min((l-ax)*s*a.face,(r-ax)*s*a.face),r:a.x+Math.max((l-ax)*s*a.face,(r-ax)*s*a.face),t:a.y+(t-ay)*s,b:a.y+(b-ay)*s}}
 const frameOk=()=>{const b=subjectBounds(),m=.035;return b.l>=view.x+view.w*m&&b.r<=view.x+view.w*(1-m)&&b.t>=view.y+view.h*m&&b.b<=view.y+view.h*(1-m)};
 const ready=()=>!loading&&p.aim&&quiet()&&p.still>=.7&&rare()&&frameOk();
 function project(){
  // Leave the full apron visible above the action bar and clear of the stick.
  // The viewfinder and the resulting photo always use the entire screen.
  const sw=root.clientWidth||innerWidth,full=root.clientHeight||innerHeight;
  const sh=p.aim?full:Math.max(1,full-(sw>full?54:40)),aspect=sw/sh;let w,h,x,y;
  if(cv.style.height!==sh+'px')cv.style.height=sh+'px';
  if(p.aim){
   // On extra-tall screens keep the entire subject in frame. When the plate
   // is shorter than the screen, fit it without stretching the saved image.
   const big=subject.id==='long-mach';
   w=Math.max(big?452:322,(big?550:398)*aspect);
   h=Math.min(H,w/aspect);w=Math.min(w,W);
   const b=subjectBounds();x=clamp((b.l+b.r)*.5-w*.5+p.aimDX,0,W-w);y=clamp((b.t+b.b)*.5-h*.5+p.aimDY,0,H-h);
  }else{
   // Keep Dũng at least 78 CSS pixels high on small screens.
   h=Math.min(H,W/aspect,sh*1.7);w=h*aspect;
   x=clamp(p.x-w*(sw<sh?.44:.30),0,W-w);y=(H-h)*.91;
  }
  return{x,y,w,h}
 }
 function drawShadow(x,y,rx,ry,alpha){c.save();c.translate(x,y);c.scale(1,ry/rx);const sh=c.createRadialGradient(0,0,2,0,0,rx);sh.addColorStop(0,'rgba(6,10,8,'+alpha+')');sh.addColorStop(1,'rgba(6,10,8,0)');c.fillStyle=sh;c.fillRect(-rx,-rx,2*rx,2*rx);c.restore()}
 function glow(x,y,r,opacity){c.save();c.translate(x,y);c.scale(1,.22);const gg=c.createRadialGradient(0,0,0,0,0,r);gg.addColorStop(0,'rgba(64,214,198,'+opacity+')');gg.addColorStop(1,'rgba(64,214,198,0)');c.fillStyle=gg;c.fillRect(-r,-r,r*2,r*2);c.restore()}
 function paint(){
  if(loading||closed)return;
  c.setTransform(1,0,0,1,0,0);c.drawImage(bg,0,0,W,H);environment(c,p.t,still());
  const s=scaleOf(),a=poseState(),dy=still()?0:Math.sin(p.t*1.3)*2;
  if(nativeFrames)im=nativeFrames[still()?0:Math.floor(p.t*8)%nativeFrames.length];
  if(F.water){
   // The shark is in the basin, never on the quay. Light moving across the
   // already-painted water plus native alpha silhouette, no monster redraw.
   drawShadow(a.x,a.y-22,145,28,.21);glow(a.x,a.y-8,150,rare()?.17:.06);
   c.save();c.translate(a.x,a.y+dy);c.scale(a.face,1);c.globalAlpha=.93;c.drawImage(im,-subject.anchor[0]*s,-subject.anchor[1]*s,im.width*s,im.height*s);c.restore();
   // Repaint the SAME water pixels across the submerged lower third; a
   // graded strip mask retains the exact silhouette beneath the surface.
   const wb=subjectBounds(),line=wb.t+(wb.b-wb.t)*.56;
   for(let y=line;y<wb.b+3;y+=4){
    const depth=(y-line)/(wb.b-line),band=clamp(.10+depth*.73,0,.82);
    c.save();c.beginPath();c.rect(wb.l-8,y,wb.r-wb.l+16,4.1);c.clip();c.globalAlpha=band;c.drawImage(bg,0,0,W,H);c.restore();
   }
   c.save();c.strokeStyle='#9edbc0';c.lineWidth=1.7;
   for(let j=0;j<9;j++){let x=a.x-129+j*31,y=line+9*Math.sin(j*.85)+(still()?0:Math.sin(p.t*1.7+j)*2);c.globalAlpha=.19+.16*Math.cos(j*.42);c.beginPath();c.moveTo(x-17,y);c.quadraticCurveTo(x,y-2.5,x+17,y);c.stroke()}c.restore();
  }else{
   const radius=subject.native?Math.max(22,(subjectBounds().r-subjectBounds().l)*.38):subject.id==='long-mach'?112:108;
   drawShadow(a.x,a.y+1,radius,17,.40);glow(a.x,a.y+7,radius*1.43,rare()?.14:.045);
   c.save();c.beginPath();c.rect(a.x-230,a.y,460,47);c.clip();c.translate(a.x,a.y+1);c.scale(a.face,-.17);c.globalAlpha=.09;c.drawImage(im,-subject.anchor[0]*s,-subject.anchor[1]*s,im.width*s,im.height*s);c.restore();
   c.save();c.translate(a.x,a.y+dy);c.scale(a.face,1);c.drawImage(im,-subject.anchor[0]*s,-subject.anchor[1]*s,im.width*s,im.height*s);c.restore();
  }
  // The viewfinder observes the subject; the photographer is not in his own photo.
  if(!p.aim){
   drawShadow(p.x,p.y+1,20,5,.48);c.save();c.translate(p.x,p.y);
   (G.Q73Rig||G.Q15Team).draw(c,{i:1,skin:G.Q16Skins?.current(1)??'original',evo:false,height:1.67*PX,face:p.face,time:p.t,move:p.walk?'walk':'idle',actor20:actor,cycle:p.t*1.7,run:p.walk?1:0,creep:p.crouch&&p.walk,still:still(),sit:p.crouch&&!p.walk?'quy':undefined,poseOnly:true});c.restore();
   if(p.y<cover.y2-4){c.save();c.beginPath();cover.poly.forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](x,y));c.closePath();c.clip();c.drawImage(bg,0,0,W,H);c.restore()}
  }
  view=project();const dpr=Math.min(devicePixelRatio||1,2,1600/Math.max(root.clientWidth,root.clientHeight)),w=Math.max(1,Math.round(root.clientWidth*dpr)),h=Math.max(1,Math.round(cv.clientHeight*dpr));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}const fit=Math.min(w/view.w,h/view.h),dw=fit*view.w,dh=fit*view.h;
  if(dw<w-.5||dh<h-.5){g.fillStyle='#0e1510';g.fillRect(0,0,w,h)}
  g.drawImage(world,view.x,view.y,view.w,view.h,(w-dw)/2,(h-dh)/2,dw,dh);rendered=true;
  if(p.aim){
   const bb=subjectBounds(),aim=$('.focus1457 b');
   const cx=(w-dw)/2+((bb.l+bb.r)/2-view.x)*fit,cy=(h-dh)/2+((bb.t+bb.b)/2-view.y)*fit;
   aim.style.left=(cx*root.clientWidth/w)+'px';aim.style.top=(cy*root.clientHeight/h)+'px';
  }
  const bb=subjectBounds(),outside=bb.l>=view.x+view.w||bb.r<=view.x;
  const hideSight=!!(p.aim||!outside||root.clientWidth>=root.clientHeight);if(sighting.hidden!==hideSight)sighting.hidden=hideSight;
  if(!sighting.hidden){const sw=Math.max(440,(bb.r-bb.l)*1.1),sh=sw*148/240,sx=clamp((bb.l+bb.r-sw)/2,0,W-sw),sy=clamp((bb.t+bb.b-sh)/2,0,H-sh);sightCtx.drawImage(world,sx,sy,sw,sh,0,0,240,148);setText(sightLabel,'Dị thể '+(bb.l>=view.x+view.w?'→':'←'))}

 }
 const qaEnabled=new URL(performance.getEntriesByType('navigation')[0]?.name||location.href).searchParams.has('reviewQA');
 const roomLabel=$('#room1457'),subjectLabel=$('#subject1457'),sightLabel=sighting.querySelector('span');
 const setText=(el,text)=>{if(el.textContent!==text)el.textContent=text};
 function updateHUD(){
  control.refresh();
  const onSpot=quiet(),walking=walk.length>0,aligned=!p.aim||frameOk(),ok=ready();
  root.classList.toggle('aim',p.aim);root.classList.toggle('ready',ok);
  const pressed=String(p.crouch&&!p.aim);if(coverButton.getAttribute('aria-pressed')!==pressed)coverButton.setAttribute('aria-pressed',pressed);
  setText(coverButton,p.aim?'Hạ máy':walking?'Dừng':onSpot?'Đứng lên':'Núp');
  setText(primary,p.aim?(ok?'Chụp ngay':'Chụp ảnh'):walking&&raiseAtCover?'Đang tới…':'Giơ máy');
  coverButton.disabled=loading;primary.disabled=loading||(walking&&raiseAtCover);
  setText(roomLabel,F.room.toUpperCase()+' · LÂM CHÍ DŨNG');setText(subjectLabel,subject.label);
  const phaseNow=phase(),wait=(F.window[0]-phaseNow+F.cycle)%F.cycle;
  hint.hidden=guideOpen&&!loading&&!p.message&&!p.aim&&!walking&&!onSpot;
  const status=loading?'Đang tải kèo…':walking?'Đang tới chỗ núp…':!onSpot?'Kéo cần tới thùng gỗ rồi Núp':!p.aim?'Đã núp · Giơ máy':!aligned?'Bấm Căn lại để lấy trọn hình':p.still<.7?'Giữ máy yên…':ok?subject.behavior+' · Chụp ngay!':'Chờ khung xanh · '+Math.ceil(wait)+' giây';
  setText(hint,p.message&&p.t<noticeUntil?p.message:status);
  const step=p.aim?2:onSpot?1:0;
  if(steps.dataset.step!==String(step)){steps.dataset.step=step;Array.from(steps.children).forEach((li,i)=>li.classList.toggle('now',i===step))}
  center.hidden=!p.aim||(!p.aimDX&&!p.aimDY);
  if(p.aim)meter.style.transform='scaleX('+(ok?1:!aligned?0:p.still<.7?p.still/.7:1-wait/(F.cycle-F.window[1]+F.window[0]))+')';
  pin.hidden=loading||reviewMode||p.aim||walking||onSpot;
  if(!pin.hidden){
   const x=(cover.x1+cover.x2)*.5,u=(x-view.x)*root.clientWidth/view.w;
   const v=(cover.poly[3][1]-view.y)*cv.clientHeight/view.h;
   pin.style.left=clamp(u,53,root.clientWidth-53)+'px';
   pin.style.top=clamp(v-6,Math.min(156,root.clientHeight*.5),root.clientHeight-98)+'px';
   setText(pin,u<0?'‹ Thùng gỗ':u>root.clientWidth?'Thùng gỗ ›':'Thùng gỗ');
  }
  if(qaEnabled)host.dataset.pose=JSON.stringify({room:F.room,route:F.id,subject:subject.id,seed:offer.seed,seq:offer.seq,offer:offer.id,x:p.x,y:p.y,mode:p.aim?'aim':'street',locked:loading||reviewMode,quiet:onSpot,rare:rare(),grade:ok,view,water:!!F.water})
 }

 function showReview(n=0,msg=''){
  reviewMode=true;clearInput();const list=photo().shots,shot=list[(n+list.length)%Math.max(1,list.length)];reviewIndex=(n+list.length)%Math.max(1,list.length);reviewMode=true;root.classList.add('review');
  const isCurrent=shot?.mission===offer.id,done=photo()[offerField]?.id===offer.id&&photo()[offerField]?.status==='done',received=shot&&photo().receipts[receiptKey(shot)];
  $('#reviewTitle1457').textContent=shot?(shot.ok?(researchShot(shot)?'Mẫu ươm · ':'Khoảnh khắc hiếm · ')+shot.name:'Ảnh chưa đạt'):'Chưa có ảnh';
  const img=$('.review1457 img');img.hidden=!shot;img.src=shot?.img||'';
  $('#reviewNote1457').textContent=msg||(!shot?'Núp sau thùng, đợi hành vi hiếm rồi giơ máy.':(shot.room||'Ảnh hiện trường')+' · '+(received?(researchShot(shot)?'Mẫu đã in, xem kho Vườn ươm.':'Đã có hồ sơ loài này.'):shot.ok?'Trọn khung · Hiếm · Rõ':'Chưa đạt'));
  $('#prev1457').disabled=$('#next1457').disabled=list.length<2;
  $('#save1457').hidden=!shot;if(shot){$('#save1457').href=shot.img;$('#save1457').download='444-'+shot.uid+'.jpg'}
  $('#give1457').hidden=!shot||!shot.ok||!isCurrent||done;$('#give1457').textContent=received?'Hoàn tất kèo':researchShot(shot)?'In mẫu ươm':'Nộp ảnh';
  const pending=!nursery&&photo().livingEvidence?.status==='pending'&&photo().livingEvidence.proof===shot?.uid;proofChoice.hidden=!pending;root.classList.toggle('evidencePending',pending);$('#again1457').textContent=done?'Kèo tiếp theo':'Quay lại';$('#album1457').textContent='Ảnh '+list.length;
 }
 function snap(){
  if(loading||reviewMode)return;
  dismiss();
  if(!p.aim){if(!quiet()){hide(true);return}aim(true);return}
  // Capture the exact live scene and crop. Re-evaluate framing from the
  // frame that will be captured, never from a stale preview or fabricated JPEG.
  paint();if(!ready()){if(!frameOk())aim(true);else updateHUD();return}
  if(photo().shots.some(s=>s.mission===offer.id)){showReview(photo().shots.findIndex(s=>s.mission===offer.id));return}
  const shot=document.createElement('canvas');const factor=Math.min(1,1150/view.w,1000/view.h);shot.width=Math.max(1,Math.round(view.w*factor));shot.height=Math.max(1,Math.round(view.h*factor));shot.getContext('2d').drawImage(world,view.x,view.y,view.w,view.h,0,0,shot.width,shot.height);
  let img=shot.toDataURL('image/jpeg',.90);
  if(img.length>850000)img=shot.toDataURL('image/jpeg',.73);
  if(!img.startsWith('data:image/jpeg;base64,')){p.message='Không tạo được ảnh. Chụp lại nhé.';noticeUntil=p.t+2;updateHUD();return}
  const record={id:subject.id,name:subject.label,room:F.room,act:subject.behavior,why:'Đúng khoảnh khắc hiếm.',uid:crypto.randomUUID?.()||offer.id+'-'+Date.now().toString(36),ok:true,rare:true,comp:true,clear:true,mm:55,mission:offer.id,route:F.id,img};
  if(!recordShot(record,offer)){p.message='Chưa lưu được ảnh. Thử lại.';noticeUntil=p.t+2;updateHUD();return}
  G.Q444SFX?.emit('photo.shutter');p.shot=record.uid;showReview(0)
 }
 async function loadRoute(){
  loading=true;clearInput();reset();retry.hidden=true;sighting.hidden=true;root.classList.remove('review','aim','ready');brief(guideOpen);updateHUD();
  const mine=offer.id;im=new Image();bg=new Image();nativeFrames=null;bg.src=new URL(F.plate,document.baseURI);
  try{
   if(subject.native){
    // Same native combat artist, measured alpha rather than a new sprite.
    const frames=Array.from({length:8},(_,i)=>G.Q14Beasts?.frame(subject.id,i));
    if(frames.some(f=>!f||!f.width||!f.height))throw Error('Thiếu model dị thể gốc');
    let l=Infinity,t=Infinity,r=-1,b=-1;
    for(const f of frames){const px=f.getContext('2d').getImageData(0,0,f.width,f.height).data;for(let y=0,i=3;y<f.height;y++)for(let x=0;x<f.width;x++,i+=4)if(px[i]>16){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}}
    if(!(l<r&&t<b))throw Error('Không tìm được dáng dị thể');
    const height=G.Q59Size?.height({sg:subject.id});
    if(!(height>0))throw Error('Thiếu tỉ lệ dị thể gốc');
    subject={...subject,bodyM:1.72*height/75,span:b-t+1,bounds:[l,t,r+1,b+1],anchor:[(l+r+1)*.5,b+1]};
    nativeFrames=frames;im=frames[0];await bg.decode();
   }else{im.src=new URL(subject.pose,document.baseURI);await Promise.all([im.decode(),bg.decode()])}
   if(closed||mine!==offer.id)return;
   fitHUD();
   environment=makePhotoEnvironment(bg,F.environmentId||F.id,W,H);loading=false;paint();if(!reduce.matches&&!document.body.classList.contains('ui57-still')&&!G.Q4J?.state?.reduce)cv.animate?.([{opacity:.18},{opacity:1}],{duration:240,easing:'ease-out'});updateHUD();$('#album1457').textContent='Ảnh '+photo().shots.length;
   const pending=photo().shots.findIndex(s=>s.mission===offer.id&&s.ok);if(pending>=0)showReview(pending);
  }catch(e){if(!closed&&mine===offer.id){loading=true;retry.hidden=false;hint.hidden=false;hint.textContent='Chưa tải được cảnh.';console.error('Săn ảnh: cảnh chưa sẵn sàng',e)}}
 }
 function next(){
  const n=newOffer();if(!n){$('#reviewNote1457').textContent='Chưa thể nhận kèo mới. Thử lại.';return}
  offer=n;F=routeById(n.route);subject=F.subject;cover=F.cover;loadRoute()
 }
 function close(){if(closed)return;closed=true;control.stop();current=null;cancelAnimationFrame(raf);obs.disconnect();life.abort();keys.clear();host.close();host.remove();done()}
 const obs=new ResizeObserver(()=>{fitHUD();if(rendered&&!loading){paint();updateHUD()}});obs.observe(root);obs.observe($('header'));obs.observe(card);
 $('#cityReturn').onclick=close;host.addEventListener('cancel',e=>{e.preventDefault();close()});primary.onclick=snap;sighting.onclick=snap;
 coverButton.onclick=()=>{
  if(loading||reviewMode)return;
  dismiss();
  if(p.aim){aim(false);return}
  if(walk.length||quiet()){clearInput();p.crouch=false;p.walk=false;p.message='';p.still=0;paint();updateHUD();return}
  hide();
 };
 $('#album1457').onclick=()=>{if(!loading&&!reviewMode)showReview(0)};
 $('#prev1457').onclick=()=>showReview(reviewIndex-1);$('#next1457').onclick=()=>showReview(reviewIndex+1);
 $('#again1457').onclick=()=>{if(photo()[offerField]?.id===offer.id&&photo()[offerField].status==='done'){next();return}reviewMode=false;root.classList.remove('review');p.aim=false;p.shot=null;p.message='';p.aimDX=p.aimDY=0;paint();updateHUD()};
 $('#give1457').onclick=()=>{
  const b=$('#give1457');b.disabled=true;
  const s=photo().shots[reviewIndex],beforeGarden=nursery&&typeof LD!=='undefined'?Number(LD.ben444?.garden?.growTurn)||0:0,result=deliver(s,offer);
  if(result){
   G.Q444SFX?.emit('photo.accept');
   const paper=result.research?(result.repeat?'Mẫu loài này đã in · Không cấp lại.':'+1 Tiêu bản '+s.name+' · Dùng tại Vườn ươm.'):(result.repeat?'Đã có hồ sơ.':'Đấu bài +1 giấy ảnh.');
   const ink=result.ink?' Mực Âm Bản: +1 tiêu bản.':'';
   const next=nursery?'':photo().livingEvidence?.status==='pending'?' Chọn người nhận tin.':' Đã mở kèo mới.';
   const grew=nursery&&typeof LD!=='undefined'&&Number(LD.ben444?.garden?.growTurn)>beforeGarden?' Vườn +1 nhịp.':'';
   showReview(reviewIndex,paper+ink+next+grew);
  }else $('#reviewNote1457').textContent='Chưa nộp được. Thử lại.';
  b.disabled=false;
 };
 cv.onpointerdown=e=>{
  if(loading||reviewMode||!e.isPrimary)return;
  if(p.aim){cv.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY};p.still=0;return}
 };
 cv.onpointermove=e=>{if(drag?.id===e.pointerId&&p.aim){p.aimDX=clamp(p.aimDX+(drag.x-e.clientX)*view.w/root.clientWidth,-180,180);p.aimDY=clamp(p.aimDY+(drag.y-e.clientY)*view.h/root.clientHeight,-160,160);drag={id:e.pointerId,x:e.clientX,y:e.clientY};p.still=0}};
 cv.onlostpointercapture=cv.onpointerup=cv.onpointercancel=e=>{if(drag?.id===e.pointerId)drag=null};
 addEventListener('keydown',e=>{if(closed||loading||e.key==='Tab')return;const k=e.key.toLowerCase();if(['w','a','s','d','f','c',' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){e.preventDefault();e.stopImmediatePropagation()}if(reviewMode)return;const arrows={arrowup:'w',arrowdown:'s',arrowleft:'a',arrowright:'d'};if(!p.aim&&(['w','a','s','d'].includes(k)||arrows[k])){if(walk.length)clearInput();dismiss();keys.add(arrows[k]||k)}if(!e.repeat&&(k==='f'||k===' '))snap();if(!e.repeat&&k==='c')coverButton.click()},{capture:true,signal:life.signal});
 addEventListener('keyup',e=>{const k=e.key.toLowerCase();keys.delete(({arrowup:'w',arrowdown:'s',arrowleft:'a',arrowright:'d'})[k]||k)},{capture:true,signal:life.signal});
 addEventListener('blur',clearInput,{signal:life.signal});
 function free(x,y){
  if(F.water&&x>590+(y-650)*.72)return false;
  return !(x>cover.x1-12&&x<cover.x2+12&&y>cover.y1&&y<cover.y2+12)
 }
 function tick(ms){
  if(closed)return;if(document.hidden){last=0;clearInput();raf=requestAnimationFrame(tick);return}
  const dt=last?Math.min(.125,(ms-last)/1000):0;last=ms;
  if(!loading&&!reviewMode){
   p.t+=dt;if(walk.length)approach(dt);else{const x=ax+(keys.has('d')?1:0)-(keys.has('a')?1:0),y=ay+(keys.has('s')?1:0)-(keys.has('w')?1:0);p.walk=!!((x||y)&&!p.aim);
   if(p.walk){const speed=(p.crouch?82:165)/Math.max(1,Math.hypot(x,y)),nx=clamp(p.x+x*dt*speed,...F.walk.x),ny=clamp(p.y+y*dt*speed*.55,...F.walk.y);if(free(nx,p.y))p.x=nx;if(free(p.x,ny))p.y=ny;if(Math.abs(x)>.045)p.face=Math.sign(x);p.still=0;p.message=''}
   else if(!drag)p.still+=dt;}
   if(ms-lastPaint>=1000/24){lastPaint=ms;paint();updateHUD()}
  }
  raf=requestAnimationFrame(tick)
 }
 shadow.append(root);document.body.append(host);host.showModal();current=host;
 loadRoute();raf=requestAnimationFrame(tick);return true
}
