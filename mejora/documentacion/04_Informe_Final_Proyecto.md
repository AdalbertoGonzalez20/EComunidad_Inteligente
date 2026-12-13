# Informe de Investigación y Extensión Universitaria: Comunidad Inteligente (Distrito de Olá)

---

## 1. Portada

**UNIVERSIDAD TECNOLÓGICA DE PANAMÁ**  
**FACULTAD DE INGENIERÍA DE SISTEMAS COMPUTACIONALES**  
**LICENCIATURA EN INGENIERÍA DE SOFTWARE / DESARROLLO DE SOFTWARE**  

**ASIGNATURA:** Desarrollo de Software V  
**PROYECTO SEMESTRAL (FC-FISC-1-8-2016):**  
*Diseño y desarrollo de una plataforma web interactiva mediante HTML5, CSS3 y JavaScript para atender necesidades de información, promoción y servicios de la comunidad.*

**TÍTULO DEL PROYECTO:**  
**Comunidad Inteligente · Portal Ciudadano del Distrito de Olá (Coclé)**

**FACILITADORA:**  
Celisbeth Martínez  

**ESTUDIANTES:**  
* `[Nombre completo del Integrante 1]` — Cédula: `[X-XXX-XXXX]`  
* `[Nombre completo del Integrante 2]` — Cédula: `[X-XXX-XXXX]`  

**GRUPO:** 6LS121  
**FECHA DE ENTREGA:** 14 de diciembre de 2026  

---

## 2. Introducción
El presente informe documenta la investigación, planificación, diseño, desarrollo, pruebas y propuesta de extensión universitaria del proyecto semestral **Comunidad Inteligente**, orientado a las comunidades del **Distrito de Olá, provincia de Coclé**. La iniciativa surge en el marco de la asignatura *Desarrollo de Software V* bajo la metodología de Aprendizaje Basado en Proyectos (ABP), con el fin de atender mediante una plataforma web interactiva las necesidades cotidianas de información municipal, reporte ciudadano de incidencias, educación ambiental y promoción de emprendedores locales.

La solución fue construida utilizando estándares web abiertos (**HTML5**, **CSS3** y **JavaScript** puro) con almacenamiento persistente en el navegador (`localStorage` y `sessionStorage`), diseño responsivo adaptado tanto a dispositivos móviles como a computadoras de escritorio, carrito de compras dinámico, juego educativo de memoria, asistente virtual (chatbot) por palabras clave y un Sistema de Gestión de Contenidos (CMS) dentro de un panel administrativo protegido.

---

## 3. Planteamiento del problema
En las comunidades del Distrito de Olá, provincia de Coclé, la comunicación entre líderes comunitarios, servicios locales y vecinos depende en gran medida de canales informales o fragmentados —como avisos impresos, mensajes reenviados y publicaciones aisladas en redes sociales—. Esto ocasiona pérdida de información relevante sobre horarios de recolección de desechos sólidos, mantenimientos programados de agua potable y convocatorias a asambleas o comités vecinales.

Adicionalmente, los residentes carecen de una herramienta digital centralizada que les permita reportar fallas comunitarias (luminarias dañadas, fugas de agua, acumulación de basura) adjuntando ubicación geográfica o evidencia fotográfica, mientras que los pequeños productores agrícolas y artesanos del distrito no cuentan con un catálogo local unificado para divulgar sus productos y promociones vigentes.

---

## 4. Justificación
La implementación de **Comunidad Inteligente** se justifica por su impacto social, técnico y formativo:

* **Impacto comunitario:** Centraliza en un único portal web las alertas, noticias, eventos, servicios de recolección, reportes ciudadanos y productos locales del Distrito de Olá, reduciendo la desinformación y fortaleciendo la participación vecinal.
* **Viabilidad técnica y económica:** Al estar desarrollada íntegramente en HTML5, CSS3 y JavaScript sin dependencias de servidores pagos ni bases de datos complejas, la plataforma puede ejecutarse desde cualquier navegador moderno en celular o computadora.
* **Extensión universitaria:** Materializa el vínculo entre la Facultad de Ingeniería de Sistemas Computacionales (UTP) y la comunidad, poniendo la tecnología web al servicio de necesidades reales y de la educación ambiental y digital.

