const vm=require('vm'),fs=require('fs'),assert=require('assert');
const c=vm.createContext({window:{addEventListener(){}},document:{getElementById(){return{}}},ldHQ(){},ldBoard(){},Math});
vm.runInContext(fs.readFileSync('dist/street-hub.js','utf8'),c);
const w=c.Q444StreetHub.world,pts=[...w.landmarks,...w.missionLoc.map(([x,y])=>({x,y}))];
assert.equal(w.zones.length,4);assert.equal(pts.length,16);
for(const a of pts){assert(w.clearAt(a.x,a.y),a.name||a.x);for(const b of pts){let r=w.route(a.x,a.y,b.x,b.y);assert(r.length);assert.equal(r.at(-1).x,b.x);assert.equal(r.at(-1).y,b.y);for(let i=0;i<r.length;i++){const p=r[i],q=r[i-1]||a;for(let n=0;n<=10;n++){assert(w.clearAt(q.x+(p.x-q.x)*n/10,q.y+(p.y-q.y)*n/10),'route crosses solid')}}}}
assert(!w.clearAt(500,500));assert(!w.clearAt(-1,0));
console.log('PASS district: 4 zones, 16 locations, 256 connected collision-safe routes, endpoints, building blocks');
