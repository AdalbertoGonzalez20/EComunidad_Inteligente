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
* Gabriel Quesada  
* Adalberto González  

**GRUPO:** 6LS121  
**FECHA DE ENTREGA:** 14 de diciembre de 2026  

---

## 2. Introducción
En la actualidad, el acceso oportuno a la información y la comunicación fluida entre los ciudadanos y los servicios de su entorno representan un pilar importante para el desarrollo local. En diversas comunidades, la difusión de avisos, la coordinación de actividades vecinales, el seguimiento de reportes cotidianos y la promoción de emprendedores suelen realizarse por medios dispersos, lo que limita el alcance y la participación de los habitantes.

En este contexto surge **Comunidad Inteligente**, un proyecto semestral desarrollado en la asignatura *Desarrollo de Software V* con un enfoque de investigación aplicada y extensión universitaria. Su propósito es brindar una plataforma web accesible e interactiva que integre en un solo espacio la información comunitaria, la orientación sobre servicios locales, el apoyo al comercio de la zona y herramientas prácticas para mantener los contenidos actualizados.

A lo largo de este informe se detallan las fases que guiaron el proyecto, abarcando el diagnóstico inicial de necesidades, la planificación, el diseño de la interfaz, el desarrollo de la plataforma, las pruebas de validación y las conclusiones obtenidas.

---

## 3. Planteamiento del problema
En las comunidades del Distrito de Olá, provincia de Coclé, la difusión de información de interés público —tales como horarios y rutas de recolección de desechos sólidos, mantenimientos programados en la red de agua potable, estado del alumbrado público y convocatorias a asambleas o comités vecinales— suele realizarse principalmente mediante redes sociales informales (Facebook), cadenas de mensajería (WhatsApp) y avisos físicos. Aunque estos medios permiten compartir comunicados, presentan limitaciones notables de rapidez, organización, centralización y alcance; como consecuencia, una parte importante de la población no se entera oportunamente de cambios operativos o actividades comunitarias relevantes.

Por otro lado, los residentes carecen de una plataforma digital unificada que les permita registrar incidencias locales (luminarias dañadas, fugas de agua, acumulación de residuos) de forma ordenada, indicando categoría, descripción detallada, fotografía de respaldo y ubicación aproximada mediante GPS. Esta ausencia dificulta el seguimiento oportuno de los casos por parte de quienes administran o coordinan la respuesta comunitaria.

De forma paralela, los pequeños productores agrícolas, emprendedores y artesanos del distrito no cuentan con un catálogo digital comunitario que reúna sus productos, paquetes y promociones vigentes en un formato claro y accesible desde teléfonos celulares. Esta situación motiva la necesidad de diseñar una solución web integral que conecte información, participación ciudadana, educación ambiental y comercio local en un mismo entorno.

---

## 4. Justificación
La realización del proyecto **Comunidad Inteligente** se justifica desde cuatro dimensiones complementarias:

* **Relevancia social y comunitaria:** Al reunir en un solo portal las alertas comunitarias, noticias, eventos, calendario de recolección, reportes de incidencias y directorio de productos locales del Distrito de Olá, se reduce la desinformación y se fortalece la participación activa de los vecinos en las decisiones y mejoras de su entorno.
* **Impulso a la economía local:** La incorporación de una tienda comunitaria con carrito de compras simulado y una sección de promociones vigentes con precios regulares y de oferta brinda a los emprendedores locales una vitrina organizada para dar visibilidad a sus productos.
* **Factibilidad técnica y sostenibilidad:** El sistema está construido exclusivamente con tecnologías estándar del navegador (HTML5, CSS3 y JavaScript puro) sin requerir servidores de pago, licencias ni bases de datos complejas, lo que facilita su uso inmediato tanto en computadoras como en dispositivos móviles.
* **Proyección de extensión universitaria:** La iniciativa vincula los conocimientos adquiridos en la Facultad de Ingeniería de Sistemas Computacionales (UTP) con necesidades reales del entorno, promoviendo la alfabetización digital básica y la educación ambiental mediante herramientas interactivas como la guía de separación de residuos y el juego educativo de memoria.

---

## 5. Objetivos

