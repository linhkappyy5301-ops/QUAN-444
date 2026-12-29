'use strict';
// Phòng trường hợp CLI gọi mạng ngoài ý muốn. Chỉ áp dụng cho tiến trình Promptfoo.
const block = () => { throw Error('Không cho phép kết nối mạng khi chấm báo cáo'); };
require('node:net').Socket.prototype.connect = block;
globalThis.fetch = block;
