/* almacenamiento.js
 * Yo guardo y leo los datos del proyecto en LocalStorage del navegador.
 * Así, los cambios que hace el administrador aparecen también en las demás páginas. */

window.CI = window.CI || {};

CI.almacen = (function () {
  const claves = CI.config.claves;
  function leer(clave, valorPorDefecto) {
    try {
      const texto = window.localStorage.getItem(clave);
      return texto === null ? valorPorDefecto : JSON.parse(texto);
    } catch (error) {
      console.warn("No pude leer la clave " + clave + ":", error);
      return valorPorDefecto;
    }
  }
  function guardar(clave, valor) {
    try {
      window.localStorage.setItem(clave, JSON.stringify(valor));
      return true;
    } catch (error) {
      console.error("No pude guardar la clave " + clave + ":", error);
      return false;
    }
  }
  function borrar(clave) {
    try {
      window.localStorage.removeItem(clave);
    } catch (error) {
      console.error("No pude borrar la clave " + clave + ":", error);
    }
  }
  function inicializar() {
    const semillas = {
      publicaciones: CI.datos.publicacionesIniciales,
      productos: CI.datos.productosIniciales
    };
    Object.keys(semillas).forEach(function (nombre) {
      if (window.localStorage.getItem(claves[nombre]) === null) {
        guardar(claves[nombre], semillas[nombre]);
      }
    });
  }
  function ordenarPorFecha(a, b) {
    return String(b.fechaPublicacion || "").localeCompare(String(a.fechaPublicacion || ""));
  }
  function publicacionesPublicadas() {
    return leer(claves.publicaciones, [])
      .filter(function (publicacion) { return publicacion.estado === "publicado"; })
      .sort(ordenarPorFecha);
  }
  function sesionActiva() {
    return leer(claves.sesion, null);
  }

  return {
    leer,
    guardar,
    borrar,
    inicializar,
    publicacionesPublicadas,
    sesionActiva
  };
})();