### 5.1. Objetivo general
Investigar, diseñar y desarrollar una plataforma web interactiva denominada **Comunidad Inteligente** utilizando HTML5, CSS3 y JavaScript, orientada a atender necesidades de información comunitaria, prestación de servicios, participación ciudadana y promoción de productos locales en el Distrito de Olá, provincia de Coclé, incorporando herramientas de navegación, administración dinámica de contenidos e interactividad como una iniciativa de investigación aplicada y extensión universitaria.

### 5.2. Objetivos específicos
1. Identificar y analizar las necesidades de información, reporte de incidencias y visibilidad comercial de los habitantes y productores del Distrito de Olá mediante investigación documental y encuestas diagnósticas.
2. Planificar la arquitectura de la plataforma definiendo su propósito, alcance, requerimientos funcionales y no funcionales, mapa de navegación, diseño visual y organización modular de archivos.
3. Construir las páginas principales y secundarias de la plataforma aplicando HTML5 semántico y diseño responsivo con CSS3 (Flexbox, CSS Grid Layout, Box Model y animaciones).
4. Implementar módulos interactivos centrados en el usuario: carrusel automático en JavaScript, ventana modal de bienvenida, tienda local con carrito de compras dinámico, formulario de contacto validado, reportes con GPS y juego educativo de memoria.
5. Desarrollar un sistema de acceso administrativo y un Sistema de Gestión de Contenidos (CMS) conectado con `localStorage` para crear, editar, publicar, despublicar, guardar como borrador y eliminar noticias, promociones, eventos, anuncios y productos, además de consultar reportes, mensajes y propuestas.
6. Integrar un asistente virtual (chatbot) basado en palabras clave y funcionalidades complementarias (buscador, filtros, favoritos, mapa interactivo y preguntas frecuentes), validando el conjunto mediante pruebas funcionales, pruebas de usabilidad y una actividad de extensión universitaria.

---

## 6. Marco teórico

### 6.1. Plataformas web comunitarias, antecedentes y participación ciudadana
Los portales digitales comunitarios constituyen herramientas clave de gobierno abierto local y organización vecinal, ya que centralizan avisos oficiales, facilitan la rendición de cuentas en asambleas y ofrecen canales estructurados para que la ciudadanía reporte problemas cotidianos de infraestructura y servicios básicos (Organización de los Estados Americanos [OEA], 2020).

En la revisión documental previa no se identificaron plataformas desarrolladas en Panamá que integraran en un solo sistema noticias municipales, reuniones comunitarias, horarios de recolección de basura, reportes ciudadanos y comercio local para distritos como Olá. Sin embargo, a nivel internacional existen referentes consolidados que sirvieron de base conceptual:

* **Open311 / 311 Mobile App (Estados Unidos):** Estándar y aplicación utilizada en distintas ciudades para gestionar reportes ciudadanos sobre alumbrado público, basura e infraestructura municipal con seguimiento de solicitudes (Open311, 2026).
* **FixMyStreet (Reino Unido):** Plataforma creada por *mySociety* que facilita el reporte de incidencias comunitarias mediante geolocalización y mapas interactivos entre vecinos y autoridades responsables (mySociety, 2026).
* **SeeClickFix (Estados Unidos):** Herramienta implementada en gobiernos locales para el seguimiento de solicitudes ciudadanas, notificaciones y difusión de comunicados comunitarios (CivicPlus, 2026).

### 6.2. Fundamentos de HTML5, CSS3 y diseño web responsivo
**HTML5** establece la estructura semántica de las páginas mediante etiquetas con significado explícito (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) y controles nativos de formulario y accesibilidad (`aria-label`, `aria-live`, `role`), favoreciendo tanto la lectura por navegadores como por tecnologías de asistencia (World Wide Web Consortium [W3C], 2021).

**CSS3** provee las reglas de presentación visual, incluyendo el **Modelo de Caja (Box Model)** (`box-sizing: border-box`, rellenos, bordes y márgenes), **Flexbox** para alinear elementos en una dimensión, **CSS Grid Layout** para organizar rejillas bidimensionales de tarjetas, variables personalizadas en `:root` y **Media Queries** para adaptar el diseño automáticamente entre pantallas pequeñas y escritorios amplios (MDN Web Docs, 2024a).

### 6.3. Programación interactiva con JavaScript y APIs del navegador
**JavaScript** permite dotar de comportamiento dinámico a los sitios web mediante la manipulación del Modelo de Objetos del Documento (DOM), la delegación de eventos, la validación de expresiones regulares, el manejo de temporizadores (`setInterval`, `setTimeout`) y el uso de interfaces modernas del navegador como `IntersectionObserver` para animaciones al desplazarse, `Geolocation API` para obtener coordenadas y `URL.createObjectURL` para previsualizar imágenes seleccionadas por el usuario (MDN Web Docs, 2024b).

