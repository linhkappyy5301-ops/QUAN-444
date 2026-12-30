const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=process.argv[2]||__dirname+'/../11/choi/film69.js';
const s=fs.readFileSync(src,'utf8');
const atlasSource=fs.readFileSync(process.argv[3]||__dirname+'/../11/choi/atlas81.js','utf8');
function run(hero,contract,levels=['PHƯỜNG RỈ SÉT','CỐNG NGẦM B3','CHỢ ĐÊM RỈ SÉT','BẾN HÀNG SỐ 7']){
 const captions=[],images=[],nodes=[];
 const grd={addColorStop(){}};
 const canvas2d=new Proxy({drawImage(img){images.push(img.src)},createLinearGradient(){return grd},createRadialGradient(){return grd}},{get:(o,k)=>o[k]===undefined?()=>{}:o[k],set(o,k,v){o[k]=v;return true}});
 function element(tag){const n={tag,clientWidth:390,clientHeight:844,attrs:{},setAttribute(k,v){this.attrs[k]=v},appendChild(){},remove(){},getContext:()=>canvas2d};nodes.push(n);return n}
 contract={mission80:'sweep',...contract};
 const g={document:{createElement:element,body:{appendChild(){}}},Image:class{constructor(){this.complete=true;this.naturalWidth=1920;this.naturalHeight=1080}},Math,devicePixelRatio:1,
   LEVELS:levels.map(name=>({name})),
   Q4_THEMES:{san:{tiles:[]},ong:{tiles:[]},cho:{tiles:[]},ray:{tiles:[]}},Q4_EN:{},q4StoryRoute:c=>c.a5||c.dem||c.special||c.song!=null,Q69Stride:{draw:()=>true},Q72Art:{ready:()=>true,draw(){},walk(){}},V10Ink:{title(c,text){captions.push(text)}}
 };
 vm.createContext(g);vm.runInContext(atlasSource,g);
 const room={theme:'ray',zone:contract.zone,z:0};g.Q81Atlas.apply(contract,[room]);
 vm.runInContext(s,g);const film=g.Q69Film.start({hero,contract,reduced:true});assert(film);film.frame(2.54);film.stop();
 return {captions,images,room,label:film.root.attrs['aria-label']};
}
const rail=run(0,{rank:'F',zone:3,street81:'da88',title:'Đường ray gỉ đỏ'});
console.log('rail intro title:',rail.captions[0],'; image:',rail.images[0],'; aria:',rail.label);
assert.match(rail.captions[0],/ĐIỂM ĐẾN\s*\/\s*XƯỞNG ĐÁ CÂY/);
assert.equal(rail.room.theme,'da88');assert.equal(rail.room.zone,3);assert.match(rail.label,/XƯỞNG ĐÁ CÂY/);assert.ok(rail.images[0].includes('ban71/z3a'));assert.doesNotMatch(rail.label,/CỐNG NGẦM/i);
const market=run(1,{rank:'F',zone:2,street81:'cho81',title:'Chợ đêm'});
assert.equal(market.room.theme,'cho81');assert.equal(market.room.zone,2);assert.match(market.captions[0],/CHỢ MƯA ĐÈN/);assert.ok(market.images[0].includes('ban71/z2a'));
const b3=run(0,{rank:'E',zone:1,title:'Cống B3'});
assert.match(b3.captions[0],/CỐNG NGẦM B3/);assert.ok(b3.images[0].includes('film69/b3'));
const guest=run(4,{rank:'F',zone:3,street81:'da88',title:'Đường ray gỉ đỏ'});
assert.match(guest.captions[0],/XƯỞNG ĐÁ CÂY/);assert.match(guest.captions[1],/GIỚI THIỆU ĐỘI TRƯỞNG · CỐNG NGẦM/);
assert.match(guest.label,/Điểm đến: XƯỞNG ĐÁ CÂY/);
const normal=run(0,{rank:'F',zone:0,title:'Sân chung cư'});
assert.match(normal.captions[0],/PHƯỜNG RỈ SÉT/);assert.ok(normal.images[0].includes('ban71/z0a'));
console.log('PASS 5 real film.start/frame cases at 390×844: featured industrial, market, B3, guest origin vs target, ordinary district');
