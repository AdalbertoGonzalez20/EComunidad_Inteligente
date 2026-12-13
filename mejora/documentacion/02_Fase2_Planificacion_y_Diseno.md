# Fase 2: Planificación y Diseño de la Plataforma

**Proyecto:** Comunidad Inteligente · Distrito de Olá (Coclé)  
**Asignatura:** Desarrollo de Software V — **Grupo:** 6LS121  

---

## 1. Nombre, propósito y alcance de la plataforma
* **Nombre:** **Comunidad Inteligente** (identidad local: *Conectados Distrito Olá*).
* **Propósito:** Proveer una plataforma web interactiva y responsiva que integre información comunitaria, avisos de servicios públicos, gestión de reportes ciudadanos, participación en reuniones, comercio de productos locales, educación ambiental mediante juego interactivo y un Sistema de Gestión de Contenidos (CMS). Este desarrollo transforma en un sistema funcional los prototipos iniciales diseñados en **Figma** durante la investigación previa (*Sistema Comunitario Digital*, JIC-Nacional 2026).
* **Alcance:** Plataforma web *client-side* construida con HTML5, CSS3 y JavaScript puro, con almacenamiento persistente en `localStorage` y manejo de sesión en `sessionStorage`, operable localmente o mediante cualquier servidor web estático sin dependencia de base de datos externa.

---

## 2. Requerimientos de la plataforma

### 2.1. Requerimientos funcionales (RF)
| Código | Requerimiento | Módulo / Archivo |
| :--- | :--- | :--- |
| **RF-01** | Presentar pantalla de bienvenida con logotipo, acceso invitado y acceso por cuenta. | `index.html`, `opcion.html`, `login.html` |
| **RF-02** | Mostrar página principal con saludo, objetivos, alerta comunitaria, slider automático en JS, noticias recientes, promociones vigentes y modal de bienvenida. | `inicio.html`, `js/inicio.js`, `js/slider.js` |
| **RF-03** | Proveer menú de navegación responsivo (hamburguesa + barra inferior en móvil; barra horizontal en escritorio) y footer multicolumna. | `js/interfaz.js`, `css/componentes.css`, `css/escritorio.css` |
| **RF-04** | Mostrar panel de servicios comunitarios, calendario mensual y recordatorio de recolección de basura con guía de separación de residuos. | `servicios.html`, `recoleccion.html`, `js/recoleccion.js` |
| **RF-05** | Permitir consultar novedades (noticias, promociones, eventos y anuncios) con buscador por palabra clave, filtros por tipo/categoría y guardado en favoritos. | `novedades.html`, `js/novedades.js` |
| **RF-06** | Mostrar eventos comunitarios y comités con confirmación de asistencia y modal para proponer temas de reunión. | `reuniones.html`, `js/reuniones.js` |
| **RF-07** | Permitir el envío de reportes ciudadanos con categoría, descripción, captura automática de GPS y vista previa de foto, además de consultar su estado. | `reporte.html`, `js/reporte.js` |
| **RF-08** | Mostrar un mapa interactivo de incidencias con filtros por color (urgente, cortes, mantenimiento) y buscador. | `mapa.html`, `js/mapa.js` |
| **RF-09** | Presentar catálogo de productos locales con carrito de compras dinámico (agregar, modificar cantidades, quitar, calcular subtotal/total y confirmar compra simulada). | `tienda.html`, `js/tienda.js` |
| **RF-10** | Ofrecer un juego educativo de memoria con instrucciones, inicio, reinicio, contador de movimientos, cronómetro, mejor tiempo y retroalimentación. | `juego.html`, `js/juego.js` |
| **RF-11** | Incluir página institucional *Sobre nosotros* con descripción, misión, visión, objetivos, equipo, beneficios e imágenes en diseño CSS Grid. | `nosotros.html` |
| **RF-12** | Disponer de formulario de contacto validado (campos obligatorios, formato de correo y teléfono) y preguntas frecuentes desplegables. | `contacto.html`, `js/contacto.js` |
| **RF-13** | Proveer acceso exclusivo al administrador mediante usuario y contraseña para proteger el panel de gestión. | `admin/index.html`, `js/admin-acceso.js` |
| **RF-14** | Incorporar Panel Administrativo y CMS completo para crear, editar, publicar/despublicar/guardar borrador y eliminar noticias, promociones (precio regular, promocional, vigencia, producto asociado), eventos (lugar, fecha/hora), anuncios y productos; además de consultar reportes, mensajes y propuestas. | `admin/panel.html`, `js/admin-panel.js` |
| **RF-15** | Integrar un Chatbot interactivo en burbujas disponible en todas las páginas públicas para responder preguntas frecuentes mediante palabras clave y orientar con enlaces directos. | `js/chatbot.js`, `js/datos.js` |

