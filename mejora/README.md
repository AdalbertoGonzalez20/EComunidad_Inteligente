# Comunidad Inteligente · Distrito de Olá (Versión Mejorada)

Portal web ciudadano e interactivo para el **Distrito de Olá, provincia de Coclé**, desarrollado con HTML5, CSS3 y JavaScript puro (sin frameworks ni servidor requerido) para la asignatura **Desarrollo de Software V (UTP - FISC)**.

## Cómo abrirlo

1. Abre la carpeta `mejora` en VS Code o en tu navegador.
2. Haz doble clic en `index.html` **o** usa la extensión *Live Server* y pulsa "Open with Live Server".
3. Si abriste el proyecto anteriormente en el mismo navegador, borra `localStorage` (o abre en ventana privada) una vez para cargar las nuevas publicaciones, promociones e imágenes iniciales.

## Acceso al sistema

* **Vecino:** desde `index.html` → "Continuar como invitado" o "Iniciar sesión" (`login.html`, cualquier correo válido y clave de 6+ caracteres).
* **Administrador:** `admin/index.html` (o enlace **Admin** en la barra superior / menú lateral). Usuario `admin`, contraseña `admin123` (configurados en `js/config.js`).

## Mejoras aplicadas respecto a la versión original

* **Imágenes y logotipo real en `imagenes/`:** logotipo oficial (`logo.jpg`), parque central (`parque-verde.jpg`), feria de productores (`feria-productores.jpg`) e ilustraciones vectoriales SVG para luminarias, kit de reciclaje, canasta agrícola, abono orgánico, asamblea y equipo.
* **Renderizado real de imágenes:** tanto el slider de `inicio.html` como `novedades.html`, `reuniones.html` y `tienda.html` muestran las imágenes reales configuradas en el CMS.
* **Promociones y eventos corregidos:**
  * Se añadieron promociones iniciales vigentes en `js/datos.js`.
  * `inicio.js` y `novedades.js` ahora muestran precio regular tachado, precio promocional, producto asociado y fecha de vigencia, ocultando automáticamente promociones vencidas.
  * `reuniones.html` ahora muestra el evento principal y debajo todos los demás eventos creados desde el CMS.
* **Corrección de textos y duplicados:** se completaron descripción, misión, visión y objetivos en `nosotros.html` (solo falta colocar los nombres de los 2 integrantes), se eliminó la tarjeta duplicada en `servicios.html` y el comité repetido en `datos.js`, y se reemplazaron los productos de ejemplo en `tienda.html`.
* **Panel administrativo ampliado:** ahora incluye una quinta pestaña (**Mensajes y propuestas**) para leer los mensajes del formulario de contacto y las propuestas de reunión vecinal, además de sugerencias de rutas de `imagenes/`.
* **Código documentado:** todos los archivos JS cuentan con explicaciones sencillas sobre qué hace cada función importante.
* **Documentación del proyecto (`documentacion/`):** incluye Fase 1 (investigación y diagnóstico), Fase 2 (planificación y diseño), pruebas de usabilidad, actividad de extensión universitaria, informe final de 17 apartados (Markdown y HTML imprimible a PDF) y guion de sustentación de 14 puntos.
