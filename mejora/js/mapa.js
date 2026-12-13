/* mapa.js
 * Maneja el Mapa de Reportes: pone pines de colores sobre el plano,
 * te deja filtrar por prioridad o buscar por texto, y lista abajo los reportes enviados. */

window.CI = window.CI || {};
CI.paginas = CI.paginas || {};

CI.paginas.mapa = (function () {
  const claves = CI.config.claves;
  const esc = CI.utiles.escapar;
  let filtroActivo = "todos";
  let textoBusqueda = "";

  function iniciar() {
    dibujarLeyenda();
    dibujarPines();
    dibujarListaReportes();
    conectarEventos();
    aplicarFiltros();
  }

  // Pone los botones de colores (Urgente, Cortes, Mantenimiento, Todos) para filtrar
  function dibujarLeyenda() {
    const contenedor = document.getElementById("filtros-mapa");
    contenedor.innerHTML = CI.datos.leyendaMapa.map(function (elemento) {
      const activo = elemento.id === filtroActivo;
      return '<button type="button" class="chip chip-' + elemento.id + '" data-filtro="' + elemento.id +
        '" aria-pressed="' + activo + '">' + esc(elemento.texto) + "</button>";
    }).join("");
  }

  // Coloca cada pin de incidencia sobre el mapa segun su posicion y color
  function dibujarPines() {
    const mapa = document.getElementById("mapa-caja");
    mapa.querySelectorAll(".pin").forEach(function (pin) { pin.remove(); });

    CI.datos.pinesMapa.forEach(function (pin) {
      const boton = document.createElement("button");
      boton.type = "button";
      boton.className = "pin pin-" + pin.tipo;
      boton.dataset.tipo = pin.tipo;
      boton.dataset.aviso = pin.titulo;
      boton.setAttribute("aria-label", pin.titulo);
      boton.style.left = pin.x + "%";
      boton.style.top = pin.y + "%";
      mapa.appendChild(boton);
    });
  }

  function conectarEventos() {
    document.getElementById("filtros-mapa").addEventListener("click", function (evento) {
      const boton = evento.target.closest("[data-filtro]");
      if (!boton) return;
      filtroActivo = boton.dataset.filtro;
      dibujarLeyenda();
      aplicarFiltros();
    });

    document.getElementById("buscador-mapa").addEventListener("input", function (evento) {
      textoBusqueda = evento.target.value.trim().toLowerCase();
      aplicarFiltros();
    });
  }

  // Esconde o muestra los pines segun el color elegido y lo que escribiste arriba
  function aplicarFiltros() {
    document.querySelectorAll("#mapa-caja .pin").forEach(function (pin) {
      const coincideColor = filtroActivo === "todos" || pin.dataset.tipo === filtroActivo;
      const coincideTexto = textoBusqueda === "" || pin.dataset.aviso.toLowerCase().includes(textoBusqueda);
      pin.hidden = !(coincideColor && coincideTexto);
    });
  }

  // Pone abajo del mapa los ultimos 5 reportes guardados con su estado
  function dibujarListaReportes() {
    const lista = document.getElementById("lista-mapa");
    const reportes = CI.almacen.leer(claves.reportes, []).slice(0, 5);

    if (reportes.length === 0) {
      lista.innerHTML = '<li class="vacio">Todavía no hay reportes en este dispositivo.</li>';
      return;
    }

    lista.innerHTML = reportes.map(function (reporte) {
      return '<li class="tarjeta lista-reportes-item">' +
        '<div class="fila-entre"><strong>' + esc(reporte.categoria) + '</strong><span class="estado">' + esc(reporte.estado) + "</span></div>" +
        '<p class="texto-suave">' + esc(CI.utiles.resumir(reporte.descripcion, 70)) + "</p>" +
        '<small class="texto-suave">' + esc(CI.utiles.formatearFecha(reporte.fecha)) + "</small>" +
        "</li>";
    }).join("");
  }

  return { iniciar };
})();