### 2.2. Requerimientos no funcionales (RNF)
* **RNF-01 (Responsividad):** Adaptación fluida entre dispositivos móviles (`< 900px`) y computadoras de escritorio (`>= 900px`, contenedor máximo `1240px`) usando Flexbox y CSS Grid.
* **RNF-02 (Usabilidad y accesibilidad):** Etiquetas semánticas HTML5 (`header`, `main`, `nav`, `section`, `article`, `footer`), atributos `aria-*`, contraste adecuado y soporte para tecla `Escape` y reducción de movimiento (`prefers-reduced-motion`).
* **RNF-03 (Disponibilidad sin servidor):** Funcionamiento íntegro en navegador sin dependencias externas ni compilación previa.
* **RNF-04 (Persistencia local):** Sincronización automática de cambios entre el panel administrativo y las páginas públicas mediante `localStorage`.
* **RNF-05 (Mantenibilidad):** Separación clara por capas (HTML estructura, CSS diseño modular, JS lógica separada por pantalla y utilidades comunes).

---

## 3. Mapa de navegación

```mermaid
flowchart TD
    A["index.html (Bienvenida)"] --> B["opcion.html (Elegir acceso)"]
    A --> D["inicio.html (Inicio / Portal)"]
    B --> C["login.html (Iniciar sesión)"]
    B --> B1["Modal Crear Cuenta"]
    C --> D
    B1 --> D

    D --> E["novedades.html (Noticias, Promos, Buscador, Favoritos)"]
    D --> F["servicios.html (Panel de Servicios)"]
    F --> F1["recoleccion.html (Calendario y Guía de Residuos)"]
    D --> G["reuniones.html (Eventos, Comités y Propuestas)"]
    D --> H["reporte.html (Formulario GPS y Mis Reportes)"]
    D --> I["mapa.html (Mapa Interactivo de Incidencias)"]
    D --> J["tienda.html (Catálogo y Carrito de Compras)"]
    D --> K["juego.html (Juego Educativo de Memoria)"]
    D --> L["nosotros.html (Misión, Visión, Equipo)"]
    D --> M["contacto.html (Contacto y Preguntas Frecuentes)"]
    D --> N["perfil.html (Mis Datos, Avisos y Sesión)"]

    D --> O["admin/index.html (Login Administrador)"]
    O --> P["admin/panel.html (Panel CMS: Resumen, Productos, Publicaciones, Reportes, Mensajes)"]
```

---

## 4. Diseño visual: colores, tipografía y elementos gráficos
Las variables globales de diseño se centralizan en `css/base.css`:

* **Paleta de colores:**
  * Verde oscuro principal: `#2e6234` (`--verde-oscuro`) — cabeceras, botones primarios, títulos.
  * Verde medio: `#3d8c40` (`--verde-principal`) — énfasis interactivo y burbujas de usuario.
  * Verde suave / muy suave: `#cdeec4` / `#e8f7de` — etiquetas, fondos de chatbot y estado activo.
  * Fondo crema / tarjeta: `#fdfbd6` / `#fffde9` — estética cálida y legible en pantalla.
  * Acentos funcionales: rojo alerta `#b03a2e`, naranja destacado `#e0852b`, amarillo vigencia `#f2e28a`.
