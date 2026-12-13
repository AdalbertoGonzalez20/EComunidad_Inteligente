/* admin-acceso.js
 * Maneja la entrada al panel de admin: revisa usuario y clave contra config.js
 * y, si estan bien, deja pasar al panel guardando el permiso en la sesion. */

window.CI = window.CI || {};
CI.paginas = CI.paginas || {};

CI.paginas.adminAcceso = (function () {
  const claves = CI.config.claves;

  function iniciar() {
    document.getElementById("form-admin-acceso").addEventListener("submit", enviar);
  }

  // Revisa usuario y clave contra config.js y te manda al panel si coinciden
  function enviar(evento) {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const mensaje = document.getElementById("mensaje-acceso");

    const valido = CI.validar.revisar(formulario, [
      { campo: "usuario", validar: CI.validar.reglas.noVacio, mensaje: "Escribe el usuario." },
      { campo: "clave", validar: CI.validar.reglas.noVacio, mensaje: "Escribe la contraseña." }
    ]);

    if (!valido) {
      CI.validar.mostrarMensaje(mensaje, "Completa los campos marcados.", "error");
      return;
    }

    const usuarioCorrecto = formulario.elements.usuario.value.trim() === CI.config.adminUsuario;
    const claveCorrecta = formulario.elements.clave.value === CI.config.adminClave;
    if (!usuarioCorrecto || !claveCorrecta) {
      CI.validar.mostrarMensaje(mensaje, "Usuario o contraseña incorrectos.", "error");
      return;
    }

    try {
      sessionStorage.setItem(claves.adminSesion, "activa");
    } catch (error) {
      console.error("No pude guardar la sesión de administrador:", error);
    }
    window.location.href = "panel.html";
  }

  return { iniciar };
})();
