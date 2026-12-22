// Quận 444 · Four portraits in a 2 × 2 atlas. Use only the actual speaker.
// Story, room and field code keep control over timing and name labels.
(() => {
  'use strict';
  const keys = ['duy','dung','linh'];
  const labels = new Map([
    ['Duy','duy'],['QUÁI! lêDUY','duy'],['Dũng','dung'],['Khứa Dũng','dung'],
    ['Linh','linh'],['Phương Linh','linh']
  ]);
  function set(el, key) {
    if (!el) return;
    if (keys.includes(key) || key==='quai') el.dataset.face444=key;
    else delete el.dataset.face444;
  }
  function name(el, who) { set(el, labels.get(who)); }
  // Tutorial hints temporarily replace the speaker. Scope observation to
  // this room's label so no polling or playfield DOM scan is needed.
  function room(el) {
    const label=el.querySelector('strong');
    const sync=()=>name(el,label.textContent);
    new MutationObserver(sync).observe(label,{childList:true,characterData:true,subtree:true});
    sync();
  }
  function radio(el, label, i) {
    // Non-party callers can also pass a party index for voice or sound.
    const key=keys[i] && chars[i]?.name===label ? keys[i] : null;
    set(el,key==='duy' && active===0 && over>0 ? 'quai' : key);
  }
  function icon(i) {
    return keys[i] ? '<span class="voice444" data-face444="'+keys[i]+'" aria-hidden="true"></span>' : '';
  }
  const notice=document.getElementById('notice'), caption=document.getElementById('ldRadio');
  if (notice && caption && typeof ResizeObserver==='function') {
    new ResizeObserver(()=>{
      caption.style.setProperty('--notice-h444', notice.offsetHeight+'px');
    }).observe(notice);
  }
  window.V10Talk=Object.freeze({set,name,room,radio,icon});
})();
