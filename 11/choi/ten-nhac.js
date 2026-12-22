// One short, non-interactive caption on the active display surface.
(()=>{
 'use strict';
 let box,label,timer;
 function clear(){
  clearTimeout(timer);
  box?.remove();
 }
 globalThis.Q444SongTitle=function(name,station){
  clear();
  if(!name)return;
  const ui=document.querySelector('dialog[open]:last-of-type')||document.querySelector('dialog[open]');
  // The station already has a persistent title in the tuned receiver.
  if(station&&ui?.querySelector('#l72station'))return;
  if(!box){
   box=document.createElement('div');
   box.id='q444SongName';
   box.setAttribute('role','status');
   box.setAttribute('aria-atomic','true');
   const icon=document.createElement('span');
   icon.setAttribute('aria-hidden','true');
   for(let i=0;i<4;i++)icon.append(document.createElement('i'));
   label=document.createElement('b');box.append(icon,label);
  }
  label.textContent=name;
  box.className=(typeof mode!=='undefined'&&mode==='play'&&!ui)?'inBattle':'';
  const mount=ui||document.fullscreenElement||document.body;
  mount.append(box);
  timer=setTimeout(clear,3850);
 };
})();