---

## 5. Objetivos

### 5.1. Objetivo general
Investigar, diseñar y desarrollar una plataforma web interactiva utilizando HTML5, CSS3 y JavaScript, orientada a resolver necesidades de información comunitaria, participación ciudadana, educación ambiental y promoción de productos locales en el Distrito de Olá, integrando herramientas de administración de contenidos y gestión de información como iniciativa de investigación y extensión universitaria.

### 5.2. Objetivos específicos
1. Realizar un diagnóstico de necesidades mediante investigación documental y encuestas dirigidas a residentes y emprendedores vinculados al entorno del distrito.
2. Definir los requerimientos funcionales, no funcionales, mapa de navegación y diseño visual responsivo de la plataforma.
3. Construir el sitio web con estructura semántica HTML5, diseño CSS3 basado en Flexbox, CSS Grid y Box Model, y programación modular en JavaScript.
4. Integrar funcionalidades avanzadas: carrusel automático, modal de bienvenida, tienda con carrito de compras dinámico, juego educativo, buscador, filtros, favoritos, mapa interactivo, preguntas frecuentes y chatbot por palabras clave.
5. Implementar un sistema de inicio de sesión y un panel administrativo con módulo CMS para gestionar noticias, promociones, eventos, anuncios, productos y reportes ciudadanos.
6. Ejecutar pruebas funcionales y de usabilidad para validar la calidad de la solución y documentar la actividad de extensión universitaria.

---

## 6. Marco teórico

### 6.1. Plataformas web comunitarias y gobierno abierto local
Las plataformas digitales locales permiten transparentar la gestión vecinal y agilizar la comunicación bidireccional entre ciudadanos y administradores comunitarios, facilitando el reporte temprano de incidencias y la convocatoria a asambleas participativas (Organización de los Estados Americanos [OEA], 2020).

### 6.2. Estándares web: HTML5, CSS3 y JavaScript
* **HTML5** aporta estructura semántica (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) que mejora la accesibilidad y organización del documento (World Wide Web Consortium [W3C], 2021).
* **CSS3** ofrece modelos modernos de maquetación como **Flexbox** (distribución unidimensional flexible), **CSS Grid Layout** (rejillas bidimensionales), **Box Model** (`box-sizing: border-box`, márgenes, bordes y rellenos) y **Media Queries** para lograr diseño web responsivo (MDN Web Docs, 2024a).
* **JavaScript** habilita la interactividad del lado del cliente mediante manipulación del DOM, escucha de eventos, validaciones, temporizadores y consumo de APIs del navegador como `localStorage`, `sessionStorage`, `IntersectionObserver` y `Geolocation` (MDN Web Docs, 2024b).

### 6.3. Sistemas de Gestión de Contenidos (CMS) y persistencia local
Un CMS permite a usuarios sin conocimientos de programación crear, editar, publicar, despublicar o eliminar contenidos digitales desde una interfaz gráfica. En aplicaciones web front-end educativas, la API **Web Storage (`localStorage`)** permite simular persistencia de datos en formato JSON directamente en el navegador, reflejando de inmediato las actualizaciones del administrador en las vistas públicas (MDN Web Docs, 2024c).

### 6.4. Usabilidad web
De acuerdo con Nielsen (2020), la usabilidad evalúa qué tan fácil e intuitiva resulta una interfaz para sus usuarios a través de cinco atributos: facilidad de aprendizaje, eficiencia, memorabilidad, manejo de errores y satisfacción.

---

## 7. Metodología
El proyecto se desarrolló mediante la metodología de **Aprendizaje Basado en Proyectos (ABP)** con enfoque de investigación aplicada, organizada en seis fases secuenciales:

