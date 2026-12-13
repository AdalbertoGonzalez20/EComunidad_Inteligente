/* contacto.js
 * Maneja el formulario de Contacto: revisa que no falten datos y que el correo
 * este bien escrito, guarda el mensaje para el admin y arma las preguntas frecuentes. */

window.CI = window.CI || {};
CI.paginas = CI.paginas || {};

CI.paginas.contacto = (function () {
  const claves = CI.config.claves;
  const esc = CI.utiles.escapar;

  function iniciar() {
    dibujarPreguntas();
    document.getElementById("form-contacto").addEventListener("submit", enviar);
  }

  // Pone las preguntas frecuentes en la pagina para que se abran al hacer clic
  function dibujarPreguntas() {
    document.getElementById("faq-lista").innerHTML = CI.datos.faq.map(function (item) {
      return '<details class="faq-item"><summary>' + esc(item.pregunta) + "</summary><p>" + esc(item.respuesta) + "</p></details>";
    }).join("");
  }

  // Revisa todos los campos, guarda el mensaje en el navegador y avisa si salio bien
  function enviar(evento) {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const mensaje = document.getElementById("mensaje-contacto");

    const valido = CI.validar.revisar(formulario, [
      { campo: "nombre", validar: CI.validar.reglas.minimo(3), mensaje: "Escribe tu nombre completo." },
      { campo: "correo", validar: CI.validar.reglas.correo, mensaje: "Escribe un correo válido, por ejemplo nombre@correo.com." },
      {
        campo: "telefono",
        validar: function (valor) { return valor.trim() === "" || CI.validar.reglas.telefono(valor); },
        mensaje: "El teléfono debe tener entre 7 y 15 caracteres válidos."
      },
      { campo: "asunto", validar: CI.validar.reglas.minimo(3), mensaje: "Escribe el asunto del mensaje." },
      { campo: "mensaje", validar: CI.validar.reglas.minimo(10), mensaje: "El mensaje debe tener al menos 10 caracteres." }
    ]);

    if (!valido) {
      CI.validar.mostrarMensaje(mensaje, "Revisa los campos marcados en rojo.", "error");
      return;
    }

    const contactos = CI.almacen.leer(claves.contactos, []);
    contactos.unshift({
      id: CI.utiles.nuevoId("con"),
      nombre: formulario.elements.nombre.value.trim(),
      correo: formulario.elements.correo.value.trim(),
      telefono: formulario.elements.telefono.value.trim(),
      asunto: formulario.elements.asunto.value.trim(),
      mensaje: formulario.elements.mensaje.value.trim(),
      fecha: CI.utiles.fechaHoy()
    });
    CI.almacen.guardar(claves.contactos, contactos);

    formulario.reset();
    CI.validar.limpiarFormulario(formulario);
    CI.validar.mostrarMensaje(mensaje, "¡Gracias! Tu mensaje quedó registrado para administración.", "exito");
  }

  return { iniciar };
})();
