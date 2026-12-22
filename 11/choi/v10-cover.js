// The private cover reuses the original buttons, focus order and callbacks.
(() => {
  'use strict';
  if (!globalThis.V10Private || !document.documentElement.matches('html.preview10[data-masters]')) return;
  const cover = document.getElementById('titleScreen');
  if (!cover) return;
  const pve = cover.querySelector('#nav57 #life72Open');
  const label = pve && [...pve.childNodes].find(n => n.nodeType === 3 && /SĂN QUÁI/.test(n.nodeValue));
  if (label) label.nodeValue = 'SĂN QUÁI NHANH';
  const start = cover.querySelector('#nav57 #start');
  // The profile label is set independently by v10-labels.
  start?.setAttribute('aria-label', 'Chơi ngay');
  const build = cover.querySelector('.ldTitleFooter div span');
  if (build && /^BẢN THỬ 10$/.test(build.textContent)) build.textContent = 'BẢN NHÁP 10.27';
})();
