const p=require('path');for(const f of ['the','bo','luat','bot','kho'])try{require(p.join(__dirname,'../src',f+'.js'))}catch(e){if(e.code!=='MODULE_NOT_FOUND')throw e}module.exports=globalThis.TBC;
