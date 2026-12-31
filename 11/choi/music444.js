// QUẬN 444 — Hệ thống nhạc nền nhiều thể loại (Alpha 4.0 + audio pass).
// Mọi bài procedural ở đây là sáng tác gốc, tổng hợp trực tiếp bằng Web Audio API (không tải file, không giọng nói).
// Hai bản nhạc MP3 gốc (hem-444-midnight, cong-b3-low-frequency) vẫn được giữ và xoay vòng cùng các bài mới.
// File này nạp SAU district25.js; nó chỉ bọc (wrap) các hàm âm thanh/màn hình, không đổi logic chơi hay dữ liệu lưu.
(function(){
'use strict';
const W=typeof window!=='undefined'?window:{};
const AC=W.AudioContext||W.webkitAudioContext;
const PREF='qt444-music-v1'; // chỉ lưu vị trí xoay vòng bài nhạc, tách riêng khỏi save chính qt444-living-v1
const mtof=m=>440*Math.pow(2,(m-69)/12);
let rng=1;const rnd=()=>{rng=(rng*16807)%2147483647;return (rng-1)/2147483646};

// ---------- Danh sách bài nhạc ----------
const TRACKS={
 'mp3:hem':{name:'Hẻm 444 Lúc Nửa Đêm',genre:'beat hip-hop gốc',file:'assets/hem-444-midnight.mp3'},
 'mp3:b3':{name:'Cống B3 Tần Số Thấp',genre:'beat hip-hop gốc',file:'assets/cong-b3-low-frequency.mp3'},
 'mp3:hqcafe':{name:'Cà Phê 4 Giờ Sáng',genre:'lo-fi boom bap',file:'assets/hq-ca-phe-4-gio-sang.mp3'},
 'mp3:maiton':{name:'Mái Tôn Ướt',genre:'trap nửa nhịp',file:'assets/mai-ton-uot.mp3'},
 'mp3:ongthep':{name:'Ống Thép B3',genre:'industrial kim loại',file:'assets/ong-thep-b3.mp3'},
 'mp3:momcong':{name:'Mồm Cống Thức Giấc',genre:'nhạc đánh trùm',file:'assets/mom-cong-thuc-giac.mp3'},
 lofi:{name:'Đèn Vàng Trụ Sở',genre:'lo-fi boom bap',bpm:84,swing:.2,gain:.4},
 trap:{name:'Hẻm Ướt',genre:'trap đêm',bpm:140,swing:0,gain:.28},
 phonk:{name:'Chuông Đồng Rỉ Sét',genre:'phonk chuông bò',bpm:132,swing:.08,gain:.56},
 dub:{name:'Ống Rỉ B3',genre:'industrial dub',bpm:72,swing:.1,gain:.37},
 dnb:{name:'Va Chạm',genre:'drum & bass',bpm:172,swing:0,gain:.5},
 techno:{name:'Nhịp Quái',genre:'industrial techno',bpm:134,swing:0,gain:.8},
 duel:{name:'Ván Bài Ba Lượt',genre:'ngũ cung căng thẳng',bpm:96,swing:.12,gain:1.25},
 // Alpha 4.1 (ChatGPT): 4 vòng lặp MP3 gốc, giờ chung một bộ chọn nhạc
 'mp3:fossil':{name:'Hóa Thạch Menu',genre:'nhạc nền gốc',file:'assets/q444/menu-fossil.mp3'},
 'mp3:iron':{name:'Sắt Va Chạm',genre:'nhạc giao chiến gốc',file:'assets/q444/combat-iron.mp3'},
 'mp3:pressure':{name:'Áp Suất Trùm',genre:'nhạc trùm gốc',file:'assets/q444/boss-pressure.mp3'},
 'mp3:tape':{name:'Băng Đấu Bài',genre:'nhạc đấu bài gốc',file:'assets/q444/duel-tape.mp3'},
 // Alpha 5: nền cho các cuộn băng cốt truyện
 bang:{name:'Băng 04:44',genre:'ambient băng từ',bpm:60,swing:0,gain:.9},
};
// Bối cảnh -> danh sách bài xoay vòng
const PLAYLIST={
 menu:['mp3:hem','mp3:fossil'],
 hq:['mp3:hqcafe','lofi'],
 street:['mp3:hem','mp3:maiton','trap','phonk'],
 b3:['mp3:b3','mp3:ongthep','dub'],
 market:['phonk','mp3:maiton','trap'],
 port:['mp3:ongthep','dub','mp3:b3'],
 combat:['dnb','mp3:iron'],
 boss:['mp3:momcong','techno','mp3:pressure'],
 duel:['duel','mp3:tape'],
 story:['bang'],
};

// ---------- Trạng thái ----------
const M={ctx:null,master:null,comp:null,noise:null,shaper:null,cur:null,curId:null,context:null,uiCtx:'menu',
 rot:{},picked:{},combatT:0,inCombat:false,stingerUntil:0,lastToast:'',fadeTimer:null,timer:null,poll:null};
try{const p=JSON.parse(localStorage.getItem(PREF)||'{}');if(p?.rot&&typeof p.rot==='object'&&!Array.isArray(p.rot))M.rot=p.rot}catch(e){}
function savePref(){try{localStorage.setItem(PREF,JSON.stringify({rot:M.rot}))}catch(e){}}

function ensure(){
 if(M.ctx||!AC)return M.ctx;
 try{
  const c=new AC();M.ctx=c;
  M.comp=c.createDynamicsCompressor();M.comp.threshold.value=-14;M.comp.ratio.value=4;M.comp.attack.value=.005;M.comp.release.value=.2;
  M.master=c.createGain();M.master.gain.value=.0001;M.master.connect(M.comp).connect(c.destination);
  const len=c.sampleRate*1.5,b=c.createBuffer(1,len,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;M.noise=b;
  M.shaper=curve(18);
  if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('visibilitychange',()=>{try{document.hidden?c.suspend():c.resume()}catch(e){}});
 }catch(e){M.ctx=null}
 return M.ctx;
}
function curve(k){const n=1024,a=new Float32Array(n);for(let i=0;i<n;i++){const x=i*2/n-1;a[i]=(1+k)*x/(1+k*Math.abs(x))}return a}

// ---------- Nhạc cụ tổng hợp ----------
function env(g,t,a,peak,dec,sus=0){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,peak),t+a);g.gain.exponentialRampToValueAtTime(Math.max(.0001,sus||.0001),t+a+dec)}
function osc(type,f,t,end){const o=M.ctx.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);o.start(t);o.stop(end+.05);return o}
function noiseSrc(t,dur){const s=M.ctx.createBufferSource();s.buffer=M.noise;s.start(t,Math.random()*.8);s.stop(t+dur+.05);return s}
function filt(type,f,q=1){const b=M.ctx.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;return b}
const I={
 kick(out,t,{v=.9,f0=140,f1=42,d=.42,drive=false}={}){const c=M.ctx,o=osc('sine',f0,t,t+d),g=c.createGain();o.frequency.exponentialRampToValueAtTime(f1,t+d*.35);env(g,t,.003,v,d);
  if(drive){const s=c.createWaveShaper();s.curve=M.shaper;o.connect(s).connect(g)}else o.connect(g);g.connect(out)},
 snare(out,t,{v=.45,tone=190,d=.18,hp=1200}={}){const c=M.ctx,n=noiseSrc(t,d),f=filt('highpass',hp),g=c.createGain();env(g,t,.002,v,d);n.connect(f).connect(g).connect(out);
  const o=osc('triangle',tone,t,t+.09),g2=c.createGain();o.frequency.exponentialRampToValueAtTime(tone*.6,t+.08);env(g2,t,.002,v*.6,.09);o.connect(g2).connect(out)},
 clap(out,t,{v=.4}={}){const c=M.ctx,g=c.createGain(),f=filt('bandpass',1500,1.4);for(let k=0;k<3;k++){const n=noiseSrc(t+k*.011,.03),gk=c.createGain();env(gk,t+k*.011,.001,v*(k===2?1:.6),k===2?.16:.02);n.connect(gk).connect(f)}f.connect(g).connect(out);g.gain.value=1},
 hat(out,t,{v=.12,open=false,hp=7500}={}){const c=M.ctx,d=open?.24:.045,n=noiseSrc(t,d),f=filt('highpass',hp),g=c.createGain();env(g,t,.001,v,d);n.connect(f).connect(g).connect(out)},
 rim(out,t,{v=.3,f=820}={}){const c=M.ctx,o=osc('square',f,t,t+.05),b=filt('bandpass',f*1.6,6),g=c.createGain();env(g,t,.001,v,.045);o.connect(b).connect(g).connect(out)},
 tom(out,t,{v=.5,f=110,d=.35}={}){const c=M.ctx,o=osc('sine',f*1.6,t,t+d),g=c.createGain();o.frequency.exponentialRampToValueAtTime(f,t+.08);env(g,t,.004,v,d);o.connect(g).connect(out)},
 bass808(out,t,m,{v=.7,d=.8,glide=null,gd=.12}={}){const c=M.ctx,o=osc('sine',mtof(m),t,t+d),s=c.createWaveShaper(),g=c.createGain();s.curve=curve(2.5);
  if(glide!=null){o.frequency.setValueAtTime(mtof(glide),t);o.frequency.exponentialRampToValueAtTime(mtof(m),t+gd)}
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.setValueAtTime(v,t+d*.6);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(s).connect(g).connect(out)},
 sub(out,t,m,{v=.4,d=.5,type='sine',lp=500}={}){const c=M.ctx,o=osc(type,mtof(m),t,t+d),f=filt('lowpass',lp),g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.015);g.gain.setValueAtTime(v,t+d*.75);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(f).connect(g).connect(out)},
 reese(out,t,m,{v=.32,d=.6,lp=420}={}){const c=M.ctx,f=filt('lowpass',lp,2),g=c.createGain();for(const det of[-14,11]){const o=osc('sawtooth',mtof(m),t,t+d);o.detune.value=det;o.connect(f)}
  const o2=osc('sine',mtof(m-12),t,t+d);o2.connect(g);f.frequency.setValueAtTime(lp*.6,t);f.frequency.linearRampToValueAtTime(lp*1.5,t+d*.5);f.frequency.linearRampToValueAtTime(lp*.7,t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.02);g.gain.setValueAtTime(v,t+d*.8);g.gain.exponentialRampToValueAtTime(.0001,t+d);f.connect(g).connect(out)},
 acid(out,t,m,{v=.28,d=.14,cut=600,q=13,accent=false}={}){const c=M.ctx,o=osc('sawtooth',mtof(m),t,t+d+.05),f=filt('lowpass',cut,q),g=c.createGain();f.frequency.setValueAtTime(cut*(accent?3.2:2),t);f.frequency.exponentialRampToValueAtTime(Math.max(80,cut*.5),t+d);
  env(g,t,.003,accent?v*1.4:v,d+.04);o.connect(f).connect(g).connect(out)},
 keys(out,t,ms,{v=.11,d=1.6,lp=1700,trem=4.5}={}){const c=M.ctx,f=filt('lowpass',lp,.7),g=c.createGain(),lfo=osc('sine',trem,t,t+d),lg=c.createGain();lg.gain.value=v*.25;lfo.connect(lg).connect(g.gain);
  for(const m of ms){const a=osc('sine',mtof(m),t,t+d),b=osc('triangle',mtof(m+12),t,t+d),gb=c.createGain();gb.gain.value=.25;a.connect(f);b.connect(gb).connect(f)}
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(v*.35,t+d*.5);g.gain.exponentialRampToValueAtTime(.0001,t+d);f.connect(g).connect(out)},
 pad(out,t,ms,{v=.07,d=3,lp=700,type='sawtooth'}={}){const c=M.ctx,f=filt('lowpass',lp,.8),g=c.createGain();for(const m of ms)for(const det of[-8,8]){const o=osc(type,mtof(m),t,t+d);o.detune.value=det;o.connect(f)}
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+d*.3);g.gain.setValueAtTime(v,t+d*.7);g.gain.linearRampToValueAtTime(.0001,t+d);f.connect(g).connect(out)},
 pluck(out,t,m,{v=.16,d=.5,type='triangle',lp=3000,bend=0}={}){const c=M.ctx,o=osc(type,mtof(m+bend),t,t+d),f=filt('lowpass',lp,1),g=c.createGain();if(bend)o.frequency.exponentialRampToValueAtTime(mtof(m),t+.09);env(g,t,.003,v,d);o.connect(f).connect(g).connect(out)},
 bell(out,t,m,{v=.08,d=1.2}={}){const c=M.ctx,g=c.createGain();for(const [r,a] of [[1,1],[2.76,.45],[5.4,.2]]){const o=osc('sine',mtof(m)*r,t,t+d),gk=c.createGain();env(gk,t,.002,v*a,d/r);o.connect(gk).connect(g)}g.gain.value=1;g.connect(out)},
 cowbell(out,t,m,{v=.14,d=.3}={}){const c=M.ctx,b=filt('bandpass',mtof(m)*1.5,2.5),g=c.createGain();for(const r of[1,1.48]){const o=osc('square',mtof(m)*r,t,t+d);o.connect(b)}env(g,t,.001,v,d);b.connect(g).connect(out)},
 metal(out,t,{v=.12,f=230,d=.9}={}){const c=M.ctx,b=filt('bandpass',f*3.1,8),g=c.createGain();for(const r of[1,1.37,2.11,2.93]){const o=osc('square',f*r,t,t+d);o.connect(b)}env(g,t,.001,v,d);b.connect(g).connect(out)},
 drip(out,t,{v=.07}={}){const c=M.ctx,f0=1400+Math.random()*900,o=osc('sine',f0,t,t+.12),g=c.createGain();o.frequency.exponentialRampToValueAtTime(f0*.45,t+.06);env(g,t,.002,v,.1);o.connect(g).connect(out)},
 crackle(out,t,{v=.05}={}){const c=M.ctx,n=noiseSrc(t,.008),f=filt('highpass',2500),g=c.createGain();env(g,t,.0005,v*(.4+Math.random()),.007);n.connect(f).connect(g).connect(out)},
 siren(out,t,{v=.05,d=1.6}={}){const c=M.ctx,o=osc('square',560,t,t+d),f=filt('lowpass',1800),g=c.createGain();o.frequency.linearRampToValueAtTime(880,t+d*.5);o.frequency.linearRampToValueAtTime(560,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.2);g.gain.linearRampToValueAtTime(.0001,t+d);o.connect(f).connect(g).connect(out)},
 swell(out,t,{v=.08,d=1.4,lp0=300,lp1=5000}={}){const c=M.ctx,n=noiseSrc(t,d),f=filt('bandpass',lp0,1.2),g=c.createGain();f.frequency.exponentialRampToValueAtTime(lp1,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+d*.95);g.gain.linearRampToValueAtTime(.0001,t+d);n.connect(f).connect(g).connect(out)},
};
function delayBus(out,time,fb,lp=2200,wet=.5){const c=M.ctx,i=c.createGain(),d=c.createDelay(2),f=c.createGain(),l=filt('lowpass',lp),w=c.createGain();d.delayTime.value=time;f.gain.value=fb;w.gain.value=wet;i.connect(d);d.connect(l).connect(f).connect(d);l.connect(w).connect(out);i.connect(out);return i}

