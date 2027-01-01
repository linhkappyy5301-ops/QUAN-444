/* Menu destinations deliberately keep the existing story, calendar, and verified receipts. */
(()=>{'use strict';const D=document,G=globalThis,by=id=>D.getElementById(id);
 const nav=by('nav57'),story=by('start'),cards=by('tbcTitle444'),garden=by('gardenTitle444'),prefs=by('prefs57');if(!nav||!story||!cards||!garden||!prefs)return;
 const title=by('titleScreen'),tool=title.querySelector('.t57tools'); title.classList.add('fieldMenu444');
 const nativeShapes={start:'M2 17Q14 3 30 16Q15 29 2 17ZM3 13L10 8M18 7L26 10M4 21L10 24M23 24L28 20M21 16a5 6 0 1 1-10 0a5 6 0 1 1 10 0M16 13v6',hunt:'M2 8L9 10L13 6L17 10L25 8L28 5L27 15L23 21L20 20L17 27L13 23L8 24L8 19L4 16ZM6 12L12 15L9 16ZM20 15L25 12L23 17ZM14 19L17 18M22 8L21 4M6 20L3 24',jobs:'M3 11L28 9L29 26L3 27ZM11 10L12 6L19 5L21 9M3 14L28 13M15 16L16 23M12 20L20 19M6 23V21M26 17V20',arena:'M3 4L9 6L24 21L21 24L6 9ZM19 20L26 13M22 20L29 27M25 27L29 23M29 4L25 10L16 18M6 23L11 18M3 26L6 29',prefs:'M14 4L18 3L19 7L23 9L26 7L29 12L26 15L26 18L29 21L25 25L22 23L18 25L17 29L12 28L12 25L8 22L5 24L2 19L5 16L4 13L2 10L6 6L9 9L13 8ZM21 16a5 5 0 1 0-10 0a5 5 0 1 0 10 0M13 18L19 14'};
 const stencil=k=>'<svg class="brand12" aria-hidden="true" viewBox="0 0 32 32"><path d="'+nativeShapes[k]+'" stroke="currentColor" stroke-linejoin="round" stroke-width="2.1" fill="none"/></svg>';
 function decorate(b,k,label){b.classList.add('fieldChoice444');b.dataset.field=k;b.setAttribute('aria-label',label);b.innerHTML=(nativeShapes[k]?stencil(k):'')+'<span class="fieldLabel444">'+({'Câu chuyện chính':'Cốt truyện','Vườn ươm':'Vườn','Đấu trường nhanh':'Đấu trường'}[label]||label).toLocaleUpperCase('vi-VN')+'</span>';return b;}
 function newChoice(id,k,label){const b=D.createElement('button');b.type='button';b.id=id;return decorate(b,k,label)}
 story.removeAttribute('data-ink');decorate(story,'start','Câu chuyện chính');decorate(cards,'cards','Đấu bài');decorate(garden,'garden','Vườn ươm');
 const hunt=newChoice('huntTitle444','hunt','Săn quái nhanh'),jobs=newChoice('jobsTitle444','jobs','Kiếm việc làm');
 const small=D.createElement('div');small.className='fieldSides444';small.append(cards,garden);nav.append(story,hunt,jobs,small);
 prefs.removeAttribute('data-ink');prefs.setAttribute('aria-label','Cài đặt');prefs.title='Cài đặt';prefs.innerHTML=stencil('prefs');tool?.append(prefs);
 const tuck=()=>{
  const old=by('life72Open');if(old){old.hidden=true;old.setAttribute('aria-hidden','true');old.tabIndex=-1;}
  const arena=by('arena999Open');
  if(arena&&!arena.classList.contains('fieldChoice444')){
   arena.hidden=false;arena.removeAttribute('aria-hidden');arena.removeAttribute('tabindex');
   decorate(arena,'arena','Đấu trường nhanh');nav.insertBefore(arena,small);
   arena.addEventListener('click',e=>{if(G.Q72Life?.read?.().run){e.stopImmediatePropagation();resume();}},true);
  }
 };
 tuck();if(G.MutationObserver)new MutationObserver(tuck).observe(nav,{childList:true});
 const ready=()=>typeof mode!=='undefined'&&mode==='menu'&&!G.Q444StreetHub?.active&&!G.Q59Tap?.active&&!D.querySelector('dialog[open]');
 const resume=()=>G.Q72Life?.open?.(true);
 const blocked=()=>{const state=G.Q72Life?.read?.();return !state||state.run||state.slot>=14||state.dig85};
 const notice=D.createElement('div');notice.className='fieldNotice444';notice.setAttribute('role','status');nav.append(notice);
 let timer;const say=(t,ms=5000)=>{notice.textContent=t;clearTimeout(timer);timer=setTimeout(()=>notice.textContent='',ms)};
 // The saved journal is the only source for an interrupted-hunt notice.
 const interrupted=G.Q72Life?.read?.().journal?.at(-1);
 if(interrupted?.kind==='mission'&&interrupted.lost&&interrupted.text==='Đã rút lui.')say('Kèo gián đoạn · đã tính 1 buổi. Xem Câu chuyện chính để tiếp.',12000);
 function begin(fn,back){if(!ready())return;if(blocked()){resume();return;}try{if(!fn(back||(()=>{})))say('Chưa thể mở. Thử lại.')}catch(e){console.error('Menu hoạt động',e);say('Chưa thể mở. Thử lại.')}}
 cards.addEventListener('click',()=>{if(!ready())return;if(G.Q72Life?.read?.().run){resume();return;}ldGoCards1500();});
 garden.addEventListener('click',()=>begin(done=>G.QBen444?.enterLab(G.Q75.main,done,'menu')));
 hunt.addEventListener('click',()=>{if(!ready())return;if(G.Q72Life?.read?.().run){resume();return;}if(!G.Q72Life?.contract(G.Q75.main))resume()});
 const options=[
 ['fish','Câu cá','Bến Hàm Cá',done=>G.QBen444?.enterFishing(G.Q75.main,done,'menu'),null,'ben'],
 ['quan','Sạp Đồ Nghề','Bán đồ chế từ quái',done=>G.QQuan1500?.enter(done),null,'quan'],
 ['ship','Giao hàng','Nhận đơn tại quán',null,'shipper-review444.mjs','rice'],
 ['photo','Chụp ảnh dị thể','Máy ảnh của anh Dũng',null,'photo-review444.mjs','photo'],
 ['mine','Đào đá','Xưởng Bơm 08',done=>G.QPumpReview444?.enter(done,'menu'),null,'mine']
 ];
 // Actual outputs; no promise of a new reward on repeat work.
 const jobValue={
  fish:['Cá, xu khi bán cá','Nuôi pet, giao đơn, dùng xu rèn đồ'],
  quan:['Xu khi bán được đồ','Rèn nhân vật, xây phố; giúp cư dân'],
  ship:['Xu theo đơn giao thành công','Rèn đồ, xây phố; giao cơm mở quán'],
  photo:G.Q444Trial==='gardenflow1504'?['Tiêu bản loài mới','Nuôi dị thể ở Vườn ươm']:['Giấy ảnh từ hồ sơ mới','Rửa thẻ Đấu bài, mở hồ sơ săn'],
  mine:['Khoáng, hóa chất','Rửa thẻ; pha hồi sức, ươm, xây phố']
 };
 const dossier=(o,i)=>'<button type="button" class="ldContract mission60" id="jobTitle444'+o[0]+'" data-kind87="'+o[0]+'" data-print="work444" aria-label="'+o[1]+'"><span aria-hidden="true" class="tab71">HS · 0'+(i+1)+'</span><span class="shot60">'+(o[5]==='quan'?G.QQuan1500?.picture()||'':G.V10Ink.art(o[5]))+'<span class="place60">'+o[2]+'</span></span><span class="info60"><span class="docket110"><strong class="name60">'+o[1]+'</strong></span><span class="jobValue1504"><span><b>THƯỞNG:</b> '+jobValue[o[0]][0]+'</span><span><b>DÙNG ĐỂ:</b> '+jobValue[o[0]][1]+'</span></span><span class="ldRewards"><span>Nhận việc</span><span class="open60" aria-hidden="true"><i>›</i></span></span></span></button>';
 let launching=false, launchToken=0;
 function cancelLoad(){launchToken++;launching=false;}
 function deskStatus(text,busy=false){const desk=by('jobsDesk444');if(!desk)return;let status=desk.querySelector('.jobsStatus1469');if(!status){status=D.createElement('p');status.className='jobsStatus1469';status.setAttribute('role','status');desk.querySelector('.jobsMast444').after(status);}status.textContent=text;status.hidden=!text;desk.dataset.launching=String(busy);desk.querySelector('.ldContractGrid')?.setAttribute('aria-busy',String(busy));desk.querySelectorAll('.mission60').forEach(b=>{b.disabled=busy;});}
 function deskOpen(){if(!ready())return;if(blocked()){resume();return;}ldModal('KIẾM VIỆC LÀM','CÔNG VIỆC TRONG QUẬN','<section id="jobsDesk444"><header class="jobsMast444"><h2>Kiếm việc làm</h2><button type="button" class="navBoard60 deskBack444" aria-label="Quay về menu">‹ Về menu</button></header><div class="ldContractGrid" role="group" aria-label="Chọn công việc">'+options.map(dossier).join('')+'</div></section>',[],'work444');
  const d=by('dialog');d.classList.add('ldBoard');d.classList.remove('aux60');d.querySelector('.deskBack444').onclick=()=>{cancelLoad();menu()};
  options.forEach(o=>by('jobTitle444'+o[0]).onclick=()=>goJob(o));
 }
 function goJob(opt){if(launching||mode!=='work444')return;
  // Duy's existing own-bike condition: use the same native vehicle garage,
  // not a duplicate shop, a free motorbike or a new price.
  if(opt[0]==='ship'&&!G.QBike99?.owned()){
   const old=G.QReview444?.snapshot()?.shipper;
   const note=old?.phase==='street'?'Ca cũ đã lưu. Có xe máy rồi quay lại để giao tiếp.':'QUÁI! lêDUY cần xe máy của mình để giao cơm hoặc chở người.';
   ldModal('QUÁI XẾ','CẦN XE MÁY','<section id="deliveryNeedBike1460"><h3>Chưa có xe máy</h3><p>'+note+'</p><div class="ldActions"><button type="button" data-bike-garage1460>Xem xe ở Hẻm cơ khí</button><button type="button" data-bike-back1460>Về việc làm</button></div></section>',[],'work444');
   const card=by('deliveryNeedBike1460');
   card.querySelector('[data-bike-garage1460]').onclick=()=>{menu();if(!G.QDo99?.enter(false,'activity-bike'))deskOpen()};
   card.querySelector('[data-bike-back1460]').onclick=()=>{menu();deskOpen()};
   return
  }
  launching=true;const ticket=++launchToken;
  const activate=mod=>{
   if(ticket!==launchToken||mode!=='work444'||!by('jobsDesk444')){if(ticket===launchToken)cancelLoad();return;}
   menu();const done=()=>{if(ticket!==launchToken)return;launching=false;if(ready())deskOpen()};
   if(blocked()){cancelLoad();resume();return}
   try {
    if(!ready()||!(mod?mod.enter(done):opt[3](done))){cancelLoad();if(ready()){deskOpen();deskStatus('Chưa mở được công việc. Hãy thử lại.')}return;}
    if(mod){const host=D.querySelector('#'+(opt[0]==='ship'?'shipperReview444':'photoReview444')+' > div')?.shadowRoot;for(const id of ['cityReturn','briefReturn']){const b=host?.getElementById(id);if(b){b.textContent='‹ Về việc làm';b.setAttribute('aria-label','Về việc làm')}}}
   } catch(e){console.error(e);cancelLoad();if(ready()){deskOpen();deskStatus('Chưa mở được công việc. Hãy thử lại.')}}
  };
  if(opt[4]){
   // Keep the selected job screen visible until the module is ready. Back/Escape
   // cancels only the pending launch, never a playing job or its saved progress.
   deskStatus('Đang mở '+opt[1]+'…',true);
   import(new URL(opt[4]+'?v=1504',D.baseURI).href).then(activate).catch(e=>{
    console.error(e);if(ticket!==launchToken)return;cancelLoad();
    if(mode==='work444')deskStatus('Chưa mở được công việc. Hãy thử lại.');
   });return;
  }
  activate(null);
 }
 jobs.onclick=deskOpen;
 G.addEventListener('keydown',e=>{if(mode==='work444'&&e.key==='Escape'){e.preventDefault();cancelLoad();menu()}},true);
})();
