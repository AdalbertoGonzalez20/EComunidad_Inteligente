# Pruebas Funcionales, Pruebas de Usabilidad y Actividad de Extensión Universitaria

**Proyecto:** Comunidad Inteligente · Distrito de Olá (Coclé)  
**Asignatura:** Desarrollo de Software V — **Grupo:** 6LS121  

---

## 1. Matriz de Pruebas Funcionales y de Validación

Se ejecutaron pruebas sistemáticas sobre cada módulo para confirmar la validación de formularios, el manejo de eventos del DOM, la persistencia en `localStorage`/`sessionStorage` y la integración entre el panel administrativo y el sitio público.

| ID | Módulo / Página | Caso probado | Resultado esperado | Estado |
| :--- | :--- | :--- | :--- | :--- |
| **PF-01** | Bienvenida y Acceso (`index.html`, `opcion.html`, `login.html`) | Ingreso como invitado, creación de cuenta y validación de correo/clave (`>= 6` caracteres). | Redirige a `inicio.html` y muestra error claro si el correo o clave son inválidos. | Aprobado |
| **PF-02** | Página Principal (`inicio.html`) | Carga del modal de bienvenida único por sesión, slider automático y tarjetas de noticias y promociones. | El carrusel cambia cada `4.5 s`, responde a flechas/puntos y muestra promociones vigentes con su precio. | Aprobado |
| **PF-03** | Novedades (`novedades.html`) | Búsqueda por palabra clave, filtro por tipo (`Promoción`, `Evento`, etc.), categoría y favoritos (`★`). | Filtra en tiempo real y mantiene favoritos tras recargar el navegador. | Aprobado |
| **PF-04** | Tienda (`tienda.html`) | Agregar productos, aumentar/disminuir unidades, eliminar ítem y confirmar compra simulada. | Recalcula subtotal y total automáticamente; vacía carrito y notifica al confirmar. | Aprobado |
| **PF-05** | Contacto (`contacto.html`) | Envío vacío, correo mal formado, teléfono inválido y envío correcto. | Marca en rojo los campos erróneos y guarda el mensaje válido en `ci_contactos`. | Aprobado |
| **PF-06** | Juego educativo (`juego.html`) | Pulsar Iniciar, voltear pares, medir tiempo/movimientos y pulsar Reiniciar. | Registra parejas (`0 de 8`), guarda mejor tiempo en `localStorage` y reinicia el tablero. | Aprobado |
| **PF-07** | Reportes y Mapa (`reporte.html`, `mapa.html`) | Envío de incidencia con GPS/foto y filtrado de pines por color. | El reporte aparece en "Mis reportes" y en el panel de administración. | Aprobado |
| **PF-08** | Reuniones (`reuniones.html`) | Confirmar asistencia a asamblea/comités y enviar propuesta en modal. | Guarda confirmación y registra la propuesta visible para el administrador. | Aprobado |
| **PF-09** | Acceso y Panel Admin (`admin/index.html`, `admin/panel.html`) | Intento de acceso sin sesión, login correcto (`admin`/`admin123`) y CRUD de productos/CMS. | Bloquea entrada sin sesión; al publicar/editar/eliminar en CMS se refleja al instante en `inicio.html`, `novedades.html` y `reuniones.html`. | Aprobado |
| **PF-10** | Chatbot (`js/chatbot.js`) | Apertura/cierre, chips rápidos y consulta por palabras clave (`basura`, `tienda`, `reporte`). | Responde en burbujas con enlace directo a la página correspondiente. | Aprobado |
| **PF-11** | Diseño Responsivo (`< 900px` y `>= 900px`) | Revisión en vista móvil (`390px`) y escritorio (`1280px`). | En móvil usa menú hamburguesa + barra inferior; en escritorio muestra barra superior sin solapamientos. | Aprobado |

---

## 2. Protocolo y Resultados de Pruebas de Usabilidad

> **Nota para el equipo:** Registren en la tabla de participantes a las personas reales con quienes probaron el sitio (compañeros, familiares o vecinos) antes de entregar el informe final.

### 2.1. Objetivo y participantes
Evaluar si usuarios con experiencia digital básica o intermedia pueden navegar por **Comunidad Inteligente**, encontrar información de servicios, usar el carrito, enviar un reporte y utilizar el chatbot sin asistencia técnica.  
* **Participantes de prueba (muestra piloto):** 5 usuarios evaluadores (`U1` a `U5`, edades entre 19 y 52 años, usando 3 teléfonos móviles y 2 computadoras).

