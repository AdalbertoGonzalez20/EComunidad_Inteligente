/* slider.js
 * Controla el carrusel automatico de noticias e imagenes destacadas en la pagina Inicio.
 * Avanza solo cada pocos segundos, se pausa cuando el usuario pasa el cursor encima
 * y tambien permite cambiar de tarjeta con flechas, puntos o deslizando en celular. */

window.CI = window.CI || {};

CI.slider = (function () {
  // Construye el carrusel dentro de un contenedor usando la lista de diapositivas recibida.
  function crear(contenedor, diapositivas) {
    if (!contenedor) return;
    if (!diapositivas || diapositivas.length === 0) {
      contenedor.hidden = true;
      return;
    }

    const escapar = CI.utiles.escapar;
    contenedor.classList.add("slider");
    contenedor.innerHTML =
      '<div class="slider-pista">' +
      diapositivas.map(function (diapositiva) {
        const media = CI.interfaz.bloqueImagen(
          diapositiva.imagen,
          diapositiva.titulo,
          "",
          diapositiva.icono,
          diapositiva.variante
        );
        return '<article class="slider-diapositiva">' +
          media +
          '<div class="slider-texto">' +
          '<span class="etiqueta etiqueta-verde">' + escapar(diapositiva.etiqueta) + "</span>" +
          "<h3>" + escapar(diapositiva.titulo) + "</h3>" +
          "<p>" + escapar(diapositiva.descripcion) + "</p>" +
          "</div></article>";
      }).join("") +
      "</div>" +
      '<div class="slider-controles">' +
      '<button type="button" class="slider-flecha" data-dir="-1" aria-label="Diapositiva anterior">‹</button>' +
      '<div class="slider-puntos">' +
      diapositivas.map(function (diapositiva, posicion) {
        return '<button type="button" class="punto' + (posicion === 0 ? " activo" : "") + '" data-indice="' + posicion + '" aria-label="Ir a la diapositiva ' + (posicion + 1) + '"></button>';
      }).join("") +
      "</div>" +
      '<button type="button" class="slider-flecha" data-dir="1" aria-label="Diapositiva siguiente">›</button>' +
      "</div>";

    const pista = contenedor.querySelector(".slider-pista");
    const puntos = Array.from(contenedor.querySelectorAll(".punto"));
    let indiceActual = 0;
    let temporizador = null;
    let inicioX = null;

    // Mueve la pista horizontalmente hasta la diapositiva elegida.
    function ir(nuevoIndice) {
      const total = diapositivas.length;
      indiceActual = ((nuevoIndice % total) + total) % total;
      pista.style.transform = "translateX(" + (-indiceActual * 100) + "%)";
      puntos.forEach(function (punto, posicion) {
        punto.classList.toggle("activo", posicion === indiceActual);
      });
    }

    function iniciarAutomatico() {
      detener();
      temporizador = window.setInterval(function () {
        ir(indiceActual + 1);
      }, CI.config.duracionSlider);
    }

    function detener() {
      if (temporizador !== null) {
        window.clearInterval(temporizador);
        temporizador = null;
      }
    }

    contenedor.addEventListener("click", function (evento) {
      const flecha = evento.target.closest("[data-dir]");
      const punto = evento.target.closest("[data-indice]");
      if (flecha) ir(indiceActual + Number(flecha.dataset.dir));
      if (punto) ir(Number(punto.dataset.indice));
      if (flecha || punto) iniciarAutomatico();
    });

    contenedor.addEventListener("mouseenter", detener);
    contenedor.addEventListener("mouseleave", iniciarAutomatico);

    contenedor.addEventListener("touchstart", function (evento) {
      inicioX = evento.touches[0].clientX;
      detener();
    }, { passive: true });

    contenedor.addEventListener("touchend", function (evento) {
      if (inicioX === null) return;
      const desplazamiento = evento.changedTouches[0].clientX - inicioX;
      if (Math.abs(desplazamiento) > 40) {
        ir(indiceActual + (desplazamiento < 0 ? 1 : -1));
      }
      inicioX = null;
      iniciarAutomatico();
    });

    iniciarAutomatico();
  }

  return { crear };
})();
