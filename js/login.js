/* login.js
 * Yo controlo la pantalla de inicio de sesión del ciudadano.
 * Esta versión es una demostración: valido el formato del correo y la longitud
 * de la contraseña, y guardo la sesión en el navegador. No hay un servidor que verifique la cuenta. */

window.CI = window.CI || {};
CI.paginas = CI.paginas || {};

CI.paginas.login = (function () {
  const claves = CI.config.claves;
  function iniciar() {
    document.getElementById("form-login").addEventListener("submit", enviar);
    document.getElementById("btn-ver-clave").addEventListener("click", alternarClave);
  }
  function enviar(evento) {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const mensaje = document.getElementById("mensaje-login");

    const valido = CI.validar.revisar(formulario, [
      { campo: "correo", validar: CI.validar.reglas.correo, mensaje: "Escribe un correo válido." },
      {
        campo: "clave",
        validar: CI.validar.reglas.minimo(CI.config.minimoClave),
        mensaje: "La contraseña debe tener al menos " + CI.config.minimoClave + " caracteres."
      }
    ]);

    if (!valido) {
      CI.validar.mostrarMensaje(mensaje, "Revisa los datos marcados.", "error");
      return;
    }

    CI.almacen.guardar(claves.sesion, {
      correo: formulario.elements.correo.value.trim(),
      inicioSesion: CI.utiles.fechaHoy()
    });
    window.location.href = "inicio.html";
  }
  function alternarClave(evento) {
    const campo = document.getElementById("clave");
    const mostrar = campo.type === "password";
    campo.type = mostrar ? "text" : "password";
    evento.currentTarget.setAttribute("aria-label", mostrar ? "Ocultar contraseña" : "Mostrar contraseña");
  }

  return { iniciar };
})();
