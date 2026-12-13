# Reproductor de Crunchyroll

## Contenedor del reproductor

Se encontró un único `#player-container` en el documento principal. Contiene el video y la interfaz personalizada en ramas distintas. Los tres iframes de la página estaban fuera del reproductor. Para esta vista basta consultar el documento principal.

Árbol simplificado con niveles intermedios omitidos.

```text
.video-player-wrapper
├── .video-player-spacer
└── #player-container
    ├── .bitmovinplayer-container
    │   ├── video
    │   ├── .bitmovinplayer-poster
    │   └── capa de texto candidata
    ├── .katamariDesktop
    │   └── [data-testid="player-controls-root"]
    └── .player-accessibility-announcer
```

Mover solo la rama de Bitmovin dejaría atrás los controles. El espaciador pertenece al diseño de la página y podría ayudar a conservar el espacio original.

## Comprobación de lectura

En la consola del documento principal, comprobar que haya un candidato y que contenga ambas ramas antes de usarlo.

```js
const players = document.querySelectorAll('#player-container');
const player = players[0];
({
  unico: players.length === 1,
  video: !!player?.querySelector('.bitmovinplayer-container video'),
  controles: !!player?.querySelector('[data-testid="player-controls-root"]'),
  iframes: player?.querySelectorAll('iframe').length
});
```

Se observaron controles propios con `video.controls` desactivado. Dentro del contenedor, los valores de `data-testid` incluyen `play-pause-button`, `track-selection-button`, `player-settings-menu-button` y `fullscreen-button`. La fila de controles de la derecha permite situar el botón junto al de pantalla completa.

## Estilos y compatibilidad

El contenedor tiene posición relativa. Bitmovin y el video usan posición absoluta. El video usa `object-fit: contain`. Los selectores pueden cambiar al actualizarse la interfaz de Crunchyroll.

## Traslado y restauración

La prueba con Document Picture-in-Picture conserva el mismo video y copia las hojas de estilo. Un marcador reserva su posición para restaurarlo al cerrar la ventana.

## Controles y pistas

Se probaron pausa, reanudación, saltos, volumen, idioma, subtítulos y calidad. Las pistas disponibles dependen del episodio. El indicador de audio puede diferir del idioma reproducido. Cambiar el ajuste de calidad no garantiza una resolución inmediata.

## Pruebas de integración

Se verificaron el cambio de episodio en la ventana, el cierre al salir de la reproducción y la recuperación tras una apertura rechazada. La interfaz se ajustó para que los controles quepan en ventanas pequeñas. Se probó la apertura con Enter, pero queda pendiente validar el recorrido completo con Tab.

Para ejecutar las pruebas locales usa `node --test tests/detection.test.js tests/pip.test.js`.
