'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {run}=require('./harness.cjs')();
const files=run(`(()=>{
 const body=assets['dung-evo'].src,face=portraitURL72(1,true);
 assert.equal(face,assets['dung-evo-face'].src);
 assert.equal(portraitURL72(1),'assets/dung-face.png');
 assert.equal(portraitURL72(2,true),'assets/linh-evo-face.png');
 assert.equal(assets['dung-new'].src,'assets/dung-new.png');
 assert(body.endsWith('/dung-evo.webp')&&face.endsWith('/dung-evo-face.png'));
 $('story60').click();$('pick1').click();$('form72').click();
 assert($('actor72').innerHTML.includes(body));
 Q59Tap.start();
 assert.equal(active,1);
 overload();assert(over>0);
 u4RenderHUD();assert.equal($('u4faceImg').getAttribute('src'),face);
 for(const skin of ['dung-hao','dung-may','dung-long']){
   assert(Q444Skins.setDung(skin));
   assert(!Q73Rig.draw(ctx,{i:1,evo:true,skin}));
 }
 Q444Skins.setDung('original');
 Q4J.state.reduce=true;
 drawPerson(1,player,1,true);
 assert.equal(portraitURL72(1,true),face);
 return [body,face];
})()`);
for(const file of files)fs.accessSync(path.resolve(__dirname,'../../choi',file));
console.log('PASS Dũng evolution artwork, HUD, roster, reduced motion and all three alternate costumes');
