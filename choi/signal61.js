// The street keeps running. The caller owns the keys, choice and lifetime.
(() => {
  'use strict';
  const ink = {person:'#80f4db', event:'#ffc074', beast:'#f6a8db'};
  const effects = {
    guard:['Khiên','#9edbff','M4 0h2v1h3v5H8v2H6v1H5v1H4V9H3V8H1V6H0V1h4z M4 2H2v4h1v1h1v1h1V2z'],
    charge:['Nạp năng lượng','#ffc776','M4 0h5v1H8v1H7v1H6v1h3v1H8v1H7v1H6v1H5v1H4v1H2V8h1V6H0V5h1V4h1V3h1V2h1z'],
    heal:['Hồi máu','#ff9586','M3 0h4v3h3v4H7v3H3V7H0V3h3z'],
    scan:['Quét','#7ef2d7','M0 0h4v1H1v3H0z M6 0h4v4H9V1H6z M0 6h1v3h3v1H0z M9 6h1v4H6V9h3z M3 3h4v4H3z']
  };
  let panel, line, actions;
  function mount() {
    if (panel) return true;
    if (typeof document === 'undefined' || !document?.createElement) return false;
    const host = document.getElementById?.('viewport');
    if (!host?.appendChild || !host.ownerDocument) return false;
    panel = document.createElement('aside');
    panel.id = 'signal61';
    panel.hidden = true;
    panel.setAttribute('aria-label','Tín hiệu trong hẻm');
    line = document.createElement('div');
    line.setAttribute('role','status');
    line.setAttribute('aria-atomic','true');
    actions = document.createElement('div');
    panel.append(line,actions);
    host.appendChild(panel);
    return true;
  }
  function show(beat,pick) {
    if (!mount()) return;
    panel.classList.remove("fold61");
    panel.style.setProperty('--wire',ink[beat.kind]);
    const who = document.createElement('strong');
    who.textContent = beat.who;
    line.replaceChildren(who,' '+beat.line);
    actions.replaceChildren(...beat.actions.map(({label,effect},i) => {
      const b = document.createElement('button'), key = i ? 'C' : 'Z';
      const [benefit,color,path] = effects[effect];
      b.type = 'button';
      b.setAttribute('aria-keyshortcuts',key);
      b.setAttribute('aria-label',label+' · '+benefit+' ('+key+')');
      b.title = benefit+' · '+key;
      b.innerHTML = '<kbd>'+key+'</kbd><span></span><svg aria-hidden="true" viewBox="0 0 10 10" shape-rendering="crispEdges"><path fill-rule="evenodd" fill="'+color+'" d="'+path+'"/></svg>';
      b.querySelector('span').textContent = label;
      b.onpointerdown = e => e.stopPropagation();
      b.onclick = e => {
        e.stopPropagation();
        if (!panel.hidden && actions.contains(b)) pick(i);
      };
      return b;
    }));
    panel.hidden = false;
  }
  function echo(text) {
    if (!mount()) return;
    actions.replaceChildren();
    panel.classList.remove("fold61");
    line.textContent = text;
    panel.hidden = false;
  }
  function fold(beat,expand) {
    if(!mount())return;
    const b=document.createElement('button');
    b.type='button';b.textContent='◈  '+beat.who;
    b.title='Nghe lại · Z / C';b.setAttribute('aria-label','Nghe lại lời gọi từ '+beat.who);
    b.onpointerdown=e=>e.stopPropagation();
    b.onclick=e=>{e.stopPropagation();expand()};
    line.replaceChildren();actions.replaceChildren(b);
    panel.classList.add('fold61');panel.hidden=false;
  }
  function hide() {
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    actions.replaceChildren();
    line.replaceChildren();
  }

  // Two canvas units per stitch. Group runs by dye once, before the draw loop.
  function sprite(rows) {
    const dyes = {};
    rows.forEach((row,j) => {
      for (let i=0,end; i<row.length; i=end) {
        const ch=row[i];
        end=i+1;
        while (row[end]===ch) ++end;
        if (ch!=='.') (dyes[ch] ||= []).push([2*i-row.length,2*(j-rows.length),2*(end-i)]);
      }
    });
    return Object.entries(dyes);
  }
  const atlas = {
    person:sprite([
      '........kkk........',
      '......kkwttkk......',
      '....kkwwttthhkk....',
      '..kkwwtttthhhhhkk..',
      'kkwttttthhhbhhhhbkk',
      'kbbbbhhbbbbbbbbbkkk',
      '.kkkkkkkkkkkkkkkkk.',
      '.....kbkbssssk.....',
      '.....khkwkbkwk.....',
      '.....kbsstssbk.....',
      '.....kkbhhbkkk.....',
      '....kaakbbtkdak....',
      '...kmaadktkdddmk...',
      '...kakdddkdddabk...',
      '..kmakdmdkddkdbk...',
      '..kaakdddkdkkdbk...',
      '..kddkdddkbkkaak...',
      '..kaakddkbddkstkk..',
      '..kstkdkkkdddkkbk..',
      '...kkdktttkkdkhtk..',
      '...kadkhtthkdkbhk..',
      '...kadkhhhhkdkkk...',
      '...kddkkkkkddbk....',
      '...kamdddddaabk....',
      '...kkkbbkkbbkkk....',
      '.....kdbkkdbk......',
      '.....kbbkkbbk......',
      '....kabbkkbbak.....',
      '...kkkkkkkkkkkk....'
    ]),
    event:sprite([
      '...wk...............',
      '....ak..............',
      '.....ak.............',
      '......akkkkkkk......',
      '......kmwwwwwwk.....',
      '.....kbkkkkkkkbk....',
      '.kkkkkkkkkkkkkkkkkk.',
      'kwwtttttttttttttthhk',
      'ktkkkakkkakkkaakkhbk',
      'ktdddddddddddddddhbk',
      'ktkkkkkkkkkkkkkkkhbk',
      'ktkddbbddbbdkmaakhbk',
      'ktkbkakkkakdkadakhbk',
      'ktkddbbddbbdkkkkkhbk',
      'ktkkkkkkkkkkkatakhbk',
      'khhhhhhhhhhhhhhhhbbk',
      '.kkkkkkkkkkkkkkkkkk.',
      '..kbbk........kbbk..'
    ]),
    beast:sprite([
      '....kk........kk....',
      '....kak......kak....',
      '....kmakkkkkkmak....',
      '...kawaaaaaaaaadk...',
      '..kmaadddddddddbdk..',
      '..kaddkkkkkkkkddbk..',
      '..kadkkwwkkwwkkdbk..',
      '..kadkkwakkkkkkdbk..',
      '..kmakkkkkkkkkkadk..',
      '.kdaadhhkkkkhhddadk.',
      'kadddddaaaaaaddddbak',
      'kdbkddddddmddddbkdbk',
      '.kkkadddddddddbbkkk.',
      '...kdadbbbbbbbdak...',
      '..kdbkbbkddkbbkbdk..',
      '..kak.kkkddkkk.kak..',
      '...k....kak.....k...',
      '.........k..........'
    ]),
    hint:sprite([
      '.kkkkkkkkkkk.',
      'kaaaaaaaaaaak',
      'kaaaaaaaaaaak',
      'kakkakkakkaak',
      'kakkakkakkaak',
      'kaaaaaaaaaaak',
      '.kkkkkaakkkk.',
      '.....kak.....',
      '.....kk......'
    ])
  };
  const pigments = {
    k:'#080c17', w:'#fff2c7', t:'#ffc36e', h:'#a35539', s:'#ea946b', b:'#282132', m:'#ecfff8'
  };
  const coats = {
    person:['#226168','#53314a','#40536c'],
    event:['#295663','#48425c','#25434e'],
    beast:['#744475','#3b506d','#903e58']
  };
  function mark(kind,x,y,t=0,variant=0) {
    if (typeof ctx==='undefined' || !ctx?.fillRect || !coats[kind]) return;
    x=Math.round(x); y=Math.round(y);
    const a=ink[kind], d=coats[kind][variant%3], prev=ctx.fillStyle;
    const bob=Math.round(Math.sin(3*t+variant)*2);
    const top=kind==='person'?58:kind==='beast'?45:36;
    const paint=(art,dy)=>{
      for (const [ch,runs] of art) {
        ctx.fillStyle=ch==='a'?a:ch==='d'?d:pigments[ch];
        for (const [i,j,len] of runs) ctx.fillRect(x+i,y+dy+j,len,2);
      }
    };
    ctx.fillStyle='#040810a8';
    ctx.fillRect(x-16,y-2,32,6);
    ctx.fillRect(x-21,y,42,2);
    ctx.fillStyle=a;
    ctx.fillRect(x-21,y-1,6,2);
    ctx.fillRect(x+15,y-1,6,2);
    paint(atlas[kind],kind==='beast'?bob-9:0);
    if (kind==='beast') {
      ctx.fillStyle=pigments.k;
      ctx.fillRect(x-6,y-31+bob,12,2);
      if (Math.floor(t*12)%43===0) ctx.fillRect(x-6,y-33+bob,12,2);
      else {
        ctx.fillStyle=a;
        ctx.fillRect(x-4,y-31+bob,2,2);
        ctx.fillRect(x+2,y-31+bob,2,2);
      }
    } else if (kind==='event') {
      ctx.fillStyle=Math.sin(t*5)>0?'#ff6952':pigments.h;
      ctx.fillRect(x+7,y-6,4,2);
    } else if (variant===1) {
      ctx.fillStyle='#ff6e63';
      ctx.fillRect(x-5,y-42,4,2);
      ctx.fillRect(x+1,y-42,4,2);
    }
    paint(atlas.hint,bob-top-6);
    ctx.fillStyle=prev;
  }
  globalThis.Signal61={show,hide,echo,mark,fold,get focused(){return !!panel?.contains(document.activeElement)},get open(){return !!panel && !panel.hidden}};
})();
