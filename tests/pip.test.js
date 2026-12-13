const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

function setup() {
  const parent = {
    isConnected: true,
    insertBefore(marker) { marker.parentNode = parent; }
  };
  const document = {
    documentElement: {}, styleSheets: [],
    createElement: () => ({
      style: {},
      replaceWith(node) {
        node.parentNode = parent;
        node.ownerDocument = document;
      }
    })
  };
  const container = { parentNode: parent, ownerDocument: document, isConnected: true };
  const pip = Object.assign(new EventTarget(), {
    innerWidth: 640, innerHeight: 360,
    document: {
      documentElement: { style: { setProperty(key, value) { this[key] = value; } } }, createElement: document.createElement, head: { append() {} },
      body: { append(node) { node.parentNode = this; node.ownerDocument = pip.document; } }
    },
    close() { this.closed = true; this.dispatchEvent(new Event('pagehide')); }
  });
  const api = { requestWindow: async () => pip };
  const AniPop = {};
  vm.runInNewContext(readFileSync(join(__dirname, '../src/js/pip.js'), 'utf8'), {
    AniPop, document, window: { documentPictureInPicture: api }, console: { warn() {} }
  });
  return { AniPop, api, pip, container, parent };
}

test('un solo traslado, restauración al cerrar y limpieza idempotente', async () => {
  const { AniPop, pip, container, parent } = setup();
  let returns = 0;
  const open = () => AniPop.open({ container }, () => returns++);
  await Promise.all([open(), open()]);
  assert.equal(container.parentNode, pip.document.body);
  pip.close();
  AniPop.close();
  assert.equal(container.parentNode, parent);
  assert.equal(returns, 1);
  assert.equal(AniPop.isFloating(), false);
});

test('cancelar durante la apertura no mueve el video', async () => {
  const { AniPop, pip, container, parent } = setup();
  const pending = AniPop.open({ container }, () => {});
  AniPop.close();
  await pending;
  assert.equal(pip.closed, true);
  assert.equal(container.parentNode, parent);
});

test('un fallo al trasladar permite reintentar', async () => {
  const { AniPop, pip, container, parent } = setup();
  pip.document.body.append = () => { throw new Error('fallo simulado'); };
  await AniPop.open({ container }, () => {});
  assert.equal(container.parentNode, parent);
  assert.equal(pip.closed, true);
  assert.equal(AniPop.isFloating(), false);
});

test('ajusta solo la interfaz al reducir la ventana y libera el listener al cerrar', async () => {
  const { AniPop, pip, container } = setup();
  const scale = () => Number(pip.document.documentElement.style['--anipop-scale']);
  await AniPop.open({ container }, () => {});
  assert.equal(scale(), 1);
  pip.innerHeight = 150;
  pip.dispatchEvent(new Event('resize'));
  assert.equal(scale(), 0.5);
  pip.innerHeight = 360;
  pip.innerWidth = 435;
  pip.dispatchEvent(new Event('resize'));
  assert.equal(scale(), 0.75);
  pip.innerWidth = 900;
  pip.dispatchEvent(new Event('resize'));
  assert.equal(scale(), 1);
  AniPop.close();
  pip.innerWidth = 300;
  pip.dispatchEvent(new Event('resize'));
  assert.equal(scale(), 1);
});

test('una apertura rechazada deja el reproductor en la página', async () => {
  const { AniPop, api, container, parent } = setup();
  api.requestWindow = async () => { throw new Error('apertura rechazada'); };
  await AniPop.open({ container }, () => {});
  assert.equal(container.parentNode, parent);
  assert.equal(AniPop.isFloating(), false);
});
