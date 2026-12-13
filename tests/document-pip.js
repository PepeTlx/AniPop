(() => {
  const id = 'anipop-test-02';
  const video = document.querySelector('#player-container video');
  const api = window.documentPictureInPicture;
  if (location.hostname !== 'www.crunchyroll.com' || !location.pathname.includes('/watch/') || !video || !api) {
    throw new Error('Se requiere un episodio de Crunchyroll con Document PiP disponible.');
  }
  if (api.window || document.getElementById(id)) throw new Error('Ya hay una prueba o ventana activa.');

  const button = document.createElement('button');
  button.id = id;
  button.type = 'button';
  button.textContent = 'AniPop · Probar ventana';
  button.style.cssText = 'position:fixed;right:20px;bottom:24px;z-index:2147483647;background:#6736cf;color:white;padding:14px;border:0;border-radius:12px;cursor:pointer';
  button.onclick = async () => {
    if (api.window) return;
    button.disabled = true;
    try {
      const pip = await api.requestWindow({ width: 420, height: 240 });
      button.hidden = true;
      const body = pip.document.body;
      body.style.cssText = 'margin:0;background:#17122c;color:white;font:16px system-ui;display:grid;place-content:center;text-align:center;min-height:100vh';
      const title = pip.document.createElement('strong');
      title.textContent = 'AniPop · Prueba 02';
      const size = pip.document.createElement('p');
      body.append(title, size, 'Mueve y redimensiona esta ventana');
      const measure = () => {
        size.textContent = pip.innerWidth + ' × ' + pip.innerHeight;
        button.dataset.size = size.textContent;
        button.dataset.position = [pip.screenX, pip.screenY].join(',');
      };
      measure();
      const timer = pip.setInterval(measure, 300);
      pip.addEventListener('pagehide', () => {
        pip.clearInterval(timer);
        button.remove();
      }, { once: true });
    } catch (error) {
      button.textContent = 'AniPop · ' + error.name;
      button.disabled = false;
    }
  };
  document.body.append(button);
  return { time: video.currentTime, paused: video.paused };
})
