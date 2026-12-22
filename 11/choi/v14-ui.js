// The quay's ironworks. All plates are inert, scalable ink impressions.
// Never insert nodes into the game's grid, or take over an input/animation.
(()=>{
 'use strict';
 const style=document.documentElement.style;
 const k='#0b0908',s='#41231b',b='#9c542c',a='#e39c53',f='#ffda87',g='#589254',m='#a6d77b',w='#fbecbb';
 const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const p=(d,fill='none',stroke=k,z=1.7)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${z}"/>`;
 const c=(x,y,r,fill,st=k,z=1.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${st}" stroke-width="${z}"/>`;
 const at=(x,y,r,art,h=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${h})">${art}</g>`;
 const image=(name,X,Y,art)=>{
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${X}" height="${Y}" viewBox="0 0 ${X} ${Y}" stroke-linejoin="round" stroke-linecap="round">${art}</svg>`;
  style.setProperty('--q14-'+name,'url("data:image/svg+xml,'+encodeURIComponent(svg)+'")')
 };
 const tube=(d,t=11,col=b)=>p(d,'none',k,t+4)+p(d,'none',s,t)+p(d,'none',col,t*.64)+`<g transform="translate(0 -1.6)">${p(d,'none',a,t*.22)}</g>`;
 const bolt=(x,y,r=1)=>at(x,y,0,c(0,0,7,k)+p('M-6 0L-4 -5L3 -6L6 -1L4 5L-3 6Z',b)+p('M-5 -1L-3 -4L3 -5','none',f,1.4)+p('M-4 2L4 -3','none',k,2.3),r);
 const clasp=(x,y,d,r=1)=>at(x,y,d,p('M-5 -8Q0 -10 6 -8L5 8Q-1 9 -6 7Z',b, k,2.4)+p('M-2 -8L-3 7M2 -7L1 8','none',k,1.5)+p('M-3 -5L4 -5M-3 -2L3 -2','none',a,1.35),r);
 const lens=(x,y,r=1,lit=true)=>at(x,y,0,
  c(0,0,17,k)+c(0,0,15,b)+p('M-14 -3Q-8 -19 9 -11','none',f,2)+c(0,0,12,k)+
  seq(12,i=>at(0,0,i*30,p('M-1 -16L0 -13','none',k,1.5)))+
  p('M-11 1Q-2 -12 11 -1Q1 10 -11 1Z',lit?g:b,k,1)+
  p('M-8 1Q0 -8 8 -1Q0 5 -8 1Z',lit?m:f,lit?m:a,1)+
  p('M0 -6Q5 -1 0 6Q-4 0 0 -6Z',k,k,1)+c(3,-3,1.5,w,w,.6),r);
 const teeth=(n,facing=1)=>seq(n,i=>at(i*13,0,0,p(`M0 0L12 -1L${5+i%4} ${facing*[15,9,18,12,21][i%5]}Z`,i%3===1?'#ad7d45':'#dca958',k,2.1)+p('M3 2L5 7','none',f,1)));
 const coil=tube('M-5 18L14 18Q24 18 31 11L40 4H136',7)+tube('M8 99V43Q9 31 21 31Q40 32 46 20Q50 11 61 12L119 9',7)+
  p('M1 1L119 1L103 6L72 7Q55 6 49 15L34 38L30 31L18 51L14 43L12 74L1 96Z','#221815',k,3)+
  p('M127 7L72 12Q52 13 44 28L36 30Q42 6 74 6Z',s)+
  p('M13 74Q14 54 23 42T57 17Q40 29 32 43L27 41L18 62Z',b)+
  p('M12 86Q9 44 28 31Q39 26 47 13L34 16L27 23L7 30Z','#68412b')+
  p('M11 68Q13 40 26 34L36 26M48 12Q62 3 91 6','none',a,1.7)+
  p('M6 4L67 4L37 12L20 29L7 37Z',b)+seq(5,i=>p('M'+(25+i*5)+' 5l-7 8','none',s,2))+
  tube('M5 92V27Q6 5 29 5H75',5)+clasp(63,5,-3,.74)+clasp(6,57,92,.72)+bolt(45,8,.77)+bolt(8,40,.72)+lens(19,18,.9);
 image('claw',134,98,coil);
 image('clawR',134,98,'<g transform="translate(134 0)scale(-1 1)">'+coil+'</g>');
 const pipe=tube('M-9 8H124',9)+p('M18 5H68M76 5H92','none',f,1)+clasp(8,8,0,.85)+clasp(105,8,0,.85)+
  seq(7,i=>p('M'+(22+11*i)+' 11l2 -3','none',s,1));
 image('tube',114,16,pipe);image('riser',16,114,at(16,0,90,pipe));
 // A skull of riveted sheet metal above the voltage lead.
 const jaw=p('M1 2H170L146 13L121 12L103 23L83 18L62 29L53 24L32 34L6 21Z',s)+
   at(31,15,-8,teeth(8),.88)+tube('M1 4H166',6)+
   p('M2 3L121 4L93 16L80 12L59 24L35 22L20 34L5 26Z',b,k,3)+
   p('M10 6L106 6L70 13L63 10L41 18L17 18Z',s)+
   p('M4 19Q16 46 40 24Q27 48 10 40L16 50L3 45Z',b,k,2.5)+
   p('M7 32L11 38L24 38M36 20L54 16L67 14M4 6L89 5','none',f,1.3)+
   seq(5,i=>p('M'+(42+i*5)+' 6l-6 6','none',k,1.6))+bolt(77,8,.62)+lens(22,18,.91,false);
 image('jaw',170,54,jaw);
 image('jawR',170,54,'<g transform="translate(170 0)scale(-1 1)">'+jaw+'</g>');
 image('stud',18,18,bolt(9,9,1.15));
 image('ring',100,100,c(50,50,48,'none',k,4)+c(50,50,44,'none',b,6)+c(50,50,42,'none',k,1.8)+
  p('M7 49Q11 4 53 6L76 14','none',f,1.8)+c(50,50,35,'none',a,1.3)+
  seq(26,i=>at(50,50,i*360/26,p('M-3 -40L1 -45','none',k,2)))+
  seq(4,i=>at(50,50,i*90+45,bolt(0,-43,.8)))+
  seq(8,i=>at(50,50,i*45,p('M-7 -40L-3 -33L5 -41Z',i%2?b:f,k,1.8))));
 image('print',172,112,
  p('M0 72Q30 76 43 30Q51 68 106 21L172 3V112H0','#8e572a','none',0)+
  p('M9 82Q37 78 49 54Q72 69 121 21L104 57L172 19V112H42Z','#b87833')+
  seq(26,i=>p(`M${i*8} ${105-i*3+7*Math.cos(i*.9)}l-33 31`,'none',k,1.2))+
  lens(124,77,1.72,false));
 image('saw',122,15,p('M0 0H122V5L118 10L109 7L108 12L103 11L101 13L93 5L91 8L82 11L78 7L73 13L65 9L61 14L55 9L49 11L40 6L29 13L31 9L16 11L14 8L9 9L7 5L0 6Z','#000','none',0));
})();
