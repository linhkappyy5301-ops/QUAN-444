/* The specimen cabinet reads the active preview button, never the equipped
   outfit. Repaint only when the game's own wardrobe selection changes. */
(() => {
  'use strict';
  if (typeof document === 'undefined' || !document.defaultView ||
      typeof MutationObserver === 'undefined') return;
  const cabinet = document.getElementById('skin444');
  const tray = cabinet?.querySelector('.skinChoices444');
  if (!tray) return;

  // Stencil plates on the rear wall. Each pair is [engraving, reflected light].
  // Key light comes from the existing --tone on the swatch, not rarity or price.
  const looks = new Map(Object.entries({
    'original:duy':['ratchet','#b3ce68'], 'original:dung':['shutter','#eabb67'],
    'original:linh':['quartz','#9fcbea'], 'original:thien':['plume','#9377ae'],
    'original:khang':['moth','#ebb670'], 'original:dacol':['coil','#99aaba'],
    'hac-hoa':['thorn','#d4937b'], 'hip-hop':['speaker','#d7904f'],
    'qua-tai':['reactor','#ffc65e'], 'anh-hung':['sun','#f5c56b'],
    'ben-cang':['tide','#4fc1b9'], 'thien-menh-anh-hung':['sun','#fff0c9'],
    'khong-ngay-tro-ve':['thorn','#e44835'], 'bao-luc-va-nghe-thuat':['reactor','#5af9e8'],
    'xuan-ve':['petal','#ffe4cb'], 'linh-bang':['quartz','#b2cbff'],
    'linh-hoa':['plume','#ffbf64'], 'linh-hoang':['sun','#fff2cd'],
    'linh-loi':['arc','#ba97ff'], 'trang-non':['tide','#e5d8ff'],
    'dung-may':['shutter','#c0d4e5'], 'dung-hao':['petal','#efce8c'],
    'dung-long':['coil','#edc87a'], 'thien-dieu-xuan-ve':['plume','#a2fff1'],
    'en-sieu-thanh':['arc','#effbff'], 'tiet-thanh-minh':['moth','#dab86d'],
    'bach-kim':['coil','#f5f8ff']
  }));
  // Hand-cut radial segments. Relative to the shaft centre, radius 100.
  const dies = {
    ratchet:[16,'M-10-76v-8l5-1 1-11h9l2 11 5 2v7M0-72v9'],
    shutter:[7,'M-26-75L-9-88 55-62 44-59 8-66-11-48Z'],
    quartz:[6,'M0-99L-11-65 0-48 11-65ZM0-99V-48M-24-75L-10-57M24-75L10-57'],
    plume:[9,'M-16-57Q-23-84 21-95L-1-79 18-86Q4-70-16-57Z'],
    moth:[4,'M0-48C-72-41-60-86-37-81L-4-55Q-31-96 0-73 31-96 4-55L37-81C60-86 72-41 0-48Z'],
    coil:[10,'M-31-78Q-6-48 16-79L26-72Q4-40-31-78ZM-23-82Q-1-65 8-85'],
    thorn:[11,'M-12-66L-1-73 21-96 9-67 14-55-8-59Z'],
    speaker:[8,'M-23-76Q0-89 23-76M-17-70Q0-80 17-70M-12-64Q0-70 12-64M-2-91H2'],
    reactor:[6,'M-25-80L-15-91H15L25-80 9-52H-9ZM-15-82H15L5-63H-5Z'],
    sun:[12,'M-7-63L0-98 7-63 0-50ZM15-63L21-79'],
    tide:[8,'M-32-71C-17-38 6-104 32-71Q4-85 10-58Q-2-41-32-71Z'],
    petal:[5,'M0-52C-6-45-49-106 0-84 49-106 6-45 0-52ZM0-61L-4-75M0-61L4-75'],
    arc:[8,'M-13-54L0-73-12-77 14-98 6-81 16-79Z']
  };
  function stamp(die, light) {
    const [count, path] = dies[die];
    const marks = Array.from({length:count}, (_, i) =>
      '<use xlink:href="#rib" transform="rotate(' + (i*360/count).toFixed(2) + ')"/>').join('');
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-100 -100 200 200">' +
      '<defs><path id="rib" d="' + path + '" fill="' + light + '" fill-opacity=".13"/></defs>' +
      '<g fill="none" stroke="' + light + '">' +
      '<circle r="83" stroke-width="2" stroke-dasharray="79 3 2 3"/>' +
      '<circle r="78" stroke-width="6" stroke-dasharray="1 3.08" opacity=".7"/>' +
      '<circle r="56" stroke-dasharray="37 2 3 2"/><circle r="51" stroke-dasharray="1 3"/>' +
      '<g stroke-width="1.6" stroke-linejoin="bevel">' + marks + '</g></g></svg>';
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
  }

  // Keep compounds together when a label wraps. Preserve the exact text,
  // medal element and aria-label including the game-supplied lock message.
  const phrases = new Map([
    ['Thiên Mệnh','Anh Hùng'], ['Không Ngày','Trở Về'], ['Thiên Điểu','Xuân Về'],
    ['Bạo Lực Và','Nghệ Thuật'], ['Đêm','Bến Cảng'], ['Én','Siêu Thanh'],
    ['Tiết','Thanh Minh'], ['Áo','thầy giáo'], ['Áo choàng','đen']
  ].map(pair => [pair.join(' '),pair]));
  function typeset(label) {
    const node = label?.lastChild;
    if (node?.nodeType !== 3) return;
    const parts = phrases.get(node.data.trim());
    if (!parts) return;
    const words = parts.map(part => {
      const word = document.createElement('bdi');
      word.textContent = part;
      return word;
    });
    node.replaceWith(node.data.match(/^\s*/)[0],words[0],' ',words[1],node.data.match(/\s*$/)[0]);
  }

  // Existing selection and previews still own all button state.
  let previous,first;
  const caption = cabinet.querySelector('#skinName444');
  function reflect() {
    if (!cabinet.open) return;
    if (first !== tray.firstElementChild) {
      first = tray.firstElementChild;
      for (const button of tray.querySelectorAll('button[data-skin]')) {
        const skin = button.dataset.skin;
        const pair = looks.get(skin === 'original' ? 'original:' + tray.dataset.member : skin);
        if (pair) {
          button.style.setProperty('--engraving',stamp(...pair));
          button.style.setProperty('--alloy',pair[1]);
        }
        typeset(button.querySelector(':scope > span:not(.keyHint59)'));
      }
    }
    typeset(caption);
    const selected = tray.querySelector('button[data-skin][aria-pressed="true"]');
    if (!selected || selected === previous) return;
    previous = selected;
    const reflected = selected.style.getPropertyValue('--alloy') || '#a4ba87';
    const key = selected.style.getPropertyValue('--tone').trim();
    cabinet.style.setProperty('--v10-key', /^#[0-9a-f]{6}$/i.test(key) ? key : reflected);
    cabinet.style.setProperty('--v10-reflection', reflected);
    cabinet.style.setProperty('--v10-stamp', selected.style.getPropertyValue('--engraving') || stamp('ratchet',reflected));
  }
  const observer = new MutationObserver(reflect);
  observer.observe(tray, {childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});
  observer.observe(cabinet, {attributes:true,attributeFilter:['open']});
  if (caption) observer.observe(caption, {childList:true});
  reflect();
})();