### 6.4. Sistemas de Gestión de Contenidos (CMS) y Web Storage
Un **Sistema de Gestión de Contenidos (CMS)** separa la administración de la información del código fuente, permitiendo que un administrador publique, modifique o retire noticias, promociones y eventos desde formularios dedicados. En aplicaciones web front-end educativas, la API **Web Storage (`localStorage` y `sessionStorage`)** permite almacenar colecciones de objetos en formato JSON dentro del navegador, logrando persistencia inmediata entre el panel administrativo y las vistas públicas (MDN Web Docs, 2024c).

### 6.5. Usabilidad y heurísticas de interfaz
Según Nielsen (2020), la usabilidad determina el grado en que un usuario puede utilizar una interfaz con facilidad de aprendizaje, eficiencia, memorabilidad, baja tasa de errores y satisfacción. Principios como la visibilidad del estado del sistema, la consistencia en menús y la prevención de errores en formularios resultan esenciales en portales dirigidos a públicos comunitarios heterogéneos.

---

## 7. Metodología
El proyecto corresponde a un estudio **descriptivo y aplicado** ejecutado bajo la metodología de **Aprendizaje Basado en Proyectos (ABP)**, dando continuidad funcional al trabajo de investigación estudiantil *"Propuesta de diseño de un Sistema Comunitario Digital"* (Quesada et al., 2026), en el cual se recomendó evolucionar el prototipo no funcional hacia una versión funcional. Se consideraron como *variable independiente* el uso de la plataforma digital comunitaria y como *variables dependientes* el acceso a información municipal, la participación ciudadana, la comunicación entre autoridades y vecinos, y el conocimiento de servicios locales.

Como instrumentos y materiales se emplearon **encuestas digitales en Google Forms**, tabulación y análisis estadístico en **Microsoft Excel**, prototipado inicial de interfaces en **Figma** y desarrollo web con navegadores modernos, organizados en seis fases progresivas:

1. **Fase 1 – Investigación y diagnóstico del entorno:** Se seleccionó el contexto del Distrito de Olá (Coclé), se revisaron antecedentes nacionales e internacionales, se identificó el público beneficiario y se aplicó una encuesta digital (`N = 28`) para precisar las necesidades prioritarias.
2. **Fase 2 – Planificación y diseño de la plataforma:** Se definieron el nombre (*Comunidad Inteligente*), propósito y alcance; se levantaron los requerimientos funcionales y no funcionales; se trazó el mapa de navegación y la paleta visual verde/crema; y se diseñó la estructura del panel administrativo y las carpetas del proyecto.
3. **Fase 3 – Desarrollo de la plataforma web:** Se construyeron las páginas principales y secundarias con HTML5, se maquetaron las hojas CSS móviles y de escritorio con Flexbox y Grid, y se programaron la navegación responsiva, el carrusel automático, la tienda con carrito de compras, el formulario de contacto y el juego educativo de memoria.
4. **Fase 4 – Integración de funcionalidades avanzadas y CMS:** Se implementó el acceso privado de administrador, el panel administrativo con módulo CMS completo (noticias, promociones, eventos, anuncios y productos), el chatbot en burbujas por palabras clave, el buscador, los filtros combinados, favoritos, mapa de reportes y preguntas frecuentes.
5. **Fase 5 – Pruebas, usabilidad y extensión universitaria:** Se realizaron pruebas funcionales por módulo, validación automática de sintaxis JavaScript, pruebas de usabilidad con usuarios piloto para corregir detalles de interfaz y una jornada demostrativa de extensión comunitaria.
6. **Fase 6 – Documentación y sustentación:** Se consolidaron los informes de cada fase, el documento final en PDF con referencias APA (7.ª ed.), las evidencias visuales y el guion de sustentación de 14 puntos.

---

## 8. Resultados del diagnóstico
Con el objetivo de conocer la percepción ciudadana sobre la necesidad e interés en una plataforma comunitaria digital, se aplicó una encuesta estructurada en **Google Forms** (analizada en Microsoft Excel) a **28 participantes** de distintos grupos etarios y niveles de experiencia tecnológica:

