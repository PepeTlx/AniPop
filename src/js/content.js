(() => {
  if (AniPop.stop) return;

  let episode = null;
  let current = null;
  let button;

  function clearPlayer() {
    button?.remove();
    button = null;
    current?.container.removeAttribute('data-anipop-ready');
    current = null;
  }

  function open() {
    AniPop.open(current, refresh);
  }
  const observer = new MutationObserver(refresh);

  function refresh() {
    if (!episode || AniPop.isFloating()) return;
    const next = AniPop.findPlayer(document);
    if (current?.container !== next?.container || current?.video !== next?.video ||
        current?.controls !== next?.controls) {
      clearPlayer();
      current = next;
      if (current) {
        current.container.setAttribute('data-anipop-ready', '');
        console.debug('[AniPop] Reproductor detectado');
      }
    }
    if (current && !button?.isConnected) {
      button = AniPop.mountButton(current.controls, open);
    }
  }

  function onNavigation() {
    const id = AniPop.episodeId(location.pathname);
    if (id === episode) return;
    if (id && AniPop.isFloating()) {
      episode = id;
      return;
    }
    reset();
    if (!id) return;

    episode = id;
    observer.observe(document, { childList: true, subtree: true });
    refresh();
  }

  function reset() {
    observer.disconnect();
    episode = null;
    AniPop.close();
    clearPlayer();
  }

  // La navegación interna puede reutilizar el documento y el reproductor.
  navigation.addEventListener('currententrychange', onNavigation);
  window.addEventListener('pagehide', reset);
  window.addEventListener('pageshow', onNavigation);
  AniPop.stop = () => {
    reset();
    navigation.removeEventListener('currententrychange', onNavigation);
    window.removeEventListener('pagehide', reset);
    window.removeEventListener('pageshow', onNavigation);
    delete AniPop.stop;
  };
  onNavigation();
})();
