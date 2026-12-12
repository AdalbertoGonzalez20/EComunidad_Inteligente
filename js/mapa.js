/* mapa.js
 * Yo controlo el Mapa de Reportes. Dibujo los pines sobre un mapa simulado,
 * filtro por color con la leyenda y busco por texto.
 * Yo no uso un servicio de mapas externo porque el proyecto debe funcionar sin conexión. */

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
  function dibujarLeyenda() {
    const contenedor = document.getElementById("filtros-mapa");
    contenedor.innerHTML = CI.datos.leyendaMapa.map(function (elemento) {
      const activo = elemento.id === filtroActivo;
      return '<button type="button" class="chip chip-' + elemento.id + '" data-filtro="' + elemento.id +
        '" aria-pressed="' + activo + '">' + esc(elemento.texto) + "</button>";
    }).join("");
  }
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
  function aplicarFiltros() {
    document.querySelectorAll("#mapa-caja .pin").forEach(function (pin) {
      const coincideColor = filtroActivo === "todos" || pin.dataset.tipo === filtroActivo;
      const coincideTexto = textoBusqueda === "" || pin.dataset.aviso.toLowerCase().includes(textoBusqueda);
      pin.hidden = !(coincideColor && coincideTexto);
    });
  }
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
        '<small class="texto-suave">' + esc(CI.utiles.formatearFecha(reporte.fecha)) + "</small>" +
        "</li>";
    }).join("");
  }

  return { iniciar };
})();
