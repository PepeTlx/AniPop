# AniPop

AniPop será una extensión de Chrome para ver episodios de Crunchyroll en una ventana flotante mientras usas otras aplicaciones. El objetivo es conservar el reproductor original con sus controles, subtítulos, idiomas y calidad.

**Estado actual** — La base 0.1.0 se puede cargar en Chrome desde `src/`. Aún no ejecuta scripts ni solicita permisos. Primero comprobaremos si Document Picture-in-Picture permite trasladar y restaurar el reproductor sin interrumpir la reproducción.

## Documentación

- [Especificación y decisiones](docs/INDEX.md)
- [Inspección del reproductor](docs/PLAYER.md)
- [Plan de desarrollo](docs/ROADMAP.md)
- [Cambios del producto](docs/CHANGELOG.md)

## Estructura del proyecto

En `chrome://extensions`, activa el modo de desarrollador, elige «Cargar extensión sin empaquetar» y selecciona `src/`. No se requiere compilación.

| Ruta | Uso previsto |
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
