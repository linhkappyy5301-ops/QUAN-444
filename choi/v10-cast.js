// QUẬN 444 · Visual Remaster 10 · plates, cast and costumes
// All transforms, origins, animation choices, tells and hit flashes belong to
// the original renderer. Only the paint inside an existing cel is replaced.
(()=>{
 'use strict';
 const G=globalThis,D=G.document;
 if(!D?.createElement||G.V10Cast)return;
 const small=!!G.matchMedia?.('(pointer:coarse), (max-width:800px)')?.matches;
 const reduce=G.matchMedia?.('(prefers-reduced-motion:reduce)');
 const budget=small?1350000:3400000, maxCels=small?92:168;
 const lru=new Map(),ids=new WeakMap(),sources=new WeakMap(),bad=new WeakSet();
 let next=0,pixels=0,hits=0,built=0,failed=0;
 const used=Object.create(null);
 // Shadow ink / upper bounce / secondary edge / local pigment / tooth.
 const stock={
  canvas:[0x201917,0xffbf77,0x809962,.50,14],
  iron:[0x19191c,0xeac38a,0xc8653d,.74,12],
  moss:[0x121d1a,0xe4da9a,0xa6c855,.71,10],
  brine:[0x131c24,0xb7e8e6,0x659ac1,.80,7],
  glass:[0x1c1929,0xf4dfff,0xa287ff,.81,6],
  brass:[0x281c16,0xffdfa1,0xf69846,.79,8],
  coal:[0x1c151a,0xffb375,0xf35c36,.78,13],
  blossom:[0x221d25,0xffe1c1,0xf69fb6,.81,7],
  film:[0x1a1b1d,0xffd395,0x67b8ac,.79,8],
  jade:[0x0c2017,0xe9efac,0x59efaa,.83,7],
  silver:[0x141a23,0xe8fdff,0x7a95d0,.73,6],
  denim:[0x171829,0xe2d4b0,0xb7463e,.73,12],
  volt:[0x171530,0xc1f4ff,0x7a65ff,.91,6],
  hide:[0x211610,0xffdc9d,0xc77a42,.71,13],
  scarlet:[0x260f12,0xffcd74,0xe35038,.87,11]
 };
 const metal={
  'hac-hoa':'denim','hip-hop':'hide','qua-tai':'coal','anh-hung':'jade',
  'ben-cang':'brine','thien-menh-anh-hung':'brass','khong-ngay-tro-ve':'moss',
  'bao-luc-va-nghe-thuat':'coal','xuan-ve':'blossom','trang-non':'glass',
  'linh-bang':'brine','linh-loi':'volt','linh-hoa':'scarlet','linh-hoang':'brass',
  'dung-hao':'jade','dung-long':'scarlet','dung-may':'film',
  'en-sieu-thanh':'silver','tiet-thanh-minh':'moss','thien-dieu-xuan-ve':'blossom','bach-kim':'silver'
 };
 // Resident dyes. The mechanic's brass, the courier's oilskin and the
 // doctor's green glass catch the same sun, with different reflected light.
 const dyes={
  npc0:'blossom',npc1:'moss',npc2:'denim',npc3:'scarlet',npc4:'hide',npc5:'jade',
  'chu-bay':'moss','co-tu':'blossom','ong-sau':'brass','anh-dai':'film',
  'ba-ve-chai':'hide',reu:'jade',an:'brass',bac:'silver',ket:'iron',muc:'volt',
  hoa:'coal','khong-so':'denim','be-ti':'scarlet'
 };
 const family={
  tre:'moss',ret:'iron',nhan:'glass',mieu:'brass',guong:'glass',
  'ho-kim-giay':'brass','may-doi-no':'brass','tay-troi':'brine',
  fly:'moss',spit:'moss',bat:'glass',snake:'brass',sos:'moss',meteor:'coal',
  hoa:'coal',bao:'moss',song:'brass',meo:'glass',loc:'brine',angel:'brass',
  loa81:'brass',hut81:'glass',xi81:'coal',ren81:'coal',luoi81:'brine',
  'trieu-cuong':'brine','nuoc-mia':'moss','ma-ao-mua':'brass','cua-kim-sat':'iron'
 };
 function describe(path){
  const p=path.split(/[?#]/)[0].split('assets/').pop();
  if(G.V10Private && /^(dung-new\.png|motion\/(?:linh-action|(?:dung|linh)-(?:idle|run57))\.webp)$/.test(p))return null;
  const key=p.split('/').pop().replace(/\.(webp|png)$/,'').replace(/-(motion|quai|human|bird)$/,'');
  if(/^(npc-|ghost\/npc|saigon444\/npc\/|hem77\/n\d)/.test(p))return {kind:'npc',key,mat:dyes[key]||'canvas'};
  if((/^boss997\//.test(p)&&key!=='rift')||/^tape\/monsters\//.test(p)||key==='boss')
   return {kind:'boss',key,mat:family[key]||'iron'};
  if(/^(saigon444\/monsters\/|q444\/foe-|hem62\/|hem77\/m\d|crawler\.|cel\/)/.test(p))
   return {kind:'foe',key,mat:family[key]||'iron'};
  if(/^skins\//.test(p)&&metal[key])return {kind:'skin',key,mat:metal[key]};
  if(/^(spring444\/|ghost\/(bk-)?(idle|evolve|run|strike)|duo72\/(khang|thien)|dung|linh|motion\/(dung|linh)|joint\/)/.test(p))
   return {kind:'party',key,mat:metal[key]||(/bk-/.test(p)?'silver':/linh/.test(p)?'brine':/khang/.test(p)?'moss':'film')};
  return null;
 }
 function source(im){
  const path=im.src;
  if(!path||typeof path!=='string'||path.startsWith('data:'))return null;
  let rec=sources.get(im);
  if(!rec||rec.path!==path){rec={path,desc:describe(path)};sources.set(im,rec)}
  return rec.desc;
 }
 function discard(){
  const key=lru.keys().next().value,c=lru.get(key).cv;
  pixels-=c.width*c.height;lru.delete(key);
  c.width=c.height=0;
 }
 // Old residents came from three different sets, some drawn with heads
 // almost half their height. Recut those plates to Duy's head/body balance
 // inside their original footprint. Never applied to playable rigs or photos.
 function resident(c,im,src,w,h,key,walk){
  const [sx,sy,sw,sh]=src;
  const big=/^(npc\d|n\d)/.test(key);
  const child=/^(be-ti|npc3|n2|n5)$/.test(key);
  const crown=walk?28:0,body=walk?160:sh;
  const neck=Math.round(crown+body*(big?.39:.36));
  const shift=body*(child?.021:big?.062:.034);
  const width=w*(child?.95:big?.84:.917);
  const left=(w-width)/2;
  // Aligned destination boundaries keep the two pieces joined on low DPR.
  const seam=Math.round((neck-shift)*h/sh);
  c.drawImage(im,sx,sy,sw,neck,left,0,width,seam);
  c.drawImage(im,sx,sy+neck,sw,sh-neck,left,seam,width,h-seam);
 }
 // Downsample only very large static cels. A source rect is never combined
 // with its neighbours. The screen, moving canvases and hit buffers are not read.
 function ink(im,src,desc){
  const [sx,sy,sw,sh]=src,{mat,key,kind}=desc;
  if(!ids.has(im))ids.set(im,++next);
  const id=ids.get(im)+'/'+key+'/'+mat+'/'+src.join(',');
  let v=lru.get(id);
  if(v){hits++;lru.delete(id);lru.set(id,v);return v}
  // A busy market can have twelve different four-cel walks on screen.
  // Keep the whole set resident on phones, with room for the boss and team.
  const walk=kind==='npc'&&sw===192&&sh===192;
  const cap=kind==='npc'?(small?(walk?128:192):232):(kind==='boss'?328:284)*(small?.81:1);
  const scale=Math.min(1,cap/Math.max(sw,sh));
  const w=Math.max(1,Math.round(sw*scale)),h=Math.max(1,Math.round(sh*scale));
  while(pixels+w*h>budget||lru.size>=maxCels)discard();
  const cv=D.createElement('canvas');cv.width=w;cv.height=h;
  const c=cv.getContext('2d',{willReadFrequently:true});
  c.imageSmoothingEnabled=true;
  const cloth=kind==='npc',half=kind==='party'&&key.startsWith('joint-');
  if(cloth&&!key.startsWith('npc-')&&(walk||sw<sh))resident(c,im,src,w,h,key,walk);
  else c.drawImage(im,sx,sy,sw,sh,0,0,w,h);
  const frame=c.getImageData(0,0,w,h),a=frame.data;
  const [dark,keylight,rim,sat,tooth]=stock[mat];
  const enemy=kind==='boss'||kind==='foe';
  const facet=/^(brine|silver|glass|volt|jade)$/.test(mat);
  const scaleMail=/^(brass|scarlet|iron|film)$/.test(mat);
  const ember=mat==='coal'||mat==='scarlet';
  const step=Math.max(1,Math.round(h/110));
  // An 8-bit relief map on the cel, not on the screen. Ink gathers in the
  // cuts; a bevel on the opposite edge picks up the material's local hue.
  const relief=new Uint8Array(w*h);
  for(let i=0,p=0;i<a.length;i+=4,p++)relief[p]=(a[i]*2+a[i+1]*5+a[i+2])>>>3;
  let seed=444,xp=0,yp=0,score=0,tint='#fff5c9';
  // Preserve alpha byte for byte. Hatch and grain live in the plate, so a
  // paused sprite and its mirror don't crawl, even when the camera moves.
  for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){
   const alpha=a[i+3];if(alpha<3)continue;
   const r=a[i],g=a[i+1],b=a[i+2],l=(r*68+g*162+b*26)/256;
   const chroma=Math.max(r,g,b)-Math.min(r,g,b);
   const keep=(cloth?.53:enemy?.74:sat)+Math.min(1,chroma/110)*(cloth?.17:enemy?.13:.18);
   const led=Math.max(0,(Math.max(r,g,b)-156)/100)*Math.min(1,chroma/85);
   const top=!half&&(y<step||x<step||a[i+3-4*w*step]<86||a[i+3-4*step]<86);
   const side=!half&&(x>=w-step||a[i+3+4*step]<74);
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   const p=i>>2;
   const reliefX=x>=step?relief[p-step]:l,reliefY=y>=step?relief[p-step*w]:l;
   const bevel=Math.max(-1,Math.min(1,(2*l-reliefX-reliefY)/184));
   const u=x/w,v=y/h;
   let grain=((seed>>>24)-127)*tooth/136;
   // Patterns adhere to the art, including mirrored and offscreen cels.
   const tx=Math.floor(x/step),ty=Math.floor(y/step);
   const slash=(tx+2*ty)%9;
   let sheen=0;
   if(l>35&&l<210){
    if(cloth||(!facet&&!scaleMail)){
     if(slash===0||(l<95&&(2*tx-ty)%7===0))grain-=tooth*1.7;
     if(mat==='denim'&&(tx+ty)%4===0)grain+=8;
    }else if(facet){
     const band=(tx+2*ty+((tx+ty)%17<9?0:7))%31;
     if(band<4)sheen=.19*(band===0?1:.47);
    }else if((tx+ty*3)%23===0)grain-=15;
    if(ember&&r>g*1.44)grain+=15;
   }
   const low=Math.max(0,1-l/150),high=Math.max(0,(l-83)/172);
   const shade=half?0:(.40-v)*.29+(.48-u)*.16;
   const level=1.13+shade-(cloth?.137:enemy?.058:0);
   const quant=(Math.round(l/26)*26-l)*.64;
   const white=l*(1-keep)*level+grain-17+led*13+quant+bevel*(cloth?12:20);
   const keymix=(top?.32:0)+.134*high+sheen+Math.max(0,bevel)*(scaleMail?.185:.116);
   const edgemix=side?.31:(!half&&u>.5?(u-.5)*.24:0);
   const inkmix=low*.57;
   for(let j=0;j<3;j++){
    const shift=16-j*8;
    const lit=(a[i+j]*keep*level+white)*(1-keymix)+((keylight>>shift)&255)*keymix;
    a[i+j]=lit*(1-edgemix)+((dark>>shift)&255)*inkmix+((rim>>shift)&255)*edgemix;
   }
   // Find one existing luminous fastener, never invent another eye.
   if(led>score&&y>h*.09&&y<h*.79&&alpha>218){
    xp=x;yp=y;score=led;tint='rgb('+r+','+g+','+b+')';
   }
  }
  c.putImageData(frame,0,0);
  v={cv,u:xp/w,v:yp/h,tint,score};
  lru.set(id,v);pixels+=w*h;built++;
  return v;
 }
 // Physical landmarks measured on the original eight bosses. Local coordinates
 // are fractions of the untrimmed source. Existing tells are painted separately.
 const lamps={
  ret:['#ff693e',[[.18,.29],[.45,.16],[.73,.19],[.84,.37],[.53,.46],[.33,.64],[.65,.72],[.67,.91]]],
  tre:['#cbfb53',[[.19,.37],[.44,.18],[.61,.12],[.79,.19],[.85,.42],[.73,.56],[.46,.76]]],
  nhan:['#ebb0ff',[[.40,.16],[.84,.42],[.70,.68],[.46,.56]]],
  mieu:['#ffb72d',[[.32,.34],[.43,.47],[.47,.49],[.52,.52]]],
  guong:['#e1c5ff',[[.37,.08],[.58,.18],[.82,.29],[.86,.48],[.52,.43],[.43,.65],[.80,.81]]],
  'may-doi-no':['#ffb527',[[.36,.59],[.48,.60],[.63,.62]]],
  'tay-troi':['#f3556d',[[.74,.17],[.82,.24],[.61,.36],[.40,.47]]],
  'ho-kim-giay':['#ffb243',[[.23,.56],[.59,.54],[.64,.44]]]
 };
 const sparks=new Map();
 function spark(color){
  if(sparks.has(color))return sparks.get(color);
  const cv=D.createElement('canvas');cv.width=cv.height=24;
  const g=cv.getContext('2d'),r=g.createRadialGradient(12,12,0,12,12,12);
  r.addColorStop(0,'#fff6dd');r.addColorStop(.28,color);r.addColorStop(1,color+'00');
  g.fillStyle=r;g.fillRect(0,0,24,24);sparks.set(color,cv);return cv;
 }
 function glints(c,raw,v,desc,t,x,y,w,h){
  if(t==null||h<29||c.globalAlpha<.62||reduce?.matches||G.Q4J?.state?.reduce)return;
  const fix=lamps[desc.key],tiny=!fix&&desc.kind==='foe'&&v.score>.55;
  if(!fix&&!tiny)return;
  c.save();
  try{
   const a=c.globalAlpha;
   if(fix){
    const s=spark(fix[0]),d=Math.min(h,w)*.121;
    let phase=t*3.45;
    for(const [u,v] of fix[1]){
     c.globalAlpha=a*(.08+.65*Math.max(0,Math.sin(phase))**3);
     raw.call(c,s,x+w*u-d/2,y+h*v-d/2,d,d);
     phase-=.96;
    }
   }else{
    c.globalAlpha=a*(.3+.29*Math.sin(t*3+v.u*4));
    c.fillStyle=v.tint;c.fillRect(x+v.u*w-.8,y+v.v*h-.8,1.6,1.6);
   }
  }finally{c.restore()}
 }
 function paint(c,raw,im,desc,time,a){
  const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height;
  if(!desc||bad.has(im)||!iw||!ih||im.complete===false)return raw.call(c,im,...a);
  const src=a.length===8?a.slice(0,4):[0,0,iw,ih];
  const [x,y,w=iw,h=ih]=a.length===8?a.slice(4):a;
  if(src[2]<8||src[3]<8||src[0]<0||src[1]<0||src[0]+src[2]>iw||src[1]+src[3]>ih||w<=0||h<=0)
   return raw.call(c,im,...a);
  let v;
  try{v=ink(im,src,desc)}catch{
   // Local file or cross-origin art can be readable only by drawImage.
   bad.add(im);failed++;return raw.call(c,im,...a);
  }
  raw.call(c,v.cv,x,y,w,h);
  used[desc.kind]=(used[desc.kind]||0)+1;
  glints(c,raw,v,desc,time,x,y,w,h);
 }
 // Only decorate the caller's draw pass, never CanvasRenderingContext2D.prototype.
 // Restoring the exact descriptor lets hit78 own its flash and squash frames.
 const undo=[],plates=new WeakMap();
 let suit=null;
 // These two costumes dye their own private, immutable canvas before blitting
 // it. Identify only the padded cel, never a dynamic aura or a pose target.
 function stamp(im,a){
  if(im.src)return source(im);
  if(suit&&a.length===2&&a[0]===-192&&a[1]===-146)return suit;
  if(a[0]===-95&&a[1]===-36&&a.length===2)return {kind:'skin',key:'ben-cang',mat:'brine'};
  if(a[0]===-45&&a[1]===-45&&a.length===4)return {kind:'skin',key:'trang-non',mat:'glass'};
  return plates.get(im);
 }
 function scope(c,time,fn,self,args,part){
  if(!undo.length||!c?.drawImage)return fn.apply(self,args);
  const prev=Object.getOwnPropertyDescriptor(c,'drawImage'),raw=c.drawImage;
  if(raw.v10&&(!part||raw.rig10))return fn.apply(self,args);
  function cel(im,...a){
   if(im?.v10Inked)return raw.call(c,im,...a);
   const desc=im&&(stamp(im,a)||(!im.src&&part));
   return desc?paint(c,raw,im,desc,time,a):raw.call(c,im,...a);
  }
  cel.v10=true;
  cel.rig10=!!part;
  c.drawImage=cel;
  try{return fn.apply(self,args)}
  finally{if(prev)Object.defineProperty(c,'drawImage',prev);else delete c.drawImage}
 }
 function mark(id,im,boss=false){
  if(im&&!plates.has(im)){
   const desc=describe('cel/'+id);
   if(boss)desc.kind='boss';
   plates.set(im,desc);
  }
 }
 function patch(target,name,build){
  const prior=target?.[name];
  if(typeof prior!=='function'||Object.getOwnPropertyDescriptor(target,name)?.writable===false)return;
  const f=build(prior);
  target[name]=f;undo.push(()=>{if(target[name]===f)target[name]=prior});
 }
 function skin(i){
  const s=G.Q444Skins;
  return (i===1?s?.currentDung:i===2?s?.currentLinh:i===5?s?.currentDacol:
   i===3||i===4?s?.currentGuest?.(i):s?.current)||'original';
 }
 function joints(i,id){
  return {kind:'party',key:'joint-'+i,mat:metal[id]||['iron','film','brine','brass','moss','film'][i]};
 }
 function onModel(o){
  return G.V10Private && (o?.i===1||o?.i===2) && !o.evo && (o.skin??skin(o.i))==='original';
 }
 let frozen=false,flash=false;
 function install(){
  if(undo.length||typeof ctx==='undefined'||!ctx?.drawImage)return;
  patch(G.Q67Art,'paint',old=>function(id){
   if(flash)return old.apply(this,arguments);
   mark(id,G.Q67Art.frame(id),/^(helix|hook|snake|lion|meteor|sos|angel|doom|reaper)$/.test(id));
   return scope(ctx,frozen?null:G.Q4J?.state?.clock,old,this,arguments);
  });
  for(const name of ['drawBoss25','mob25'])patch(G,name,old=>function(e,t){
   if(e?.ar)return old.apply(this,arguments);
   if(e?.h78f>0){
    const f=flash;flash=true;
    try{return old.apply(this,arguments)}finally{flash=f}
   }
   if(e?.qKind&&G.Q81AI?.has(e.qKind))mark(e.qKind,G.Q81Art?.frame(e.qKind));
   const prev=frozen;
   frozen=!!e?.frozen;
   try{return scope(ctx,frozen?null:t,old,this,arguments)}
   finally{frozen=prev}
  });
  patch(G,'drawBuilding',old=>function(b,t){
   if(!b?.lw&&!b?.sgActor&&b?.kind!=='ghostGuest')return old.apply(this,arguments);
   return scope(ctx,t,old,this,arguments);
  });
  patch(G,'actor57',old=>function(i,o,t){
   if(!i&&skin(i)==='original')return old.apply(this,arguments);
   return scope(ctx,t,old,this,arguments);
  });
  // Duy24 and both ranged characters also paint onto offscreen targets.
  // Ownership, set/borrow, frame selection and atlas bounds stay untouched.
  for(const name of ['ink','linInk','dungInk'])patch(G.Q444Skins,name,old=>function(c,id){
   const prev=suit;
   suit=metal[id]?{kind:'skin',key:id,mat:metal[id]}:null;
   try{return scope(c,null,old,this,arguments)}
   finally{suit=prev}
  });
  // The fitting room calls these rigs directly with the preview costume,
  // independently of the outfit the player currently owns and has equipped.
  for(const [api,name] of [[G.Q72Art,'rig'],[G.Q73Rig,'draw']])patch(api,name,old=>function(c,opt){
   const i=opt?.i;
   if(!i||i>5||onModel(opt))return old.apply(this,arguments);
   return scope(c,null,old,this,arguments,joints(i,opt.skin??skin(i)));
  });
  // Q76Light composes its articulated characters on an offscreen canvas.
  // Process only the static joint cuts during the rig call, never the evolving
  // lighting buffer, which is subsequently used for the floor reflection.
  patch(G,'Q76Light',old=>Object.assign(function(c,draw,opt,lead){
   if(opt?.i===0||onModel(opt))return old.apply(this,arguments);
   const i=opt?.i??5,joint=joints(i,opt?.skin??skin(i));
   function rig(target,pose){return scope(target,null,draw,this,arguments,joint)}
   return old.call(this,c,rig,opt,lead);
  },old));
  patch(G.QStreet99,'frame',old=>function(canvas,g){
   const c=canvas?.getContext?.('2d',{alpha:false,willReadFrequently:true});
   return scope(c,g?.clock,old,this,arguments);
  });
  if(G.MutationObserver&&D.body&&D.defaultView){
   const choices=D.querySelector('#skin444 .skinChoices444');
   for(const id of ['skinHuman444','skinQuai444','reel83']){
    const c=D.getElementById(id)?.getContext?.('2d');
    if(!c?.drawImage)continue;
    const raw=c.drawImage;
    function costume(im,...a){
     if(im?.v10Inked||!undo.length)return raw.call(c,im,...a);
     let desc=im&&stamp(im,a);
     // The fitting room calls Dacol's frozen rig directly. Its cut pieces
     // are immutable and drawn at four explicit destination coordinates.
     if(!desc&&im&&!im.src&&a.length===4&&id!=='reel83'&&choices?.dataset.member==='dacol'){
      desc=joints(5,choices.querySelector('[data-skin][aria-pressed="true"]')?.dataset.skin);
     }
     return desc?paint(c,raw,im,desc,null,a):raw.call(c,im,...a);
    }
    costume.v10=true;c.drawImage=costume;
    undo.push(()=>{if(c.drawImage===costume)delete c.drawImage});
   }
   // Classic street is created on demand, separate from the battle canvas.
   const watch=new G.MutationObserver(records=>{
    for(const r of records)for(const node of r.addedNodes){
     if(node.id!=='streetHub')continue;
     const c=node.querySelector('#shCanvas')?.getContext('2d');
     if(!c?.drawImage||c.drawImage.v10)continue;
     const raw=c.drawImage;
     c.drawImage=Object.assign(function(im,...a){
      const desc=im&&source(im);
      if(!desc||!undo.length)return raw.call(c,im,...a);
      return paint(c,raw,im,desc,null,a);
     },{v10:true});
    }
   });
   watch.observe(D.body,{childList:true});undo.push(()=>watch.disconnect());
  }
 }
 G.V10Cast=Object.freeze({
  describe,install,
  blit(c,im,path,t,...a){return paint(c,c.drawImage,im,describe(path),t,a)},
  stats(){return {built,hits,failed,pixels,budget,cels:lru.size,hooks:undo.length,used:{...used}}},
  dispose(){while(undo.length)undo.pop()();while(lru.size)discard();sparks.clear()}
 });
 install();
})();
