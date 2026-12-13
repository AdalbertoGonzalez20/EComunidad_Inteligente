/* interfaz.js
 * Arma las piezas compartidas que ves en todas las pantallas:
 * barra de arriba, menu hamburguesa, barra inferior en celular, pie de pagina,
 * avisos flotantes y ventanas emergentes. */

window.CI = window.CI || {};

CI.interfaz = (function () {
  const opcionesMenu = [
    { texto: "Inicio", icono: "🏠", enlace: "inicio.html" },
    { texto: "Novedades", icono: "📰", enlace: "novedades.html" },
    { texto: "Servicios", icono: "🧰", enlace: "servicios.html" },
    { texto: "Reuniones", icono: "👥", enlace: "reuniones.html" },
    { texto: "Reportes", icono: "🚩", enlace: "reporte.html" },
    { texto: "Mapa de reportes", icono: "🗺️", enlace: "mapa.html" },
    { texto: "Recolección de basura", icono: "🗑️", enlace: "recoleccion.html" },
    { texto: "Tienda", icono: "🛒", enlace: "tienda.html" },
    { texto: "Juego educativo", icono: "🎮", enlace: "juego.html" },
    { texto: "Sobre nosotros", icono: "ℹ️", enlace: "nosotros.html" },
    { texto: "Contacto", icono: "✉️", enlace: "contacto.html" },
    { texto: "Perfil", icono: "👤", enlace: "perfil.html" },
    { texto: "Administración", icono: "🔐", enlace: "admin/index.html" }
  ];

  // Enlaces visibles en la barra superior cuando se abre en computadora.
  const opcionesEscritorio = [
    { texto: "Inicio", enlace: "inicio.html" },
    { texto: "Novedades", enlace: "novedades.html" },
    { texto: "Servicios", enlace: "servicios.html" },
    { texto: "Reuniones", enlace: "reuniones.html" },
    { texto: "Reportes", enlace: "reporte.html" },
    { texto: "Mapa", enlace: "mapa.html" },
    { texto: "Tienda", enlace: "tienda.html" },
    { texto: "Juego", enlace: "juego.html" },
    { texto: "Nosotros", enlace: "nosotros.html" },
    { texto: "Contacto", enlace: "contacto.html" },
    { texto: "Admin", enlace: "admin/index.html" }
  ];

  // Botones fijos en la parte inferior de la pantalla en celular.
  const opcionesBarra = [
    { texto: "Inicio", icono: "🏠", enlace: "inicio.html" },
    { texto: "Novedades", icono: "📰", enlace: "novedades.html" },
    { texto: "Servicios", icono: "🧰", enlace: "servicios.html" },
    { texto: "Reportes", icono: "🚩", enlace: "reporte.html" },
    { texto: "Perfil", icono: "👤", enlace: "perfil.html" }
  ];

  // Pone una foto real si hay ruta, o un cuadro de color con icono si no tiene imagen
  function bloqueImagen(ruta, textoAlternativo, claseExtra, iconoRespaldo, variante) {
    const esc = CI.utiles.escapar;
    const clase = claseExtra ? " " + esc(claseExtra) : "";
    const fondo = variante ? " " + esc(variante) : "";
    if (ruta) {
      return '<img class="imagen-real' + clase + '" src="' + esc(ruta) + '" alt="' + esc(textoAlternativo || "") +
        '" loading="lazy">';
    }
    return '<div class="imagen-marcador' + fondo + clase + '" aria-hidden="true">' + esc(iconoRespaldo || "📰") + "</div>";
  }

  // Arma la barra de arriba con el boton de menu, el logo y los enlaces de escritorio
  function crearCabecera() {
    const actual = CI.utiles.paginaActual();
    const enlacesEscritorio = opcionesEscritorio.map(function (opcion) {
      const atributos = opcion.enlace === actual ? ' class="activo" aria-current="page"' : "";
      return '<a href="' + opcion.enlace + '"' + atributos + ">" + opcion.texto + "</a>";
    }).join("");

    const cabecera = document.createElement("header");
    cabecera.className = "encabezado";
    cabecera.innerHTML =
      '<button class="btn-icono" id="btn-menu" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="menu-lateral">☰</button>' +
      '<a class="marca" href="inicio.html"><img class="marca-logo" src="imagenes/logo.jpg" alt=""><span>' + CI.config.nombreApp + "</span></a>" +
      '<nav class="menu-escritorio" aria-label="Menú principal de escritorio">' + enlacesEscritorio + "</nav>" +
      '<button class="btn-icono" id="btn-notificaciones" type="button" aria-label="Notificaciones">🔔</button>';
    return cabecera;
  }

  // Arma el menu lateral deslizable que se abre con el boton de tres rayas
  function crearMenu() {
    const fragmento = document.createDocumentFragment();

    const superposicion = document.createElement("div");
    superposicion.className = "superposicion";
    superposicion.id = "superposicion";
    superposicion.hidden = true;

    const menu = document.createElement("nav");
    menu.className = "menu-lateral";
    menu.id = "menu-lateral";
    menu.setAttribute("aria-label", "Menú principal");
    menu.innerHTML =
      '<h2 class="menu-titulo">' + CI.config.nombreApp + "</h2>" +
      '<ul class="menu-lista">' +
      opcionesMenu.map(function (opcion) {
        return '<li><a href="' + opcion.enlace + '"><span aria-hidden="true">' + opcion.icono + "</span> " + opcion.texto + "</a></li>";
      }).join("") +
      "</ul>";

    fragmento.appendChild(superposicion);
    fragmento.appendChild(menu);
    return fragmento;
  }

  function crearBarraInferior() {
    const barra = document.createElement("nav");
    barra.className = "barra-inferior";
    barra.setAttribute("aria-label", "Navegación inferior");
    const actual = CI.utiles.paginaActual();
    barra.innerHTML = opcionesBarra.map(function (opcion) {
      const esActiva = opcion.enlace === actual;
      const atributos = esActiva ? ' class="activo" aria-current="page"' : "";
      return '<a href="' + opcion.enlace + '"' + atributos + '><span class="barra-icono" aria-hidden="true">' +
        opcion.icono + '</span><span>' + opcion.texto + "</span></a>";
    }).join("");
    return barra;
  }

  // Construye el pie de pagina de tres columnas al final del sitio.
  function crearPie() {
    const pie = document.createElement("footer");
    pie.className = "pie";
    pie.innerHTML =
      '<div class="pie-columnas">' +
      "<section><h3>" + CI.config.nombreApp + "</h3><p>" + CI.utiles.escapar(CI.datos.eslogan) + "</p></section>" +
      '<section><h3>Enlaces</h3><ul>' +
      '<li><a href="novedades.html">Novedades</a></li>' +
      '<li><a href="reuniones.html">Reuniones</a></li>' +
      '<li><a href="tienda.html">Tienda</a></li>' +
      '<li><a href="juego.html">Juego educativo</a></li>' +
      "</ul></section>" +
      '<section><h3>Contacto y gestión</h3><ul>' +
      '<li><a href="contacto.html">Formulario de contacto</a></li>' +
      '<li><a href="contacto.html#preguntas">Preguntas frecuentes</a></li>' +
      '<li><a href="nosotros.html">Sobre nosotros</a></li>' +
      '<li><a href="admin/index.html">Panel administrativo</a></li>' +
      "</ul></section>" +
      "</div>";
    return pie;
  }

  function crearAvisosYModal() {
    const avisos = document.createElement("div");
    avisos.id = "avisos";
    avisos.className = "avisos";
    avisos.setAttribute("aria-live", "polite");

    const modal = document.createElement("div");
    modal.id = "modal";
    modal.className = "modal";
    modal.hidden = true;
    modal.innerHTML =
      '<div class="modal-caja" role="dialog" aria-modal="true" aria-labelledby="modal-titulo">' +
      '<div class="modal-encabezado"><h2 id="modal-titulo"></h2>' +
      '<button class="btn-icono" type="button" data-cerrar-modal aria-label="Cerrar">✕</button></div>' +
      '<div id="modal-cuerpo" class="modal-cuerpo"></div>' +
      "</div>";

    document.body.appendChild(avisos);
    document.body.appendChild(modal);
  }

  // Abre o cierra el menu lateral en pantallas pequenas
  function alternarMenu(abrir) {
    const menu = document.getElementById("menu-lateral");
    const fondo = document.getElementById("superposicion");
    const boton = document.getElementById("btn-menu");
    if (!menu || !fondo || !boton) return;

    const debeAbrir = typeof abrir === "boolean" ? abrir : !menu.classList.contains("abierto");
    menu.classList.toggle("abierto", debeAbrir);
    fondo.hidden = !debeAbrir;
    boton.setAttribute("aria-expanded", String(debeAbrir));
  }

  // Saca un mensajito rapido arriba en la pantalla que desaparece solo
  function aviso(mensaje, tipo) {
    const contenedor = document.getElementById("avisos");
    if (!contenedor) return;

    const nodo = document.createElement("div");
    nodo.className = "aviso" + (tipo === "error" ? " aviso-error" : "");
    nodo.setAttribute("role", "status");
    nodo.textContent = mensaje;
    contenedor.appendChild(nodo);

    window.setTimeout(function () { nodo.classList.add("salir"); }, CI.config.duracionAviso);
    window.setTimeout(function () { nodo.remove(); }, CI.config.duracionAviso + 400);
  }

  // Abre una ventanita centrada con el titulo y contenido que le mandes
  function abrirModal(titulo, contenido) {
    const modal = document.getElementById("modal");
    const cuerpo = document.getElementById("modal-cuerpo");
    if (!modal || !cuerpo) return null;

    document.getElementById("modal-titulo").textContent = titulo;
    if (typeof contenido === "string") {
      cuerpo.innerHTML = contenido;
    } else {
      cuerpo.innerHTML = "";
      cuerpo.appendChild(contenido);
    }

    modal.hidden = false;
    const primerControl = cuerpo.querySelector("input, select, textarea, button");
    if (primerControl) primerControl.focus();
    return cuerpo;
  }

  function cerrarModal() {
    const modal = document.getElementById("modal");
    if (modal) modal.hidden = true;
  }

  // Hace que las tarjetas vayan apareciendo suave conforme bajas por la pagina
  function revelar(raiz) {
    const elementos = (raiz || document).querySelectorAll(".reveal:not(.visible)");
    if (!("IntersectionObserver" in window)) {
      elementos.forEach(function (elemento) { elemento.classList.add("visible"); });
      return;
    }

    const observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observador.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.12 });

    elementos.forEach(function (elemento) { observador.observe(elemento); });
  }

  function configurarEventos() {
    document.addEventListener("click", function (evento) {
      const origen = evento.target;

      const elementoAviso = origen.closest("[data-aviso]");
      if (elementoAviso) {
        evento.preventDefault();
        aviso(elementoAviso.dataset.aviso);
        return;
      }

      if (origen.closest("[data-cerrar-modal]") || origen.id === "modal") {
        cerrarModal();
        return;
      }

      if (origen.closest("#btn-menu")) {
        alternarMenu();
        return;
      }

      if (origen.closest("#superposicion") || origen.closest(".menu-lateral a")) {
        alternarMenu(false);
        return;
      }

      const botonChat = origen.closest("[data-abrir-chat]");
      if (botonChat && CI.chatbot) {
        evento.preventDefault();
        CI.chatbot.abrir();
        return;
      }

      if (origen.closest("#btn-notificaciones")) {
        const lista = (CI.datos.notificaciones || []).map(function (n) {
          return '<div class="tarjeta" style="box-shadow:none;border:1px solid var(--borde)"><strong>' +
            CI.utiles.escapar(n.titulo) + '</strong><p class="texto-suave" style="margin:4px 0 0">' +
            CI.utiles.escapar(n.detalle) + "</p></div>";
        }).join("");
        abrirModal("Avisos de la comunidad", lista + '<button class="boton boton-primario boton-bloque" type="button" data-cerrar-modal>Entendido</button>');
      }
    });

    document.addEventListener("keydown", function (evento) {
      if (evento.key !== "Escape") return;
      cerrarModal();
      alternarMenu(false);
      if (CI.chatbot) CI.chatbot.cerrar();
    });

    window.addEventListener("scroll", function () {
      const cabecera = document.querySelector(".encabezado");
      if (cabecera) cabecera.classList.toggle("encogido", window.scrollY > 24);
    }, { passive: true });
  }

  // Mete todas las piezas compartidas en cuanto abre cualquier pagina del sitio
  function montar() {
    document.documentElement.classList.add("js-activo");
    crearAvisosYModal();

    const cuerpo = document.body;
    if (cuerpo.dataset.barra !== "no") {
      const movil = document.getElementById("movil");
      if (movil) {
        movil.insertBefore(crearCabecera(), movil.firstChild);
        movil.querySelector("main").appendChild(crearPie());
        movil.appendChild(crearBarraInferior());
      }
      document.body.appendChild(crearMenu());
      if (cuerpo.dataset.chat !== "no" && CI.chatbot) CI.chatbot.montar();
    }

    configurarEventos();
    revelar(document);
  }

  return {
    montar,
    aviso,
    abrirModal,
    cerrarModal,
    alternarMenu,
    revelar,
    bloqueImagen
  };
})();
