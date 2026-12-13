/* perfil.js
 * Maneja la pantalla de Perfil: muestra los datos del usuario, te deja editar
 * tu info personal, ver avisos del distrito, cambiar opciones y cerrar sesion. */

window.CI = window.CI || {};
CI.paginas = CI.paginas || {};

CI.paginas.perfil = (function () {
  const claves = CI.config.claves;
  const esc = CI.utiles.escapar;

  function obtenerPerfil() {
    const sesion = CI.almacen.sesionActiva();
    const guardado = CI.almacen.leer(claves.perfilPersonal, null);
    if (guardado) return guardado;
    return {
      nombre: sesion && sesion.correo ? sesion.correo.split("@")[0] : CI.datos.perfil.nombre,
      correo: sesion && sesion.correo ? sesion.correo : CI.datos.perfil.correo,
      sector: "Olá Cabecera",
      telefono: "6400-0000"
    };
  }

  // Pone tus iniciales, nombre, correo y sector arriba en la pagina
  function pintarCabecera() {
    const datos = obtenerPerfil();
    const iniciales = String(datos.nombre || "AG").trim().slice(0, 2).toUpperCase();
    const asignar = function (id, texto) {
      const elemento = document.getElementById(id);
      if (elemento) elemento.textContent = texto;
    };
    asignar("perfil-iniciales", iniciales);
    asignar("perfil-nombre", datos.nombre);
    asignar("perfil-correo", datos.correo + " · " + (datos.sector || "Distrito de Olá"));
  }

  function iniciar() {
    pintarCabecera();
    document.getElementById("btn-mis-datos").addEventListener("click", abrirMisDatos);
    document.getElementById("btn-notificaciones-perfil").addEventListener("click", abrirNotificaciones);
    document.getElementById("btn-configuracion").addEventListener("click", abrirConfiguracion);
    document.getElementById("btn-cerrar-sesion").addEventListener("click", cerrarSesion);
  }

  // Abre una ventanita para cambiar tu nombre, sector y telefono
  function abrirMisDatos() {
    const datos = obtenerPerfil();
    const formulario = document.createElement("form");
    formulario.className = "formulario";
    formulario.noValidate = true;
    formulario.innerHTML =
      '<div class="campo"><label for="perfil-edit-nombre">Nombre completo</label>' +
      '<input id="perfil-edit-nombre" name="nombre" type="text" value="' + esc(datos.nombre) + '"></div>' +
      '<div class="campo"><label for="perfil-edit-correo">Correo electrónico</label>' +
      '<input id="perfil-edit-correo" name="correo" type="email" value="' + esc(datos.correo) + '"></div>' +
      '<div class="campo"><label for="perfil-edit-sector">Sector / Corregimiento</label>' +
      '<select id="perfil-edit-sector" name="sector">' +
      ["Olá Cabecera", "El Copé", "El Palmar", "El Picacho", "La Pava"].map(function (s) {
        return '<option value="' + s + '"' + (s === datos.sector ? " selected" : "") + ">" + s + "</option>";
      }).join("") + "</select></div>" +
      '<div class="campo"><label for="perfil-edit-tel">Teléfono</label>' +
      '<input id="perfil-edit-tel" name="telefono" type="tel" value="' + esc(datos.telefono || "") + '"></div>' +
      '<button class="boton boton-primario boton-bloque" type="submit">Guardar cambios</button>';

    formulario.addEventListener("submit", function (evento) {
      evento.preventDefault();
      const actualizado = {
        nombre: formulario.elements.nombre.value.trim() || datos.nombre,
        correo: formulario.elements.correo.value.trim() || datos.correo,
        sector: formulario.elements.sector.value,
        telefono: formulario.elements.telefono.value.trim()
      };
      CI.almacen.guardar(claves.perfilPersonal, actualizado);
      pintarCabecera();
      CI.interfaz.cerrarModal();
      CI.interfaz.aviso("Datos personales actualizados.");
    });

    CI.interfaz.abrirModal("Mis datos", formulario);
  }

  // Abre una ventanita con los avisos y alertas del distrito
  function abrirNotificaciones() {
    const tarjetas = CI.datos.notificaciones.map(function (n) {
      return '<div class="tarjeta" style="box-shadow:none;border:1px solid var(--borde)">' +
        '<strong>' + esc(n.titulo) + '</strong>' +
        '<p class="texto-suave" style="margin:4px 0 0">' + esc(n.detalle) + "</p></div>";
    }).join("");
    CI.interfaz.abrirModal(
      "Notificaciones comunitarias",
      tarjetas + '<button class="boton boton-primario boton-bloque" type="button" data-cerrar-modal>Cerrar</button>'
    );
  }

  // Te deja prender o apagar las preferencias guardadas en tu dispositivo
  function abrirConfiguracion() {
    const recordatorio = CI.almacen.leer(claves.recordatorio, false);
    const contenido =
      '<p class="texto-suave">Opciones de tu cuenta en este dispositivo:</p>' +
      '<label class="casilla"><input type="checkbox" id="cfg-recoleccion"' + (recordatorio ? " checked" : "") + '> Recordatorio de recolección activo</label>' +
      '<button class="boton boton-primario boton-bloque" type="button" id="cfg-guardar">Guardar preferencias</button>';
    const cuerpo = CI.interfaz.abrirModal("Configuración", contenido);
    if (!cuerpo) return;
    cuerpo.querySelector("#cfg-guardar").addEventListener("click", function () {
      const activo = cuerpo.querySelector("#cfg-recoleccion").checked;
      CI.almacen.guardar(claves.recordatorio, activo);
      CI.interfaz.cerrarModal();
      CI.interfaz.aviso("Preferencias guardadas.");
    });
  }

  // Borra la sesion guardada y te regresa a la pantalla de bienvenida
  function cerrarSesion() {
    CI.almacen.borrar(claves.sesion);
    window.location.href = "index.html";
  }

  return { iniciar };
})();