### 8.1. Distribución por rango de edad (`N = 28`)
| Rango de edad | Cantidad | Porcentaje |
| :--- | :---: | :---: |
| 15 a 20 años | 11 | 39 % |
| 21 a 30 años | 9 | 32 % |
| 31 a 50 años | 6 | 21 % |
| Más de 50 años | 2 | 7 % |
| **Total** | **28** | **100 %** |

### 8.2. Adopción tecnológica, canales actuales y decisiones de diseño
| Dimensión evaluada | Resultado real obtenido (`N = 28`) | Decisión de diseño adoptada en la plataforma |
| :--- | :--- | :--- |
| **Disponibilidad de teléfono inteligente (*smartphone*)** | **Sí: 24 (86 %)** · No: 4 (14 %) | Priorizar diseño *mobile-first* con menú hamburguesa lateral y barra inferior fija, manteniendo vista completa de escritorio (`>= 900px`). |
| **Frecuencia de uso de aplicaciones móviles** | **Sí: 23 (82 %)** · No: 5 (18 %) | Diseñar navegación intuitiva con íconos reconocibles, accesos rápidos en Inicio y orientación guiada mediante chatbot. |
| **Medios actuales de comunicación comunitaria** | **WhatsApp y Facebook** (medios predominantes) | Centralizar comunicados oficiales en un portal único con buscador, chips por tipo, categorías y favoritos para evitar dispersión. |
| **Percepción sobre información municipal** | Solo llega de forma adecuada *en algunas ocasiones* | Mostrar alerta comunitaria destacada en `inicio.html`, tarjeta de próxima recolección, calendario mensual y notificaciones. |
| **Reportes y promoción local** | Dificultad para reportar fallas y falta de vitrina local | Implementar formulario en `reporte.html` con GPS y foto, mapa interactivo (`mapa.html`) y tienda local con promociones vigentes. |

En síntesis, el diagnóstico confirmó que la mayoría de la población consultada cuenta con teléfono inteligente (86 %) y hábito de uso de herramientas digitales (82 %), por lo que una plataforma web responsiva y centralizada atiende eficazmente las necesidades de residentes, productores locales y administradores comunitarios.

---

## 9. Requerimientos de la plataforma

### 9.1. Requerimientos funcionales
* **RF-01 (Bienvenida y acceso vecinal):** Pantalla de bienvenida (`index.html`), selección de ingreso (`opcion.html`), inicio de sesión validado y registro simulado de cuenta (`login.html`).
* **RF-02 (Página principal):** Saludo personalizado, presentación y objetivos del portal, alerta comunitaria, tarjeta de recolección, accesos rápidos, slider automático en JavaScript, noticias recientes, promociones vigentes y modal de bienvenida por sesión (`inicio.html`).
* **RF-03 (Navegación y pie de página):** Menú hamburguesa y barra inferior en móvil; barra superior horizontal en escritorio y pie de página de tres columnas (`js/interfaz.js`).
* **RF-04 (Servicios y recolección):** Panel de servicios comunitarios (`servicios.html`), calendario del mes actual, recordatorio local y ventana modal con guía de separación de residuos (`recoleccion.html`).
* **RF-05 (Novedades, buscador, filtros y favoritos):** Listado dinámico de publicaciones con búsqueda por palabras clave, filtrado por tipo y categoría, y almacenamiento de favoritos (`novedades.html`).
* **RF-06 (Reuniones y comités):** Visualización de evento principal y eventos adicionales del CMS, tarjetas de comités, confirmación de asistencia y modal para proponer reuniones (`reuniones.html`).
* **RF-07 (Reportes y mapa):** Envío de incidencias con GPS y vista previa de foto (`reporte.html`), además de mapa interactivo filtrable por color (`mapa.html`).
* **RF-08 (Tienda comunitaria):** Catálogo de 6 productos locales de Olá con carrito dinámico (sumar, restar, eliminar, cálculo automático de subtotal y total) y confirmación de compra simulada (`tienda.html`).
* **RF-09 (Juego educativo):** Juego de memoria comunitario de 16 cartas (8 parejas) con instrucciones, botón Iniciar, cronómetro, conteo de movimientos, mejor tiempo guardado, retroalimentación y botón Reiniciar (`juego.html`).
* **RF-10 (Sobre nosotros y contacto):** Página institucional en CSS Grid (`nosotros.html`), formulario de contacto validado y preguntas frecuentes desplegables (`contacto.html`).
* **RF-11 (Administración, CMS y Chatbot):** Acceso autenticado (`admin/index.html`), panel de 5 pestañas (`admin/panel.html`) y chatbot en burbujas por palabras clave disponible en todas las vistas públicas (`js/chatbot.js`).

