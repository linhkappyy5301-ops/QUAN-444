const real=globalThis;let current=null;export function enter(done){if(current||typeof done!=='function'||!real.QBike99?.owned())return false;const shell=document.createElement('dialog');shell.id='shipperReview444';shell.style.cssText='position:fixed;inset:0;width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#141611';const pane=document.createElement('div');shell.append(pane);const root=pane.attachShadow({mode:'open'});root.innerHTML="<style>\n@font-face{font-family:Ink;src:url(shipper-review444/sairacondensed700.ttf)}\n@font-face{font-family:Body;src:url(shipper-review444/sairasemicondensed500.ttf)}\n*{box-sizing:border-box;touch-action:manipulation}\n:host{margin:0;background:#141611;color:#ffe6b4;font:18px/1.28 Body,sans-serif;overflow:hidden;user-select:none}\ncanvas{position:absolute;width:100%;height:100%;touch-action:none}\nheader,footer,aside{position:absolute;display:flex;align-items:center;gap:8px;padding:10px 3vw;width:100%;background:#101910ee}\nheader{top:0;border-bottom:2px solid #ad7543}\nheader strong{margin-right:auto;font:24px Ink;color:#ffa059}\nfooter{bottom:0;justify-content:center;border-top:2px solid #995936}\naside{top:59px;background:none;pointer-events:none;align-items:start;flex-wrap:wrap}\naside span{background:#112019ef;border-left:3px solid #ec9056;padding:6px 10px;font-size:16px}\nbutton{font:20px/1.1 Ink,sans-serif;cursor:pointer;color:#ffe5ad;background:#28392d;border:1px solid #b48a56;padding:10px 16px;min-height:44px;box-shadow:0 3px #130f0a}\nbutton:active{transform:translateY(2px)}\nbutton:hover{border-color:#ffdf91}\nbutton.active{background:#f99757;color:#23150f;border-color:#ffd99d}\nbutton:disabled{opacity:.47;cursor:default}\nsection{position:absolute;right:5%;top:53%;transform:translateY(-50%);width:min(425px,92%);max-height:80%;overflow:auto;background:linear-gradient(135deg,#ffedbc,#d4ab77);color:#261e18;padding:20px 24px;box-shadow:0 12px 48px #100900ab;outline:1px solid #674528;outline-offset:-6px}\nsection:empty,footer:empty{display:none}\nh1,h2,b{font-family:Ink;margin:0;line-height:1.05}\nh1{font-size:clamp(38px,5vw,64px)}\nh2{font-size:32px}\nsmall{color:#813818;font:18px Ink;letter-spacing:1px}\np{margin:10px 0}\nsection button{margin:4px 4px 4px 0}\n.row{display:flex;align-items:center;justify-content:space-between;width:100%;text-align:left}\n.row em{font:16px Body}\n.walk{font-size:26px;min-width:72px;touch-action:none}\n#hint{position:absolute;bottom:85px;left:50%;transform:translateX(-50%);max-width:97%;width:max-content;text-align:center;padding:6px 10px;background:#181811df;border-bottom:2px solid #db8d55;pointer-events:none}\n#hint:empty{display:none}\n@media(max-width:650px){\n :host{font-size:16px}section{top:auto;bottom:3%;right:4%;transform:none;padding:15px 17px}\n header strong{font-size:19px}header{gap:5px;padding:8px;font-size:15px}\n aside{top:44px;gap:3px;padding:5px}aside span{font-size:14px;padding:4px}\n footer{gap:4px;padding:9px 4px}button{padding:8px;font-size:18px}.walk{min-width:49px}\n}\n@media(max-height:530px){header{padding:3px 12px;font-size:15px}header strong{font-size:19px}aside{top:34px;padding:3px 10px}aside span{font-size:14px;padding:2px 6px}\nsection{padding:12px 16px;max-height:87%;top:55%;width:min(405px,75%)}section button{padding:5px 10px;min-height:39px;font-size:17px}p{margin:4px 0}footer{padding:4px}#hint{bottom:60px;font-size:15px}}\n\nheader,footer,aside{padding:6px 2vw}header,footer{background:linear-gradient(#0d120edb,#0b100c99);border:none}\naside{top:42px}aside span{padding:3px 9px;font-size:15px;background:#0b1512c9}\n.walk{min-width:48px;font-size:21px}\n#hint{bottom:62px;padding:3px 10px;font-size:16px}\nsection{top:auto;bottom:4%;transform:none;right:3%;padding:15px 18px;width:min(380px,93%);background:linear-gradient(125deg,#f1daa8f7,#c69d69f7);box-shadow:0 4px 18px #10090077}\nsection button{padding:6px 12px;min-height:40px;font-size:18px}\nh1{font-size:46px} h2{font-size:25px}p{margin:6px 0}\n@media(max-height:530px){section{max-height:83%;padding:10px 14px;width:345px}section p{font-size:15px;margin:3px 0}section button{min-height:36px;margin:2px 4px 2px 0}header{padding:3px 12px}aside{top:29px}#hint{bottom:55px;font-size:14px}footer{padding:4px}h2{font-size:22px}}\n@media(max-width:650px){.walk{min-width:39px;padding:4px}footer{gap:3px}footer button{font-size:16px;padding:6px}aside{top:40px}#hint{bottom:70px}section{max-height:72%}}\n\n:host{position:fixed;inset:0;width:100%;height:100%;display:block}#cityReturn{position:absolute;right:10px;top:76px;z-index:3;min-height:34px;padding:6px 10px;font-size:15px} @media(max-height:480px){#cityReturn{top:54px}}</style>\n<canvas></canvas><header></header><aside></aside><footer></footer><div id=\"hint\"></div><section></section>\n<button id=\"cityReturn\">V\u1ec1 ph\u1ed1</button>";document.body.append(shell);shell.showModal();const controller=new AbortController(),signal=controller.signal;const privateG={matchMedia:real.matchMedia.bind(real)};const globalThis=privateG,window=privateG;let closed=false;const finish=()=>{if(closed)return;closed=true;controller.abort();shell.close();shell.remove();current=null;done()};current={shell,finish};shell.addEventListener('cancel',e=>{e.preventDefault();if(!busy)finish()});root.querySelector('#cityReturn').onclick=()=>{if(!busy){stop();if(!busy)finish();else{const timer=setInterval(()=>{if(!busy){clearInterval(timer);finish()}},30)}}};
const shipUI444=document.createElement('style');shipUI444.textContent=`/* SHIPPER 444 • dispatch log. Actual street remains the full-bleed scene. */
@font-face{font-family:QBrush;src:url(DeMoc16.woff2) format("woff2");font-display:swap}
@font-face{font-family:QCopy;src:url(VietMoc16.woff2) format("woff2");font-display:swap}
:host{--paper:#f4dbad;--live:#c4e48e;--rust:#a8402a;--dark:#101711;--rule:#917655;display:block;position:fixed;inset:0;font:16px/1.27 QCopy,Body,Arial;color:var(--paper);background:var(--dark)}
header,footer,aside,section{position:absolute;box-sizing:border-box}
header{height:58px;top:0;left:0;right:0;display:grid;grid-template-columns:minmax(110px,1fr) auto;gap:4px;align-items:center;padding:7px 94px 7px 14px;background:linear-gradient(180deg,#151a14f7 0 70%,#151a14d9);border-bottom:1px solid #94774e}
header strong{margin:0;color:#ecc891;font:700 clamp(18px,4.5vw,27px)/1 var(--ink444-display,serif);white-space:nowrap}
header strong small{display:block;color:#bdcb9b;font:600 10px/1 QCopy,Arial;letter-spacing:2px;margin-top:3px}
header .shiftMeta{display:grid;font:650 clamp(12px,3vw,16px)/1.12 QCopy,Arial;text-align:right;white-space:nowrap}
header .shiftMeta b{font:inherit;color:#dcf59b}
#cityReturn{z-index:3;top:7px;right:10px;min-height:44px;min-width:68px;padding:4px 5px;font-size:13px;border:0;border-bottom:2px solid #9d8055;background:#27271b}
aside{top:59px;left:0;right:auto;max-width:min(96vw,680px);justify-content:flex-start;gap:4px;padding:6px 12px;background:transparent}
aside span{font:600 13px/1.18 QCopy,Arial;background:#111c15dc;color:#e8d8b8;padding:5px 7px 5px 9px;border:0;border-left:3px solid #ad8357}
aside span[data-state=bag]{border-color:#aad375;color:#e0efb0}
aside span[data-state=done]{border-color:#708060;color:#b7c3a7;background:#17261ad2}
button{font:700 15px/1.15 QCopy,Arial;color:#f7e2bf;min-height:44px;box-shadow:none;border:0;border-bottom:2px solid #897252;border-radius:0;padding:6px 12px;background:#222d20e8;transition:filter .12s}
button:enabled:active{transform:none;filter:brightness(1.32)}
button:focus-visible{outline:2px solid #d9ef9e;outline-offset:-3px}
button.active{background:linear-gradient(125deg,#8d3826,#5b221a);color:#ffe9bd;border-bottom-color:#d48a51}
section:not(:empty){top:auto;bottom:14px;right:14px;width:min(430px,96vw);max-height:calc(100% - 78px);overflow:auto;transform:none;padding:12px 15px 13px;background:linear-gradient(115deg,#231d15f8,#17261cf5),url(assets/lab-paper444.webp) repeat;color:var(--paper);border:1px solid #ab8a57;border-top:5px solid #983c25;outline:1px solid #20180e;outline-offset:3px;box-shadow:0 10px 35px #000b;scrollbar-color:#94774e #141710}
section::before{content:'HỒ SƠ GIAO NHẬN';display:block;color:#aabd8b;font:700 10px/1.1 QCopy,Arial;letter-spacing:2px;border-bottom:1px dashed #867247;padding-bottom:7px;margin-bottom:8px}
section[data-stage=home]::after{content:'';display:block;position:absolute;right:10px;bottom:47px;width:80px;height:105px;background:url(shipper-review444/co-tu.webp) center bottom/contain no-repeat;pointer-events:none;filter:drop-shadow(3px 3px #0c0b08);opacity:.95}
section[data-stage=home]>p{max-width:calc(100% - 80px)}
section small{font:700 12px/1.2 QCopy,Arial;color:#caac7b;letter-spacing:.07em}
section h1{font:700 clamp(31px,6.7vw,49px)/1.1 var(--ink444-display,serif);color:#f2d39f;margin:3px 0 6px}
section h2{font:700 clamp(21px,4.5vw,29px)/1.1 var(--ink444-display,serif);color:#f2d39f;margin:2px 0 6px}
section p{font:550 15px/1.28 QCopy,Arial;margin:6px 0;color:#d7d2b3}
section button{min-height:44px;font-size:15px;margin:3px 2px 3px 0;padding:6px 10px}
section button[data-k=begin],section button[data-k=go]{width:100%;margin-top:7px;display:block}
section .row{width:100%;background:#18251a;color:#e4d9b5;text-align:left;gap:8px;margin:0;padding:6px 4px;border:0;border-bottom:1px dashed #81734c;min-height:46px}
section .row em{font:600 13px/1.2 QCopy,Arial;color:#b1bd9b;text-align:right;max-width:55%;overflow-wrap:anywhere}
section .row.active{color:#d4efa1;background:#31462b;border-left:3px solid #b6d67c;padding-left:8px}
section .row.active em{color:#c4dda1}
section[data-stage=receipt] h2:nth-of-type(2){color:#d9eea0;border-top:1px dashed #8d7755;padding-top:7px}
footer{bottom:0;left:0;right:0;width:100%;background:linear-gradient(transparent,#0b120fd8 30%,#131a12f5);padding:5px max(8px,env(safe-area-inset-right)) max(8px,env(safe-area-inset-bottom)) max(8px,env(safe-area-inset-left));gap:5px;display:grid;grid-template-columns:repeat(2,44px) minmax(80px,200px) repeat(2,44px) minmax(62px,100px);justify-content:center}
footer .walk{min-width:44px;width:44px;height:44px;min-height:44px;padding:0;font:700 25px/1 Arial;background:#233124;border:1px solid #958255;clip-path:polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px)}
footer [data-k=order],footer [data-k=map]{min-height:44px;padding-inline:6px}
footer [data-k=end]{font-size:13px}
#hint{width:max-content;max-width:min(92vw,550px);bottom:62px;background:#101a14ed;color:#d8eab5;border:0;border-left:3px solid #b6d977;box-shadow:0 1px #050805;text-align:left;font:650 14px/1.2 QCopy,Arial;padding:5px 9px}
@media(max-width:430px){
 header{padding-left:7px;padding-right:82px;grid-template-columns:minmax(80px,1fr) auto;gap:4px}
 header strong{font-size:18px}
 header .shiftMeta{font-size:11px}
 #cityReturn{right:5px;min-width:66px;font-size:13px}
 section:not(:empty){right:9px;bottom:10px;width:calc(100vw - 18px);padding:10px 12px;max-height:calc(100% - 79px)}
 section[data-stage=home]::after{width:65px;height:90px}
 section[data-stage=home]>p{max-width:calc(100% - 65px)}
 footer{grid-template-columns:repeat(2,44px) minmax(65px,1fr) repeat(2,44px) minmax(54px,62px);gap:3px;padding-inline:5px}
 footer button{font-size:13px;padding-inline:4px}
 #hint{bottom:62px;font-size:13px}
}
@media(max-height:500px) and (orientation:landscape){
 header{height:48px;padding-block:3px}
 header strong{font-size:21px}
 #cityReturn{top:2px}
 aside{top:49px}
 section:not(:empty){right:9px;bottom:9px;width:min(390px,59vw);max-height:calc(100% - 64px);padding:8px 12px}
 section small{font-size:11px}section h2{font-size:23px}section h1{font-size:33px}section p{font-size:13px}
 section::before{padding-bottom:3px;margin-bottom:4px}
 section button{padding-block:4px;margin-block:2px}
}

/* Native Quận 444 main / HQ paint, literal inherited Q12 variables. */
:host{--paper:var(--q12-paper);--live:var(--q12-radio);--dark:var(--q12-coal);--rule:var(--q12-rule);color:var(--q12-paper);background:var(--q12-dark);font-family:BangDo444,sans-serif}
header,footer{background:var(--q12-dark);border-color:var(--q12-rule);box-shadow:none}
header strong,section h1,section h2{font-family:ButDe444,sans-serif;color:var(--q12-paper)}
header strong small,header .shiftMeta,section small,section p,section .row em,aside span,#hint{font-family:BangDo444,sans-serif;color:var(--q12-paper)}
header .shiftMeta b{color:var(--q12-radio)}
button,#cityReturn,footer .walk{background:var(--q12-iron);color:var(--q12-paper);border:0;border-left:3px solid var(--q12-seam);border-radius:0;box-shadow:none;clip-path:var(--q12-brush);font-family:BangDo444,sans-serif;text-shadow:none}
footer .walk{font-family:Arial,sans-serif;clip-path:var(--q12-edge)}
button.active,button:enabled:active{background:var(--q12-paint);color:var(--q12-paper);border-left-color:#edb469}
section:not(:empty){background:var(--q12-dark);color:var(--q12-paper);border:1px solid var(--q12-seam);outline:none;box-shadow:none;border-radius:0;clip-path:var(--q12-edge)}
section::before{display:none}
section[data-stage=home]::after{background-image:url(assets/saigon444/npc/co-tu.webp)}
section .row{background:var(--q12-iron);color:var(--q12-paper);border:0;border-left:3px solid var(--q12-seam);clip-path:var(--q12-edge)}
section .row.active{background:var(--q12-paint);color:var(--q12-paper);border-left-color:#edb469}
section .row.active em{color:var(--q12-paper)}
section[data-stage=receipt] h2:nth-of-type(2){color:var(--q12-radio);border-top:1px dashed var(--q12-rule)}
aside span,#hint{background:var(--q12-dark);color:var(--q12-paper);border-left-color:var(--q12-seam);box-shadow:none}
aside span[data-state=bag],aside span[data-state=done]{background:var(--q12-dark);color:var(--q12-radio);border-left-color:var(--q12-radio)}

header{padding-right:112px}#cityReturn{width:96px;white-space:normal;line-height:1.05}@media(max-width:430px){header{padding-right:105px}}
`;root.append(shipUI444);
const actSkin1464=document.createElement('style');actSkin1464.textContent='/* 1464 : sealed municipal dispatch slips, not map or canvas. */\n:host{--act-frame:url(assets/ink-ui444-municipal.svg);--act-ticket:url(assets/ink-ui444-ticket.svg);--act-paper:url(assets/lab-paper444.webp);--act-red:url(../tieu-ban-chien/asset/khung/nut-do.webp);}\nheader{background:linear-gradient(100deg,#221a1288,#111c1588),var(--act-frame) center/100% 100% no-repeat;border-bottom:1px solid #bd8d59;box-shadow:0 2px #100f0a;color:#f2ddae}\nheader strong{color:#ffdc9e;text-shadow:0 1px #1c150c}\nheader .shiftMeta b{color:#e1ed9f}\n#cityReturn,button,footer .walk{background:var(--act-ticket) center/100% 100% no-repeat;border:1px solid transparent;box-shadow:none;color:#f6e1b9}\nfooter{background:linear-gradient(transparent,#100e0b99),url(assets/ink-ui444-labplate.svg) center bottom/100% 52px no-repeat}\nsection:not(:empty){background:linear-gradient(145deg,#2a1b12ec,#18251af2),var(--act-paper) center/300px repeat;border:1px solid #b78a55;border-top:3px solid #b45232;box-shadow:inset 0 0 0 2px #14160f,inset 0 0 0 3px #9d7148,0 8px 30px #080a06e0}\nsection .row{background:linear-gradient(90deg,#3a2919ae,#182419dd);border:1px solid #9b7749;border-left:3px solid #ad8357}\nsection .row.active{background:linear-gradient(90deg,#465832df,#273c25f4);border-color:#b5cf7e}\nsection button[data-k=begin],section button[data-k=go],section button[data-k=finish],button.active,footer [data-k=order]{background:var(--act-red) center/100% 100% no-repeat;border-color:transparent;color:#fff0c3}\naside span,#hint{background:linear-gradient(95deg,#2c2117e8,#15271bea),var(--act-paper) center/220px repeat;border:1px solid #9f7c4c;border-left:3px solid #bd9660;color:#f1dfb2;box-shadow:0 1px #11150d}\naside span[data-state=bag],#hint{border-left-color:#d4e58b;color:#e6f0bc}\naside span[data-state=done]{border-left-color:#8ba477}\nbutton:focus-visible{outline:2px solid #d7f59e;outline-offset:-3px}\n';root.append(actSkin1464);
const typography1465=document.createElement('style');typography1465.textContent='/* 1465 • dispatch label hierarchy/leading; no material or control change. */\nheader strong{font-size:clamp(17px,4.25vw,22px);line-height:1.62;letter-spacing:0}\nheader strong small{font-size:clamp(10px,2.55vw,11px);line-height:1.6;letter-spacing:.035em;margin-top:0}\nheader .shiftMeta{font-size:clamp(11px,2.8vw,13px);line-height:1.65}\n#cityReturn{font-size:clamp(12px,3.1vw,14px);line-height:1.28;white-space:nowrap}\nbutton,section button,footer button{line-height:1.3}\nsection h1{font-size:clamp(28px,6.7vw,43px);line-height:1.65}\nsection h2{font-size:clamp(20px,5.1vw,27px);line-height:1.65}\nsection :is(p,small,.row em),aside span,#hint{line-height:1.65}\nsection button{white-space:normal;overflow-wrap:normal}\nfooter button:not(.walk){font-size:clamp(12px,3.3vw,15px)}\n@media(max-width:350px){\n header{padding-right:105px;grid-template-columns:minmax(0,1fr) auto;gap:3px}\n header strong{font-size:17px}header strong small{font-size:10px;letter-spacing:0;white-space:normal}\n header .shiftMeta{font-size:11px}\n #cityReturn{font-size:12px;padding-inline:4px}\n}\n\n@media(max-height:530px){header strong{font-size:18px}header strong small{font-size:10px}header .shiftMeta{font-size:12px}}\n';root.append(typography1465);
// Quái! Lê Duy • duy-run.png, 552 × 613. Local coordinates, positive X forward.
// One cycle is two contacts. Pelvis translation and perspective belong to actor57.
(()=>{
 'use strict';
 // Masks overlap beneath armour, the belt and boot cuffs to cover joint rotations.
 const scarf=[0,192,174,192,232,232,206,253,183,298,147,311,95,365,0,380];
 const skull=[164,0,552,0,552,311,405,311,373,302,324,276,276,245,230,230,211,211,173,199];
 const farArm=[329,327,375,339,394,331,414,308,478,308,478,408,351,412,329,382];
 const chest=[229,237,290,239,425,287,390,332,377,344,372,355,335,394,316,441,263,461,225,447,191,380,209,355,178,333,184,295];
 const arm=[137,335,185,296,213,271,236,306,223,351,195,358,168,377,136,362];
 const gauntlet=[78,369,111,333,155,314,176,314,201,348,161,405,161,431,87,436];
 const plate=[168,268,194,244,223,233,253,238,273,254,288,288,280,316,261,332,220,340,185,329,165,299];
 const farLeg=[250,402,282,399,325,413,356,443,343,474,331,476,296,493,246,470];
 const nearLeg=[198,397,263,408,275,438,253,480,226,514,193,522,170,505,171,478,161,413];
 const shank=[309,467,322,457,365,466,381,517,350,536,316,541,281,516,287,487];
 const shoe=[304,530,339,496,379,505,397,513,418,502,463,521,466,613,324,613];
 const pad=[311,460,319,438,337,430,360,439,375,453,374,482,344,488,316,479];
 // Contact, passing, toe-off, heel recovery, drive and reach. Ankle X is
 // relative to each hip. Stance travels backwards at the speed of the road.
 const keys=[
  [0,94,534,-.33],[.07,57,545,0],[.2,-11,545,0],[.27,-49,532,.25],
  [.34,-87,503,.52],[.425,-121,461,.92],[.5,-131,433,1.32],
  [.58,-113,430,1.39],[.66,-70,452,1.29],[.73,-8,472,.91],
  [.81,56,473,.18],[.89,106,487,-.24],[.94,117,510,-.37],[1,94,534,-.33]
 ];
 globalThis.duyRun24=function(ctx,im,phase,sprint=0,dash=false){
  // Near foot is the first plant in both forms.
  const u=(phase%1+1.5)%1,a=2*Math.PI*u,beat=Math.sin(2*a-.65);
  function part(mask,x=0,y=0,r=0,X=x,Y=y){
   ctx.save();ctx.translate(X,Y);ctx.rotate(r);ctx.translate(-x,-y);
   ctx.beginPath();ctx.moveTo(mask[0],mask[1]);
   for(let i=2;i<mask.length;i+=2)ctx.lineTo(mask[i],mask[i+1]);
   ctx.closePath();ctx.clip();ctx.drawImage(im,0,0);ctx.restore();
  }
  function leg(t,near){
   const hx=near?225:274,hy=413;
   let i=1;while(t>keys[i][0])i++;
   const l=keys[i-1],r=keys[i],k=(t-l[0])/(r[0]-l[0]);
   const x=(l[1]+(r[1]-l[1])*k)*(.57+.5*sprint);
   let y=545+(l[2]+(r[2]-l[2])*k-545)*(.48+.52*sprint)-hy;
   const toe=l[3]+(r[3]-l[3])*k;
   // Ground plane for the boot's rounded heel, sole and toe.
   const c=Math.cos(.566+toe),s=Math.sin(.566+toe);
   y=Math.min(y,613-hy-Math.max(-9*s+82*c,5*s+82*c,93*s+30*c,104*s+18*c));
   // Two-link inverse kinematics, with the knee always leading the ankle.
   const d=Math.hypot(x,y),axis=Math.atan2(y,x);
   const thigh=axis-Math.acos(Math.min(1,(d*d+95*95-81*81)/(190*d)));
   const kx=hx+95*Math.cos(thigh),ky=hy+95*Math.sin(thigh);
   const calf=Math.atan2(hy+y-ky,hx+x-kx)-1.4;
   part(shank,341,461,calf,kx,ky);
   part(shoe,353,528,.566+toe,hx+x,hy+y);
   if(near)part(nearLeg,225,413,thigh-1.85);
   else part(farLeg,274,413,thigh-.62);
   part(pad,341,461,calf*.45,kx,ky);
  }
  const swing=dash?0:.5+.5*Math.cos(a+.57);
  part(scarf,210,248,.08+.105*beat+.064*Math.cos(a)+.09*sprint+(dash ? .13 : 0));
  part(farArm,347,346,dash ? -.12 : (.75+1.45*sprint)*swing-.12,344,339-21*swing);
  leg(dash ? .887 : u,false);
  part(chest);
  leg(dash ? .405 : (u+.5)%1,true);
  const nod=.035*beat+(dash ? .06 : 0);
  part(skull,312,259,nod);
  const arc=.08-(.75+1.45*sprint)*swing;
  part(arm,217,298,arc);
  const co=Math.cos(arc),si=Math.sin(arc);
  part(gauntlet,167,338,arc-.48*swing,217-50*co-40*si,298-50*si+40*co);
  part(plate,220,294,.12-.29*swing);
 };
})();

const driveStyle=document.createElement('style')
driveStyle.textContent=`
footer:empty,#hint:empty{display:none}
footer:not(:empty){left:auto;right:max(10px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom));width:min(310px,calc(100vw - 162px));padding:0;grid-template-columns:minmax(0,1fr) minmax(56px,auto);gap:6px;background:none}
footer button:not(.walk){min-height:50px;height:100%;padding:7px 6px;line-height:1.2}
#hint{right:max(10px,env(safe-area-inset-right));left:auto;transform:none;bottom:max(78px,calc(64px + env(safe-area-inset-bottom)));max-width:min(380px,calc(100vw - 184px));line-height:1.25}
@media(max-width:355px){footer button:not(.walk){font-size:12px;padding:5px 3px}#hint{font-size:12px}}
`
root.append(driveStyle)
const {duyRun24}=privateG;

const jobs=[
 {id:'food',name:'Cơm sườn',shop:'Quán cơm',x:140,z:0,to:1220,who:'Ông Sáu',tip:'Tui nghe kém, gõ cửa giùm.',pack:'Ủ nóng',good:'Gõ cửa',bad:'Để bậc thềm',yes:'Cám ơn nghen, tui chờ từ hồi tan ca.',no:'Ủa, cơm để dưới đất hồi nào vậy?',max:15},
 {id:'bread',name:'Cà phê',shop:'Xe bánh mì',x:390,to:1510,who:'Hoa',tip:'Con mới ngủ, đừng kêu cửa.',pack:'Niêm nắp',good:'Nhắn tin',bad:'Gọi lớn',yes:'Cảm ơn anh. Bé vẫn ngủ ngon.',no:'Trời ơi, bé thức rồi!',max:16},
 {id:'shop',name:'Phụ tùng',shop:'Sửa xe',x:1800,to:390,who:'Chú Bảy',tip:'Nhớ cho chú coi số máy.',pack:'Lót vải',good:'Đối số máy',bad:'Gửi bên xe',yes:'Đúng con ốc này rồi! Mai xe chạy được.',no:'Lỡ lộn ốc ai chịu đây con?',max:21}
]
const initial=()=>({v:1,rev:0,phase:'home',day:6,wallet:{xu:12,specimen:0},relation:[0,0,0],log:[],x:140,z:0})
function begin(s,city){
 if(s.phase!=='home')return
 Object.assign(s,{phase:'plan',cleared:false,permit:false,shiftId:city.shiftId,minute:0,x:140,z:0,orders:[],route:'',event:'',jam:city.jam,stock:2,available:city.available})
}
function toggle(s,i){
 if(s.phase!=='plan'||!s.available.includes(i))return
 const k=s.orders.findIndex(o=>o.i===i)
 if(k<0)s.orders.push({i,status:'new'})
 else s.orders.splice(k,1)
}
function start(s){if(s.phase==='plan'&&s.orders.length>=Math.min(2,s.available.length)&&s.orders.length)s.phase='street'}
function here(s){
 if(s.phase!=='street')return ''
 if(!s.route&&s.x===560)return 'fork'
 if(!s.event&&s.x===845)return 'echo'
 for(const o of s.orders){
  let j=jobs[o.i]
  if(o.status==='new'&&Math.abs(j.x-s.x)<65)return 'pack'+o.i
  if(o.status==='bag'&&Math.abs(j.to-s.x)<65)return 'give'+o.i
 }
 return ''
}

const quays=[560,1100],paths=[-95,0,115]
function atQuay(s){return quays.find(x=>Math.abs(x-s.x)<=29)}
function openRoad(s){return !s.jam||s.cleared}
function cross(s,dz){
 if(s.phase!=='street'||!atQuay(s)||!s.route||!dz)return
 const z=s.z, target=dz<0?(z>0?0:s.permit?-95:0):(z<0?0:115)
 const nz=dz<0?Math.max(target,z+dz):Math.min(target,z+dz)
 if(z===nz)return
 const q=atQuay(s)
 s.minute+=(Math.abs(s.x-q)+Math.abs(nz-z)*(target<0||z<0?.35:1))/100
 s.x=q;s.z=nz
}
function move(s,dx){
 if(s.phase!=='street'||!paths.includes(s.z))return
 let nx=Math.max(60,Math.min(1880,s.x+dx))
 if(s.z!==0)nx=Math.max(560,Math.min(1100,nx))
 else if(!s.route||!openRoad(s))nx=s.x<=560?Math.min(560,nx):Math.max(1100,nx)
 if(!s.event)nx=Math.min(845,nx)
 if(nx>560&&nx<1100)s.route=s.z<0?'ask':s.z>0?'alley':'wait'
 s.minute+=Math.abs(nx-s.x)/100
 s.x=nx
}
function act(s,key,a){
 if(!key||here(s)!==key)return
 if(key==='fork'){
  if(!['ask','alley','wait'].includes(a))return
  s.route=a;s.cleared=a==='wait';s.permit=a==='ask'
  s.minute+=a==='wait'&&s.jam?6:a==='ask'?2:0
  return
 }
 if(key==='echo'){
  s.event=a
  if(a==='check')s.minute+=2
  else for(let o of s.orders)if(o.status==='bag'&&!o.wrap)o.wet=true
  return
 }
 const o=s.orders.find(o=>o.i===+key.slice(4)),j=jobs[o.i]
 if(key.startsWith('pack')){
  if(a&&(!s.stock||s.wallet.xu<1))return
  if(a){s.stock--;s.wallet.xu--}
  Object.assign(o,{wrap:a,status:'bag',at:s.minute})
 }else{
  const age=s.minute-o.at,quality=!o.wet&&age<=j.max+(o.wrap?6:0)
  Object.assign(o,{status:'done',quality,correct:a,age})
  if(a)s.relation[o.i]++
  s.minute+=1
 }
}
function bill(s){
 const done=s.orders.filter(o=>o.status==='done')
 const base=done.length*4,quality=done.filter(o=>o.quality).length*2,care=done.filter(o=>o.correct).length*2
 return {id:s.shiftId||'demo/shipper/'+s.day,base,quality,care,n:done.length,cost:2-s.stock,pay:base+quality+care}
}
function closeShift(s){
 if(s.phase!=='street')return
 const b=bill(s)
 if(s.log.some(t=>t.id===b.id))return
 s.wallet.xu+=b.pay;s.log.push(b);s.phase='receipt'
}
function leave(s){
 if(s.phase==='receipt'){s.day++;s.phase='home';s.x=140}
 else if(s.phase==='plan')s.phase='home'
}

const hostState=()=>{const x=real.QReview444.snapshot().shipper,cur=real.QReview444.wallet();let v=x?structuredClone(x):initial();v.wallet={xu:cur.coins,specimen:cur.crystals};if(v.phase==='home'){const l=real.Q72Life.read();v.day=(l.week-1)*7+Math.floor(l.slot/2)+1;}return v};
function shift(){const life=real.Q72Life.read(),day=(life.week-1)*7+Math.floor(life.slot/2)+1,id='shipper444:'+life.week+':'+life.slot,old=hostState(),blocked=real.QReview444.deliveryBlock?.('direct')||'',closed=old.log.some(a=>a.id===id)||!!blocked||!real.QBike99?.owned();const lots=closed?[]:real.QReview444.cityLots();
 const h=(Math.imul(day,1664525)+Math.imul(life.slot,1013904223))>>>0;return {shiftId:id,day,lots,invited:!closed,jam:life.slot%2===1&&(day%7===0||day%7===6||h%100<27)};}
const statuses={new:0,bag:1,done:2};
function validate(old,next,rc){
 if(next?.v!==1||next.rev!==old.rev+1||!['home','plan','street','receipt'].includes(next.phase)||!Array.isArray(next.log)||!Array.isArray(next.relation)||next.relation.length!==3||!next.relation.every(n=>Number.isSafeInteger(n)&&n>=0))return null;
 const phases={home:['home','plan'],plan:['plan','street','home'],street:['street','receipt'],receipt:['receipt','home']};if(!phases[old.phase]?.includes(next.phase))return null;
 let cost=0,pay=0;
 if(next.phase==='plan'||next.phase==='street'||next.phase==='receipt'){
  if(!Array.isArray(next.orders)||new Set(next.orders.map(o=>o.i)).size!==next.orders.length||!next.orders.every(o=>Number.isInteger(o.i)&&o.i>=0&&o.i<jobs.length&&Object.hasOwn(statuses,o.status))||!Array.isArray(next.available)||next.available.some(i=>!jobs[i])||next.orders.some(o=>!next.available.includes(o.i)))return null;
  if(!Number.isFinite(next.minute)||next.minute<0||next.minute>180||!Number.isFinite(next.x)||next.x<60||next.x>1880||!Number.isFinite(next.z)||next.z < -95||next.z>115||!Number.isInteger(next.stock)||next.stock<0||next.stock>2)return null;
 }
 if(old.phase==='home'&&next.phase==='plan'){
  const v=getShift(old.day);if(!v.available.length||next.shiftId!==v.shiftId||JSON.stringify(next.available)!==JSON.stringify(v.available)||next.jam!==v.jam||next.orders.length||next.stock!==2)return null;
 }else if(old.phase==='street'){
  if(next.shiftId!==old.shiftId||next.minute<old.minute||JSON.stringify(next.orders.map(o=>o.i))!==JSON.stringify(old.orders.map(o=>o.i)))return null;
  for(let i=0;i<old.orders.length;i++){
   const a=old.orders[i],o=next.orders[i],j=jobs[o.i];if(statuses[o.status]<statuses[a.status]||statuses[o.status]-statuses[a.status]>1)return null;
   if(a.status==='new'&&o.status==='bag'){if(Math.abs(j.x-next.x)>=65||typeof o.wrap!=='boolean'||!Number.isFinite(o.at))return null;cost+=+o.wrap}
   if(a.status==='bag'&&o.status==='done'){if(Math.abs(j.to-next.x)>=65||typeof o.correct!=='boolean'||!Number.isFinite(o.age)||o.quality!==(!o.wet&&o.age<=j.max+(o.wrap?6:0)))return null}
   if(a.status==='done'&&JSON.stringify(a)!==JSON.stringify(o))return null;
  }
  if(old.stock-next.stock!==cost)return null;
  if(next.phase==='receipt'){
   const b=bill(next),last=next.log.at(-1);if(!rc||rc.id!==b.id||old.log.some(t=>t.id===b.id)||!last||JSON.stringify(last)!==JSON.stringify(b)||next.log.length!==old.log.length+1||rc.gross!==b.pay)return null;pay=b.pay;
  }
 }
 if(next.phase!=='receipt'&&JSON.stringify(next.log)!==JSON.stringify(old.log))return null;
 if(next.phase==='receipt'&&old.phase==='receipt'&&JSON.stringify(next.log)!==JSON.stringify(old.log))return null;
 if(next.wallet?.xu!==old.wallet.xu-cost+pay||next.wallet?.specimen!==old.wallet.specimen||old.wallet.xu<cost)return null;
 return {cost,pay};
}
privateG.Shipper444Host={read:hostState,shift,returnToStreet:finish,commit:async({expected,next,receipt:rc})=>{
 const old=hostState();if(old.rev!==expected)return false;const v=validate(old,next,rc);if(!v)return false;
 return real.QReview444.change('shipper:rev:'+next.rev,(d,w)=>{if((d.shipper?.rev||0)!==expected||w.coins!==old.wallet.xu||w.crystals!==old.wallet.specimen)return false;w.coins+=v.pay-v.cost;const n=structuredClone(next);delete n.wallet;
  // Save receipt identity alongside the already-validated order completion.
  // It is derived from native order state, never from an untrusted result label.
  const turns=real.QReview444.directRiceTurns?.(d.shipper)||[];
  if(old.phase==='street'&&next.phase==='receipt'&&next.orders.some(o=>o.i===0&&o.status==='done')&&!turns.includes(next.shiftId))turns.push(next.shiftId);
  n.riceTurns=turns;d.shipper=n;return true});
}};

const KEY='demo.shipper444.quay.v2'
const mockCity={lots:[{id:'food',lv:1},{id:'bread',lv:1},{id:'shop',lv:1}],invited:false}
function snapshot(city,day,rng=Math.random){
 return {shiftId:city.shiftId||'demo/shipper/'+day,available:jobs.flatMap((j,i)=>city.lots.some(b=>b?.id===j.id&&b.lv>0)||(!i&&city.invited)?[i]:[]),jam:city.jam??(day%7===6||day%7===0||rng()<.27)}
}
const load=()=>globalThis.Shipper444Host?globalThis.Shipper444Host.read():JSON.parse(localStorage.getItem(KEY))||initial()
async function save(expected,next){
 if(host){next.rev=expected+1;return host.commit({expected,next,receipt:next.phase==='receipt'?receipt(next):null})}
 const commit=()=>{
  if(load().rev!==expected)return false
  next.rev=expected+1
  localStorage.setItem(KEY,JSON.stringify(next))
  return true
 }
 return navigator.locks? navigator.locks.request(KEY,commit):commit()
}
// Host port is opt-in. Never read LD or mutate the live game's wallet directly.
const host=globalThis.Shipper444Host
function getShift(day){
 if(!host)return snapshot(mockCity,day)
 const city=host.shift()
 return snapshot(city,city.day)
}
function receipt(s){
 const b=s.log.at(-1)
 return {type:'shipper444.shift.closed.v1',id:b.id,minutes:s.minute,route:s.route,jam:s.jam,incident:s.event,orders:s.orders.filter(o=>o.status==='done').map(o=>({id:jobs[o.i].id,quality:o.quality,care:o.correct})),gross:b.pay,supplies:b.cost,net:b.pay-b.cost}
}
function publish(prev,next){
 if(prev.phase==='street'&&next.phase==='receipt')
  dispatchEvent(new CustomEvent('shipper444.shift.closed.v1',{detail:receipt(next)}))
 if(prev.phase==='receipt'&&next.phase==='home')host?.returnToStreet()
}

const canvas=root.querySelector('canvas'),c=canvas.getContext('2d',{alpha:false}),art={}
const files='dusk ships dawn cover bai-xe oc bep-than ba-ve-chai anh-dai com-tam banh-mi sua-xe chot-bao-ve nha-pho ong-sau hoa chu-bay co-tu ma-ao-mua xe-may ban-ghe thung-dau rao'.split(' ')
const nativeProps=new Set(['oc','bep-than','com-tam','banh-mi','sua-xe','chot-bao-ve','nha-pho','xe-may','ban-ghe','thung-dau','rao','bai-xe']);
const nativeNPC=new Set(['ba-ve-chai','anh-dai','ong-sau','hoa','chu-bay','co-tu']);
for(const n of files){let im=art[n]=new Image();const p=n==='dusk'?'ben-art99/river.webp':nativeProps.has(n)&&n!=='bai-xe'?'assets/saigon444/props/'+n+'.webp':nativeNPC.has(n)?'assets/saigon444/npc/'+n+'.webp':'shipper-review444/'+n+(n.startsWith('duy')?'.png':'.webp');im.src=p}
const road=438,stillWater=real.matchMedia('(prefers-reduced-motion: reduce)')
let W,H,scale,camera,face=1,steps=0,offset,ratio,plate,sky,ready=false
function size(){
 W=innerWidth;H=innerHeight
 ratio=Math.min(devicePixelRatio,1.15,Math.sqrt(1260000/(W*H)))
 canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio)
 scale=Math.min(1.65,W<H?Math.min(W/520,H/770):Math.min(H/720,W/1130))
 offset=H*(W<H?.56:.605)-road*scale
}
real.addEventListener('resize',size,{signal});size()
function sheet(w,h){const el=document.createElement('canvas');el.width=w;el.height=h;return el.getContext('2d')}
function sprite(g,n,x,y,h,flip=1){
 const im=art[n],w=h*im.width/im.height
 g.save();g.translate(x,y);g.scale(flip,1);g.drawImage(im,-w/2,-h,w,h);
 // The shop itself is approved. Re-letter its existing plaque in the native
 // title face instead of re-rendering or covering the shop.
 if(n==='com-tam'){
  g.save();g.translate(-w/2,-h);g.scale(w/421,h/508);
  g.beginPath();g.moveTo(133,257);g.lineTo(306,237);g.lineTo(313,276);g.lineTo(140,297);g.closePath();g.clip();
  g.fillStyle='#211d1b';g.fillRect(128,231,188,68);
  g.strokeStyle='#6d574024';g.lineWidth=1.3;for(let k=0;k<8;k++){g.beginPath();g.moveTo(130,239+8*k);g.lineTo(315,221+8*k);g.stroke();}
  g.translate(221,270);g.rotate(-.115);g.font='700 34px ButDe444, BangDo444, sans-serif';g.textAlign='center';g.textBaseline='middle';g.strokeStyle='#130f0d';g.lineWidth=1;g.strokeText('CƠM TẤM',0,0,165);g.fillStyle='#f0e1bf';g.fillText('CƠM TẤM',0,0,165);g.restore();
 }
 g.restore()
}
function draw(n,x,y,h,flip=1){if(x>=camera-h&&x<=camera+W/scale+h)sprite(c,n,x,y,h,flip)}
function halo(g,x,y,r,color){
 const a=g.createRadialGradient(x,y,0,x,y,r)
 a.addColorStop(0,color);a.addColorStop(1,'#ff9d3600');g.fillStyle=a;g.fillRect(x-r,y-r,r*2,r*2)
}
function label(x,y,str,color='#ffdda1'){
 if(x<camera||x>camera+W/scale)return
 const px=H<500?25:19;
 c.font=real.V10Ink?.titleFont?.(px)||px+'px ButDe444, BangDo444, sans-serif';c.textAlign='center'
 const w=c.measureText(str).width+22
 c.fillStyle='#121910eb';c.fillRect(x-w/2,y-23,w,32)
 c.fillStyle=color;c.fillText(str,x,y)
}
function line(g,x,y,u,v,color,w){
 g.lineWidth=w;g.strokeStyle=color;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()
}
function bake(){
 const skyLayer=sheet(1600,265)
 sky=skyLayer.canvas
 skyLayer.drawImage(art.dusk,0,0,1600,265,0,0,1600,265)
 const g=sheet(3000,1250)
 plate=g.canvas;g.translate(450,0)
 let seed=434
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const sea=g.createLinearGradient(0,215,0,830)
 sea.addColorStop(0,'#232b20');sea.addColorStop(.45,'#132925');sea.addColorStop(1,'#090f10')
 g.fillStyle=sea;g.fillRect(-450,232,3000,1020)
 for(let i=0;i<9000;i++){
  const x=rand()*3000-450,y=232+rand()*684
  g.fillStyle=rand()<.5?'#99885c30':'#000a0b70';g.fillRect(x,y,2+rand()*50,rand()*2)
 }
 for(let i=0;i<1100;i++){
  const y=235+rand()*540,x=826+(rand()-.5)*(y*.54)
  g.fillStyle='rgba(245,160,62,'+(rand()*.54)+')';g.fillRect(x,y,rand()*35,rand()*3)
 }
 function walk(x,y,w,h,wood=false){
  g.fillStyle='#130f09';g.fillRect(x-3,y-3,w+6,h+16)
  g.fillStyle='#925531';g.fillRect(x,y+h,w,5)
  if(!wood){
   g.drawImage(art.dawn,0,350,1024,150,x,y,w,h)
   g.fillStyle='#34443655';g.fillRect(x,y,w,h)
  }else for(let j=0;j<w;j+=15){
   g.fillStyle=['#59452d','#55422e','#6e5436','#705337'][Math.floor(rand()*4)]
   g.fillRect(x+j,y,14,h);g.fillStyle='#20170e';g.fillRect(x+j+6,y+5,3,3)
  }
  if(wood){
   g.globalAlpha=.25;g.drawImage(art.dawn,0,360,880,145,x,y,w,h);g.globalAlpha=1
   for(let k=0;k<w*h*.019;k++){
    const u=x+rand()*w,b=y+rand()*h
    line(g,u,b,u,b+rand()*7,rand()<.5?'#d7b06430':'#00000055',1)
   }
  }
  for(let j=0;j<w;j+=84){
   g.fillStyle='#171611';g.fillRect(x+j,y+h+4,10,23)
   g.fillStyle='#886338';g.fillRect(x+j,y+h+5,3,17)
  }
  line(g,x,y,x+w,y,'#d1a266',2)
 }
 walk(-380,302,982,167);walk(1058,302,1340,167)
 walk(524,312,606,59,true);walk(531,404,595,60);walk(525,527,607,58,true)
 for(let x of quays)walk(x-35,310,70,273,true)
 for(let x=622;x<1060;x+=64)line(g,x,438,x+30,438,'#ffcc7566',3)
 for(const [x,img] of [[-330,'cover'],[1060,'dawn']]){
  g.drawImage(art[img],0,0,1024,326,x,168,860,193)
  g.fillStyle='#15191285';g.fillRect(x,168,860,193)
 }
 for(const [n,x,h,y] of [['bep-than',-120,208,378],['com-tam',112,243,387],['banh-mi',354,161,379],['chot-bao-ve',500,119,316],['nha-pho',1224,276,383],['oc',1499,211,383],['sua-xe',1812,248,385],['bai-xe',2052,188,382],['ban-ghe',-22,66,402],['thung-dau',1137,54,397],['ban-ghe',1370,61,398],['rao',1706,48,398]])sprite(g,n,x,y,h)
 for(let x of [22,276,485,634,1030,1162,1390,1676,1912]){
  const y=x===634||x===1030?309:377
  line(g,x,y,x,y-159,'#15130f',6);line(g,x+1,y,x+1,y-152,'#ac753d',1)
  line(g,x-6,y-150,x+21,y-150,'#120e08',6)
  g.fillStyle='#fff6a6';g.fillRect(x+13,y-148,7,14)
  halo(g,x+16,y-141,65,'#ffab49ba')
  halo(g,x+16,y-10,89,'#f5bd423f')
 }
 for(let y of [314,531]){
  for(let x=603;x<1032;x+=91){
   line(g,x,y,x,y-23,'#181812',5)
   g.beginPath();g.moveTo(x,y-20);g.quadraticCurveTo(x+45,y-1,x+91,y-20)
   g.lineWidth=2;g.strokeStyle='#25160d';g.stroke()
   line(g,x-2,y-23,x+3,y-23,'#d68643',3)
  }
 }
 for(let x of [560,696,964,1100]){
  g.fillStyle='#130f0c';g.fillRect(x-5,561,10,32)
  g.fillStyle='#ffdc92';g.fillRect(x-4,557,8,9);halo(g,x,559,38,'#ff873eac')
 }
 g.lineWidth=2
 let prev=[-180,127]
 for(let x of [22,276,485,634,1030,1162,1390,1676,1912,2210]){
  const y=x===634||x===1030?160:222
  for(let d of [0,13]){
   g.beginPath();g.moveTo(...prev);g.quadraticCurveTo((x+prev[0])/2,Math.max(y,prev[1])+32+d,x,y);g.strokeStyle='#0d0b08';g.stroke()
  }
  prev=[x,y]
 }
 ready=true
}
Promise.all([...files.map(n=>art[n].decode()),real.QBikeArt444?.prepareQuai?.()]).then(bake)
function scene(t,walking){
 const playing=s.phase==='street',v=W/scale
 camera=Math.min(2310-v,Math.max(-320,s.x-v*(playing?.44:.24)))
 if(v>2600)camera=940-v/2
 c.setTransform(ratio,0,0,ratio,0,0)
 c.fillStyle='#0d100d';c.fillRect(0,0,W,H)
 if(!ready)return
 c.save();c.translate(0,offset);c.scale(scale,scale)
 const skyW=Math.max(1792,v+485),skyH=skyW*265/1600
 const skyX=-camera*.19-(W<H?680:Math.min(475,Math.max(75,1260-v*.76)))
 c.drawImage(sky,Math.max(v-skyW,skyX),234-skyH,skyW,skyH)
 if(offset>48){
  const haze=c.createLinearGradient(0,-offset/scale,0,0)
  haze.addColorStop(0,'#0c130f');haze.addColorStop(.72,'#301613');haze.addColorStop(1,'#20131000')
  c.fillStyle=haze;c.fillRect(0,-offset/scale,v,offset/scale)
 }
 c.translate(-camera,0)
 const left=Math.max(0,Math.floor(camera+450)),right=Math.min(3000,Math.ceil(camera+450+v)),bottom=Math.min(1250,Math.ceil((H-offset)/scale))
 c.drawImage(plate,left,0,right-left,bottom,left-450,0,right-left,bottom)
 // Existing dock lamps glint on open water, behind the actors. No state/RNG.
 // Each glint is small, warm and slow; reduced-motion users see the still image.
 if(!stillWater.matches){
  c.save();
  for(const x of [38,292,501,1178,1406,1692,1928]){
   if(x<camera-30||x>camera+v+30)continue;
   for(let i=0;i<4;i++){
    const phase=t*.0011+x*.037+i*.89,dx=Math.sin(phase)*7;
    const y=497+i*10,len=8+i*4+Math.cos(phase)*3;
    c.globalAlpha=.12+.07*Math.sin(phase);
    line(c,x+dx-len/2,y,x+dx+len/2,y,'#e6a15c',1.3);
   }
  }
  c.restore();
 }
 const boat=635+(t*.023%360)
 c.drawImage(art.ships,0,0,240,152,boat-50,222+Math.sin(t*.002)*3,112,71)
 for(let i=0;i<15;i++){
  const x=708+i*17+7*Math.cos(t*.001+i)
  line(c,x,584+i*6,x+19,584+i*6,'#fac56188',1.5)
 }
 function npc(n,x,y,h,period){
  const u=t/period+x
  draw(n,x+Math.sin(u)*14,y+Math.abs(Math.sin(u*5))*2,h,Math.cos(u)>0?1:-1)
 }
 npc('co-tu',199,411,81,1220);npc('chu-bay',427,400,87,920);npc('ong-sau',1278,408,84,980);npc('hoa',1567,414,83,1110)
 npc('anh-dai',537,326,74,1300)
 let walkTime=t*.041%740
 draw('ba-ve-chai',634+Math.min(walkTime,740-walkTime),348+2*Math.sin(t*.014),68,walkTime<370?1:-1)
 if(playing&&!s.event&&s.route){c.globalAlpha=.78+.18*Math.sin(t*.005);draw('ma-ao-mua',874,road+s.z+Math.sin(t*.003)*6,92);c.globalAlpha=1}
 function traffic(){
  if(playing&&!openRoad(s)){
   for(let i=0;i<5;i++){
    const x=634+i*98+Math.sin(t*.002+i)*6
    draw('xe-may',x,448+i%2*6,64)
    c.fillStyle='#ff6741';c.fillRect(x-47,419,7,4)
    halo(c,x-46,421,23,'#ff431494')
   }
  }else draw('xe-may',601+t*.155%440,435,55)
 }
 if(!playing||s.z>=0)traffic()
 if(playing){
  if(!openRoad(s))label(782,394,'KẸT XE','#ff9862')
  for(const [x,name] of [[140,'CƠM TẤM'],[390,'BÁNH MÌ'],[1220,'ÔNG SÁU'],[1510,'HOA'],[1800,'SỬA XE']]){
   const target=s.orders.some(o=>o.status==='bag'&&jobs[o.i].to===x||o.status==='new'&&jobs[o.i].x===x)
   if(target)label(x,283,'◆  '+name)
  }
 }
 const y=road+s.z,h=92+s.z*.103
 c.fillStyle='#0b100ec9';c.beginPath();c.ellipse(s.x,y,32,7,0,0,7);c.fill()
 // The job is always Quái Lê Duy on his own approved native bike rig.
 // Movement changes wheel roll, not the combat leader or its walking animation.
 const geom=real.QBike99?.geometry;
 const wheel=geom?steps*geom.referenceHeight/(geom.wheelRadius*h):0;
 const artTime=t/1000;
 real.QBikeArt444?.rider?.(c,{x:s.x,y,height:h,hero:0,face,speed:+walking,t:artTime,
  reduce:stillWater.matches,wheel,turnBike:0,passenger:null,delivery:true});
 if(playing&&s.z<0)traffic()
 for(let x of [-120,220,1420,1860]){
  const near=x+(x-camera-v/2)*.15
  draw('rao',near,668,115);draw('thung-dau',near-98,659,132)
 }
 const shade=c.createLinearGradient(0,520,0,740)
 shade.addColorStop(0,'#080a0900');shade.addColorStop(1,'#040604ee')
 c.fillStyle=shade;c.fillRect(camera,520,v,580)
 c.restore()
}

