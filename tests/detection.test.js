const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');
const manifest = require('../src/manifest.json');

test('solo se inyecta en el sitio de Crunchyroll por HTTPS', () => {
  assert.deepEqual(manifest.content_scripts.map(s => s.matches), [['https://www.crunchyroll.com/*']]);
  assert.equal(manifest.permissions, undefined);
  assert.equal(manifest.host_permissions, undefined);
});

test('navegación interna, carga tardía, reemplazo y limpieza', () => {
  let refresh, watching = false, detections = 0, marked = false;
  let video = {}, controls = null;
  const container = {
    querySelector: selector => selector.includes('video') ? video : controls,
    setAttribute() { marked = true; },
    removeAttribute() { marked = false; }
  };
  const ctx = vm.createContext({
    window: new EventTarget(), navigation: new EventTarget(), location: { pathname: '/' },
    document: { getElementById: id => id === 'player-container' ? container : null },
    console: { debug() { detections++; } },
    MutationObserver: class {
      constructor(callback) { refresh = callback; }
      observe() { watching = true; }
      disconnect() { watching = false; }
    }
  });
  const visit = path => {
    ctx.location.pathname = path;
    ctx.navigation.dispatchEvent(new Event('currententrychange'));
  };
  for (const file of manifest.content_scripts[0].js) {
    vm.runInContext(readFileSync(join(__dirname, '../src', file), 'utf8'), ctx);
  }
  assert.equal(watching, false);
  visit('/es/watch/ABC/episodio');
  assert.equal(watching, true);
  assert.equal(marked, false);
  controls = {};
  refresh();
  refresh();
  visit('/es/watch/ABC/otro-titulo');
  assert.equal(detections, 1);
  assert.equal(marked, true);
  video = {};
  refresh();
  assert.equal(detections, 2);
  visit('/watch/DEF');
  assert.equal(detections, 3);
  controls = null;
  refresh();
  assert.equal(marked, false);
  controls = {};
  visit('/pt-br/watch/GHI');
  assert.equal(marked, true);
  ctx.window.dispatchEvent(new Event('pagehide'));
  assert.equal(marked, false);
  ctx.window.dispatchEvent(new Event('pageshow'));
  assert.equal(marked, true);
  visit('/es/series/ABC');
  assert.equal(watching, false);
  assert.equal(marked, false);
  visit('/es/watch/');
  assert.equal(watching, false);
  ctx.AniPop.stop();
  visit('/watch/DEF');
  assert.equal(watching, false);
});
