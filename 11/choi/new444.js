// Returning-profile release guide. Load before the native save modules.
// No game save mutation, currency grant, tutorial skip or account reset.
(()=>{'use strict';const G=globalThis,D=G.document,VERSION='doi-song-1441-v1',KEY='qt444-whatsnew-v1:'+VERSION,PREFIX='q98/',RELEASE_START=Date.parse('2026-12-30T18:08:00Z');
 const safe=(store,key)=>{try{return store?.getItem(key)??null}catch{return null}};
 const parse=raw=>{try{return JSON.parse(raw)}catch{return null}};
 const object=x=>x&&typeof x==='object'&&!Array.isArray(x);
 const list=x=>Array.isArray(x)&&x.length>0;
 // Use preboot data only: account startup, gifts and first-time tutorial may
 // create a normal fresh save before the player sees the island.
 function inspect(store){
  const account=parse(safe(store,PREFIX+'qt444-tk77-v1'));
  const profile=parse(safe(store,PREFIX+'qt444-living-v1'));
  const life=parse(safe(store,PREFIX+'qt444-life-v1'));
  const story=parse(safe(store,PREFIX+'qt444-mvs25'));
  const cur=object(account)&&typeof account.cur==='string'?account.cur:null;
  const created=cur&&object(account?.accounts)?Number(account.accounts[cur]?.created):NaN;
  const existing=!!(cur&&object(account.accounts)&&object(account.accounts[cur])&&Number.isFinite(created)&&created>0&&created<RELEASE_START);
  const played=!!((object(profile)&&(profile.xp>0||profile.completed>0||profile.duels>0||profile.crystals>0||profile.coins!==undefined&&profile.coins!==120&&Number.isFinite(profile.coins)||list(profile.history)||list(profile.discovered)||Array.isArray(profile.upgrades)&&profile.upgrades.some(x=>x>0)||profile.roster75?.joined?.length>1||profile.training80==='done'||profile.training80==='skipped'||profile.bike99?.owned===true||profile.review444?.nu>0||list(profile.review444?.pets)||profile.ben444?.pet>0||list(profile.pho143?.lots)))||
   (object(life)&&(life.week>1||life.slot>0||list(life.journal)||life.rep>0))||
   (object(story)&&(story.started===true||story.round>0||list(story.seen))));
  return Object.freeze({cur,existing,played});
 }
 const eligible=(snap,current)=>!!current&&(snap.cur===current&&(snap.existing||snap.played)||!snap.cur&&snap.played);
 let initialStore=null;try{initialStore=G.localStorage}catch{}
 const pre=inspect(initialStore);
 // A profile-scoped key is exported, swapped and backed up by existing Q98
 // account storage. Never touch the profile's save key or localStorage.clear.
 const live=()=>G.Q98Save?.local;
 const account=()=>{const a=parse(safe(live(),'qt444-tk77-v1'));return typeof a?.cur==='string'?a.cur:null};
 let shownFor=null,finished=false,timer=0,panel=null,previous=null;
 const seen=()=>['seen','fresh'].includes(safe(live(),KEY));
 function remember(id,value){if(!id||account()!==id)return false;try{live().setItem(KEY,value);return safe(live(),KEY)===value}catch{return false}}
 function complete(){if(finished)return;finished=true;clearInterval(timer);timer=0;}
 function dismiss(){if(finished||!shownFor)return;remember(shownFor,'seen');complete();if(panel?.open)panel.close();panel?.remove();panel=null;previous?.focus?.({preventScroll:true})}
 // Route through the actual island's visible controls.
 const routes=[
  ['street99','VÀO PHỐ','Xây phố · cư dân · giao cơm','◈'],
  ['fishmap444','BẾN HÀM CÁ','Câu cá và khám phá','≈'],
  ['tbc144','TIÊU BẢN CHIẾN','Nuôi và ghép quái','▤'],
  ['dan144','LỐI VỀ','Tiếp cốt truyện','◎']
 ];
 function nativeRoute(code){
  if(!routes.some(r=>r[0]===code)||finished||!shownFor||account()!==shownFor)return;
  const island=D.querySelector('#life72[open] .home86[data-screen="home"]');
  if(!island)return;
  dismiss();
  const nav=()=>island.querySelector?.('[data-life="'+code+'"]');
  if(code==='tbc144'&&nav()?.closest?.('[hidden]'))island.querySelector?.('[data-life="more143"]')?.click();
  const b=nav();if(b&&!b.disabled&&!b.closest?.('[hidden]'))b.click();
 }
 function create(){
  const d=D.createElement('dialog');d.id='new444';d.setAttribute('aria-labelledby','new444-title');d.setAttribute('aria-describedby','new444-desc');
  d.innerHTML='<header><span class="stamp444">QUẬN 444 · HỒ SƠ MỚI</span><button type="button" data-dismiss aria-label="Đóng">×</button></header>'+
   '<div class="guideInk444"><small>ĐỜI SỐNG / 14.4</small><h2 id="new444-title">QUẬN ĐÃ THAY ĐỔI.</h2><p id="new444-desc">Tiến trình của bạn vẫn nguyên. Chọn một nơi để khám phá.</p></div>'+
   '<div class="new444rows">'+routes.map(([code,title,desc,icon],i)=>'<button type="button" data-route="'+code+'" class="route444 '+(!i?'routePrimary444 new444go':'')+'" '+(!i?'autofocus':'')+'><span class="routeIcon444" aria-hidden="true">'+icon+'</span><span><small>0'+(i+1)+' / ĐIỂM ĐẾN</small><b>'+title+'</b><span>'+desc+'</span></span><i aria-hidden="true">›</i></button>').join('')+'</div>'+
   '<footer><button type="button" class="new444skip" data-dismiss>Để sau · về đảo</button></footer>';
  for(const b of d.querySelectorAll('[data-dismiss]'))b.addEventListener('click',dismiss);
  d.addEventListener('click',e=>{const b=e.target?.closest?.('[data-route]');if(b)nativeRoute(b.dataset.route)});
  d.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
  d.addEventListener('close',()=>{if(!finished)dismiss()});
  return d;
 }
 function poll(){
  if(finished)return;
  const id=account();if(!id||!G.Q77Acc?.account||D.querySelector('#tk77gate[open]'))return;
  if(shownFor&&id!==shownFor){complete();if(panel?.open)panel.close();panel?.remove();return}
  if(seen()){complete();if(panel?.open)panel.close();panel?.remove();return}
  if(!eligible(pre,id)){
   // Auth has finished; fresh players should retain only normal tutorial.
   // The original game reloads on switching registered profiles.
   remember(id,'fresh');complete();return;
  }
  if(panel?.open||shownFor||D.hidden||!D.body||typeof mode==='undefined'||mode!=='menu')return;
  const island=D.querySelector('#life72[open] .home86[data-screen="home"]');
  if(!island||island.classList.contains('landing93')||D.querySelector('dialog[open]:not(#life72)')||D.body.classList.contains('lw-cinematic')||G.Q25Campaign?.active||G.Q444StreetHub?.active)return;
  if(typeof G.HTMLDialogElement==='undefined')return;
  previous=D.activeElement;panel=create();(D.fullscreenElement||D.body).append(panel);
  try{G.clearKeys?.();panel.showModal();shownFor=id;panel.querySelector('.new444go')?.focus({preventScroll:true})}catch{panel.remove();panel=null}
 }
 // Don't let modal keyboard input leak into the battle/menu. Let native
 // dialog/tab navigation and Escape work, block only bubbling shortcuts.
 for(const type of ['keydown','keyup'])G.addEventListener(type,e=>{if(!panel?.open)return;if(e.key==='Escape'&&type==='keydown'){e.preventDefault();e.stopImmediatePropagation();dismiss()}else e.stopImmediatePropagation()},true);
 function boot(){if(finished)return;timer=setInterval(poll,350);poll()}
 if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
 // Read-only API used by tests; no ownership or award endpoint.
 G.QNew444=Object.freeze({version:VERSION,key:KEY,inspect,eligible});
})();
