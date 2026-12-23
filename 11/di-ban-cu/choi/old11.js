/* 11.5 · Dạo bản cũ: xuống thẳng phố, menu cũ chỉ hiện khi người chơi rời phố.
   Trận cốt truyện nằm ở 11/dau-di-ban.html (choi/v33-diban.js). */
(()=>{
'use strict';
const G=globalThis,stage=G.frameElement?.q11stage;if(!stage)return;
setTimeout(()=>{try{G.Q444StreetHub?.enter()}catch(e){console.warn(e)}G.parent.postMessage({channel:'q11',stage,ready:true},location.origin)},60);
})();
