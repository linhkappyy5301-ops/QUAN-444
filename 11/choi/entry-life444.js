/* Four title destinations. Keep old PvP and hunt internals intact; only replace their cover access. */
(()=>{'use strict';const D=document,G=globalThis,by=id=>D.getElementById(id);
 const nav=by('nav57'),cards=by('tbcTitle444'),garden=by('gardenTitle444');if(!nav||!cards||!garden)return;
 const tuck=()=>{for(const id of ['arena999Open','life72Open']){const old=by(id);if(old){old.hidden=true;old.setAttribute('aria-hidden','true');old.tabIndex=-1;}}};
 tuck();if(G.MutationObserver)new MutationObserver(tuck).observe(nav,{childList:true});
 const ready=()=>typeof mode!=='undefined'&&mode==='menu'&&!G.Q444StreetHub?.active&&!G.Q59Tap?.active&&!D.querySelector('dialog[open]');
 const resume=()=>G.Q72Life?.open?.(true);
 cards.addEventListener('click',()=>{if(!ready())return;if(G.Q72Life?.read?.().run){resume();return;}location.assign(new URL('../tieu-ban-chien/index.html?v=1443'+(G.Q25Volatile?'&fresh=1':''),D.baseURI));});
 garden.addEventListener('click',()=>{if(!ready())return;const state=G.Q72Life?.read?.();if(!state||state.run||state.slot>=14){resume();return;}if(!G.QDo99?.enter(true,'activity-lab'))resume();});
})();
