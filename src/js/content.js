(() => {
  if (AniPop.stop) return;

  let episode = null;
  let current = null;
  const observer = new MutationObserver(refresh);

  function refresh() {
    const next = episode && AniPop.findPlayer(document);
    if (current?.container === next?.container && current?.video === next?.video &&
        current?.controls === next?.controls) return;

    current?.container.removeAttribute('data-anipop-ready');
    current = next;
    if (current) {
      current.container.setAttribute('data-anipop-ready', '');
      console.debug('[AniPop] Reproductor detectado');
    }
  }

  function onNavigation() {
    const id = AniPop.episodeId(location.pathname);
    if (id === episode) return;
    reset();
    if (!id) return;

    episode = id;
    observer.observe(document, { childList: true, subtree: true });
    refresh();
  }

  function reset() {
    observer.disconnect();
    episode = null;
    current?.container.removeAttribute('data-anipop-ready');
    current = null;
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
