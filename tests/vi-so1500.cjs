// 12 hồ sơ độc lập, 125 trận mỗi hồ sơ. Đối chiếu ví và ba loại mẫu sau từng giao dịch.
const assert=require('node:assert/strict'),path=require('node:path'),root=path.resolve(__dirname,'../11');
require(root+'/choi/vi1500.js');
for(const n of ['the','ho-so','bo','kho'])require(root+'/tieu-ban-chien/src/'+n+'.js');
const M=QVi1500.main,A=QVi1500.album,O=QVi1500.old,store=new Map();
let throwNow=false;
const io={getItem:k=>store.get(k)??null,setItem:(k,v)=>{if(throwNow)throw Error('full');store.set(k,v)}};
const open=()=>{let wallet=QVi1500.open(io,TBC.khoMoi);return TBC.moKho(null,{wallet,realHunts:wallet.hunts})};
let pass=0,dupes=0,loss=0,draw=0,fails=0,exchanges=0,crafts=0;
const species=['com-suon-quy','ho-kim-giay','tay-troi'];
const arena=['ca-phe','tru-so','cho-mu'];
for(let p=0;p<12;p++){
 let balance=20+p*25,a=[3,6,5],spent=[1,2,0],tb=p+1;
 const funds={coins:balance,crystals:tb,completed:13,notRelated:'intact',specimenSpent:Object.fromEntries(species.map((s,i)=>[s,spent[i]]))};
 store.clear();io.setItem(M,JSON.stringify(funds));io.setItem(A,JSON.stringify(Object.fromEntries(species.map((s,i)=>[s,a[i]]))));
 if(p%2){let old=TBC.khoMoi();old.xu=735;old.tieu={[species[0]]:4};io.setItem(O,JSON.stringify(old));balance+=735;a[0]+=4}
 let k=open();
 for(let i=0;i<125;i++){
  const ai=(i+p)%3,ban=arena[ai],id='sim'+i,r=i%6===1?1:i%6===4?'hoa':0;
  if(i%9===0){throwNow=true;const prior=io.getItem(M);assert.equal(k.ketQua(id,ban,r).ok,false);assert.equal(io.getItem(M),prior);throwNow=false;fails++}
  const result=k.ketQua(id,ban,r);assert(result.ok&&!result.lap);
  if(r===0){balance+=[30,45,65][ai];a[ai]++}else if(r===1)loss++;else draw++;
  if(i%3===0)k=open();
  assert.equal(k.ketQua(id,ban,r).lap,true);dupes++;assert.equal(k.ketQua(id,ban,r===0?1:0).ok,false);
  if(i%8===0&&tb>0&&balance>=20){let uid='mat'+i;assert(k.vatLieu(uid).ok);assert(k.vatLieu(uid).lap);balance-=20;tb--;exchanges++}
  if(i%5===0){
   const s=species[ai],c=TBC.CONG[s];
   if(k.kiem(s).ok){assert(k.cheTao('craft'+i,s).ok);assert(k.cheTao('craft'+i,s).lap);balance-=c.xu;spent[ai]+=2;crafts++}
  }
  if(i%14===0){
   const d=JSON.parse(io.getItem(M));d.coins+=110;balance+=110;
   if(a[ai]>spent[ai]){spent[ai]++;d.specimenSpent[species[ai]]=spent[ai]}
   io.setItem(M,JSON.stringify(d));assert.equal(k.ketQua('stale'+id,ban,0).ok,false);k=open();
  }
  const d=k.doc(),persisted=JSON.parse(io.getItem(M));
  assert.equal(d.xu,balance);assert.equal(d.tb,tb);assert.equal(persisted.coins,balance);assert.equal(persisted.notRelated,'intact');
  assert(!('xu' in persisted.tbc1500.cards)&&!('tieu' in persisted.tbc1500.cards));
  for(const [j,name] of species.entries())assert.equal(d.tieu[name],a[j]-spent[j]);
  pass++;
 }
}
console.log({pass,dupes,loss,draw,fails,exchanges,crafts});
