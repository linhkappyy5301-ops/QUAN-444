// Bot chơi kèo thật: tự đi, đánh, né, dùng chiêu và đồ trong hẻm. Không bất tử.
// Chạy trong trang, mỗi lần gọi bước 360 khung (6 giây game). Trả {end} khi xong.
// Trước khi gọi: đặt window.S={t:0,hp:1,ket:0,last:'',dash:0} và chặn requestAnimationFrame.
module.exports=dung=>{const S=window.S;
  const go=(dx,dy)=>{u4Cancel();const m=Math.hypot(dx,dy)||1;dx/=m;dy/=m;S.j=[IX*dx+IY*dy,-IY*dx+IX*dy];joy.x=S.j[0];joy.y=S.j[1]};
  const walk=t=>{if(!t)return;S.j=null;if(dist(t,player)<14){u4Cancel();return}if(!U4.path||S.t>S.re||!S.goal||dist(S.goal,t)>26){u4Go({x:t.x,y:t.y});S.goal={x:t.x,y:t.y};S.re=S.t+.7}};
  for(let i=0;i<360;i++){
   if(mode==='blessChoice'){document.querySelector('dialog[open] button[data-b]')?.click();if(mode==='blessChoice')return {wait:1};continue}
   if(mode==='end'||mode==='menu')return {end:mode};if(mode!=='play'){const B=[...document.querySelectorAll('dialog[open] button,#dialog:not(.hidden) button,#overlay button')].filter(b=>b.offsetWidth&&!b.disabled);const q=B.find(b=>/đi|vào|tiếp|chọn|nhận/i.test(b.innerText))||B[0];S.modes=(S.modes||'')+mode+':'+(q?.innerText||'∅').slice(0,18).replace(/\n/g,' ')+'|';q?.click();return {wait:1,m:mode}}
   if(S.t>300)return {end:'hết giờ'};
   const c=party[active],foes=[...enemies,...(boss?[boss]:[])].filter(e=>!e.dead&&e.hp>0&&!e.hide&&!e.c80?.buried&&!(e.lwSpawn>0));
   if(i%7===0){
    foes.sort((a,b)=>dist(a,player)-dist(b,player));const f=foes[0],d=f?dist(f,player):1e9;
    // né: đạn sát người hoặc quái đang vung, phản xạ 65%
    const sh=projectiles.find(q=>q.enemy&&dist(q,player)<62),wind=foes.find(e=>(e.qWarn||e.c80?.hold||e.qState==='warn'||e.st==='wind'||e.st==='warn')&&dist(e,player)<95);
    if((sh||wind)&&dashCD<=0&&c.energy>=18&&Math.random()<.35){const a=sh||wind,x=player.x-a.x,y=player.y-a.y,s=Math.random()<.5?1:-1;go(-y*s+x*.4,x*s+y*.4);player.dx=0;update(1/60);S.t+=1/60;dash();S.dash++}
    const T=dung==='dung'?QHem1480.things.filter(o=>o.state==='yen'&&!o.arm):[],near=o=>foes.filter(e=>dist(e,o)<(o.kind==='loa'?230:110)).length;
    const o=T.filter(o=>near(o)>=2&&dist(o,player)<190).sort((a,b)=>['loa','nuoc','dien','ga'].indexOf(a.kind)-['loa','nuoc','dien','ga'].indexOf(b.kind))[0];
    if(o){if(dist(o,player)<62){const B=atkCD;attack();S.obj=(S.obj||0)+(o.arm?1:0)}else walk(o)}
    else if(f&&d<(active===0?330:420)){
     if(active===0){if(d>70)walk(f);else go(f.x-player.x,f.y-player.y)}
     else if(d<130)go(player.x-f.x,player.y-f.y);else S.j=[0,0];
     if(d<(active===0?105:330)&&atkCD<=0)attack();
     if(Math.random()<.05)Q444Next.useSkill(0);if(Math.random()<.04)Q444Next.useSkill(1);
     if(charge>=100&&combatHits>=4&&over<=0)overload();
     for(const s of supports())if(!(supportCD[s]>0)&&Math.random()<.06)support(s);
    }else{const n=u4NavTarget();walk(n?.t||EXIT);if(i%21===0)ldTryInteract(true)}
    if(c.hp<c.maxhp*.35&&!ldKitUsed)try{u4UseKit(true)}catch{}
   }
   if(S.j){joy.x=S.j[0];joy.y=S.j[1]}update(1/60);S.t+=1/60;S.hp=Math.min(S.hp,c.hp/c.maxhp);
   if(i%60===0){const k=Math.round(player.x/20)+','+Math.round(player.y/20);S.ket=k===S.last?S.ket+1:0;S.last=k}
  }return {go:1}};