const el=q=>root.querySelector(q),panel=el('section'),foot=el('footer'),bar=el('header'),chips=el('aside'),hint=el('#hint')
let s=load(),dir=0,modal='',busy=false,last=0,dirty=false,near='',notice='',until=0
const axis={x:0,y:0}
let crossed=0
const controls=real.QStick1502.mount(root,{
 enabled:()=>!closed&&canWalk(),
 onMove(x,y){
  const moving=axis.x||axis.y
  if(Math.sign(y)!==crossed||Math.abs(x)>Math.abs(y))crossed=0
  axis.x=x;axis.y=crossed?0:y
  if(moving&&!x&&!y&&!dir&&canWalk())stop()
 }
})
signal.addEventListener('abort',()=>controls.stop(),{once:true})
const btn=(key,t,active=false,disabled=false)=>'<button data-k="'+key+'" class="'+(active?'active':'')+'" '+(disabled?'disabled':'')+'>'+t+'</button>'
const day=()=>['Chủ nhật','Thứ hai','Thứ ba','Thứ tư','Thứ năm','Thứ sáu','Thứ bảy'][s.day%7]
const clock=()=>new Date((18*60+Math.floor(s.minute||0))*60000).toISOString().slice(11,16)
function say(t){notice=t;until=performance.now()+3200}
// Shadow DOM không nằm trong vùng đổi đơn vị tự động của giao diện chính.
const money=n=>real.QTien999.balance(n)
const net=b=>(b.pay>=b.cost?'+':'')+money(b.pay-b.cost)
function hud(){
 bar.innerHTML='<strong>GIAO HÀNG<small>QUÁI! lêDUY · BẾN TỐI</small></strong><div class="shiftMeta"><span>'+day()+' · '+(s.phase==='home'?'18:00':clock())+'</span><b>'+money(s.wallet.xu)+'</b></div>'
 chips.innerHTML=s.phase!=='street'?'':s.orders.map(o=>{
  let j=jobs[o.i],bag=o.status==='bag'
  return '<span data-state="'+o.status+'">'+j.name+' · '+(bag?j.who+' '+(o.wet?'ướt':Math.max(0,Math.ceil(j.max+(o.wrap?6:0)+o.at-s.minute))+'′'):o.status==='new'?'Lấy ở '+j.shop:'✓')+'</span>'
 }).join('')
}
function render(){
 hud();panel.innerHTML='';foot.innerHTML='';hint.textContent='';panel.dataset.stage=s.phase
 let key=near=here(s),b=s.phase==='receipt'&&s.log.length?s.log.at(-1):s.orders&&bill(s)
 if(s.phase==='home'){
  panel.innerHTML='<small>VÀO PHỐ　/　BẾN TỐI</small><h1>Giao hàng</h1><p>Cô Tư nhắn “Bữa nay con chạy giùm cô một vòng nghen?”</p>'+ (s.log.length?'<p>Ca trước '+net(s.log.at(-1))+' · Thân tình '+s.relation.reduce((a,b)=>a+b)+'</p>':'')+btn('begin',getShift(s.day).available.length?'Nhận ca ở quán':real.QReview444.deliveryBlock?.('direct')||'Đã nhận ca buổi này',true,!getShift(s.day).available.length)
 }else if(s.phase==='plan'){
  panel.innerHTML='<small>CÔ TƯ　/　'+(s.jam?'BẾN ĐANG KẸT XE':'ĐƯỜNG THOÁNG')+'</small><h2>Chọn '+(s.available.length<=2?String(s.available.length):'2–'+s.available.length)+' đơn</h2><p>Ghé từng quầy lấy đồ. Phụ tùng giao chiều về.</p>'+s.available.map(i=>{
   let j=jobs[i],on=s.orders.some(o=>o.i===i)
   return '<button class="row '+(on?'active':'')+'" data-k="job'+i+'">'+(on?'✓ ':'＋ ')+j.name+'<em>'+j.shop+' → '+j.who+'</em></button>'
  }).join('')+btn('go','Ra phố',true,!s.orders.length||s.orders.length<Math.min(2,s.available.length))+btn('back','Để bữa khác')
 }else if(s.phase==='receipt'){
  panel.innerHTML='<small>SỔ CA　/　'+clock()+'</small><h2>Đã giao '+b.n+' / '+s.orders.length+' đơn</h2><p>Tiền công +'+money(b.base)+'　Giữ hàng +'+money(b.quality)+'<br>Đúng lời dặn +'+money(b.care)+'　Vật tư −'+money(b.cost)+'</p><h2>Thực nhận '+net(b)+'</h2><p>'+s.orders.map(o=>jobs[o.i].who+' '+(o.status==='done'?(o.quality?'nguyên vẹn':'giảm chất lượng')+(o.correct?' · thân tình +1':''):'· trả đơn')).join('<br>')+'</p>'+btn('back','Về sinh hoạt',true)
 }else{
  if(key==='fork'||key==='echo')modal=key
  if(modal==='fork'){
   panel.innerHTML='<small>NGÃ BA　/　CẦU TÀU</small><h2>'+(s.jam?'Xe dồn kín bến':'Bến đang thông')+'</h2><p>Lên cầu qua chốt hoặc xuống đường gỗ tránh xe.</p>'+btn('wait',s.jam?'Chờ 6 phút':'Đi thẳng')+btn('alley','Cầu gỗ ↓ +2,3′',true)+btn('ask','Hỏi chốt ↑ +2,7′')
  }else if(modal==='echo'){
   panel.innerHTML='<small>MA ÁO MƯA　/　DƯỚI MÁI TÔN</small><h2>“Đơn của tui…”</h2><p>Giọng khách vang ra từ chiếc áo rỗng. Nước đen rỉ xuống, có thể làm ướt gói thường.</p>'+btn('check','Lùi lại dò địa chỉ · +2′',true)+btn('rush','Lách qua ngay')
  }else if(modal==='end'){
   panel.innerHTML='<h2>Chốt '+b.n+' / '+s.orders.length+' đơn?</h2><p>Gói chưa giao trả về quán. Vật tư đã dùng vẫn tính phí.</p>'+btn('finish','Chốt ca',true)+btn('resume','Đi tiếp')
  }else if(modal==='order'){
   const i=+key.slice(4),j=jobs[i],o=s.orders.find(o=>o.i===i)
   panel.innerHTML='<small>'+j.name.toUpperCase()+'　/　'+j.who.toUpperCase()+'</small><h2>“'+j.tip+'”</h2>'+(o.status==='new'?'<p>Gói thường giữ '+j.max+' phút. Còn '+s.stock+' lớp chống nước, mỗi lớp thêm 6 phút.</p>'+btn('wrap',j.pack+' · '+money(1),true,!s.stock||!s.wallet.xu)+btn('plain','Gói thường'):'<p>'+(o.wet?'Gói bị ướt':s.minute-o.at>j.max+(o.wrap?6:0)?'Đã quá hạn giữ hàng':'Hàng còn tốt')+' · Thân tình '+s.relation[i]+'</p>'+[btn('right',j.good),btn('wrong',j.bad)].sort((a,b)=>i===1?b.localeCompare(a):a.localeCompare(b)).join(''))+btn('resume','Đóng')
  }else{
   foot.innerHTML=btn(key?'order':'map',key?(key.startsWith('pack')?'Gói ':'Giao ')+jobs[+key.slice(4)].name:'Xem tuyến',!!key)+btn('end','Tan ca',b.n===s.orders.length)
   if(modal==='map'){
    foot.innerHTML=''
    panel.innerHTML='<small>ĐƯỜNG BẾN　/　TỪ TRÁI SANG PHẢI</small><h2>Cơm → Xe bánh mì → Bến</h2><p>Qua bến gặp Ông Sáu, rồi Hoa, cuối đường là tiệm sửa xe. Chú Bảy ở xe bánh mì.</p><p>Kéo cần ngang để lái. Tới cầu nối, kéo lên hoặc xuống để rẽ. Bàn phím dùng A D và W S. Đồng hồ chỉ chạy khi đi và chọn hành động.</p>'+btn('resume','Đi tiếp',true)
   }
  }
 }
 if(canWalk())controls.refresh()
 else resetDrive()
}
async function update(fn){
 if(busy)return
 busy=true;dir=0;dirty=false
 let next=structuredClone(s)
 try{
  fn(next)
  if(await save(s.rev,next)){const previous=s;s=next;publish(previous,s)}
  else{s=load();say('Đã tải ca mới hơn từ tab khác.')}
 }catch(e){console.error(e);alert('Không lưu được ca. Kiểm tra quyền lưu của trình duyệt.')}
 modal='';busy=false;render()
}
root.addEventListener('click',e=>{
 const k=e.target.dataset.k
 if(!k||busy)return
 const key=here(s)
 if(['order','map','end','resume'].includes(k)){modal=k==='resume'?'':k;render();return}
 update(n=>{
  if(k==='begin')begin(n,getShift(s.day))
  if(k.startsWith('job'))toggle(n,+k.at(-1))
  if(k==='go')start(n)
  if(k==='back')leave(n)
  if(k==='finish'&&modal==='end')closeShift(n)
  if(modal==='fork'||modal==='echo'){
   act(n,key,k)
   say(({wait:'Đường thông rồi.',ask:'Kéo cần lên để qua chốt',alley:'Kéo cần xuống để qua cầu gỗ',check:'Không có nhà nào ở đây…',rush:'Đã qua màn nước.'})[k])
  }
  if(modal==='order'){
   let j=jobs[+key.slice(4)]
   act(n,key,k==='right'||k==='wrap')
   say(key.startsWith('give')?j.who+' · '+(k==='right'?j.yes:j.no):'Đã lấy '+j.name+' · '+j.tip)
  }
 })
},{signal});
function canWalk(){return s.phase==='street'&&!modal&&!busy}
function resetDrive(){crossed=0;dir=0;axis.x=axis.y=0;controls.reset()}
function stop(){dir=0;if(dirty&&!closed&&canWalk())update(()=>{})}
function pauseDrive(){resetDrive();stop()}
real.addEventListener('blur',pauseDrive,{signal})
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseDrive()},{signal})
real.addEventListener('keydown',e=>{if(closed||!canWalk())return;if(e.key!=='Tab')e.stopImmediatePropagation();
 if(['ArrowRight','d','D','ArrowLeft','a','A'].includes(e.key)){dir=['ArrowRight','d','D'].includes(e.key)?1:-1}
 if(['ArrowUp','ArrowDown','w','s','W','S'].includes(e.key)){dir=['ArrowUp','w','W'].includes(e.key)?-2:2}
 if(e.key==='e'&&here(s)){modal='order';dir=0;render()}
},{capture:true,signal});
real.addEventListener('keyup',e=>{if(/^(ArrowRight|ArrowLeft|ArrowUp|ArrowDown|a|d|w|s)$/i.test(e.key))stop()},{capture:true,signal});
let prior=-1,lastPaint='',paintTime=0
function frame(t){if(closed)return;
 const dt=Math.min(50,t-last);last=t
 let walking=false
 // The delivery road is a set of lanes joined only at the two quays.
 // Follow the stronger axis there, and finish a crossing before driving on.
 const across=atQuay(s)&&s.route&&(!paths.includes(s.z)||Math.abs(axis.y)>Math.abs(axis.x))
 const motion=dir||(across?2*Math.sign(axis.y):Math.sign(axis.x))
 const throttle=dir?1:Math.abs(across?axis.y:axis.x)
 if(canWalk()&&motion&&throttle>.08){
  let old=s.x,z=s.z
  if(Math.abs(motion)===2)cross(s,Math.sign(motion)*dt*.214*throttle)
  else {face=motion;move(s,motion*dt*.275*throttle)}
  steps+=Math.abs(s.x-old)+Math.abs(s.z-z);walking=s.x!==old||z!==s.z;if(walking)dirty=true
  let key=here(s)
  if(z!==s.z&&s.z===0){crossed=Math.sign(axis.y);axis.y=0}
  if(['fork','echo'].includes(key)||!walking||(z!==s.z&&paths.includes(s.z))){stop()}
  else if(near!==key)render()
 }
 if(s.phase==='street'&&!modal){
  if(prior!==Math.floor(s.minute)){hud();prior=Math.floor(s.minute)}
  let msg=t<until?notice:here(s)?(matchMedia('(pointer:coarse)').matches?'':'E · ')+(here(s).startsWith('pack')?'Nhận hàng tại quầy':'Đã đến nhà khách'):s.orders.every(o=>o.status==='done')?'Đã đủ đơn · Có thể tan ca':'Kéo cần sang trái hoặc phải để lái xe'
  if(atQuay(s)&&s.route){
   if(s.z)msg=paths.includes(s.z)?((s.x===560?'Đi phải →':'← Đi trái')+'   ·   Về phố '+(s.z>0?'↑':'↓')):'Đi tiếp '+(s.z>0?'↓':'↑')+' hoặc quay lại'
   else if(!openRoad(s))msg=(s.permit?'↑ qua chốt   ·   ':'')+'↓ xuống cầu gỗ'+(s.x===1100?'   ·   → tới nhà khách':'')
  }else if(s.z)msg=s.z>0?'Cầu gỗ   /   Đường vòng':'Bờ kè   /   Lối qua chốt'
  if(hint.textContent!==msg)hint.textContent=msg
 }
 if(walking||!lastPaint||lastPaint!==s.phase+':'+s.x+':'+s.rev+':'+W+':'+H||t-paintTime>(canWalk()?51:125)){scene(t,walking);lastPaint=walking?'':s.phase+':'+s.x+':'+s.rev+':'+W+':'+H;paintTime=t}
 if(new URL(performance.getEntriesByType("navigation")[0]?.name||location.href).searchParams.has("reviewQA"))shell.dataset.pose=JSON.stringify({x:s.x,z:s.z,busy,modal,phase:s.phase});
 requestAnimationFrame(frame)
}
render();requestAnimationFrame(frame)

return true;}
