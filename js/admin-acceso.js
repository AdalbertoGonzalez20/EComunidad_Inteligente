/* admin-acceso.js
 * Yo controlo el inicio de sesión del administrador (requisito 4.1).
 * Comparo el usuario y la contraseña con los valores de config.js y,
 * si coinciden, guardo una marca en sessionStorage para permitir el paso al panel. */

window.CI = window.CI || {};
CI.paginas = CI.paginas || {};

CI.paginas.adminAcceso = (function () {
  const claves = CI.config.claves;
  function iniciar() {
    document.getElementById("form-admin-acceso").addEventListener("submit", enviar);
  }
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
