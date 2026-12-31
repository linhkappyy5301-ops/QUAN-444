(()=>{
 if(!globalThis.V10Preview)return;
 function label(){
  const line=document.querySelector('#start small');
  if(line)line.textContent=globalThis.Q25Volatile?'Chơi trong phiên này':globalThis.Q444Trial?'Hồ sơ chơi thử riêng':'Lưu trên máy này';
  const flag=document.querySelector('.ldTitleFooter div b');
  if(flag)flag.textContent=globalThis.Q25Volatile?'LƯU TẠM':globalThis.Q444Trial?'HỒ SƠ THỬ RIÊNG':'LƯU TRÊN MÁY';
  const guest=document.querySelector('#tk77guest');
  if(guest?.lastChild?.nodeType===3)guest.lastChild.nodeValue='Vãng lai';
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',label);
 else label();
})();
