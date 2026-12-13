# ![Icono de AniPop](src/assets/icons/icon-48.png) AniPop

AniPop permite ver Crunchyroll en una ventana flotante de Chrome mientras usas otras aplicaciones. Conserva el reproductor original con sus controles, subtítulos, idiomas y calidad.

**Estado actual** — Versión 0.1.0 disponible para instalación local para Chrome 116 o superior. Abre un episodio y mueve el puntero sobre el video. Pulsa «Abrir ventana flotante», justo antes del botón de pantalla completa. Cierra la ventana con la X para devolver el reproductor a la página.

## Instalación local

1. Extrae `dist/AniPop-0.1.0.zip` en una carpeta permanente. Si ya tienes el proyecto, puedes usar directamente `src/`. Elige una sola copia para evitar botones duplicados.
2. En el perfil de Chrome donde usas Crunchyroll, abre `chrome://extensions` y activa el modo de desarrollador.
3. Pulsa «Cargar descomprimida» y selecciona la carpeta que contiene `manifest.json` en la raíz.
4. Comprueba que AniPop esté habilitada y recarga el episodio. El botón aparece en los controles del video.

Conserva la carpeta elegida mientras uses la extensión. El ZIP se genera localmente y queda excluido del repositorio.

### Actualización

Cierra la ventana flotante. Si usas una copia extraída, sustituye su contenido por los archivos de la nueva versión en la misma ruta. Si usas `src/`, actualiza el código del proyecto. En `chrome://extensions`, pulsa el botón de recarga de AniPop y vuelve a cargar las pestañas de Crunchyroll.

### Desinstalación

Cierra la ventana flotante, abre `chrome://extensions`, busca AniPop y elige «Quitar». Confirma y recarga las pestañas de Crunchyroll. Si usabas una carpeta extraída exclusivamente para AniPop, ya puedes borrarla.

## Documentación

- [Especificación y decisiones](docs/INDEX.md)
- [Inspección del reproductor](docs/PLAYER.md)
- [Plan de desarrollo](docs/ROADMAP.md)
- [Cambios del producto](docs/CHANGELOG.md)

## Estructura del proyecto

La extensión se carga directamente desde `src/` sin compilación. Para ejecutar las pruebas locales usa `node --test tests/detection.test.js tests/pip.test.js`.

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
