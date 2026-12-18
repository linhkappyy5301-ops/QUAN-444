// Fit short Vietnamese text at its real painted width, after fonts and
// dialog layout have settled. No polling, truncation or changes to controls.
(()=>{
 'use strict';
 const D=document;
 if(!globalThis.MutationObserver||!D.createRange||!D.defaultView)return;
 const samples=D.createElement('canvas').getContext('2d');
 if(!samples?.measureText)return;
 const targets='h2,h3,legend,summary,b,strong,button,p,small,.name60,.place60,.case86 b,.stations75 span,.skinChoices444 button>span,#skinStation75,.line84,.role75 span,.u4name,.zone75 span,.ldStats span,.ldEquip .gear span,.full791 span,.seatPic75+b,.ldHQOptions button span';
 const roots='dialog,#dialog,#tk77toast,#notice,#shTalk,#shMissions,#shStores';
 const ignore='[hidden],.hidden,.sr60,.sr-only,svg,kbd,.keyHint59,.turn791,.ldBoard>h2#panelTitle57,[aria-hidden=true]';
 const fitted=new WeakMap(),dirty=new Set(),watched=new WeakSet();
 let frame=0;
 const num=x=>parseFloat(x)||0;
 function restore(el){
  const state=fitted.get(el);
  if(state){
   for(const [key,old,rank,value] of state){
    if(el.style.getPropertyValue(key)===value)el.style.setProperty(key,old,rank)
   }
   fitted.delete(el)
  }
 }
 function apply(el,size){
  const state=[];
  for(const [key,value] of [['font-size',size+'px'],['white-space','nowrap']]){
   const old=el.style.getPropertyValue(key),rank=el.style.getPropertyPriority(key);
   el.style.setProperty(key,value,'important');
   state.push([key,old,rank,el.style.getPropertyValue(key)])
  }
  fitted.set(el,state)
 }
 // First measure at authored size. Use native line boxes to distinguish
 // genuine wrapping from padding, multicolour text and intentional line breaks.
 function needed(el,range){
  if(!el.clientWidth||el.clientWidth<28||el.childElementCount||el.closest(ignore))return;
  const text=el.textContent.trim().replace(/\s+/g,' ');
  if(!text.includes(' '))return;
  const words=text.split(' ').filter(s=>/[\p{L}\d]/u.test(s)).length;
  if(words<2||words>7)return;
  range.selectNodeContents(el);
  const boxes=range.getClientRects();
  if(!boxes.length)return;
  if(el.scrollWidth<=el.clientWidth+1&&Math.abs(boxes[boxes.length-1].top-boxes[0].top)<3)return;
  const style=getComputedStyle(el),font=num(style.fontSize),space=num(style.letterSpacing);
  const limit=el.clientWidth-num(style.paddingLeft)-num(style.paddingRight)-2;
  if(font<10||limit<23)return;
  const letters=style.textTransform==='uppercase'?text.toLocaleUpperCase('vi'):text;
  samples.font=style.fontStyle+' '+style.fontWeight+' '+font+'px '+style.fontFamily;
  const width=samples.measureText(letters).width+letters.length*space;
  const next=Math.floor(Math.min(font,font*limit/Math.max(1,width)) * 9.9)/10;
  // Unusually long names and accessibility settings may take another line
  // instead of spilling into a neighbouring control.
  if(next>=10.3)return next
 }
 function flush(){
  frame=0;
  const labels=new Set(),range=D.createRange();
  for(const root of dirty)if(root.isConnected&&root.clientWidth){
   if(root.matches('dialog:not([open]),.hidden,[hidden]'))continue;
   for(const n of root.querySelectorAll(targets))labels.add(n)
  }
  dirty.clear();
  for(const n of labels)restore(n);
  const changes=[];
  for(const n of labels){const s=needed(n,range);if(s)changes.push([n,s])}
  for(const [n,s]of changes)apply(n,s)
 }
 function schedule(root){
  dirty.add(root);
  if(!frame)frame=requestAnimationFrame(flush)
 }
 function watch(root){
  if(watched.has(root))return;
  watched.add(root);
  const observer=new MutationObserver(changes=>{
   if(changes.some(c=>c.type!=='childList'||[...c.addedNodes,...c.removedNodes].some(n=>n.nodeType===3||
    n.nodeType===1&&!n.matches('canvas,kbd,.turn791,#wire790,#bond790,#print789,.keyHint59'))))schedule(root);
  });
  observer.observe(root,{attributes:true,attributeFilter:['open'],childList:true,characterData:true,subtree:true});
  schedule(root)
 }
 const resize=()=>D.querySelectorAll(roots).forEach(n=>{watch(n);schedule(n)});
 new MutationObserver(ms=>{
  for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&n.matches(roots))watch(n)
 }).observe(D.body,{childList:true});
 D.addEventListener('toggle',e=>{if(e.target?.matches?.('dialog[open]'))watch(e.target)},true);
 addEventListener('resize',resize,{passive:true});
 D.fonts?.addEventListener?.('loadingdone',resize);
 resize()
})();