* **Tipografía:** Pila de sistema moderna (`"Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif`) con jerarquía clara de encabezados (`1.6rem` a `0.85rem`).
* **Recursos gráficos (`mejora/imagenes/`):** Logotipo oficial (`logo.jpg`), fotografías comunitarias (`parque-verde.jpg`, `feria-productores.jpg`) e ilustraciones vectoriales SVG para servicios, eventos y catálogo de productos.

---

## 5. Diseño de interfaces y estructura del panel administrativo
* **Interfaz pública:**
  * *En móvil:* columna centrada (`430px`), cabecera fija superior con botón hamburguesa (`☰`), logotipo y campana de avisos (`🔔`), más barra inferior de 5 accesos directos y botón flotante de chat (`💬`).
  * *En escritorio (`>= 900px`):* contenedor amplio (`1240px`), barra superior horizontal centrada sin barra inferior, diseño de dos columnas (`.columnas-dobles`) y rejillas adaptables (`.rejilla-2`).
* **Panel administrativo (`admin/panel.html`):**
  Organizado en **5 pestañas** para operar comodidad en móvil y escritorio:
  1. **Resumen:** 6 tarjetas métricas en tiempo real (publicaciones activas, borradores, productos, reportes, mensajes y propuestas).
  2. **Productos:** Formulario de alta/edición + tabla con acciones de editar y eliminar.
  3. **Publicaciones (CMS):** Formulario dinámico según tipo (*Noticia*, *Promoción*, *Evento*, *Anuncio*) + tabla con acciones de editar, publicar/despublicar y eliminar.
  4. **Reportes:** Tabla de incidencias ciudadanas con selector de cambio de estado (*Recibido*, *En proceso*, *Resuelto*).
  5. **Mensajes y propuestas:** Tablas de consulta para mensajes enviados desde Contacto y temas propuestos en Reuniones.

---

## 6. Organización de carpetas y archivos del proyecto (`mejora/`)

```text
mejora/
├── index.html, opcion.html, login.html      # Flujo de bienvenida y acceso vecinal
├── inicio.html                              # Página principal con slider, noticias y promociones
├── novedades.html                           # Buscador, filtros, favoritos y publicaciones CMS
├── servicios.html, recoleccion.html         # Servicios comunitarios, calendario y guía de residuos
├── reuniones.html                           # Eventos CMS, comités y propuestas de reunión
├── reporte.html, mapa.html                  # Reportes ciudadanos GPS y mapa por color
├── tienda.html                              # Catálogo de productos locales y carrito dinámico
├── juego.html                               # Juego educativo de memoria
├── nosotros.html, contacto.html, perfil.html# Institucional, contacto/FAQ y perfil editable
├── admin/
│   ├── index.html                           # Acceso privado de administrador
│   └── panel.html                           # Panel administrativo y módulo CMS
├── css/
│   ├── base.css                             # Variables, tipografía, rejillas Flexbox/Grid
│   ├── componentes.css                      # Cabecera, menú, tarjetas, modal, chatbot, slider
│   ├── paginas.css                          # Estilos específicos por pantalla
│   ├── escritorio.css                       # Adaptación responsiva (>= 900px)
│   └── admin.css                            # Estilos del panel administrativo
├── js/
│   ├── config.js, datos.js, almacenamiento.js, validaciones.js, interfaz.js, app.js
│   ├── slider.js, chatbot.js
│   └── inicio.js, novedades.js, reuniones.js, recoleccion.js, reporte.js, mapa.js, tienda.js, juego.js, contacto.js, login.js, perfil.js, admin-acceso.js, admin-panel.js
├── imagenes/                                # Logotipo, fotos reales e ilustraciones SVG
└── documentacion/                           # Documentación de Fases 1-4, pruebas, informe y guion
```
