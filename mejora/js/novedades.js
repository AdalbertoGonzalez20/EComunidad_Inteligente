/* novedades.js
 * Maneja la pagina de Novedades: muestra todo lo publicado en el CMS,
 * te deja buscar por texto, filtrar por tipo o categoria y guardar favoritos. */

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

  // Arma los botones de filtro (Todos, Noticia, Promocion, Evento) y el menu de categorias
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

  // Guarda o quita una publicacion en tu lista de favoritos del navegador
  function alternarFavorito(id) {
    const lista = favoritos();
    const posicion = lista.indexOf(id);
    if (posicion >= 0) lista.splice(posicion, 1);
    else lista.push(id);
    CI.almacen.guardar(claves.favoritos, lista);
    dibujar();
  }

  // Cruza los cuatro filtros a la vez: tipo, categoria, lo que escribiste y favoritos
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

  // Agrega datos extra si es promocion (precios y vigencia) o evento (lugar y hora)
  function detallesExtra(publicacion) {
    const partes = [];
    if (publicacion.tipo === "promocion" && publicacion.precioPromocional) {
      const regular = publicacion.precioRegular
        ? '<span class="precio-tachado">' + CI.utiles.dinero(publicacion.precioRegular) + "</span>"
        : "";
      partes.push('<p>' + regular + '<span class="precio-promo">' + CI.utiles.dinero(publicacion.precioPromocional) + "</span></p>");
      if (publicacion.asociadoA) {
        partes.push('<p class="texto-suave"><small>Aplica en: ' + esc(publicacion.asociadoA) + "</small></p>");
      }
      if (publicacion.fechaVigencia) {
        partes.push('<p class="texto-suave"><small>Válido hasta: ' + esc(CI.utiles.formatearFecha(publicacion.fechaVigencia)) + "</small></p>");
      }
    }
    if (publicacion.tipo === "evento") {
      if (publicacion.fechaHora) partes.push('<p class="texto-suave"><small>📅 ' + esc(publicacion.fechaHora) + "</small></p>");
      if (publicacion.lugar) partes.push('<p class="texto-suave"><small>📍 ' + esc(publicacion.lugar) + "</small></p>");
    }
    return partes.join("");
  }

  // Filtra las publicaciones visibles y actualiza la tarjeta grande y la lista de abajo
  function dibujar() {
    const resultados = filtrar(CI.almacen.publicacionesPublicadas());
    const destacada = resultados.find(function (publicacion) { return publicacion.destacado; });
    const resto = resultados.filter(function (publicacion) { return publicacion !== destacada; });

    dibujarDestacada(destacada);
    dibujarLista(resto);

    document.getElementById("vacio-novedades").hidden = resultados.length > 0;
  }

  // Dibuja la tarjeta grande arriba cuando hay algo marcado como destacado
  function dibujarDestacada(publicacion) {
    const contenedor = document.getElementById("destacado-novedades");
    if (!publicacion) {
      contenedor.innerHTML = "";
      return;
    }

    const esFavorita = favoritos().includes(publicacion.id);
    const media = CI.interfaz.bloqueImagen(publicacion.imagen, publicacion.titulo, "", "🌳", "verde");
    contenedor.innerHTML =
      '<article class="tarjeta destacado-tarjeta reveal">' +
      media +
      '<div class="destacado-contenido">' +
      '<div class="fila-entre"><span class="noticia-fecha">' + esc(CI.utiles.formatearFecha(publicacion.fechaPublicacion)) + "</span>" +
      '<span class="etiqueta etiqueta-naranja">Destacado</span></div>' +
      "<h2>" + esc(publicacion.titulo) + "</h2>" +
      '<p class="texto-suave">' + esc(CI.utiles.resumir(publicacion.descripcion, 140)) + "</p>" +
      detallesExtra(publicacion) +
      '<div class="fila-entre"><span class="etiqueta etiqueta-gris">' + esc(CI.datos.etiquetasTipo[publicacion.tipo]) + " · " + esc(publicacion.categoria) + "</span>" +
      '<button type="button" class="boton-favorito" data-favorito="' + esc(publicacion.id) + '" aria-pressed="' + esFavorita +
      '" aria-label="Guardar en favoritos">' + (esFavorita ? "★" : "☆") + "</button></div>" +
      "</div></article>";
    CI.interfaz.revelar(contenedor);
  }

  // Dibuja el resto de noticias, promociones y eventos como tarjetas en lista
  function dibujarLista(publicaciones) {
    const contenedor = document.getElementById("lista-novedades");
    const guardados = favoritos();

    contenedor.innerHTML = publicaciones.map(function (publicacion) {
      const esFavorita = guardados.includes(publicacion.id);
      const media = CI.interfaz.bloqueImagen(publicacion.imagen, publicacion.titulo, "miniatura", "📰");
      return '<article class="tarjeta noticia reveal">' +
        media +
        '<div class="noticia-texto">' +
        '<span class="noticia-fecha">' + esc(CI.utiles.formatearFecha(publicacion.fechaPublicacion)) + "</span>" +
        "<h3>" + esc(publicacion.titulo) + "</h3>" +
        '<p class="texto-suave">' + esc(CI.utiles.resumir(publicacion.descripcion, 100)) + "</p>" +
        detallesExtra(publicacion) +
        '<div class="fila-entre"><span class="etiqueta etiqueta-gris">' + esc(CI.datos.etiquetasTipo[publicacion.tipo]) + "</span>" +
        '<button type="button" class="boton-favorito" data-favorito="' + esc(publicacion.id) + '" aria-pressed="' + esFavorita +
        '" aria-label="Guardar en favoritos">' + (esFavorita ? "★" : "☆") + "</button></div>" +
        "</div></article>";
    }).join("");

    CI.interfaz.revelar(contenedor);
  }

  return { iniciar };
})();
