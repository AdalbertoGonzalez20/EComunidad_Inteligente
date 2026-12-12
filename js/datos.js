/* datos.js
 * Yo guardo aquí los datos de ejemplo que salen del diseño de Figma.
 * Cuando algo no aparece en el diseño, lo dejo marcado con "[Completar]"
 * para no inventar información. Estos datos se copian a LocalStorage
 * la primera vez, y después se editan desde el panel de administración. */

window.CI = window.CI || {};

CI.datos = {
  usuario: { nombre: "Gabriel" },
  perfil: {
    nombre: "Alejandro García",
    correo: "alejandro.garcia@comunidad.gob.mx",
    iniciales: "AG"
  },

  bienvenida: "Accede a noticias locales y reportes comunitarios en un solo lugar. Su voz es el motor de nuestro progreso.",
  eslogan: "Conectamos vecinos y servicios municipales para construir juntos una ciudad más eficiente, transparente y participativa.",
  alertaComunitaria: "Reparación de tuberías en la calle principal programada para hoy a las 14:00h.",

  recoleccion: {
    resumen: "Hoy, entre 20:00 - 22:00h",      // Texto de la pantalla Inicio.
    tipo: "Residuo Orgánico",
    cuandoDetalle: "Mañana, 08:30 AM",          // Texto de la pantalla Recolección.
    zona: "Zona A-4 · Calle Los Fresnos y Av. Principal",
    tipos: "Orgánico e Inorgánico No Reciclable",
    recordatorio: "Recuerde sacar la bolsa 15 minutos antes."
  },
  categoriasPublicacion: ["Comunidad", "Medio ambiente", "Infraestructura", "Servicios"],
  categoriasReporte: ["Recolección de basura", "Avisos de agua", "Mantenimiento de luminarias", "Infraestructura", "Otro"],
  etiquetasTipo: { noticia: "Noticia", promocion: "Promoción", evento: "Evento", anuncio: "Anuncio" },
  etiquetasEstado: { publicado: "Publicado", borrador: "Borrador", inactivo: "Inactivo" },
  estadosReporte: ["Recibido", "En proceso", "Resuelto"],
  comites: [
    { id: "comite-1", etiqueta: "SEGURIDAD", titulo: "Comité de Vigilancia", tipo: "Vecinal", fecha: "Miércoles, 28 de Agosto", hora: "07:00 PM", lugar: "Plaza Central (Al aire libre)" },
    { id: "comite-2", etiqueta: "SEGURIDAD", titulo: "Comité de Vigilancia", tipo: "Vecinal", fecha: "Miércoles, 28 de Agosto", hora: "07:00 PM", lugar: "Plaza Central (Al aire libre)" }
  ],
  // Los títulos son de ejemplo porque el diseño no muestra texto en los pines.
  pinesMapa: [
    { id: "pin-1", tipo: "urgente", titulo: "Incidencia de ejemplo (urgente)", x: 47, y: 30 },
    { id: "pin-2", tipo: "cortes", titulo: "Incidencia de ejemplo (cortes)", x: 65, y: 40 },
    { id: "pin-3", tipo: "mantenimiento", titulo: "Incidencia de ejemplo (mantenimiento)", x: 27, y: 55 }
  ],
  leyendaMapa: [
    { id: "urgente", texto: "Urgente" },
    { id: "cortes", texto: "Cortes" },
    { id: "mantenimiento", texto: "Mantenimiento" },
    { id: "todos", texto: "Todos" }
  ],
  publicacionesIniciales: [
    {
      id: "pub-1", titulo: "Inauguración del Nuevo Espacio Verde Inteligente", tipo: "noticia",
      categoria: "Medio ambiente",
      descripcion: "Hoy celebramos la apertura oficial del Parque Central, equipado con sensores de humedad para riego eficiente e...",
      imagen: "", fechaPublicacion: "2024-05-15", fechaVigencia: "", estado: "publicado", destacado: true, etiqueta: ""
    },
    {
      id: "pub-2", titulo: "Mantenimiento de luminarias", tipo: "noticia",
      categoria: "Infraestructura",
      descripcion: "Se realizarán trabajos preventivos en el alumbrado...",
      imagen: "", fechaPublicacion: "2024-05-12", fechaVigencia: "", estado: "publicado", destacado: false, etiqueta: ""
    },
    {
      id: "pub-3", titulo: "Feria de Productores Locales", tipo: "noticia",
      categoria: "Comunidad",
      descripcion: "Regresa la feria artesanal a la plaza principal este sábado...",
      imagen: "", fechaPublicacion: "2024-05-08", fechaVigencia: "", estado: "publicado", destacado: false, etiqueta: ""
    },
    {
      id: "pub-4", titulo: "Campaña de reciclaje intensiva", tipo: "anuncio",
      categoria: "Medio ambiente",
      descripcion: "Únete a tus vecinos para limpiar el...",
      imagen: "", fechaPublicacion: "2024-05-14", fechaVigencia: "", estado: "publicado", destacado: false, etiqueta: ""
    },
    {
      id: "pub-5", titulo: "Inauguración del nuevo parque central", tipo: "evento",
      categoria: "Comunidad",
      descripcion: "El evento será este sábado a las 10:00...",
      imagen: "", fechaPublicacion: "2024-05-13", fechaVigencia: "", estado: "publicado", destacado: false, etiqueta: "",
      fechaHora: "Sábado · 10:00 AM", lugar: "[Completar lugar]"
    },
    {
      id: "pub-6", titulo: "Asamblea General Anual 2026", tipo: "evento",
      categoria: "Comunidad",
      descripcion: "Mantente informado y participa en las decisiones de tu comunidad.",
      imagen: "", fechaPublicacion: "", fechaVigencia: "", estado: "publicado", destacado: false, etiqueta: "IMPORTANTE",
      fechaHora: "Sábado, 24 de agosto · 10:00 AM - 12:30 PM", lugar: "Salón de Usos Múltiples, Bloque A"
    }
  ],
  productosIniciales: [
    { id: "prod-1", nombre: "Producto de ejemplo 1", descripcion: "Descripción de ejemplo. Edítela desde el panel de administración.", precio: 10, imagen: "" },
    { id: "prod-2", nombre: "Producto de ejemplo 2", descripcion: "Descripción de ejemplo. Edítela desde el panel de administración.", precio: 15, imagen: "" },
    { id: "prod-3", nombre: "Producto de ejemplo 3", descripcion: "Descripción de ejemplo. Edítela desde el panel de administración.", precio: 20, imagen: "" }
  ],
  faq: [
    { pregunta: "¿Cómo reporto una incidencia?", respuesta: "Abre la pestaña Reporte, elige una categoría, describe el problema y envía el reporte. Puedes usar tu ubicación GPS." },
    { pregunta: "¿Dónde veo el horario de recolección?", respuesta: "En la pantalla Inicio o en Servicios, en la tarjeta Recolección de basura." },
    { pregunta: "¿Cómo confirmo mi asistencia a una reunión?", respuesta: "En la pestaña Reuniones pulsa Confirmar asistencia en la reunión que te interese." },
    { pregunta: "¿Puedo proponer un tema para una reunión?", respuesta: "Sí. En Reuniones pulsa Proponer reunión y envía tu propuesta a administración." },
    { pregunta: "¿Puedo guardar noticias para después?", respuesta: "Sí. En Novedades marca la estrella de una noticia para guardarla como favorita." }
  ],
  respuestasRapidas: ["Recolección", "Reportar", "Reuniones", "Tienda"],
  respuestaPorDefecto: "No encontré una respuesta exacta. Prueba con palabras como basura, reporte, reunión, noticias, mapa, tienda o contacto.",
  chatbot: [
    { palabras: ["hola", "buenas", "saludos"], respuesta: "¡Hola! Puedo orientarte sobre recolección, reportes, reuniones, novedades, tienda, juego y contacto.", enlace: "", etiqueta: "" },
    { palabras: ["basura", "recoleccion", "residuo", "reciclaje"], respuesta: "Consulta el horario y el estado de la recolección de basura en tu sector.", enlace: "recoleccion.html", etiqueta: "Ver recolección" },
    { palabras: ["reporte", "reportar", "incidencia", "problema"], respuesta: "Para reportar una incidencia, elige una categoría, describe el problema y envía el reporte. Puedes agregar tu ubicación GPS.", enlace: "reporte.html", etiqueta: "Nuevo reporte" },
    { palabras: ["reunion", "reuniones", "asamblea", "comite"], respuesta: "En Reuniones puedes confirmar tu asistencia o proponer un tema a administración.", enlace: "reuniones.html", etiqueta: "Ver reuniones" },
    { palabras: ["noticia", "novedad", "anuncio", "evento", "promocion"], respuesta: "En Novedades encuentras noticias, anuncios y eventos publicados. Puedes buscarlos, filtrarlos y guardarlos como favoritos.", enlace: "novedades.html", etiqueta: "Ver novedades" },
    { palabras: ["agua", "tuberia", "suministro"], respuesta: "Los avisos de agua aparecen en el Panel de Servicios.", enlace: "servicios.html", etiqueta: "Ver servicios" },
    { palabras: ["mapa", "ubicacion"], respuesta: "El Mapa de Reportes muestra las incidencias por color: urgente, cortes y mantenimiento.", enlace: "mapa.html", etiqueta: "Abrir mapa" },
    { palabras: ["tienda", "compra", "producto", "carrito", "paquete"], respuesta: "En la tienda puedes agregar productos al carrito, cambiar cantidades y confirmar una compra simulada.", enlace: "tienda.html", etiqueta: "Ir a la tienda" },
    { palabras: ["juego", "jugar", "educativo"], respuesta: "El juego educativo tiene instrucciones, registro de tiempo y botón para reiniciar.", enlace: "juego.html", etiqueta: "Jugar" },
    { palabras: ["contacto", "correo", "telefono", "ayuda", "soporte"], respuesta: "Puedes escribirnos desde el formulario de Contacto y revisar las preguntas frecuentes.", enlace: "contacto.html", etiqueta: "Ir a contacto" },
    { palabras: ["administrador", "admin"], respuesta: "El panel de administración es solo para el administrador y pide usuario y contraseña.", enlace: "admin/index.html", etiqueta: "Acceso administrador" }
  ]
};
