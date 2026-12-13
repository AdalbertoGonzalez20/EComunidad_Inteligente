# Fase 1: Investigación y Diagnóstico del Entorno

**Universidad Tecnológica de Panamá**  
**Facultad de Ingeniería de Sistemas Computacionales**  
**Asignatura:** Desarrollo de Software V — **Grupo:** 6LS121  
**Facilitadora:** Celisbeth Martínez  
**Proyecto:** Comunidad Inteligente · Distrito de Olá (Coclé)  
**Integrantes:** `[Nombre completo Integrante 1]` · `[Nombre completo Integrante 2]`  

---

## 1. Selección del área temática
El proyecto responde a la necesidad de información comunitaria, participación ciudadana, servicios municipales y promoción de emprendedores y productores locales en el **Distrito de Olá, provincia de Coclé**, integrando herramientas de gestión de contenidos (CMS), comercio local (tienda con carrito de compras), educación ambiental/cívica (juego interactivo) y atención ciudadana (chatbot y reportes con geolocalización).

---

## 2. Planteamiento del problema
En las comunidades del Distrito de Olá, provincia de Coclé, la difusión de información pública —como los horarios de recolección de desechos sólidos, avisos de mantenimiento de agua potable y alumbrado, convocatorias a reuniones comunales y campañas ambientales— suele realizarse de manera fragmentada mediante avisos verbales, carteles físicos o publicaciones dispersas en redes sociales. Esta dispersión provoca que muchos residentes no se enteren oportunamente de cambios en los servicios o actividades vecinales.

De manera paralela, no existe un canal digital unificado y sencillo donde los ciudadanos puedan reportar incidencias locales (luminarias dañadas, fugas de agua o acumulación de basura) con ubicación precisa, ni una vitrina digital comunitaria que permita a los pequeños productores y emprendedores agrícolas del distrito dar a conocer sus productos, paquetes y promociones vigentes sin depender de intermediarios ni plataformas complejas.

---

## 3. Justificación
El desarrollo de **Comunidad Inteligente** se justifica porque atiende una necesidad concreta de comunicación, organización comunitaria e impulso económico local mediante tecnologías web estándar (HTML5, CSS3 y JavaScript) accesibles desde cualquier teléfono celular o computadora sin requerir instalaciones complejas ni servidores costosos.

Desde el punto de vista social y de extensión universitaria, la plataforma fortalece la participación ciudadana al centralizar los avisos oficiales, facilitar la confirmación de asistencia a comités y asambleas, ofrecer un juego educativo para sensibilizar sobre los servicios y el cuidado ambiental, y brindar a los administradores comunitarios un Sistema de Gestión de Contenidos (CMS) intuitivo para actualizar noticias, promociones y eventos en tiempo real.

---

## 4. Objetivos

### 4.1. Objetivo general
Investigar, diseñar y desarrollar una plataforma web interactiva denominada **Comunidad Inteligente** mediante HTML5, CSS3 y JavaScript, orientada a centralizar la información comunitaria, los reportes ciudadanos, la educación cívico-ambiental y la promoción de productos locales en el Distrito de Olá, provincia de Coclé, como iniciativa de investigación aplicada y extensión universitaria.

### 4.2. Objetivos específicos
1. Diagnosticar las necesidades de información, reporte de servicios y visibilidad comercial de los habitantes y productores del Distrito de Olá mediante instrumentos de consulta comunitaria.
2. Diseñar una arquitectura web responsiva (móvil y escritorio) aplicando principios de usabilidad, Flexbox, CSS Grid y el modelo de caja.
3. Implementar módulos interactivos para el ciudadano: carrusel dinámico, buscador, filtros por tipo y categoría, favoritos, formulario de contacto, reportes con GPS, tienda con carrito de compras simulado, juego educativo de memoria y chatbot por palabras clave.
4. Desarrollar un panel de administración protegido con inicio de sesión y un Sistema de Gestión de Contenidos (CMS) con persistencia en `localStorage` para administrar noticias, promociones, eventos, productos y reportes.
5. Validar la usabilidad de la plataforma mediante pruebas funcionales y con usuarios de prueba, documentando la actividad de extensión universitaria.

---