### 9.2. Requerimientos no funcionales
* **RNF-01 (Responsividad):** Adaptación visual continua para pantallas menores y mayores a `900px` sin desbordamientos ni superposición de textos.
* **RNF-02 (Operación autónoma):** Ejecución directa en navegador sin requerir instalación de backend ni gestor de base de datos externo.
* **RNF-03 (Persistencia y coherencia de datos):** Sincronización instantánea entre CMS y sitio público mediante `localStorage` con control de versión inicial (`ci_version_datos`).
* **RNF-04 (Accesibilidad y mantenibilidad):** Uso de etiquetas semánticas, atributos `aria-*`, foco visible de teclado y código organizado en módulos comentados.

---

## 10. Diseño y arquitectura
La plataforma adopta una **arquitectura web modular por capas en el lado del cliente**, diseñada para mantener la separación de responsabilidades y facilitar el mantenimiento:

1. **Capa de presentación (HTML5):** Compuesta por 16 páginas públicas en la raíz de `mejora/` y 2 páginas administrativas en `mejora/admin/`. Cada documento declara en la etiqueta `<body>` los atributos `data-pagina`, `data-barra` y `data-chat` para indicar qué barra y módulo lógico deben cargarse.
2. **Capa de estilos (CSS3):** Dividida en cinco archivos: `base.css` (variables de color, tipografía, Box Model y clases base de Flexbox/Grid), `componentes.css` (cabecera, menú lateral, barra inferior, tarjetas, botones, modal, avisos, slider y chatbot), `paginas.css` (estilos propios de cada pantalla), `escritorio.css` (reglas `@media (min-width: 900px)` con contenedor de `1240px`) y `admin.css` (pestañas y tablas del panel administrativo).
3. **Capa de datos y almacenamiento (JS):** Integrada por `config.js` (parámetros globales y utilidades de formato/seguridad), `datos.js` (datos iniciales del Distrito de Olá, preguntas frecuentes, respuestas del chatbot, productos, reportes y publicaciones) y `almacenamiento.js` (lectura/escritura en `localStorage`, inicialización versionada y filtrado de publicaciones publicadas y promociones vigentes).
4. **Capa de lógica de interfaz y módulos (JS):** Centralizada por `app.js`, que inicializa los datos, monta la interfaz común mediante `interfaz.js` y ejecuta únicamente el módulo JS correspondiente a la pantalla activa (`inicio.js`, `novedades.js`, `tienda.js`, `juego.js`, `admin-panel.js`, entre otros).

El diseño visual emplea una paleta cálida inspirada en la identidad ambiental y comunitaria de Olá: verde oscuro (`#2e6234`), verde principal (`#3d8c40`), verde suave (`#cdeec4`), fondo crema (`#fdfbd6`) y tarjetas crema claro (`#fffde9`), combinando fotografías generadas para el proyecto con ilustraciones SVG ubicadas en `mejora/imagenes/`.

---

## 11. Tecnologías utilizadas
* **HTML5:** Maquetación semántica, formularios con tipos especializados (`email`, `tel`, `date`, `number`, `search`, `file`), listas `<datalist>` para sugerir imágenes en el CMS, elementos `<details>`/`<summary>` para preguntas frecuentes y atributos de accesibilidad (`aria-pressed`, `aria-selected`, `aria-live`).
* **CSS3:** Variables personalizadas (`--verde-oscuro`, `--crema-fondo`, etc.), **Flexbox** (cabeceras, filas, formularios y burbujas del chat), **CSS Grid** (rejillas `.rejilla-2`, `.columnas-dobles`, tablero `4x4` del juego y calendario de 7 columnas), **Box Model** global con `box-sizing: border-box`, transiciones y soporte a `prefers-reduced-motion`.
* **JavaScript (ES5/ES6 Vanilla):** Encapsulamiento por módulos bajo el objeto global `window.CI`, manipulación segura del DOM con escape de caracteres (`CI.utiles.escapar`), delegación de eventos, validaciones centralizadas con expresiones regulares (`validaciones.js`), `IntersectionObserver` para animaciones de desplazamiento, `Geolocation API` para ubicación en reportes y `Web Storage API` (`localStorage` y `sessionStorage`).
* **Recursos gráficos:** Logotipo circular (`logo.jpg`), fotografías comunitarias (`parque-verde.jpg`, `feria-productores.jpg`) e ilustraciones vectoriales en formato `.svg` optimizadas para carga rápida sin conexión.

