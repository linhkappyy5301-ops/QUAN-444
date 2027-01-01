'use strict';
// Test the actual HOME renderer in isolation with the original card engine.
// Navigation callbacks other than the tutorial gate are mocked.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),T=require('./nap.cjs');
const ui=fs.readFileSync(require('node:path').join(__dirname,'../src/ui.js'),'utf8');
const home=ui.slice(ui.indexOf('let banChon444='),ui.indexOf('let nhap=null'));
const gate=ui.slice(ui.indexOf('function vaoTran(idBan)'),ui.indexOf('function chuyenTiep()'));
function boot(change=()=>{}){
 const s=T.khoMoi();change(s);
 let html='',select,start,note,calls=[];
 const ctx={T,volatile:false,money:n=>String(n),THE:T.THE,MA:{mau:'red',anh:'green',sat:'gold',tinh:'blue'},
  hinhCon:id=>'the/'+id+'.webp',the:id=>'<div class="the" data-card="'+id+'"></div>',BO:T.BO,BAN:T.BAN,NGUOI:T.NGUOI,kho:{doc:()=>s,soTran:(k,r)=>r.tran?.[k]?.length||0},
  DAI:{duy:'nv-duy',linh:'tre',dung:'nhan'},boChon:'duy',Do:null,
  IM:p=>'<img src="asset/'+p+'" alt="">',plain:v=>String(v??''),loaNut:()=>'<button data-loa>Âm thanh</button>',
  ve_(k,h){html=h;assert.equal(k,'chu');const m=h.match(/<button[^>]+id="arenaStart444"[^>]+data-ban="([^"]+)"/);start={dataset:{ban:m[1]}};note={textContent:''};select={value:m[1]}},
  $:q=>q==='#arena444'?select:q==='#arenaStart444'?start:q==='#arenaNote444'?note:null,
  vaoHoc:id=>calls.push(['tutorial',id]),luuTran:()=>calls.push(['save']),moBan:()=>calls.push(['battle']),moHoi:()=>Promise.resolve(false),
  S:null,tr:null,luot_:0,Math};
 vm.createContext(ctx);vm.runInContext(home+'\n'+gate,ctx);
 return {s,ctx,calls,render(){ctx.trangChu();return html},select(id){select.value=id;select.onchange();return [start.dataset.ban,note.textContent]},launch(){ctx.vaoTran(start.dataset.ban)}};
}
const count=(h,p)=>(h.match(p)||[]).length;
const b=boot();let h=b.render();
assert.match(h,/asset\/ban\/nen-dao-ngang\.webp/);assert.equal(count(h,/class="table1503"/g),1);
assert.equal(count(h,/class="leaf1503"/g),3);assert.doesNotMatch(h,/asset\/replay|stageScene444|stageMotion1462/);
assert.doesNotMatch(h,/stageArena444|stageNative444|stageMap444|stageHuman444|stageLong444/);assert.doesNotMatch(h,/<details class="homeInfo444"/);assert.match(h,/<section class="homeInfo444"/);assert.equal(count(h,/data-ban=/g),1);assert.match(h,/Vào trận tập/);assert.equal(count(h,/data-bo=/g),3);assert.equal(count(h,/portraits1421\//g),3);assert.doesNotMatch(h,/class="the |class="ban1|class="batdauUX/);
for(const route of ['bo','rua','sap','luat'])assert(h.includes('data-di="'+route+'"'));assert(h.includes('data-tbc-return'));assert(h.includes('data-loa'));assert(h.includes('data-hoc'));
assert.deepEqual(b.select('cho-mu'),['cho-mu','Khó · Người Giữ Sạp · Tập không thưởng']);b.ctx.boChon='linh';h=b.render();assert.match(h,/Sương Thạch Anh/);assert.match(h,/nen-cho-ngang/);assert.match(h,/data-card="tre"/);assert.match(h,/data-ban="cho-mu"/);b.launch();assert.deepEqual(b.calls,[['tutorial','cho-mu']]);assert.equal(b.s.hoc,undefined);
const v=boot(s=>s.hoc=1);assert.match(v.render(),/Bắt đầu trận/);assert.deepEqual(v.select('tru-so'),['tru-so','Vừa · Khứa Dũng · Thắng +45']);v.launch();assert.equal(v.ctx.tr.ban,'tru-so');assert.deepEqual(v.calls,[['save'],['battle']]);
const old=boot(s=>s.thang=1);assert.match(old.render(),/Bắt đầu trận/);
const resume=boot(s=>s.dangChoi={ma:'saved'});h=resume.render();assert.match(h,/data-tiep><span>Tiếp tục trận dở/);assert.match(h,/<div class="homeAlt444">/);assert.doesNotMatch(h,/<details class="homeAlt444">/);assert.match(h,/Bắt đầu trận khác/);assert(h.includes('data-ban="ca-phe"'));
const invalid=boot(s=>{s.bo.duy.la=[]});h=invalid.render();assert.match(h,/homeInvalid444/);assert.match(h,/data-ban="ca-phe" disabled/);invalid.launch();assert.deepEqual(invalid.calls,[]);
console.log('PASS fresh gate selected arena/deck, learned/veteran game, resume/alternate, malformed deck, all retained routes.');
