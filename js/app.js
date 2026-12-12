/* app.js
 * Yo soy el punto de entrada de toda la aplicación.
 * Cuando carga la página, preparo los datos, dibujo las partes comunes
 * y luego ejecuto solo el código de la pantalla que se está mostrando. */

(function () {
  document.addEventListener("DOMContentLoaded", function () {
    // Primero guardo los datos de ejemplo si todavía no existen.
    CI.almacen.inicializar();

    // Luego dibujo la cabecera, el menú, la barra inferior y el chat.
    CI.interfaz.montar();

    // Por último, ejecuto el código propio de esta pantalla según su nombre en <body data-pagina="...">.
    const nombrePagina = document.body.dataset.pagina;
    const pantalla = CI.paginas[nombrePagina];
    if (pantalla && typeof pantalla.iniciar === "function") {
      pantalla.iniciar();
    }
  });
})();
