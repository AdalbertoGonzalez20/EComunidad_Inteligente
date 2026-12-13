/* app.js
 * Desde aqui arranca toda la pagina web: prepara los datos iniciales,
 * dibuja el menu y luego corre solo el codigo de la pantalla que abriste. */

(function () {
  document.addEventListener("DOMContentLoaded", function () {
    // 1. Si es la primera vez que entran, meto los datos de inicio en el navegador
    CI.almacen.inicializar();

    // 2. Pongo la barra de arriba, el menu lateral, el pie de pagina y el chat
    CI.interfaz.montar();

    // 3. Veo que pagina esta abierta (data-pagina) y arranco solo esa parte
    const nombrePagina = document.body.dataset.pagina;
    const pantalla = CI.paginas[nombrePagina];
    if (pantalla && typeof pantalla.iniciar === "function") {
      pantalla.iniciar();
    }
  });
})();
