# Roadmap de AniPop

> Plan y orden de implementación. Cada paso se realiza después de validar sus dependencias. Documento base: `INDEX.md`.

**Descripción:** AniPop es una extensión de Google Chrome diseñada exclusivamente para Crunchyroll. Su objetivo es convertir el reproductor original de anime en una ventana flotante, siempre visible sobre otras aplicaciones, para seguir viendo episodios mientras se navega, trabaja o programa. Busca conservar los controles, subtítulos, idiomas y calidad originales, sin crear otro reproductor ni modificar el DRM.

**Meta:** convertir el reproductor original de Crunchyroll en una ventana flotante de Chrome, conservando sus funciones sin crear otro reproductor.

**Estado actual:** validación técnica. Siguiente paso: 05.

## Fase 0: preparación

- [x] Definir el objetivo y alcance de la extensión.
- [x] Definir el nombre: AniPop.
- [x] Crear `INDEX.md`.
- [x] Crear `ROADMAP.md`.
- [x] Crear el repositorio y organizar la documentación de seguimiento (plan 00).
- [x] Crear la estructura inicial en `src/` y el manifiesto mínimo (plan 00.1).
- [x] Preparar el entorno de desarrollo y las herramientas de Chrome.

## Fase 1: validación técnica

| Paso | Actividad | Depende de | Estado |
|---|---|---|---|
| 01 | Inspeccionar el reproductor: DOM, contenedor, video, subtítulos e iframes | Fase 0 | [Inspeccionado](PLAYER.md) |
| 02 | Probar Document Picture-in-Picture mediante una acción del usuario | 01 | [Probado](PLAYER.md) |
| 03 | Trasladar y restaurar el reproductor original con sus estilos | 02 | [Probado](PLAYER.md) |
| 04 | Validar reproducción, subtítulos, controles, idiomas y calidad | 03 | [Probado con observaciones](PLAYER.md) |

**Condición para continuar:** comprobar que el reproductor original funciona en la ventana flotante sin alterar el DRM. Si no funciona, documentar las limitaciones y revisar el enfoque antes de desarrollar la extensión.

## Fase 2: desarrollo de la extensión

| Paso | Actividad | Depende de | Estado |
|---|---|---|---|
| 05 | Crear la extensión Manifest V3, limitar permisos a Crunchyroll y detectar el reproductor | 04 | Pendiente |
| 06 | Integrar el botón flotante y gestionar apertura, cierre y restauración | 05 | Pendiente |

## Fase 3: pruebas y entrega

| Paso | Actividad | Depende de | Estado |
|---|---|---|---|
| 07 | Probar cambios de episodio, navegación, redimensionamiento, cierre y errores | 06 | Pendiente |
| 08 | Empaquetar la extensión y documentar su instalación local | 07 | Pendiente |

## Criterios de finalización

- Funciona exclusivamente en páginas de reproducción de Crunchyroll.
- Reutiliza el reproductor original y conserva sus funciones esenciales.
- Permite mover, redimensionar y cerrar la ventana flotante.
- Restaura el reproductor sin interrumpir innecesariamente la reproducción.
- No descarga contenido ni modifica el DRM; no requiere servidores externos.

## Después de la primera versión

Evaluar publicación en Chrome Web Store y mejoras opcionales. No forman parte del alcance inicial.

**Avance de implementación:** 4 de 8 pasos (50 %). Repetir las comprobaciones de audio, pistas y resolución en el bloque 07.
