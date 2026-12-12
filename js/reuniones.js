/* reuniones.js
 * Yo controlo la pantalla Próximas Reuniones: muestro la asamblea y los comités,
 * guardo la asistencia confirmada y dejo que el vecino proponga un tema
 * desde una ventana modal con validación. */

window.CI = window.CI || {};
CI.paginas = CI.paginas || {};

CI.paginas.reuniones = (function () {
  const claves = CI.config.claves;
  const esc = CI.utiles.escapar;
  function iniciar() {
    dibujarEvento();
    dibujarComites();

    document.getElementById("btn-proponer").addEventListener("click", abrirPropuesta);
    document.getElementById("contenido").addEventListener("click", function (evento) {
      const boton = evento.target.closest("[data-asistencia]");
      if (!boton) return;
      alternarAsistencia(boton.dataset.asistencia);
    });
  }
  function asistencias() {
    return CI.almacen.leer(claves.asistencia, []);
  }
  function alternarAsistencia(id) {
    const lista = asistencias();
    const posicion = lista.indexOf(id);
    if (posicion >= 0) lista.splice(posicion, 1);
    else lista.push(id);
    CI.almacen.guardar(claves.asistencia, lista);

    dibujarEvento();
    dibujarComites();
    CI.interfaz.aviso(lista.includes(id) ? "Asistencia confirmada." : "Asistencia cancelada.");
  }
  function dibujarEvento() {
    const contenedor = document.getElementById("evento-principal");
    const eventos = CI.almacen.publicacionesPublicadas().filter(function (publicacion) {
      return publicacion.tipo === "evento";
    });
    const evento = eventos.find(function (publicacion) { return publicacion.etiqueta === "IMPORTANTE"; }) || eventos[0];

    if (!evento) {
      contenedor.innerHTML = '<p class="vacio">No hay reuniones publicadas.</p>';
      return;
    }
    const partes = String(evento.fechaHora || "").split("·");
    const confirmada = asistencias().includes(evento.id);

    contenedor.innerHTML =
      '<article class="tarjeta reunion-evento reveal">' +
      '<div class="imagen-marcador reunion-imagen" aria-hidden="true">👥</div>' +
      (evento.etiqueta ? '<span class="etiqueta etiqueta-amarilla">' + esc(evento.etiqueta) + "</span>" : "") +
      "<h2>" + esc(evento.titulo) + "</h2>" +
      '<p class="texto-suave">' + esc(evento.descripcion) + "</p>" +
      '<p class="linea-dato">📅 ' + esc((partes[0] || "").trim()) + "</p>" +
      (partes[1] ? '<p class="linea-dato">🕙 ' + esc(partes[1].trim()) + "</p>" : "") +
      '<p class="linea-dato">📍 ' + esc(evento.lugar || "") + "</p>" +
      '<button type="button" class="boton ' + (confirmada ? "boton-secundario" : "boton-primario") + ' boton-bloque" data-asistencia="' +
      esc(evento.id) + '" aria-pressed="' + confirmada + '">' + (confirmada ? "Asistencia confirmada ✓" : "Confirmar asistencia") + "</button>" +
      "</article>";
    CI.interfaz.revelar(contenedor);
  }
  function dibujarComites() {
    const contenedor = document.getElementById("lista-comites");
    const confirmadas = asistencias();

    contenedor.innerHTML = CI.datos.comites.map(function (comite) {
      const confirmada = confirmadas.includes(comite.id);
      return '<article class="tarjeta comite reveal">' +
        '<span class="etiqueta etiqueta-rojo">' + esc(comite.etiqueta) + "</span>" +
        "<h3>" + esc(comite.titulo) + "</h3>" +
        '<p class="linea-dato">' + esc(comite.tipo) + "</p>" +
        '<p class="linea-dato">📅 ' + esc(comite.fecha) + "</p>" +
        '<p class="linea-dato">🕖 ' + esc(comite.hora) + "</p>" +
        '<p class="linea-dato">📍 ' + esc(comite.lugar) + "</p>" +
        '<button type="button" class="boton boton-contorno boton-pequeno" data-asistencia="' + esc(comite.id) +
        '" aria-pressed="' + confirmada + '">' + (confirmada ? "Confirmada ✓" : "Confirmar asistencia") + "</button>" +
        "</article>";
    }).join("");

    CI.interfaz.revelar(contenedor);
  }
  function abrirPropuesta() {
    const formulario = document.createElement("form");
    formulario.className = "formulario";
    formulario.noValidate = true;
    formulario.innerHTML =
      '<p class="mensaje-ayuda">Envía tu propuesta a administración. Revisaremos el tema y la fecha sugerida.</p>' +
      '<div class="campo"><label for="propuesta-tema">Tema de la reunión</label>' +
      '<input id="propuesta-tema" name="tema" type="text" maxlength="80" placeholder="Escribe el tema">' +
      '<span class="error-campo" data-para="tema"></span></div>' +
      '<div class="campo"><label for="propuesta-fecha">Fecha sugerida</label>' +
      '<input id="propuesta-fecha" name="fechaSugerida" type="date">' +
      '<span class="error-campo" data-para="fechaSugerida"></span></div>' +
      '<div class="campo"><label for="propuesta-descripcion">Descripción (opcional)</label>' +
      '<textarea id="propuesta-descripcion" name="descripcion" rows="3" maxlength="300"></textarea></div>' +
      '<p class="mensaje-formulario" id="mensaje-propuesta" role="status" hidden></p>' +
      '<button class="boton boton-primario boton-bloque" type="submit">Enviar propuesta</button>';

    formulario.addEventListener("submit", function (evento) {
      evento.preventDefault();
      enviarPropuesta(formulario);
    });

    CI.interfaz.abrirModal("Proponer reunión", formulario);
  }
  function enviarPropuesta(formulario) {
    const mensaje = document.getElementById("mensaje-propuesta");
    const valido = CI.validar.revisar(formulario, [
      { campo: "tema", validar: CI.validar.reglas.minimo(5), mensaje: "Escribe un tema de al menos 5 caracteres." },
      { campo: "fechaSugerida", validar: CI.validar.reglas.fecha, mensaje: "Elige una fecha sugerida." }
    ]);

    if (!valido) {
      CI.validar.mostrarMensaje(mensaje, "Revisa los campos marcados.", "error");
      return;
    }

    const propuestas = CI.almacen.leer(claves.propuestas, []);
    propuestas.unshift({
      id: CI.utiles.nuevoId("prop"),
      tema: formulario.elements.tema.value.trim(),
      fechaSugerida: formulario.elements.fechaSugerida.value,
      descripcion: formulario.elements.descripcion.value.trim(),
      fecha: CI.utiles.fechaHoy()
    });
    CI.almacen.guardar(claves.propuestas, propuestas);

    CI.interfaz.cerrarModal();
    CI.interfaz.aviso("Propuesta enviada a administración.");
  }

  return { iniciar };
})();
