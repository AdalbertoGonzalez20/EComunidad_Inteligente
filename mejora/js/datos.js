/* datos.js
 * Contiene la informacion inicial del Distrito de Ola (Cocle) con la que arranca
 * el portal la primera vez que se abre. Despues, el administrador puede crear,
 * editar o eliminar publicaciones y productos desde el panel administrativo. */

window.CI = window.CI || {};

CI.datos = {
  usuario: { nombre: "Vecino(a) de Olá" },
  perfil: {
    nombre: "Alejandro García",
    correo: "alejandro.garcia@ola-cocle.gob.pa",
    iniciales: "AG"
  },

  bienvenida: "Bienvenido al portal ciudadano del Distrito de Olá. Aquí encontrarás noticias, horarios de recolección, reportes comunitarios y productos de emprendedores locales.",
  eslogan: "Conectamos a los vecinos y servicios del Distrito de Olá para construir juntos una comunidad más participativa.",
  alertaComunitaria: "Mantenimiento preventivo en la red de agua del sector centro programado para mañana de 08:00 a 11:00 AM.",

  recoleccion: {
    resumen: "Hoy, entre 06:00 PM - 08:00 PM",
    tipo: "Residuo Orgánico y General",
    cuandoDetalle: "Mañana, 07:30 AM",
    zona: "Sector Centro · Calle Principal de Olá y Parque Central",
    tipos: "Orgánico y Residuos Domésticos Separados",
    recordatorio: "Recuerde sacar sus bolsas bien cerradas 15 minutos antes del paso del camión."
  },

  categoriasPublicacion: ["Comunidad", "Medio ambiente", "Infraestructura", "Servicios", "Emprendimiento"],
  categoriasReporte: ["Recolección de basura", "Avisos de agua", "Mantenimiento de luminarias", "Infraestructura", "Otro"],
  etiquetasTipo: { noticia: "Noticia", promocion: "Promoción", evento: "Evento", anuncio: "Anuncio" },
  etiquetasEstado: { publicado: "Publicado", borrador: "Borrador", inactivo: "Inactivo" },
  estadosReporte: ["Recibido", "En proceso", "Resuelto"],

  comites: [
    {
      id: "comite-1",
      etiqueta: "SEGURIDAD",
      titulo: "Comité de Vigilancia Vecinal",
      tipo: "Participación ciudadana",
      fecha: "Miércoles, 16 de diciembre",
      hora: "06:30 PM",
      lugar: "Casa Comunal de Olá"
    },
    {
      id: "comite-2",
      etiqueta: "AMBIENTE",
      titulo: "Comité de Ornato y Reciclaje",
      tipo: "Gestión ambiental",
      fecha: "Viernes, 18 de diciembre",
      hora: "04:00 PM",
      lugar: "Parque Central de Olá"
    }
  ],

  pinesMapa: [
    { id: "pin-1", tipo: "urgente", titulo: "Fuga de agua en Calle Principal de Olá", x: 47, y: 30 },
    { id: "pin-2", tipo: "cortes", titulo: "Corte programado de agua en Sector Norte", x: 65, y: 42 },
    { id: "pin-3", tipo: "mantenimiento", titulo: "Revisión de luminarias cerca del Parque Central", x: 27, y: 55 },
    { id: "pin-4", tipo: "mantenimiento", titulo: "Limpieza de cuneta en camino hacia El Copé", x: 74, y: 66 },
    { id: "pin-5", tipo: "urgente", titulo: "Luminaria apagada frente a la Cancha Comunal", x: 38, y: 72 }
  ],

  leyendaMapa: [
    { id: "urgente", texto: "Urgente" },
    { id: "cortes", texto: "Cortes" },
    { id: "mantenimiento", texto: "Mantenimiento" },
    { id: "todos", texto: "Todos" }
  ],

  // Publicaciones iniciales que se cargan al sistema CMS la primera vez.
  publicacionesIniciales: [
    {
      id: "pub-1",
      titulo: "Renovación del Parque Central con Iluminación Solar",
      tipo: "noticia",
      categoria: "Medio ambiente",
      descripcion: "Se inauguraron nuevas áreas verdes y luminarias solares en el Parque Central de Olá para el disfrute seguro de las familias.",
      imagen: "imagenes/parque-verde.jpg",
      fechaPublicacion: "2026-12-08",
      fechaVigencia: "",
      estado: "publicado",
      destacado: true,
      etiqueta: ""
    },
    {
      id: "pub-2",
      titulo: "Feria de Productores y Artesanos de Olá",
      tipo: "noticia",
      categoria: "Emprendimiento",
      descripcion: "Productores locales de café, cítricos, hortalizas y artesanías coclesanas estarán este fin de semana en la plaza del distrito.",
      imagen: "imagenes/feria-productores.jpg",
      fechaPublicacion: "2026-12-10",
      fechaVigencia: "",
      estado: "publicado",
      destacado: true,
      etiqueta: ""
    },
    {
      id: "pub-3",
      titulo: "Mantenimiento de luminarias LED en vías principales",
      tipo: "noticia",
      categoria: "Infraestructura",
      descripcion: "Cuadrillas comunitarias completaron el reemplazo de lámparas LED en el acceso principal y alrededores de la escuela.",
      imagen: "imagenes/luminarias.svg",
      fechaPublicacion: "2026-12-05",
      fechaVigencia: "",
      estado: "publicado",
      destacado: true,
      etiqueta: ""
    },
    {
      id: "pub-4",
      titulo: "Campaña de separación de residuos y reciclaje",
      tipo: "anuncio",
      categoria: "Medio ambiente",
      descripcion: "Participa separando plástico, cartón y materia orgánica en los puntos limpios habilitados cada sábado.",
      imagen: "imagenes/reciclaje-kit.svg",
      fechaPublicacion: "2026-12-09",
      fechaVigencia: "",
      estado: "publicado",
      destacado: false,
      etiqueta: ""
    },
    {
      id: "pub-5",
      titulo: "Descuento en Canasta Agrícola de Olá",
      tipo: "promocion",
      categoria: "Emprendimiento",
      descripcion: "Llévate la canasta con vegetales frescos, café molido y naranjas dulces de productores locales con precio especial.",
      imagen: "imagenes/canasta-agricola.svg",
      fechaPublicacion: "2026-12-11",
      fechaVigencia: "2026-12-31",
      estado: "publicado",
      destacado: false,
      precioRegular: 22.00,
      precioPromocional: 16.50,
      asociadoA: "Canasta de Productores de Olá",
      etiqueta: "OFERTA"
    },
    {
      id: "pub-6",
      titulo: "Oferta en Kit de Reciclaje para el Hogar",
      tipo: "promocion",
      categoria: "Medio ambiente",
      descripcion: "Promoción comunitaria en el set de clasificación de residuos y compostaje doméstico para familias del distrito.",
      imagen: "imagenes/reciclaje-kit.svg",
      fechaPublicacion: "2026-12-10",
      fechaVigencia: "2026-12-28",
      estado: "publicado",
      destacado: false,
      precioRegular: 18.00,
      precioPromocional: 13.50,
      asociadoA: "Kit de Reciclaje Doméstico",
      etiqueta: "OFERTA"
    },
    {
      id: "pub-7",
      titulo: "Asamblea Comunitaria de Cierre de Año 2026",
      tipo: "evento",
      categoria: "Comunidad",
      descripcion: "Rendición de cuentas sobre mejoras viales, recolección de desechos y proyectos comunitarios para el próximo año.",
      imagen: "imagenes/asamblea-comunal.svg",
      fechaPublicacion: "2026-12-11",
      fechaVigencia: "2026-12-20",
      estado: "publicado",
      destacado: false,
      etiqueta: "IMPORTANTE",
      fechaHora: "Domingo, 20 de diciembre · 10:00 AM - 12:00 PM",
      lugar: "Salón Comunal del Distrito de Olá"
    },
    {
      id: "pub-8",
      titulo: "Jornada de Siembra y Limpieza en el Parque",
      tipo: "evento",
      categoria: "Medio ambiente",
      descripcion: "Actividad abierta de extensión y voluntariado para plantar árboles ornamentales y embellecer los alrededores.",
      imagen: "imagenes/parque-verde.jpg",
      fechaPublicacion: "2026-12-12",
      fechaVigencia: "2026-12-22",
      estado: "publicado",
      destacado: false,
      etiqueta: "",
      fechaHora: "Martes, 22 de diciembre · 08:30 AM",
      lugar: "Parque Central de Olá"
    }
  ],

  // Productos y paquetes locales disponibles en la tienda comunitaria.
  productosIniciales: [
    {
      id: "prod-1",
      nombre: "Canasta de Productores de Olá",
      descripcion: "Incluye café artesanal de altura, naranjas frescas, plátanos y hortalizas cosechadas en el distrito.",
      precio: 18.00,
      imagen: "imagenes/canasta-agricola.svg"
    },
    {
      id: "prod-2",
      nombre: "Kit de Reciclaje Doméstico",
      descripcion: "Juego de 3 contenedores codificados por color más recipiente compostero para separar residuos en casa.",
      precio: 15.00,
      imagen: "imagenes/reciclaje-kit.svg"
    },
    {
      id: "prod-3",
      nombre: "Saco de Abono Orgánico Comunitario",
      descripcion: "Compost natural de 10 kg elaborado con residuos vegetales procesados por la iniciativa ambiental local.",
      precio: 8.50,
      imagen: "imagenes/abono-organico.svg"
    },
    {
      id: "prod-4",
      nombre: "Café Molido Artesanal de Olá (500 g)",
      descripcion: "Grano tostado medio cultivado por familias productoras de las tierras altas de Olá, aroma intenso.",
      precio: 7.50,
      imagen: "imagenes/cafe-ola.svg"
    },
    {
      id: "prod-5",
      nombre: "Malla de Naranjas y Cítricos de Olá (3 kg)",
      descripcion: "Naranjas dulces y limones recién cosechados en fincas familiares del distrito, sin ceras ni químicos.",
      precio: 6.00,
      imagen: "imagenes/citricos-ola.svg"
    },
    {
      id: "prod-6",
      nombre: "Paquete de Semillas para Huerto Casero",
      descripcion: "Incluye semillas certificadas de tomate, pimentón, cilantro y lechuga con guía básica de siembra.",
      precio: 5.50,
      imagen: "imagenes/semillas-huerto.svg"
    }
  ],

  // Reportes iniciales para que el panel administrativo y el mapa muestren historial desde el inicio.
  reportesIniciales: [
    {
      id: "rep-inicial-1",
      categoria: "Avisos de agua",
      descripcion: "Baja presión en la tubería de entrada hacia el sector centro durante la mañana.",
      coordenadas: { latitud: "8.41912", longitud: "-80.65140" },
      nombreFoto: "",
      fecha: "2026-12-10",
      estado: "En proceso"
    },
    {
      id: "rep-inicial-2",
      categoria: "Mantenimiento de luminarias",
      descripcion: "Luminaria intermitente frente a la cancha comunal del distrito.",
      coordenadas: { latitud: "8.42045", longitud: "-80.64980" },
      nombreFoto: "",
      fecha: "2026-12-11",
      estado: "Recibido"
    },
    {
      id: "rep-inicial-3",
      categoria: "Recolección de basura",
      descripcion: "Solicitud de recolección adicional por poda de ramas en el parque infantil.",
      coordenadas: { latitud: "8.41820", longitud: "-80.65210" },
      nombreFoto: "",
      fecha: "2026-12-12",
      estado: "Resuelto"
    }
  ],

  // Mensajes iniciales de contacto y propuestas de reunion para el panel administrativo.
  contactosIniciales: [
    {
      id: "con-inicial-1",
      nombre: "Marta González",
      correo: "marta.gonzalez@correo.pa",
      telefono: "6412-8834",
      asunto: "Consulta sobre feria artesanal",
      mensaje: "Buenas tardes, deseo reservar un espacio para vender sombreros pintados y dulces típicos este fin de semana.",
      fecha: "2026-12-10"
    },
    {
      id: "con-inicial-2",
      nombre: "Luis Hernández",
      correo: "luis.hernandez@correo.pa",
      telefono: "6790-1125",
      asunto: "Horario de recolección en El Palmar",
      mensaje: "Agradecemos confirmar si el camión pasará el miércoles en horario matutino por la vía principal.",
      fecha: "2026-12-11"
    }
  ],

  propuestasIniciales: [
    {
      id: "prop-inicial-1",
      tema: "Jornada de limpieza de quebradas y áreas verdes",
      fechaSugerida: "2026-12-19",
      descripcion: "Organizar grupos vecinales por sector con apoyo de sacos reciclables y transporte comunitario.",
      fecha: "2026-12-10"
    },
    {
      id: "prop-inicial-2",
      tema: "Capacitación de ventas digitales para emprendedores",
      fechaSugerida: "2026-12-23",
      descripcion: "Taller práctico para publicar productos y promociones locales en la tienda de la comunidad.",
      fecha: "2026-12-11"
    }
  ],

  guiaResiduos: [
    { categoria: "Orgánicos (Bolsa verde)", detalle: "Restos de frutas, verduras, cáscaras, hojas secas y borra de café. Ideales para compostaje." },
    { categoria: "Reciclables (Bolsa azul o blanca)", detalle: "Botellas plásticas limpias, cartón seco, papel, latas de aluminio y envases de vidrio." },
    { categoria: "Ordinarios no reciclables (Bolsa negra)", detalle: "Residuos sanitarios, empaques sucios y desechos que no pueden reciclarse." }
  ],

  notificaciones: [
    { titulo: "Recolección hoy", detalle: "Camión recolector en Sector Centro entre 06:00 PM y 08:00 PM." },
    { titulo: "Mantenimiento de agua", detalle: "Revisión preventiva programada mañana de 08:00 a 11:00 AM." },
    { titulo: "Nueva promoción disponible", detalle: "Canasta Agrícola de Olá con descuento hasta fin de mes en Novedades." }
  ],

  faq: [
    { pregunta: "¿Cómo reporto una incidencia?", respuesta: "Abre la sección Reportes, elige una categoría, describe el problema y presiona Enviar. Si lo deseas, el portal adjunta tu ubicación GPS." },
    { pregunta: "¿Dónde veo el horario de recolección?", respuesta: "En la pantalla Inicio o en Servicios, dentro de la tarjeta Recolección de basura." },
    { pregunta: "¿Cómo confirmo mi asistencia a una reunión?", respuesta: "En la sección Reuniones pulsa el botón Confirmar asistencia en el evento o comité que te interese." },
    { pregunta: "¿Puedo proponer un tema para una reunión?", respuesta: "Sí. En Reuniones pulsa Proponer reunión y envía tu sugerencia a la administración." },
    { pregunta: "¿Puedo guardar noticias o promociones para después?", respuesta: "Sí. En Novedades marca la estrella (☆) en cualquier publicación para guardarla en tus favoritos." }
  ],

  respuestasRapidas: ["Recolección", "Reportar", "Reuniones", "Tienda"],
  respuestaPorDefecto: "No encontré una respuesta exacta para eso. Prueba escribiendo palabras como: basura, reporte, reunión, noticias, mapa, tienda, juego o contacto.",

  chatbot: [
    { palabras: ["hola", "buenas", "saludos"], respuesta: "¡Hola! Soy el asistente de Comunidad Inteligente del Distrito de Olá. Puedo orientarte sobre recolección, reportes, reuniones, novedades, tienda, juego y contacto.", enlace: "", etiqueta: "" },
    { palabras: ["basura", "recoleccion", "residuo", "reciclaje"], respuesta: "Puedes consultar el horario del camión y activar un recordatorio en la pantalla de Recolección.", enlace: "recoleccion.html", etiqueta: "Ver recolección" },
    { palabras: ["reporte", "reportar", "incidencia", "problema", "luz", "luminaria"], respuesta: "Para reportar una incidencia, elige el tipo de problema, descríbelo y envíalo con tu ubicación GPS o foto.", enlace: "reporte.html", etiqueta: "Nuevo reporte" },
    { palabras: ["reunion", "reuniones", "asamblea", "comite"], respuesta: "En Reuniones puedes confirmar tu asistencia a asambleas y comités o proponer nuevos temas.", enlace: "reuniones.html", etiqueta: "Ver reuniones" },
    { palabras: ["noticia", "novedad", "anuncio", "evento", "promocion", "oferta"], respuesta: "En Novedades encuentras noticias, promociones vigentes y eventos publicados. También puedes buscar y filtrar.", enlace: "novedades.html", etiqueta: "Ver novedades" },
    { palabras: ["agua", "tuberia", "suministro"], respuesta: "Los avisos sobre mantenimiento de agua se muestran en Inicio y en el Panel de Servicios.", enlace: "servicios.html", etiqueta: "Ver servicios" },
    { palabras: ["mapa", "ubicacion"], respuesta: "El Mapa de Reportes muestra las incidencias clasificadas por color y te permite filtrarlas.", enlace: "mapa.html", etiqueta: "Abrir mapa" },
    { palabras: ["tienda", "compra", "producto", "carrito", "paquete"], respuesta: "En la tienda puedes explorar paquetes de productores locales, sumarlos al carrito y simular tu compra.", enlace: "tienda.html", etiqueta: "Ir a la tienda" },
    { palabras: ["juego", "jugar", "educativo"], respuesta: "Diviértete con el juego de memoria comunitario: incluye instrucciones, contador de tiempo y botón para reiniciar.", enlace: "juego.html", etiqueta: "Jugar" },
    { palabras: ["contacto", "correo", "telefono", "ayuda", "soporte"], respuesta: "Puedes enviarnos un mensaje desde Contacto o consultar las preguntas frecuentes.", enlace: "contacto.html", etiqueta: "Ir a contacto" },
    { palabras: ["nosotros", "equipo", "mision", "vision"], respuesta: "Conoce la misión, visión, objetivos y equipo detrás del portal en Sobre nosotros.", enlace: "nosotros.html", etiqueta: "Ver Sobre nosotros" },
    { palabras: ["administrador", "admin", "panel", "cms"], respuesta: "El panel administrativo es exclusivo para administradores con usuario y contraseña.", enlace: "admin/index.html", etiqueta: "Acceso administrador" }
  ]
};
