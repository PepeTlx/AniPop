# ![Icono de AniPop](src/assets/icons/icon-48.png) AniPop

**Versión 0.1.0 · Google Chrome 116 o posterior · Instalación local**

Sigue viendo tus episodios de Crunchyroll mientras trabajas, programas o navegas. AniPop abre el reproductor original en una ventana que permanece visible sobre otras aplicaciones.

**[Descargar AniPop 0.1.0 (ZIP)](https://github.com/PepeTlx/AniPop/releases/download/v0.1.0/AniPop-0.1.0.zip)** · [Ver la última versión en GitHub](https://github.com/PepeTlx/AniPop/releases/latest)

## Cómo usar AniPop

1. Reproduce un episodio en [Crunchyroll](https://www.crunchyroll.com/) y mueve el puntero sobre el video para mostrar los controles.
2. Pulsa **Abrir ventana flotante**, a la izquierda del botón de pantalla completa.
3. Arrastra la ventana para colocarla donde prefieras y ajusta su tamaño desde los bordes.
4. Para volver a la página, cierra la ventana con la **X**. El reproductor regresa a su lugar y el episodio continúa.

En la ventana flotante puedes pausar, avanzar, ajustar el volumen y pasar al siguiente episodio. También puedes cambiar el audio, los subtítulos y la calidad desde los menús de Crunchyroll. Las opciones disponibles dependen del episodio y del idioma elegido.

## Instalación

1. Extrae `AniPop-0.1.0.zip` en una carpeta permanente. Si descargaste el repositorio completo, usa la carpeta `src/`.
2. Abre `chrome://extensions` en el perfil de Chrome donde usas Crunchyroll.
3. Activa el **Modo de desarrollador** y pulsa **Cargar descomprimida**.
4. Selecciona la carpeta que contiene `manifest.json` y comprueba que AniPop esté habilitada.
5. Recarga las pestañas de Crunchyroll que ya tenías abiertas.

Conserva la carpeta en la misma ubicación mientras uses AniPop. Instala una sola copia para evitar que el botón aparezca dos veces.

## Privacidad y permisos

AniPop tiene acceso únicamente a `https://www.crunchyroll.com/` y sus páginas. Detecta cuándo abres un episodio y añade el botón al reproductor. No recopila datos personales, descarga videos ni envía información a servidores propios.

## Preguntas frecuentes

### ¿Por qué aparece una barra con el nombre de Crunchyroll?

Chrome muestra el sitio de origen en la parte superior de la ventana flotante. Esa barra forma parte del navegador y AniPop no puede ocultarla.

### ¿Qué hago si no aparece el botón?

Comprueba que AniPop esté habilitada en el mismo perfil de Chrome donde reproduces el episodio. Recarga la página, inicia la reproducción y mueve el puntero sobre el video. El botón aparece junto al de pantalla completa.

## Actualización

Cierra la ventana flotante y reemplaza los archivos de la carpeta instalada por los de la nueva versión. En `chrome://extensions`, pulsa **Recargar** en la tarjeta de AniPop y vuelve a cargar las pestañas de Crunchyroll.

## Desinstalación

Cierra la ventana flotante, abre `chrome://extensions` y pulsa **Quitar** en la tarjeta de AniPop. Confirma la eliminación y recarga las pestañas de Crunchyroll.

## Licencia

AniPop se distribuye bajo la [licencia MIT](license.md).

Copyright © 2026 PepeTlx y CarrrilloTlx.
