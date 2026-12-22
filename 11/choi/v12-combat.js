// Ngã rẽ · Lớp in trên bản đồ. Retain Q98Turn's contract and HP preview.
// Districts reuse the dispatch cuts. Decisions have small, original line
// drawings in the same inks. Each lives on an actual crop of the island.
(()=>{
 'use strict';
 const kind={rush:'Mạo hiểm',guard:'Ứng biến',rest:'Hồi sức'};
 const cuts={rice:'rice',film:'photo',rush:'hem',drain:'cong',market:'cho',shadow:'ben'};
 const paper='#ffe0a1',red='#bc4327',ink='#18110c',bronze='#b77b47',dark='#443324';
 const path=(d,f='none',w=3,s=ink)=>'<path d="'+d+'" fill="'+f+'" stroke-width="'+w+'" stroke="'+s+'"/>';
 const dot=(x,y,r,f=paper,w=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke-width="'+w+'"/>';
 const hatch=(n,x,y,len,step=7)=>path(Array.from({length:n},(_,i)=>'M'+(x+step*i)+' '+y+'l-5 '+len).join(''),'none',1.5,ink);
 const tick=path('M-73 -24l-21 -11M-78 -10l-26 -1M-73 2l-17 11M69 -22l19 -11M76 -11l25 -4M73 4l19 8','none',3,paper);
 const drop=path('M0 -31C-5 -13 -23 -7 -22 10A22 21 0 1 0 22 10C22 -6 5 -13 0 -31Z',red,4)+path('M-14 7q1 -6 7 -13','none',3,paper);
 const symbols={
   plate:path('M-52 -34Q-24 -33 0 -51Q22 -33 52 -35L43 9L0 51L-44 9Z',bronze,5)+path('M-41 -24L1 -39L40 -24L33 4L0 39L-33 4Z',dark)+path('M0 -38L0 38L32 4L39 -24Z',paper)+dot(-24,-12,5)+dot(23,-12,5,red)+hatch(4,10,-27,11),
   repair:dot(-9,1,48,dark,5)+dot(-9,1,36,bronze)+dot(-9,1,27,ink)+path('M-24 -15L8 17M-24 16L7 -15M-32 1H15M-9 -22V24','none',3,bronze)+
      path('M-36 39L19 -15Q14 -46 48 -48L36 -28L48 -18L65 -33Q70 -9 38 -2L-24 51Z',paper,4)+path('M-23 36L20 -8','none',3,red)+dot(-28,41,3,ink,1),
   iron:path('M-94 15H-50L-42 -1L71 -27L89 -11L46 27L-40 36L-48 26H-94Z',bronze,5)+path('M-39 22L82 -11L45 25L-39 35Z',paper,2)+path('M-54 -8L-38 42M-83 18V24M-71 18V24M-61 18V24','none',6)+hatch(7,-27,-1,16)+'<g transform="translate(17 -9) scale(.87)">'+drop+'</g>',
   bandage:path('M-28 -34V-46H28V-34H18V-39H-18V-34Z',bronze)+path('M-55 -34H55V40H-55Z',red,5)+path('M-55 -15H55M-46 -34V40M46 -34V40','none',3)+dot(-45,29,4)+dot(45,29,4)+path('M-7 -22H7V-7H23V7H7V23H-7V7H-23V-7H-7Z',paper,3)+hatch(4,14,19,14),
   radio:path('M-44 -25L8 -53','none',6)+path('M-58 -31L58 -27L53 39H-58Z',bronze,5)+path('M-49 -20H46V-5H-49Z',ink)+path('M-46 -13H36','none',3,'#c3db58')+path('M0 -21L-2 -7','none',3,red)+dot(30,15,14,ink)+dot(30,15,7,red,2)+path('M-47 5H7M-48 12H7M-48 19H7M-49 26H7','none',4),
   meteor:path('M-68 40Q-55 6 -23 -9L87 -47L41 -17L65 -20L-3 29Z',red,5)+path('M-28 23L-13 -3L43 -25L-4 12Z',paper)+dot(-31,11,25,bronze,4)+path('M-31 -7L-26 5L-13 6L-24 15L-21 28L-31 21L-43 28L-39 15L-49 6L-36 5Z',paper,2)+path('M-71 -24H-48M-60 -36V-12M45 28H60M53 20V36','none',3,paper),
   rescue:path('M-60 -20H-32L32 -47V27L-30 10H-60Z',red,5)+path('M-42 11H-26L-13 42H-35Z',bronze,4)+path('M-57 -15L-27 -16L-5 -26V11L-27 4H-56Z',paper)+path('M29 -43Q51 -10 29 25Q8 -8 29 -43Z',ink)+path('M46 -28Q61 -9 46 10M56 -39Q81 -8 55 19','none',4,paper)+hatch(3,-48,-10,10),
   hunters:dot(0,0,42,red,5)+dot(0,0,32,ink)+dot(0,0,17,bronze)+dot(0,0,8,red)+path('M-55 0H-22M22 0H55M0 -51V-22M0 22V51','none',5,paper)
 };
 function print(id){
   if(!Object.hasOwn(symbols,id))return globalThis.V10Ink.art(cuts[id]||id);
   return '<span class="plate107 symbol12" aria-hidden="true"><svg viewBox="-110 -58 220 116" fill="none" stroke="'+ink+'" stroke-linecap="round" stroke-linejoin="round" focusable="false"><g transform="rotate(-5)">'+(id==='iron'||id==='meteor'?'':tick)+symbols[id]+'</g></svg></span>'
 }
 function plate(a,h){
   const net=a.cost?-a.cost:a.heal?Math.min(a.heal,h.maxhp-h.hp):0;
   const hp=a.cost||a.heal?'<span class="predict98">'+(a.heal&&!net?'Đầy HP':(net>0?'Hồi đến ':'Còn ')+Math.ceil(h.hp+net)+' HP')+'</span>':'';
   return '<span class="shot98">'+print(a.id)+'<span class="mark98">'+kind[a.type]+'</span>'+hp+'</span>'
 }
 globalThis.Q98Turn=Object.freeze({plate})
})();
