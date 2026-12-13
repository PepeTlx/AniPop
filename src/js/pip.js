(() => {
  let session;
  AniPop.isFloating = () => Boolean(session);
  AniPop.close = () => session?.finish();

  function copyStyles(doc) {
    doc.documentElement.lang = document.documentElement.lang;
    for (const sheet of document.styleSheets) {
      if (sheet.disabled) continue;
      const node = doc.createElement(sheet.href ? 'link' : 'style');
      node.media = sheet.media.mediaText;
      if (sheet.href) {
        node.rel = 'stylesheet';
        node.href = sheet.href;
      } else {
        node.textContent = Array.from(sheet.cssRules, rule => rule.cssText).join('\n');
      }
      doc.head.append(node);
    }
    const layout = doc.createElement('style');
    layout.textContent = `
      html, body { margin:0; width:100%; height:100%; overflow:hidden; background:black }
      #player-container { position:relative!important; width:100%!important; height:100%!important; max-height:none!important }
      #player-container .katamariDesktop { zoom:var(--anipop-scale, 1) }
      [data-anipop-button] { display:none!important }
    `;
    doc.head.append(layout);
  }

  AniPop.open = async (player, onReturn) => {
    if (session || !player?.container.isConnected) return;
    const { container } = player;
    const parent = container.parentNode;
    const next = container.nextSibling;
    const marker = document.createElement('div');
    let pip;
    function fitControls() {
      // La fila de escritorio ocupa unos 550 px y el panel exige 281 px de alto.
      const scale = Math.min(1, pip.innerWidth / 580, pip.innerHeight / 300);
      pip.document.documentElement.style.setProperty('--anipop-scale', String(scale));
    }
    function finish() {
      if (session?.finish !== finish) return;
      session = null;
      pip?.removeEventListener('pagehide', finish);
      pip?.removeEventListener('resize', fitControls);
      if (marker.parentNode) marker.replaceWith(container);
      else if (pip && container.ownerDocument === pip.document && parent.isConnected) {
        parent.insertBefore(container, next?.parentNode === parent ? next : null);
      }
      if (pip && !pip.closed) pip.close();
      onReturn();
    }
    session = { finish };
    try {
      pip = await window.documentPictureInPicture.requestWindow({ width: 640, height: 360 });
      if (session?.finish !== finish) return pip.close();
      if (!parent.isConnected || container.parentNode !== parent) return finish();
      pip.addEventListener('pagehide', finish, { once: true });
      copyStyles(pip.document);
      fitControls();
      pip.addEventListener('resize', fitControls);
      marker.style.height = container.offsetHeight + 'px';
      parent.insertBefore(marker, container);
      pip.document.body.append(container);
    } catch (error) {
      finish();
      console.warn('[AniPop] No se pudo abrir la ventana flotante', error);
    }
  };
})();
