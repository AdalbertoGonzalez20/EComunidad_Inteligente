/* config.js
 * Yo guardo aquí la configuración general de la aplicación y las utilidades
 * que usan todas las páginas. Este archivo se carga primero.
 * Yo no uso módulos de ES (import/export) para que la página funcione
 * al abrirla con doble clic, sin servidor. */

window.CI = window.CI || {};
CI.config = {
  nombreApp: "Comunidad Inteligente",

  // Credenciales de demostración del administrador. Yo las cambiaría antes de entregar el proyecto.
  adminUsuario: "admin",
  adminClave: "admin123",

  minimoClave: 6,          // Longitud mínima de la contraseña en el inicio de sesión.
  duracionSlider: 4500,    // Milisegundos que tarda el carrusel en cambiar de diapositiva.
  duracionAviso: 3200,     // Milisegundos que se muestra un aviso en pantalla.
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
    adminSesion: "ci_admin_sesion",
    bienvenidaVista: "ci_bienvenida_vista"
  }
};
CI.paginas = {};
CI.utiles = (function () {
  const nombresMeses = [
    "enero", "febrero", "marzo", "abril", "mayo", "junio",
    "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
  ];
  function escapar(texto) {
    return String(texto === null || texto === undefined ? "" : texto)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  function formatearFecha(fechaIso) {
    if (!fechaIso) return "";
    const partes = String(fechaIso).split("-");
    if (partes.length !== 3) return fechaIso;
    const mes = nombresMeses[Number(partes[1]) - 1] || "";
    return Number(partes[2]) + " de " + mes + " de " + partes[0];
  }
  function fechaHoy() {
    const ahora = new Date();
    const mes = String(ahora.getMonth() + 1).padStart(2, "0");
    const dia = String(ahora.getDate()).padStart(2, "0");
    return ahora.getFullYear() + "-" + mes + "-" + dia;
  }
  function dinero(valor) {
    return "$" + Number(valor || 0).toFixed(2);
  }
  function nuevoId(prefijo) {
    return prefijo + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }
  function resumir(texto, largo) {
    const limpio = String(texto || "");
    return limpio.length > largo ? limpio.slice(0, largo).trim() + "…" : limpio;
  }
  function paginaActual() {
    const ruta = window.location.pathname.split("/").pop();
    return ruta || "index.html";
  }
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
