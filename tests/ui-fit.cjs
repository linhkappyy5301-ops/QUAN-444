// v3 TOÀN MÀN HÌNH: khung vẽ đổi tỉ lệ theo màn máy cảm ứng (dọc + ngang), máy tính giữ 960×540,
// phép chiếu và phép chiếu ngược (chạm để đi) vẫn khớp nhau sau khi đổi khung.
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const store=new Map(),els=new Map();let noop=()=>{};
const ctx=new Proxy({createRadialGradient:()=>({addColorStop:noop})},{get:(t,k)=>t[k]||noop,set:(t,k,v)=>(t[k]=v,true)});
const screen={w:1280,h:720};
function el(id){if(!els.has(id))els.set(id,{id,width:960,height:540,style:{setProperty:noop},classList:{add:noop,remove:noop,toggle:noop,contains:()=>false},getContext:()=>ctx,addEventListener:noop,getAttribute:()=>'',querySelector:()=>el('sub'),play:()=>Promise.resolve(),pause:noop,src:'',textContent:'',innerHTML:'',
 getBoundingClientRect:()=>({left:0,top:0,width:screen.w,height:screen.h,right:screen.w,bottom:screen.h})});return els.get(id)}
const c=vm.createContext({console,document:{getElementById:el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el('temp'),body:el('body')},window:{addEventListener:noop},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},Image:class{},requestAnimationFrame:noop,confirm:()=>true,Math,Date,setTimeout:noop,clearTimeout:noop,assert});
for(const p of ['living','game','contracts25','district25','stages444','ui444'])vm.runInContext(fs.readFileSync('dist/'+p+'.js','utf8'),c,{filename:p+'.js'});
const html=fs.readFileSync('dist/index.html','utf8'),css=fs.readFileSync('dist/ui444.css','utf8');
assert(/<canvas id="game" width="960" height="540"/.test(html),'canvas keeps its 960×540 default for desktop');
assert(/v3 TOÀN MÀN HÌNH/.test(css)&&!/56\.25vw/.test(css),'old split portrait panel removed from ui444.css');
vm.runInContext(`
// máy tính: không đổi gì
U4.touch=false;u4Fit();assert(VW===960&&VH===540&&U4V.ay===.55,'desktop must stay 960x540');
const fit=(w,h)=>{globalThis.innerWidth=w;globalThis.innerHeight=h;SCREEN.w=w;SCREEN.h=h;U4.touch=true;u4Fit();return {VW,VH,ay:U4V.ay,port:U4V.port}};
const cases=[[390,844],[360,740],[430,932],[844,390],[740,360],[932,430],[768,1024],[1024,768],[1280,720]];
for(const [w,h] of cases){const r=fit(w,h),port=h>w;
 assert(r.port===port,'orientation '+w+'x'+h);
 assert(Math.abs(r.VW/r.VH-w/h)<.01,'aspect must match screen '+w+'x'+h+' got '+r.VW+'x'+r.VH);
 const scale=w/r.VW;
 if(port){assert(r.VW>=460&&r.VW<=680,'portrait width '+r.VW);assert(scale>=390/960*1.6||w>=700,'portrait map must be much bigger than the old 16:9 strip ('+scale.toFixed(2)+')')}
 else assert(r.VH>=400&&r.VH<=700,'landscape height '+r.VH);
 assert(c_canvas().width===r.VW&&c_canvas().height===r.VH,'canvas resized');
 // phép chiếu ngược khớp phép chiếu: chạm vào điểm nào trên màn thì đi tới đúng điểm đó
 ixCam=500;iyCam=400;for(const [x,y] of [[500,400],[620,330],[380,520]]){const q=pr(x,y,0),s=w/r.VW,back=u4S2W(q[0]*s,q[1]*s);assert(Math.hypot(back.x-x,back.y-y)<.5,'tap mapping '+w+'x'+h+' '+x+','+y)}
}
fit(1280,720);U4.touch=false;u4Fit();assert(VW===960&&VH===540,'back to desktop');
`,Object.assign(c,{SCREEN:screen,c_canvas:()=>el('game')}));
console.log('PASS ui-fit: phone/tablet portrait + landscape fill the screen at the right aspect, desktop stays 960×540, tap-to-move mapping matches the projection');
