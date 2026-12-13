/* inicio.js
 * Maneja todo lo que ves en la pagina Inicio: el saludo, la alerta roja,
 * el proximo horario de basura, el carrusel, noticias, promociones y el modal de bienvenida. */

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

  // Pone el nombre del usuario (o Vecino de Ola) en el saludo de arriba
  function mostrarSaludo() {
    const saludo = document.getElementById("saludo");
    const sesion = CI.almacen.sesionActiva();
    const nombre = sesion && sesion.correo ? sesion.correo.split("@")[0] : CI.datos.usuario.nombre;
    if (saludo) saludo.textContent = "Bienvenido(a), " + nombre;
  }

  // Pone el texto de la alerta roja destacada en Inicio
  function mostrarAlerta() {
    const texto = document.getElementById("alerta-texto");
    if (texto) texto.textContent = CI.datos.alertaComunitaria;
  }

  // Llena la tarjeta verde con el proximo horario y tipo de basura
  function mostrarProximaRecoleccion() {
    const resumen = document.getElementById("recoleccion-resumen");
    const tipo = document.getElementById("recoleccion-tipo");
    if (resumen) resumen.textContent = CI.datos.recoleccion.resumen;
    if (tipo) tipo.textContent = CI.datos.recoleccion.tipo;
  }

  // Agarra las noticias marcadas como Destacado y se las pasa al carrusel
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
        imagen: publicacion.imagen,
        variante: variantes[posicion % variantes.length],
        icono: "📰"
      };
    });

    CI.slider.crear(contenedor, diapositivas);
  }

  // Pone las 3 publicaciones mas nuevas como tarjetitas compactas
  function mostrarRecientes() {
    const lista = document.getElementById("recientes-lista");
    if (!lista) return;

    const recientes = CI.almacen.publicacionesPublicadas().slice(0, 3);
    if (recientes.length === 0) {
      lista.innerHTML = '<p class="vacio">Todavía no hay novedades publicadas.</p>';
      return;
    }

    lista.innerHTML = recientes.map(function (publicacion) {
      const media = CI.interfaz.bloqueImagen(publicacion.imagen, publicacion.titulo, "miniatura", "📰");
      return '<a class="tarjeta reveal noticia" href="novedades.html">' +
        media +
        '<div class="noticia-texto">' +
        "<h3>" + esc(publicacion.titulo) + "</h3>" +
        '<p class="texto-suave">' + esc(CI.utiles.resumir(publicacion.descripcion, 60)) + "</p>" +
        '<span class="noticia-fecha">' + esc(CI.utiles.formatearFecha(publicacion.fechaPublicacion)) + "</span>" +
        "</div></a>";
    }).join("");

    CI.interfaz.revelar(lista);
  }

  // Muestra hasta 3 ofertas activas con precio viejo tachado, descuento y vigencia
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
      const media = CI.interfaz.bloqueImagen(promo.imagen, promo.titulo, "miniatura", "🏷️", "naranja");
      let preciosHtml = "";
      if (promo.precioPromocional) {
        const regular = promo.precioRegular ? '<span class="precio-tachado">' + CI.utiles.dinero(promo.precioRegular) + "</span>" : "";
        preciosHtml = '<p>' + regular + '<span class="precio-promo">' + CI.utiles.dinero(promo.precioPromocional) + "</span></p>";
      }
      const vigencia = promo.fechaVigencia ? " · Válida hasta " + CI.utiles.formatearFecha(promo.fechaVigencia) : "";
      return '<a class="tarjeta reveal noticia" href="novedades.html">' +
        media +
        '<div class="noticia-texto">' +
        "<h3>" + esc(promo.titulo) + "</h3>" +
        '<p class="texto-suave">' + esc(CI.utiles.resumir(promo.descripcion, 60)) + "</p>" +
        preciosHtml +
        '<span class="noticia-fecha">' + esc(CI.utiles.formatearFecha(promo.fechaPublicacion) + vigencia) + "</span>" +
        "</div></a>";
    }).join("");

    CI.interfaz.revelar(lista);
  }

  // Abre la ventanita de bienvenida solo la primera vez que entras en la sesion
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
      "<p>" + esc(CI.datos.bienvenida) + "</p>" +
      '<button class="boton boton-primario boton-bloque" type="button" data-cerrar-modal>Entendido</button>'
    );
  }

  return { iniciar };
})();
