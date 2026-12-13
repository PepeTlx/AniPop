AniPop.mountButton = (controls, open) => {
  if (!window.documentPictureInPicture?.requestWindow) return;
  const fullscreen = controls.querySelector('[data-testid="fullscreen-button"]');
  if (!fullscreen) return;
  const row = fullscreen.closest('[data-testid="bottom-right-controls-stack"]');
  if (!row) return;
  let anchor = fullscreen;
  while (anchor.parentElement !== row) anchor = anchor.parentElement;
  const existing = row.querySelector('[data-anipop-button]');
  if (existing) return existing;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = fullscreen.className;
  button.dataset.anipopButton = '';
  button.setAttribute('aria-label', 'Abrir ventana flotante');
  const ns = 'http://www.w3.org/2000/svg';
  const icon = document.createElementNS(ns, 'svg');
  icon.setAttribute('viewBox', '0 0 24 24');
  icon.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', 'M2 4h20v9h-2V6H4v12h7v2H2z M13 14h9v6h-9z M6 9l1.4-1.4L11 11V8h2v6H7v-2h2.4z');
  icon.append(path);
  button.append(icon);
  button.addEventListener('click', event => {
    event.stopPropagation();
    open();
  });
  anchor.before(button);
  return button;
};
