// Kiểm khung tĩnh và các khớp vẽ động trên đúng kích thước của trò chơi.
const {chromium}=require('playwright'),path=require('node:path'),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-gpu']});try{
const p=await b.newPage();p.on('pageerror',e=>console.log('ERROR',e));await p.addScriptTag({path:path.join(__dirname,'../11/choi/v14-beasts.js')});
const result=await p.evaluate(async()=>{
 const A=Q14Beasts,ids=['hoa','boss','snake','meteor','reaper'],errs=[];
 const sizes={};let painted=0;
 for(let [row,id] of ids.entries()){
 for(let n=0;n<78;n++){
 let f=A.frame(id,n),w=f.width,h=f.height;
 const a=f.getContext('2d').getImageData(0,0,w,h).data;
 let x=w,y=h,X=0,Y=0;for(let i=3,j=0;i<a.length;i+=4,j++)if(a[i]>60){let m=j%w,l=j/w|0;x=Math.min(x,m);X=Math.max(X,m);y=Math.min(y,l);Y=Math.max(Y,l)}
 if(!X||x<1||y<1||X>=w-1||Y>=h-1)errs.push([id,n,x,y,w-X-1,h-Y-1]);
 if(n===0)sizes[id]=[x,y,w-1-X,h-1-Y];
 }
 A.warm(id);
 }
 const until=performance.now()+13000;while(ids.some(id=>!A.rig(id)?.ready)&&performance.now()<until)await new Promise(r=>setTimeout(r,60));
 const f=document.createElement('canvas');f.width=310;f.height=264;let c=f.getContext('2d',{willReadFrequently:true});c.setTransform(1.7,0,0,1.7,31*1.7,32*1.7);c.lineJoin='round';c.lineCap='round';
 for(let id of ids){let r=A.rig(id);if(!r.ready){errs.push([id,'broken rig',A.perf]);continue}
 for(let j=0;j<180;j++){let s=j%36/36,x=Math.floor(j/36),a=x<2?Math.PI*s*2:x===2?s*Math.PI/2:x===3?(s+1)*Math.PI/2:(s+2)*Math.PI/2;
 let P={v:Math.sin(a),u:Math.cos(a),rot:a*.33,load:x===2?s*(2-s):x===3?Math.max(0,1-4*s):0,punch:x===3?Math.sin(Math.PI*Math.pow(s,.58)):0,spent:x===4?Math.cos(Math.PI*s/2):x===3?Math.max(0,2*s-1):0,gait:+(x===1),blink:0,breathe:x?0:Math.sin(a)};c.clearRect(-40,-40,200,200);A.draw(id,P,c);const z=c.getImageData(0,0,f.width,f.height).data;let n=0,t=0;for(let i=0;i<z.length;i+=4)if(z[i+3]>80){n++;if(i<4*f.width||i>=z.length-4*f.width||!(i/4%f.width)||i/4%f.width===f.width-1)t++}if(n<100||t)errs.push([id,'live',j,n,t]);painted++}
 }
 return {errs,painted,sizes};
});
assert.equal(result.painted,900);
assert.deepEqual(result.errs,[]);
console.log('✓ 5 trùm, 390 khung và 900 dáng chuyển động không chạm viền');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
