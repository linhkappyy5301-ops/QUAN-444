// Stencils for the menu & the four preparation links. No innerHTML rewrites
// of a game control: hotkeys and listeners stay on their original nodes.
(()=>{
 'use strict';
 const shapes={
  start:'M2 17Q14 3 30 16Q15 29 2 17ZM3 13L10 8M18 7L26 10M4 21L10 24M23 24L28 20M21 16a5 6 0 1 1-10 0a5 6 0 1 1 10 0M16 13v6',
  life72Open:'M2 8L9 10L13 6L17 10L25 8L28 5L27 15L23 21L20 20L17 27L13 23L8 24L8 19L4 16ZM6 12L12 15L9 16ZM20 15L25 12L23 17ZM14 19L17 18M22 8L21 4M6 20L3 24',
  arena999Open:'M5 3L10 5L22 18L19 21L5 9ZM22 15L16 23M21 21L27 26M26 23L24 27M20 14L27 8L28 3L22 5L16 11M11 15L5 22M10 19L4 26M5 16L14 24M2 23L8 28',
  prefs57:'M14 4L18 3L19 7L23 9L26 7L29 12L26 15L26 18L29 21L25 25L22 23L18 25L17 29L12 28L12 25L8 22L5 24L2 19L5 16L4 13L2 10L6 6L9 9L13 8ZM21 16a5 5 0 1 0-10 0a5 5 0 1 0 10 0M13 18L19 14',
  team:'M12 6L19 5L21 11L18 17H13L10 12ZM6 26L8 21L14 19L16 23L18 19L24 21L26 26ZM7 9L4 10L4 15L7 17M6 19L2 21M24 9L27 10L28 15L25 17M26 19L30 22',
  gear:'M3 11L28 9L29 26L3 27ZM11 10L12 6L19 5L21 9M3 14L28 13M15 16L16 23M12 20L20 19M6 23V21M26 17V20',
  skills:'M17 3L24 4L17 14L26 13L8 30L13 19L5 20ZM4 8L8 10M24 22L28 25M8 4L10 7',
  skins:'M3 11L9 5L13 4L16 9L20 4L24 5L30 12L25 17L23 14L24 27L8 28L9 14L7 17ZM13 4L10 10L14 13L16 9L19 13L22 9L20 4M15 14L16 26M9 21L12 20M19 20L23 20'
 };
 function mark(node,key){
  if(!node||node.querySelector('.brand12')||!shapes[key])return;
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('class','brand12');svg.setAttribute('aria-hidden','true');svg.setAttribute('viewBox','0 0 32 32');
  svg.innerHTML='<path d="'+shapes[key]+'" stroke="currentColor" stroke-linejoin="round" stroke-width="2.1" fill="none"/>';
  node.prepend(svg);
 }
 function menu(){for(const n of document.querySelectorAll('#nav57 button'))mark(n,n.id)}
 menu();addEventListener('load',menu,{once:true});
 const setup=()=>{for(const n of document.querySelectorAll('#slots104 button[data-kit]'))mark(n,n.dataset.kit)};
 const slots=document.querySelector('#slots104');
 if(slots){setup();new MutationObserver(setup).observe(slots,{childList:true})}
 else document.addEventListener('click',e=>{if(e.target.closest('.mission72,#eye104,[data-kit]'))requestAnimationFrame(setup)},true);
})();