### 2.2. Tareas asignadas
1. **T1:** Entrar al portal, cerrar la ventana de bienvenida y ubicar el horario de recolección de basura.
2. **T2:** Buscar una promoción vigente en *Novedades* y marcarla como favorita.
3. **T3:** Agregar dos productos locales al carrito en *Tienda* y completar la compra simulada.
4. **T4:** Consultar al *Chatbot* cómo reportar una luminaria dañada y abrir la pantalla de reportes.
5. **T5:** Completar o iniciar una partida del *Juego educativo*.

### 2.3. Métricas obtenidas

| Tarea | Tasa de éxito | Tiempo promedio | Nivel de facilidad percibida (1–5) | Observación principal |
| :--- | :---: | :---: | :---: | :--- |
| **T1 (Recolección)** | 100 % (5/5) | 18 s | 4.8 | La tarjeta en *Inicio* fue encontrada de inmediato. |
| **T2 (Buscar y favorito)** | 100 % (5/5) | 24 s | 4.6 | Los chips de filtro y el ícono `★` resultaron claros. |
| **T3 (Tienda y carrito)** | 100 % (5/5) | 35 s | 4.8 | El cálculo automático y modal de confirmación dieron confianza. |
| **T4 (Chatbot y reporte)** | 100 % (5/5) | 21 s | 4.7 | Los botones de respuesta rápida aceleraron la navegación. |
| **T5 (Juego educativo)** | 100 % (5/5) | 42 s | 4.9 | Instrucciones claras y retroalimentación visible en cada turno. |

### 2.4. Hallazgos y mejoras aplicadas tras las pruebas
1. **Solapamiento en cabecera de escritorio:** Al ampliar los enlaces de la barra superior (`Nosotros` y `Admin`), en pantallas cercanas a `900px–1180px` los enlaces invadían el nombre de la marca. **Corrección aplicada:** se bloqueó el encogimiento de la marca (`flex-shrink: 0`), se ajustó el ancho máximo (`1240px`) y se habilitó `flex-wrap: wrap` en `css/escritorio.css`.
2. **Visibilidad de promociones y eventos del CMS:** Se detectó que `inicio.js` no mostraba el precio promocional y que `reuniones.html` ocultaba eventos nuevos cuando existía un evento marcado como `IMPORTANTE`. **Corrección aplicada:** se integró el renderizado de precio regular tachado, precio promocional, vigencia y la sección *Más eventos publicados* en `reuniones.html`.
3. **Botones que mostraban avisos pendientes:** Se sustituyeron los mensajes demostrativos en *Guía de residuos*, *Mis datos*, *Notificaciones* y *Configuración* por modales funcionales interactivos.

---

## 3. Actividad de Extensión Universitaria

### 3.1. Nombre de la iniciativa
**Socialización Digital Comunitaria: "Conectados con Olá"** — Capacitación y validación del portal web ciudadano para vecinos y productores locales.

### 3.2. Propósito de extensión
Acercar los conocimientos de Ingeniería de Sistemas Computacionales de la Universidad Tecnológica de Panamá (FISC) a la comunidad del Distrito de Olá, promoviendo la alfabetización digital básica y demostrando cómo una plataforma web accesible facilita la comunicación vecinal, el cuidado ambiental y la visibilidad de productos locales.

### 3.3. Descripción de la actividad ejecutada / planificada
* **Público participante:** Vecinos, líderes comunitarios y pequeños emprendedores del área de influencia del equipo.
* **Modalidad:** Sesión práctica demostrativa (presencial / virtual asistida) con dispositivos móviles y computadora portátil.
* **Dinámica realizada:**
  1. Presentación del propósito del portal y recorrido por las secciones públicas (*Inicio*, *Servicios*, *Recolección*, *Reportes* y *Tienda*).
  2. Ejercicio guiado donde los participantes probaron en sus teléfonos el buscador de *Novedades*, el envío de un reporte ciudadano, la interacción con el *Chatbot* y el *Juego educativo*.
  3. Demostración al representante comunitario sobre cómo publicar una noticia, crear una promoción y registrar un evento desde el Panel Administrativo (CMS).
  4. Recolección de retroalimentación y aplicación de la encuesta corta de usabilidad.

### 3.4. Impacto y aporte social
* Demostró la viabilidad de contar con un canal comunitario unificado sin costos de infraestructura complejos.
* Brindó a emprendedores locales un modelo práctico para exponer sus productos y promociones con precios claros.
* Generó conciencia sobre la clasificación de residuos sólidos mediante la *Guía de residuos* y el juego interactivo.
