/* reporte.js
 * Maneja la pagina de Reportes: pide tu ubicacion GPS, muestra vista previa
 * de la foto que elijas, revisa el formulario y guarda cada reporte en Mis reportes. */

window.CI = window.CI || {};
CI.paginas = CI.paginas || {};

CI.paginas.reporte = (function () {
  const claves = CI.config.claves;
  const esc = CI.utiles.escapar;
  let coordenadas = null;
  let urlVistaPrevia = null;

  function iniciar() {
    llenarCategorias();
    pedirUbicacion();
    conectarEventos();
    dibujarMisReportes();
  }

  function llenarCategorias() {
    const selector = document.getElementById("categoria");
    selector.innerHTML = '<option value="">Selecciona una categoría</option>' +
      CI.datos.categoriasReporte.map(function (categoria) {
        return '<option value="' + esc(categoria) + '">' + esc(categoria) + "</option>";
      }).join("");
  }

  // Pide permiso al navegador para agarrar tus coordenadas GPS (si dicen no, igual funciona)
  function pedirUbicacion() {
    const texto = document.getElementById("gps-texto");
    if (!("geolocation" in navigator)) {
      texto.textContent = "Ubicación no disponible en este navegador.";
      return;
    }

    navigator.geolocation.getCurrentPosition(
      function (posicion) {
        coordenadas = {
          latitud: posicion.coords.latitude.toFixed(5),
          longitud: posicion.coords.longitude.toFixed(5)
        };
        texto.textContent = "Ubicación detectada: " + coordenadas.latitud + ", " + coordenadas.longitud;
      },
      function () {
        texto.textContent = "No pude obtener tu ubicación. Puedes enviar el reporte igual.";
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  // Conecta el boton de enviar y muestra la foto elegida antes de mandarla
  function conectarEventos() {
    const formulario = document.getElementById("form-reporte");
    formulario.addEventListener("submit", enviar);

    document.getElementById("foto").addEventListener("change", function (evento) {
      const archivo = evento.target.files[0];
      const vista = document.getElementById("foto-vista");
      if (!archivo || !archivo.type.startsWith("image/")) {
        vista.hidden = true;
        return;
      }
      if (urlVistaPrevia) URL.revokeObjectURL(urlVistaPrevia);
      urlVistaPrevia = URL.createObjectURL(archivo);
      vista.src = urlVistaPrevia;
      vista.hidden = false;
    });
  }

  // Revisa categoria y descripcion, guarda el reporte y actualiza la lista en pantalla
  function enviar(evento) {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const mensaje = document.getElementById("mensaje-reporte");

    const valido = CI.validar.revisar(formulario, [
      { campo: "categoria", validar: CI.validar.reglas.noVacio, mensaje: "Elige una categoría." },
      { campo: "descripcion", validar: CI.validar.reglas.minimo(10), mensaje: "Describe el problema con al menos 10 caracteres." }
    ]);

    if (!valido) {
      CI.validar.mostrarMensaje(mensaje, "Revisa los campos marcados.", "error");
      return;
    }

    const reportes = CI.almacen.leer(claves.reportes, []);
    const foto = formulario.elements.foto.files[0];
    reportes.unshift({
      id: CI.utiles.nuevoId("rep"),
      categoria: formulario.elements.categoria.value,
      descripcion: formulario.elements.descripcion.value.trim(),
      coordenadas: coordenadas,
      nombreFoto: foto ? foto.name : "",
      fecha: CI.utiles.fechaHoy(),
      estado: "Recibido"
    });
    CI.almacen.guardar(claves.reportes, reportes);

    formulario.reset();
    document.getElementById("foto-vista").hidden = true;
    CI.validar.limpiarFormulario(formulario);
    CI.validar.mostrarMensaje(mensaje, "Reporte enviado. Gracias por tu aporte.", "exito");
    dibujarMisReportes();
    CI.interfaz.aviso("Reporte enviado.");
  }

  // Dibuja la lista Mis reportes con su fecha, coordenadas GPS y estado
  function dibujarMisReportes() {
    const lista = document.getElementById("lista-reportes");
    const reportes = CI.almacen.leer(claves.reportes, []);

    if (reportes.length === 0) {
      lista.innerHTML = '<li class="vacio">Todavía no has enviado reportes desde este dispositivo.</li>';
      return;
    }

    lista.innerHTML = reportes.map(function (reporte) {
      const ubicacion = reporte.coordenadas
        ? " · GPS " + reporte.coordenadas.latitud + ", " + reporte.coordenadas.longitud
        : "";
      return '<li class="tarjeta lista-reportes-item">' +
        '<div class="fila-entre"><strong>' + esc(reporte.categoria) + '</strong><span class="estado">' + esc(reporte.estado) + "</span></div>" +
        '<p class="texto-suave">' + esc(reporte.descripcion) + "</p>" +
        '<small class="texto-suave">' + esc(CI.utiles.formatearFecha(reporte.fecha)) + esc(ubicacion) + "</small>" +
        "</li>";
    }).join("");
  }

  return { iniciar };
})();
