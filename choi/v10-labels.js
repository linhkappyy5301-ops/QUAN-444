(()=>{
 if(!globalThis.V10Preview)return;
 function label(){
  const line=document.querySelector('#start small');
  if(line)line.textContent='Vãng lai · Không lưu';
  const guest=document.querySelector('#tk77guest');
  if(guest?.lastChild?.nodeType===3)guest.lastChild.nodeValue='Vãng lai';
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',label);
 else label();
})();