// ---------- Sáng tác (mỗi bước = nốt móc kép, 16 bước/ô nhịp) ----------
const SONG={
 // Lo-fi boom bap: Am9 – Fmaj7 – Dm9 – E7(b9), piano điện rung nhẹ, tiếng đĩa than.
 lofi:{setup(o){return{dl:delayBus(o,.36,.3,1800,.35)}},step(o,n,t,s,x){const bar=(n>>4)%8,i=n&15,ch=[[57,60,64,67,71],[53,57,60,64,67],[50,53,57,60,64],[52,56,59,62,65]][bar&3],root=[45,41,38,40][bar&3];
  if(i===0)I.keys(x.dl,t,ch,{d:s*15});if(i===10&&bar%2)I.keys(x.dl,t,ch.slice(1),{v:.06,d:s*6});
  if(i===0||i===7&&bar%2||i===10)I.kick(o,t,{v:.75,f0:110,f1:45,d:.35});if(i===4||i===12)I.snare(o,t,{v:.32,tone:170,d:.2,hp:900});if(i===15&&bar===7)I.snare(o,t,{v:.16});
  if(i%2===0)I.hat(o,t,{v:i%4?.05:.08,hp:6500});if(i===0||i===10)I.sub(o,t,root,{v:.42,d:s*(i?5:8),type:'triangle',lp:300});if(i===6&&bar%2===0)I.sub(o,t,root+7,{v:.25,d:s*3,type:'triangle',lp:300});
  if(rnd()<.35)I.crackle(o,t+rnd()*s);const pent=[69,72,74,76,79,81];if(bar>=4&&[2,6,9,14].includes(i)&&rnd()<.5)I.pluck(x.dl,t,pent[(n*7+bar)%6],{v:.07,d:.6,type:'sine',lp:2000})}},
 // Trap đêm: E Phrygian, 808 lượn, hi-hat cuộn, chuông pluck có vang.
 trap:{setup(o){const mot=[];for(let k=0;k<8;k++)mot.push([0,1,3,5,7,8,10,12][Math.floor(rnd()*8)]);return{dl:delayBus(o,60/140*.75,.38,2600,.45),mot}},step(o,n,t,s,x){const bar=(n>>4)%8,i=n&15,root=[40,40,36,38][(bar>>1)&3];
  if(i===0&&bar%2===0)I.pad(o,t,[root+24,root+27,root+31],{v:.045,d:s*32,lp:650});
  if(i===0||i===7&&bar%2===0||i===10&&bar%2)I.kick(o,t,{v:.7,f0:120,f1:40,d:.3});
  if(i===0)I.bass808(o,t,root,{v:.62,d:s*7});else if(i===10)I.bass808(o,t,root+(bar%2?3:0),{v:.55,d:s*5,glide:root+12,gd:.1});else if(i===14&&bar%4===3)I.bass808(o,t,root+1,{v:.5,d:s*2,glide:root,gd:.08});
  if(i===8)I.clap(o,t,{v:.38});if(i===8)I.snare(o,t,{v:.18,hp:2000});
  if(i%2===0)I.hat(o,t,{v:.07});if(bar%2&&i>=12){I.hat(o,t+s/3,{v:.045});I.hat(o,t+s*2/3,{v:.05})}
  if(bar>=2&&i%4===2&&rnd()<.75){const k=x.mot[((n>>2)+bar)&7];I.bell(x.dl,t,64+k,{v:.05,d:.9})}}},
 // Phonk: giai điệu chuông bò F# thứ, kick méo, bass reese thấp.
 phonk:{setup(o){return{dl:delayBus(o,60/132*.5,.25,3000,.3)}},step(o,n,t,s,x){const bar=(n>>4)%8,i=n&15,riff=[[66,null,66,69,null,68,66,null,64,null,66,null,61,null,64,null],[66,null,66,69,null,71,73,null,71,null,69,null,68,null,64,null]][bar%2];
  if(i===0||i===6||i===10&&bar%2)I.kick(o,t,{v:.7,f0:130,f1:44,d:.28,drive:true});if(i===4||i===12)I.clap(o,t,{v:.34});
  if(i%2===0)I.hat(o,t,{v:.06});if(i%4===2)I.hat(o,t,{v:.05,open:true});
  if(bar>=2&&riff[i]!=null)I.cowbell(x.dl,t,riff[i],{v:.11,d:.22});
  const root=[42,42,38,40][(bar>>1)&3];if(i===0)I.reese(o,t,root,{v:.24,d:s*6,lp:380});if(i===8)I.reese(o,t,root,{v:.2,d:s*4,lp:330});
  if(i===0&&bar%4===0)I.pad(o,t,[54,57,61],{v:.035,d:s*60,lp:900,type:'triangle'})}},
 // Industrial dub: ống kim loại vang, nước nhỏ giọt, hợp âm skank chìm trong echo.
 dub:{setup(o){return{dl:delayBus(o,60/72*.75,.58,1400,.7)}},step(o,n,t,s,x){const bar=(n>>4)%8,i=n&15,root=[38,38,41,36][(bar>>1)&3];
  if(i===0)I.sub(o,t,root,{v:.42,d:s*9,lp:220});if(i===10)I.sub(o,t,root+(bar%2?5:0),{v:.36,d:s*5,lp:220});
  if(i===0||i===10&&bar%2)I.kick(o,t,{v:.7,f0:90,f1:38,d:.5});if(i===8)I.rim(x.dl,t,{v:.26,f:680});if(i===8&&bar%2)I.snare(x.dl,t,{v:.2,hp:1800});
  if(i===4||i===12)I.pluck(x.dl,t,root+24,{v:.06,d:.12,type:'sawtooth',lp:1200});if(i===4||i===12)I.pluck(x.dl,t,root+27,{v:.05,d:.12,type:'sawtooth',lp:1200});
  if(i%2===1)I.hat(o,t,{v:.025,hp:9000});if(rnd()<.06)I.drip(x.dl,t+rnd()*s);if(i===6&&bar%4===2)I.metal(x.dl,t,{v:.07,f:180+rnd()*90,d:1.4});
  if(i===0&&bar===0)I.pad(o,t,[root+12,root+19],{v:.04,d:s*120,lp:400,type:'triangle'})}},
 // Drum & bass khi giao chiến: nhịp break nhanh, bass reese, stab cảnh báo.
 dnb:{setup(o){return{}},step(o,n,t,s,x){const bar=(n>>4)%8,i=n&15,root=[38,38,41,36][(bar>>1)&3];
  if(i===0||i===10)I.kick(o,t,{v:.8,f0:150,f1:48,d:.25});if(i===4||i===12)I.snare(o,t,{v:.5,tone:210,d:.16});
  if([7,9,15].includes(i)&&rnd()<.45)I.snare(o,t,{v:.12,d:.07});I.hat(o,t,{v:i%2?.03:.06,hp:8500});if(i===14&&bar%2)I.hat(o,t,{v:.07,open:true});
  if(i===0)I.reese(o,t,root,{v:.28,d:s*6,lp:450});if(i===8)I.reese(o,t,root+(bar%2?3:0),{v:.24,d:s*3,lp:520});if(i===12&&bar%2===0)I.reese(o,t,root-2,{v:.22,d:s*3,lp:400});
  if(i===14&&bar%4===3)I.pad(o,t,[root+24,root+27,root+31],{v:.09,d:s*2,lp:2400});if(i===0&&bar===7)I.swell(o,t,{v:.06,d:s*16})}},
 // Industrial techno khi gặp boss: kick méo 4/4, acid bass, còi báo động.
 techno:{setup(o){const seq=[];for(let k=0;k<16;k++)seq.push(rnd()<.7?[0,0,0,3,7,10,12,-2][Math.floor(rnd()*8)]:null);return{seq,dl:delayBus(o,60/134*.75,.3,2000,.3)}},step(o,n,t,s,x){const bar=n>>4,i=n&15,root=[33,33,36,31][(bar>>2)&3];
  if(i%4===0)I.kick(o,t,{v:.85,f0:160,f1:46,d:.32,drive:true});if(i%4===2)I.hat(o,t,{v:.07,open:true,hp:6000});if(i%2===1)I.hat(o,t,{v:.03});if(i===4||i===12)I.clap(o,t,{v:.28});
  const k=x.seq[i];if(k!=null)I.acid(o,t,root+12+k,{v:.2,d:s*.9,cut:350+300*(1+Math.sin(n/48)),accent:i%8===6});
  if(i===0&&bar%2===0)I.metal(x.dl,t,{v:.08,f:120,d:1});if(i===0&&bar%4===0)I.siren(x.dl,t,{v:.035,d:s*14})}},
 // Ván bài: thang ngũ cung, gảy dây có lượn tiếng (gợi đàn dây Việt), tiếng tích tắc đồng hồ.
 duel:{setup(o){return{dl:delayBus(o,60/96*.5,.35,2400,.4)}},step(o,n,t,s,x){const bar=(n>>4)%8,i=n&15,sc=[57,60,62,64,67,69,72,74];
  if(i%4===0)I.rim(o,t,{v:i===0?.14:.08,f:i===0?1500:1200});if(i===0||i===6||i===10)I.tom(o,t,{v:.4,f:i===6?82:73});
  if(i===0&&bar%2===0)I.pad(o,t,[45,52],{v:.05,d:s*32,lp:500,type:'triangle'});
  if([0,3,6,8,11,14].includes(i)&&rnd()<.6){const m=sc[Math.floor(rnd()*sc.length)];I.pluck(x.dl,t,m,{v:.11,d:.7,type:'triangle',lp:2200,bend:rnd()<.4?2:0})}
  if(i===12&&bar%4===3)I.swell(o,t,{v:.03,d:s*4,lp0:800,lp1:3000})}},
};

