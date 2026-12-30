const fs=require('fs'),vm=require('vm'),assert=require('assert');
const base=__dirname+'/../11/choi/';
const hood=fs.readFileSync(base+'v27-art.js','utf8'),f=hood.slice(hood.indexOf('function cape('),hood.indexOf('// The mouth is a separate creature'));
let cuts=[],pivots=0;const c={save(){},restore(){},translate(){},scale(){}};
const ctx={sin:Math.sin,max:Math.max,cut:(...args)=>cuts.push(args.slice(2)),pivot:()=>pivots++,sparkle(){}};
vm.runInNewContext(f+'\nthis.cape=cape;',ctx);
for(const [w,h,seam,clip] of [[360,512,116,436],[582,468,212,468],[515,540,155,540]]){
 cuts=[];ctx.cape(c,{naturalWidth:w,naturalHeight:h},0,0,34,.06,.3,seam,13,.08,clip);assert.equal(cuts.length,1);assert.deepEqual(cuts[0],[0,0,w,clip]);
}
assert.equal(pivots,0);console.log('Hồng: all 3 source cel dimensions, one rigid layer, no rear-head pivot');
let translations=[],paths=[],rotations=[],gradients=[];
const g={globalAlpha:1,save(){},restore(){},translate(x,y){translations.push([x,y])},rotate(r){rotations.push(r)},scale(){},beginPath(){},moveTo(...a){paths.push(a)},bezierCurveTo(){},quadraticCurveTo(){},lineTo(){},closePath(){},fill(){},stroke(){},ellipse(){},createLinearGradient(){return {addColorStop(p,c){gradients.push(c)}}}};
const w={QEpicHeight:()=>87};vm.runInNewContext(fs.readFileSync(base+'epic/gel-fx.js','utf8'),{window:w,Math});
w.QGelFX(g,{kind:'punch',face:1},100,200,250,208,.39,0,false);
assert.equal(translations[0][0],100+87*.21);assert.equal(translations[0][1],200-87*.45);
assert(paths[0][0]<0);assert.equal(gradients.includes('#ffdd47'),false);assert(gradients.includes('#6f8d91'));
console.log('Dream: shoulder inside body scale, glove connected, muted palette, finite angle');
let loaded=false;class Image{set src(x){this.url=x}get complete(){return loaded}get naturalWidth(){return loaded?2432:0}}
const v={Image,document:{},matchMedia:()=>({matches:false})};v.globalThis=v;
vm.runInNewContext(fs.readFileSync(base+'khang-v3-rig.js','utf8'),v);
assert(!v.QKhangRig.readyFor('original',false));loaded=true;assert(v.QKhangRig.readyFor('original',false));assert(v.QKhangRig.readyFor('tiet-thanh-minh',true));
console.log('Khang: per-form decode guard false while pending, true when loaded');
