/* inicio.js
 * Yo controlo la pantalla Inicio: el saludo, la alerta comunitaria,
 * la próxima recolección, el carrusel de destacados, las noticias recientes
 * y la ventana de bienvenida que aparece una sola vez por sesión. */

window.CI = window.CI || {};
CI.paginas = CI.paginas || {};

CI.paginas.inicio = (function () {
  const esc = CI.utiles.escapar;
  function iniciar() {
    mostrarSaludo();
    mostrarAlerta();
    mostrarProximaRecoleccion();
    mostrarDestacados();
    mostrarRecientes();
    mostrarPromociones();
    mostrarBienvenidaSiCorresponde();
  }
  function mostrarSaludo() {
    const saludo = document.getElementById("saludo");
    if (saludo) saludo.textContent = "Bienvenido(a), " + CI.datos.usuario.nombre;
  }
  function mostrarAlerta() {
    const texto = document.getElementById("alerta-texto");
    if (texto) texto.textContent = CI.datos.alertaComunitaria;
  }
  function mostrarProximaRecoleccion() {
    const resumen = document.getElementById("recoleccion-resumen");
    const tipo = document.getElementById("recoleccion-tipo");
    if (resumen) resumen.textContent = CI.datos.recoleccion.resumen;
    if (tipo) tipo.textContent = CI.datos.recoleccion.tipo;
  }
  function mostrarDestacados() {
    const contenedor = document.getElementById("destacados");
    if (!contenedor) return;

    const publicadas = CI.almacen.publicacionesPublicadas();
    let elegidas = publicadas.filter(function (publicacion) { return publicacion.destacado; });
    if (elegidas.length === 0) elegidas = publicadas.slice(0, 3);

    const variantes = ["verde", "cielo", "tierra"];
    const diapositivas = elegidas.map(function (publicacion, posicion) {
      return {
        titulo: publicacion.titulo,
        descripcion: CI.utiles.resumir(publicacion.descripcion, 110),
        etiqueta: CI.datos.etiquetasTipo[publicacion.tipo] + " · " + CI.utiles.formatearFecha(publicacion.fechaPublicacion),
        variante: variantes[posicion % variantes.length],
        icono: "📰"
      };
    });

    CI.slider.crear(contenedor, diapositivas);
  }
  function mostrarRecientes() {
    const lista = document.getElementById("recientes-lista");
    if (!lista) return;

    const recientes = CI.almacen.publicacionesPublicadas().slice(0, 3);
    if (recientes.length === 0) {
      lista.innerHTML = '<p class="vacio">Todavía no hay novedades publicadas.</p>';
      return;
    }

    lista.innerHTML = recientes.map(function (publicacion) {
      return '<a class="tarjeta reveal noticia" href="novedades.html">' +
        '<div class="imagen-marcador miniatura" aria-hidden="true">📰</div>' +
        '<div class="noticia-texto">' +
        "<h3>" + esc(publicacion.titulo) + "</h3>" +
        '<p class="texto-suave">' + esc(CI.utiles.resumir(publicacion.descripcion, 60)) + "</p>" +
        '<span class="noticia-fecha">' + esc(CI.utiles.formatearFecha(publicacion.fechaPublicacion)) + "</span>" +
        "</div></a>";
    }).join("");

    CI.interfaz.revelar(lista);
  }
  // Filtra las publicaciones vigentes de tipo "promocion" desde LocalStorage y muestra hasta tres tarjetas.
  function mostrarPromociones() {
    const lista = document.getElementById("promociones-lista");
    if (!lista) return;

    const promociones = CI.almacen.publicacionesPublicadas().filter(function (publicacion) {
      return publicacion.tipo === "promocion";
    }).slice(0, 3);

    if (promociones.length === 0) {
      lista.innerHTML = '<p class="vacio">No hay promociones vigentes por ahora.</p>';
      return;
    }

    lista.innerHTML = promociones.map(function (promo) {
      const detalle = promo.precio ? " · " + promo.precio : "";
      return '<a class="tarjeta reveal noticia" href="novedades.html">' +
        '<div class="imagen-marcador miniatura" aria-hidden="true">🏷️</div>' +
        '<div class="noticia-texto">' +
        "<h3>" + esc(promo.titulo) + "</h3>" +
        '<p class="texto-suave">' + esc(CI.utiles.resumir(promo.descripcion, 60)) + "</p>" +
        '<span class="noticia-fecha">' + esc(CI.utiles.formatearFecha(promo.fechaPublicacion) + detalle) + "</span>" +
        "</div></a>";
    }).join("");

    CI.interfaz.revelar(lista);
  }
  function mostrarBienvenidaSiCorresponde() {
    const clave = CI.config.claves.bienvenidaVista;
    try {
      if (sessionStorage.getItem(clave)) return;
      sessionStorage.setItem(clave, "1");
    } catch (error) {
      console.warn("No pude leer sessionStorage:", error);
    }

    CI.interfaz.abrirModal(
      "Bienvenido(a) a " + CI.config.nombreApp,
      '<p>' + esc(CI.datos.bienvenida) + '</p>' +
      '<button class="boton boton-primario boton-bloque" type="button" data-cerrar-modal>Entendido</button>'
    );
  }

  return { iniciar };
})();
