# Fase 1: Investigación y Diagnóstico del Entorno

**Universidad Tecnológica de Panamá**  
**Facultad de Ingeniería de Sistemas Computacionales**  
**Asignatura:** Desarrollo de Software V — **Grupo:** 6LS121  
**Facilitadora:** Celisbeth Martínez  
**Proyecto:** Comunidad Inteligente · Distrito de Olá (Coclé)  
**Integrantes:** Gabriel Quesada · Adalberto González  

---

## 1. Selección del área temática
El proyecto responde a la necesidad de información comunitaria, participación ciudadana, servicios municipales y promoción de emprendedores y productores locales en el **Distrito de Olá, provincia de Coclé**. Da continuidad funcional al estudio previo de investigación estudiantil *"Propuesta de diseño de un Sistema Comunitario Digital"* (JIC-Nacional 2026), integrando herramientas de gestión de contenidos (CMS), comercio local (tienda con carrito de compras), educación ambiental/cívica (juego interactivo) y atención ciudadana (chatbot y reportes con geolocalización).

---

## 2. Planteamiento del problema
En las comunidades del Distrito de Olá, provincia de Coclé, la comunicación entre los municipios, líderes comunitarios y ciudadanos se realiza principalmente mediante redes sociales informales (como Facebook), cadenas de mensajería (WhatsApp) y avisos físicos. Aunque estos medios permiten compartir comunicados, presentan limitaciones importantes de rapidez, organización, centralización y alcance, lo que provoca que parte de la población no reciba oportunamente información sobre reuniones comunitarias, actividades locales, horarios de recolección de basura y cortes o mantenimientos de servicios públicos.

De manera paralela, no existe un canal digital unificado donde los residentes puedan reportar incidencias cotidianas (luminarias dañadas, fugas de agua o acumulación de residuos) indicando ubicación precisa y fotografía, ni una vitrina digital comunitaria para que pequeños productores agrícolas y emprendedores del distrito divulguen sus productos y promociones vigentes sin depender de publicaciones efímeras.

---

## 3. Justificación
El desarrollo de **Comunidad Inteligente** se justifica porque atiende una necesidad real de comunicación, organización vecinal e impulso económico local mediante tecnologías web estándar (HTML5, CSS3 y JavaScript) accesibles desde cualquier teléfono inteligente o computadora sin requerir instalaciones complejas ni servidores costosos.

Desde el punto de vista de investigación y extensión universitaria, la plataforma materializa la recomendación de trabajo futuro de la investigación previa de los autores (JIC 2026), pasando de un prototipo visual no funcional a una plataforma web funcional. Con ello fortalece la participación ciudadana, facilita la confirmación de asistencia a asambleas y comités, promueve la educación ambiental mediante un juego interactivo y dota a los administradores comunitarios de un CMS intuitivo para mantener noticias, promociones y eventos actualizados.

---

## 4. Objetivos

### 4.1. Objetivo general
Investigar, diseñar y desarrollar una plataforma web interactiva denominada **Comunidad Inteligente** mediante HTML5, CSS3 y JavaScript, orientada a centralizar la información comunitaria, los reportes ciudadanos, la educación cívico-ambiental y la promoción de productos locales en el Distrito de Olá, provincia de Coclé, como iniciativa de investigación aplicada y extensión universitaria.

### 4.2. Objetivos específicos
1. Diagnosticar las necesidades de información, canales de comunicación actuales y adopción tecnológica de potenciales usuarios mediante encuestas digitales estructuradas y revisión de antecedentes.
2. Diseñar una arquitectura web responsiva (móvil y escritorio) evolucionando los prototipos previos de Figma hacia estándares HTML5, CSS3 (Flexbox, CSS Grid y Box Model) y JavaScript.
3. Implementar módulos interactivos para el ciudadano: carrusel dinámico, buscador, filtros por tipo y categoría, favoritos, formulario de contacto, reportes con GPS, tienda con carrito de compras simulado, juego educativo de memoria y chatbot por palabras clave.
4. Desarrollar un panel de administración protegido con inicio de sesión y un Sistema de Gestión de Contenidos (CMS) con persistencia en `localStorage` para administrar noticias, promociones, eventos, productos y reportes.
5. Validar la usabilidad de la plataforma mediante pruebas funcionales y con usuarios piloto, documentando la actividad de extensión universitaria.

---

## 5. Marco referencial preliminar y antecedentes
Durante la revisión documental no se identificaron plataformas desarrolladas en la República de Panamá que integraran en un solo entorno comunitario noticias locales, reuniones vecinales, horarios de recolección de basura, reportes ciudadanos, catálogo de emprendedores y gestión de contenidos para distritos como Olá. A nivel internacional destacan antecedentes clave que sirvieron de base conceptual:

