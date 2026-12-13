/* recoleccion.js
 * Maneja la pantalla de Recoleccion de basura: muestra el horario del sector,
 * arma el calendario del mes marcando el dia de hoy, abre la guia de residuos
 * y guarda si activaste el recordatorio. */

window.CI = window.CI || {};
CI.paginas = CI.paginas || {};

CI.paginas.recoleccion = (function () {
  const claves = CI.config.claves;
  const esc = CI.utiles.escapar;

  function iniciar() {
    mostrarDatos();
    dibujarCalendario();
    dibujarRecordatorio();
    document.getElementById("btn-recordarme").addEventListener("click", alternarRecordatorio);
    document.getElementById("btn-guia-residuos").addEventListener("click", abrirGuiaResiduos);
  }

  function mostrarDatos() {
    const datos = CI.datos.recoleccion;
    const asignar = function (id, texto) {
      const elemento = document.getElementById(id);
      if (elemento) elemento.textContent = texto;
    };
    asignar("rec-zona", datos.zona);
    asignar("rec-cuando", datos.cuandoDetalle);
    asignar("rec-tipos", datos.tipos);
    asignar("rec-recordatorio", datos.recordatorio);
  }

  // Abre la ventanita que explica como separar la basura por colores
  function abrirGuiaResiduos() {
    const lista = CI.datos.guiaResiduos.map(function (item) {
      return '<div class="tarjeta" style="box-shadow:none;border:1px solid var(--borde)">' +
        '<strong>' + esc(item.categoria) + '</strong>' +
        '<p class="texto-suave" style="margin:4px 0 0">' + esc(item.detalle) + '</p></div>';
    }).join("");

    CI.interfaz.abrirModal(
      "Guía de separación de residuos",
      lista + '<button class="boton boton-primario boton-bloque" type="button" data-cerrar-modal>Entendido</button>'
    );
  }

  // Dibuja el calendario del mes actual y marca el dia de hoy en verde
  function dibujarCalendario() {
    const hoy = new Date();
    const anio = hoy.getFullYear();
    const mes = hoy.getMonth();
    const diaDeHoy = hoy.getDate();

    document.getElementById("calendario-titulo").textContent = CI.utiles.nombreMes(mes) + " " + anio;
    const encabezados = ["L", "M", "M", "J", "V", "S", "D"];
    const primerDiaSemana = (new Date(anio, mes, 1).getDay() + 6) % 7;
    const cantidadDias = new Date(anio, mes + 1, 0).getDate();

    let celdas = encabezados.map(function (letra) {
      return '<span class="encabezado-dia">' + letra + "</span>";
    });

    for (let espacio = 0; espacio < primerDiaSemana; espacio++) {
      celdas.push("<span></span>");
    }

    for (let dia = 1; dia <= cantidadDias; dia++) {
      const claseHoy = dia === diaDeHoy ? ' class="dia-hoy"' : "";
      celdas.push("<span" + claseHoy + ">" + dia + "</span>");
    }

    document.getElementById("calendario-dias").innerHTML = celdas.join("");
  }

  function dibujarRecordatorio() {
    const activo = CI.almacen.leer(claves.recordatorio, false);
    const boton = document.getElementById("btn-recordarme");
    boton.textContent = activo ? "⏰ Recordatorio activo" : "⏰ Recordarme";
    boton.setAttribute("aria-pressed", String(activo));
  }

  // Prende o apaga el recordatorio en tu navegador y te muestra un aviso
  function alternarRecordatorio() {
    const activo = !CI.almacen.leer(claves.recordatorio, false);
    CI.almacen.guardar(claves.recordatorio, activo);
    dibujarRecordatorio();
    CI.interfaz.aviso(activo
      ? "Recordatorio guardado en este dispositivo."
      : "Recordatorio desactivado.");
  }

  return { iniciar };
})();
