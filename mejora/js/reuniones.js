/* reuniones.js
 * Maneja la pagina de Reuniones: muestra el evento principal y otros eventos del CMS,
 * lista los comites, guarda tu asistencia y abre una ventanita para proponer temas. */

window.CI = window.CI || {};
CI.paginas = CI.paginas || {};

CI.paginas.reuniones = (function () {
  const claves = CI.config.claves;
  const esc = CI.utiles.escapar;

  function iniciar() {
    dibujarEventos();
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

  // Confirma o cancela tu asistencia a una reunion o comite
  function alternarAsistencia(id) {
    const lista = asistencias();
    const posicion = lista.indexOf(id);
    if (posicion >= 0) lista.splice(posicion, 1);
    else lista.push(id);
    CI.almacen.guardar(claves.asistencia, lista);

    dibujarEventos();
    dibujarComites();
    CI.interfaz.aviso(lista.includes(id) ? "Asistencia confirmada." : "Asistencia cancelada.");
  }

  // Pone el evento principal arriba y abajo cualquier otro evento creado en el CMS
  function dibujarEventos() {
    const contenedor = document.getElementById("evento-principal");
    const bloqueOtros = document.getElementById("bloque-otros-eventos");
    const listaOtros = document.getElementById("otros-eventos");

    const eventos = CI.almacen.publicacionesPublicadas().filter(function (publicacion) {
      return publicacion.tipo === "evento";
    });
    const principal = eventos.find(function (publicacion) { return publicacion.etiqueta === "IMPORTANTE"; }) || eventos[0];

    if (!principal) {
      contenedor.innerHTML = '<p class="vacio">No hay reuniones publicadas.</p>';
      if (bloqueOtros) bloqueOtros.hidden = true;
      return;
    }

    const partes = String(principal.fechaHora || "").split("·");
    const confirmada = asistencias().includes(principal.id);
    const media = CI.interfaz.bloqueImagen(principal.imagen, principal.titulo, "reunion-imagen", "👥");

    contenedor.innerHTML =
      '<article class="tarjeta reunion-evento reveal">' +
      media +
      (principal.etiqueta ? '<span class="etiqueta etiqueta-amarilla">' + esc(principal.etiqueta) + "</span>" : "") +
      "<h2>" + esc(principal.titulo) + "</h2>" +
      '<p class="texto-suave">' + esc(principal.descripcion) + "</p>" +
      '<p class="linea-dato">📅 ' + esc((partes[0] || "").trim()) + "</p>" +
      (partes[1] ? '<p class="linea-dato">🕙 ' + esc(partes[1].trim()) + "</p>" : "") +
      '<p class="linea-dato">📍 ' + esc(principal.lugar || "") + "</p>" +
      '<button type="button" class="boton ' + (confirmada ? "boton-secundario" : "boton-primario") + ' boton-bloque" data-asistencia="' +
      esc(principal.id) + '" aria-pressed="' + confirmada + '">' + (confirmada ? "Asistencia confirmada ✓" : "Confirmar asistencia") + "</button>" +
      "</article>";
    CI.interfaz.revelar(contenedor);

    const adicionales = eventos.filter(function (e) { return e.id !== principal.id; });
    if (!bloqueOtros || !listaOtros) return;

    if (adicionales.length === 0) {
      bloqueOtros.hidden = true;
      return;
    }

    bloqueOtros.hidden = false;
    listaOtros.innerHTML = adicionales.map(function (eventoItem) {
      const ok = asistencias().includes(eventoItem.id);
      const mini = CI.interfaz.bloqueImagen(eventoItem.imagen, eventoItem.titulo, "miniatura", "📅");
      return '<article class="tarjeta noticia reveal">' +
        mini +
        '<div class="noticia-texto" style="flex:1">' +
        "<h3>" + esc(eventoItem.titulo) + "</h3>" +
        '<p class="texto-suave">' + esc(eventoItem.descripcion) + "</p>" +
        '<p class="linea-dato"><small>📅 ' + esc(eventoItem.fechaHora || CI.utiles.formatearFecha(eventoItem.fechaPublicacion)) + "</small></p>" +
        '<p class="linea-dato"><small>📍 ' + esc(eventoItem.lugar || "Distrito de Olá") + "</small></p>" +
        '<button type="button" class="boton ' + (ok ? "boton-secundario" : "boton-contorno") + ' boton-pequeno" data-asistencia="' +
        esc(eventoItem.id) + '" aria-pressed="' + ok + '">' + (ok ? "Asistencia confirmada ✓" : "Confirmar asistencia") + "</button>" +
        "</div></article>";
    }).join("");
    CI.interfaz.revelar(listaOtros);
  }

  // Dibuja las tarjetas de los comites con su boton para confirmar asistencia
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

  // Abre la ventanita emergente para que propongas un tema de reunion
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

  // Revisa la propuesta de reunion y la guarda para que el admin la lea en el panel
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
