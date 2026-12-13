(function testPlayerTransfer() {
  const api = window.documentPictureInPicture;
  const id = 'anipop-test-03';
  const player = document.querySelector('#player-container');
  const video = player?.querySelector('video');
  if (location.hostname !== 'www.crunchyroll.com' || !location.pathname.includes('/watch/') ||
      !video || !api || api.window || document.getElementById(id)) {
    throw new Error('Se necesita un episodio abierto sin otra prueba activa.');
  }

  const button = document.createElement('button');
  button.id = id;
  button.type = 'button';
  button.textContent = 'AniPop · Trasladar reproductor';
  button.style.cssText = 'position:fixed;right:20px;bottom:24px;z-index:2147483647;background:#6736cf;color:white;padding:14px;border:0;border-radius:12px;cursor:pointer';
  button.onclick = async () => {
    if (api.window || !video.isConnected || !player.contains(video)) return;
    button.disabled = true;
    const parent = player.parentNode;
    const next = player.nextSibling;
    const marker = document.createElement('div');
    marker.style.height = player.offsetHeight + 'px';
    let pip, timer, finished = false;
    const restore = () => {
      if (finished) return;
      clearInterval(timer);
      if (marker.parentNode) marker.replaceWith(player);
      else if (player.parentNode !== parent) {
        parent.insertBefore(player, next?.parentNode === parent ? next : null);
      }
      finished = true;
      console.info('AniPop 03', {
        restored: player.parentNode === parent && player.nextSibling === next,
        sameVideo: player.querySelector('video') === video,
        time: video.currentTime, paused: video.paused
      });
      button.remove();
    };
    const close = () => {
      restore();
      if (pip && !pip.closed) pip.close();
    };
    try {
      pip = await api.requestWindow({ width: 640, height: 360 });
      pip.addEventListener('pagehide', restore, { once: true });
      const doc = pip.document;
      doc.documentElement.lang = document.documentElement.lang;
      for (const sheet of document.styleSheets) {
        if (sheet.disabled) continue;
        if (sheet.href) {
          const link = doc.createElement('link');
          link.rel = 'stylesheet';
          link.href = sheet.href;
          link.media = sheet.media.mediaText;
          doc.head.append(link);
        } else {
          const style = doc.createElement('style');
          style.media = sheet.media.mediaText;
          style.textContent = Array.from(sheet.cssRules, rule => rule.cssText).join('\n');
          doc.head.append(style);
        }
      }
      const layout = doc.createElement('style');
      layout.textContent = 'html,body{margin:0;width:100%;height:100%;overflow:hidden;background:black} #player-container{position:relative!important;width:100%!important;height:100%!important;max-height:none!important}';
      doc.head.append(layout);
      let time = video.currentTime;
      let lastAdvance = performance.now();
      button.hidden = true;
      parent.insertBefore(marker, player);
      doc.body.append(player);
      timer = setInterval(() => {
        if (video.currentTime > time) lastAdvance = performance.now();
        time = video.currentTime;
        if (pip.closed || video.error || video.paused || !player.contains(video) ||
            !player.isConnected || performance.now() - lastAdvance > 5000) close();
      }, 500);
    } catch (error) {
      close();
      throw error;
    }
  };
  document.body.append(button);
  return { time: video.currentTime, paused: video.paused };
})
