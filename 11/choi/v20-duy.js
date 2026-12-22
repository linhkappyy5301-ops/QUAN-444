// QUẬN 444 · 10.20 · Lê Duy
// Atlas units, including the armour. Each sleeve is measured shoulder,
// elbow, fist centre, inner radius, outer seam. The neck line runs left
// to right. Keep the upper-body cuts local to the cached costume.
(()=>{
'use strict';
const {PI,sin,cos,max,min,atan2}=Math;
const plain=[
 {dye:'#302523',neck:[220,114, 144,106,182,105,199,108,224,118,248,121,272,115,296,115],
  near:[177,164,168,211,179,258,20, 169,149,189,146,198,174,196,197,202,209,193,220,193,239,204,260,199,278,169,281,151,269,145,235,127,212,156,164],
  far:[272,170,282,212,292,258,11, 269,149,285,145,315,200,316,281,285,281,278,252,273,222,272,193],
  cloth:[174,138, 109,113,181,109,196,139,168,155,141,193,139,232,105,232]},
 {dye:'#603019',neck:[640,114, 548,105,600,104,622,108,640,118,661,122,683,116,703,116],
  near:[589,155,573,199,581,256,17, 565,131,598,138,606,151,600,187,600,204,587,206,589,236,605,256,597,275,578,281,550,268,540,210,538,180],
  far:[683,165,695,208,701,254,10, 687,142,725,163,723,281,693,276,688,253,697,242,691,210,692,202,691,186,681,153]},
 {dye:'#332727',neck:[1060,115, 977,99,1014,102,1026,101,1041,106,1065,117,1081,121,1110,113,1132,113],
  near:[1004,165,994,205,999,258,19, 983,156,1008,141,1023,159,1028,185,1018,209,1010,211,1014,239,1023,257,1017,281,993,284,970,277,956,183],
  far:[1111,168,1117,208,1128,257,13, 1102,145,1111,137,1149,171,1148,283,1119,278,1111,240,1101,225,1100,199]},
 {dye:'#2b311e',neck:[221,532, 141,529,182,526,200,528,229,539,249,541,270,530,300,531],
  near:[178,581,164,629,173,680,21, 153,569,177,557,196,563,202,583,198,626,202,638,187,647,187,661,198,674,194,701,165,705,139,697,122,620,130,604],
  far:[273,586,282,627,286,678,12, 272,564,288,563,309,601,308,705,278,703,273,666,272,649,282,633,279,604],
  cloth:[175,547, 92,524,175,519,203,540,182,556,161,565,137,609,91,628]},
 {dye:'#1d2435',neck:[634,532, 530,520,595,533,619,536,642,542,661,545,694,531,717,531],
  near:[599,591,589,639,599,679,22, 570,600,585,578,609,579,623,597,617,621,623,638,617,659,627,676,617,699,595,703,579,695,574,666,559,647,560,630],
  far:[685,591,698,634,706,677,12, 686,574,726,585,725,704,699,701,688,658,686,644,694,632,692,610]},
 {dye:'#36271d',neck:[1056,532, 966,519,1004,522,1033,525,1058,535,1084,541,1110,527,1129,525],
  near:[1009,587,1001,629,1005,678,21, 985,561,1010,562,1033,573,1042,603,1039,623,1020,644,1022,658,1031,682,1020,701,986,704,970,688,956,620],
  far:[1111,589,1121,626,1129,679,12, 1115,578,1147,580,1147,702,1123,701,1113,647,1116,622,1111,605],
  cloth:[1000,544, 932,520,1003,519,1016,552,980,581,953,611,934,598]},
 {dye:'#64191a',neck:[221,952, 130,941,180,940,197,944,226,954,251,959,277,949,294,944],
  near:[175,995,159,1053,168,1104,23, 142,943,175,941,202,957,205,988,196,1014,198,1035,189,1043,201,1058,188,1077,194,1116,174,1127,138,1123,116,1068,119,1013],
  far:[271,999,283,1049,286,1100,13, 266,983,281,968,316,1012,313,1126,283,1124,274,1094,273,1074,268,1053,278,1038,277,1021]},
 {dye:'#39281f',neck:[642,951, 555,942,601,940,617,942,640,954,660,958,683,951,708,947],
  near:[581,994,572,1046,575,1105,21, 542,978,566,961,597,958,616,973,613,998,602,1019,609,1033,593,1049,590,1084,601,1100,593,1126,567,1128,541,1115,532,1051],
  far:[690,1002,698,1052,706,1098,13, 685,980,708,978,728,999,730,1127,700,1126,692,1090,682,1063,688,1046]},
 {dye:'#734042',neck:[1051,951, 972,941,1017,941,1036,945,1066,955,1083,959,1110,950,1137,951],
  near:[1013,1006,998,1054,1003,1104,22, 957,1035,985,997,1015,974,1035,982,1040,999,1038,1034,1036,1087,1021,1086,1031,1102,1020,1127,991,1126,966,1087,954,1073],
  far:[1111,1009,1121,1054,1129,1101,11, 1113,1014,1128,1011,1147,1050,1147,1127,1121,1124,1116,1084,1108,1074,1113,1054],
  cloth:[1007,965, 929,948,997,941,1027,969,990,992,955,1043,925,1044]}
];
const beast=[
 {dye:'#251b21',neck:[251,126, 126,134,157,122,191,110,216,113,250,130,281,135,305,125,338,124],
  near:[190,175,183,225,196,275,19, 158,186,183,163,205,169,215,194,207,213,213,245,226,264,225,291,216,298,215,316,198,318,166,301,161,255,166,224,157,211],
  far:[301,178,309,224,319,269,14, 294,158,323,166,346,199,346,319,307,320,305,290,309,280,300,262,298,229],
  cloth:[183,170, 68,145,146,127,174,144,183,159,156,194,166,238,166,267,187,303,166,372,86,397,62,313]},
 {dye:'#4b2719',neck:[636,123, 513,137,556,119,595,111,625,119,647,133,676,137,699,128,736,125],
  near:[577,155,564,212,583,259,28, 511,175,545,143,572,129,598,130,618,151,614,179,605,190,612,215,603,231,615,258,602,279,568,285,547,276,541,250,516,215],
  far:[690,164,709,209,711,260,16, 689,142,718,145,738,175,740,283,698,285,690,265,699,239,691,215,691,195],
  cloth:[538,225, 476,223,514,224,550,231,557,268,523,349,483,362]},
 {dye:'#2a211d',neck:[1050,125, 939,104,957,108,980,115,1001,109,1035,121,1063,136,1092,138,1123,131,1149,128],
  near:[995,153,975,220,1000,270,27, 963,121,1000,118,1026,130,1039,156,1020,181,1003,181,1010,201,1019,223,1021,239,1043,265,1033,293,1008,303,973,301,949,273,929,242,939,214,952,180,941,163],
  far:[1104,173,1118,216,1127,273,19, 1108,172,1155,168,1159,304,1111,304,1098,282,1108,245,1103,224,1099,212]},
 {dye:'#163124',neck:[248,543, 126,544,180,537,215,538,236,551,262,561,279,561,310,543,341,539],
  near:[207,590,194,636,207,679,19, 180,579,216,579,230,585,227,606,223,619,219,649,234,676,229,704,197,706,183,697,170,649,173,610],
  far:[296,598,307,633,316,677,14, 294,591,312,592,340,630,341,703,309,704,299,673,293,641]},
 {dye:'#192435',neck:[646,547, 527,476,551,491,564,523,591,525,622,539,654,554,679,557,706,544,745,541],
  near:[598,576,581,636,600,679,24, 565,548,600,532,632,543,642,580,622,612,614,629,614,650,629,673,621,699,592,705,570,691,567,665,546,634,556,609,550,573],
  far:[703,596,712,635,723,677,15, 698,581,725,575,749,618,746,704,712,701,704,675,699,647],
  cloth:[564,571, 443,449,511,416,596,419,628,497,595,525,552,554,552,615,580,675,577,713,472,721,442,643]},
 {dye:'#403124',neck:[1047,548, 936,549,984,540,1009,533,1039,547,1064,558,1091,556,1115,543,1130,539],
  near:[998,591,982,638,999,682,20, 954,597,977,567,1009,560,1039,578,1020,603,1007,620,1014,655,1023,680,1015,706,983,706,963,687,951,647],
  far:[1110,599,1121,640,1133,685,14, 1105,585,1120,587,1140,612,1155,690,1147,709,1120,709,1109,675,1102,635],
  cloth:[975,598, 854,634,923,627,954,602,956,651,979,699,985,752,868,779,856,757]},
 {dye:'#211a21',neck:[263,978, 132,933,172,933,202,918,226,931,255,949,282,972,308,982,338,969,358,964],
  near:[192,990,174,1057,189,1117,21, 148,981,166,958,202,957,224,981,218,1005,204,1028,204,1047,197,1056,211,1078,231,1105,234,1146,212,1179,149,1171,135,1108,137,1031],
  far:[317,1003,333,1059,349,1112,19, 319,1008,344,1016,371,1054,381,1154,357,1184,306,1176,321,1125,317,1095,317,1067,309,1041]},
 {dye:'#31231d',neck:[649,978, 476,936,542,935,586,937,615,932,646,950,678,977,706,1000,727,1004,804,955],
  near:[575,992,541,1040,517,1111,34, 539,995,558,963,589,969,598,999,568,1029,566,1067,592,1098,586,1153,564,1177,528,1188,445,1178,440,1072,480,1038,500,994],
  far:[695,1011,729,1061,759,1129,21, 699,998,730,1008,770,1046,809,1110,805,1199,728,1197,706,1137,718,1104,728,1096,693,1067,684,1032],
  cloth:[552,955, 438,930,544,931,558,950,535,972,499,988,464,990,438,982]},
 {dye:'#522331',neck:[1055,966, 925,966,987,950,1013,944,1046,956,1075,975,1102,978,1126,968,1163,967],
  near:[1009,992,994,1052,1009,1104,23, 966,1009,990,973,1021,965,1044,978,1042,1006,1023,1043,1024,1082,1035,1109,1025,1134,987,1131,974,1087,960,1062],
  far:[1110,1018,1120,1066,1133,1111,13, 1100,1012,1114,1009,1125,1036,1135,1056,1157,1112,1144,1139,1123,1132,1111,1096,1106,1067],
  cloth:[985,978, 854,966,971,960,992,978,971,1017,967,1075,988,1115,974,1162,882,1227,846,1221]}
];
function canvas(w,h){
 const f=document.createElement('canvas');f.width=w;f.height=h;f.v10Inked=true;return f
}
function polygon(pts){
 const path=new Path2D();path.moveTo(pts[0],pts[1]);
 for(let j=2;j<pts.length;j+=2)path.lineTo(pts[j],pts[j+1]);path.closePath();return path
}
// Retain only the pixels needed to turn each piece. Leave a small overlap
// across the cut on both halves, hidden by the elbow pad.
function slice(frame,path,x,y,r,b){
 const l=max(frame.x,x),t=max(frame.y,y),w=min(frame.x+frame.i.width,r)-l,h=min(frame.y+frame.i.height,b)-t;
 const out=canvas(max(1,w),max(1,h)),g=out.getContext('2d');
 g.translate(-l,-t);if(path)g.clip(path);g.drawImage(frame.i,frame.x,frame.y);
 return {i:out,x:l,y:t}
}
function release(f,g,pts){
 const path=polygon(pts),xs=pts.filter((u,j)=>!(j%2)),ys=pts.filter((u,j)=>j%2);
 const out=slice(f,path,min(...xs),min(...ys),max(...xs)+1,max(...ys)+1);
 g.save();g.globalCompositeOperation='destination-out';g.lineWidth=2;g.lineJoin='round';
 g.fill(path);g.stroke(path);g.restore();
 return out
}
function part(f,g,[x,y,ex,ey,hx,hy,r,...seam]){
 const image=release(f,g,seam);
 const top=slice(image,null,image.x,image.y,image.x+image.i.width,ey+Math.ceil(.4*r));
 const low=slice(image,null,image.x,ey-Math.ceil(.4*r),image.x+image.i.width,image.y+image.i.height);
 return {x,y,ex,ey,r,top,low,a:atan2(x-ex,ey-y),b:atan2(ex-hx,hy-ey)}
}
function stroke(c,gauge,ink,pts){
 c.lineCap='round';c.lineJoin='round';c.strokeStyle=ink;c.lineWidth=gauge;
 c.beginPath();c.moveTo(pts[0],pts[1]);
 for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.stroke()
}
function plate(c,f){c.drawImage(f.i,f.x,f.y)}
function ink(c,color,pts,line=4){
 const p=polygon(pts);c.fillStyle=color;c.fill(p);
 c.lineWidth=line;c.strokeStyle='#170f10';c.lineJoin='round';c.stroke(p)
}
// The edge that runs to the top of the lifted thigh. A cut on the fabric
// seam, rather than across the scan line, preserves uneven coat tails.
const hems=[
 [[185,255,171,277,160,294,213,282,225,277,242,264,264,280,290,286,279,249],
  [609,246,594,269,616,278,643,261,658,267,694,272,686,242],
  [1014,243,1006,274,1048,279,1068,259,1093,276,1113,280,1104,246],
  [187,660,180,682,170,696,209,684,223,674,248,679,280,694,273,656],
  [592,655,581,686,619,714,640,685,660,684,681,700,698,700,687,656],
  [1014,665,1003,693,1022,712,1050,706,1069,680,1082,695,1117,705,1111,658],
  [174,1099,160,1125,190,1138,226,1119,248,1112,278,1134,270,1098],
  [591,1093,563,1132,618,1127,636,1114,657,1124,695,1134,686,1092],
  [1014,1083,974,1144,1039,1161,1071,1109,1100,1156,1133,1145,1112,1084]],
 [[197,246,188,274,215,312,248,271,264,288,284,280,300,265],
  [577,241,562,265,596,293,628,275,652,271,681,279,702,266],
  [971,260,974,288,1026,303,1055,268,1084,303,1106,298,1102,253],
  [206,655,196,688,218,700,243,684,267,696,290,685,302,674],
  [569,649,575,692,590,709,628,682,649,705,683,697,701,678],
  [995,651,979,693,1015,699,1037,680,1052,699,1068,685,1103,698,1102,667],
  [195,1074,205,1121,232,1104,249,1130,264,1104,284,1117,311,1089],
  [555,1072,595,1106,612,1120,639,1095,654,1115,687,1100,691,1079],
  [1003,1075,982,1142,1022,1154,1054,1128,1077,1159,1127,1145,1101,1070]]
];
// The poster hides the fastener or the entire inner fold behind a sleeve.
// Reinstate its shadow so that the load remains attached to the spine.
function lining(c,q){
 switch(q.n){
 case 0:
  ink(c,'#32232a',[133,201,180,143,243,137,239,271,201,303,180,334,175,292,143,323]);
  ink(c,'#20181f',[148,238,198,186,168,262,204,234,155,301,157,273,134,278],3);break;
 case 1:
  for(let d of [0,1]){
   const offset=18*d;
   stroke(c,26,'#291812',[588,148,566+offset,201,521+offset,250+24*d]);
   stroke(c,19,'#bf721f',[588,148,566+offset,201,521+offset,250+24*d]);
   stroke(c,5,'#edaf45',[593,153,567+offset,203,520+offset,254+24*d])
  }break;
 case 2:
  ink(c,'#2a1816',[920,131,964,114,994,123,995,200,933,205]);
  stroke(c,25,'#221619',[932,174,974,166,1000,159]);
  stroke(c,12,'#824428',[937,173,975,165,1000,156]);break;
 case 3:
  ink(c,'#771d15',[130,620,193,558,235,567,200,676,146,726,156,700,115,719]);
  ink(c,'#451518',[147,643,204,572,177,651,135,701],3);break;
 case 4:
  ink(c,'#122139',[515,536,593,511,639,561,605,663,567,678,528,602]);
  ink(c,'#2d4b6f',[505,552,614,539,532,578,568,555],3);
  ink(c,'#315482',[543,603,590,581,559,626,575,597],3);break;
 case 5:
  // Four brass shoulder bearings overlap the centre pair of arms.
  for(const [x,y] of [[957,567],[944,605],[1119,566],[1153,612]]){
   stroke(c,29,'#160f13',[x,y,1046,588]);
   stroke(c,21,'#704122',[x,y,1046,588]);
   stroke(c,8,'#d29847',[x,y-3,1046,585])
  }
  ink(c,'#913619',[923,627,994,553,1036,558,997,671,952,715,953,684,919,722]);
  ink(c,'#552020',[929,634,994,570,952,658,934,685],3);break;
 case 6:
  // Articulated hook tail. Continue the armour to the pelvis.
  stroke(c,38,'#140e17',[129,1060,164,1081,207,1085,241,1063]);
  ink(c,'#483741',[150,1051,168,1066,191,1058,180,1096,163,1089,151,1098]);
  ink(c,'#241e29',[179,1067,193,1076,220,1065,209,1108,195,1099,182,1107]);
  stroke(c,4,'#904047',[162,1085,180,1077,174,1090]);break;
 case 7:
  ink(c,'#743011',[464,971,522,962,575,942,569,963,523,986,492,983,460,1002,476,977,440,982]);
  ink(c,'#ce5220',[496,968,548,940,547,956,500,977,489,993],2);
  stroke(c,42,'#1b1115',[538,1036,576,986,608,985]);
  stroke(c,29,'#553127',[537,1031,578,981,615,987]);break;
 case 8:
  ink(c,'#7c273c',[916,1085,973,968,1034,966,1004,1077,920,1151,937,1118,896,1151]);
  ink(c,'#47142b',[934,1096,994,991,975,1077,914,1139],3);
  stroke(c,20,'#190e16',[967,1204,1073,1092,1145,1017]);
  stroke(c,11,'#6f263b',[967,1204,1073,1092,1145,1017]);
  stroke(c,4,'#b8884f',[966,1199,1014,1149]);break
 }
}
function build(q,p){
 const spec=(q.e?beast:plain)[q.n],{neck,dye}=spec,[nx,ny,...seam]=neck;
 const body={i:canvas(q.w,q.h),x:q.x,y:q.y},g=body.i.getContext('2d');
 g.translate(-q.x,-q.y);
 // The lava gauntlet's first hinge now belongs to its own elbow.
 let joints=q.e&&q.n===7?[]:p.joints;
 if(joints!==p.joints)for(const a of p.joints)g.drawImage(a.im,a.l,a.t);
 if(q.e&&q.n===3){
  const j=joints[0],im=canvas(j.im.width,j.im.height),u=im.getContext('2d');
  u.drawImage(j.im,0,0);u.clearRect(165-j.l,522-j.t,26,14);
  joints=[{...j,im}]
 }
 g.drawImage(p.core,q.x,q.y);
 const head=release(body,g,[seam[0],q.y-2,...seam,seam[seam.length-2],q.y-2]);
 if(q.e&&q.n===4)g.clearRect(520,445,56,67);
 if(q.e&&q.n===6)g.clearRect(108,969,52,63);
 if(q.e&&q.n===7){
  g.clearRect(439,989,54,55);
  g.clearRect(439,982,22,30)
 }
 if(q.e&&q.n===4)g.clearRect(526,674,68,50);
 if(q.e&&q.n===6)g.clearRect(307,1092,10,98);
 if(q.e&&q.n===8)g.clearRect(1118,1050,41,2);
 if(!q.e&&q.n===4)g.clearRect(531,489,58,41);
 if(!q.e&&q.n===6)g.clearRect(139,1088,7,31);
 const near=part(body,g,spec.near),far=part(body,g,spec.far);
 // Left of the lens the fists are open to view. The away hand is
 // foreshortened on the poster. Dress it with the matching cuff in profile.
 if(!q.e&&q.n!==7&&q.n!==4){
  const low=near.low,scale=q.n===8?.72:.82;
  const pad=canvas(132,130),u=pad.getContext('2d');
  u.translate(68,22);u.scale(scale,scale);
  u.drawImage(low.i,low.x-near.ex,low.y-near.ey);
  u.setTransform(1,0,0,1,0,0);u.globalCompositeOperation='source-atop';
  u.fillStyle='rgba(26,16,21,.24)';u.fillRect(0,0,pad.width,pad.height);
  far.low={i:pad,x:far.ex-68,y:far.ey-22};far.b=near.b;
 }
 if(q.e&&q.n===6){
  const t=near.top;t.i.getContext('2d').clearRect(0,1021-t.y,157-t.x,31)
 }
 const cloth=spec.cloth?release(body,g,spec.cloth.slice(2)):null;
 const hem=hems[+q.e][q.n],z=hem.length;
 const edge=polygon([...hem,q.r,hem[z-1],q.r,q.b,q.x,q.b,q.x,hem[1]]);
 g.save();g.globalCompositeOperation='destination-out';g.fill(edge);g.restore();
 g.save();g.globalCompositeOperation='source-atop';stroke(g,7,'#1a0f14',hem);g.restore();
 // Shaded panel underneath the swinging arm, bounded by collar and belt.
 // Only the newly exposed side of the coat should be visible here.
 g.globalCompositeOperation='destination-over';
 const x=q.root,t=min(p.top-12,near.ey+.121*q.h),left=near.x-near.r*.51;
 const side=[near.x-3,near.y-6,nx-12,ny+9,far.x-5,far.y,far.x-2,t-20,x,t-1,
   near.x+3,t+3,left-4,t-9,left+2,near.ey+13,left-1,near.ey-17];
 stroke(g,18,'#171013',[near.x+1,near.y+5,near.x-3,near.ey+5,near.x+8,t-9]);
 stroke(g,4,'#5a4434',[near.x+4,near.ey-5,near.x+4,near.ey+17]);
 const back=polygon(side);
 g.lineWidth=7;g.lineJoin='round';g.strokeStyle='#140e0f';g.stroke(back);
 g.fillStyle=dye;g.fill(back);
 if(!q.e&&q.n===4)g.clearRect(525,638,58,36);
 if(!q.e&&q.n===6){g.clearRect(131,1090,26,30);stroke(g,10,'#23191d',[166,1118,184,1101])}
 // Small boundary scraps from the original cape, claw and armour seams.
 if(q.e){
  if(q.n===2)g.clearRect(1017,293,17,12);
  if(q.n===5)g.clearRect(1159,536,10,13);
  if(q.n===6){
   g.clearRect(126,1055,10,24);
   far.low.i.getContext('2d').clearRect(315-far.low.x,1116-far.low.y,7,30)
  }
  if(q.n===7)far.top.i.getContext('2d').clearRect(754-far.top.x,1062-far.top.y,14,11);
  if(q.n===8){
   g.clearRect(951,1167,38,60);
   near.top.i.getContext('2d').clearRect(960-near.top.x,1031-near.top.y,5,18)
  }
 }
 return {body,head,near,far,cloth,joints,spec,nx,ny}
}
function turn(c,f,x,y,angle){
 c.save();c.translate(x,y);c.rotate(angle);c.translate(-x,-y);plate(c,f);c.restore()
}
// The sleeve leads the fist. Cast iron and a stretched claw swing less
// than a free hand. A walking arm unfolds instead of punching forward.
function swing(c,a,near,strength,pace,drive,lag,bend,dye,drag){
 const {x,y,ex,ey,r}=a;
 const back=near?1:-1;
 const sway=drive*back,follow=lag*back;
 const A=(.125-.79*sway*pace)*strength;
 const B=(-bend-.13-.78*follow*pace)*strength;
 const first=(A-a.a*strength)*drag,second=(B-a.b*strength)*drag-first;
 c.save();c.translate(x+back*drive*6*strength,y+strength*(2*sway-2));c.rotate(first);c.translate(-x,-y);
 // The far sleeve is partly hidden on the poster. Complete its inside
 // edge with the same shadow that separates it from the shirt.
 if(!near){
  stroke(c,2*r,'#150f11',[x,y,ex,ey]);
  stroke(c,1.5*r,dye,[x,y,ex,ey])
 }
 plate(c,a.top);
 c.translate(ex,ey);c.rotate(second);c.translate(-ex,-ey);
 if(!near){
  stroke(c,2*r,'#150f11',[ex,ey,ex-2,ey+22]);
  stroke(c,1.5*r,dye,[ex,ey,ex-2,ey+22])
 }
 plate(c,a.low);c.restore()
}
// Range of shoulder, elbow and delayed sleeve tip, in costume order.
const effort=[
 [.94,.63,.05],[1.04,.73,.08],[.84,.59,.12],[1.09,.74,.04],
 [.88,.61,.09],[1.06,.72,.04],[1.01,.68,.07],[.91,.6,.13],[.82,.6,.11]
];
function back(c,q,p,m){
 const f=p.duy20||(p.duy20=build(q,p)),{spec,cloth,joints}=f;
 const delay=effort[q.n][2];
 const walk=m.action==='walk';
 const strength=(walk?.48:1)*(m.run??1),a=(m.phase+(walk?0:.065))*2*PI-delay;
 const drive=-cos(a),lag=-cos(a-.25-delay),w=sin(2*a-.72),wild=q.e;
 if(wild)lining(c,q);
 if(!wild&&q.n===4){
  ink(c,'#1f2d47',[574,641,621,608,588,711,565,753,525,721]);
  const d=sin(2*a-1.12)*.1+.12;
  c.save();c.translate(596,652);c.rotate(d*strength);c.translate(-596,-652);
  const tail=polygon([564,684,587,701,610,706,567,773,509,749,517,704]);
  stroke(c,18,'#243659',[586,657,576,701,557,725]);
  c.clip(tail);c.drawImage(q.img,q.x,q.y,q.w,q.h,q.x,q.y,q.w,q.h);c.restore()

 }
 // Tail, scarf, or the four additional arms move from back to front.
 for(let i=0;i<joints.length;i++){
  const j=joints[i],isArm=wild&&q.n===5;
  const theta=isArm?j.d*(.075*drive+.069*sin(2*a-i*.66)):wild&&q.n===6?
    -.073+.14*sin(a-.47)+.03*w:.17+.125*sin(2*a-1.27);
  turn(c,{i:j.im,x:j.l,y:j.t},j.u,j.v,theta*strength)
 }
 if(cloth){
  const sail=wild&&q.n===4;
  turn(c,cloth,spec.cloth[0],spec.cloth[1],strength*(sail?.021+.045*sin(a-.3):.142+.103*sin(2*a-1.49)+.042*lag))
 }
}
function draw(c,q,p,m){
 const f=p.duy20||(p.duy20=build(q,p)),{head,nx,ny,spec,near,far,body}=f;
 const [pace,bend,delay]=effort[q.n];
 const walk=m.action==='walk';
 const strength=(walk?.48:1)*(m.run??1),a=(m.phase+(walk?0:.065))*2*PI-delay;
 const drive=-cos(a),lag=-cos(a-.25-delay),w=sin(2*a-.72);
 const wild=q.e,heavy=wild&&q.n===7,claw=wild&&q.n===6;
 const flex=walk?bend*.4:bend;
 swing(c,far,false,strength,pace,drive,lag,flex,spec.dye,heavy?.61:claw?.68:wild?.8:.91);
 plate(c,body);
 swing(c,near,true,strength,pace,drive,lag,flex,spec.dye,heavy?.43:claw?.65:wild?.86:1);
 turn(c,head,nx,ny,strength*((wild?-.056:-.088)+.032*w-.015*lag))
}
globalThis.Q20Duy=Object.freeze({draw,back})
})();