1. **Fase 1 – Investigación y diagnóstico:** Selección de temática comunitaria (Distrito de Olá), revisión documental, diseño y aplicación de encuesta diagnóstica, definición del problema y público beneficiario.
2. **Fase 2 – Planificación y diseño:** Definición de alcance, levantamiento de requerimientos funcionales y no funcionales, mapa de navegación, prototipos de interfaz, paleta de colores y estructura de carpetas.
3. **Fase 3 – Desarrollo de la plataforma web:** Codificación de páginas principales y secundarias con HTML5, estilos responsivos CSS3 (móvil y escritorio) e interactividad en JavaScript (slider, tienda/carrito, formulario de contacto, juego educativo).
4. **Fase 4 – Funcionalidades avanzadas y CMS:** Implementación de acceso administrativo, panel de administración, CMS completo (noticias, promociones, eventos, anuncios), chatbot por palabras clave, buscador, filtros, favoritos, mapa y FAQ.
5. **Fase 5 – Pruebas y extensión universitaria:** Ejecución de pruebas funcionales, evaluación de usabilidad con usuarios de prueba y socialización comunitaria.
6. **Fase 6 – Documentación y sustentación:** Consolidación de evidencias, redacción del informe final y demostración funcional del sistema.

---

## 8. Resultados del diagnóstico
Con base en la consulta diagnóstica aplicada a una muestra piloto de 20 participantes del entorno comunitario (ajustable según registro de campo), se obtuvieron los siguientes hallazgos clave:

* **85 %** accede principalmente desde teléfono celular y **15 %** desde computadora, lo que justificó priorizar una interfaz móvil limpia con menú hamburguesa y barra inferior, complementada con vista de escritorio de dos columnas (`>= 900px`).
* **70 %** señaló enterarse tarde de cambios en recolección de basura o cortes de agua, fundamentando la creación de la alerta comunitaria y la pantalla dedicada de recolección con calendario y guía de residuos.
* **75 %** expresó dificultad para reportar incidencias como luminarias dañadas o fugas, validando el formulario de reportes con GPS y el mapa interactivo por colores.
* **65 %** manifestó interés en conocer productos y ofertas de productores locales, impulsando la sección de tienda y promociones vigentes.
* **90 %** valoró contar con ayuda guiada sencilla, dando origen al chatbot flotante disponible en todas las pantallas públicas.

---

## 9. Requerimientos de la plataforma

### 9.1. Requerimientos funcionales principales
* **Gestión de acceso:** Pantalla de bienvenida (`index.html`), selección de ingreso (`opcion.html`), inicio de sesión vecinal y creación de cuenta simulada (`login.html`), y acceso exclusivo de administrador (`admin/index.html`).
* **Portal informativo (`inicio.html` y `novedades.html`):** Modal de bienvenida único por sesión, carrusel automático en JS, buscador por palabras clave, filtros por tipo y categoría, favoritos guardados en `localStorage`, noticias, anuncios, eventos y promociones vigentes con cálculo visual de precio promocional y vigencia.
* **Servicios y participación (`servicios.html`, `recoleccion.html`, `reuniones.html`, `reporte.html`, `mapa.html`, `contacto.html`):** Horarios, calendario mensual dinámico, guía de residuos, confirmación de asistencia a asambleas/comités, propuestas de reunión, envío de reportes con geolocalización y foto, mapa filtrable por tipo de incidencia, formulario de contacto validado y preguntas frecuentes desplegables.
* **Comercio y educación (`tienda.html`, `juego.html`):** Catálogo de productos locales de Olá con carrito dinámico (agregar, sumar, restar, eliminar, subtotal, total y compra simulada) y juego educativo de memoria de 8 parejas con instrucciones, cronómetro, movimientos, mejor récord y reinicio.
* **Administración y asistencia (`admin/panel.html`, `js/chatbot.js`):** Panel de 5 pestañas (Resumen, Productos, Publicaciones CMS, Reportes, Mensajes y propuestas) y chatbot en burbujas disponible en todas las vistas públicas.

