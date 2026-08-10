# GS Asesoría — sitio estático

Este repositorio está armado para publicarse como **sitio estático**: todo lo que subís al hosting va en la carpeta **`public/`**. La raíz del proyecto guarda utilidades y notas; la documentación larga o de auditoría está en **`docs/`**.

## Vista previa en tu PC (Windows)

Ejecutá `iniciar_preview_windows.bat`: abre un servidor local en el puerto **8000** sirviendo **`public/`**. En el navegador: `http://localhost:8000/`.

Si preferís la terminal:

```bat
cd public
python -m http.server 8000
```

Si **8000** muestra el listado de la raíz del repo (carpetas `docs/`, `public/`, etc.), cerrá ese servidor y asegurate de estar dentro de **`public/`**. Si al elegir puerto ves **error de permisos al enlazar el socket** (`WinError 10013`) u **ocupado**, probá otro puerto libre, por ejemplo: `python -m http.server 5500`.

## Qué subir al servidor

- **Contenido público:** todo el interior de `public/` (archivos y carpetas tal cual).
- **No hace falta** subir `docs/` al hosting salvo que quieras publicarla; son materiales internos.

Si tu proveedor pide una “carpeta de publicación”, indicá **`public`**.

## Formulario de contacto (FormSubmit)

Los formularios de `index.html` y `contacto/index.html` envían a **FormSubmit** (`formsubmit.co`). Ahí configurás la verificación del correo, plantillas y el flujo anti-spam que ellos ofrecen.

En el sitio añadimos:

- Campo **honeypot** (`_honey`): si se completa, el envío se cancela en el navegador (típico de bots).
- **Pausa entre envíos** (unos 90 segundos) guardada en `sessionStorage`, para reducir dobles clics y abuso desde el mismo navegador.

Esto **no reemplaza** los límites del proveedor del formulario ni de tu hosting; sirve como capa extra cómoda para visitantes reales.

## WhatsApp desde el sitio

El número usado en enlaces y en `assets/js/main.js` está definido como constante **`GS_WHATSAPP_E164`** (solo dígitos, sin `+`). Si cambia el número, actualizá ahí y revisá los `wa.me/...` en HTML por si quedó alguno fijo.

## Documentación extra

- `docs/README_INSTALACION.txt` — notas de instalación / entorno si las usás.
- `docs/auditoria/` — informes de auditoría en texto plano.

Cualquier duda operativa (dominio, SSL, redirecciones) la resolvés en el panel de tu hosting; este proyecto no incluye backend propio.