SONG.bang={setup(o){return{dl:delayBus(o,.62,.55,1600,.6)}},step(o,n,t,s,x){const bar=(n>>4)%8,i=n&15,root=[38,37,41,36][(bar>>1)&3];
  if(i===0&&bar%2===0)I.pad(o,t,[root+12,root+19,root+22],{v:.05,d:s*32,lp:520,type:'triangle'});
  if(i===0)I.sub(o,t,root,{v:.26,d:s*14,lp:160});if(i===8&&bar%4===3)I.kick(o,t,{v:.35,f0:70,f1:34,d:.8});
  if(rnd()<.5)I.crackle(o,t+rnd()*s,{v:.03});if((i===6||i===13)&&rnd()<.35)I.bell(x.dl,t,[69,72,74,76,81][Math.floor(rnd()*5)],{v:.035,d:2.4});
  if(i===0&&bar===7)I.swell(o,t,{v:.03,d:s*16,lp0:200,lp1:2400})}};
// ---------- Phát/chuyển bài ----------
function fadeMp3(to,dur=1.2){const m=$m();if(!m)return;if(typeof setInterval!=='function'){try{m.volume=to;to>0?m.play():m.pause()}catch(e){}return}clearInterval(M.fadeTimer);const from=m.volume,t0=Date.now();if(to>0&&m.paused){try{m.play()?.then(()=>{if(typeof ldAudioUnlocked!=='undefined')ldAudioUnlocked=true;lbl()}).catch(()=>lbl())}catch(e){}}
 M.fadeTimer=setInterval(()=>{const k=Math.min(1,(Date.now()-t0)/(dur*1000));try{m.volume=Math.max(0,Math.min(1,from+(to-from)*k))}catch(e){}if(k>=1){clearInterval(M.fadeTimer);if(to===0)try{m.pause()}catch(e){}}},50)}
