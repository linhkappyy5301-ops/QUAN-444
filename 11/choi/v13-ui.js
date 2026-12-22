// Sắt lồng xương • reusable etchings, no extra assets, no copied reference art.
(()=>{
 'use strict';
 const doc=document;
 const note=doc.getElementById('notice');
 if(note){
   const raised=()=>note.classList.toggle('receipt13',/^Trúng điểm yếu|^Khớp sóng|^Đã cứu người/.test(note.textContent));
   new MutationObserver(raised).observe(note,{childList:true});
   raised();
 }
 if (!globalThis.V10Private || doc.documentElement.style.getPropertyValue('--u13-corner')) return;
 const root=doc.documentElement.style;
 const repeat=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
 const ink='#100c0b', rust='#653924', raw='#b78556', glint='#f7d291';
 const path=(d,fill='none',stroke=ink,w=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
 const disk=(x,y,r,fill,stroke=ink,w=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
 function etch(name,w,h,d){
   const markup='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'" stroke-linejoin="round">'+d+'</svg>';
   root.setProperty('--u13-'+name,'url("data:image/svg+xml,'+encodeURIComponent(markup)+'")');
 }
 function bolt(x,y){
   return '<g transform="translate('+x+' '+y+')">'+path('M-6 -3L0 -7L6 -3V3L0 7L-6 3Z',rust,ink,1.6)+
    path('M-5 3V-3L0-6L5-3','none',raw)+disk(0,0,4,raw)+path('M-3 2L3-2','none',ink,1.6)+path('M-3 1L2-2','none',glint,.7)+'</g>';
 }
 // One cast plate curls into the housing in the same way ribs curl around the engine on Đảo 08.
 const flange=path('M1 35V7L7 1H91L68 6H42L37 10H26L19 17H12L8 22V31Z','#503328',ink,2)+
   path('M2 34V8L8 2H82M21 10H32L39 4H67M21 13H24L29 8H37','none',raw,1.6)+
   path('M3 9L9 3H18M34 9H23M40 3H56','none',glint)+
   repeat(4,i=>path('M'+(39+5*i)+' 2l-3 4','none',ink,1.4))+
   path('M10 24Q7 12 20 11Q10 16 10 24ZM6 29Q2 22 5 16Q6 23 9 19Z',raw)+bolt(12,10);
 etch('corner',92,37,flange);
 etch('corner-r',92,37,'<g transform="translate(92 0) scale(-1 1)">'+flange+'</g>');
 etch('pin',16,16,bolt(8,8));
 // A genuine three-position pressure dial. Each dot corresponds to one tier.
 const dial=disk(36,36,35,ink)+disk(36,36,32,'#3c2c23',raw,1.4)+disk(36,36,28,'#ebc688',ink,3)+
   path('M44 14Q57 19 60 31L52 32Q50 23 41 21Z','#aa371f','none')+
   repeat(19,i=>'<g transform="rotate('+(10*i-90)+' 36 36)">'+path('M36 11V'+(i%3?15:18),'none',ink,i%3?1:2.5)+'</g>')+
   path('M13 44H59L52 55L42 61H30L20 56Z',ink)+
   repeat(3,i=>disk(26+10*i,51,2.5,i===2?'#ed7041':glint,ink,.5))+
   path('M2 33Q6 5 32 2M39 2Q55 5 60 12','none',glint,1.4)+
   path('M15 63Q39 74 58 60','none',rust,1.4);
 etch('gauge',72,72,dial);
 etch('needle',72,72,path('M35 13L40 35L37 43H33L32 36Z','#c23419',ink,1.7)+disk(36,36,6,rust,ink,1.4)+disk(36,36,3,glint));
 // Interrupted wheel around the press-pad, leaving the centre free for the combat verb.
 etch('wheel',80,80,repeat(4,i=>'<g transform="rotate('+i*90+' 40 40)">'+
    path('M15 12Q37 -6 62 9L58 12Q39 2 20 16Z',rust,ink,1.6)+
    path('M16 12Q37 -4 61 9','none',raw,1.6)+path('M23 8Q31 4 41 3','none',glint)+
    path('M56 13L61 10L68 16L65 19Z',raw,ink,1.6)+
    path('M59 14L62 12M62 17L65 14','none',ink)+
    path('M20 17Q31 8 41 9','none','#c5965c',1.4)+'</g>'));
 // Four contacts close on the actual four hits required for overload. Charge is a
 // separate requirement and keeps its own meter. Never simulate either value.
 const desk=doc.getElementById('overload'), touch=doc.getElementById('u4stat');
 if(!desk||!touch||typeof updateHUD!=='function')return;
 const contacts=[desk,touch].map(parent=>{
   const row=doc.createElement('span');
   row.className='contacts13';row.setAttribute('aria-hidden','true');
   for(let i=0;i<4;i++)row.append(doc.createElement('i'));
   parent.append(row);return row;
 });
 let bits=-1;
 const paint=updateHUD;
 updateHUD=function(){
   const result=paint.apply(this,arguments);
   if(mode==='play'){
     const n=Math.min(4,combatHits), state=over>0?6:n===4&&charge>=100?5:n;
     if(state!==bits){
       bits=state;
       for(const el of contacts){
         el.dataset.state=state;
         for(let i=0;i<4;i++)el.children[i].classList.toggle('lit13',i<state);
       }
     }
   }
   return result;
 };
})();
