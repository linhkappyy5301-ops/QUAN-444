// Đảo 08 · Khắc dấu ở bến. No event remapping: replace only the artwork
// inside the existing targets and leave the five geography anchors intact.
(()=>{
 'use strict';
 const island=document.getElementById('life72');
 if(!globalThis.V10Private||!island||!globalThis.MutationObserver)return;
 const K='#0b0908',P='#ffecc5',R='#fb402b',S='#ac8963';
 const path=(fill,d,stroke='none',width=0)=>'<path fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" d="'+d+'"/>';
 const cut=(color,w,d)=>path('none',d,color,w);
 const dot=(x,y,r,col)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'"/>';
 // The outer edge is intentionally not a circle: two passes of a worn stamp,
 // visible on the narrowest phone at around 34 CSS pixels across.
 const rim=path(R,'M4 29Q3 11 22 3L20 6Q34 -1 46 5L44 6L56 12L54 14L62 24L61 28L65 37L62 36Q60 56 44 61L45 59L25 64L18 61L20 60Q5 56 0 36Z',K,3)+
   path(P,'M2 29Q4 7 25 3L28 5Q42 0 54 11L52 12Q67 23 60 43L59 40Q51 62 28 61L23 59L24 60Q9 56 5 46L4 48Z',K,2.3)+
   path(K,'M6 29Q6 13 25 7L23 9L41 6L39 7Q58 11 58 31L56 29Q61 46 42 54L44 53Q17 64 7 41L9 42Z')+
   cut(S,1.1,'M10 23Q11 17 20 12M38 8L45 10L51 15M14 48L21 53M49 49L56 39')+
   cut(K,1.5,'M4 17L11 12M2 25L11 15M55 53L61 47M47 58L57 51M57 14L58 21');
 const blade=path(P,'M12 10L21 14L44 39L39 44L14 21Z',K,2.2)+
   path(R,'M43 39L53 48L48 53L39 44Z',K,2.1)+
   cut(K,1.7,'M16 18L37 40M43 45L47 42M46 48L50 45')+
   path(P,'M32 45L45 32L48 36L35 48Z',K,2);
 const art={
   mission:blade+'<g transform="translate(64 0) scale(-1 1)">'+blade+'</g>'+
     path(R,'M10 32Q30 10 54 31Q34 53 10 32Z',K,2.6)+
     path(P,'M15 32Q28 18 49 31Q34 45 15 32Z')+
     dot(32,31.5,8.8,K)+dot(32,31.5,6.4,'#c5ef71')+path(K,'M31 23Q39 31 32 41Q25 34 31 23')+dot(29,29,1.7,'#fff')+
     path(R,'M30 18L32 8L35 18ZM29 46L32 55L34 46Z'),
   goals:cut(P,4,'M28 13C10 15 8 45 26 50Q47 55 50 35M48 23L44 17L39 15')+
     cut(P,3.5,'M31 22C18 23 18 41 31 42Q39 42 41 34')+
     cut(P,2.5,'M10 32L18 32M31 45L31 54')+
     path(R,'M32 33L39 17L38 11L46 5L47 13L56 14L49 21L44 20Z',K,1.4)+
     cut(R,4,'M29 35L48 12')+dot(30.5,32,5.3,R)+dot(29,33,1.9,P),
   book:path(P,'M13 16L43 10L48 14L51 48L19 53Z',K,2)+
     path(S,'M18 47L46 42L48 46L20 50Z')+
     path(K,'M18 17L42 13L46 40L20 44Z')+
     cut(P,3,'M12 22L20 21M12 30L20 29M14 38L22 37')+
     cut(P,2.6,'M24 21L39 18M25 27L34 25')+
     path(R,'M28 32L39 30L41 51L35 46L31 53Z',K,1.7)+cut(P,1.5,'M30 35L36 34'),
   forge:path(P,'M9 31L27 32L28 28L54 28L52 36L45 37Q38 42 47 45L48 50L23 51L23 46Q33 43 26 39Q17 39 9 31Z',K,2)+
     path(S,'M26 46L38 41L44 46L26 48Z')+cut(K,1.8,'M27 35L49 33M32 39L42 37M35 46L44 45')+
     path(P,'M30 14L35 11L51 23L47 26Z',K,1.7)+
     path(R,'M19 18L27 10L37 17L28 26Z',K,1.7)+cut(P,1.7,'M22 18L26 15M28 23L33 19')+
     path(R,'M19 28L11 22L15 21ZM23 29L22 24L25 27ZM39 26L40 21L43 23Z'),
   crew:path(P,'M9 25L17 24L17 19L46 14L53 40L46 42L46 47L16 51Z',K,2)+
     path(R,'M13 27L43 21L48 44L16 49Z',K,2)+
     cut(P,2,'M18 31L25 30M19 36L27 35M21 41L29 40')+
     dot(37,34,7,K)+dot(37,34,5,P)+cut(K,2,'M33 32L37 36L42 29'),
   hq:path(P,'M6 28L15 26L15 9L23 9L24 19L32 9L58 28L55 33L50 31L51 56L12 56L12 31L8 34Z',K,3.6)+
     path(K,'M17 30L32 17L46 28L46 51L18 51Z')+
     path(R,'M21 51L21 30L31 24L42 29L42 51Z')+path(K,'M28 53L28 39L36 39L36 53Z')+
     path(P,'M24 31L28 30L28 36L24 36ZM35 30L39 31L39 36L35 36Z'),
   street99:path(P,'M5 50L7 21L23 14L23 4L39 7L40 22L57 12L59 47L44 48L34 34L28 34L17 51Z',K,3.4)+
     path(K,'M11 25L17 23L17 30L11 32ZM26 11L33 12L33 18L26 17ZM26 22L33 23L33 28L26 28ZM44 26L54 21L54 28L44 32ZM44 35L54 31L54 41L48 42Z')+
     path(R,'M31 29L45 46L38 46L42 60L20 60L26 46L18 46Z',K,2.4),
   build143:path(R,'M5 43L54 42L57 55L6 57ZM6 30L32 29L33 42L5 43Z',K,3)+
     cut(K,3,'M20 44L21 57M41 43L42 55')+cut(P,2,'M9 34L22 33M26 47L35 47')+
     path(P,'M16 5Q33 2 42 12L45 15L50 10L61 20L48 33L37 24L24 39L15 31L31 16Z',K,3.2)+
     path(S,'M19 30L31 18L35 21L23 35Z')+cut(K,2,'M45 15L38 22'),
   guide92:path(P,'M5 21L19 11L33 18L47 10L58 18L59 49L46 43L31 52L17 45L5 54Z',K,3.4)+
     path(K,'M10 23L18 17L17 39L10 44ZM36 21L46 15L45 38L35 44Z')+
     path(R,'M20 36C3 2 60 0 40 37L31 51Z',K,3)+dot(31,25,6.6,P)+dot(31,25,3.6,K),
   compass991:cut(P,3.2,'M27 7Q9 10 8 28M8 34Q9 54 29 56M36 56Q56 54 56 34M56 29Q54 9 36 7')+
     path(P,'M2 31L18 28L15 35ZM29 16L32 0L36 14ZM47 29L63 32L48 36ZM28 49L35 48L32 64Z')+
     path(P,'M11 52L25 26L53 10L39 39Z',K,2.5)+path(R,'M25 26L53 10L39 39Z',K,2)+dot(32,32,3,K),
   exit:path(P,'M10 11L17 9L54 49L48 54ZM12 48L48 8L55 13L15 56Z')
 };
 art.team997=art.hq;
 art.fishmap444=path(P,'M10 35Q27 13 47 28L58 19L56 44L46 37Q27 50 10 35Z',K,3)+dot(21,32,3,K)+cut(R,3,'M12 51Q19 47 27 51T43 51T57 51');
 art.labmap444=path(P,'M23 9H40V16L36 20V31L50 48Q52 56 43 56H19Q10 56 13 48L27 30V20L23 16Z',K,3)+path(R,'M16 45Q24 39 32 44T47 45L48 52H16Z',K,1.5)+dot(30,37,2.6,P)+dot(37,48,2.6,P);
 art.dan144=art.compass991;art.album=art.book;art.sau444=art.crew;
 const svg=(kind,stamp)=>'<svg xmlns="http://www.w3.org/2000/svg" class="cut107" viewBox="-2 -2 68 68" aria-hidden="true" focusable="false" fill="none" stroke="none" stroke-linejoin="round" stroke-linecap="round">'+
   (stamp?rim:'')+art[kind]+'</svg>';
 // Captions stay visible even on touch screens. Keep the original longer
 // descriptions, action names and available shortcuts on the native buttons.
 const captions={team997:'Chọn nhân vật',fishmap444:'Câu cá',labmap444:'Ươm · Trồng',mission:'Săn quái',goals:'Xem thưởng',book:'Nhật ký',
   crew:'Kiếm tiền',album:'Hồ sơ quái',sau444:'Chú Sáu',forge:'Tăng sức'};
 // The letter dispatched by the eye carries the same seal as the map.
 globalThis.V10BuildMark=()=>svg('build143',false);
 globalThis.V10DispatchSeal=()=>svg('mission',true);
 function print(){
   const root=island.open&&island.querySelector('.home86');
   if(!root)return;
   for(const b of root.querySelectorAll('.pier72,.dock92 button,.exitIsland72,#compass991')){
     const key=b.dataset.life||b.id;
     if(!Object.prototype.hasOwnProperty.call(art,key))continue;
     // dao98 can renew the old picture when reopening a cached map.
     const slot=b.querySelector('.disc72'),mark=b.querySelector('svg.cut107');
     if(mark&&mark.getAttribute('viewBox')==='-2 -2 68 68')continue;
     if(slot){
       slot.innerHTML=svg(key,true);
       if(captions[key]&&!b.querySelector('.caption1402')){
         const caption=document.createElement('span');
         caption.className='caption1402';caption.textContent=captions[key];
         b.querySelector('strong')?.append(caption);
       }
     }
     else{
       const old=b.querySelector(':scope > svg');
       if(old)old.remove();
       b.insertAdjacentHTML('afterbegin',svg(key,false));
     }
     b.classList.add('ink107');
   }
 }
 // The compass is inserted by the tour after the home panel is constructed.
 const watch=new MutationObserver(print);
 watch.observe(island,{childList:true,attributes:true,attributeFilter:['open']});
 print();
})();
