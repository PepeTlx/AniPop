# AniPop

> Estado: validación técnica. Versión del documento: 5.
> Nombre del proyecto: AniPop.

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
| 02 | Probar Document Picture-in-Picture | Pendiente |
| 03 | Trasladar y restaurar el reproductor | Pendiente |
| 04 | Verificar subtítulos, controles y continuidad de reproducción | Pendiente |
| 05 | Crear la extensión de Chrome | Pendiente |
| 06 | Integrar el botón en el reproductor | Pendiente |
| 07 | Probar y corregir errores | Pendiente |
| 08 | Empaquetar la extensión | Pendiente |

## 5. Límites y validaciones

La compatibilidad con el reproductor actual todavía no está comprobada. En la vista inspeccionada el reproductor está en el documento principal. Debe verificarse si sus estilos y eventos funcionan en otra ventana y si la reproducción protegida continúa al trasladarlo. También se debe comprobar el cambio de episodio y la restauración al cerrar la ventana.

## 6. Documentación y seguimiento

Consulta [el plan de desarrollo](ROADMAP.md) y el [historial de cambios](CHANGELOG.md).

**Avance:** 1 de 8 bloques completado. La [inspección](PLAYER.md) identificó `#player-container` como candidato. Falta confirmar la capa de subtítulos.

**Siguiente paso:** bloque 02, probar Document Picture-in-Picture mediante una acción del usuario.
