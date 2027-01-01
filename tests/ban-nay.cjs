// Tên bản ghi trong 11/goc.html, để bài kiểm không phải sửa số mỗi lần ra bản mới.
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const title=fs.readFileSync(path.join(__dirname,'../11/goc.html'),'utf8').match(/<title>([^<]+)<\/title>/)[1];
assert.match(title,/^QUẬN 444 \d+\.\d+\.\d+ · /,'Tựa trang phải có tên game và số bản');
exports.title=title;
