/* novedades.js
 * Yo controlo la pestaña Novedades. Además de mostrar las publicaciones,
 * agrego tres funciones extra: un buscador, filtros por tipo y categoría,
 * y favoritos guardados en el navegador. */

window.CI = window.CI || {};
CI.paginas = CI.paginas || {};

CI.paginas.novedades = (function () {
  const claves = CI.config.claves;
  const esc = CI.utiles.escapar;
  let filtroTipo = "todos";
  let filtroCategoria = "todas";
  let soloFavoritos = false;
  let textoBusqueda = "";
  function favoritos() {
    return CI.almacen.leer(claves.favoritos, []);
  }
  function iniciar() {
    crearFiltros();
    conectarEventos();
    dibujar();
  }
  function crearFiltros() {
    const contenedorTipos = document.getElementById("filtros-tipo");
    const tipos = [{ id: "todos", texto: "Todos" }].concat(
      Object.keys(CI.datos.etiquetasTipo).map(function (id) {
        return { id: id, texto: CI.datos.etiquetasTipo[id] };
      })
    );
    contenedorTipos.innerHTML = tipos.map(function (tipo) {
      const activo = tipo.id === filtroTipo;
      return '<button type="button" class="chip' + (activo ? " activo" : "") + '" data-tipo="' + tipo.id +
        '" aria-pressed="' + activo + '">' + esc(tipo.texto) + "</button>";
    }).join("");

    const selectCategoria = document.getElementById("filtro-categoria");
    selectCategoria.innerHTML = '<option value="todas">Todas las categorías</option>' +
      CI.datos.categoriasPublicacion.map(function (categoria) {
        return '<option value="' + esc(categoria) + '">' + esc(categoria) + "</option>";
      }).join("");
  }
  function conectarEventos() {
    document.getElementById("buscador").addEventListener("input", function (evento) {
      textoBusqueda = evento.target.value.trim().toLowerCase();
      dibujar();
    });

    document.getElementById("filtros-tipo").addEventListener("click", function (evento) {
      const boton = evento.target.closest("[data-tipo]");
      if (!boton) return;
      filtroTipo = boton.dataset.tipo;
      document.querySelectorAll("#filtros-tipo [data-tipo]").forEach(function (chip) {
        const activo = chip === boton;
        chip.classList.toggle("activo", activo);
        chip.setAttribute("aria-pressed", String(activo));
      });
      dibujar();
    });

    document.getElementById("filtro-categoria").addEventListener("change", function (evento) {
      filtroCategoria = evento.target.value;
      dibujar();
    });

    const chipFavoritos = document.getElementById("chip-favoritos");
    chipFavoritos.addEventListener("click", function () {
      soloFavoritos = !soloFavoritos;
      chipFavoritos.setAttribute("aria-pressed", String(soloFavoritos));
      dibujar();
    });
    document.getElementById("contenido").addEventListener("click", function (evento) {
      const estrella = evento.target.closest("[data-favorito]");
      if (!estrella) return;
      alternarFavorito(estrella.dataset.favorito);
    });
  }
  function alternarFavorito(id) {
    const lista = favoritos();
    const posicion = lista.indexOf(id);
    if (posicion >= 0) lista.splice(posicion, 1);
    else lista.push(id);
    CI.almacen.guardar(claves.favoritos, lista);
    dibujar();
  }
  function filtrar(lista) {
    const guardados = favoritos();
    return lista.filter(function (publicacion) {
      const coincideTipo = filtroTipo === "todos" || publicacion.tipo === filtroTipo;
      const coincideCategoria = filtroCategoria === "todas" || publicacion.categoria === filtroCategoria;
      const textoCompleto = (publicacion.titulo + " " + publicacion.descripcion + " " + publicacion.categoria).toLowerCase();
      const coincideBusqueda = textoBusqueda === "" || textoCompleto.includes(textoBusqueda);
      const coincideFavorito = !soloFavoritos || guardados.includes(publicacion.id);
      return coincideTipo && coincideCategoria && coincideBusqueda && coincideFavorito;
    });
  }
  function dibujar() {
    const resultados = filtrar(CI.almacen.publicacionesPublicadas());
    const destacada = resultados.find(function (publicacion) { return publicacion.destacado; });
    const resto = resultados.filter(function (publicacion) { return publicacion !== destacada; });

    dibujarDestacada(destacada);
    dibujarLista(resto);

    document.getElementById("vacio-novedades").hidden = resultados.length > 0;
  }
  function dibujarDestacada(publicacion) {
    const contenedor = document.getElementById("destacado-novedades");
    if (!publicacion) {
      contenedor.innerHTML = "";
      return;
    }

    const esFavorita = favoritos().includes(publicacion.id);
    contenedor.innerHTML =
      '<article class="tarjeta destacado-tarjeta reveal">' +
      '<div class="imagen-marcador verde" aria-hidden="true">🌳<span class="etiqueta etiqueta-destacado">Destacado</span></div>' +
      '<div class="destacado-contenido">' +
      '<span class="noticia-fecha">' + esc(CI.utiles.formatearFecha(publicacion.fechaPublicacion)) + "</span>" +
      "<h2>" + esc(publicacion.titulo) + "</h2>" +
      '<p class="texto-suave">' + esc(CI.utiles.resumir(publicacion.descripcion, 140)) + "</p>" +
      '<div class="fila-entre"><span class="etiqueta etiqueta-gris">' + esc(CI.datos.etiquetasTipo[publicacion.tipo]) + "</span>" +
      '<button type="button" class="boton-favorito" data-favorito="' + esc(publicacion.id) + '" aria-pressed="' + esFavorita +
      '" aria-label="Guardar en favoritos">' + (esFavorita ? "★" : "☆") + "</button></div>" +
      "</div></article>";
    CI.interfaz.revelar(contenedor);
  }
  function dibujarLista(publicaciones) {
    const contenedor = document.getElementById("lista-novedades");
    const guardados = favoritos();

    contenedor.innerHTML = publicaciones.map(function (publicacion) {
      const esFavorita = guardados.includes(publicacion.id);
      return '<article class="tarjeta noticia reveal">' +
        '<div class="imagen-marcador miniatura" aria-hidden="true">📰</div>' +
        '<div class="noticia-texto">' +
        '<span class="noticia-fecha">' + esc(CI.utiles.formatearFecha(publicacion.fechaPublicacion)) + "</span>" +
        "<h3>" + esc(publicacion.titulo) + "</h3>" +
        '<p class="texto-suave">' + esc(CI.utiles.resumir(publicacion.descripcion, 70)) + "</p>" +
        '<div class="fila-entre"><span class="etiqueta etiqueta-gris">' + esc(CI.datos.etiquetasTipo[publicacion.tipo]) + "</span>" +
        '<button type="button" class="boton-favorito" data-favorito="' + esc(publicacion.id) + '" aria-pressed="' + esFavorita +
        '" aria-label="Guardar en favoritos">' + (esFavorita ? "★" : "☆") + "</button></div>" +
        "</div></article>";
    }).join("");

    CI.interfaz.revelar(contenedor);
  }

  return { iniciar };
})();
