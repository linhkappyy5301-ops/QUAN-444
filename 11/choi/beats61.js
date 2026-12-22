// One optional supply stop after combat. No linked narrative.
(()=>{
 'use strict';
 const item=(label,effect,echo)=>({label,effect,echo});
 const guard=item('Dựng khiên','guard','Thêm khiên từ lần trước.');
 const scan=item('Mở ống kính','scan','Ống kính còn tác dụng.');
 const charge=item('Tiếp điện','charge','Giữ một phần năng lượng từ lần trước.');
 const heal=item('Sơ cứu','heal','Hồi phục thêm từ lần trước.');
 window.BEATS61=[[scan,charge],[charge,guard],[guard,heal],[heal,scan]].map(actions=>({
   kind:'event',who:'Tiếp tế',line:'Chọn một hỗ trợ cho lượt này.',actions
 }));
})();
