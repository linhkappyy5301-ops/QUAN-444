// Quận 444 · Tủ áo 18. A dye ramp keeps the woodcut hatching on the
// approved figures. Regalia moves with head, shoulder and attack phase.
// No writes to inventory, damage, stamina, timers or progression.
(()=>{
'use strict';
const G=globalThis, {sin,cos,PI}=Math;
const F='bao-luc-va-nghe-thuat',S='thien-menh-anh-hung',A='khong-ngay-tro-ve',T='thien-dieu-xuan-ve',J='en-sieu-thanh',K='tiet-thanh-minh',B='bach-kim';
const themes={
 'lan-go-cua':['99291E','DF611E','FFBC45','92231A'],
 'rap-deo-vai':['85441E','CF692B','FFE695','E1A236'],
 'dieu-ca-nguoc-gio':['1A3F58','FFE9B3','95F5FF','207794'],
 // Native fabric, piping, enamel, evolved fabric
 'hac-hoa':['495067','aa3535','ffb06e','423740'],
 'hip-hop':['ce7c32','363944','ffca4c','784632'],
 'qua-tai':['594433','e85621','ffbf4c','96382a'],
 'anh-hung':['427350','ca4124','ffe29a','bf9036'],
 'ben-cang':['28435e','4793a1','b7edec','36767a'],
 [S]:['dcc599','bd4e26','ffe791','e8c35b'],
 [A]:['9a272c','351f2c','abe053','542137'],
 [F]:['604247','de4524','7bfcf0','ca5131'],
 'xuan-ve':['9f385d','e97b9c','ffe7cc','ead1cb'],
 'dung-may':['57616a','6898a1','88e6ef','848981'],
 'dung-hao':['edd396','459875','adfcc1','5cac87'],
 'dung-long':['b4402d','da8f38','ffe090','cf8834'],
 'linh-bang':['6397ae','355774','c9fbff','8fd8ee'],
 'linh-hoa':['c1392c','c65535','ffd27b','d7582b'],
 'linh-hoang':['bd8240','663131','fee196','eab14a'],
 'linh-loi':['8f53ae','29869b','82edff','467c9f'],
 'trang-non':['9884ad','665578','ffecd8','d5b4e9'],
 [T]:['eddfc9','326c64','94ffdf','69d0af'],
 [J]:['3170af','19337b','5bfaff','3a96c0'],
 [K]:['76365e','d83687','ff85ce','843169'],
 [B]:['e8e1ce','68869b','b4fff4','b8d3d4']
};
const ink='#170f10',bronze='#a76537',gold='#e2ad60',ivory='#fce4ab',steel='#433737';
const current=i=>{
 const q=G.Q444Skins;
 return !q?'original':(i===3||i===4?q.currentGuest(i):[q.current,q.currentDung,q.currentLinh,,,q.currentDacol][i])||'original';
};
function ramp(hex){
 const rgb=[1,3,5].map(p=>parseInt(hex.slice(p,p+2),16)),lut=[];
 for(let v=0;v<256;v++){
  const f=v/135;
  lut.push(rgb.map((a,j)=>Math.round(f<1?([12,8,9][j]*(1-f)+a*f):a+(255-a)*(v-135)/120)));
 }
 return lut;
}
// Cloth from the original ink value, paper highlights split from metal.
// Leave the faces, signature green glass, hands and boot soles unpainted.
function dye(im,n,d){
 const cv=document.createElement('canvas'),W=cv.width=im.naturalWidth||im.width,H=cv.height=im.naturalHeight||im.height;
 cv.v10Inked=true;
 const c=cv.getContext('2d',{willReadFrequently:true});
 c.drawImage(im,0,0);
 let pic;
 try{pic=c.getImageData(0,0,W,H)}catch{return cv}
 const slate=ramp('#263c59'),onyx=ramp('#242937'),hero=ramp('#2c9158'),paper=ramp('#e9d7cc'),rose=ramp('#ed3e9e'),brass=ramp('#c1863c');
 const a=pic.data,coat=ramp(d.cloth),ed=ramp(d.edge),spark=ramp(d.light);
 for(let y=0,p=0;y<H;y++)for(let x=0;x<W;x++,p+=4){
  if(!a[p+3])continue;
  const r=a[p],g=a[p+1],b=a[p+2],v=(r*3+g*5+b*2)/10;
  if(v<23)continue;
  let sel=coat,m=.78,k=1;
  if(n===0||n===1){
   if(y<(n?140:135)||y>426){
    if(n&&y<141&&!(g>r*.82&&g>b*1.22)&&!(r>g*1.37&&y>86)&&v>31){
     sel=d.id===S?paper:d.id==='xuan-ve'?ed:coat;
     k=d.id==='xuan-ve'||d.id===S?1.74:1.24;m=.86
    }else if(!n&&y<85&&(d.id===A||d.id===S||d.id==='hip-hop')&&v>29){
     sel=d.id===S?paper:spark;k=1.83;m=.86
    }else continue;
   }else if(y<190&&r>1.7*g){sel=ed;m=n?.36:.75}
   else if(!n&&y>304&&y<351&&r>145&&r>1.12*g)continue;
   else if(y>320){m=.5;k=.76}
   else if(n&&g>r*.95&&g>b*1.28)sel=spark;
   else if(x>112&&x<173&&y<274)sel=ed;
   else if(n&&y>235&&x<107)sel=ed;
   else if((!n&&x<97||n&&x<126)&&y<237&&v>135)sel=spark;
   if(y>=143&&y<305&&sel===coat){k=d.id===S||d.id==='hip-hop'?1.64:1.3;m=.91}
   if(n&&d.id==='hip-hop'&&x<119&&y>170&&y<265){sel=brass;k=1.65}
   if(n&&d.id==='anh-hung'&&y>185&&y<303){sel=hero;k=1.17}
   if(d.id===F&&n&&y>179&&y<315&&v>142){sel=spark;k=1.23}
   if(d.id==='xuan-ve'&&y>190&&v>119)sel=paper;
  }else if(n===2){
   if(y>429||y>221&&y<289&&x>88&&r>155||y<148&&x>84&&x<211&&y>89-(x-84)*.35)continue;
   if(y<148){m=.82;sel=ed}
   if(y>301)m=.52;
   else {m=.89;k=1.32}
   if(d.id==='dung-hao'&&y<88&&x>60)sel=paper;
   if(d.id==='dung-may'&&y<86&&x>60){sel=brass;k=1.03}
   if(d.id==='dung-long'&&d.evo&&y>157&&y<275){sel=brass;k=1.52}
   if(y>156&&x<50||y>=202&&x>173)sel=ed;
   if(y>206&&x>192&&b>r*.8)sel=spark;
  }else if(n===3){
   if(y>424||x>89&&y>36&&y<165&&r>110||y>258&&y<313&&r>138&&x>60)continue;
   if(y<126&&x<161-(y>53?Math.min(30,(y-53)*1.05):0)&&d.evo&&d.id==='linh-bang'){sel=paper;m=.89;k=2.3}
   else if(y<122&&x<163-(y>53?Math.min(38,(y-53)*1.05):0)&&d.id==='linh-loi'){sel=coat;m=.86;k=1.92}
   else if(y<134&&x<163-(y>53?Math.min(38,(y-53)*1.05):0)&&d.id==='linh-hoa'){sel=coat;m=.89;k=1.84}
   else if(x<67&&y>105&&y<185||x>205){sel=spark;k=1.39;m=.94}
   else if(y<146){m=.62;sel=d.id==='linh-hoa'?coat:ed;k=1.08}
   else if(y>309)m=.54;
   else if(y>146&&x<103){sel=ed;k=1.24}
   else k=1.38;
  }else if(n===5){
   // Tiết Thanh Minh. Keep copper chain and compass, preserve the hand,
   // reserve mulberry for the mantle and enamel for the butterfly / flame.
   const hood=d.evo?x<269&&x>117&&y<134:x<224&&y<146;
   const fingers=d.evo?x>291&&y<39||y>86&&y<147&&x>68&&x<141:x>206&&x<258&&y>143&&y<181;
   const medallion=d.evo?x>201&&x<275&&y>123&&y<258:x>128&&x<202&&y>146&&y<274;
   const lamp=d.evo?x>310&&y>42&&y<152:x>209&&y>=180&&y<301;
   const flame=lamp&&(d.evo?x>323&&x<365&&y>82&&y<130:x>223&&x<263&&y>231&&y<282);
   if(!d.evo&&y>354||fingers||medallion&&g>b*1.47||lamp&&!flame)continue;
   if(hood){
    if(r>g*1.42&&g>b*1.57)continue;
    if(b<g&&g<r&&v<40)continue;
    sel=paper;k=2.13;m=.94;
   }else if(flame||g>1.6*b&&r>115||!d.evo&&x>230&&y<130){
    sel=rose;k=1.08;m=.98;
   }else if((d.evo?y<196:y<228)&&x<(d.evo?230:155)&&r>1.16*b){
    sel=paper;k=1.76;m=.91;
   }else{
    sel= r>b*1.46?rose:coat;k=1.27;m=.9;
   }
  }else if(n===4){
   if(d.evo){
    sel=v>147?paper:coat;
    if(d.id===T&&r>g*1.25&&v>128)sel=brass;
    if(d.id===J)sel=v>147?spark:ed;
    k=d.id===T?1.5:1.19;m=.94;
   }else{
    if((y<150&&x>45||y>145&&y<198&&x>97||y>249&&x<47)&&r>113&&r>g*1.13&&g>b*1.13)continue;
    sel=y<124?coat:y>=260?ed:x>88&&x<125?ed:coat;
    if(y>279&&x<30)sel=spark;
    if(d.id===J&&y<73){sel=spark;k=1.84}
    else if(d.id===T){
     k=y<120?2.65:y>260?1:1.91;
     if(y>143&&y<249&&x>88&&x<128)sel=ed;
    }else k=y<119?1.86:1.41;
    m=.91;
   }
  }else {
   if(!d.evo&&y<125&&x<160)continue;
   const temple=(d.evo?126:98)-Math.max(0,y-42)*.41;
   if(y<H*.36&&x>temple-7&&r>113&&r>g*1.13&&g>b*1.13&&y>45 ||
      y>84&&y<119&&x>(d.evo?79:46)&&r>1.2*g&&g>1.2*b ||
      y>218&&y<296&&x>45&&x<138&&r>165&&r>g*1.2)continue;
   sel=y<H*.2?paper:(b>r*1.32||g>r*1.18)?spark:y>H*.69?ed:coat;
   k=1.65;m=.93;
   // Bạch Kim: charcoal hair in ordinary form, a silver mane only
   // after the snake coils round his shoulders. Keep the trouser seams.
   if(y>264&&y<363){sel=onyx;k=1.74}
   if(y>356){sel=paper;k=1.7}
   if(!d.evo&&y>126&&y<209&&x>64+(y-126)*.47&&x<124){
    sel=slate;k=.93;
   }
   if(d.evo&&y>119&&y<210&&x>91+(y-119)*.55&&x<161){sel=onyx;k=.83}
   if(d.evo&&y>106&&y<173&&(x>191||x<87)){sel=slate;k=1.75}

  }
  const u=sel[Math.min(255,Math.round(v*k))];
  for(let j=0;j<3;j++)a[p+j]+=(u[j]-a[p+j])*m;
 }
 c.putImageData(pic,0,0);
 // Emboss only the native pixels. The new buckle, cuff or collar is cut
 // with its underlying limb, never painted onto the camera after motion.
 c.globalCompositeOperation='source-atop';
 if(n===0||n===1){
  const x=n?75:57,y=n?192:208;
  if(d.id==='lan-go-cua'){
   // Braided sash, frog closures and the cymbal badge ride with the original cels.
   line(c,'M100 176L160 280 M98 193L148 290',ink,12);
   line(c,'M100 176L160 280 M98 193L148 290',gold,5);
   for(let y of [205,227,249]){line(c,'M124 '+y+'l32 -3',ink,9);line(c,'M124 '+y+'l32 -3',ivory,3)}
   line(c,'M93 296L183 279',ink,25);line(c,'M93 292L183 275',gold,4);
   rivet(c,143,288,d.light);
   place(c,x+3,y,.21,b=>{
    dot(b,0,0,24,ink);dot(b,0,0,20,gold,2);dot(b,0,0,15,'#832118',2);
    line(b,'M-8 5Q-11 -8 1 -9Q12 -7 7 2Q2 8 -2 2',ivory,4)
   });
   line(c,'M33 282L84 272M36 293L87 283',gold,5)
  }else if(d.id==='hip-hop'){
   place(c,x,y,0,b=>{
    dot(b,0,0,21,steel);dot(b,0,0,15,bronze,2);
    line(b,'M-9 -4L-9 6 L0 -4 L0 6 L9 -4',d.light,4)
   })
  }else if(d.id==='hac-hoa'||d.id==='qua-tai'){
   place(c,x,y,-.25,b=>{
    tile(b,'M-24 -5L-12 -19L14 -17L24 5L2 18L-20 9Z',steel,4);
    if(d.id==='qua-tai'){
     for(const pos of [-11,0,11])line(b,'M'+(pos+3)+' -10l-6 17',d.edge,5)
    }else{
     line(b,'M-12 -12L8 5M-4 -10L12 4M-14 -4L-2 8',d.edge,4)
    }
   })
  }else if(d.id===F){
   place(c,n?71:72,278,-.15,b=>{
    tile(b,'M-21 -28L15 -24L21 17L-14 27L-23 -11Z',steel,4);
    line(b,'M-16 -17L-4 -6L-11 2L2 19M11 -21L4 -7L13 6L11 15',d.edge,6);
    line(b,'M-13 -20L-4 -6M10 -19L6 -10',gold,2)
   });
   for(let j=0;j<3;j++)line(c,'M'+(x-23+j*12)+' '+(y+13)+'l11 -26',d.edge,5)
  }else if(d.id===S||d.id==='anh-hung'){
   place(c,x,y,-.1,b=>{
    tile(b,'M-20 -13L1 -21L20 -13L17 7L1 21L-16 7Z',bronze,3);
    line(b,'M-13 1L0 -11L13 1M-10 7L0 -2L10 7',d.light,4);
   });
  }else if(d.id==='ben-cang'){
   for(let j=0;j<3;j++)line(c,'M'+(x-13+j*2)+' '+(280+j*9)+'l41 -11',j===0?ivory:gold,5);
   place(c,x,y,.17,b=>{
    dot(b,0,0,20,d.cloth,3);
    line(b,'M1 -12L1 12M-11 -2H12M-13 3Q-1 22 13 3',ivory,3)
   })
  }else if(d.id==='xuan-ve'){
   place(c,x,y,.22,b=>bloom(b,d),.87);
  }else if(d.id===A){
   for(let j=0;j<4;j++)line(c,'M'+(x-22+j*10)+' '+(y+2)+'l9 -15',d.light,3);
  }
 }else if(n===2){
  place(c,86,217,-.3,b=>{
   if(d.id==='dung-hao')bloom(b,{edge:ivory,light:d.light});
   else if(d.id==='dung-long'){
    tile(b,'M-21 -23L8 -13L17 2L4 -2L14 20L-12 7L-5 7Z',gold,3);
    dot(b,1,-6,3,d.light,1)
   }else{
    dot(b,0,0,22,steel,4);dot(b,0,0,16,d.edge,3);rivet(b,0,0,d.light)
   }
  },.87);
  if(d.evo){
   const x=220,y=249;
   dot(c,x,y,22,steel);dot(c,x,y,17,d.edge);dot(c,x,y,11,ink);
   dot(c,x-2,y-4,6,d.light,2);dot(c,x+5,y+5,2,ivory,0);
  }
 }else if(n===3){
  place(c,80,218,.5,b=>{
   tile(b,'M-12 0L0 -12L12 0 L0 18Z',d.cloth,3);
   dot(b,0,0,6,d.light,2)
  })
 }else if(n===4&&d.evo){
  // Cut the flight feathers from the wing itself, so the feather roots
  // never split from the swallow during banking or a dive.
  if(d.id===J){
   line(c,'M52 28L196 95L157 87L237 132M108 291L209 200L190 231L243 181',ink,9);
   line(c,'M52 28L196 95L157 87L237 132M108 291L209 200L190 231L243 181',d.light,4);
   line(c,'M37 162L189 146L117 165L202 157',d.light,4);
  }else{
   line(c,'M67 30Q199 67 225 115M96 292Q168 237 212 196',gold,7);
   line(c,'M90 41Q197 75 225 112M113 283Q166 241 217 194',ivory,3);
   for(let j=0;j<4;j++)dot(c,129+j*21,65+j*13,6-j,gold,2);
  }
 }else if(n===4&&!d.evo){
  if(d.id===J){
   place(c,113,84,-.1,b=>{
    tile(b,'M-53 -8L48 -10L39 9L9 12L4 1L-2 1L-10 12L-41 11Z','#183c56',3);
    line(b,'M-38 4L-10 -4M13 2L38 -6',d.light,3);
    line(b,'M-41 -4L-35 -4 M-17 6L-12 4',ivory,2)
   })
  }else{
   place(c,54,58,-.7,b=>bloom(b,{...d,edge:gold}),.57);
   place(c,64,150,.32,b=>petal(b,d),.25)
  }
 }else if(n===5){
  // These cuts live on the source, so petals travel with the lantern hook.
  const veil=d.evo?[219,82]:[149,86],flame=d.evo?[344,108]:[243,255];
  place(c,...veil,-.32,b=>{
   tile(b,'M-3 -5L8 1L10 15L2 10Z','#8affee',2);
   tile(b,'M27 1L34 -6L31 9L25 13Z','#8affee',2);
   line(b,'M3 1l3 6M30 2l-1 4','#fafffc',2)
  });
  place(c,...flame,0,b=>{
   line(b,'M-4 14 Q-9 9 0 0 L3 -10 Q11 12 -4 14','#ffd3f1',5);
   dot(b,0,9,4,'#fff9ed',0);
  });
  place(c,flame[0],flame[1]-56,0,b=>{
   line(b,'M-14 10L-22 -2M1 11L1 -13M7 9L17 -6','#627457',4);
   const white={edge:'#fff3dc',light:'#fcb0bc'};
   for(const [x,y] of [[-18,2],[1,-6],[18,3]])place(b,x,y,.2*x,b=>bloom(b,white),.42);
  });
 }else if(n===6&&!d.evo){
  rivet(c,67,113,d.light);
 }else if(n===6&&d.evo){
  dot(c,229,141,4,'#79f6ff',2);
  line(c,'M204 129L219 125M213 134L221 132','#bddce5',1.8);
 }
 c.globalCompositeOperation='source-over';
 return cv;
}
function line(c,path,col=ink,w=4){
 c.lineJoin='round';c.lineCap='round';c.lineWidth=w;c.strokeStyle=col;c.stroke(new Path2D(path));
}
const hatch=new Path2D();
for(let x=-185;x<252;x+=7){hatch.moveTo(x,-165);hatch.lineTo(x-234,200)}
function tile(c,path,col,w=5){
 const p=new Path2D(path);c.lineJoin='round';c.lineWidth=w;c.fillStyle=col;c.strokeStyle=ink;c.fill(p);c.stroke(p);
 // Local hatch is locked to the object even during a turn.
 c.save();c.clip(p);c.strokeStyle='#160c0e50';c.lineWidth=1.6;c.stroke(hatch);c.restore();
}
function dot(c,x,y,r,color,w=4){
 c.beginPath();c.arc(x,y,r,0,2*PI);c.fillStyle=color;c.fill();
 if(w){c.strokeStyle=ink;c.lineWidth=w;c.stroke()}
}
function place(c,x,y,a,fn,s=1,flip=1){
 c.save();c.translate(x,y);c.rotate(a);c.scale(s*flip,s);fn(c);c.restore();
}
function rivet(c,x,y,z){
 dot(c,x,y,9,bronze);dot(c,x,y,5,z,1.5);dot(c,x-1,y-2,2,ivory,0);
}
function petal(c,d){
 tile(c,'M0 0 Q-10 -39 -3 -69 L-8 -58 Q-8 -98 22 -127 Q16 -109 23 -95 Q28 -61 6 -41 L13 -42 Z',d.edge,5);
 line(c,'M3 -19 Q17 -78 18 -110 M9 -60 L3 -78 M11 -68 L20 -87',d.light,3);
 line(c,'M-2 -32 L8 -20 M0 -47 L8 -33',ink,2.5);
}
function fin(c,d){
 tile(c,'M-5 3 L-13 -32 L-6 -30 L-16 -93 L-3 -74 L20 -20 L4 2Z',d.edge);
 line(c,'M-1 -7 L-9 -67 L11 -26',d.light,4);
 line(c,'M-6 -17 L9 -16 M-7 -23 L8 -22',ink,3);
}
function bloom(c,d){
 for(let i=0;i<5;i++)place(c,0,0,i*PI*.4,c=>{
  tile(c,'M-1 0 Q-21 -22 -5 -24 L0 -19 L6 -25 Q20 -20 0 0',d.edge,2.5);
  line(c,'M1 -8 L5 -17',d.light,2);
 });
 dot(c,0,0,6,gold,2);
}
function crescent(c,d){
 tile(c,'M-5 -80 Q-128 -5 -35 78 L-6 84 Q-80 24 -5 -80Z',d.edge);
 line(c,'M-19 -66 Q-104 -2 -36 65',d.light,6);
 for(let i=0;i<4;i++)dot(c,-57+i*i*1.8,-4+i*16,3,gold,1);
}
function tassel(c,d,t,L=65){
 c.save();c.rotate(.12*sin(t*3));
 line(c,'M0 0L0 '+L,ink,6);line(c,'M0 0L0 '+L,gold,2);
 c.translate(0,L);
 tile(c,'M-2 5L-11 40 L0 36 L4 45 L11 35 L4 4Z',d.edge,3);
 line(c,'M-1 7L-5 31 M2 10L3 36',d.light,2);rivet(c,0,0,d.light);c.restore();
}
function piston(c,d){
 tile(c,'M-7 11 L-9 -42 L-20 -51 L-15 -87 L17 -87 L19 -55 L9 -45 L7 15Z',steel);
 tile(c,'M-18 -88 L19 -88 L21 -66 L-20 -66 Z',bronze);
 line(c,'M-8 -80 L8 -81 M-11 -57 L12 -57 M-2 -40 V-4',d.light,4);
}
function extraArm(c,d){
 tile(c,'M-3 19 L12 0 L-16 -37 L-3 -69 L18 -86 L14 -113 L6 -90 L-1 -119 L-9 -93 L-21 -119 L-23 -92 L-34 -110 L-38 -82 L-45 -36 L-39 -12 Z',bronze);
 tile(c,'M-44 -49 L-36 -75 L-3 -69 L-14 -41 Z',d.edge);
 line(c,'M-35 -34 L-28 -17 L-7 1 M-33 -61 L-12 -54 M-24 -81 L-17 -88 L-10 -80 Z',d.light,5);
 rivet(c,-27,-34,gold);
}
function cassette(c,d){
 tile(c,'M-28 -75L24 -79 L30 64 L-29 69Z',d.edge);
 for(const y of [-48,36]){
  dot(c,0,y,23,steel);dot(c,0,y,18,ink,1);dot(c,0,y,10,d.light,2);dot(c,1,y,6,bronze,2);
 }
 tile(c,'M-19 -18L21 -18 L21 6 L-19 6Z',gold,3);
 dot(c,-11,-6,5,ivory,2);dot(c,11,-6,5,ivory,2);
}
function tail(c,d,m){
 const v=sin(m.t*2.67)*15-m.snap*54;
 const shape='M-45 314 C-162 388 -220 334 -165 '+(209+v);
 line(c,shape,ink,21);line(c,shape,d.edge,12);line(c,shape,gold,2);
 place(c,-165,209+v,.25+m.snap*.45,c=>{
  tile(c,'M-14 2 Q-56 -44 3 -89 L-11 -54 L17 -61 Q-12 -27 17 6 Z',d.id===A?'#9b2439':d.edge);
  line(c,'M-17 -5 Q-39 -35 -8 -70',d.light,4);rivet(c,0,0,d.light)
 });
}
// All back pieces use socket coordinates. Loose ends drag, retract on
// impact, then open past rest before settling. No persistent frame state.
function wing(c,d){
 tile(c,'M3 0 Q-34 -26 -18 -72 Q-26 -69 -31 -56 Q-37 -110 -4 -157 Q-4 -123 14 -115 L14 -132 Q50 -78 16 -27 L15 -39Z','#562041',5);
 line(c,'M-21 -93Q-17 -120 -7 -139 M-12 -61Q-10 -34 3 -22M14 -41Q28 -60 23 -86',d.edge,5);
 tile(c,'M2 -62 Q-28 -76 -4 -114 Q27 -95 2 -62Z',d.edge,3);
 tile(c,'M0 -70 Q-12 -84 -4 -100 Q11 -92 0 -70Z','#382344',2);
 line(c,'M-5 -76Q-14 -92 -6 -103',d.light,4);
}
function mantle(c,d,m){
 const {id,evo}=d,u=+evo,t=m.t||0,snap=m.snap||0,wind=m.wind||0,run=m.run||0;
 const cycle=2*PI*(m.phase||0),charge=(m.action||m.move)==='evolve'?sin(PI*m.k):0;
 const open=charge+snap*(m.action==='ult'?1.36:1)-wind*.48-(m.hit||0)*.65;
 const sw=.067*sin(2.7*t)+run*(.16+.11*cos(cycle))+.22*open+.16*(m.dash||0)-.13*(m.land||0);
 const pump=.5+.5*sin(6*t+cycle*run);
 c.translate(-65,184);c.rotate(.18*sw);c.scale(1+.19*open,1+.075*open);c.translate(65,-184);
 const fan=(x,y,d0,count,len,start,inc,fn=petal,flip=1)=>{
  for(let j=0;j<count;j++)place(c,x+j*6*flip,y+13*j,start+inc*j-(sw*(1-j*.51)+.05*sin(3*t-j))*flip,c=>fn(c,d0),len*(1-j*.057),flip);
 };
 if(id===A)tail(c,d,m);
 if(id===S&&evo){
  for(const side of [-1,1])for(let j=0;j<2;j++){
   const unfold=.68+1.12*j+.11*sin(t*1.7+j+side)+open*(side>0?.54-j*.83:-.23+.51*j);
   place(c,side*62,187+j*28,side*unfold,c=>extraArm(c,d),1.17,-side);
  }
 }else if(id===F||id==='linh-hoa'){
  for(let j=0;j<2+2*u;j++)place(c,-66,180+j*26,-1.09-.42*j-sw+.11*sin(t*6-j),c=>{
   tile(c,'M-4 10 L-23 -29 L-20 -72 L-7 -45 L6 -112 L20 -48 L11 -22 L23 -29 L14 -3Z',d.edge);
   line(c,'M-8 -18L-14 -43L-4 -33L6 -85L10 -52',gold,4);
   line(c,'M-3 -15L6 -38L11 -30',d.light,5)
  },1+.18*u-j*.04+.14*sin(5*t+j))
 }else if(id==='hip-hop'){
  place(c,-130,223,-.18+sw*.44,c=>{
   cassette(c,d);
   for(const y of [-48,36])place(c,0,y,t*3,c=>{
    dot(c,0,0,15+2*pump,ink,2);dot(c,0,0,6+5*pump,d.light,1);
    line(c,'M-16 2L-10 2M10 2L16 2',d.light,3)
   });
   line(c,'M-20 65Q-47 '+(118+sw*68)+' -10 120T20 64',ink,6);
  },.96+.26*u);
 }else if(id==='qua-tai'||id==='dung-may'){
  for(let j=0;j<2;j++)place(c,-96-36*j,212+j*28,-.33-j*.44+sw*.42,c=>piston(c,d),1.07+.39*u+.21*sin(t*7+j*PI)+.2*open);
  place(c,-130,224,sw,c=>{
   dot(c,0,0,41,steel);dot(c,0,0,30,d.edge);dot(c,0,0,17,d.light);
   if(id==='dung-may')place(c,0,0,t+open*2,b=>{
    for(let i=0;i<8;i++)place(b,0,0,i*PI*.25,b=>line(b,'M0 -24V-44',bronze,9));
    rivet(b,0,0,d.light)
   });
   else for(let j=-1;j<2;j++)line(c,'M-25 '+j*13+'h50',ink,5)
  },.89+.27*u);
 }else if(id==='dung-hao'){
  for(let j=0;j<2+u;j++)place(c,-115,213-j*27,-.1,c=>{
   tile(c,'M-55 10 L-51 -15 Q-3 -24 43 -14 L47 12 Q-10 22 -55 10Z',j===2?d.edge:gold);
   line(c,'M-41 -9Q-10 -13 34 -9 M-38 1L-28 5L-17 -3L-5 6L5 -4L16 5L25 0',j===2?d.light:bronze,4)
  });
  for(let j=0;j<2;j++)place(c,-143+32*j,181-27*u-2*pump*(1-j)-open*4,.18*j-sw,c=>{
   tile(c,'M-17 -1Q-18 -16 -6 -18L-11 -25L3 -22L13 -25L6 -15Q24 -9 17 1Z',ivory,3);
   line(c,'M-8 -6L-4 -14M4 -14L8 -5',bronze,2)
  });
 }else if(id==='trang-non'){
  place(c,-76,207,-.37+sw,c=>{
   crescent(c,d);place(c,-29,70,.28-sw,c=>tassel(c,d,t,20),.62)
  },1.54+u*.48);
  if(evo)for(let j=0;j<3;j++)place(c,-67,247+j*14,-1.96-j*.34-sw,c=>petal(c,{...d,edge:'#dcc4ea'}),1.11+j*.14);
 }else if(id==='linh-loi'){
  for(let j=0;j<2+u;j++)place(c,-81,187+j*42,-.7+sw-j*.76,c=>{
   tile(c,'M0 0L-23 -69L-6 -59L-31 -135L24 -36L3 -45L11 0Z',d.edge);line(c,'M0 -17L-13 -55L4 -44L-19 -103',d.light,5+3*pump)
  },.84+.18*u);
 }else if(id==='ben-cang'){
  place(c,-123,214,-.09+sw,c=>{
   line(c,'M0 -95V57M-44 -55H42M-56 18Q-18 92 52 17',ink,25);
   line(c,'M0 -95V57M-44 -55H42M-56 18Q-18 92 52 17',d.edge,14);
   line(c,'M-4 -70V20M-45 23Q-18 67 22 43',d.light,4);
   tile(c,'M-70 -14L-69 37L-31 20Z',gold,4);
   dot(c,0,-95,20,bronze);dot(c,0,-95,10,d.light);
  },.94+.23*u)
 }else if(id==='dung-long'){
  for(let j=0;j<2+u;j++)place(c,-87,190+j*29,-.96-.63*j-sw,c=>{
   tile(c,'M0 0L-33 -32L-10 -36L-25 -60L0 -55L-2 -104Q26 -79 21 -35Z',d.edge);
   line(c,'M4 -14L6 -56M3 -24L-13 -29M4 -43L-7 -51',d.light,4);
  },.98+.17*u);
  place(c,-135,206,sw,c=>tassel(c,d,t,41))
 }else if(id==='linh-bang'||id==='hac-hoa'||id===J||id===A)fan(-72,169,d,2+u*2,.99+.3*u,-.85,-.53,fin);
 else if(id==='xuan-ve'||id==='linh-hoang'||id===T){
  fan(-74,196,d,2+u*2,1+.19*u,-1.05,-.54);
  if(evo)fan(58,182,d,2,1.02,.82,.72,petal,-1);
  if(id==='xuan-ve')for(let j=0;j<3;j++)place(c,-142+j*13,160+j*25,sw+j,c=>bloom(c,{edge:'#ffdbd8',light:d.edge}),.88-j*.135);
  if(id==='linh-hoang')place(c,-139,173,sw,c=>tassel(c,{...d,edge:gold},t,100))
 }else if(id===K){
  for(let j=0;j<2+u;j++)place(c,-65,165+j*28,-1.14-.59*j-sw-.11*sin(3*t-j),c=>wing(c,d),.9+.26*u);
 }else if(id===B){
  return;
 }else place(c,-58,181,sw,c=>{
  tile(c,'M0 0 Q-91 11 -125 124 L-87 106 L-136 193 Q-68 151 9 179 L44 161Z',d.edge);
  line(c,'M-103 154Q-22 93 -21 37 M-94 93L-73 83 M-71 144L7 163',d.light,5)
 },.92+.29*u);
}
function hat(c,d,m){
 const {id,evo,i}=d;
 const drift=.045*sin(4*(m.t||0))+.25*(m.snap||0)-.14*(m.hit||0)+.11*(m.dash||0);
 if(!i&&evo){
  // Temple rivet and hinged cheek fin. The green double visor is left unaltered.
  place(c,-81,104,.28+drift,c=>{
   if(id==='xuan-ve')bloom(c,d);
   else if(id===S)for(let j=0;j<3;j++)place(c,0,0,-1.4+j*.6,c=>petal(c,{...d,edge:gold}),.48);
   else if(id==='hip-hop'||id==='qua-tai'){
    dot(c,0,0,23,steel);dot(c,0,0,17,id==='hip-hop'?bronze:d.edge);rivet(c,0,0,d.light)
   }
   else{
    tile(c,'M-42 -27 L-11 -17 L10 2 L-36 9 L-12 -2Z',d.edge);
    rivet(c,0,0,id===A?gold:d.light);
   }
  });
  return;
 }
 if(!i){
  if(id==='ben-cang'){
   place(c,-2,54,-.14,c=>{
    tile(c,'M-76 18 L-95 -24 Q-27 -50 76 -22 L85 7 L51 17Z',d.cloth);
    tile(c,'M-23 9Q40 -2 98 15L50 27L-12 20Z',steel);
    line(c,'M-72 10 L-10 12 M-80 -11Q-40 -26 63 -12',gold,5);
    rivet(c,18,-1,d.light)
   });
  }else if(id==='xuan-ve')place(c,-56,70,-.5,c=>{bloom(c,d);place(c,27,17,-.5,c=>bloom(c,d),.54)});
  else if(id==='hip-hop'||id==='qua-tai'){
   line(c,'M-58 119Q-72 52 5 36',ink,15);line(c,'M-58 119Q-72 52 5 36',d.edge,7);
   place(c,-57,118,.3,c=>{dot(c,0,0,23,steel);dot(c,1,-1,16,d.edge);rivet(c,0,0,d.light)});
   if(id==='qua-tai')for(const x of [-1,41]){dot(c,x,62-x*.22,19,bronze);dot(c,x,62-x*.22,13,steel);line(c,'M'+(x-6)+' '+(63-x*.22)+'l9 -8',d.light,4)}
  }else if(id===S){
   for(let j=-1;j<2;j++)place(c,-64,100,-.91+j*.5,c=>petal(c,d),.51);
   rivet(c,-64,99,d.light);
  }else{
   place(c,-4,67,-.18,c=>{
    tile(c,'M-83 -12L66 -15L77 -3L-82 8Z',d.edge,4);
    line(c,'M-72 -5L38 -10',d.light,3);
    for(let j=0;j<(id===A?3:id===F?2:1);j++)line(c,'M'+(-53+j*10)+' -9l9 10',ink,4);
   });
  }
 }else if(i===1){
  place(c,-9,70,-.34,c=>{
   if(id==='dung-may'){
    line(c,'M-64 -9L87 -11',ink,13);
    for(const x of [-9,38]){dot(c,x,-9,23,bronze);dot(c,x,-9,16,steel);dot(c,x,-9,12,d.edge);line(c,'M'+(x-5)+' -11l8 -5',d.light,4)}
   }else if(id==='dung-hao'){
    tile(c,'M-70 1L-67 -16Q10 -25 73 -9L80 8Q15 -6 -70 1',ivory);
    place(c,-63,-10,.38,c=>bloom(c,d),.85);
   }else{
    for(let j=0;j<2;j++)place(c,-40+76*j,-22,j?.35:-.45,c=>fin(c,d),evo?.85:.55);
    rivet(c,-23,-19,d.light)
   }
   if(evo&&id!=='dung-may')place(c,4,-8,0,c=>{line(c,'M-59 3Q-6 -8 70 9',ink,10);for(const j of [-31,2,36])rivet(c,j,1,d.light)});
  });
 }else if(i===2){
  place(c,-67,85,-.34+drift*.45,c=>{
   if(id==='trang-non')place(c,11,2,0,c=>crescent(c,{...d,edge:gold}));
   else if(id==='linh-hoa')bloom(c,d);
   else for(let j=0;j<3;j++)place(c,-8+j*8,0,-.57+j*.5,c=>fin(c,d),.58+j*.09);
   rivet(c,0,0,d.light);
   if(evo||id==='linh-hoang')place(c,0,0,-drift,c=>tassel(c,d,m.t,43))
  },id==='trang-non'?.57:.94);
  if(evo)place(c,30,60,.08,c=>{
   tile(c,'M-44 -5L-51 -42L-20 -21L-7 -47L8 -23L36 -42L32 -10L-1 0Z',d.edge);
   line(c,'M-42 -28L-21 -13L-7 -34L10 -14L25 -27',d.light,4);rivet(c,-7,-12,gold);
  });
 }
}
const cache=new Map();
function remember(key,job){
 if(!cache.has(key)){
  const entry=job();
  if(!entry)return;
  if(cache.size>=18)cache.delete(cache.keys().next().value);
  cache.set(key,entry);
 }
 return cache.get(key);
}
// A separate human costume. Rig at the original Duy wrist, shoulder and heel.
function drummer(c,o){
 const d={id:'lan-go-cua',cloth:'#b42616',edge:'#da5420',light:'#ffd274'};
 const rig=remember(d.id,()=>G.Q15Team?.tailor(0,{
  ...d,dye:(im,n)=>dye(im,n,d),
  back(p,m){
   const swing=sin(m.phase*2*PI)*m.run;
   place(p,66,232,.14+.07*swing-.12*m.snap,b=>{
    tile(b,'M-60 23Q-53 69 -83 121L-59 111L-48 135L-15 33Z','#a62112',6);
    line(b,'M-60 102Q-34 72 -38 39',gold,5);
    // The drum sits on a shoulder strap. Draw the end skin on the near side.
    tile(b,'M-46 -73L12 -80C90 -81 103 62 21 65L-36 76Z','#a62a18',8);
    line(b,'M-31 -69L-5 -3L20 -76L39 -6L60 -51 M-12 -6L16 56L40 -6L56 46',gold,5);
    b.scale(.79,1);dot(b,-51,0,75,'#994627',8);dot(b,-51,0,66,gold,4);
    dot(b,-51,0,55,'#f0c386',5);
    for(let k=0;k<12;k++)dot(b,-51+61*cos(k*PI/6),61*sin(k*PI/6),3.5,ink,0);
    dot(b,-51,0,25,'#ab321b',3);
    line(b,'M-68 4Q-69 -17 -51 -16Q-31 -13 -39 3Q-46 13 -54 4',ivory,6);
    for(let k=0;k<16;k++){let x=-86+(k*23)%61,y=-30+(k*17)%65;line(b,'M'+x+' '+y+'l-7 6','#4b1d1450',2)}
   });
  },
  hat(p,m){
   // Tie behind the ear, above the black glasses.
   place(p,85,88,.08*m.flow+.14*m.run,b=>{
    tile(b,'M0 -7Q-39 -32 -90 -7L-64 0L-71 13Q-39 0 0 9Z','#b42215');
    tile(b,'M-4 0Q-44 9 -54 59L-34 50L-25 61Q-23 24 5 6Z','#d23717');
    line(b,'M-55 -7L-14 -3 M-38 37L-13 10',gold,3)
   });
   tile(p,'M78 75Q142 72 206 52L212 74Q151 93 81 94Z','#bb2617',4);
   line(p,'M86 89Q141 87 205 70',gold,4);rivet(p,94,85,gold);
  },
  belt(p,m){
   place(p,122,322,.08*m.flow+.1*m.wind,b=>{
    tile(b,'M-10 1L79 -6L91 30L35 35L14 49L-20 43Z','#671b13',5);
    line(b,'M-17 35L10 41L34 29L85 23',gold,4);
    line(b,'M-12 10L79 4',ink,9);rivet(b,51,7,gold)
   });
  },
  stick(p,x,y,angle,m,j){
   place(p,x+5,y+15,angle*.46+(j?-.33:.28)+.27*m.snap,b=>{
    line(b,'M-28 8L70 -22',ink,15);line(b,'M-28 8L70 -22',gold,7);
    dot(b,71,-23,13,'#c53819',5);line(b,'M63 -26L74 -30',ivory,3)
   })
  }
 }));
 return !!rig&&rig(c,{...o,i:0,evo:false,skinId:d.id,skin:d.id,height:o.height||75});
}
function draw(c,o){
 if(!o||!c)return false;
 const i=o.i,id=o.skin??current(i),colors=themes[id],evo=!!o.evo;
 if(!colors||!G.Q444Skins?.skinIds(i).includes(id))return false;
 if(G.QKhangRig?.handles(i,id)){const pose=G.Q16FX?.poseInput?.(o)||o,clock=G.Q20Clock?.sample(pose)||pose;if(G.QKhangRig.draw(c,{...clock,skin:id}))return true}
 // An equipped skill can come from another look. Read the attack clock
 // from the hero channel, but always paint the selected costume.
 o=G.Q16FX?.poseInput?.(o)||o;
 if(G.Q27Skins?.has(id))return G.Q27Skins.draw(c,{...o,skin:id});
 if(G.Q19Press?.draw?.(c,{...o,skin:id}))return true;
 if(i===0&&G.Q18Tailor?.has(id)&&G.Q18Tailor.draw(c,{...o,skin:id}))return true;
 if(i>0&&G.Q18Other?.handles(id)&&G.Q18Other.draw(c,{...o,skin:id}))return true;
 const key=id+(evo?'!':'');
 const d={id,i,evo,cloth:'#'+colors[evo?3:0],edge:'#'+colors[1],light:'#'+colors[2]};
 if(i<3){
  const n=i?i+1:+evo,X=[159,455,714,990][n];
  const body=remember(key,()=>G.Q15Team?.tailor(n,{
   cloth:d.cloth,light:d.light,edge:d.edge,dye:(im,num)=>dye(im,num,d),
   back:(p,m)=>place(p,X,0,0,b=>mantle(b,d,m)),hat:(p,m)=>place(p,X,0,0,b=>hat(b,d,m))
  }));
  if(!body)return false;
  const h=o.height||(evo?[75*175/172,84,82][i]:[75,70,72][i]);
  // Legacy combat heights included old head decorations.
  const height=!i&&evo&&[84,99].includes(h)?75*175/172:h;
  return body(c,{...o,height,skinId:id});
 }
 const cast=G.Q16Cast,src=cast?.image(i,evo);
 if(!src||!(src.naturalWidth||src.width))return false;
 const costume=remember(key,()=>dye(src,i+1,d));
 let serpent;
 if(id===B&&!evo&&['attack','skill','support','ult'].includes(o.move)){
  const twin=cast.image(i,true);
  if(twin?.width)serpent=remember(id+'!',()=>dye(twin,i+1,{...d,evo:true,cloth:'#'+colors[3]}));
 }
 return cast.draw(c,{...o,skin:'original',skinId:id,costume,serpent, mantle:(p,m,r,im)=>{
  if(i===3&&evo)return;
  const z=im.height/500;
  p.save();
  p.translate(r.x,0);p.scale(z,z);
  if(i===3)p.translate(35,35);
  mantle(p,d,m);
  p.restore();
 }});
}
const portraits=new Map();
function portrait(i,id,evo=false){
 const khang=G.QKhangRig?.portrait(i,id,evo);if(khang)return khang;
 if(id==='original'&&i===1&&evo){
  const key='team15/dung!';
  if(portraits.has(key))return portraits.get(key);
  const cv=document.createElement('canvas');cv.width=cv.height=128;
  const c=cv.getContext('2d');c.translate(61,275);
  if(!G.Q15Team?.draw(c,{i,skin:id,move:'idle',still:true,evo:true,height:270}))return null;
  portraits.set(key,cv);return cv
 }
 if(!themes[id])return null;
 if(G.Q27Skins?.has(id))return G.Q27Skins.portrait(id,evo);
 const print=G.Q19Press?.portrait?.(i,id,evo);
 if(print)return print;
 if(loadingPress)return null;
 const key=i+'-'+id+(evo?'!':'');
 if(portraits.has(key))return portraits.get(key);
 if(i===0&&G.Q18Tailor?.has(id)||i>0&&G.Q18Other?.has(id)){
  const stamp=(i===0?G.Q18Tailor:G.Q18Other).portrait(id,evo);
  if(stamp)portraits.set(key,stamp);
  return stamp
 }
 const cv=document.createElement('canvas');cv.width=cv.height=120;
 const c=cv.getContext('2d'),bird=i===3&&evo;
 // Constrain the complete wing and lamp to each crop.
 const height=bird?(id===J?78:92):i===4?(evo?183:253):id==='dung-long'?244:263;
 c.translate(bird?60:i===4?(evo?38:56):!i&&evo?56:51,bird?(id===J?140:122):height+(id==='dung-long'?19:11));
 if(!draw(c,{i,evo,skin:id,height,still:true}))return null;
 portraits.set(key,cv);
 return cv;
}
// Stand previews have very different aspect ratios. Register each silhouette
// once without combat effects. Repaint directly at the destination resolution
// so even the wide tails and wings remain sharp in the large forge view.
const outlines=new Map();
let probe;
function stillBounds(i,id,evo){
 const key=id+(evo?'!':'');
 if(G.QKhangRig?.handles(i,id)&&!G.QKhangRig.readyFor(id,evo))return null;
 if(outlines.has(key))return outlines.get(key);
 const unit=192,x=unit*2,y=unit*2.25,w=unit*4,h=unit*2.5;
 if(!probe){
  const test=document.createElement('canvas');test.width=w;test.height=h;
  probe=test.getContext('2d',{willReadFrequently:true});
 }
 const p=probe;
 p.clearRect(0,0,w,h);p.save();p.translate(x,y);
 try{if(!draw(p,{i,skin:id,evo,move:'idle',height:unit,still:true,poseOnly:true}))return null}
 finally{p.restore()}
 let pixels;
 try{pixels=p.getImageData(0,0,w,h).data}
 catch(err){
  if(err.name!=='SecurityError')throw err;
  // Some browsers disallow readback for images opened via file URLs.
  outlines.set(key,null);probe=null;return null;
 }
 let left=w,top=h,right=-1,bottom=-1;
 for(let j=0,n=3;j<h;j++)for(let k=0;k<w;k++,n+=4){
  if(!pixels[n])continue;
  if(k<left)left=k;if(k>right)right=k;
  if(j<top)top=j;if(j>bottom)bottom=j;
 }
 if(right<0)return null;
 const box={w:(right+1-left)/unit,h:(bottom+1-top)/unit,
  x:((left+right+1)*.5-x)/unit,y:((top+bottom+1)*.5-y)/unit};
 outlines.set(key,box);
 return box
}
function preview(canvas,id,evo=false){
 const i=[0,1,2,3,4,5].find(j=>G.Q444Skins.skinIds(j).includes(id));
 // Static stands are cached by id. Wait for the new art before committing
 // a still so that a late decode cannot lock in a legacy costume.
 const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height,bird=i===3&&evo;
 if(i==null||id==='original'||loadingPress){
  // Never leave an empty frame. Show the wearer until the cloth arrives.
  if(i!=null&&id!=='original'){
   c.clearRect(0,0,w,h);c.save();c.globalAlpha=.42;c.translate(w*.5,h*.93);
   try{if(i<3)G.Q15Team?.draw(c,{i,evo,skin:'original',height:h*.78,still:true,move:'idle'})||G.Q15Team?.draw(c,{i,evo:false,skin:'original',height:h*.78,still:true,move:'idle'})
    else G.Q16Cast?.draw(c,{i,evo,skin:'original',height:h*.78,still:true,move:'idle'})}catch{}
   c.restore();c.save();c.fillStyle='#ffd481';c.font=Math.max(14,Math.round(h*.052))+'px BangDo444,sans-serif';c.textAlign='center';
   c.fillText('Đang tải hình…',w/2,h*.1);c.restore();
  }
  return false;
 }
 c.clearRect(0,0,w,h);
 const K=G.Q30Khung;
 if(K){
  const rests=[false,true].map(form=>(p,k)=>draw(p,{i,skin:id,evo:form,move:'idle',height:k,still:true,poseOnly:true}));
  const boxes=rests.map((rest,j)=>K.bounds('single-1421-'+id+'-'+j,rest));
  if(boxes.every(Boolean)){
   const muc=K.chung(boxes.map(box=>({box,w,h})),{top:.05,body:.8}),j=+evo;
   const at=K.place(boxes[j],w,h,{top:.05,body:.8,muc});
   c.save();c.translate(at.x,at.y);
   try{return rests[j](c,at.k)}finally{c.restore()}
  }
 }
 const box=G.Q19Press&&stillBounds(i,id,evo);
 if(box){
  const height=Math.min(h*(bird?.67:.87),w*.94/box.w,h*.91/box.h);
  // Feet share one line in every still. Birds keep to the middle.
  c.save();c.translate(w*.5-box.x*height,(bird?h*.5:h*.96-box.h*height*.5)-box.y*height);
  try{return draw(c,{i,skin:id,height,evo,move:'idle',still:true,poseOnly:true})}
  finally{c.restore()}
 }
 const height=Math.min(w*(bird?.69:i===4&&evo?.88:1.08),h*(bird?.67:.87));
 c.save();c.translate(w*(bird?.5:.53),(h+height)*.5+(bird?(id===J?.5:.16)*height:0));
 try{return draw(c,{i,skin:id,height,evo,still:true})}finally{c.restore()}
}
// Both forms in one frame, using the wardrobe's standard for size and floor.
function duo(canvas,id){
 const i=[0,1,2,3,4,5].find(j=>G.Q444Skins.skinIds(j).includes(id)),K=G.Q30Khung;
 if(i==null||id==='original'||loadingPress||!K)return preview(canvas,id,false);
 const c=canvas.getContext('2d'),w=canvas.width/2,h=canvas.height;let ok=true;
 c.clearRect(0,0,w*2,h);
 const rests=[0,1].map(j=>(p,k)=>draw(p,{i,skin:id,evo:!!j,move:'idle',height:k,still:true,poseOnly:true}));
 const boxes=rests.map((rest,j)=>K.bounds('duo-'+id+'-'+j,rest)),muc=K.chung(boxes.map(box=>({box,w,h})),{top:.05,body:.8});
 for(const j of [0,1]){
  const rest=rests[j],at=K.place(boxes[j],w,h,{top:.05,body:.8,muc});
  c.save();c.translate(w*j+at.x,at.y);
  try{ok=rest(c,at.k)!==false&&ok}finally{c.restore()}
 }
 return ok;
}
function reel(canvas,i,id,time,still){
 if(!G.Q16FX||!themes[id])return false;
 const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
 const total=G.Q16FX.duration(id,'ult'),t=still?total*.38:time%(total+.82);
 const progress=Math.min(1,t/total),x=.307*w,y=.814*h,height=h*(i===3?.34:.473);
 const opt={id,i,evo:true,kind:'ult',progress,x,y,height,face:1,still};
 c.clearRect(0,0,w,h);
 G.Q16FX.draw(c,{...opt,layer:'back'});
 c.save();c.translate(x,y);
 let ok;
 try{ok=draw(c,{...opt,skin:id,move:progress>=1?'idle':'ult',time,poseOnly:true})}finally{c.restore()}
 G.Q16FX.draw(c,{...opt,layer:'front'});
 return ok;
}
// The compact optional patches do not delay the native print promise.
// Refresh any preview cached before a patch decoded.
document.addEventListener('q19patch',()=>{
 outlines.clear();portraits.clear();G.Q444Skins?.refresh?.();
 document.dispatchEvent(new Event('q30skins'));
});
let loadingPress=!!G.Q19Press?.ready;
const prints=Promise.resolve(G.Q19Press?.ready).catch(()=>false).finally(()=>{loadingPress=false;setTimeout(()=>{outlines.clear();portraits.clear();G.Q444Skins?.refresh?.();document.dispatchEvent(new Event('q30skins'))},0)});
const ready=Promise.all([G.Q15Team?.ready,G.Q16Cast?.ready,G.Q18Tailor?.ready,G.Q18Other?.ready,prints,G.Q27Skins?.ready]);
G.Q16Skins=Object.freeze({draw,current,preview,duo,portrait,reel,ready,drummer});
})();
