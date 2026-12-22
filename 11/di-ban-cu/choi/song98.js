// One illustration per decision. Decode only in the intermission.
// Atlas cells are inset by CSS. Existing scenery supplies the location cards.
(()=>{
 'use strict';
 const action={plate:0,rice:1,repair:2,iron:3,bandage:4,film:5,rush:6,radio:7,meteor:8,rescue:9,hunters:10,drain:11};
 const panorama={phao81:0,mai81:1,cho81:2,lo81:3};
 const district={rap88:0,lan88:1,da88:2,bong88:3};
 const other={market:'z2b',shadow:'z3b'};
 const kind={rush:'Mạo hiểm',guard:'Ứng biến',rest:'Hồi sức'};
 function frame(id){
  if(id in panorama)return 'class="land98" style="--y:'+panorama[id]*100/3+'%"';
  if(id in district)return 'class="front98" style="--x:'+district[id]*100/3+'%"';
  if(id in other)return 'class="print98" style="background-image:url(assets/ban71/'+other[id]+'.webp)"';
  let n=action[id]??0;
  return 'class="take98" style="--x:'+n%3*50+'%;--y:'+Math.floor(n/3)*100/3+'%"'
 }
 function plate(a,h){
  const net=a.cost?-a.cost:a.heal?Math.min(a.heal,h.maxhp-h.hp):0;
  const hp=a.cost||a.heal?'<span class="predict98">'+(a.heal&&!net?'Đầy HP':(net>0?'Hồi đến ':'Còn ')+Math.ceil(h.hp+net)+' HP')+'</span>':'';
  return '<span class="shot98"><i aria-hidden="true" '+frame(a.id)+'></i><span class="mark98">'+kind[a.type]+'</span>'+hp+'</span>'
 }
 globalThis.Q98Turn=Object.freeze({plate})
})();
