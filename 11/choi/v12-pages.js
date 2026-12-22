// Quận 444 • Xưởng in ở bến. Change plates within the live menu only.
// No replacement of controls, no callbacks on save state, no background ticker.
(()=>{
 'use strict';
 const G=globalThis,D=document,island=D.getElementById('life72');
 if(!G.V10Private||!island||!G.MutationObserver)return;
 // Spot inks on woodcut stamps, shared by the casebook and the alley.
 const K='#170e09',P='#ffe5ae',S='#b57542',R='#cb4424',GOLD='#eda04b';
 const path=(d,fill='none',stroke=K,w=3)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
 const line=(d,stroke=K,w=2)=>path(d,'none',stroke,w);
 const dot=(x,y,r,f,s=K,w=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
 const slits=(x,y,n,h,gap=5,col=K)=>Array.from({length:n},(_,i)=>line('M'+(x+gap*i)+' '+y+'l-3 '+h,col,1.5)).join('');
 const tape=path('M15 29 107 22 110 88 20 94Z',R, K,5)+path('M22 34 102 29 104 69 24 75Z',P)+
   path('M26 46 99 40 100 55 29 61Z',GOLD,K,1.4)+path('M40 50 86 47Q97 47 96 56T87 67L40 69Q29 69 30 59T40 50Z',K)+
   dot(43,59,7,P)+dot(84,56,7,P)+dot(43,59,3,K)+dot(84,56,3,K)+
   path('M31 93 37 80 92 76 99 89Z',S)+line('M29 40 76 36M81 35 96 34M33 88 48 87M70 84 88 83')+slits(55,53,4,11,5,S);
 const mic=path('M50 27 47 65Q45 83 64 85T84 65L85 29Z',S,K,4)+
   path('M38 48 38 64Q38 89 59 92V104H44V111H83V103H68V92Q92 89 93 64V49L86 50 86 64Q86 85 65 85T44 63V48Z',R)+
   path('M49 63 51 29C53 5 87 6 85 30L82 59Q80 79 65 79T49 63Z',P,K,4)+
   line('M53 29L65 28M50 36H64M50 43H64M50 50H61M50 57H61M73 28H85M73 35H85M73 42H85M73 49H84M73 56H82',K,3)+
   line('M18 50 28 55M24 27 36 36M102 29 113 20M102 47 118 43',P,4)+dot(66,66,5,R);
 const group=path('M14 91 21 66 35 61 52 73 69 69 90 58 104 66 112 94 69 90Z',R,K,4)+
   dot(34,47,16,S)+dot(90,44,15,S)+line('M18 45 28 30 42 32 50 43M75 40 83 29 98 32 103 38',K,6)+
   path('M28 107 33 85 52 75 71 75 90 83 99 102Z',P,K,4)+dot(61,59,19,GOLD)+
   path('M39 55 38 45 50 36 63 39 70 32 83 44 82 54 69 47 61 52 56 48Z',K)+
   path('M42 77Q67 92 81 74L79 87 60 98 43 91Z',R)+line('M44 58H78M49 55V62H58L59 56M64 57V62H74V55M58 71H66M36 101 40 94M84 91 88 99');
 const jacket=path('M29 32 51 20 74 20 96 30 118 82 99 90 88 67 92 106 32 108 36 67 24 94 5 86Z',R,K,5)+
   path('M42 22Q28 7 63 6T87 23L64 40Z',P)+path('M31 23 63 41 92 19 83 40 65 56 44 44Z',S)+
   line('M45 47 43 64M76 47V64M63 42V104M34 94 90 93M36 70 53 65 55 72 38 80M86 70 70 65 69 72 86 80M10 77 25 84M97 82 112 75',K,3)+
   slits(40,97,9,8,5)+line('M11 71 31 34M93 36 108 68M35 62 41 52M55 17H76M39 88 54 87',P,2);
 const ticket=path('M22 19 92 11 107 90 37 99Z',S,K,4)+path('M15 27 86 20 96 103 27 111Z',P,K,4)+
   path('M23 34 82 28 83 42 24 48Z',R)+line('M30 57 61 53M31 64 78 58M32 72 48 70M39 97 50 96M54 94 61 93')+
   dot(79,82,24,R)+dot(79,82,18,P)+path('M65 84 74 76 74 82 92 67 78 93 72 94Z',K)+slits(40,33,6,8,6,P);
 const jar=path('M28 23 85 16 88 26 82 31 96 46 102 96 92 105 37 111 25 102 20 53 30 39Z',P,K,5)+
    path('M32 54 90 46 96 93 39 102Z',R)+path('M23 21 89 13 91 27 25 35Z',S)+slits(32,22,10,9,5)+
    path('M43 73 53 67 60 54 66 62 79 59 77 69 88 76 72 81 61 90 54 84 42 89Z',K)+
    dot(63,74,7,GOLD)+dot(64,74,3,K)+line('M29 54 31 76M31 82 33 94M46 44 77 40M89 56 91 73','#fff8d1',2);
 const crown=path('M14 22 61 28 106 19 99 77 64 109 23 81Z',S,K,5)+path('M23 34 61 38 97 29 91 73 64 99 32 76Z',K)+
    path('M27 55 62 28 96 52 92 65 62 47 30 69Z',R)+path('M33 74 62 54 90 70 83 79 63 70 44 85Z',P)+dot(63,84,4,S)+
    line('M8 41 4 25M111 52 114 33M104 81 83 101M37 97 25 88',P,2);
 const hammer=path('M25 104 16 96 69 35 84 49Z',S,K,4)+path('M50 24 65 10 108 50 91 64Z',P,K,4)+
   path('M20 74 105 73 96 86 77 91 75 100 88 102 88 111 43 111 45 104 54 101 54 92 26 87Z',R,K,4)+
   slits(59,27,5,11,5)+line('M26 81 84 81M66 20 98 50M61 104 74 104',P,2)+
   line('M96 35 105 27M88 26 92 12M105 43 117 41',GOLD,4);
 const lightning=path('M10 44 44 46 57 12 62 44 109 39 83 66 96 100 63 85 31 104 35 68Z',R,K,4)+
   path('M69 12 39 67 58 63 51 111 89 49 68 53Z',P,K,4)+line('M16 15 29 32M101 25 111 11M15 84 3 92',GOLD,3);
 const star=path('M7 70 22 58 31 30 52 39 78 13 85 40 108 53 98 76 107 97 78 95 63 111 43 88 16 96Z',R)+
   path('M18 62Q53 16 104 59Q56 104 18 62Z',P,K,4)+dot(60,62,16,GOLD)+path('M57 43Q73 61 59 79Q48 57 57 43Z',K);
 const bowl=line('M75 59 108 14M81 58 116 26',GOLD,5)+
   path('M19 65Q18 50 33 47Q42 34 59 40Q71 34 81 44Q93 44 98 61Z',P,K,4)+
   path('M10 61 108 57Q97 91 74 94L79 104 40 105 43 96Q21 92 10 61Z',R,K,5)+
   line('M23 69 96 66M47 97 71 96M52 26Q47 21 54 12M37 33Q27 25 36 16M66 31Q62 26 70 18',P,4)+
   slits(33,76,7,9,6)+path('M68 73 81 74 74 84 60 88Z',GOLD);
 const tower=path('M21 105 54 37 66 37 103 105 83 107 60 68 41 108Z',S,K,4)+
   line('M42 91 75 89M49 75 69 74',P,5)+dot(59,38,14,R)+dot(59,38,6,P)+
   line('M35 18Q19 38 35 58M83 16Q102 37 83 57M24 9Q0 39 22 68M95 8Q123 37 97 68',P,5)+
   path('M8 88 42 88 75 69 66 82 113 83 85 96 57 92 37 113 44 95Z',R,K,3);
 const icons={case:ticket,jobs86:hammer,skin:jacket,crew23:lightning,practice:jar,hunt:group,album:star,rank:crown,
   radio:tape,studio:mic,crew:group,job:hammer,local:ticket,meet:star,
   'job-0':bowl,'job-1':ticket,'job-3':jacket,'local-0':tower,'local-3':tape,'local-5':bowl};
 function icon(key){
   const art=icons[key];if(!art)return '';
   return '<svg class="plateP12" aria-hidden="true" focusable="false" viewBox="0 0 124 120" stroke-linejoin="round" stroke-linecap="round"><path d="M2 84L17 68 7 68 42 42 23 45 66 25 107 10 91 29 118 28 99 44 123 45 96 67 113 66 68 91 80 94 16 110 29 94 4 101Z" fill="#100e09" stroke="none"/>'+slits(24,52,14,36,6,'#774327')+art+'</svg>';
 }
 function update(){
   const screen=island.querySelector(':scope>[data-screen]:not(.home86)');
   if(!island.open||!screen||screen.hasAttribute('data-printed12'))return;
   screen.setAttribute('data-printed12','');
   for(const b of screen.querySelectorAll('[data-goal80],.alley86>div>button')){
     const key=b.dataset.goal80||(Object.hasOwn(icons,b.dataset.life)?b.dataset.life:b.dataset.life?.split('-')[0]);
     const mark=icon(key);
     if(!mark)continue;
     b.querySelector(':scope>img,:scope>svg')?.remove();
     b.insertAdjacentHTML('afterbegin',mark);
     // The two-line brief is descriptive copy, outside the single-line title fitter.
     const brief=b.querySelector(':scope[data-goal80]>small');
     if(brief&&!brief.childElementCount){
       const copy=D.createElement('span');
       copy.textContent=brief.textContent;
       brief.replaceChildren(copy);
     }
   }
   for(const b of screen.querySelectorAll('.l72crew button')){
     const idx=Number(b.dataset.life?.split('-')[1]);
     const head=G.V10Talk?.icon(idx);
     if(head){
       b.querySelector('img')?.remove();
       b.insertAdjacentHTML('afterbegin',head);
     }
   }
 }
 new MutationObserver(update).observe(island,{attributes:true,attributeFilter:['open'],childList:true});
 update();
 const help=D.getElementById('guide59');
 if(help){
   const actor=help.querySelector('img');
   if(actor)new MutationObserver(()=>{
     if(actor.getAttribute('src')==='assets/duy-attack.png')actor.src='v10-private/team15/quai.png';
   }).observe(actor,{attributes:true,attributeFilter:['src']});
 }
})();
