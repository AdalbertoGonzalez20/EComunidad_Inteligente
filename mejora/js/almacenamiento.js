/* almacenamiento.js
 * Se encarga de guardar y leer los datos del portal en el navegador (LocalStorage).
 * Gracias a esto, todo lo que cambie el administrador se refleja al instante
 * en las demas paginas sin necesidad de un servidor o base de datos externa. */

window.CI = window.CI || {};

CI.almacen = (function () {
  const claves = CI.config.claves;

  // Lee un dato guardado en el navegador; si todavia no existe, devuelve un valor por defecto.
  function leer(clave, valorPorDefecto) {
    try {
      const texto = window.localStorage.getItem(clave);
      return texto === null ? valorPorDefecto : JSON.parse(texto);
    } catch (error) {
      console.warn("No pude leer la clave " + clave + ":", error);
      return valorPorDefecto;
    }
  }

  // Guarda cualquier lista u objeto en la memoria del navegador en formato JSON.
  function guardar(clave, valor) {
    try {
      window.localStorage.setItem(clave, JSON.stringify(valor));
      return true;
    } catch (error) {
      console.error("No pude guardar la clave " + clave + ":", error);
      return false;
    }
  }

  // Elimina un dato especifico del navegador (por ejemplo, al cerrar sesion).
  function borrar(clave) {
    try {
      window.localStorage.removeItem(clave);
    } catch (error) {
      console.error("No pude borrar la clave " + clave + ":", error);
    }
  }

  // Carga los datos iniciales la primera vez o cuando se actualiza a una nueva version de datos.
  function inicializar() {
    const semillas = {
      publicaciones: CI.datos.publicacionesIniciales,
      productos: CI.datos.productosIniciales,
      reportes: CI.datos.reportesIniciales,
      contactos: CI.datos.contactosIniciales,
      propuestas: CI.datos.propuestasIniciales
    };

    const versionActual = window.localStorage.getItem(claves.version);
    const necesitaActualizar = versionActual !== CI.config.versionDatos;

    Object.keys(semillas).forEach(function (nombre) {
      if (necesitaActualizar || window.localStorage.getItem(claves[nombre]) === null) {
        guardar(claves[nombre], semillas[nombre]);
      }
    });

    if (necesitaActualizar) {
      window.localStorage.setItem(claves.version, CI.config.versionDatos);
    }
  }

  function ordenarPorFecha(a, b) {
    return String(b.fechaPublicacion || "").localeCompare(String(a.fechaPublicacion || ""));
  }

  // Devuelve solo las publicaciones visibles (estado "publicado") y ordenadas de mas nueva a mas antigua.
  // Para promociones, ademas oculta automaticamente las que ya pasaron su fecha de vigencia.
  function publicacionesPublicadas() {
    const hoy = CI.utiles.fechaHoy();
    return leer(claves.publicaciones, [])
      .filter(function (publicacion) {
        if (publicacion.estado !== "publicado") return false;
        if (publicacion.tipo === "promocion" && publicacion.fechaVigencia && publicacion.fechaVigencia < hoy) {
          return false;
        }
        return true;
      })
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
