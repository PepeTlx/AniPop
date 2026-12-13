# AniPop

> Estado: versión 0.1.0 completada para instalación local. Versión del documento: 14.
> Nombre del proyecto: AniPop.
> Licencia: [MIT](../license.md).

## 1. Descripción

AniPop es una extensión de Google Chrome diseñada exclusivamente para Crunchyroll. Su objetivo es convertir el reproductor original de anime en una ventana flotante, siempre visible sobre otras aplicaciones, para seguir viendo episodios mientras se navega, trabaja o programa. Busca conservar los controles, subtítulos, idiomas y calidad originales, sin crear otro reproductor ni modificar el DRM.

## 2. Decisiones y requisitos

1. Funcionar exclusivamente en las páginas de reproducción de Crunchyroll.
2. Detectar automáticamente el reproductor original.
3. Integrar un botón para activar la ventana flotante.
4. Trasladar el reproductor completo mediante Document Picture-in-Picture, si es compatible.
5. Conservar la interfaz, controles, subtítulos, idiomas y calidad originales.
6. Permitir mover y redimensionar la ventana flotante.
7. Restaurar el reproductor a su posición original al cerrar la ventana.
8. No descargar videos, modificar el DRM ni utilizar servidores externos.
9. Solicitar únicamente los permisos necesarios.

## 3. Tecnologías previstas

- JavaScript Vanilla, HTML y CSS.
- Chrome Extensions Manifest V3.
- Document Picture-in-Picture API (Chrome 116 o superior).
- MutationObserver para detectar cambios en la página cuando sea necesario.

## 4. Orden de desarrollo

| Bloque | Tarea | Estado |
|---|---|---|
| 01 | Inspeccionar el reproductor original y su DOM | [Inspeccionado](PLAYER.md) |
| 02 | Probar Document Picture-in-Picture | [Probado](PLAYER.md) |
| 03 | Trasladar y restaurar el reproductor | [Probado](PLAYER.md) |
| 04 | Verificar subtítulos, controles y continuidad de reproducción | [Probado con observaciones](PLAYER.md) |
| 05 | Crear la extensión de Chrome | Completado |
| 06 | Integrar el botón en el reproductor | Completado |
| 07 | Probar y corregir errores | Completado |
| 08 | Empaquetar la extensión | Completado |

## 5. Límites y validaciones

Se validaron la apertura y la restauración desde la extensión y los controles en la ventana integrada. La disponibilidad de subtítulos varía según la pista y el indicador de audio puede diferir del sonido real. Ver [observaciones](PLAYER.md).

## 6. Documentación y seguimiento

Consulta [el plan de desarrollo](ROADMAP.md) y el [historial de cambios](CHANGELOG.md).

**Avance:** 8 de 8 bloques completados. Ver [resultados de las pruebas](PLAYER.md).

**[Release v0.1.0](https://github.com/PepeTlx/AniPop/releases/tag/v0.1.0)** — `dist/AniPop-0.1.0.zip`. Consulta la [guía de instalación y actualización](../README.md).