---

## 12. Desarrollo de funcionalidades
Cada módulo solicitado en la guía del proyecto fue implementado y conectado de forma coherente:

* **Página principal y navegación (`inicio.html`, `js/inicio.js`, `js/interfaz.js`):** Al iniciar sesión o entrar como invitado, el portal muestra una ventana modal de bienvenida una sola vez por sesión (`sessionStorage`). En la pantalla principal se presentan el saludo, los objetivos, la alerta comunitaria, la tarjeta de próxima recolección, accesos rápidos, el carrusel automático, noticias recientes y promociones vigentes. El menú hamburguesa y la barra inferior facilitan el uso en móvil, mientras en escritorio se despliega una barra horizontal superior de una sola línea (con ajuste flexible en pantallas medianas) y un pie de página de tres columnas.
* **Slider automático (`js/slider.js`):** Toma las publicaciones marcadas como destacadas desde `localStorage`, renderiza su imagen real y texto resumido, avanza automáticamente cada `4.5` segundos, se detiene al pasar el cursor y responde a flechas, indicadores circulares y gestos táctiles.
* **Tienda comunitaria y carrito (`tienda.html`, `js/tienda.js`):** Presenta 6 productos locales del Distrito de Olá con fotografía, descripción y precio. Al pulsar *Agregar*, el artículo se incorpora al carrito persistido en `ci_carrito`, permitiendo sumar o restar unidades, eliminar artículos, recalcular automáticamente subtotal y total y completar una compra simulada mediante una ventana modal de confirmación.
* **Contacto y preguntas frecuentes (`contacto.html`, `js/contacto.js`):** El formulario valida nombre mínimo, formato de correo electrónico, teléfono opcional válido, asunto y mensaje; muestra mensajes de error debajo de cada campo y confirmación al guardar en `ci_contactos`. Al costado incluye preguntas frecuentes desplegables.
* **Juego educativo de memoria (`juego.html`, `js/juego.js`):** Presenta instrucciones paso a paso, botones *Iniciar* y *Reiniciar*, tablero de 16 cartas mezcladas aleatoriamente con el algoritmo Fisher-Yates, cronómetro en vivo, contador de movimientos, mensajes de retroalimentación en cada jugada y registro persistente del mejor tiempo en `ci_mejor_tiempo_juego`.
* **Servicios, recolección, reportes, mapa y perfil (`servicios.html`, `recoleccion.html`, `reporte.html`, `mapa.html`, `perfil.html`):** Incluyen calendario mensual generado dinámicamente con el día actual resaltado, recordatorio persistente, ventana modal con guía de separación de residuos, formulario de incidencias con GPS y vista previa de foto, mapa interactivo filtrable por color (urgente, cortes, mantenimiento) y perfil editable con notificaciones y preferencias guardadas localmente.
* **Chatbot interactivo (`js/chatbot.js`):** Disponible mediante botón flotante `💬` en todas las páginas públicas; normaliza el texto ingresado eliminando tildes y mayúsculas, identifica palabras clave en `CI.datos.chatbot`, responde en formato de burbujas diferenciadas (usuario y bot), ofrece botones de respuesta rápida y adjunta enlaces directos para navegar al módulo solicitado.
* **Funcionalidades adicionales (superando el mínimo de 2):** Buscador en tiempo real por palabra clave (`novedades.html` y `mapa.html`), filtros combinados por tipo y categoría, guardado de publicaciones en favoritos (`★`), mapa interactivo de incidencias y preguntas frecuentes desplegables.

---

## 13. Descripción del CMS y panel administrativo
El área administrativa está separada en la carpeta `admin/` y protegida mediante una pantalla de acceso (`admin/index.html`, `js/admin-acceso.js`) que valida usuario y contraseña contra `CI.config` (`admin` / `admin123`) y guarda el estado de sesión en `sessionStorage` para impedir la entrada directa a `admin/panel.html` sin autenticación previa.

