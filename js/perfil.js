/* perfil.js
 * Yo controlo la pantalla Perfil: muestro los datos del usuario
 * y permito cerrar la sesión guardada en el navegador. */

window.CI = window.CI || {};
CI.paginas = CI.paginas || {};

CI.paginas.perfil = (function () {
  const claves = CI.config.claves;
  function iniciar() {
    const datos = CI.datos.perfil;
    const asignar = function (id, texto) {
      const elemento = document.getElementById(id);
      if (elemento) elemento.textContent = texto;
    };
    asignar("perfil-iniciales", datos.iniciales);
    asignar("perfil-nombre", datos.nombre);
    asignar("perfil-correo", datos.correo);

    document.getElementById("btn-cerrar-sesion").addEventListener("click", cerrarSesion);
  }
  function cerrarSesion() {
    CI.almacen.borrar(claves.sesion);
    window.location.href = "index.html";
  }

  return { iniciar };
})();