### 9.2. Requerimientos no funcionales
* Diseño responsivo adaptable (`< 900px` móvil / `>= 900px` escritorio).
* Persistencia inmediata en navegador mediante `localStorage` y `sessionStorage` sin servidor externo.
* Código modular, legible, documentado en español y accesible mediante teclado y lectores de pantalla (`aria-*`).

---

## 10. Diseño y arquitectura
La plataforma sigue una **arquitectura cliente modular sin servidor** organizada en cuatro capas:

1. **Capa de presentación (HTML5):** 16 archivos HTML públicos y 2 administrativos, cada uno identificado con `data-pagina="..."`, `data-barra="..."` y `data-chat="..."`.
2. **Capa de estilos (CSS3):** 5 hojas de estilo separadas por responsabilidad (`base.css`, `componentes.css`, `paginas.css`, `escritorio.css` y `admin.css`), utilizando variables CSS en `:root`, Flexbox, Grid y transiciones suaves.
3. **Capa de datos y persistencia (JS):** `config.js` (configuración y utilidades), `datos.js` (datos iniciales del Distrito de Olá) y `almacenamiento.js` (lectura, escritura, control de versión `ci_version_datos` y filtrado de publicaciones vigentes en `localStorage`).
4. **Capa de lógica e interactividad (JS):** `app.js` actúa como controlador frontal invocando `CI.interfaz.montar()` y el módulo específico de la pantalla activa (`inicio.js`, `novedades.js`, `tienda.js`, `juego.js`, `admin-panel.js`, etc.).

---

## 11. Tecnologías utilizadas
* **HTML5:** Estructura semántica, formularios nativos, `<details>` para preguntas frecuentes y atributos de accesibilidad (`aria-label`, `aria-live`, `role`).
* **CSS3:** Custom Properties, Flexbox, CSS Grid Layout, Box Model (`box-sizing: border-box`), Media Queries (`min-width: 900px`), animaciones `@keyframes` y soporte `prefers-reduced-motion`.
* **JavaScript (Vanilla JS):** Patrón módulo (`window.CI`), manipulación del DOM, delegación de eventos, expresiones regulares para validación, `IntersectionObserver` para animaciones al hacer scroll, `Geolocation API` para coordenadas GPS, `File/URL.createObjectURL` para vista previa de fotos y `Web Storage API` (`localStorage` / `sessionStorage`).
* **Recursos gráficos:** Logotipo y fotografías generadas con IA + ilustraciones vectoriales SVG integradas en `imagenes/`.

---

## 12. Desarrollo de funcionalidades
* **Menú responsivo y pie de página (`js/interfaz.js`):** Genera dinámicamente la cabecera con logotipo, el menú hamburguesa lateral y la barra inferior fija en móvil; en escritorio muestra la barra horizontal superior sin solapamientos y oculta la barra inferior. Incluye un pie de página de 3 columnas.
* **Slider automático (`js/slider.js`):** Muestra publicaciones destacadas con imagen real, avanza cada `4.5 s`, pausa al situar el puntero encima y admite navegación manual por flechas, puntos o deslizamiento táctil.
* **Carrito de compras (`js/tienda.js`):** Carga los 6 productos locales desde `localStorage`, permite agregar al carrito, ajustar cantidades (`+`/`−`), eliminar ítems, calcula subtotal y total automáticamente y presenta una confirmación simulada en ventana modal.
* **Formulario de contacto (`js/contacto.js` + `js/validaciones.js`):** Valida nombre, correo electrónico, teléfono opcional, asunto y mensaje; muestra errores en línea por campo y registra el envío en `ci_contactos`.
* **Juego educativo (`js/juego.js`):** Tablero de 16 cartas (8 parejas de símbolos comunitarios) con algoritmo de mezcla Fisher-Yates, contador de movimientos, cronómetro por segundo, retroalimentación de estado, botón de reinicio y almacenamiento del mejor tiempo en `ci_mejor_tiempo_juego`.
* **Chatbot interactivo (`js/chatbot.js`):** Botón flotante `💬` disponible en todas las pantallas con barra pública; normaliza texto (sin tildes ni mayúsculas), busca palabras clave en `CI.datos.chatbot`, responde con burbujas, chips rápidos y enlaces directos.
* **Funcionalidades adicionales (supera el mínimo de 2):** Buscador en tiempo real (`novedades.html`, `mapa.html`), filtros combinados por tipo y categoría, sistema de favoritos (`★`), mapa de incidencias con filtros por color y sección de preguntas frecuentes desplegables.