function $m(){try{return document.getElementById('music')}catch(e){return null}}
function lbl(){try{if(typeof ldMusicLabel==='function')ldMusicLabel()}catch(e){}}
function stopProc(fade=1.2){const c=M.ctx,p=M.cur;if(!p||!c)return;M.cur=null;const t=c.currentTime;try{p.out.gain.cancelScheduledValues(t);p.out.gain.setValueAtTime(p.out.gain.value,t);p.out.gain.linearRampToValueAtTime(0,t+fade)}catch(e){}setTimeout(()=>{try{p.out.disconnect()}catch(e){}},fade*1000+2500)}
function startProc(id,fade=1.2){const c=ensure();if(!c||!SONG[id])return;const out=c.createGain(),t=c.currentTime;const gv=TRACKS[id].gain||1;out.gain.setValueAtTime(0,t);out.gain.linearRampToValueAtTime(gv,t+fade);out.connect(M.master);
 rng=1+Math.floor(Math.random()*1e6);const x=SONG[id].setup(out);M.cur={id,out,x,n:0,next:t+.08,bpm:TRACKS[id].bpm,swing:TRACKS[id].swing||0}}
function tick(){const c=M.ctx,p=M.cur;if(!c||!p||c.state!=='running')return;const s=60/p.bpm/4;if(p.next<c.currentTime-.25)p.next=c.currentTime+.05;
 while(p.next<c.currentTime+.14){const sw=(p.n&1)?p.swing*s:0;try{SONG[p.id].step(p.out,p.n,p.next+sw,s,p.x)}catch(e){}p.n++;p.next+=s}}
