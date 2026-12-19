'use strict';

// Small DOM and input harness based on tests/quick60.cjs. Each boot runs the
// scripts from choi/index.html in page order with isolated saves and RNG.
// Canvas and sound are stubs. These tests exercise logic, not rendering.
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '../../choi');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const scripts = [...read('index.html').matchAll(/<script src="([^"]+\.js)(?:\?[^"]*)?"><\/script>/g)]
  .map(match => new vm.Script(read(match[1]), { filename: match[1] }));
const noop = () => {};

module.exports = function boot(seed = 444, beforeLoad) {
  const math = Object.create(Math);
  math.random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const intervals = [];
  const store = new Map();
  const els = new Map();
  const pageEvents = {}, docListeners = {};
  const gradient = () => ({ addColorStop: noop });
  const imageData = (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) });
  const ctx = new Proxy({
    createLinearGradient: gradient, createRadialGradient: gradient,
    measureText: () => ({ width: 40 }),
    createImageData: imageData, getImageData: (x, y, w, h) => imageData(w, h),
  }, { get: (t, k) => k in t ? t[k] : noop });

  function mk(id = '') {
    const cls = new Set(), attrs = {};
    const e = {
      id, style: { setProperty: noop, removeProperty: noop }, dataset: {}, children: [],
      innerHTML: '', textContent: '', value: '', src: '', onclick: null,
      disabled: false, offsetWidth: 100, parentNode: null,
      classList: {
        add: (...a) => a.forEach(x => cls.add(x)),
        remove: (...a) => a.forEach(x => cls.delete(x)),
        toggle(x, force) {
          const on = force === undefined ? !cls.has(x) : !!force;
          on ? cls.add(x) : cls.delete(x);
          return on;
        },
        contains: x => cls.has(x),
      },
      get className() { return [...cls].join(' '); },
      set className(value) {
        cls.clear();
        String(value).split(/\s+/).filter(Boolean).forEach(x => cls.add(x));
      },
      getContext: () => ctx, addEventListener: noop, removeEventListener: noop,
      getAttribute: k => k in attrs ? attrs[k] : null,
      setAttribute: (k, v) => { attrs[k] = String(v); },
      removeAttribute: k => { delete attrs[k]; },
      querySelector: () => mk(), querySelectorAll: () => [], closest: () => null,
      append: (...children) => e.children.push(...children),
      appendChild: child => { e.children.push(child); return child; },
      insertAdjacentHTML: (pos, html) => { e.innerHTML += html; },
      before: noop, after: noop, remove: noop, focus: noop, blur: noop,
      click: () => e.onclick?.(),
      getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 100, right: 100, bottom: 100 }),
      play: () => Promise.resolve(), pause: noop, load: noop,
    };
    return e;
  }
  function el(id) {
    if (!els.has(id)) els.set(id, mk(id));
    return els.get(id);
  }
  const document = {
    getElementById: el, querySelector: k => k === 'dialog[open]' ? null : mk(),
    querySelectorAll: () => [], createElement: () => mk(),
    addEventListener: (k, f) => (docListeners[k] ??= []).push(f),
    body: mk('body'), documentElement: mk('html'), hidden: false, visibilityState: 'visible',
  };
  const c = vm.createContext({
    console, document, navigator: {},
    localStorage: {
      getItem: k => store.get(k) ?? null,
      setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k),
    },
    Image: class {
      set src(v) {
        this._src = v;
        this.naturalWidth = this.naturalHeight = 192;
        this.onload?.();
      }
      get src() { return this._src; }
    },
    MutationObserver: class { observe() {} },
    getComputedStyle: () => ({ visibility: 'visible' }),
    addEventListener: (k, f) => (pageEvents[k] ??= []).push(f),
    requestAnimationFrame: () => 1, cancelAnimationFrame: noop,
    setTimeout: () => 0, clearTimeout: noop, setInterval: (f, ms) => { if (ms === 220) intervals.push(f); return 0; }, clearInterval: noop,
    Math: math, performance, confirm: () => true, assert, structuredClone,
  });
  c.globalThis = c.window = c;
  el('viewport').ownerDocument = document;
  el('start').innerHTML = 'THÁM HIỂM';
  el('start').after = b => { els.set(b.id, b); el('nav57').children.push(b); };
  el('u4quest').appendChild = b => els.set(b.id, b);
  el('titleScreen').querySelectorAll = () => el('nav57').children;
  el('nav57').children.push(el('start'));
  beforeLoad?.(c, el);
  for (const script of scripts) script.runInContext(c);
  for (const b of el('nav57').children) {
    b.tagName = 'BUTTON';
    b.matches = () => false;
    b.getClientRects = () => [{}];
    b.scrollIntoView = noop;
  }
  function pressEnter() {
    const event = { key: 'Enter', preventDefault: noop, stopImmediatePropagation() { this.halt = true; } };
    for (const callback of pageEvents.keydown) {
      callback(event);
      if (event.halt) return;
    }
  }
  assert(c.Q59Keys && c.Q60Quick && c.Q67Threat);
  assert.match(el('start').innerHTML, /CHƠI NGAY/);
  assert.match(el('story60').innerHTML, /CHỌN ĐỘI/);
  assert.match(el('start').innerHTML, /Có lưu/);
  const run = code => vm.runInContext(code, c, { filename: path.basename(process.argv[1] || 'test') });
  return { c, el, run, pressEnter, docListeners, pageEvents, intervals };
};
