// In ba bản từ cùng một khung. Màu mực phụ thuộc thớ giấy, nét khắc giữ nguyên vị trí.
// node in.cjs /tmp/pho444 ...      (cần Inkscape và ImageMagick 7)
const {execFileSync:run}=require('node:child_process'),fs=require('node:fs'),{join,resolve}=require('node:path');
let [dir,...keys]=process.argv.slice(2);
if(!dir)throw Error('Cần thư mục tạm để dựng tranh');
if(!keys.length)keys=['drain','forge','pho','market'];
dir=resolve(dir);fs.mkdirSync(dir,{recursive:true});
const root=join(__dirname,'../../11/choi'),W=3200,Y=1800;
const mag=(a,input)=>run('magick',a,{input,maxBuffer:25e6});
// Các cửa sổ cũ của trò chơi dùng nhiều tỉ lệ. Cắt từ bản in lớn, giữ nguyên
// khung nguồn của từng cửa sổ để không làm lệch hoạt ảnh và vùng tương tác.
const copies={
 pho:[['tape/cover',1024,512,0],['hem/district-0',1300,364,117],['ban71/z0a',616,308,0],
  ['city',1738,579,78],['ghost/thuthiem',1060,530,0],
  ['ton-dan',1260,706,0],['hem/ton-dan',1260,706,0]],
 market:[['tape/scenes/ho-kim-giay',1100,380,5],['ban71/z0b',616,308,0],['ban71/z2a',616,308,0],['ban71/z2b',616,308,95,930,650],['tape/dawn',960,540,0]],
 drain:[['tape/scenes/tay-troi',1100,380,12],['hem/district-1',1300,364,90],['ban71/z1a',616,308,0],['ban71/z3b',616,308,42,592,956],['film69/b3',2160,1200,0],['sewer',1080,600,0]],
 forge:[['tape/scenes/may-doi-no',1100,380,61],['hem/district-2',1300,364,145],['ban71/z1b',616,308,96,60,900],
  ['ban71/z3a',616,308,0],['xuan-ve',990,558,0]]
};
function print(buf){
 let x=444;
 const field=Float32Array.from({length:1024*1024},()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/2147483648-1});
 function at(x,y){return field[(x&1023)+(y&1023)*1024]}
 function grain(x,y){
  let i=x|0,j=y|0,a=x-i,b=y-j;
  return (at(i,j)*(1-a)+at(i+1,j)*a)*(1-b)+(at(i,j+1)*(1-a)+at(i+1,j+1)*a)*b;
 }
 let res=Buffer.alloc(W*Y*3);
 for(let y=0,p=0;y<Y;y++)for(let i=0;i<W;i++,p+=3){
  const tooth=at(i,y),fibre=grain(i*.54,y*.52),patch=grain(i*.12,y*.12),shade=grain(i*.033,y*.03);
  const v=(buf[p]+buf[p+1]*2+buf[p+2])*.25;
  const dry=(v>39?1:.6)*(tooth*10+fibre*15+patch*9+shade*8);
  const band=v>46&&v<143?Math.max(0,Math.sin((i*.74+y+shade*4)*.81)-.56)*23:0;
  const value= (v>50&&v<123?Math.round(v/11)*11-v:0)*.34+dry-band;
  for(let c=0;c<3;c++)res[p+c]=Math.max(0,Math.min(255,Math.round((buf[p+c]-34)*1.075+34+value+(c===2?-3:0))));
 }
 return res;
}
run(process.execPath,[join(__dirname,'khac.cjs'),dir,...keys]);
for(let k of keys){
 if(!['pho','forge','market','drain'].includes(k))throw Error(k);
 const png=join(dir,k+'.png');
 run('inkscape',['--export-width='+W,'--export-filename='+png,join(dir,k+'.svg')],{stdio:'ignore'});
 let pixels=print(mag([png,'-alpha','off','-depth','8','rgb:-']));
 for(let [path,w,q] of [['v10-private/',1600,88],['net40/nho-',1920,85],['net40/',3200,79]]){
  const dest=join(root,path+k+'.webp');
  mag(['-size',W+'x'+Y,'-depth','8','rgb:-','-resize',w+'x','-quality',String(q),dest],pixels);
  console.log(dest,fs.statSync(dest).size);
 }
 for(let [name,w,h,y,x=0,src=1600] of copies[k]){
  const sw=Math.min(src*2,Math.floor(Y*w/h)),sh=Math.round(sw*h/w);
  const file=join(root,'assets',name+'.webp');
  mag(['-size',W+'x'+Y,'-depth','8','rgb:-','-crop',sw+'x'+sh+'+'+(x*2)+'+'+(y*2),'+repage','-resize',w+'x'+h+'!','-quality','84',file],pixels);
 }
 if(k==='drain'||k==='market')
  fs.copyFileSync(join(root,'v10-private',k+'.webp'),join(root,'ben-art99',k==='market'?'market.webp':'tree.webp'));
}
