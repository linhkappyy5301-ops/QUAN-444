// Mirror the playable entry without duplicating the asset tree.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const home=path.join(__dirname,'..');
const entry=fs.readFileSync(path.join(home,'index.html'),'utf8');
if(!entry.includes('<base href="./choi/">')||!entry.includes('mua98.js'))throw Error('Unexpected game entry');
fs.mkdirSync(path.join(home,'98'),{recursive:true});
fs.writeFileSync(path.join(home,'98/index.html'),entry.replace('<base href="./choi/">','<base href="../choi/">'));
