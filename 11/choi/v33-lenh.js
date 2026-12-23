/* 11.5 · Nạp trước mọi thứ, ngay sau v10-preview.js, chỉ trong khung đấu dị bản.
   Chép tiến trình mới nhất của người chơi (cấp, đồ, chiêu, trang phục) vào bộ nhớ tạm của trận.
   Trận này không ghi ngược lại gì vào hồ sơ thật. */
(()=>{
'use strict';
const host=window.frameElement;if(!host?.q11stage||!host.q11save)return;
for(const [k,v] of host.q11save)localStorage.setItem('q98/'+k,v);
})();