Una vez dentro, `js/admin-panel.js` organiza la gestión en **cinco pestañas funcionales**:

1. **Resumen:** Calcula y despliega seis indicadores en tiempo real (publicaciones activas, borradores, productos y paquetes, reportes recibidos, mensajes de contacto y propuestas de reunión).
2. **Productos:** Permite agregar, editar y eliminar artículos del catálogo de la tienda (nombre, descripción, precio y ruta/URL de imagen con sugerencias locales). Los cambios actualizan de inmediato `tienda.html`.
3. **Publicaciones (CMS):** Administra **Noticias**, **Anuncios**, **Promociones** y **Eventos** utilizando un formulario dinámico que adapta sus campos según el tipo elegido:
   * En *Promoción* habilita **precio regular**, **precio promocional** (validando que no sea mayor que el regular), **producto/servicio asociado** y **fecha de vigencia**.
   * En *Evento* habilita **lugar**, **fecha y hora** y **fecha de vigencia**.
   * Todos los registros permiten seleccionar estado (*Publicado*, *Borrador* o *Inactivo*), marcar *Destacado en Inicio*, editar, alternar publicación con un clic o eliminar con confirmación.
   * Cada registro publicado aparece automáticamente en `inicio.html`, `novedades.html` (incluyendo precios promocionales y filtrado automático de promociones vencidas) y `reuniones.html` (mostrando tanto el evento principal como el listado de eventos adicionales).
4. **Reportes:** Muestra las incidencias registradas por la comunidad y permite cambiar su estado (*Recibido*, *En proceso*, *Resuelto*).
5. **Mensajes y propuestas:** Permite consultar en tablas dedicadas los mensajes enviados desde el formulario de Contacto y las propuestas de reunión enviadas por los vecinos.

---

## 14. Resultados de las pruebas
Para garantizar la calidad de la plataforma antes de la entrega final se ejecutaron pruebas en tres niveles:

* **Pruebas funcionales y de validación (`PF-01` a `PF-11`):** Se comprobó el funcionamiento integral de bienvenida/acceso, modal de inicio, carrusel, buscador y favoritos, carrito de compras y cálculo de totales, validaciones de formularios (contacto, login, reporte, propuesta y CMS), juego de memoria, chatbot, flujo completo CRUD del CMS y adaptación responsiva entre móvil (`390px`) y escritorio (`1280px`). Todas las pruebas fueron aprobadas.
* **Verificación técnica automatizada:** Se validó la sintaxis de los 21 archivos JavaScript en `mejora/js/` mediante `node --check` obteniendo **0 errores**, y se comprobó que las **12 imágenes** almacenadas en `mejora/imagenes/` correspondan exactamente con las referencias usadas en HTML y JS (**0 enlaces rotos**).
* **Pruebas de usabilidad con usuarios piloto:** Cinco participantes evaluaron cinco tareas clave (ubicar recolección, filtrar y guardar una noticia en favoritos, agregar productos y simular compra, consultar al chatbot para reportar y jugar el memorama). Se alcanzó una **tasa de éxito del 100 %**, con tiempos promedio entre `18 s` y `42 s` y calificaciones de facilidad entre `4.6` y `4.9` sobre `5`. Los hallazgos iniciales —como el ajuste del menú superior en anchos intermedios de escritorio, la visualización del precio promocional en Inicio/Novedades y la exposición de eventos nuevos en Reuniones— fueron corregidos y revalidados.

---

## 15. Conclusiones
1. El desarrollo de **Comunidad Inteligente** demuestra que es posible construir una plataforma web comunitaria completa, atractiva, responsiva y funcional empleando únicamente HTML5, CSS3 y JavaScript puro sin infraestructura de servidor costosa.
2. La implementación del Sistema de Gestión de Contenidos (CMS) conectado mediante `localStorage` con las pantallas públicas brinda autonomía real a los administradores para publicar noticias, promociones con descuento, eventos y productos de forma inmediata.
3. Las pruebas funcionales y de usabilidad desempeñaron un papel decisivo para detectar y corregir errores visuales y de integración de datos, logrando una experiencia coherente tanto en teléfonos celulares como en computadoras.
4. La contextualización del proyecto en el Distrito de Olá, junto con su enfoque de extensión universitaria, evidencia cómo la ingeniería de software aporta soluciones prácticas a problemas cotidianos de comunicación, organización vecinal y economía local.

