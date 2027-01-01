// 10.27 • Keep previous permanent indices stable. This loads before the
// training dock enumerates the cast, and before saved ownership is read.
(()=>{
 'use strict';
 const G=globalThis;
 if(chars.length!==6)return;
 // 75 is Duy's standing height in the combat camera. Sample the body
 // from the shoe to the crown, not the outside of the 626px print.
 const body=75*180/172;
 G.Q27Scale=Object.freeze({hong:48,body,cm:180,ratio:180/172,normal:body*626/616,mask:body*626/541});
 const next=[
  {name:'Bé Hồng',key:'hong',role:'Pháp sư · Chợ Mù',height:'',evolution:'Há miệng',support:'Cắn bóng',normal:'hong.idle',evo:'hong.evolve',hp:103,energy:100,color:'#ff98b2',atk:23,cd:.30,speed:157},
  {name:'BRINGHEAVENTOYOU',key:'khoi',role:'Producer · Phỉ Thúy',height:'1m80',evolution:'Bring Heaven to You',support:'Bè cho anh',normal:'khoi.idle',evo:'khoi.evolve',hp:144,energy:100,color:'#9fe9ce',atk:26,cd:.30,speed:155}
 ];
 chars.push(...next);
 assists75.push(
  {cd:5.8,r:210,info:'Hàm răng quét quanh đội trưởng, gây 192% công và choáng 0,84 giây.'},
  {cd:8,r:175,info:'Hòa âm hồi 16 HP, gây 114% công và choáng 0,45 giây.'}
 );
 supportCD.push(0,0);
 function still(key,path){
   const image=new Image();image.decoding='async';image.src='v27/'+key+'/'+path+'.webp';
   image.v10Inked=true;return image
 }
 for(const [n,c] of next.entries()){
  const i=n+6,k=c.key;
  assets[c.normal]=still(k,'stand');assets[c.evo]=still(k,'evolve');
  assets[k+'.face']=assets[k+'.evo']=still(k,'portrait');
  Q444_SPRITE[c.normal]=[i===6?G.Q27Scale.hong:body];Q444_SPRITE[c.evo]=[i===6?G.Q27Scale.hong:G.Q27Scale.mask];
  stride59[i]={span:i===6?26:63,lift:2.4,pitch:.054,brake:.065,breath:2.8};
 }
 // Append only. HEAVEN remains slot 7, including in old saves.
 const duo={name:'An & U Nhi',key:'anuni',role:'Tarot & đạo diễn · XUÂNVỀ',evolution:'An xuất chiến',support:'Lá Sao',normal:'anuni.idle',evo:'anuni.evolve',hp:122,energy:100,color:'#ed917d',atk:24,cd:.32,speed:161};
 const slime={name:'Giấc Mơ Có Thật',key:'slime',role:'Slime ngoài hành tinh',evolution:'Thoát xác',support:'Sao đôi',normal:'slime.idle',evo:'slime.evolve',hp:154,energy:100,color:'#7defda',atk:26,cd:.38,speed:149};
 chars.push(duo,slime);
 assists75.push(
  {cd:8,r:215,info:'U Nhi đánh dấu, gây sát thương và hồi 5,5% máu cho đội trưởng.'},
  {cd:8,r:225,info:'Gọi hai sao băng xuống vùng có địch.'}
 );
 supportCD.push(0,0);
 const epic=(file)=>{
  const im=new Image();im.decoding='async';im.v10Inked=true;im.src='epic/'+file+'.webp';return im;
 };
 // Duy is 172 cm at 75 px. One party slot alternates two people.
 G.QEpicHeight=(i,evo=false)=>75*(i===9?200:i===8&&!evo?164:172)/172;
 for(const [i,c,base,alt,face] of [[8,duo,'uni-idle','an-idle','duo'],[9,slime,'slime-idle','spirit','slime-idle']]){
  assets[c.normal]=epic(base);assets[c.evo]=epic(alt);
  assets[c.key+'.face']=epic(face);assets[c.key+'.evo']=assets[c.evo];
  Q444_SPRITE[c.normal]=[G.QEpicHeight(i)];Q444_SPRITE[c.evo]=[G.QEpicHeight(i,true)];
  stride59[i]={span:i===8?58:41,lift:2.6,pitch:.052,brake:.06,breath:2.5};
 }
 const prior=portraitURL72;
 // Dialogue and support cards keep the regular portrait. Only the active
 // evolved HUD requests the mask/jaw. Cache once after decode.
 const faces=new Map();
 portraitURL72=function(i,evo=false){
  if(i>=6&&G.QPortrait1421)return G.QPortrait1421.icon(i,evo);
  if(i===8)return evo?'epic/an-idle.webp':'epic/duo.webp';
  if(i===9)return evo?'epic/spirit.webp':'epic/slime-idle.webp';
  if(i===6||i===7){
   const normal='v27/'+chars[i].key+'/portrait.webp';
   if(!evo)return normal;
   if(faces.has(i))return faces.get(i);
   const im=assets[chars[i].evo];
   if(!im?.naturalWidth)return normal;
   const cv=document.createElement('canvas');cv.width=cv.height=146;
   const c=cv.getContext('2d');c.imageSmoothingQuality='high';
   const crop=i===6?[36,124,446,446]:[8,3,254,254];
   c.drawImage(im,...crop,0,0,146,146);
   try{faces.set(i,cv.toDataURL())}catch{faces.set(i,normal)}
   return faces.get(i);
  }
  return prior.apply(this,arguments);
 };
})();