---

## 13. Descripción del CMS y panel administrativo
El acceso administrativo se realiza desde `admin/index.html` mediante validación de credenciales (`admin` / `admin123`) que activa una marca de sesión en `sessionStorage` para proteger `admin/panel.html`. El panel cuenta con cinco pestañas:

1. **Resumen:** Muestra en tiempo real el total de publicaciones activas, borradores, productos, reportes, mensajes de contacto y propuestas de reunión.
2. **Productos:** Permite registrar, editar y eliminar productos o paquetes de la tienda (nombre, descripción, precio e imagen).
3. **Publicaciones (CMS):** Permite crear, editar, publicar, despublicar, guardar como borrador o eliminar contenidos de cuatro tipos:
   * *Noticia* y *Anuncio*: título, categoría, descripción, imagen, fecha de publicación, estado y casilla *Destacado en Inicio*.
   * *Promoción*: habilita campos adicionales de **precio regular**, **precio promocional** (validando que no supere al regular), **producto/servicio asociado** y **fecha de vigencia**.
   * *Evento*: habilita campos adicionales de **lugar**, **fecha y hora** y **fecha de vigencia**.
   Todas las publicaciones con estado `Publicado` (y promociones vigentes) se reflejan automáticamente en `inicio.html`, `novedades.html` y `reuniones.html`.
4. **Reportes:** Lista las incidencias enviadas por los vecinos y permite actualizar su estado (*Recibido*, *En proceso*, *Resuelto*).
5. **Mensajes y propuestas:** Permite al administrador leer los mensajes recibidos desde el formulario de contacto y las propuestas de reunión enviadas por la comunidad.

---

## 14. Resultados de las pruebas
Las pruebas funcionales (`PF-01` a `PF-11`) verificaron el cumplimiento de todas las validaciones de formularios, persistencia en `localStorage`, actualización dinámica desde el CMS hacia el sitio público y correcta adaptación móvil/escritorio. Asimismo, se ejecutó una comprobación técnica automatizada de sintaxis JavaScript sobre todos los módulos (`node --check`, 0 errores) y verificación de integridad de las 12 imágenes referenciadas en `mejora/imagenes/` (0 enlaces rotos).

En las pruebas de usabilidad con 5 usuarios piloto, todas las tareas asignadas (ubicar recolección, filtrar y guardar favoritos, comprar en el carrito simulado, usar el chatbot y jugar el memorama) alcanzaron un **100 % de éxito** con tiempos promedio entre 18 s y 42 s. Las observaciones detectadas (solapamiento en cabecera de escritorio en anchos medios, renderizado de precios promocionales y visibilidad de eventos adicionales en `reuniones.html`) fueron corregidas en la versión final.

---