function play(id,fade=1.2){if(M.curId===id)return;M.curId=id;const tr=TRACKS[id];
 if(tr&&tr.silent){fadeMp3(0,fade);stopProc(fade)}
 else if(tr&&tr.file){stopProc(fade);const m=$m();if(m&&m.getAttribute('src')!==tr.file){m.src=tr.file;m.loop=true;m.volume=0}fadeMp3(.36,fade)}
 else{fadeMp3(0,fade);stopProc(fade);startProc(id,fade)}
 if(tr&&['street','b3','market','port'].includes(M.context)&&M.lastToast!==id){M.lastToast=id;try{if(mode==='play')toast(tr.silent?'♪ Bài của bản đồ này đang chờ audio':'♪ '+tr.name+' · '+tr.genre)}catch(e){}}}
function pick(ctxName,advance){const list=PLAYLIST[ctxName]||PLAYLIST.menu;if(advance||M.picked[ctxName]==null){const r=((M.rot[ctxName]??-1)+1)%list.length;M.rot[ctxName]=r;M.picked[ctxName]=list[r];savePref()}return M.picked[ctxName]}

// Chọn bối cảnh nhạc từ trạng thái game hiện tại
function sceneOf(){
 let md='menu';try{md=mode}catch(e){}
 if(W.Q444Score?.hold())return M.context||'street';
 if(md==='play'||md==='pause'){
  // Alpha 5.1: module khác (bai444.js) có thể ép bối cảnh, ví dụ bản đồ bài hát phát đúng bài suốt cả màn.
  let chapter=null;if(M.hook)try{chapter=M.hook(md)}catch(e){}
  let st=0,bs=null,en=[],pl=null;try{st=stage;bs=boss;en=enemies;pl=player}catch(e){}
  if(bs&&bs.awake&&!bs.dead)return chapter&&PLAYLIST[chapter]?chapter:'boss';
  // Vào nhạc giao chiến khi thật sự có đánh nhau (quái mất máu hoặc người chơi mất máu), không chỉ vì đứng gần quái.
  // Compare the same actors, never the sum of a changing wave or a swapped hero.
  let room=null,group=[];
  try{room=Q4.spec;group=party}catch{}
  if(!M.hp||room!==M.room){M.room=room;M.hp=new WeakMap();M.firstHit=null;M.inCombat=false}
  const now=M.ctx?M.ctx.currentTime:Date.now()/1000;
  let hurt=false;
  for(const e of [...(en||[]),...group]){
   if(!e||!Number.isFinite(e.hp))continue;
   const last=M.hp.get(e);
   if(last!==undefined&&e.hp<last-.01)hurt=true;
   M.hp.set(e,e.hp);
  }
  if(hurt){
   if(M.firstHit!=null&&now-M.firstHit<5.5)M.inCombat=true;
   M.firstHit=M.combatT=now;
  }else if(M.inCombat&&pl&&en?.some(e=>!e.dead&&Math.hypot(e.x-pl.x,e.y-pl.y)<205)){
   M.combatT=Math.max(M.combatT,now-6);
  }
  if(M.inCombat&&now-M.combatT>11)M.inCombat=false;
  if(chapter&&PLAYLIST[chapter])return chapter;
  if(M.inCombat)return 'combat';
  let zn=0;try{zn=typeof Q4!=='undefined'&&Q4.spec?(Q4.zone||0):0}catch(e){}
  return st===1?'b3':zn===2?'market':zn===3?'port':'street';
 }
 M.hp=null;M.firstHit=null;M.inCombat=false;
 if(M.force)return M.force;
 if(M.uiCtx==='duel'&&md!=='menu')return 'duel';
 if(md==='menu'||M.uiCtx==='menu')return 'menu';
 return M.uiCtx;
}
// One HTML element as a low-cost fallback. Never jump straight from one file to the next.
function mediaFallback(score,scene,force){
 const m=$m();if(!m)return;
 const id=score.cue(scene),url=score.path(id)+'?mix=783';
 const targetLevel=()=>score.level()*(score.mixGain?.(id)??.60),target=targetLevel();
 const t=Date.now();
 if(M.mediaRequest!==id){M.mediaRequest=id;M.mediaAt=t}
 if(M.mediaTimer){
  if(M.mediaTarget===id)return;
  clearTimeout(M.mediaTimer);M.mediaTimer=null;
  if(M.hadMedia)fadeMp3(target,.6);
 }
 function open(){
  const target=targetLevel();
  M.mediaTimer=null;
  let off=false;try{off=mute}catch{}
  if(off||M.score||M.mediaRequest!==id||!target||Date.now()<M.stingerUntil)return;
  if(m.getAttribute('src')!==url)m.src=url;
  m.loop=true;m.volume=0;M.curId=id;M.context=scene;
  M.hadMedia=true;M.mediaLevel=target;M.mediaSince=Date.now();
  m.onplaying=()=>{
   if(M.hadMedia&&M.curId===id&&Date.now()>=M.stingerUntil){
    m.onplaying=null;score.heard?.(id);
   }
  };
  fadeMp3(target,2.6);
 }
 if(!M.hadMedia){open();return}
 if(M.curId===id){
  if(M.mediaLevel!==target||force&&m.paused){M.mediaLevel=target;fadeMp3(target,.65)}
  return;
 }
 const sameSong=M.curId?.split('-')[0]===id.split('-')[0];
 if(t-M.mediaAt<(sameSong?550:2400)||t-M.mediaSince<6800)return;
 M.mediaTarget=id;fadeMp3(0,1.9);M.mediaTimer=setTimeout(open,1960);
}
// The opening cinematic is scored with the existing original instrumental.
 // It owns the music bus until the first story sequence/training hands back.
 // No radio catalogue segment or vocal may bleed into this window.
