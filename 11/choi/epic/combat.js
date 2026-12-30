// QUẬN 444 • An & U Nhi, Giấc Mơ Có Thật
// Battle clock, resource rules and attack events share the game's time step.
(() => {
  'use strict';
  const G = globalThis, D = document, N = G.Q444Next, previous = G.Q27Fight;
  if (!N || G.QEpicFight || !previous) return;
  const {min, max, PI, cos, sin, hypot} = Math, tau = PI*2;
  const cap = a => min(1,max(0,a)), decay = (a,d) => a-d > 1e-6 ? a-d : 0;
  const pos = o => ({x:o.x,y:o.y,z:o.z||0});
  const pair = i => i === 8, ours = i => pair(i) || i === 9;
  const live = () => ours(active) && mode === 'play' && player && party[active]?.hp > 0;
  const training = () => !G.Q59Tap?.fullCosts && !!(G.Q59Tap?.active || G.Q18Practice?.active);
  const calm=G.matchMedia?.('(prefers-reduced-motion: reduce)');
  const reduced=()=>!!(calm?.matches||G.Q4J?.state?.reduce||D.body.classList.contains('ui57-still'));
  const contract = () => live() && ldAccepted && !ldRewarded && ldContract && !Q4.spec?.practice &&
    !training() && !G.Q76Beat?.training && !G.Q80Training?.active && !G.Q444StreetHub?.active;
  const choice = j => contract() ? G.Q78Phong?.choice?.(active,j) : -1;
  const cut=(t,s)=>G.QBranch992?.cut?.(active,t,s);
  const gold='#ffdc6c', red='#f57562', mint='#45ffd5', blue='#69ddff', violet='#cf99ff', pearl='#fff3bc', ink='#241424';
  const forms = () => pair(active) ? (over>0?'an':'uni') : (over>0?'spirit':'slime');
  const SHAPE_TIME=9, ULT_COST=32, ULT_TIME=12;
  const skill = (name,short,cost,cd,desc) => ({name,short,cost,cd,desc,locked:false});
  const kit = {
    uni:[
      skill('Trăng giả','Trăng',15,3.2,'Lá Trăng đánh dấu nhóm địch gần nhau. Chúng đánh nhầm nhau trong thoáng chốc.'),
      skill('Tòa tháp','Tháp',24,5,'Lật bài, giáng tháp xuống vị trí đã chọn. Quái trúng đòn bị treo và mất lượt đánh.')
    ],
    an:[
      skill('Jump Cut','Cắt cảnh',16,3.2,'Áp sát rồi chém liên tiếp ba nhát. Ưu tiên đổi mục tiêu khi có nhiều địch.'),
      skill('Retake','Quay lại',22,6,'Quay về vị trí và hồi lại phần máu đã mất trong ba giây qua. Chém dọc đường trở về.')
    ],
    slime:[
      skill('Hú sao băng','Hú sao',18,3.8,'Gọi ba sao băng liên tiếp vào vùng có mục tiêu gần nhất.'),
      skill('Sóng thạch','Sóng',21,4.5,'Phình ra rồi nảy bật, đẩy lùi cả nhóm địch và đỡ một đòn trong hai giây.')
    ],
    spirit:[
      skill('Tia xuyên','Tia',17,3,'Tia tâm linh xuyên qua cả hàng địch. Ba nhịp bắn dồn vào cùng một đường.'),
      skill('Tâm chấn','Hút',23,4.8,'Kéo địch thường về tâm xoáy rồi kích nổ và làm choáng.')
    ]
  };
  const book = form => kit[form]?.map(a=>({...a})) || [];
  function spec(i=0) {
    const base = kit[forms()][i];
    if (!base) return null;
    if (i===1 && !G.Q18Practice?.active && (G.Q80Training?.active || !G.Q82?.hasSecond(active))) {
      return {...base,cost:0,cd:0,locked:true,desc:'Mở tại Xưởng Sắt → Nâng chiêu.'};
    }
    const s = G.Q82Combat?.sample(active,i) || base;
    const cd = s.cd*(1-.05*((G.Q999?.level?.(active,i)||1)-1));
    return {...s, cd:training()?min(i?3.2:pair(active)?2.4:2.8,cd):cd};
  }
  const fork=(a,b,c,d)=>[{name:a,desc:b},{name:c,desc:d}];
  const trees=G.QBranch992?.trees;
  if (trees) {
    trees[8]=[
      fork('Lá thứ tư','Mỗi đòn thường trúng đích hồi 3 EN.','Cận cảnh','Tăng 24% sát thương trong tầm 140.'),
      fork('Phục trang','Giảm 16% sát thương nhận vào.','Hậu trường','Dùng U hoặc I nhận lại 6 EN.'),
      fork('Ngôi sao','Dùng U hồi 6% máu.','Bảo hộ','Dùng I tạo khiên đỡ một đòn trong 3 giây.'),
      fork('Định mệnh','Địch có dấu chịu thêm 30% sát thương.','Dựng nhanh','Tự hạ quái rút 1 giây hồi U và I.'),
      fork('Vai chính','An gây thêm 30% sát thương.','Cảnh cuối','Director’s Cut mạnh thêm 40%.')
    ];
    trees[9]=[
      fork('Bọt khí','Mỗi đòn thường trúng đích hồi 3 EN.','Phát quang','Tăng 24% sát thương từ khoảng cách 140 trở lên.'),
      fork('Vỏ thạch','Giảm 16% sát thương nhận vào.','Tụ khí','Dùng U hoặc I nhận lại 6 EN.'),
      fork('Thủy ngân','Dùng U hồi 6% máu.','Màng chắn','Dùng I tạo khiên đỡ một đòn trong 3 giây.'),
      fork('Nuốt sao','Kẻ địch còn dưới 40% máu chịu thêm 32% sát thương.','Hồi âm','Tự hạ quái rút 1 giây hồi U và I.'),
      fork('Lõi sao','Dạng Tâm Linh gây thêm 30% sát thương.','Thiên thạch','Mưa sao băng và Đảo trọng lực mạnh thêm 40%.')
    ];
  }
  let state=null, scene=null;
  const valid=()=>state && state.id===active && scene?.actor===player && scene?.room===Q4.R &&
    scene.contract===ldContract && state.member===party[active];
  // One late intent for the native Epic kit. It runs only through a legal native action.
  const edge=.100001, ids={j:'u4attack',k:'u4dash',u:'q4skill0',i:'q4skill1',l:'epicUlt'};
  let pending=null, pointer, replaying=false;
  function clear(){
    if(pending)D.getElementById(ids[pending.k])?.classList.remove('pending1393');
    pending=null;
  }
  function reset(){clear();state=scene=null;G.Q1393?.reset()}
  function eligible(){
    return live()&&valid()&&!D.hidden&&!U4.expanded&&!G.Q444StreetHub?.active&&
      !G.Q76Beat?.training&&!G.Q80Training?.active&&!D.querySelector('dialog[open]');
  }
  const clock=()=>performance.now();
  const waitFor=k=>k==='k'?dashCD:max(player.dash||0,state.lock,
   k==='j'?atkCD:k==='l'?state.ultCD:N.state.cool[k==='u'?0:1]);
  function buffer(k,need){
    if(replaying)return;
    clear();
    if(!eligible()||party[active].energy<need)return;
    const wait=waitFor(k);
    if(wait<=(k==='k'?0:.001)||wait>edge)return;
    const btn=D.getElementById(ids[k]);
    pending={k,need,id:pointer,owner:state,form:forms(),t:state.t,wall:clock()};
    btn?.classList.add('pending1393');
  }
  function resume(dt){
    if(!pending)return;
    const p=pending;
    if(!eligible()||p.owner!==state||p.form!==forms()||party[active].energy<p.need||
       state.t-p.t>edge+min(dt,.034)||clock()-p.wall>155){clear();return}
    // Match cast/jab/ultimate exactly. Dodge and lock can still have a
    // fractional tick left even when the skill clock counts as ready.
    if(p.k!=='k'&&(player.dash>0||state.lock>0))return;
    if(waitFor(p.k)>(p.k==='k'?0:.001))return;
    clear();replaying=true;
    try{act(p.k)}finally{replaying=false}
  }
  G.addEventListener('blur',clear);
  D.addEventListener('visibilitychange',clear);
  u4ReleaseInputs.push(clear);
  G.addEventListener('pointerdown',e=>{
    if(!ours(active))return;
    pointer=e.pointerId;
    const b=e.target.closest?.('button');
    if(b&&b.id!=='u4stick')clear();
    queueMicrotask(()=>{pointer=undefined});
  },true);
  G.addEventListener('pointercancel',e=>{if(pending?.id===e.pointerId)clear()},true);
  G.addEventListener('keydown',e=>{
    if(!e.repeat&&pending&&['q','j','k','u','i','l','r','v',' ','escape','b','e','f','x','c','1','2'].includes(e.key?.toLowerCase()))clear();
  },true);

  function ensure(){
    if (!scene || scene.actor!==player || scene.room!==Q4.R || scene.contract!==ldContract)
      scene={actor:player,room:Q4.R,contract:ldContract,fx:[],events:[],sparks:0};
    if (!valid() && ours(active)) {
      state={id:active,member:party[active],t:0,action:'',start:0,span:0,ultCD:0,shiftCD:0,
        draws:0,history:[],lock:0,shown:forms(),get form(){return forms()},
        get progress(){return this.span?cap((this.t-this.start)/this.span):0}};
    }
    return state;
  }
  function after(seconds,run,owner=active){
    scene.events.push({left:seconds,owner,run,origin:G.Q1393Origin||forms()});
  }
  function effect(kind,o,life,tone,extra={}){
    // Excess contact sparks may yield to a cast, never lose the lead animation.
    if(kind==='spark' && (G.Q1393?.compact||scene.sparks>=9||scene.fx.length>=36))return;
    if(scene.fx.length>=48){
      const j=scene.fx.findIndex(v=>v.kind==='spark'||v.kind==='slash'||v.kind==='thread');
      if(j<0)return;
      scene.fx.splice(j,1);
    }
    if(kind==='spark')scene.sparks++;
    scene.fx.push({kind,...pos(o),life,age:0,tone,...extra});
  }
  function pose(key,duration,lock=0){
    // Finish the release when interrupted. A short attack must never rewind it.
    clear();
    if(key!=='q'){
      if(state.shell?.out&&state.t-state.shell.start<.80)G.Q1393?.melt(player,state.t-state.shell.start);
      state.shell=null;
    }
    state.action=key;state.start=state.t;state.span=duration;state.lock=lock;
    player.attack=duration;
  }
  function restore(frac){
    const c=party[active],n=min(c.maxhp-c.hp,Math.round(c.maxhp*frac));
    if (n<=0 || c.hp<=0) return;
    c.hp+=n; hudAt=0;
    G.Q4J?.num?.(player.x,player.y,84,'+'+n+' HP',mint);
  }
  function recharge(n){
    party[active].energy=min(100,party[active].energy+n);hudAt=0;
  }
  function sfx(f,d=.13,type='triangle',volume=.045){
    if (!mute && typeof sound==='function') sound(f,d,type,volume);
  }
  const available=e=>!!e&&!e.dead&&e.hp>0&&!e.hide&&!e.lwSpawn&&!e.c80?.buried;
  const heavy=e=>e===boss||e.dem!=null||e.meteor64;
  const near=(a,r)=>targets(a,r).filter(available);
  const aim=(a,b)=>IX*(b.x-a.x)+IY*(b.y-a.y)<0?-1:1;
  const power=()=>party[active].atk*(1+buffs.length*.19);
  const ready=()=>over<=0 && combatHits>=4 && charge>=100;
  function hit(e,n,key,stun=0,source=player){
    if (!available(e)||mode!=='play') return false;
    const own=key!=='aid',before=e.hp,fired=[];
    if (own && contract()){
      if(choice(0)===1 && (dist(player,e)<140)===pair(active)){n*=1.24;fired.push([0,1])}
      if(choice(3)===0){
        if(pair(active) && e.marked>0){n*=1.30;fired.push([3,0])}
        if(active===9 && before/(e.max||e.maxhp||before)<.4){n*=1.32;fired.push([3,0])}
      }
      if(choice(4)===0 && over>0){n*=1.30;fired.push([4,0])}
      if(choice(4)===1 && key==='l'){n*=1.40;fired.push([4,1])}
    }
    if (e===boss) hitBoss(n,own);
    else hitEnemy(e,n,own,{vx:e.x-source.x,vy:e.y-source.y});
    if(e.hp>=before)return false;
    for(const [t,s] of fired)cut(t,s);
    if(own&&key==='j')G.Q1393?.trail(e,source,G.Q1393Origin||forms());
    if(key!=='l' && key!=='aid' && !(key==='j' && forms()==='uni')){
      effect('spark',e,.29,pair(active)?(forms()==='an'?blue:gold):(forms()==='slime'?mint:violet),{face:aim(source,e)});
    }
    if(stun && !e.dead)e.stun=max(e.stun||0,stun*(heavy(e) ? 0.28 :1));
    if(own && (e.dead||e.hp<=0) && choice(3)===1){
      for(let i=0;i<2;i++)N.state.cool[i]=decay(N.state.cool[i],1);cut(3,1);
    }
    return true;
  }
  function zone(o,r,n,key,stun,tone){
    for (const e of near(o,r))hit(e,n,key,stun,o);
    ring(o.x,o.y,tone,r,.36);
    if(!reduced())burst(o.x,o.y,tone,8);
  }
  function stepTo(a){
    if(!clearAt(a.x,a.y,16))return;
    if(typeof u4Cancel==='function')u4Cancel();
    if(typeof U4!=='undefined')U4.step=null;
    Object.assign(player,{x:a.x,y:a.y,vx:0,vy:0,dash:0});
  }
  function along(a,b,e,width){
    const x=b.x-a.x,y=b.y-a.y;
    const f=cap(((e.x-a.x)*x+(e.y-a.y)*y)/(x*x+y*y||1));
    return hypot(e.x-a.x-f*x,e.y-a.y-f*y)<width+(e===boss?32:0);
  }
  function beam(a,b,n,key,wide,pulse=0){
    const d=dist(a,b)||1, range=wide?545:d, end=pos(b);
    if(wide)for (let f=d+10;f<=range;f+=10) {
      const x=a.x+(b.x-a.x)*f/d,y=a.y+(b.y-a.y)*f/d;
      if(!clearAt(x,y,2))break;
      end.x=x;end.y=y;
    }
    effect('beam',a,.37,violet,{end,wide,pulse});
    let landed=false;
    for(const e of near(a,range+32)){
      if(along(a,end,e,wide?35:23) && hit(e,n,key,wide ? 0.24 :.05,a))landed=true;
    }
    sfx(wide?560:442,.14,'sine');
    return landed;
  }
  function jab(held=false){
    const s=ensure(), f=s.form, c=party[active];
    if(held&&pending)return false;
    if(atkCD>.001 || player.dash>0 || c.energy<5 || s.lock>0){
      if(!held)buffer('j',5);
      return false;
    }
    const list=near(player,f==='an'?157:f==='slime'?178:500),target=list[0];
    if(!target && held)return false;
    c.energy-=5;
    atkCD=basicPeriod95(c)*(f==='slime'?1.08:.94);
    pose('j',min(atkCD,.32));
    const n=power(), a=pos(player);
    if(target)player.face=aim(player,target);
    const b=target?pos(target):{x:a.x+IX*player.face*128,y:a.y+IY*player.face*128,z:0};
    if(f==='uni'){
      const draw=s.draws++%3, delay=min(.29,max(.105,dist(a,b)/1080));
      effect('card',a,delay,[gold,red,violet][draw],{end:b,draw});
      sfx(745,.115,'sine');
      if(target)after(delay,()=>{
        if(!available(target)||!visible(a,target)||dist(target,b)>78)return;
        const death=draw===1 && target.hp/(target.max||target.maxhp||target.hp)<.38;
        if(hit(target,n*(death?1.72:1),'j',draw===2 ? 0.58 :0,a)){
          if(draw===0)restore(.018);
          if(choice(0)===0){recharge(3);cut(0,0)}
          effect('spark',target,.34,[gold,red,violet][draw],{face:aim(a,b)});
        }
      });
      return true;
    }
    let landed=false;
    if(f==='spirit')landed=beam(a,b,n*1.17,'j',false);
    else {
      const sword=f==='an';
      effect(sword?'slash':'punch',a,.38,sword?blue:mint,{end:b,face:player.face,stroke:s.draws++%2});
      for (const e of list){
        if(!along(a,b,e,sword?61:53))continue;
        if(hit(e,n*(sword?1.38:1.23),'j',sword ? 0.28 :.15))landed=true;
      }
      sfx(sword?312:117,.14);
    }
    if(landed&&choice(0)===0){recharge(3);cut(0,0)}
    return true;
  }
  function moon(target,n){
    const o=pos(target),enemies=near(o,133).slice(0,7);
    effect('moon',o,.98,red,{r:133});
    for(let j=0;j<enemies.length;j++){
      const e=enemies[j], other=enemies[(j+1)%enemies.length];
      e.marked=max(e.marked||0,3.5);
      hit(e,n*1.35,'u',1);
      if(e===other||heavy(e))continue;
      after(.3,()=>{
        if(!available(e)||!available(other)||!visible(e,other))return;
        effect('thread',e,.58,red,{end:pos(other),face:aim(e,other)});
        hit(other,n*.83,'u',.24,e);
      });
    }
    sfx(660,.3,'sine');
  }
  function jumpCut(n){
    player.inv=max(player.inv,.55);
    const used=new Set();
    for(const [stroke,delay] of [0,.14,.28].entries())after(delay,()=>{
      const list=near(player,350),target=list.find(e=>!used.has(e))||list[0];
      if(!target)return;
      used.add(target);
      const a=pos(player),d=dist(a,target)||1, k=max(0,1-(heavy(target)?58:34)/d);
      const end={x:a.x+(target.x-a.x)*k,y:a.y+(target.y-a.y)*k};
      if(visible(a,end))stepTo(end);
      player.face=aim(player,target);
      effect('film',a,.45,blue,{end:pos(target),face:player.face,stroke});
      hit(target,n*.89,'u',.28,a);
      sfx(358+used.size*88,.084);
    });
  }
  function retake(n){
    const a=pos(player),m=party[active];
    const b=state.history.find(p=>clearAt(p.x,p.y,16))||a;
    if(b.hp>m.hp)restore((b.hp-m.hp)/m.maxhp);
    stepTo(b);player.inv=max(player.inv,.65);
    effect('retake',a,.79,blue,{end:pos(player),face:player.face});
    for(const e of near(player,dist(a,b)+92))if(along(a,b,e,92))hit(e,n*1.86,'i',.7,a);
    ring(player.x,player.y,blue,92,.38);sfx(264,.31,'sine');
  }
  function shower(target,n,key){
    const count=key==='l'?5:key==='aid'?2:3, radius=key==='l'?150:110;
    const o=pos(target);
    if(key!=='aid')effect('howl',player,key==='l'?1.36:.83,mint,{end:o,face:player.face,big:key==='l',form:forms()});
    for(let i=0;i<count;i++){
      const delay=i*.225;
      after(delay,()=>{
        const t=available(target)?target:o, a=pos(t), f=i?i%2?1:-1:0;
        a.x+=f*(22+6*i); a.y-=f*11;
        if(!clearAt(a.x,a.y,1)||!visible(t,a))Object.assign(a,pos(t));
        G.Q1393?.mark(a);effect('meteor',a,.97,gold,{r:radius,big:key==='l',tilt:.23+.14*(i%3)});
        after(.42,()=>{
          zone(a,radius,n,key,.33,gold);
          sfx(76,.18,'triangle',.078);
        });
      });
    }
    sfx(147,.44,'sine',.08);
  }
  function cast(i){
    const s=ensure(),f=s.form, a=spec(i), c=party[active], key=i?'i':'u';
    if(a.locked){toast('Mở chiêu thứ hai ở Xưởng Sắt');return false}
    if(N.state.cool[i]>.001 || player.dash>0 || s.lock>0){
      if(!a.sample)buffer(key,a.cost);
      return false;
    }
    if(c.energy<a.cost){toast('Thiếu năng lượng');return false}
    const pay=()=>{
      c.energy-=a.cost;N.state.cool[i]=a.cd;
      pose(key,f==='slime'&&!i ? 0.83 : 0.47,.17);
    };
    if(a.sample){
      if(!G.Q82Combat.cast(a,c,pay))return false;
    }else{
      const target=near(player,f==='an'?350:480)[0];
      if(!target&&(!i||f==='uni'||f==='spirit')){toast('Chưa có địch trong tầm');return false}
      if(target)player.face=aim(player,target);
      const n=power()*(G.Q999?.skillMul?.(active,i)||1);
      const origin=pos(player),o=pos(target||player);
      pay();
      if(f==='uni'){
        effect('spread',origin,.62,red,{end:o,face:player.face,tower:!!i});
        if(!i)moon(target,n);
        else {
          effect('tower',o,1.06,red,{r:147});
          after(.38,()=>{zone(o,147,n*2.78,'i',1.55,red);sfx(103,.25)});
        }
      }else if(f==='an'){
        if(!i)jumpCut(n);else retake(n);
      }else if(f==='slime'){
        if(!i)shower(target,n*.92,'u');
        else{
          shield=max(shield,2);
          effect('wave',origin,.75,mint,{r:185});
          for(const e of near(origin,185)){
            if(hit(e,n*1.96,'i',.65)&&!heavy(e)){
              const k=42/max(1,dist(origin,e));
              for(let j=0;j<5;j++)moveO(e,(e.x-origin.x)*k/5,(e.y-origin.y)*k/5,14);
            }
          }
          sfx(195,.26,'sine');
        }
      }else if(!i){
        for(let pulse=0;pulse<3;pulse++)after(pulse*.13,()=>beam(origin,o,n*.88,'u',true,pulse));
      }else{
        effect('wave',o,.85,violet,{r:182,inward:true});
        for(const e of near(o,182))if(!heavy(e)){
          for(let j=0;j<10;j++)moveO(e,(o.x-e.x)*.11,(o.y-e.y)*.11,14);
        }
        after(.42,()=>{zone(o,182,n*2.55,'i',1.3,violet);sfx(224,.33)});
      }
    }
    if(choice(1)===1){recharge(6);cut(1,1)}
    if(!i && choice(2)===0){restore(.06);cut(2,0)}
    if(i && choice(2)===1){shield=max(shield,3);cut(2,1)}
    G.Q82Combat?.record(i,a);
    G.Q75?.action?.('skill',active);G.Q59Verbs?.refresh();
    return true;
  }
  function showShift(s){
    s.shown=forms();
    if(pair(active))effect('gate',player,.67,blue,{form:s.shown,face:player.face,r:99});
    else s.shell={start:s.t,out:s.form==='spirit',life:s.form==='spirit'?.98:.68};
  }
  function transform(){
    const s=ensure();
    if(s.shiftCD>0||s.lock>0||player.dash>0)return false;
    if(over>0){over=0}
    else {
      if(!ready()){toast('Nạp đầy lực và đánh trúng 4 lần để đổi dạng');return false}
      charge=combatHits=0;over=SHAPE_TIME;
      for(let j=0;j<2;j++)if(!G.Q82Combat?.sample(active,j))N.state.cool[j]=0;
      player.inv=max(player.inv,.53);
      G.Q75?.action?.('evolve',active);
    }
    s.shiftCD=1.1;
    pose('q',.39,.15);
    showShift(s);
    sfx(over?523:349,.24,'sine');
    G.Q59Verbs?.refresh();
    return true;
  }
  function gravity(target,n){
    const center=pos(target),enemies=near(center,150);
    scene.field={start:state.t,owner:state,victims:new Set(enemies.filter(e=>!heavy(e)))};
    effect('gravity',center,1.57,violet,{r:150});
    sfx(101,.54,'sine');
    for(const e of scene.field.victims)e.stun=max(1.08,e.stun||0);
    for(const t of [.23,.46,.69])after(t,()=>{
      for(const e of near(center,150))hit(e,n*.72,'l',.12,center);
      sfx(226+t*411,.18,'sine',.035);
    });
    after(1.08,()=>{
      zone(center,150,n*3.44,'l',.68,violet);
      sfx(68,.31,'triangle',.082);
    });
  }
  // Draw a stunned victim above its own shadow. Do not change navigation,
  // target selection, range checks, ground coordinates or the boss camera.
  const mob=mob25,shadow=shadow3;
  let rise=0;
  shadow3=function(){
    if(!rise)return shadow.apply(this,arguments);
    ctx.save();ctx.translate(0,rise);
    try{return shadow.apply(this,arguments)}finally{ctx.restore()}
  };
  mob25=function(e){
    const field=scene?.field;
    if(!field||!valid()||field.owner!==state||!field.victims.has(e))return mob.apply(this,arguments);
    const height=G.QGravityLift(state.t-field.start,reduced());
    if(!height)return mob.apply(this,arguments);
    ctx.save();ctx.translate(0,-height);rise=height;
    try{return mob.apply(this,arguments)}finally{rise=0;ctx.restore()}
  };
  function ultimate(){
    const s=ensure(),c=party[active];
    if(s.ultCD>.001||s.lock>0||player.dash>0){buffer('l',ULT_COST);return false}
    if(c.energy<ULT_COST){toast('Tuyệt chiêu cần 32 EN');return false}
    const target=near(player,530)[0];
    if(!target){toast('Chưa có địch trong tầm');return false}
    c.energy-=ULT_COST;s.ultCD=training()?4:ULT_TIME;
    pose('l',1.36,.65);
    player.face=aim(player,target);player.inv=max(player.inv,.62);
    const n=power();
    if(pair(active)){
      const a=pos(player),o=pos(target);
      effect('director',a,1.57,blue,{end:o,follow:target,face:player.face,form:s.form});
      sfx(794,.14,'sine');
      after(.34,()=>sfx(194,.08,'square',.032));
      for(let i=0;i<3;i++)after(.57+.17*i,()=>{
        const center=available(target)?target:o;
        let targetsPainted=0;
        for(const e of near(center,154)){
          if(targetsPainted++<4)effect('slash',e,.28,blue,{end:pos(e),face:aim(a,center),stroke:i,small:targetsPainted>1});
          hit(e,n*.86,'l',.45);
        }
        sfx(450+53*i,.086);
      });
      after(1.16,()=>{zone(available(target)?target:o,154,n*2.61,'l',.9,red);sfx(110,.33)});
    }else if(s.form==='spirit')gravity(target,n);
    else shower(target,n*1.12,'l');
    G.Q82Combat?.record(0,{cost:ULT_COST});
    G.Q75?.action?.('skill',active);
    return true;
  }
  function support(i){
    if(!ours(i)||mode!=='play'||!player||!party[i])return false;
    ensure();
    const n=party[i].atk;
    if(pair(i)){
      effect('moon',player,.72,red,{r:213});
      for(const e of near(player,213)){
        e.marked=max(e.marked||0,3);hit(e,n*1.65,'aid',.54);
      }
      restore(.055);sfx(784,.27,'sine');
    }else shower(near(player,415)[0]||player,n*1.04,'aid');
    return true;
  }

  // The game owns the U/I timers, world geometry and damage accounting.
  function act(k) {
    if(!live())return false;
    ensure();
    switch(k){
      case 'j':return jab();
      case 'u':case 'r':return cast(0);
      case 'i':case 'v':return cast(1);
      case 'q':return transform();
      case 'l':return ultimate();
      case 'k':return dash();
      default:return false;
    }
  }
  function step(dt){
    if(scene && (scene.actor!==player||scene.room!==Q4.R||scene.contract!==ldContract))reset();
    if(live()){
      const s=ensure();
      if(s.shown!==s.form)showShift(s); // natural end of the nine-second form
      s.t+=dt;s.lock=decay(s.lock,dt);
      s.shiftCD=decay(s.shiftCD,dt);s.ultCD=decay(s.ultCD,dt);
      if(s.progress>=1)s.action='';
      if(pair(active)){
        const history=s.history;
        if(!history.length||s.t-history[history.length-1].t>=.08)
          history.push({...pos(player),hp:s.member.hp,t:s.t});
        while(history.length>1 && history[1].t<=s.t-3)history.shift();
      }
    }else if(state)state=null;
    if(!scene)return;
    if(scene.field&&(scene.field.owner!==state||state.t-scene.field.start>=1.08))scene.field=null;
    if(scene.fx.length){
      scene.sparks=0;
      scene.fx=scene.fx.filter(f=>{
        f.age+=dt;
        if(f.age>=f.life)return false;
        if(f.kind==='spark')scene.sparks++;
        if(f.follow){
          if(f.age<1.16&&available(f.follow))f.end=pos(f.follow);
          else f.follow=null;
        }
        return true;
      });
    }
    if(!scene.events.length)return;
    const q=scene,work=q.events;q.events=[];
    for(const ev of work){
      if(q!==scene||mode!=='play')break;
      if(ev.owner!==active||party[active]?.hp<=0)continue;
      ev.left-=dt;
      if(ev.left<=1e-6){
        const was=G.Q1393Origin;G.Q1393Origin=ev.origin;
        try{ev.run()}finally{G.Q1393Origin=was}
      }
      else q.events.push(ev);
    }
  }
  Q4.onEnter.push(reset);
  const run=update,renderUI=updateHUD,jab0=attack,hurt0=hurt,dash0=dash,swap0=overload,info0=u4SkillInfo;
  const oldLoad=loadLevel;
  loadLevel=function(){reset();return oldLoad.apply(this,arguments)};
  attack=function(held=false){return live()?jab(held):jab0.apply(this,arguments)};
  overload=function(){return live()?transform():swap0.apply(this,arguments)};
  dash=function(){
    if(!live())return dash0.apply(this,arguments);
    ensure();
    if(dashCD>0 || party[active].energy<18){buffer('k',18);return false}
    dash0.apply(this,arguments);
    if(dashCD<=0)return false;
    pose('k',.2);
    effect('dodge',player,.31,pair(active)?blue:mint,{form:state.form,face:player.face});
    if(state.form==='an'){
      for(const e of near(player,121))e.stun=max(e.stun||0,heavy(e) ? 0.09 :.31);
      effect('slash',player,.33,blue,{face:player.face,stroke:2});
    }
    return true;
  };
  hurt=function(n){
    const proc=n>0&&ours(active)&&choice(1)===0,i=active,p=party[i],hp=p?.hp;
    if(proc)arguments[0]=n*.84;
    const result=hurt0.apply(this,arguments);if(proc&&i===active&&party[i]===p&&p.hp<hp)cut(1,0);return result;
  };
  update=function(dt){
    if(pending&&!eligible())clear();
    if(mode==='play'){
      step(dt);
      if(mode!=='play')return;
    }
    const result=run.apply(this,arguments);
    if(pending)resume(dt);
    if(ours(active)||!button.hidden)hud();
    return result;
  };
  // Q444Next uses private closures that dispatch to Q27Fight for all guests.
  G.QEpicFight=Object.freeze({spec,act,book,reset,support,paint,quiet:reduced,
    get pending(){return pending?.k||''},
    native:i=>live()&&!spec(i)?.sample,get state(){return valid()?state:null}});
  G.Q27Fight=Object.freeze({
    spec(i=0){return ours(active)?spec(i):previous.spec(i)},
    act(k){return ours(active)?act(k):previous.act(k)},
    support(i){return ours(i)?support(i):previous.support(i)},
    reset(){reset();previous.reset()},
    get state(){return ours(active)?G.QEpicFight.state:previous.state}
  });

  const id=k=>D.getElementById(k),button=D.createElement('button');
  const css=D.createElement('style');
  css.textContent=`
    #app #viewport #u4 #q4skills #epicUlt[hidden]{display:none!important}
    #app #viewport #u4 #q4skills #epicUlt:not([hidden]){
      display:flex!important;position:absolute!important;top:0!important;left:auto!important;
      right:calc(100% + 8px)!important;height:100%!important;width:78px!important;
      min-width:0!important;max-width:78px!important;box-sizing:border-box!important;
      background:#1e1a1af5!important;color:#ffe096!important;
      border:1px solid #bc935a!important;box-shadow:inset 0 0 0 3px #382824;
      flex-direction:column;justify-content:center;align-items:center;gap:2px;
      padding:2px!important;line-height:1!important;pointer-events:auto;touch-action:none;cursor:pointer;
      font:15px/1 DeMoc16,sans-serif!important;
    }
    #epicUlt svg{height:25px;max-width:36px;pointer-events:none}
    #epicUlt:disabled{filter:saturate(.35);opacity:.77}
    body.u4touch #app #viewport #u4 #q4skills #epicUlt:not([hidden]){
      top:auto!important;right:152px!important;bottom:128px!important;
      width:50px!important;height:56px!important;border-radius:14px!important;
      font-size:13px!important;
    }
  `;
  D.head.appendChild(css);
  button.id='epicUlt';button.type='button';button.hidden=true;
  button.setAttribute('aria-keyshortcuts','L');
  button.innerHTML='<svg viewBox="0 0 36 32" aria-hidden="true"><path fill="#68ede6" d="M20 1 22 11 35 9 25 19 29 29 17 23 6 31 9 19 1 13 13 11Z"/><path fill="#ffde73" d="M19 8 20 15 28 14 21 18 23 23 17 20 12 24 14 17 8 15 16 15Z"/></svg><div></div>';
  let pressed=false;
  button.addEventListener('pointerdown',e=>{
    if(e.button!==0||button.disabled||!live())return;
    e.stopPropagation();e.preventDefault();pressed=true;act('l');
  });
  button.addEventListener('pointercancel',()=>{pressed=false});
  button.onclick=e=>{
    e.stopPropagation();e.preventDefault();
    const duplicate=pressed&&e.detail!==0;pressed=false;
    if(!duplicate)act('l')
  };
  id('q4skills')?.appendChild(button);
  G.addEventListener('keydown',e=>{
    if(!live()||e.metaKey||e.altKey||e.ctrlKey||e.isComposing||e.key?.toLowerCase()!=='l')return;
    if(D.hidden||U4.expanded||G.Q444StreetHub?.active||e.target?.closest?.('input,textarea,select,[contenteditable],dialog[open]'))return;
    e.preventDefault();e.stopImmediatePropagation();
    if(!e.repeat)act('l');
  },true);
  const basics={uni:'Bài Tarot',an:'Kiếm cắt',slime:'Đấm phồng',spirit:'Tia tâm linh'};
  const special=()=>pair(active)?'Director’s Cut':over>0?'Đảo trọng lực':'Mưa sao băng';
  const transformName=()=>over>0?(pair(active)?'Gọi U Nhi':'Nhập xác'):(pair(active)?'Gọi An':'Thoát xác');
  function setText(el,value){if(el && el.textContent!==value)el.textContent=value}
  function hud(){
    const show=!!live();
    if(button.hidden===show)button.hidden=!show;
    if(!show)return;
    const s=valid()?state:null,cd=s?.ultCD||0, energy=party[active].energy;
    const title=special()+' · L · 32 EN · '+(training()?4:ULT_TIME)+' giây';
    if(button.title!==title){button.title=title;button.setAttribute('aria-label',title)}
    const off=energy<ULT_COST||max(cd,s?.lock||0,player.dash||0)>edge;
    if(button.disabled!==off)button.disabled=off;
    setText(button.lastChild,cd>0?Math.ceil(cd)+'s':energy<ULT_COST?'32 EN':U4.touch?'L':'L · Tuyệt');
    const b=id('u4over'),q=transformName(),p=id('transform');
    if(b && b.getAttribute('aria-label')!==q)b.setAttribute('aria-label',q);
    if(ready()||over>0){
      setText(b?.querySelector('small'),over>0?q+' '+Math.ceil(over):q);
      setText(p,'Q · '+q);
    }
    setText(id('u4attack')?.querySelector('small'),basics[forms()]);
  }
  updateHUD=function(){const result=renderUI.apply(this,arguments);hud();return result};
  u4SkillInfo=function(key){
    if(!ours(active))return info0.apply(this,arguments);
    const f=forms(),he=pair(active)?'XUÂNVỀ':'Tâm Linh';
    if(key==='attack')return {he,name:basics[f],rows:[
      'Mỗi đòn 5 EN. Giữ J để đánh liên tục.',
      {uni:'Thứ tự bài J · + hồi máu, ◆ tăng sát thương dưới 38% máu, Ⅱ làm choáng. Kiếm An cũng chuyển lá.',an:'Mỗi nhát kiếm của An chuyển một lá bài. Khung phim I chỉ điểm trở về.',slime:'Cánh tay thạch giãn dài, đấm xuyên nhóm địch sát nhau.',spirit:'Tia tâm linh xuyên các mục tiêu trên đường bắn.'}[f],
      'L · '+special()+' · 32 EN.'
    ]};
    if(key==='over')return {he,name:transformName(),rows:[
      'Đầy lực và đánh trúng 4 lần. Nhấn Q lần nữa để trở về sớm.',
      pair(active)?'An vào sân 9 giây. U áp sát và chém, I trở về vị trí cũ.':'Ngoài hành tinh trong 9 giây. U bắn xuyên, I hút và nổ, L nhấc quái rồi quật xuống.',
      'L · '+special()+' · 32 EN.'
    ]};
    return info0.apply(this,arguments);
  };

  // Draw once on the same projected plane as the cast, even when an endpoint
  // leaves a narrow viewport. The renderer only sees active-scene effects.
  const tarot=new Set(['moon','thread','spread','tower','card']);
  const jelly=new Set(['meteor','punch','wave','howl','beam']);
  function paint(){
    if(!scene?.fx.length||scene.actor!==player||scene.room!==Q4.R||scene.contract!==ldContract)return;
    const quiet=reduced(),g=ctx;
    for(const f of scene.fx){
      // The slime arm belongs to the live body, not the original cast marker.
      // Do not attach to another character after a form/party switch.
      const attached=f.kind==='punch'&&active===9&&forms()==='slime';
      const root=attached?pos(player):f;
      const [x,y]=pr(root.x,root.y,root.z||0),[u,v]=f.end?pr(f.end.x,f.end.y,f.end.z||0):[x,y];
      if(max(x,u)<-255||min(x,u)>VW+255||max(y,v)<-200||min(y,v)>VH+440)continue;
      const p=cap(f.age/f.life);
      const render=f.kind==='gravity'?G.QGravityFX:tarot.has(f.kind)?G.QTarotFX:jelly.has(f.kind)?G.QGelFX:G.QFilmFX;
      g.save();
      try{
        g.lineJoin='round';g.lineCap='round';
        if(f.kind!=='card')g.globalAlpha*=cap((1-p)/.15);
        render(g,f,x,y,u,v,p,(f.r||0)*IZOOM,quiet);
      }finally{g.restore()}
    }
  }
})();
