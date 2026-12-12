/* recoleccion.js
 * Yo controlo la pantalla de Recolección de basura: muestro los datos del próximo servicio,
 * dibujo el calendario del mes actual y guardo el recordatorio en el navegador. */

window.CI = window.CI || {};
CI.paginas = CI.paginas || {};

CI.paginas.recoleccion = (function () {
  const claves = CI.config.claves;
  function iniciar() {
    mostrarDatos();
    dibujarCalendario();
    dibujarRecordatorio();
    document.getElementById("btn-recordarme").addEventListener("click", alternarRecordatorio);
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