function openingRefresh(muted,score){
 const m=$m();if(!m)return;
 const level=muted?0:.36*(score?.state?.().volume??60)/100;
 const file=TRACKS['mp3:hem'].file;
 if(m.getAttribute('src')!==file){clearInterval(M.fadeTimer);m.pause();m.src=file;m.loop=true;m.volume=0;M.openingLevel=null}
 M.context='opening';M.curId='mp3:hem';
 if(level<=0){clearInterval(M.fadeTimer);m.volume=0;m.pause();M.openingLevel=0;return}
 if(M.openingLevel!==level||m.paused){M.openingLevel=level;fadeMp3(level,.24)}
}
function beginOpening(){
 if(M.opening)return;
 M.opening=true;M.openingLevel=null;
 clearTimeout(M.mediaTimer);M.mediaTimer=null;clearInterval(M.fadeTimer);
 W.Q444Score?.stop(.08);stopProc(.08);M.score=false;M.hadMedia=false;
 M.mediaRequest=M.mediaTarget=null;M.curId=M.context=null;
 const m=$m();if(m){m.pause();m.volume=0}
 refresh(true);
}
function endOpening(){
 if(!M.opening)return;
 M.opening=false;M.openingLevel=null;clearInterval(M.fadeTimer);
 const m=$m();if(m){m.pause();m.volume=0}
 M.curId=M.context=null;M.lastLevel=null;refresh(true);
}
function refresh(force){
 let muted=false;try{muted=mute}catch(e){}
 if(M.opening){openingRefresh(muted,W.Q444Score);return}
 if(muted){M.lastLevel=null;W.Q444Score?.stop(.08);if(M.master&&M.ctx)M.master.gain.setTargetAtTime(.0001,M.ctx.currentTime,.05);return}
 if(Date.now()<M.stingerUntil)return;
 const score=W.Q444Score;
 if(score){
  if(!score.level()){
   if(M.score||M.hadMedia){
    score.stop(.12);M.lastLevel=null;M.score=false;M.hadMedia=false;
    clearTimeout(M.mediaTimer);M.mediaTimer=null;M.curId=M.context=null;fadeMp3(0,.18);
   }
   return;
  }
  // Radio 444 temporarily owns the music bus until its preview ends.
  if(document.getElementById('life72')?.classList?.contains('playing72'))return;
 }
 const sc=sceneOf();
 if(score&&M.ctx?.state==='running'){
  const id=score.update(sc,M.ctx,M.master);
  if(id){
   if(!M.score){stopProc(.25);fadeMp3(0,.32);M.hadMedia=false;M.lastLevel=null}
   M.score=true;M.context=sc;M.curId=id;
   const level=score.level();
   if(level!==M.lastLevel){M.master.gain.setTargetAtTime(level,M.ctx.currentTime,.38);M.lastLevel=level}
   try{if(!ldAudioUnlocked){ldAudioUnlocked=true;lbl()}}catch{}
   return;
  }
  if(M.score){M.score=false;M.curId=M.context=null}
 }else if(score&&M.ctx&&M.ctx.state!=='running')return;
 if(score){mediaFallback(score,sc,force);return}
 if(sc!==M.context||force){let lc=null;try{lc=ldContract}catch(e){}const enteringZone=(sc==='street'||sc==='b3'||sc==='market'||sc==='port')&&lc!==M.lastContract;if(enteringZone)M.lastContract=lc;if(enteringZone&&M.picked.boss!=null)pick('boss',true);if(enteringZone)M.lastToast='';M.context=sc;play(score?score.cue(sc):pick(sc,enteringZone&&M.picked[sc]!=null))}
 {const tr=TRACKS[M.curId],m=$m();let un=false;try{un=ldAudioUnlocked}catch(e){}if(tr&&tr.file&&m&&m.paused&&un)fadeMp3(.36,.8)}
 if(M.master&&M.ctx&&M.ctx.state==='running'){M.master.gain.setTargetAtTime(.55,M.ctx.currentTime,.1);try{if(!ldAudioUnlocked){ldAudioUnlocked=true;lbl()}}catch(e){}}
}
function stinger(win){const c=ensure();let muted=false;try{muted=mute}catch(e){}if(!c||muted)return;if(W.Q444Score){W.Q444Score.finish();return}M.stingerUntil=Date.now()+(win?4200:3600);fadeMp3(0,.6);stopProc(.6);M.curId=null;M.context=null;
 const out=c.createGain();out.gain.value=win?1.5:.8;out.connect(M.master);const t=c.currentTime+.15,dl=delayBus(out,.3,.35,2500,.4);M.master.gain.setTargetAtTime(.55,c.currentTime,.05);
 if(win){[57,60,64,69,72,76].forEach((m,k)=>I.pluck(dl,t+k*.11,m,{v:.13,d:.9,type:'triangle',lp:3500}));I.pad(out,t+.6,[57,64,69,72],{v:.06,d:3,lp:1600,type:'triangle'});I.bell(dl,t+.66,81,{v:.08,d:2.6});I.kick(out,t+.66,{v:.6,f0:100,f1:40,d:.6})}
 else{[64,63,58,52].forEach((m,k)=>I.pluck(dl,t+k*.32,m,{v:.12,d:.8,type:'sawtooth',lp:900}));I.sub(out,t+1.2,28,{v:.4,d:2.2,lp:180});I.swell(out,t,{v:.04,d:1.6,lp0:2000,lp1:200})}
 setTimeout(()=>{try{out.disconnect()}catch(e){}},8000)}