* **Open311 / 311 Mobile App (Estados Unidos):** Plataforma utilizada en diversas ciudades para canalizar reportes ciudadanos sobre alumbrado público, recolección de basura e infraestructura municipal con seguimiento de solicitudes (Open311, 2026).
* **FixMyStreet (Reino Unido, mySociety):** Herramienta digital enfocada en reportar problemas comunitarios mediante geolocalización y mapas interactivos, conectando directamente a vecinos con responsables de atención (mySociety, 2026).
* **SeeClickFix (Estados Unidos, CivicPlus):** Solución adoptada en municipios para gestionar solicitudes ciudadanas, enviar notificaciones y difundir comunicados oficiales comunitarios (CivicPlus, 2026).
* **Ciudades Inteligentes y Gobierno Digital:** Enfoques que destacan el uso de tecnologías web y móviles para fortalecer la participación ciudadana, mejorar la transparencia y optimizar servicios públicos.

---

## 6. Metodología de diagnóstico e instrumentos aplicados
Se aplicó un estudio descriptivo y aplicado apoyado en **encuestas digitales en Google Forms**, análisis de datos en **Microsoft Excel**, diseño inicial de pantallas en **Figma** y consulta documental.

* **Variables analizadas:** *Variable independiente:* uso de la plataforma digital comunitaria. *Variables dependientes:* acceso a la información municipal, participación ciudadana, comunicación entre autoridades y ciudadanos, y conocimiento de actividades y servicios comunitarios.

### Resultados reales de la encuesta diagnóstica (Google Forms, `N = 28` participantes)

#### 6.1. Características de los participantes (rangos de edad)
| Rango de edad | Cantidad | Porcentaje |
| :--- | :---: | :---: |
| 15 a 20 años | 11 | 39 % |
| 21 a 30 años | 9 | 32 % |
| 31 a 50 años | 6 | 21 % |
| Más de 50 años | 2 | 7 % |
| **Total** | **28** | **100 %** |

#### 6.2. Uso de tecnología móvil y canales actuales
| Indicador evaluado | Resultado exacto (`N = 28`) | Implicación directa para el diseño |
| :--- | :---: | :--- |
| **¿Dispone de teléfono inteligente (smartphone)?** | **Sí: 24 (86 %)** · No: 4 (14 %) | Priorizar diseño *mobile-first* con menú hamburguesa y barra inferior, manteniendo adaptación completa para computadora (`>= 900px`). |
| **¿Utiliza aplicaciones móviles con frecuencia?** | **Sí: 23 (82 %)** · No: 5 (18 %) | Interfaz intuitiva con íconos reconocibles, accesos rápidos en Inicio y orientación guiada mediante chatbot. |
| **Medios actuales de comunicación** | **WhatsApp y Facebook** (canales predominantes) | Centralizar comunicados oficiales en un portal único con buscador, filtros y favoritos para evitar dispersión. |
| **Percepción sobre información municipal** | Llega de forma adecuada solo *en algunas ocasiones* | Crear tarjeta de **Próxima recolección**, alertas comunitarias destacadas, calendario mensual y notificaciones. |

---

## 7. Diagnóstico de necesidades e identificación del público beneficiario

### 7.1. Necesidades detectadas
1. **Necesidad informativa:** Superar la dispersión de WhatsApp y Facebook centralizando alertas, noticias, eventos y calendario de recolección en un sitio confiable.
2. **Necesidad de participación:** Permitir que los vecinos reporten incidencias con GPS y foto, confirmen asistencia a asambleas/comités y envíen propuestas o mensajes de contacto.
3. **Necesidad económica/comercial:** Visibilizar productos agrícolas (café, cítricos, hortalizas, abono orgánico) y promociones de emprendedores locales con precios claros y vigencia.
4. **Necesidad de gestión:** Dotar a administradores comunitarios de un panel privado con CMS para publicar, editar, despublicar o eliminar contenidos sin programar.

### 7.2. Público beneficiario
* **Ciudadanos y residentes del Distrito de Olá:** Jóvenes, adultos y familias (en su mayoría usuarios frecuentes de smartphones, 86 %) que requieren información oportuna de servicios y canales de reporte.
* **Productores y emprendedores locales:** Agricultores, comerciantes y artesanos del distrito que promocionan sus productos y ofertas en la tienda y módulo de promociones.
* **Administradores y líderes comunitarios:** Responsables de publicar comunicados, actualizar horarios o eventos y dar seguimiento a reportes y solicitudes vecinales.
