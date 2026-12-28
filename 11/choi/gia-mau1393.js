// Đối soát HP của đội trưởng trong kèo săn. Không lưu vào hồ sơ.
(()=>{
 'use strict';
 const G=globalThis,D=document;
 if(G.Q1393HP)return;
 const amount=x=>String(Math.round(x*10)/10).replace('.',',');
 const css=D.createElement('style');
 css.textContent=`
 #hpLive1393,#hpSummary1393{display:flex;align-items:baseline;flex-wrap:wrap;color:#fff1d4;gap:2px 10px;letter-spacing:0;font:600 13px/1.28 var(--face,system-ui);font-variant-numeric:tabular-nums}
 #hpLive1393{pointer-events:none;position:absolute;z-index:8;max-width:calc(100% - 16px);box-sizing:border-box;background:rgba(24,19,15,.94);border-left:3px solid #ca693f;padding:3px 7px;box-shadow:0 1px #846142}
 #hpLive1393[hidden]{display:none!important}
 #hpSummary1393{margin:3px 0 0;border-top:1px dashed #876039;padding-top:4px}
 :is(#hpLive1393,#hpSummary1393)>div{white-space:nowrap;line-height:1.24}
 :is(#hpLive1393,#hpSummary1393)>.hit{color:#ff998a}
 :is(#hpLive1393,#hpSummary1393)>.fee{color:#ffd17e}
 :is(#hpLive1393,#hpSummary1393)>.heal{color:#91e7c4}
 :is(#hpLive1393,#hpSummary1393)>.other{color:#e4c0fe}
 #hpSummary1393>.keys{color:#f4d6a3}
 /* The portrait HUD stacks quest, rhythm and room modifiers below HP. */
 body.u4portrait #hpLive1393{top:calc(var(--hh-top,6px) + 160px)!important}
 body.u4portrait.b4boss #hpLive1393{top:calc(var(--hh-top,6px) + 183px)!important}
 @media(max-width:650px),(max-height:490px){#hpLive1393{gap:2px 7px;padding:2px 5px;font-size:12px}}
 `;
 D.head.append(css);
 const live=D.createElement('div');
 live.id='hpLive1393';live.hidden=true;
 live.setAttribute('aria-label','Máu của đội trưởng');
 const viewport=D.getElementById('viewport');
 viewport.append(live);
 let state=null,last=null,stamp='',position=true;
 function begin(contract){
  live.hidden=true;stamp='';position=true;state=last=null;
  if(!contract||contract.practice||contract.arena999||contract.gate22||
     Q4.spec?.practice||G.Q59Tap?.active||G.Q80Training?.active||G.Q18Practice?.active)return;
  const lead=party[active];
  if(!lead||!Number.isFinite(lead.hp))return;
  state={contract,lead,start:lead.hp,hp:lead.hp,hit:0,heal:0,other:0,paid:{Q:0,U:0,I:0},cost:0};
 }
 // Apply the actual change after armour, shields, overkill and healing caps.
 // Older talents and perks can change HP between events. Reconcile those gaps
 // separately, so a map toll never becomes a hit or a transformation fee.
 function sync(s,value,kind){
  const delta=value-s.hp;
  if(!delta||!Number.isFinite(delta))return;
  s.hp=value;
  if(delta>0)s.heal+=delta;
  else if(kind==='hit')s.hit-=delta;
  else if(kind==='Q'||kind==='U'||kind==='I'){s.paid[kind]-=delta;s.cost-=delta}
  else s.other-=delta;
 }
 function record(lead,before,kind){
  const s=state;
  if(s&&lead===s.lead&&s.contract===ldContract){
   sync(s,before);sync(s,lead.hp,kind)
  }
 }
 function read(){
  const s=state;
  if(!s)return last;
  sync(s,s.lead.hp);
  const {start,hp,hit,heal,other,paid,cost}=s;
  return Object.freeze({start,hp,hit,heal,other,cost,paid:Object.freeze({...paid})});
 }
 function row(node,s,end){
  node.replaceChildren();
  function add(kind,label){
   const el=D.createElement('div');el.className=kind;el.textContent=label;node.append(el)
  }
  if(end)add('base','HP '+amount(s.start)+' → '+amount(s.hp));
  add('hit','Trúng đòn '+(s.hit?'−':'')+amount(s.hit));
  if(s.cost)add('fee','Đổi máu −'+amount(s.cost));
  add('heal','Hồi +'+amount(s.heal));
  if(s.other)add('other','Khác −'+amount(s.other));
  if(end&&s.cost&&!U4.touch){
   add('keys',Object.entries(s.paid).filter(([,n])=>n>0).map(([k,n])=>k+' −'+amount(n)).join(' · '));
  }
 }
 function paint(){
  const s=state;
  if(!s)return;
  if(!ldAccepted||s.contract!==ldContract||s.lead!==party[active]){
   live.hidden=true;state=null;return;
  }
  sync(s,s.lead.hp);
  if(mode!=='play'||U4.expanded||!(s.cost||s.hit||s.other)){live.hidden=true;return}
  // Keep the strip below the active HP bar, outside its native clipping mask.
  if(position||live.hidden){
   const bar=D.querySelector(U4.touch?'#u4stat':'#hud #party .member')?.getBoundingClientRect();
   if(!bar?.width){live.hidden=true;return}
   const parent=viewport.getBoundingClientRect();
   live.style.left=Math.max(4,Math.round(bar.left-parent.left))+'px';
   live.style.top=Math.round(bar.bottom-parent.top+4)+'px';
   position=false;
  }
  const key=[s.hit,s.cost,s.heal,s.other].map(amount).join('/');
  if(key!==stamp){row(live,s,false);stamp=key}
  live.hidden=false;
 }
 G.addEventListener('resize',()=>{position=true});
 const hud=updateHUD;
 updateHUD=function(){
  const r=hud.apply(this,arguments);
  if(state)paint();
  return r;
 };
 const visible=ui;
 ui=function(v){
  if(!v)live.hidden=true;
  return visible.apply(this,arguments)
 };
 const complete=ldComplete;
 ldComplete=function(){
  const s=state,start=LD.completed;
  const result=complete.apply(this,arguments);
  if(s&&s.contract===ldContract&&ldRewarded){
   state=s;last=read();state=null;live.hidden=true;
   if(LD.completed>start){
    const box=D.querySelector('#dialog .a5gradeR');
    if(box&&!box.querySelector('#hpSummary1393')){
     const summary=D.createElement('div');summary.id='hpSummary1393';
     row(summary,last,true);box.append(summary);
    }
   }
  }
  return result;
 };
 G.Q1393HP=Object.freeze({begin,record,read});
})();
