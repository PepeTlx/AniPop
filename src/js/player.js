// Se comparte solo entre scripts del mundo aislado de la extensión.
globalThis.AniPop ??= {};

AniPop.episodeId = (path) =>
  /^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?watch\/([^/]+)(?:\/|$)/i.exec(path)?.[1] ?? null;

AniPop.findPlayer = (root) => {
  const container = root.getElementById('player-container');
  const video = container?.querySelector('.bitmovinplayer-container video');
  const controls = container?.querySelector('[data-testid="player-controls-root"]');
  return video && controls ? { container, video, controls } : null;
};
