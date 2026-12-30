// Đánh thường, lao U, đáp I. Both render passes and the actual game clock.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../11'),entry=process.argv.includes('--source')?'goc.html':'index.html';
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.woff2':'font/woff2','.json':'application/json'};
const srv=http.createServer((req,res)=>{
 const f=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
 if(!f.startsWith(root+path.sep)){res.writeHead(404);return res.end()}
 fs.readFile(f,(e,b)=>{res.writeHead(e?404:200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});res.end(e?'':b)});
});
async function hunt(){
 QCompass991.skip();Q14Story.skipIntro();
 for(const d of document.querySelectorAll('dialog[open]'))d.close();
 menu();Q30Coach.fight.forEach(k=>Q30Coach.seen[k]=1);
 // Step the existing simulation between real input events, without a racing RAF.
 const raf=requestAnimationFrame;
 window.requestAnimationFrame=fn=>fn===loop?0:raf.call(window,fn);
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r())));
 LD.completed=2;LD.roster75.joined=[0,2];LD.aid=false;
 ldContract={...ldMake('F',0),evt:'none',boss:false,mod:'thuong',risk68:0,loss68:0,quick60:true};
 ldAccepted=true;ldRewarded=false;mode='play';chosen=0;reset(0);play();
 Q4.spawns=[];Q4.waves=[];Q4.clear=false;boss=null;buildings=[];crystals=[];specimens=[];heals=[];ldLocations=[];ldRival=null;
 Q444LivingWorld.state.npcs=[];Q444Next.state.people=[];
 Object.assign(Q4.spec,{needC:1,needS:1,boss:false});
 Object.assign(Q4.R,{x0:110,x1:1500,y0:100,y1:980});
 Object.assign(EXIT,{x:1340,y:780});
 Object.assign(player,{x:620,y:450,z:0,inv:99,face:1,dx:1,dy:0});
 party[0].energy=100;over=0;U4.combat=true;U4.combatT=999;
 const mob=(dx,hp)=>Object.assign(q4Enemy('crawler',620+dx,450,0),{qKind:'hoa',lwSpawn:0,hp,max:hp,frozen:99});
 // Identify this renderer's own Path2D objects via the shared preview, without
 // adding special test behaviour to combat or relying on colour or pixel counts.
 const canvas=document.createElement('canvas'),c=canvas.getContext('2d');
 canvas.width=480;canvas.height=260;
 const known=new Set(),fill=c.fill;
 c.fill=function(p){if(p instanceof Path2D)known.add(p);return fill.apply(this,arguments)};
 function preview(i,k,still=false){
  c.clearRect(0,0,480,260);
  QNo1438.draw(c,i,k,{x:290,y:185,fromX:88,fromY:200,still});
  if(!c.getTransform().isIdentity||c.globalAlpha!==1)throw Error('Còn sót biến đổi canvas');
  return canvas.toDataURL();
 }
 const blank=canvas.toDataURL(),stable=[];
 for(const i of [0,1]){
  for(const k of [.12,.42,.44,.61])if(preview(i,k)===blank)throw Error('Thiếu nét vẽ ở '+[i,k]);
  const at=preview(i,.15,true);
  if(preview(i,.78,true)!==at||preview(i,1)!==blank)throw Error('Sai khung đứng yên hoặc khung cuối');
  stable.push(at);
 }
 if(stable[0]===stable[1])throw Error('U và I trùng hình');
 const paint=ctx.fill;
 let marks=[];
 ctx.fill=function(p){
  if(known.has(p)){
   // Camera tracking changes the translation even when the ink plate is still.
   const {a,b,c,d}=this.getTransform();
   marks.push([this.fillStyle.toString(),a,b,c,d,this.globalAlpha]);
  }
  return paint.apply(this,arguments);
 };
 window.prints=()=>{
  marks=[];Q59FX.floorImpact();Q59FX.paint();return marks;
 };
 window.stepN=n=>{for(let i=0;i<n;i++)update(1/60)};
 const denied=i=>!Q444Next.useSkill(i)&&prints().length===0;
 enemies=[];Q82.state.second[0]=true;
 if(!denied(0)||!denied(1))throw Error('Hiệu ứng chạy khi không có mục tiêu');
 enemies=[mob(56,240),mob(286,150),mob(-8,120)];Q82.state.second[0]=false;
 if(!denied(1))throw Error('Vẫn dùng được I khi đang khóa');
 Q82.state.second[0]=true;
 stepN(2);u4Frame(0);updateHUD();
}
function validate(i){
 const q=Q444Next.state,m=i?Q999.leapToken:q.rush,e=enemies[i?0:1];
 if(!m||m.target!==e||q.cool[i]<=0)throw Error('Sai chiêu, mục tiêu hoặc hồi chiêu '+i);
 const hp=e.hp,en=party[0].energy;
 if(en!==(i?78:75)||Q444Next.useSkill(i)||en!==party[0].energy)throw Error('Sai giá hoặc hồi chiêu');
 stepN(5);
 const travel=prints();
 if(!travel.length||e.hp!==hp||i&&player.z<=0||!i&&player.x<=620)throw Error('Sai nhịp di chuyển');
 let n=0;
 while((i?Q999.leapToken:q.rush)&&n++<45)stepN(1);
 const impact=prints();
 if(e.hp>=hp||!impact.length||i&&player.z!==0)throw Error('Thiếu đòn chạm');
 if(JSON.stringify(impact)!==JSON.stringify(prints()))throw Error('Hiệu ứng chạy khi chưa có bước mô phỏng');
 stepN(47);
 if(prints().length)throw Error('Còn vệt sau đòn đánh');
 party[0].energy=100;updateHUD();
 return [travel.length,impact.length];
}
function specials(){
 const q=Q444Next.state;
 function ready(){
  Q59FX.reset();q.cool.fill(0);party[0].energy=100;over=0;
  Object.assign(player,{x:620,y:450,z:0,inv:90});
 }
 ready();
 if(!Q444Next.useSkill(0)||!prints().length)throw Error('Thiếu U');
 q.rush.target.dead=true;stepN(1);
 if(prints().length)throw Error('Lao hụt vẫn nổ');
 ready();
 Q82.state.hunts.mom=100;Q82.state.gear[0]={slot:0,id:'mom'};
 if(!Q444Next.useSkill(0)||prints().length)throw Error('Lẫn hiệu ứng tiêu bản');
 Q82.state.gear[0]=null;
 ready();over=9;
 const hp=party[0].hp;
 if(!Q444Next.useSkill(1)||hp-party[0].hp!==8||!prints().length)throw Error('Dạng quái dùng I');
 Q59FX.reset();
 if(prints().length)throw Error('Còn hiệu ứng sau khi đặt lại phòng tập');
 stepN(38);ready();
 Q4J.state.reduce=true;
 if(!Q444Next.useSkill(1)||prints().length)throw Error('Giảm chuyển động vẫn hiện vệt bay');
 stepN(29);
 const first=prints();
 stepN(3);
 if(!first.length||JSON.stringify(first)!==JSON.stringify(prints()))throw Error('Ảnh tĩnh khi giảm chuyển động');
 stepN(24);
 if(prints().length)throw Error('Ảnh tĩnh không tắt');
}
(async()=>{
 let browser;
 try{
  await new Promise(r=>srv.listen(0,'127.0.0.1',r));
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
  for(const touch of [true,false]){
   const p=await browser.newPage({viewport:touch?{width:390,height:844}:{width:1280,height:720},isMobile:touch,hasTouch:touch});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.goto('http://127.0.0.1:'+srv.address().port+'/'+entry+'?khach=1&fresh=1');
   await p.waitForFunction(()=>window.QNo1438&&window.Q75&&window.Q77Acc?.account,null,{timeout:60000});
   await p.evaluate(hunt);
   const use=i=>touch?p.locator('#q4skill'+i).tap({timeout:10000}):p.keyboard.press(i?'i':'u');
   if(touch)await p.locator('#u4attack').tap();else await p.keyboard.press('j');
   assert.equal(await p.evaluate(()=>{stepN(21);party[0].energy=100;return prints().length}),0,'Đòn thường dính hiệu ứng chiêu');
   await use(0);const u=await p.evaluate(validate,0);
   await use(1);const i=await p.evaluate(validate,1);
   await p.evaluate(specials);assert.deepEqual(errors,[]);
   await p.close();console.log(entry,touch?'Cảm ứng':'Bàn phím','· Đột kích Huyết Sắt',u,'· Giáng Trảo',i,'✓');
  }
 }finally{await browser?.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
