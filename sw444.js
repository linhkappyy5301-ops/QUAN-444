// Bản cũ (9.9) từng cài một bộ chạy ngoại tuyến khoảng 100 MB vào máy người chơi. Bản cũ đã gỡ,
// nên tệp này chỉ còn việc dọn bộ đó đi rồi tự tắt. Không đụng tới hồ sơ người chơi. Đừng xóa tệp này.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('quan444-offline'))await caches.delete(k);
 await self.registration.unregister();
})()));