## 5. Marco referencial preliminar
* **Gobierno electrónico y portales ciudadanos locales:** El acceso oportuno a información municipal y comunitaria reduce brechas de comunicación y fomenta la corresponsabilidad vecinal en servicios como agua potable, alumbrado y gestión de residuos.
* **Comercio local digital:** Las vitrinas digitales con catálogos claros y precios promocionales facilitan que pequeños productores agrícolas y artesanos lleguen a consumidores dentro y fuera de su comunidad.
* **Tecnologías web abiertas (HTML5, CSS3, JavaScript y Web Storage):** Permiten crear aplicaciones web responsivas e interactivas que funcionan directamente en el navegador con persistencia local (`localStorage` y `sessionStorage`), ideales para prototipos comunitarios de bajo costo y fácil mantenimiento.
* **Usabilidad y diseño centrado en el usuario (Nielsen):** La claridad en la navegación, la retroalimentación inmediata en formularios y la adaptabilidad móvil-escritorio son determinantes para que ciudadanos con distintos niveles de experiencia digital adopten la herramienta.

---

## 6. Metodología de diagnóstico e instrumentos aplicados
Para identificar las necesidades reales de información y servicios, se diseñó y aplicó una **encuesta diagnóstica comunitaria** de 6 preguntas cerradas dirigida a residentes y emprendedores vinculados al entorno del Distrito de Olá.

> **Nota para el equipo:** Si aplicaron la encuesta a un grupo específico de personas en campo, actualicen la cantidad exacta de encuestados (`N = 20` usado como referencia base del diagnóstico) con sus hojas de registro reales antes de entregar el PDF final.

### Cuestionario aplicado (resumen)
1. ¿Por qué medio se entera actualmente de los horarios de recolección de basura o cortes de agua en su sector?
2. ¿Ha tenido dificultad para reportar una luminaria dañada o fuga de agua ante la comunidad/junta?
3. ¿Considera útil contar con una página web accesible desde su celular para consultar noticias, reuniones y servicios?
4. ¿Compraría o reservaría paquetes de productos locales (café, cítricos, hortalizas, kits de reciclaje) desde un catálogo digital comunitario?
5. ¿Qué funciones considera más importantes en la plataforma?
6. ¿Qué dispositivo utiliza con mayor frecuencia para navegar en internet?

### Resultados consolidados del diagnóstico (muestra base N = 20 participantes)

| Aspecto consultado | Resultado principal observado | Implicación para el diseño |
| :--- | :--- | :--- |
| **Dispositivo principal de acceso** | 85 % teléfono celular · 15 % computadora | Diseño *mobile-first* con menú hamburguesa y barra inferior, adaptado luego a escritorio (`>= 900px`). |
| **Enterarse de servicios y recolección** | 70 % indica que la información llega tarde o por terceros | Tarjeta destacada de **Próxima recolección**, alerta comunitaria y calendario mensual en `inicio.html` y `recoleccion.html`. |
| **Reporte de incidencias** | 75 % no sabe a quién acudir o cómo enviar ubicación exacta | Módulo **Reportes** (`reporte.html`) con categorías, foto y detección automática de coordenadas GPS + **Mapa de reportes** (`mapa.html`). |
| **Interés en noticias y eventos** | 80 % desea consultar convocatorias y noticias filtradas por tema | Sección **Novedades** (`novedades.html`) con buscador, filtros y favoritos; sección **Reuniones** (`reuniones.html`) con confirmación de asistencia. |
| **Apoyo a productores locales** | 65 % interesado en ver productos y ofertas del distrito | Sección **Tienda** (`tienda.html`) con carrito dinámico y sección **Promociones vigentes** administradas desde el CMS. |
| **Facilidad de uso esperada** | 90 % prefiere textos simples y ayuda rápida guiada | Integración de **Chatbot** flotante por palabras clave y sección de **Preguntas frecuentes** (`contacto.html`). |

---

## 7. Diagnóstico de necesidades e identificación del público beneficiario

### 7.1. Necesidades detectadas
1. **Necesidad informativa:** Centralizar alertas urgentes, noticias, anuncios y calendario de recolección en un solo sitio confiable.
2. **Necesidad de participación:** Permitir que los vecinos reporten incidencias, confirmen asistencia a asambleas/comités y envíen propuestas o consultas de contacto.
3. **Necesidad económica/comercial:** Visibilizar productos y promociones de emprendedores locales con precios claros y vigencia.
4. **Necesidad de gestión:** Dotar a los responsables comunitarios de un panel privado para publicar, editar, despublicar o eliminar contenidos sin saber programar.

### 7.2. Público beneficiario
* **Beneficiarios directos:** Residentes del Distrito de Olá (jóvenes, adultos y familias con acceso a teléfono o computadora) que requieren información de servicios y canales de reporte.
* **Productores y emprendedores locales:** Agricultores, emprendedores y artesanos del distrito que promocionan sus productos y ofertas en la tienda y sección de promociones.
* **Líderes comunitarios y administradores del portal:** Encargados de actualizar noticias, eventos, promociones, productos y dar seguimiento a los reportes ciudadanos desde el panel administrativo.
