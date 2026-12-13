# AniPop

AniPop permite ver Crunchyroll en una ventana flotante de Chrome mientras usas otras aplicaciones. Conserva el reproductor original con sus controles, subtítulos, idiomas y calidad.

**Estado actual** — Versión 0.1.0 en pruebas para Chrome 116 o superior. Abre un episodio y mueve el puntero sobre el video. Pulsa «Abrir ventana flotante», justo antes del botón de pantalla completa. Cierra la ventana con la X para devolver el reproductor a la página.

## Documentación

- [Especificación y decisiones](docs/INDEX.md)
- [Inspección del reproductor](docs/PLAYER.md)
- [Plan de desarrollo](docs/ROADMAP.md)
- [Cambios del producto](docs/CHANGELOG.md)

## Estructura del proyecto

En `chrome://extensions`, activa el modo de desarrollador, elige «Cargar extensión sin empaquetar» y selecciona `src/`. Recarga las pestañas de Crunchyroll que ya estaban abiertas. No se requiere compilación.

| Ruta | Función |
|---|---|
| `src/manifest.json` | Configuración de Manifest V3 |
| `src/assets/icons/` | Iconos de la extensión |
| `src/css/content.css` | Estilos de AniPop |
| `src/js/content.js` | Inicialización y coordinación |
| `src/js/player.js` | Detección del reproductor |
| `src/js/pip.js` | Ventana flotante y restauración del reproductor |
| `src/js/button.js` | Botón de activación |
| `tests/` | Pruebas y experimentos |
| `dist/` | Paquetes locales excluidos de Git |
