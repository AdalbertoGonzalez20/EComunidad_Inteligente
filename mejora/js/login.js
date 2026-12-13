/* login.js
 * Se encarga de la entrada del vecino y de crear cuenta en modo demo:
 * revisa que el correo tenga sentido y la clave tenga minimo 6 letras o numeros. */

window.CI = window.CI || {};
CI.paginas = CI.paginas || {};

CI.paginas.login = (function () {
  const claves = CI.config.claves;

  function iniciar() {
    document.getElementById("form-login").addEventListener("submit", enviar);
    document.getElementById("btn-ver-clave").addEventListener("click", alternarClave);
  }

  // Revisa correo y clave antes de guardar la sesion y mandarte a Inicio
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

  // Cambia el campo entre puntitos y texto normal cuando tocas el ojito
  function alternarClave(evento) {
    const campo = document.getElementById("clave");
    const mostrar = campo.type === "password";
    campo.type = mostrar ? "text" : "password";
    evento.currentTarget.setAttribute("aria-label", mostrar ? "Ocultar contraseña" : "Mostrar contraseña");
  }

  return { iniciar };
})();

// Maneja el boton Crear cuenta de opcion.html abriendo una ventanita para registrarse
CI.paginas.opcion = (function () {
  const claves = CI.config.claves;

  function iniciar() {
    const boton = document.getElementById("btn-crear-cuenta");
    if (boton) boton.addEventListener("click", abrirRegistro);
  }

  // Abre la ventana de registro y guarda el perfil del vecino en el navegador
  function abrirRegistro() {
    const formulario = document.createElement("form");
    formulario.className = "formulario";
    formulario.noValidate = true;
    formulario.innerHTML =
      '<div class="campo"><label for="reg-nombre">Nombre completo</label>' +
      '<input id="reg-nombre" name="nombre" type="text" placeholder="Ej. Ana Morales">' +
      '<span class="error-campo" data-para="nombre"></span></div>' +
      '<div class="campo"><label for="reg-correo">Correo electrónico</label>' +
      '<input id="reg-correo" name="correo" type="email" placeholder="ana@correo.pa">' +
      '<span class="error-campo" data-para="correo"></span></div>' +
      '<div class="campo"><label for="reg-clave">Contraseña</label>' +
      '<input id="reg-clave" name="clave" type="password" placeholder="Mínimo 6 caracteres">' +
      '<span class="error-campo" data-para="clave"></span></div>' +
      '<button class="boton boton-primario boton-bloque" type="submit">Registrarme y entrar</button>';

    formulario.addEventListener("submit", function (evento) {
      evento.preventDefault();
      const valido = CI.validar.revisar(formulario, [
        { campo: "nombre", validar: CI.validar.reglas.minimo(3), mensaje: "Escribe tu nombre completo." },
        { campo: "correo", validar: CI.validar.reglas.correo, mensaje: "Escribe un correo válido." },
        { campo: "clave", validar: CI.validar.reglas.minimo(CI.config.minimoClave), mensaje: "Mínimo 6 caracteres." }
      ]);
      if (!valido) return;

      CI.almacen.guardar(claves.perfilPersonal, {
        nombre: formulario.elements.nombre.value.trim(),
        correo: formulario.elements.correo.value.trim(),
        sector: "Olá Cabecera",
        telefono: ""
      });
      CI.almacen.guardar(claves.sesion, {
        correo: formulario.elements.correo.value.trim(),
        inicioSesion: CI.utiles.fechaHoy()
      });
      window.location.href = "inicio.html";
    });

    CI.interfaz.abrirModal("Crear cuenta vecinal", formulario);
  }

  return { iniciar };
})();