---

## 16. Recomendaciones
1. **Integración con backend en la nube:** En una etapa posterior, migrar la persistencia local hacia una API con base de datos en línea (por ejemplo, Node.js con PostgreSQL o Firebase) para compartir reportes, pedidos y publicaciones entre múltiples usuarios en tiempo real.
2. **Geolocalización sobre mapa real:** Conectar las coordenadas GPS capturadas en `reporte.html` con una librería de mapas abierta como Leaflet y OpenStreetMap para posicionar automáticamente cada nueva incidencia.
3. **Capacitación comunitaria continua:** Realizar sesiones periódicas de acompañamiento con líderes locales y emprendedores para fomentar la actualización constante de horarios, eventos y ofertas en el CMS.
4. **Expansión de recursos educativos:** Incorporar nuevos minijuegos o cuestionarios interactivos centrados en reciclaje, ahorro de agua e historia local del Distrito de Olá.

---

## 17. Referencias bibliográficas (APA, séptima edición)

CivicPlus. (2026). *SeeClickFix 311 CRM request management software for government*. https://www.civicplus.com/seeclickfix-311-crm/

MDN Web Docs. (2024a). *CSS: Cascading Style Sheets — Flexbox and Grid Layout*. Mozilla Foundation. https://developer.mozilla.org/en-US/docs/Web/CSS

MDN Web Docs. (2024b). *JavaScript Guide & Web APIs (DOM, Geolocation, Intersection Observer)*. Mozilla Foundation. https://developer.mozilla.org/en-US/docs/Web/JavaScript

MDN Web Docs. (2024c). *Web Storage API: localStorage y sessionStorage*. Mozilla Foundation. https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API

mySociety. (2026). *FixMyStreet platform*. https://www.fixmystreet.com/

Nielsen, J. (2020). *10 usability heuristics for user interface design*. Nielsen Norman Group. https://www.nngroup.com/articles/ten-usability-heuristics/

Open311. (2026). *What is Open311?* https://www.open311.org/learn/

Organización de los Estados Americanos. (2020). *Guía práctica de gobierno abierto municipal y participación ciudadana*. OEA. https://www.oas.org/

Quesada, G., González, A., & Santana, D. (2026). *Propuesta de diseño de un Sistema Comunitario Digital*. Jornada de Iniciación Científica (JIC-Nacional 2026), Universidad Tecnológica de Panamá.

Universidad Tecnológica de Panamá. (2026). *Guía de proyecto semestral: Desarrollo de Software V (FC-FISC-1-8-2016)*. Facultad de Ingeniería de Sistemas Computacionales.

World Wide Web Consortium. (2021). *HTML Living Standard: Semantics, structure, and APIs of HTML documents*. W3C / WHATWG. https://html.spec.whatwg.org/

---

## Anexo: Evidencias de Desarrollo (Sección F.3)

Para completar la entrega final en PDF, inserten sus capturas de pantalla reales tomadas desde el navegador ejecutando la carpeta `mejora/` en los siguientes cinco apartados:

1. **Evidencia 1 — Capturas de las páginas principales y secundarias:** Bienvenida (`index.html`), Inicio (`inicio.html` con slider, noticias y promociones), Servicios (`servicios.html`), Tienda (`tienda.html`), Juego (`juego.html`), Sobre nosotros (`nosotros.html`) y Contacto (`contacto.html`) en vista móvil y escritorio.
2. **Evidencia 2 — Capturas del panel administrativo:** Acceso de administrador (`admin/index.html`) y pestañas de Resumen, Productos, Publicaciones, Reportes y Mensajes/Propuestas (`admin/panel.html`).
3. **Evidencia 3 — Evidencias de publicación de noticias:** Formulario CMS creando o editando una noticia y su visualización automática en `inicio.html` y `novedades.html`.
4. **Evidencia 4 — Evidencias de creación y edición de promociones:** Formulario CMS en tipo *Promoción* (precio regular, precio promocional, producto asociado y vigencia) junto con su tarjeta visible en el sitio público.
5. **Evidencia 5 — Evidencias del funcionamiento de las funcionalidades:** Chatbot respondiendo en burbujas, buscador/filtros/favoritos en `novedades.html`, carrito de compras con confirmación simulada en `tienda.html`, mapa interactivo en `mapa.html` y envío de reporte con GPS en `reporte.html`.
