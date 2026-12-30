(()=>{
'use strict';
// Draft domain model only. No art, no player-facing route, no reward on load.
const ID='long-mach',PET='long-mach-con',SHARK='map-loc';
const GRANT='boss:long-mach:first-v1';
const DEFINITIONS=Object.freeze({
 adult:Object.freeze({id:ID,name:'Long Mạch',rank:'S',bodyLengthM:11.45,scene:'arena-wide'}),
 child:Object.freeze({id:PET,name:'Long Mạch Con',bodyLengthM:3.5,terrain:'land-wide',rideable:true,sale:false}),
 shark:Object.freeze({id:SHARK,name:'Mập Lọc',bodyLengthM:null,terrain:'water',rideable:true,sale:false})
});
const clone=x=>structuredClone(x);
const finite=n=>Number.isFinite(n);
const eligible=({rank,joined,branches}={})=>rank==='S'&&joined===true&&Number.isInteger(branches)&&branches===5;
function restore(data={}){
 const v=data?.longMach444;
 const won=v?.v===1&&v.grant===GRANT;
 const mapLoc=data?.mapLoc444?.v===1&&data.mapLoc444.grant==='pet:map-loc:approved-origin-v1';
 return {v:1,grant:won?GRANT:null,mounts:{[PET]:won,[SHARK]:mapLoc}};
}
// Permanent proof is independent of the rolling 200-entry event cache.
// Do not award a companion solely because a sprite, card or arbitrary pet id exists.
function restorePets(data={}){
 const won=restore(data);const old=Array.isArray(data.pets)?data.pets.filter(s=>typeof s==='string'&&s!==PET&&s!==SHARK):[];
 if(won.mounts[PET])old.push(PET);if(won.mounts[SHARK])old.push(SHARK);
 return [...new Set(old)];
}
function recordFirstVictory(data){
 const old=restore(data);if(old.grant)return null;
 const next=clone(data||{v:1,rev:0,pets:[],receipts:[]});
 next.longMach444={v:1,grant:GRANT};
 next.pets=restorePets(next);
 // Cap remains compatible with RC4, but ownership derives from permanent grant.
 next.receipts=[...(Array.isArray(next.receipts)?next.receipts.filter(x=>typeof x==='string'&&x!==GRANT):[]),GRANT].slice(-200);
 next.rev=(Number.isSafeInteger(next.rev)&&next.rev>=0?next.rev:0)+1;
 return next;
}
// Geometry is a draft design in metres, not a declaration of existing map dimensions.
// Final asset metadata supplies actual world units/metre, origin and collision envelope.
function arena(unitsPerM){
 if(!finite(unitsPerM)||unitsPerM<=0)throw Error('Require measured map scale');
 const length=DEFINITIONS.adult.bodyLengthM;
 return Object.freeze({width:Math.ceil(length*2.6)*unitsPerM,depth:Math.ceil(length*1.8)*unitsPerM,
  bodyLength:length*unitsPerM,entryMargin:3*unitsPerM,lanes:3,unit:unitsPerM});
}
const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));
function cue({n,hp,max,boss,target,rect,unit}){
 if(!Number.isSafeInteger(n)||n<0||!finite(hp)||!finite(max)||max<=0||hp<=0||!boss||!target||!rect||!finite(unit)||unit<=0)return null;
 const phase=hp/max<=.48?2:1;
 const windup=phase===2?.92:1.18,recover=phase===2?1.55:2.05;
 const aim=Math.atan2(target.y-boss.y,target.x-boss.x);
 const bx=clamp(boss.x,rect.x0,rect.x1),by=clamp(boss.y,rect.y0,rect.y1);
 // Three physically legible patterns: breath across one lane, body sweep,
 // then a ground shock at the locked position. Never track during windup.
 const kind=['breath','sweep','ground'][n%3];
 const base={kind,phase,windup,recover,x:bx,y:by,a:aim,lock:{x:target.x,y:target.y}};
 if(kind==='breath')return Object.freeze({...base,shape:'line',L:19*unit,w:(phase===2?2.4:1.8)*unit,damage:phase===2?26:22});
 if(kind==='sweep')return Object.freeze({...base,shape:'fan',r:7*unit,span:phase===2?1.50:1.25,damage:phase===2?25:21});
 return Object.freeze({...base,shape:'circle',x:clamp(target.x,rect.x0+2.4*unit,rect.x1-2.4*unit),y:clamp(target.y,rect.y0+2.4*unit,rect.y1-2.4*unit),r:2.4*unit,damage:phase===2?24:20});
}
// A scheduler only generates telegraphs. Native Q4B.strike / hitBoss remain
// responsible for collision, invulnerability, actual HP and victory.
function scheduler(){
 let n=0,phase='ready',remaining=.8,current=null;
 return Object.freeze({step(dt,context){
  if(!finite(dt)||dt<=0||dt>.25||!context||context.dead||context.paused)return null;
  remaining-=dt;if(remaining>0)return null;
  if(phase==='ready'){
   current=cue({...context,n});if(!current)return null;
   phase='telegraph';remaining=current.windup;n++;return {type:'telegraph',cue:current};
  }
  if(phase==='telegraph'){phase='recover';remaining=current.recover;return {type:'strike',cue:current}}
  phase='ready';remaining=.25;current=null;return {type:'recovered'};
 },state:()=>({n,phase,remaining,current}),cancel(){phase='ready';remaining=.8;current=null}});
}
// Native settlement port binds a specific authoritative contract and actor.
// No fake settlement, no public click-to-grant helper. It is not registered
// until the actual arena/art integration calls bind and the original hunt won.
function createSettlementPort(){
 const attempts=new WeakMap();
 function bind(contract,boss,room,proof){
  if(!contract||!boss||!room||proof?.verifiedArena!==true||proof?.approvedArt!==true||
    !eligible(proof)||contract.rank!=='S'||contract.longMach444!==ID||boss.longMach444!==ID||room.longMach444!==ID||attempts.has(contract)||boss.dead===true||!finite(boss.hp)||boss.hp<=0)return false;
  attempts.set(contract,{boss,room,hero:proof.hero});return true;
 }
 function stage(data,ctx){
  const a=attempts.get(ctx?.contract);
  if(!a||a.boss!==ctx.boss||a.room!==ctx.room||ctx.hero!==a.hero||
    ctx.mode!=='play'||ctx.win!==true||ctx.ready!==true||ctx.accepted!==true||
    ctx.rewarded||ctx.final!==true||ctx.boss.dead!==true||!finite(ctx.boss.hp)||ctx.boss.hp>0)return null;
  return recordFirstVictory(data);
 }
 return Object.freeze({bind,stage,forget(c){attempts.delete(c)}});
}
// Mount ownership persists; active locomotion is session-local. Reload,
// teleport, room change, injury, fighting, delivery and vehicle handoffs dismount.
function createMountManager(){
 let active=null;
 function can(id,data,context){
  const def=id===PET?DEFINITIONS.child:id===SHARK?DEFINITIONS.shark:null;
  if(!def||!restore(data).mounts[id]||context?.artApproved!==true||context.artId!==id||
   context.surface!==def.terrain||!context.worldToken||context.combat||context.modal||
   context.vehicle||context.delivery||context.ferry||context.interior||context.disabled)return false;
  const {length,width,clearanceWidth,clearanceLength,viewportWidth,viewportHeight,baseZoom,footprintPixelsW,footprintPixelsH}=context;
  if(![length,width,clearanceWidth,clearanceLength,viewportWidth,viewportHeight,baseZoom,footprintPixelsW,footprintPixelsH].every(x=>finite(x)&&x>0))return false;
  if(length>clearanceLength||width>clearanceWidth)return false;
  // Fit rider+body in safe 78% width / 68% height, leaving HUD and camera breath.
  return Math.min(baseZoom,viewportWidth*.78/footprintPixelsW,viewportHeight*.68/footprintPixelsH)>=context.minZoom;
 }
 const dismount=()=>{const prior=active;active=null;return prior};
 function mount(id,data,ctx){if(active||!can(id,data,ctx))return false;active={id,worldToken:ctx.worldToken};return true}
 function sync(data,ctx){if(active&&(active.worldToken!==ctx?.worldToken||!can(active.id,data,ctx)))dismount();return active?.id||null}
 function camera(data,ctx){
  const id=sync(data,ctx);if(!id)return null;
  return Math.min(ctx.baseZoom,ctx.viewportWidth*.78/ctx.footprintPixelsW,ctx.viewportHeight*.68/ctx.footprintPixelsH);
 }
 return Object.freeze({mount,dismount,sync,camera,current:()=>active?.id||null});
}
globalThis.Q444LongMachCore=Object.freeze({ID,PET,SHARK,GRANT,DEFINITIONS,eligible,restore,restorePets,arena,cue,scheduler,createSettlementPort,createMountManager});

})();