// ---------- Bọc các hàm có sẵn (giữ nguyên hành vi cũ) ----------
function wrap(name,before,after){try{const f=W[name]||eval(name);if(typeof f!=='function')return;const g=function(){before&&before.apply(this,arguments);const r=f.apply(this,arguments);after&&after.apply(this,arguments);return r};
 eval(name+'=g')}catch(e){}}
// Ghi đè ldStartMusic: không còn chỉ 2 bài cố định theo khu vực; bộ chọn bối cảnh quyết định.
try{ldStartMusic=function(){try{q444Ctx=q444MusicContext(stage)}catch(e){}let muted=false;try{muted=mute}catch(e){}if(muted)return;const c=ensure();if(c&&c.state!=='running')c.resume().then(()=>{refresh(true)}).catch(()=>{});refresh(true)}}catch(e){}
wrap('menu',()=>{M.uiCtx='menu'});
wrap('ldHQ',()=>{M.uiCtx='hq'});
wrap('ldBoard',()=>{M.uiCtx='hq'});
wrap('ldCards',()=>{M.uiCtx='hq'},()=>refresh());
wrap('ldDuelScreen',()=>{M.uiCtx='duel'},()=>refresh());
wrap('finish',(win)=>{let ok=true;try{ok=mode!=='end'}catch(e){}if(ok){M.uiCtx='hq';stinger(!!win)}});
wrap('toggleMute',null,()=>{let muted=false;try{muted=mute}catch(e){}if(muted){clearTimeout(M.mediaTimer);M.mediaTimer=null;M.hadMedia=false;M.lastLevel=null;W.Q444Score?.stop(.08);stopProc(.3);M.curId=null;M.context=null;fadeMp3(0,.3)}else refresh(true)});

