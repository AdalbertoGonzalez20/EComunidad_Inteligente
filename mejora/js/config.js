/* config.js
 * Guarda la configuracion principal del portal y pequeñas herramientas
 * compartidas (dar formato a fechas, dinero, textos e identificadores).
 * Se carga primero para que todas las paginas puedan usarla sin servidor. */

window.CI = window.CI || {};

CI.config = {
  nombreApp: "Comunidad Inteligente",

  // Credenciales de acceso al panel administrativo (cambiar si se desea antes de sustentar).
  adminUsuario: "admin",
  adminClave: "admin123",

  minimoClave: 6,          // Cantidad minima de letras o numeros para la clave de vecino.
  duracionSlider: 4500,    // Tiempo en milisegundos entre cada imagen del carrusel.
  duracionAviso: 3200,     // Tiempo que permanece visible un aviso flotante.
  versionDatos: "mejora_v3", // Sirve para actualizar datos viejos guardados de versiones anteriores.

  // Nombres con los que se guarda cada grupo de datos en el navegador (LocalStorage).
  claves: {
    publicaciones: "ci_publicaciones",
    productos: "ci_productos",
    reportes: "ci_reportes",
    favoritos: "ci_favoritos",
    asistencia: "ci_asistencia",
    propuestas: "ci_propuestas",
    contactos: "ci_contactos",
    carrito: "ci_carrito",
    recordatorio: "ci_recordatorio_recoleccion",
    mejorTiempo: "ci_mejor_tiempo_juego",
    sesion: "ci_sesion",
    perfilPersonal: "ci_perfil_personal",
    adminSesion: "ci_admin_sesion",
    bienvenidaVista: "ci_bienvenida_vista",
    version: "ci_version_datos"
  }
};

CI.paginas = {};

/* Herramientas reutilizables para todas las pantallas */
CI.utiles = (function () {
  const nombresMeses = [
    "enero", "febrero", "marzo", "abril", "mayo", "junio",
    "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
  ];

  // Protege textos ingresados por usuarios para mostrarlos de forma segura en pantalla.
  function escapar(texto) {
    return String(texto === null || texto === undefined ? "" : texto)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Convierte una fecha "2026-12-10" en un texto legible como "10 de diciembre de 2026".
  function formatearFecha(fechaIso) {
    if (!fechaIso) return "";
    const partes = String(fechaIso).split("-");
    if (partes.length !== 3) return fechaIso;
    const mes = nombresMeses[Number(partes[1]) - 1] || "";
    return Number(partes[2]) + " de " + mes + " de " + partes[0];
  }

  // Devuelve la fecha actual en formato Año-Mes-Día.
  function fechaHoy() {
    const ahora = new Date();
    const mes = String(ahora.getMonth() + 1).padStart(2, "0");
    const dia = String(ahora.getDate()).padStart(2, "0");
    return ahora.getFullYear() + "-" + mes + "-" + dia;
  }

  // Formatea un número como precio en balboas/dólares (ejemplo: "$12.50").
  function dinero(valor) {
    return "$" + Number(valor || 0).toFixed(2);
  }

  // Genera un código único para identificar cada nuevo producto, noticia o reporte.
  function nuevoId(prefijo) {
    return prefijo + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  // Recorta un texto largo y le añade puntos suspensivos para las tarjetas de resumen.
  function resumir(texto, largo) {
    const limpio = String(texto || "");
    return limpio.length > largo ? limpio.slice(0, largo).trim() + "…" : limpio;
  }

  // Indica el nombre del archivo HTML que está abierto en este momento.
  function paginaActual() {
    const ruta = window.location.pathname.split("/").pop();
    return ruta || "index.html";
  }

  // Devuelve el nombre del mes con la primera letra en mayúscula.
  function nombreMes(indice) {
    const nombre = nombresMeses[indice] || "";
    return nombre.charAt(0).toUpperCase() + nombre.slice(1);
  }

  return {
    escapar,
    formatearFecha,
    fechaHoy,
    dinero,
    nuevoId,
    resumir,
    paginaActual,
    nombreMes
  };
})();
