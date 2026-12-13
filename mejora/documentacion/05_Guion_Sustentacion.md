# Guion de Sustentación del Proyecto Semestral

**Asignatura:** Desarrollo de Software V — **Grupo:** 6LS121  
**Facilitadora:** Celisbeth Martínez  
**Plataforma:** Comunidad Inteligente · Distrito de Olá (Coclé)  
**Credenciales Admin para la demo:** Usuario `admin` · Contraseña `admin123`

> **Recomendación previa:** Abre `mejora/index.html` y `mejora/admin/index.html` en pestañas preparadas del navegador, y ten lista la herramienta de dispositivo móvil (`F12`) para mostrar el cambio responsivo en vivo.

---

## Checklist de los 14 puntos exigidos en la Sección G

### 1. Problema identificado y justificación
* **Qué explicar:** En el Distrito de Olá la información comunitaria (recolección de basura, cortes de agua, reuniones) está dispersa, no hay un canal ágil para reportes con ubicación y los productores locales carecen de una vitrina digital unificada.
* **Por qué esta solución:** Con HTML5, CSS3 y JavaScript puro ofrecemos un portal responsivo sin costos de servidor que une información, participación ciudadana y comercio local.

### 2. Resultados de la investigación
* **Qué explicar:** Comentar la encuesta real aplicada en Google Forms y analizada en Excel (`N = 28` participantes de distintos rangos de edad): el **86 %** cuenta con smartphone, el **82 %** usa aplicaciones con frecuencia y actualmente dependen de WhatsApp y Facebook (información dispersa). Explicar cómo este proyecto evoluciona el prototipo no funcional de Figma (JIC 2026) hacia una plataforma web funcional.

### 3. Diseño y estructura de la plataforma
* **Qué mostrar:** Mostrar brevemente la organización de carpetas (`mejora/`: HTML por pantalla, `css/` modular, `js/` separado por funcionalidad, `imagenes/` y `admin/`). Explicar el uso de Flexbox, CSS Grid y paleta institucional verde/crema.

### 4. Navegación entre las páginas
* **Qué demostrar:** Desde `index.html`, entrar como invitado (o iniciar sesión) a `inicio.html`, abrir el modal de bienvenida y recorrer los accesos rápidos hacia *Novedades*, *Reuniones*, *Mapa*, *Reportes*, *Servicios*, *Tienda*, *Juego*, *Sobre nosotros* y *Contacto*.

### 5. Funcionamiento del menú responsivo y slider
* **Qué demostrar:**
  1. En escritorio (`>= 900px`), mostrar la barra horizontal superior sin superposición.
  2. Reducir la ventana o activar modo celular (`F12` -> `< 900px`) para enseñar la **barra inferior fija** y el **menú hamburguesa (`☰`)**.
  3. En `inicio.html`, mostrar el **slider automático** cambiando solo y probar sus flechas/puntos.

### 6. Funcionamiento de los formularios
* **Qué demostrar:**
  1. Ir a `contacto.html`, pulsar **Enviar mensaje** vacío para evidenciar la validación de campos obligatorios y de correo; luego llenar datos válidos y confirmar el guardado.
  2. Mostrar `reporte.html` (detección GPS, vista previa de foto y envío en "Mis reportes").

### 7. Demostración del juego educativo
* **Qué demostrar:** En `juego.html`, leer las instrucciones, pulsar **Iniciar**, voltear un par de cartas para mostrar movimientos, cronómetro, retroalimentación y pulsar **Reiniciar** (y mencionar el guardado del mejor tiempo).

### 8. Funcionamiento del carrito
* **Qué demostrar:** En `tienda.html`, agregar dos productos locales, incrementar/disminuir cantidades (`+` / `−`), quitar un artículo para observar el recálculo automático de subtotal/total y pulsar **Finalizar compra** para abrir el resumen y confirmar la compra simulada.

### 9. Acceso al panel administrativo
* **Qué demostrar:** Ir a `admin/index.html` (enlace **Admin** en la barra), intentar entrar con contraseña errónea para mostrar la validación y luego acceder con `admin` / `admin123` hacia `admin/panel.html`. Mostrar las 5 pestañas (*Resumen*, *Productos*, *Publicaciones*, *Reportes*, *Mensajes y propuestas*).

### 10. Registro, edición y eliminación de noticias
* **Qué demostrar:** En la pestaña **Publicaciones**:
  1. Crear una nueva **Noticia** (con título, categoría, descripción, ruta de `imagenes/parque-verde.jpg`, fecha y estado `Publicado`).
  2. Editar la noticia recién creada desde la tabla y probar **Despublicar / Publicar** y **Eliminar** con confirmación.

### 11. Registro y publicación de promociones
* **Qué demostrar:** En **Publicaciones**, seleccionar tipo **Promoción**:
  * Mostrar cómo se despliegan los campos **Precio regular**, **Precio promocional**, **Asociada a** y **Fecha de vigencia**.
  * Guardar una promoción publicada y señalar en la tabla su estado y vigencia.

### 12. Gestión de eventos
* **Qué demostrar:** En **Publicaciones**, seleccionar tipo **Evento**:
  * Mostrar los campos adicionales **Lugar** y **Fecha y hora**, registrar un evento y publicarlo.

### 13. Visualización de los contenidos en el sitio
* **Qué demostrar:** Volver al sitio público y recargar:
  * En `inicio.html` y `novedades.html`: mostrar la noticia y la promoción creadas (con precio tachado, precio promocional, buscador, filtros por tipo/categoría y favoritos `★`).
  * En `reuniones.html`: mostrar el nuevo evento apareciendo en **Más eventos publicados** y confirmar asistencia.

### 14. Funcionamiento del chatbot
* **Qué demostrar:** Abrir el botón flotante **`💬`** desde cualquier página pública, probar un chip rápido (ej. *Tienda* o *Recolección*) y escribir una palabra clave (ej. `"reporte"` o `"basura"`) para enseñar las burbujas de conversación y el enlace directo de navegación.