// Alpha 5.3: bỏ phím N đổi bài tự do (nhạc game theo catalog của QUÁI! Lê Duy, gắn theo bản đồ/bối cảnh).

if(typeof setInterval==='function'){
 if(AC)M.timer=setInterval(tick,25);
 M.poll=setInterval(()=>{if(M.ctx||M.hadMedia)refresh()},400);
}

// Công cụ nghe thử/kiểm tra: Q4Music.preview('trap'), Q4Music.list(), Q4Music.state()
W.Q4Music={TRACKS,PLAYLIST,SONG,I,sceneOf,refresh,stinger,beginOpening,endOpening,
 saveRotation(catalog){M.rot.catalog=catalog;savePref()},
 preview(id){const c=ensure();if(!c)return false;W.Q444Score?.stop();M.score=M.hadMedia=false;clearTimeout(M.mediaTimer);M.mediaTimer=null;c.resume();M.stingerUntil=Date.now()+864e5;M.curId=null;play(id,.5);M.master.gain.setTargetAtTime(.55,c.currentTime,.05);return true},
 release(){M.stingerUntil=0;M.context=null;M.curId=null;refresh(true)},
 // Ép một bối cảnh nhạc (ví dụ 'story' khi chiếu băng cốt truyện); force(null) để trả lại bộ chọn tự động.
 // Móc chọn bối cảnh khi đang chơi: fn(mode) trả tên danh sách phát hoặc null.
 hook(fn){M.hook=typeof fn==='function'?fn:null;M.context=null},
 force(name){M.force=name||null;M.context=null;try{if(name){const c=ensure();if(c&&c.state!=='running')c.resume().catch(()=>{})}}catch(e){}refresh(true)},
 list(){return Object.keys(TRACKS).map(k=>k+' — '+TRACKS[k].name+' ('+TRACKS[k].genre+')')},
 state(){return{context:M.context,track:M.curId,ui:M.uiCtx,running:M.ctx?.state}},
 _M:M};
})();
