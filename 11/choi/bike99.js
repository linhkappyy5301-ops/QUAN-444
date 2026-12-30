// Street vehicle port. The game profile owns the vehicle and the only wallet.
(()=>{
 'use strict'
 const G=globalThis,geometry=Object.freeze({anchor:Object.freeze([460,590]),axles:Object.freeze([Object.freeze([207,491]),Object.freeze([713,491])]),wheelRadius:99,referenceHeight:506,wheelbase:506,footprint:Object.freeze([-915,920,-209,210]),art:'V3.5-review-awaiting-approval'}),id='quai.motor.01',receipt='vehicle:buy:'+id,base=120000 // 1,2 tỷ tiền hiển thị (1 xu nội bộ = 10.000)
 const price=()=>G.QReview444?.price(base)??base
 const valid=b=>b?.v===1&&b.id===id&&b.receipt===receipt&&Number.isSafeInteger(b.paid)&&b.paid>=0
 const owned=()=>valid(LD.bike99)
 function buy(quote,form='quai'){
  if(!['duy','quai'].includes(form))return 'changed'
  if(owned())return 'owned'
  if(quote!==price()||!Number.isSafeInteger(quote)||quote<1)return 'changed'
  if(!Number.isSafeInteger(LD.coins)||LD.coins<quote)return 'short'
  const old=LD.bike99,wallet=LD.coins,review=G.QReview444
  const bike={v:1,id,receipt,paid:quote,form}
  const d=review?.snapshot()
  if(d?.receipts.includes(receipt))return 'conflict'
  try{
   // Keep the durable ownership proof even after the rolling review ledger expires.
   if(d){
    d.rev++;d.receipts.push(receipt);d.receipts=d.receipts.slice(-200)
    if(review.commitPatch({bike99:bike,coins:wallet-quote,review444:d}))return 'ok'
   }else{
    LD.bike99=bike;LD.coins=wallet-quote
    if(ldSave())return 'ok'
   }
  }catch{}
  if(old===undefined)delete LD.bike99;else LD.bike99=old
  LD.coins=wallet
  return 'conflict'
 }
 function street(zone,forShift=false){
  const city=G.QStreetCity444?.read?.(zone)||{}
  const lots=city.lots??G.QReview444?.cityLots?.()??LD.pho143?.lots
  const buildings=Array.isArray(lots)?lots.filter(b=>b?.id&&Number.isInteger(b.lv)&&b.lv>=1&&b.lv<=5).length:0
  const life=G.Q72Life.read()
  const day=city.day??(life.week-1)*7+1+Math.floor(life.slot/2)
  const evening=forShift|| (city.evening??(life.slot%2===1)) // Shift may be evening; free roam follows actual clock.
  const density=Math.min(1,Math.max(0,Number.isFinite(city.density)?city.density:buildings/6))
  const seed=(day*31+(city.hour??18)*13+zone*7)%100
  const jam=city.jam??(evening&&((day-1)%7>=5||seed<22))
  return {jam,density,seed,evening,buildings}
 }
 function attach({state,walk,panel,go,travel}){
  const back=['back','Trở lại',()=>walk()]
  function locate(){
   if(state().zone!==4)travel(4);else walk()
   go(state().spots.find(p=>p.id==='mechanic'))
  }
  function needed(){
   panel('Chạy xe','Chưa có xe máy','Ghé ông Ốc ở Hẻm cơ khí xem xe trước nghen.',[['bikeFind','Tới chỗ ông Ốc',locate],back])
  }
  function shop(form='quai'){
   if(owned())return panel('Hẻm cơ khí','Ông Ốc','Xe của con đây. Cô Tư đang cần người giao đồ đó.',[['bikeRice','Ghé quán cơm',()=>{travel(0);go(state().spots.find(p=>p.id==='rice'))}],back])
   const quote=price(),short=quote-LD.coins
   const confirm=()=>panel('Ông Ốc','Mua xe máy?',quote+' xu · Sau khi mua còn '+(LD.coins-quote)+' xu.',[
    ['bikeBuy','Xác nhận mua · '+quote+' xu',()=>{
     const result=buy(quote,form)
     if(result==='ok'||result==='owned')return shop()
     panel('Hẻm cơ khí','Chưa mua xe',result==='short'?'Chưa đủ xu.':result==='changed'?'Giá vừa đổi. Xem lại trước khi mua.':'Không lưu được. Kiểm tra hồ sơ rồi thử lại.',[back])
    }],['bikeNo','Để sau',()=>walk()]])
   panel('Hẻm cơ khí  /  Ông Ốc','Quái Xế · '+quote+' xu','Ví có '+LD.coins+' xu. '+(short>0?'Còn thiếu '+short+' xu.':'Dáng lái · '+(form==='duy'?'lêDUY':'Quái')),[
    ...(short>0?[]:[['bikeQuote','Xem lại giá',confirm]]),['bikePose','Xem dáng lái',()=>shop(form==='quai'?'duy':'quai')],back])
   const image=document.createElement('img')
   image.alt='Quái Xế · dáng lái'
   G.QBikeArt444.preview(image,form)
   image.style.cssText='display:block;max-width:80%;height:min(19vh,118px);object-fit:contain;margin:auto'
   document.querySelector('#doPaper p')?.before(image)
  }
  return {shop,locate,needed}
 }
 G.QBike99=Object.freeze({id,valid,owned,buy,price,street,attach,geometry})
})()
