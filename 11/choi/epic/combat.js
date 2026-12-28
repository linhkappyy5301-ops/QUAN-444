// QUẬN 444 • An & Uni, Giấc Mơ Có Thật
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
  const training = () => !!(G.Q59Tap?.active || G.Q18Practice?.active);
  const reduced = () => !!G.Q4J?.state?.reduce;
  const contract = () => live() && ldAccepted && !ldRewarded && ldContract && !Q4.spec?.practice &&
    !training() && !G.Q76Beat?.training && !G.Q80Training?.active && !G.Q444StreetHub?.active;
  const choice = j => contract() ? G.Q78Phong?.choice?.(active,j) : -1;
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
      fork('Lõi sao','Dạng Tâm Linh gây thêm 30% sát thương.','Thiên thạch','Mưa sao băng mạnh thêm 40%.')
    ];
  }
  let state=null, scene=null;
  const valid=()=>state && state.id===active && scene?.actor===player && scene?.room===Q4.R &&
    scene.contract===ldContract && state.member===party[active];
  function reset(){state=scene=null}
  function ensure(){
    if (!scene || scene.actor!==player || scene.room!==Q4.R || scene.contract!==ldContract)
      scene={actor:player,room:Q4.R,contract:ldContract,fx:[],events:[]};
    if (!valid() && ours(active)) {
      state={id:active,member:party[active],t:0,action:'',start:0,span:0,ultCD:0,shiftCD:0,
        draws:0,history:[],lock:0,get form(){return forms()},
        get progress(){return this.span?cap((this.t-this.start)/this.span):0}};
    }
    return state;
  }
  function after(seconds,run,owner=active){
    scene.events.push({left:seconds,owner,run});
  }
  function effect(kind,o,life,tone,extra={}){
    if(scene.fx.length>=48) scene.fx.shift();
    scene.fx.push({kind,...pos(o),life,age:0,tone,...extra});
  }
  function pose(key,duration,lock=0){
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
    const own=key!=='aid',before=e.hp;
    if (own && contract()){
      if(choice(0)===1 && (dist(player,e)<140)===pair(active))n*=1.24;
      if(choice(3)===0){
        if(pair(active) && e.marked>0)n*=1.30;
        if(active===9 && before/(e.max||e.maxhp||before)<.4)n*=1.32;
      }
      if(choice(4)===0 && over>0)n*=1.30;
      if(choice(4)===1 && key==='l')n*=1.40;
    }
    if (e===boss) hitBoss(n,own);
    else hitEnemy(e,n,own,{vx:e.x-source.x,vy:e.y-source.y});
    if(e.hp>=before)return false;
    if(stun && !e.dead)e.stun=max(e.stun||0,stun*(heavy(e) ? 0.28 :1));
    if(own && (e.dead||e.hp<=0) && choice(3)===1){
      for(let i=0;i<2;i++)N.state.cool[i]=decay(N.state.cool[i],1);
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
  function beam(a,b,n,key,wide){
    const d=dist(a,b)||1, range=wide?545:d, end=pos(b);
    if(wide)for (let f=d+10;f<=range;f+=10) {
      const x=a.x+(b.x-a.x)*f/d,y=a.y+(b.y-a.y)*f/d;
      if(!clearAt(x,y,2))break;
      end.x=x;end.y=y;
    }
    effect('beam',a,.26,violet,{end,wide});
    let landed=false;
    for(const e of near(a,range+32)){
      if(along(a,end,e,wide?35:23) && hit(e,n,key,wide ? 0.24 :.05,a))landed=true;
    }
    sfx(wide?560:442,.14,'sine');
    return landed;
  }
  function jab(held=false){
    const s=ensure(), f=s.form, c=party[active];
    if(atkCD>.001 || player.dash>0 || c.energy<5 || s.lock>0)return false;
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
      effect('card',a,delay,[gold,red,violet][draw],{end:b});
      sfx(745,.115,'sine');
      if(target)after(delay,()=>{
        if(!available(target)||!visible(a,target)||dist(target,b)>78)return;
        const death=draw===1 && target.hp/(target.max||target.maxhp||target.hp)<.38;
        if(hit(target,n*(death?1.72:1),'j',draw===2 ? 0.58 :0,a)){
          if(draw===0)restore(.018);
          if(choice(0)===0)recharge(3);
          effect('spark',target,.25,[gold,red,violet][draw]);
        }
      });
      return true;
    }
    let landed=false;
    if(f==='spirit')landed=beam(a,b,n*1.17,'j',false);
    else {
      const sword=f==='an';
      effect(sword?'slash':'punch',a,.29,sword?blue:mint,{end:b,face:player.face});
      for (const e of list){
        if(!along(a,b,e,sword?61:53))continue;
        if(hit(e,n*(sword?1.38:1.23),'j',sword ? 0.28 :.15))landed=true;
      }
      sfx(sword?312:117,.14);
    }
    if(landed&&choice(0)===0)recharge(3);
    return true;
  }
  function moon(target,n){
    const o=pos(target),enemies=near(o,133).slice(0,7);
    effect('moon',o,.85,red,{r:133});
    for(let j=0;j<enemies.length;j++){
      const e=enemies[j], other=enemies[(j+1)%enemies.length];
      e.marked=max(e.marked||0,3.5);
      hit(e,n*1.35,'u',1);
      if(e===other||heavy(e))continue;
      after(.3,()=>{
        if(!available(e)||!available(other)||!visible(e,other))return;
        effect('slash',e,.21,red,{end:pos(other),face:aim(e,other)});
        hit(other,n*.83,'u',.24,e);
      });
    }
    sfx(660,.3,'sine');
  }
  function jumpCut(n){
    player.inv=max(player.inv,.55);
    const used=new Set();
    for(const delay of [0,.14,.28])after(delay,()=>{
      const list=near(player,350),target=list.find(e=>!used.has(e))||list[0];
      if(!target)return;
      used.add(target);
      const a=pos(player),d=dist(a,target)||1, k=max(0,1-(heavy(target)?58:34)/d);
      const end={x:a.x+(target.x-a.x)*k,y:a.y+(target.y-a.y)*k};
      if(visible(a,end))stepTo(end);
      player.face=aim(player,target);
      effect('film',a,.28,blue,{end:pos(target)});
      hit(target,n*.89,'u',.28,a);
      sfx(358+used.size*88,.084);
    });
  }
  function retake(n){
    const a=pos(player),m=party[active];
    const b=state.history.find(p=>clearAt(p.x,p.y,16))||a;
    if(b.hp>m.hp)restore((b.hp-m.hp)/m.maxhp);
    stepTo(b);player.inv=max(player.inv,.65);
    effect('film',a,.52,blue,{end:pos(player)});
    for(const e of near(player,dist(a,b)+92))if(along(a,b,e,92))hit(e,n*1.86,'i',.7,a);
    ring(player.x,player.y,blue,92,.38);sfx(264,.31,'sine');
  }
  function shower(target,n,key){
    const count=key==='l'?5:key==='aid'?2:3, radius=key==='l'?150:110;
    const o=pos(target);
    for(let i=0;i<count;i++){
      const delay=i*.225;
      after(delay,()=>{
        const t=available(target)?target:o, a=pos(t), f=i?i%2?1:-1:0;
        a.x+=f*(22+6*i); a.y-=f*11;
        if(!clearAt(a.x,a.y,1)||!visible(t,a))Object.assign(a,pos(t));
        effect('meteor',a,.75,gold,{r:radius,tilt:.23+.14*(i%3)});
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
    if(N.state.cool[i]>.001 || player.dash>0 || s.lock>0)return false;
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
        if(!i)moon(target,n);
        else {
          effect('tower',o,.91,red,{r:147});
          after(.38,()=>{zone(o,147,n*2.78,'i',1.55,red);sfx(103,.25)});
        }
      }else if(f==='an'){
        if(!i)jumpCut(n);else retake(n);
      }else if(f==='slime'){
        if(!i)shower(target,n*.92,'u');
        else{
          shield=max(shield,2);
          effect('wave',origin,.57,mint,{r:185});
          for(const e of near(origin,185)){
            if(hit(e,n*1.96,'i',.65)&&!heavy(e)){
              const k=42/max(1,dist(origin,e));
              for(let j=0;j<5;j++)moveO(e,(e.x-origin.x)*k/5,(e.y-origin.y)*k/5,14);
            }
          }
          sfx(195,.26,'sine');
        }
      }else if(!i){
        for(const d of [0,.13,.26])after(d,()=>beam(origin,o,n*.88,'u',true));
      }else{
        effect('wave',o,.7,violet,{r:182,inward:true});
        for(const e of near(o,182))if(!heavy(e)){
          for(let j=0;j<10;j++)moveO(e,(o.x-e.x)*.11,(o.y-e.y)*.11,14);
        }
        after(.42,()=>{zone(o,182,n*2.55,'i',1.3,violet);sfx(224,.33)});
      }
    }
    if(choice(1)===1)recharge(6);
    if(!i && choice(2)===0)restore(.06);
    if(i && choice(2)===1)shield=max(shield,3);
    G.Q82Combat?.record(i,a);
    G.Q75?.action?.('skill',active);G.Q59Verbs?.refresh();
    return true;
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
    effect('wave',player,.52,pair(active)?blue:violet,{r:99});
    sfx(over?523:349,.24,'sine');
    G.Q59Verbs?.refresh();
    return true;
  }
  function ultimate(){
    const s=ensure(),c=party[active];
    if(s.ultCD>.001||s.lock>0||player.dash>0)return false;
    if(c.energy<ULT_COST){toast('Tuyệt chiêu cần 32 EN');return false}
    const target=near(player,530)[0];
    if(!target){toast('Chưa có địch trong tầm');return false}
    c.energy-=ULT_COST;s.ultCD=training()?4:ULT_TIME;
    pose('l',1.36,.65);
    player.face=aim(player,target);player.inv=max(player.inv,.62);
    const n=power();
    if(pair(active)){
      const a=pos(player),o=pos(target);
      effect('director',a,1.36,blue,{end:o,face:player.face,form:s.form});
      sfx(794,.14,'sine');
      after(.34,()=>sfx(194,.08,'square',.032));
      for(let i=0;i<3;i++)after(.57+.17*i,()=>{
        const center=available(target)?target:o;
        for(const e of near(center,154)){
          effect('slash',e,.24,blue,{end:pos(e),face:i===1?-1:1});
          hit(e,n*.86,'l',.45);
        }
        sfx(450+53*i,.086);
      });
      after(1.16,()=>{zone(available(target)?target:o,154,n*2.61,'l',.9,red);sfx(110,.33)});
    }else shower(target,n*1.12,'l');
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
    if(scene.fx.length)scene.fx=scene.fx.filter(f=>(f.age+=dt)<f.life);
    if(!scene.events.length)return;
    const q=scene,work=q.events;q.events=[];
    for(const ev of work){
      if(q!==scene||mode!=='play')break;
      if(ev.owner!==active||party[active]?.hp<=0)continue;
      ev.left-=dt;
      if(ev.left<=1e-6)ev.run();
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
    if(dashCD>0 || party[active].energy<18)return false;
    dash0.apply(this,arguments);
    if(dashCD<=0)return false;
    pose('k',.2);
    if(state.form==='an'){
      for(const e of near(player,121))e.stun=max(e.stun||0,heavy(e) ? 0.09 :.31);
      effect('wave',player,.33,blue,{r:121});
    }
    return true;
  };
  hurt=function(n){
    if(n>0&&ours(active)&&choice(1)===0)arguments[0]=n*.84;
    return hurt0.apply(this,arguments);
  };
  update=function(dt){
    if(mode==='play'){
      step(dt);
      if(mode!=='play')return;
    }
    const result=run.apply(this,arguments);
    if(ours(active)||!button.hidden)hud();
    return result;
  };
  // Q444Next uses private closures that dispatch to Q27Fight for all guests.
  G.QEpicFight=Object.freeze({spec,act,book,reset,support,get state(){return valid()?state:null}});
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
  button.onclick=e=>{e.stopPropagation();e.preventDefault();act('l')};
  id('q4skills')?.appendChild(button);
  G.addEventListener('keydown',e=>{
    if(!live()||e.metaKey||e.altKey||e.ctrlKey||e.isComposing||e.key?.toLowerCase()!=='l')return;
    if(D.hidden||U4.expanded||G.Q444StreetHub?.active||e.target?.closest?.('input,textarea,select,[contenteditable],dialog[open]'))return;
    e.preventDefault();e.stopImmediatePropagation();
    if(!e.repeat)act('l');
  },true);
  const basics={uni:'Bài Tarot',an:'Kiếm cắt',slime:'Đấm phồng',spirit:'Tia tâm linh'};
  const special=()=>pair(active)?'Director’s Cut':'Mưa sao băng';
  const transformName=()=>over>0?(pair(active)?'Gọi Uni':'Nhập xác'):(pair(active)?'Gọi An':'Thoát xác');
  function setText(el,value){if(el && el.textContent!==value)el.textContent=value}
  function hud(){
    const show=!!live();
    if(button.hidden===show)button.hidden=!show;
    if(!show)return;
    const s=valid()?state:null,cd=s?.ultCD||0, energy=party[active].energy;
    const title=special()+' · L · 32 EN · '+(training()?4:ULT_TIME)+' giây';
    if(button.title!==title){button.title=title;button.setAttribute('aria-label',title)}
    const off=!!(cd>0||energy<ULT_COST||s?.lock>0||player.dash>0);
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
      {uni:'Đổi lượt giữa hồi máu, kết liễu mục tiêu yếu và trói chân.',an:'Kiếm cắt ngắt đòn. Né để làm chậm kẻ địch gần.',slime:'Cánh tay thạch giãn dài, đấm xuyên nhóm địch sát nhau.',spirit:'Tia tâm linh xuyên các mục tiêu trên đường bắn.'}[f],
      'L · '+special()+' · 32 EN.'
    ]};
    if(key==='over')return {he,name:transformName(),rows:[
      'Đầy lực và đánh trúng 4 lần. Nhấn Q lần nữa để trở về sớm.',
      pair(active)?'An vào sân 9 giây. U áp sát và chém, I trở về vị trí cũ.':'Dạng Tâm Linh trong 9 giây. U bắn xuyên hàng, I hút và nổ.',
      'L · '+special()+' · 32 EN.'
    ]};
    return info0.apply(this,arguments);
  };

  // World-space FX are projected each draw so the camera may move mid-cast.
  const g=ctx;
  function line(x,y,u,v,col,w=2){
    g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.strokeStyle=col;g.lineWidth=w;g.stroke();
  }
  function oval(x,y,r,h,col,w=2,fill){
    g.beginPath();g.ellipse(x,y,r,h,0,0,tau);
    if(fill){g.fillStyle=fill;g.fill()}
    if(col){g.strokeStyle=col;g.lineWidth=w;g.stroke()}
  }
  function star(x,y,r,col,points=4){
    g.beginPath();
    for(let i=0;i<=points*2;i++){
      const z=i*PI/points-PI/2,l=(i%2 ? 0.36 :1)*r;
      if(i===0)g.moveTo(x,y-r);else g.lineTo(x+cos(z)*l,y+sin(z)*l);
    }
    g.fillStyle=col;g.fill();
  }
  function tarot(x,y,scale,turn){
    g.save();g.translate(x,y);g.rotate(turn);g.scale(scale,scale);
    g.fillStyle='#8f261f';g.fillRect(-11,-17,22,34);
    g.strokeStyle=ink;g.lineWidth=3;g.strokeRect(-11,-17,22,34);
    g.strokeStyle=gold;g.lineWidth=1.4;g.strokeRect(-10,-16,20,32);
    oval(0,0,7,7,gold,.85);star(0,0,10,pearl);g.restore();
  }
  function ribbon(x,y,u,v,p,film){
    const d=hypot(u-x,v-y);
    g.save();g.translate(x,y);g.rotate(Math.atan2(v-y,u-x));
    if(film){
      g.fillStyle='#11476b9c';g.fillRect(0,-9,d,18);
      line(0,-9,d,-9,blue);line(0,9,d,9,blue);
      for(let n=-16+16*p;n<d;n+=16){
        line(n,-9,n,9,blue,.9);
        g.fillStyle=pearl;g.fillRect(n+5,-8,5,2);g.fillRect(n+5,6,5,2);
      }
    }else{
      line(0,0,d,0,'#7439dced',12);line(0,0,d,0,violet,7);line(0,0,d,0,pearl,2.4);
      for(let i=0;i<3;i++)oval(d*(i+p)/3,0,5,13+6*i,mint,2);
    }
    g.restore();
  }
  function paint(f){
    const [x,y]=pr(f.x,f.y,f.z||0),[u,v]=f.end?pr(f.end.x,f.end.y,f.end.z||0):[x,y];
    const p=cap(f.age/f.life),r=f.r*IZOOM,col=f.tone,quiet=reduced();
    g.save();g.lineJoin='round';g.lineCap='round';
    g.globalAlpha*=cap((1-p)*3);
    if(f.kind==='meteor'||f.kind==='tower'){
      const meteor=f.kind==='meteor',a=f.age/(meteor ? 0.42 :.38),h=cap(1-a*a)*(quiet?104:305);
      oval(x,y,r*cap(a),r*ID*cap(a),col,2,'#da662c20');
      if(a<1){
        if(meteor){
          const X=x+h*f.tilt,Y=y-h;
          if(!quiet){
            for(const [w,c,m] of [[30,ink,110],[26,mint,110],[17,gold,82],[9,pearl,50]]){
              g.fillStyle=c;g.beginPath();g.moveTo(X-w/2,Y);g.lineTo(X+f.tilt*m,Y-m);
              g.lineTo(X+w/2,Y);g.fill();
            }
          }
          star(X,Y,24,ink,5);star(X,Y,19,gold,5);star(X,Y,10,pearl,5);
        }else{
          tarot(x,y-h-52,2.25,0);
          g.fillStyle=pearl;
          g.fillRect(x-8,y-h-66,16,29);
          for(let j=-1;j<=1;j++)g.fillRect(x-2+j*6,y-h-71,4,6);
          g.fillStyle=ink;g.fillRect(x-2,y-h-55,4,6);
        }
      }else{
        const k=cap((a-1)*1.6);
        star(x,y-12,52*(1-k),gold,9);star(x,y-12,32*(1-k),pearl,8);
        if(!quiet)for(let i=0;i<11;i++){
          const a=tau*i/11;
          star(x+cos(a)*k*115,y+sin(a)*k*42-sin(k*PI)*(33+27*(i%3)),4,i%2?mint:pearl);
        }
      }
    }else if(f.kind==='moon'||f.kind==='wave'){
      const radius=max(1,r*(f.inward?1-p:1-(1-p)**3));
      oval(x,y,radius,radius*ID,col,2.5,col+'15');
      const cards=f.kind==='moon';
      for(let i=0;i<(cards?5:9);i++){
        const a=tau*(i/(cards?5:9)+(quiet?0:p*.19));
        const dx=x+radius*cos(a),dy=y+radius*sin(a)*ID;
        if(cards)tarot(dx,dy-18,.72,a);
        else oval(dx,dy-14*p,4+2*sin(i),4+2*sin(i),i%2?mint:violet,1.3);
      }
      if(cards){
        oval(x,y-67,16,16,gold,1,pearl);
        oval(x+6,y-71,14,14,null,1,'#461b35');
      }
    }else if(f.kind==='beam'||f.kind==='film'){
      ribbon(x,y-38,u,v-31,p,f.kind==='film');
    }else if(f.kind==='card'){
      tarot(x+(u-x)*p,y-39+(v-y+10)*p-19*sin(PI*p),.65,.48+PI*p);
    }else if(f.kind==='director'){
      const a=f.age,h=cap((a-.34)/.24),dir=f.face;
      if(a<.64)tarot(x+dir*37,y-45,2.8*sin(PI*a/.66),.14*dir);
      if(a>.26&&a<1.13){
        ribbon(x,y-51,u,v-31,p,true);
        const X=x+(u-x)*h-29*dir*h,Y=y+(v-y)*h-55*sin(PI*h);
        G.QEpicDraw?.(g,'an',a<.34?0:a<.39?1:a<.51?3:a<.91?4:5,X,Y,dir,91);
      }
      if(f.form==='an')G.QEpicDraw?.(g,'uni',a<.3?2:4,x-dir*58,y,dir,81);
      if(a>.91){
        const q=cap((a-1.16)/.2);
        if(!q)tarot(u,v-36,2.3*cap((a-.91)/.14),-.10);
        else for(const d of [-1,1]) {
          g.save();g.translate(u+d*q*50,v-36-q*37);g.rotate(d*q);
          g.beginPath();g.rect(d>0?0:-28,-45,28,90);g.clip();
          tarot(0,0,2.3,0);g.restore();
        }
      }
    }else if(f.kind==='slash'){
      const size=34+24*p;
      if(hypot(x-u,y-v)>75)line(x,y-27,u,v-28,col,2.4);
      line(u-size,v-29+size*f.face*.69,u+size,v-29-size*f.face*.69,col,6);
      line(u-size,v-29+size*f.face*.69,u+size,v-29-size*f.face*.69,pearl,2);
      star(u,v-30,14,pearl);
    }else if(f.kind==='punch'){
      const a=quiet?1:cap(sin(PI*p)*1.25),X=x+(u-x)*a,Y=y-32+(v-y)*a;
      line(x,y-32,X,Y,ink,18);line(x,y-32,X,Y,mint,14);
      oval(X,Y,29,22,ink,2,'#00b997');
      oval(X+6,Y-4,18,14,mint,2);oval(X-7,Y-9,7,3,null,0,pearl);
    }else star(x,y-28,16*(1-p),col);
    g.restore();
  }
  const oldQueue=G.h77queue;
  G.h77queue=function(add){
    oldQueue?.apply(this,arguments);
    if (!scene || scene.actor!==player || mode!=='play')return;
    for(const f of scene.fx){
      const at=f.end||f;
      add(at.x-IY*20,at.y+IX*20,()=>paint(f));
    }
  };
})();
