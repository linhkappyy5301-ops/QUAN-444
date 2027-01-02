// node tests/muot135.cjs · 13.5: quái ghép bằng khớp giống hệt bản khắc cũ, nhẹ hơn; nhân vật đổi động tác không nhảy hình.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav'};
const srv=http.createServer((q,r)=>fs.readFile(path.join(root,decodeURIComponent(q.url.split('?')[0])),(e,d)=>{r.writeHead(e?404:200,{'content-type':type[path.extname(q.url.split('?')[0])]||'application/octet-stream'});r.end(e?'':d)}));
(async()=>{
 await new Promise(d=>srv.listen(0,d));const url='http://localhost:'+srv.address().port+'/11/index.html?khach=1';
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{
  const p=await(await b.newContext({viewport:{width:900,height:600}})).newPage(),loi=[];p.on('pageerror',e=>loi.push(e.message));
  await p.goto(url);await p.waitForFunction(()=>globalThis.Q11&&globalThis.Q30Coach&&Q39Tai.con===0,null,{timeout:90000});await p.evaluate(()=>(window.Q39Tai?.goi?.(),Q15Team.ready));
  const khop=await p.evaluate(async()=>{
   const A=Q14Beasts,pi=Math.PI;for(const id of A.ids)A.warm(id);
   for(let i=0;i<900&&A.ids.some(id=>!A.rig(id).ready&&!A.rig(id).bad);i++)await new Promise(r=>setTimeout(r,50));
   const dang=(ph,f)=>{const load=ph===2?f*(2-f):ph===3?Math.max(0,1-f*4):0,a=ph<=1?2*pi*f:ph===2?f*pi/2:(f+1)*pi/2;return {v:Math.sin(a),u:Math.cos(a),rot:a*.333,load,punch:ph===3?Math.sin(pi*Math.pow(f,.58)):0,spent:ph===3?Math.max(0,f*2-1):0,gait:+(ph===1),breathe:0,blink:0}};
   const ra=[];for(const id of A.ids){if(!A.rig(id).ready){ra.push([id,'chưa cắt được']);continue}
    for(const [ma,ph,f] of [[37,1,5/16],[58,2,10/13],[64,3,2/7]]){const cu=A.frame(id,ma),cv=document.createElement('canvas');cv.width=cu.width;cv.height=cu.height;const g=cv.getContext('2d',{willReadFrequently:true}),k=cu.width/182;g.setTransform(k,0,0,k,31*k,32*k);g.lineJoin=g.lineCap='round';A.draw(id,dang(ph,f),g);
     const doc=im=>{const c=document.createElement('canvas');c.width=46;c.height=39;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(im,0,0,46,39);return x.getImageData(0,0,46,39).data};
     const x=doc(cu),y=doc(cv);let s=0,n=0;for(let i=0;i<x.length;i+=4){n+=x[i+3]>40;for(let j=0;j<4;j++)s+=Math.abs(x[i+j]-y[i+j])}ra.push([id+':'+ma,s/n/4])}}
   return ra});
  for(const [ten,lech] of khop)assert.ok(lech<22,ten+' khác bản khắc cũ: '+lech);
  const nhay=await p.evaluate(()=>{const S=200,cv=document.createElement('canvas');cv.width=cv.height=S;const c=cv.getContext('2d',{willReadFrequently:true}),ra=[];
   for(const co of [{i:0},{i:0,evo:true},{i:1},{i:2}])for(const on of [0,1]){const key={};let t=50,cu=null,max=0,dau=true;
    for(const [mv,d] of [['run',.35],['attack',.16],['run',.2],['attack',.45],['jump',.25],['dash',.18],['run',.2],['hit',.12],['idle',.4]]){const t0=t;for(let f=0;f<d*60;f++){c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,S,S);c.translate(90,185);const o={skin:'original',...co,height:140,move:mv,time:t,cycle:(t*1.7)%1,run:+(mv==='run'),progress:(t-t0)/(mv==='attack'?.45:mv==='jump'?.5:d),step:1};if(on)o.actor20=key;Q73Rig.draw(c,o);const a=c.getImageData(0,0,S,S).data;let s=0;if(cu)for(let i=3;i<a.length;i+=4)s+=Math.abs(a[i]-cu[i]);if(f===0&&!dau)max=Math.max(max,s/255);cu=a.slice();t+=1/60}dau=false}
    ra.push(Math.round(max))}return ra});
  for(let i=0;i<nhay.length;i+=2)assert.ok(nhay[i+1]<nhay[i]*.15,'nhân vật '+i/2+' còn nhảy hình '+nhay.slice(i,i+2));
  // Trận thật: quái vẽ bằng khớp, không khắc lại từng dáng, không lỗi.
  await p.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());const c={...ldMake('A',0),evt:'none',boss:false,theme:0};Q75.main=chosen=0;ldContract=c;ldAccepted=ldRewarded=false;mode='brief';Q75.launchReady(c)});
  await p.waitForFunction(()=>mode==='play',null,{timeout:30000});
  const tran=await p.evaluate(async()=>{const iv=setInterval(()=>{player.inv=2},50);for(const [i,ty] of ['pounce','bat','spit'].entries()){const e=q4Enemy(ty,player.x+(i-1)*120,player.y-60);e.hp=e.max=1e6;if(!enemies.includes(e))enemies.push(e)}
   await new Promise(r=>setTimeout(r,2500));const a=Q14Beasts.stats.built,m=Q14Beasts.perf.made;await new Promise(r=>setTimeout(r,4000));
   const e=enemies.find(e=>!e.dead&&Q14Beasts.last(e)),r={khac:Q14Beasts.stats.built-a,ghep:Q14Beasts.perf.made-m,nga:!!e};clearInterval(iv);return r});
  assert.ok(tran.ghep>20,'quái ghép bằng khớp: '+tran.ghep);assert.ok(tran.khac<tran.ghep*.3,'không khắc lại liên tục: '+tran.khac+'/'+tran.ghep);assert.ok(tran.nga,'có dáng cuối cho cú ngã');
  assert.deepEqual(loi,[]);console.log('muot135 qua',nhay.join(' '),JSON.stringify(tran));
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});
