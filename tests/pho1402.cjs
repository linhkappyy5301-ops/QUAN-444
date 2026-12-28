'use strict';
// node tests/pho1402.cjs · Vào phố, không cần trình duyệt hay dữ liệu người chơi.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=file=>fs.readFileSync(require.resolve('../11/choi/'+file));
const walls=[[0,'pho',619],[2,'drain',566],[3,'market',552],[4,'forge',622]];
const pending=[],draws=[],noop=()=>{},gradient=()=>({addColorStop:noop});
let legacy=0,count=0;
class Image {
 set src(url){this.url=url;pending.push(this)}
 load(){this.complete=true;this.naturalWidth=this.width=1600;this.height=900;this.onload()}
}
const ctx=new Proxy({drawImage(...args){draws.push(args)},createLinearGradient:gradient,createRadialGradient:gradient},
 {get:(obj,key)=>obj[key]??noop});
const game={V10Preview:true,V10Private:true,QPho991:{backdrop(){legacy++}},Image};
vm.runInNewContext(read('v10-pho.js').toString(),game);
const {QPho991,V10Pho}=game;
for(const [zone,name,curb] of walls){
 const state={zone,day:true,camX:0,zoom:1.13,W:490,H:900,plane:420};
 const before=V10Pho.light(true,0,zone,true);
 assert(QPho991.backdrop(ctx,state));
 assert.equal(draws.length,0,'Chưa tải xong thì không vẽ phông khu khác');
 const image=pending.find(im=>im.url.split('?')[0]==='v10-private/'+name+'.webp');
 assert(image,name);image.load();
 assert.notEqual(before,V10Pho.light(true,0,zone,true),'Cảnh đứng yên phải cập nhật khi ảnh sẵn sàng');
 for(const [W,H] of [[470,900],[900,900],[1227,720],[2550,720]]){
  for(const plane of [196,300,400,480])for(const camX of [-1111,0,1111]){
   assert(QPho991.backdrop(ctx,{...state,W,H,plane,camX}));
   assert(draws.length,name);count++;
   for(const [wall,sx,sy,sw,sh,,,dw,dh] of draws){
    assert.equal(wall,image);assert(sx>=0&&sx+sw<=wall.width);
    assert(sy>=0&&sy<=260,'Giữ dải chính từ hàng 260');assert.equal(sy+sh,curb);
    assert(Math.abs(dw-sw*dh/sh)<=1.01,'Chỉ chừa tối đa 1 px để ghép mép tranh');
   }
   draws.length=0;
  }
 }
}
assert.equal(legacy,0);assert.equal(V10Pho.stats.errors,0);

function dimensions(file){
 const b=read(file),tag=i=>b.toString('ascii',i,i+4);
 assert.equal(tag(0),'RIFF',file);assert.equal(tag(8),'WEBP',file);
 assert.equal(b.readUInt32LE(4)+8,b.length,file);
 switch(tag(12)){
  case 'VP8 ':return [26,28].map(i=>b.readUInt16LE(i)&0x3fff);
  case 'VP8X':return [24,27].map(i=>b.readUIntLE(i,3)+1);
  case 'VP8L':return [0,14].map(i=>1+((b.readUInt32LE(21)>>>i)&0x3fff));
  default:assert.fail(file);
 }
}
for(const [,name] of walls){
 assert.deepEqual(dimensions('v10-private/'+name+'.webp'),[1600,900],name);
 for(const prefix of ['net40/','net40/nho-']){
  const file=prefix+name+'.webp',[w,h]=dimensions(file);
  assert.equal(w*9,h*16,file);assert(w>=(prefix==='net40/'?3200:1600),file);
 }
}
console.log('Vào phố đạt',count,'khung hình, 4 lượt chờ tải, 12 tệp WebP');

// Giả lập lỗi tải ở Hẻm cơ khí. Bản dự phòng rộng 1920 phải khớp đúng mép vỉa.
{
 const wall=pending.find(im=>im.url==='v10-private/forge.webp?v=1402');
 wall.complete=false;wall.naturalWidth=0;wall.onerror();
 assert.equal(wall.url,'net40/nho-forge.webp?v=1402');
 wall.complete=true;wall.naturalWidth=wall.width=1920;wall.height=1080;wall.onload();
 assert(QPho991.backdrop(ctx,{zone:4,day:true,camX:430,zoom:1,W:900,H:720,plane:305}));
 assert(draws.length);
 for(const [im,sx,sy,sw,sh,,,dw,dh] of draws){
  assert.equal(im,wall);assert.equal(sx,24);
  assert(Math.abs(sy+sh-622*1.2)<.001);assert(Math.abs(dw-sw*dh/sh)<=1.01);
 }
}

// Đổi cảnh ngay trong lúc giải mã. Giữ hai tranh gần nhất, tách riêng hình nhân vật.
for(const phone of [false,true]){
 const loaded=[];
 class Plate {
  set src(url){this.url=url;loaded.push(this)}
  removeAttribute(name){assert.equal(name,'src');this.url=null}
  decode(){return new Promise(()=>{})}
 }
 const ui={Image:Plate,URLSearchParams,navigator:{deviceMemory:8},location:{search:''},matchMedia:()=>({matches:phone})};
 vm.runInNewContext(read('v40-net.js').toString(),ui);
 const get=ui.Q40Net;
 assert.equal(get('v10-private/pho.webp?v=1402'),null);
 get('v10-private/pho.webp');assert.equal(loaded.length,1);
 get('v10-private/team15/duy.png');
 get('v10-private/drain.webp');get('v10-private/pho.webp');
 get('v10-private/market.webp');
 assert.equal(loaded[2].url,null);
 get('v10-private/forge.webp');
 assert.equal(loaded[0].url,null);
 assert(loaded[1].url.includes('team15-duy'));
 assert.deepEqual(loaded.slice(3).map(a=>a.url),['market','forge'].map(n=>'net40/'+(phone?'nho-':'')+n+'.webp?v=1402'));
}
console.log('Đạt · phông dự phòng đúng tỉ lệ, giới hạn hai phông kể cả khi đang tải');
