const $=id=>document.getElementById(id),install=$('install'),download=$('download'),statusEl=$('status'),bar=$('bar');
const mobile=/Android/i.test(navigator.userAgent)?'android':/iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1?'ios':'pc';
$(mobile).open=true;
window.addEventListener('beforeinstallprompt',e=>{
 e.preventDefault();install.hidden=false;
 install.onclick=async()=>{install.hidden=true;await e.prompt()};
});
window.addEventListener('appinstalled',()=>{install.hidden=true;statusEl.textContent='Đã cài. Mở ứng dụng và tải dữ liệu để chơi ngoại tuyến.'});
(async()=>{
 try{
  await navigator.serviceWorker.register('../sw444.js');
  const reg=await navigator.serviceWorker.ready;
  const send=type=>reg.active.postMessage({type});
  navigator.serviceWorker.addEventListener('message',({data:d})=>{
   if(d?.channel!=='q444')return;
   bar.hidden=!d.busy;download.disabled=!!d.busy;
   if(d.busy){bar.max=d.total;bar.value=d.n;statusEl.textContent='Đã tải '+d.n+' / '+d.total+' tệp'}
   else{statusEl.textContent=d.msg;download.textContent=d.ready?'Kiểm tra lại dữ liệu':'Tải game ngoại tuyến · khoảng 100 MB'}
  });
  download.onclick=()=>{download.disabled=true;statusEl.textContent='Đang chuẩn bị tải…';send('download')};
  send('status');
 }catch{statusEl.textContent='Trình duyệt này chưa bật được chế độ ngoại tuyến. Bạn vẫn có thể chơi trực tuyến.'}
})();