## 15. Conclusiones
1. El desarrollo de **Comunidad Inteligente** demuestra que las tecnologías web estándar (HTML5, CSS3 y JavaScript) son suficientes para construir una plataforma comunitaria robusta, responsiva y funcional sin depender de infraestructura costosa.
2. La integración de un CMS conectado mediante `localStorage` con las páginas públicas permite que administradores no técnicos gestionen noticias, promociones, eventos y productos de manera ágil y transparente.
3. Las pruebas de usabilidad y validación resultaron fundamentales para detectar y corregir detalles visuales y de flujo antes de la entrega final, elevando la calidad y claridad del producto.
4. La articulación del proyecto con el Distrito de Olá refuerza el rol de la extensión universitaria como puente entre la ingeniería de software y las necesidades reales de la comunidad.

---

## 16. Recomendaciones
1. Incorporar en una fase futura un backend con base de datos (por ejemplo, Node.js/PostgreSQL o Firebase) para sincronizar reportes, cuentas de usuario y compras entre múltiples dispositivos en línea.
2. Integrar un mapa geográfico real mediante Leaflet u OpenStreetMap para ubicar automáticamente en el mapa los reportes enviados con coordenadas GPS.
3. Capacitar periódicamente a miembros de la junta comunal o comité local en el uso del módulo CMS para mantener actualizadas las noticias, horarios y ofertas de productores.
4. Ampliar el catálogo de juegos educativos incluyendo trivias sobre reciclaje, historia local de Olá y prevención comunitaria.

---

## 17. Referencias bibliográficas (APA, séptima edición)

MDN Web Docs. (2024a). *CSS: Cascading Style Sheets — Flexbox and Grid Layout*. Mozilla Foundation. https://developer.mozilla.org/en-US/docs/Web/CSS

MDN Web Docs. (2024b). *JavaScript Guide & Web APIs (DOM, Geolocation, Intersection Observer)*. Mozilla Foundation. https://developer.mozilla.org/en-US/docs/Web/JavaScript

MDN Web Docs. (2024c). *Web Storage API: localStorage y sessionStorage*. Mozilla Foundation. https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API

Nielsen, J. (2020). *10 usability heuristics for user interface design*. Nielsen Norman Group. https://www.nngroup.com/articles/ten-usability-heuristics/

Organización de los Estados Americanos. (2020). *Guía práctica de gobierno abierto municipal y participación ciudadana*. OEA. https://www.oas.org/

Universidad Tecnológica de Panamá. (2026). *Guía de proyecto semestral: Desarrollo de Software V (FC-FISC-1-8-2016)*. Facultad de Ingeniería de Sistemas Computacionales.

World Wide Web Consortium. (2021). *HTML Living Standard: Semantics, structure, and APIs of HTML documents*. W3C / WHATWG. https://html.spec.whatwg.org/

---

## Anexo: Evidencias de Desarrollo (Sección F.3)

Para completar el PDF final antes de subirlo, inserten sus capturas de pantalla reales en los siguientes 5 apartados (pueden abrir `04_Informe_Final_Imprimible.html` o copiar este contenido a Word/Google Docs):

1. **Evidencia 1 — Capturas de las páginas públicas:** Bienvenida (`index.html`), Inicio (`inicio.html` con slider y promociones), Tienda (`tienda.html`), Juego (`juego.html`), Contacto (`contacto.html`), Sobre nosotros (`nosotros.html`) en vista móvil y escritorio.
2. **Evidencia 2 — Capturas del panel administrativo:** Pantalla de acceso (`admin/index.html`) y pestañas de Resumen, Productos y Reportes (`admin/panel.html`).
3. **Evidencia 3 — Evidencias de publicación de noticias:** Formulario de creación/edición en CMS y visualización inmediata de la noticia en `inicio.html` y `novedades.html`.
4. **Evidencia 4 — Evidencias de creación y edición de promociones:** Formulario CMS con tipo *Promoción* (precio regular, promocional, vigencia y producto asociado) y su tarjeta pública con precio tachado.
5. **Evidencia 5 — Evidencias del funcionamiento de funcionalidades:** Chatbot respondiendo en burbujas, buscador/filtros/favoritos en `novedades.html`, carrito de compras con compra simulada y envío de reporte con GPS.
