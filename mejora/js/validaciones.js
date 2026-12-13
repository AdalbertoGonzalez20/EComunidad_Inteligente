/* validaciones.js
 * Reune en un solo lugar todas las comprobaciones de los formularios:
 * contacto, inicio de sesion, reportes, propuestas de reunion y panel administrativo.
 * Asi se evita repetir codigo y se muestran mensajes claros al usuario. */

window.CI = window.CI || {};

CI.validar = (function () {
  // Reglas individuales reutilizables para revisar texto, correo, telefono, precios y fechas.
  const reglas = {
    noVacio: function (valor) {
      return String(valor || "").trim().length > 0;
    },
    minimo: function (cantidad) {
      return function (valor) {
        return String(valor || "").trim().length >= cantidad;
      };
    },
    correo: function (valor) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(valor || "").trim());
    },
    telefono: function (valor) {
      return /^[0-9+()\-\s]{7,15}$/.test(String(valor || "").trim());
    },
    numeroPositivo: function (valor) {
      return Number(valor) > 0;
    },
    fecha: function (valor) {
      return /^\d{4}-\d{2}-\d{2}$/.test(String(valor || ""));
    }
  };

  function marcarError(formulario, campo, mensaje) {
    campo.classList.add("campo-invalido");
    campo.setAttribute("aria-invalid", "true");
    const espacio = formulario.querySelector('.error-campo[data-para="' + campo.name + '"]');
    if (espacio) espacio.textContent = mensaje;
  }

  function limpiarError(formulario, campo) {
    campo.classList.remove("campo-invalido");
    campo.removeAttribute("aria-invalid");
    const espacio = formulario.querySelector('.error-campo[data-para="' + campo.name + '"]');
    if (espacio) espacio.textContent = "";
  }

  // Recorre todas las reglas de un formulario, marca los errores y devuelve true si todo es valido.
  function revisar(formulario, listaReglas) {
    let todoCorrecto = true;
    let primerCampo = null;

    const camposRevisados = new Set();
    listaReglas.forEach(function (regla) {
      const campo = formulario.elements[regla.campo];
      if (campo) camposRevisados.add(campo);
    });
    camposRevisados.forEach(function (campo) {
      limpiarError(formulario, campo);
    });

    listaReglas.forEach(function (regla) {
      const campo = formulario.elements[regla.campo];
      if (!campo) return;
      if (!regla.validar(campo.value)) {
        marcarError(formulario, campo, regla.mensaje);
        if (!primerCampo) primerCampo = campo;
        todoCorrecto = false;
      }
    });

    if (primerCampo) primerCampo.focus();
    return todoCorrecto;
  }

  // Quita todas las marcas rojas y mensajes de error de un formulario.
  function limpiarFormulario(formulario) {
    formulario.querySelectorAll(".error-campo").forEach(function (espacio) {
      espacio.textContent = "";
    });
    formulario.querySelectorAll(".campo-invalido").forEach(function (campo) {
      campo.classList.remove("campo-invalido");
      campo.removeAttribute("aria-invalid");
    });
  }

  // Muestra un cuadro de confirmacion verde o alerta roja al final del formulario.
  function mostrarMensaje(elemento, texto, tipo) {
    if (!elemento) return;
    elemento.textContent = texto;
    elemento.className = "mensaje-formulario " + tipo;
    elemento.hidden = false;
  }

  return {
    reglas,
    revisar,
    limpiarFormulario,
    mostrarMensaje
  };
})();
