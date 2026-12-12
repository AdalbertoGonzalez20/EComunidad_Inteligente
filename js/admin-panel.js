/* admin-panel.js
 * Yo controlo el panel de administración (requisitos 4.2 y 4.3):
 * muestro un resumen, administro los productos y paquetes, administro las publicaciones
 * (noticias, promociones, eventos y anuncios) con su estado, y consulto los reportes.
 * Todo se guarda en LocalStorage y se ve de inmediato en el sitio público. */

window.CI = window.CI || {};
CI.paginas = CI.paginas || {};

CI.paginas.adminPanel = (function () {
  const claves = CI.config.claves;
  const esc = CI.utiles.escapar;
  const reglas = CI.validar.reglas;
  function iniciar() {
    if (sessionStorage.getItem(claves.adminSesion) !== "activa") {
      window.location.href = "index.html";
      return;
    }

    conectarPestanas();
    conectarProductos();
    conectarPublicaciones();
    conectarReportes();
    document.getElementById("btn-salir-admin").addEventListener("click", salir);

    mostrarSeccion("resumen");
    dibujarTodo();
  }
  function dibujarTodo() {
    dibujarResumen();
    dibujarProductos();
    dibujarPublicaciones();
    dibujarReportes();
  }
  function salir() {
    sessionStorage.removeItem(claves.adminSesion);
    window.location.href = "index.html";
  }

  // ---------- Pestañas ----------
  function conectarPestanas() {
    document.querySelectorAll(".admin-pestana").forEach(function (boton) {
      boton.addEventListener("click", function () {
        mostrarSeccion(boton.dataset.seccion);
      });
    });
  }
  function mostrarSeccion(nombre) {
    document.querySelectorAll(".admin-pestana").forEach(function (boton) {
      boton.setAttribute("aria-selected", String(boton.dataset.seccion === nombre));
    });
    document.querySelectorAll(".admin-seccion").forEach(function (seccion) {
      seccion.hidden = seccion.id !== "seccion-" + nombre;
    });
  }

  // ---------- Resumen ----------
  function dibujarResumen() {
    const publicaciones = leerPublicaciones();
    const cifras = [
      ["Publicaciones publicadas", publicaciones.filter(function (p) { return p.estado === "publicado"; }).length],
      ["Borradores", publicaciones.filter(function (p) { return p.estado === "borrador"; }).length],
      ["Productos y paquetes", leerProductos().length],
      ["Reportes recibidos", CI.almacen.leer(claves.reportes, []).length],
      ["Mensajes de contacto", CI.almacen.leer(claves.contactos, []).length],
      ["Propuestas de reunión", CI.almacen.leer(claves.propuestas, []).length]
    ];

    document.getElementById("resumen-cifras").innerHTML = cifras.map(function (cifra) {
      return '<article class="tarjeta tarjeta-resumen"><strong>' + cifra[1] + "</strong><span>" + esc(cifra[0]) + "</span></article>";
    }).join("");
  }

  // ---------- Productos y paquetes ----------

  function leerProductos() {
    return CI.almacen.leer(claves.productos, []);
  }

  function guardarProductos(lista) {
    CI.almacen.guardar(claves.productos, lista);
    dibujarTodo();
  }
  function conectarProductos() {
    const formulario = document.getElementById("form-producto");
    formulario.noValidate = true;
    formulario.addEventListener("submit", guardarProducto);
    document.getElementById("btn-cancelar-producto").addEventListener("click", limpiarFormularioProducto);

    document.getElementById("tabla-productos").addEventListener("click", function (evento) {
      const boton = evento.target.closest("[data-accion]");
      if (!boton) return;
      if (boton.dataset.accion === "editar-producto") editarProducto(boton.dataset.id);
      if (boton.dataset.accion === "eliminar-producto") eliminarProducto(boton.dataset.id);
    });

    limpiarFormularioProducto();
  }
  function guardarProducto(evento) {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const mensaje = document.getElementById("mensaje-producto");

    const valido = CI.validar.revisar(formulario, [
      { campo: "nombre", validar: reglas.minimo(3), mensaje: "El nombre debe tener al menos 3 caracteres." },
      { campo: "descripcion", validar: reglas.minimo(5), mensaje: "La descripción debe tener al menos 5 caracteres." },
      { campo: "precio", validar: reglas.numeroPositivo, mensaje: "El precio debe ser mayor que cero." }
    ]);

    if (!valido) {
      CI.validar.mostrarMensaje(mensaje, "Revisa los campos marcados.", "error");
      return;
    }

    const identificador = formulario.elements.identificador.value;
    const datos = {
      nombre: formulario.elements.nombre.value.trim(),
      descripcion: formulario.elements.descripcion.value.trim(),
      precio: Number(formulario.elements.precio.value),
      imagen: formulario.elements.imagen.value.trim()
    };

    const lista = leerProductos();
    if (identificador) {
      const posicion = lista.findIndex(function (p) { return p.id === identificador; });
      if (posicion >= 0) lista[posicion] = Object.assign({}, lista[posicion], datos);
    } else {
      lista.push(Object.assign({ id: CI.utiles.nuevoId("prod") }, datos));
    }

    guardarProductos(lista);
    limpiarFormularioProducto();
    CI.interfaz.aviso("Producto guardado.");
  }
  function limpiarFormularioProducto() {
    const formulario = document.getElementById("form-producto");
    formulario.reset();
    formulario.elements.identificador.value = "";
    CI.validar.limpiarFormulario(formulario);
    document.getElementById("mensaje-producto").hidden = true;
    document.getElementById("titulo-form-producto").textContent = "Agregar producto";
  }
  function editarProducto(id) {
    const producto = leerProductos().find(function (p) { return p.id === id; });
    if (!producto) return;

    const formulario = document.getElementById("form-producto");
    formulario.elements.identificador.value = producto.id;
    formulario.elements.nombre.value = producto.nombre;
    formulario.elements.descripcion.value = producto.descripcion;
    formulario.elements.precio.value = producto.precio;
    formulario.elements.imagen.value = producto.imagen || "";
    document.getElementById("titulo-form-producto").textContent = "Editar producto";
    formulario.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function eliminarProducto(id) {
    if (!window.confirm("¿Eliminar este producto?")) return;
    guardarProductos(leerProductos().filter(function (p) { return p.id !== id; }));
    CI.interfaz.aviso("Producto eliminado.");
  }

  function dibujarProductos() {
    const tbody = document.getElementById("tabla-productos");
    const lista = leerProductos();

    if (lista.length === 0) {
      tbody.innerHTML = '<tr><td colspan="3">No hay productos todavía.</td></tr>';
      return;
    }

    tbody.innerHTML = lista.map(function (producto) {
      return "<tr><td>" + esc(producto.nombre) + "</td><td>" + CI.utiles.dinero(producto.precio) + "</td>" +
        '<td><div class="acciones">' +
        '<button type="button" data-accion="editar-producto" data-id="' + esc(producto.id) + '">Editar</button>' +
        '<button type="button" class="peligro" data-accion="eliminar-producto" data-id="' + esc(producto.id) + '">Eliminar</button>' +
        "</div></td></tr>";
    }).join("");
  }

  // ---------- Publicaciones (CMS) ----------

  function leerPublicaciones() {
    return CI.almacen.leer(claves.publicaciones, []);
  }

  function guardarPublicaciones(lista) {
    CI.almacen.guardar(claves.publicaciones, lista);
    dibujarTodo();
  }
  function llenarSelectoresPublicacion() {
    const formulario = document.getElementById("form-publicacion");
    formulario.elements.tipo.innerHTML = Object.keys(CI.datos.etiquetasTipo).map(function (id) {
      return '<option value="' + id + '">' + esc(CI.datos.etiquetasTipo[id]) + "</option>";
    }).join("");
    formulario.elements.categoria.innerHTML = '<option value="">Selecciona una categoría</option>' +
      CI.datos.categoriasPublicacion.map(function (categoria) {
        return '<option value="' + esc(categoria) + '">' + esc(categoria) + "</option>";
      }).join("");
    formulario.elements.estado.innerHTML = Object.keys(CI.datos.etiquetasEstado).map(function (id) {
      return '<option value="' + id + '">' + esc(CI.datos.etiquetasEstado[id]) + "</option>";
    }).join("");
  }
  function actualizarCamposPorTipo() {
    const tipo = document.getElementById("form-publicacion").elements.tipo.value;
    document.getElementById("bloque-promocion").hidden = tipo !== "promocion";
    document.getElementById("bloque-evento").hidden = tipo !== "evento";
    document.getElementById("campo-vigencia").hidden = tipo !== "promocion" && tipo !== "evento";
  }
  function conectarPublicaciones() {
    llenarSelectoresPublicacion();

    const formulario = document.getElementById("form-publicacion");
    formulario.noValidate = true;
    formulario.elements.tipo.addEventListener("change", actualizarCamposPorTipo);
    formulario.addEventListener("submit", guardarPublicacion);
    document.getElementById("btn-cancelar-publicacion").addEventListener("click", limpiarFormularioPublicacion);

    document.getElementById("tabla-publicaciones").addEventListener("click", function (evento) {
      const boton = evento.target.closest("[data-accion]");
      if (!boton) return;
      const accion = boton.dataset.accion;
      const id = boton.dataset.id;
      if (accion === "editar-publicacion") editarPublicacion(id);
      if (accion === "alternar-estado") alternarEstado(id);
      if (accion === "eliminar-publicacion") eliminarPublicacion(id);
    });

    limpiarFormularioPublicacion();
  }
  function guardarPublicacion(evento) {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const mensaje = document.getElementById("mensaje-publicacion");
    const tipo = formulario.elements.tipo.value;

    const listaReglas = [
      { campo: "titulo", validar: reglas.minimo(3), mensaje: "El título debe tener al menos 3 caracteres." },
      { campo: "tipo", validar: reglas.noVacio, mensaje: "Elige el tipo de publicación." },
      { campo: "categoria", validar: reglas.noVacio, mensaje: "Elige una categoría." },
      { campo: "descripcion", validar: reglas.minimo(10), mensaje: "La descripción debe tener al menos 10 caracteres." },
      { campo: "fechaPublicacion", validar: reglas.fecha, mensaje: "Indica la fecha de publicación." },
      { campo: "estado", validar: reglas.noVacio, mensaje: "Elige el estado de la publicación." }
    ];

    if (tipo === "promocion") {
      listaReglas.push(
        { campo: "precioRegular", validar: reglas.numeroPositivo, mensaje: "Escribe el precio regular." },
        { campo: "precioPromocional", validar: reglas.numeroPositivo, mensaje: "Escribe el precio promocional." },
        {
          campo: "precioPromocional",
          validar: function (valor) { return Number(valor) <= Number(formulario.elements.precioRegular.value); },
          mensaje: "El precio promocional no puede ser mayor que el regular."
        }
      );
    }

    if (tipo === "evento") {
      listaReglas.push(
        { campo: "lugar", validar: reglas.noVacio, mensaje: "Indica el lugar del evento." },
        { campo: "fechaHora", validar: reglas.noVacio, mensaje: "Indica la fecha y la hora del evento." }
      );
    }

    if (!CI.validar.revisar(formulario, listaReglas)) {
      CI.validar.mostrarMensaje(mensaje, "Revisa los campos marcados.", "error");
      return;
    }

    const identificador = formulario.elements.identificador.value;
    const anterior = identificador
      ? leerPublicaciones().find(function (p) { return p.id === identificador; })
      : null;
    const esPromocion = tipo === "promocion";
    const esEvento = tipo === "evento";

    const datos = {
      titulo: formulario.elements.titulo.value.trim(),
      tipo: tipo,
      categoria: formulario.elements.categoria.value,
      descripcion: formulario.elements.descripcion.value.trim(),
      imagen: formulario.elements.imagen.value.trim(),
      fechaPublicacion: formulario.elements.fechaPublicacion.value,
      fechaVigencia: esPromocion || esEvento ? formulario.elements.fechaVigencia.value : "",
      estado: formulario.elements.estado.value,
      destacado: formulario.elements.destacado.checked,
      precioRegular: esPromocion ? Number(formulario.elements.precioRegular.value) : null,
      precioPromocional: esPromocion ? Number(formulario.elements.precioPromocional.value) : null,
      asociadoA: esPromocion ? formulario.elements.asociadoA.value.trim() : "",
      lugar: esEvento ? formulario.elements.lugar.value.trim() : "",
      fechaHora: esEvento ? formulario.elements.fechaHora.value.trim() : "",
      etiqueta: anterior ? anterior.etiqueta : ""
    };

    const lista = leerPublicaciones();
    if (anterior) {
      const posicion = lista.findIndex(function (p) { return p.id === identificador; });
      lista[posicion] = Object.assign({}, anterior, datos);
    } else {
      lista.unshift(Object.assign({ id: CI.utiles.nuevoId("pub") }, datos));
    }

    guardarPublicaciones(lista);
    limpiarFormularioPublicacion();
    CI.interfaz.aviso("Publicación guardada.");
  }
  function limpiarFormularioPublicacion() {
    const formulario = document.getElementById("form-publicacion");
    formulario.reset();
    formulario.elements.identificador.value = "";
    formulario.elements.fechaPublicacion.value = CI.utiles.fechaHoy();
    CI.validar.limpiarFormulario(formulario);
    document.getElementById("mensaje-publicacion").hidden = true;
    document.getElementById("titulo-form-publicacion").textContent = "Nueva publicación";
    actualizarCamposPorTipo();
  }
  function editarPublicacion(id) {
    const publicacion = leerPublicaciones().find(function (p) { return p.id === id; });
    if (!publicacion) return;

    const formulario = document.getElementById("form-publicacion");
    const rellenar = function (campo, valor) {
      formulario.elements[campo].value = valor === null || valor === undefined ? "" : valor;
    };

    rellenar("identificador", publicacion.id);
    rellenar("titulo", publicacion.titulo);
    rellenar("tipo", publicacion.tipo);
    rellenar("categoria", publicacion.categoria);
    rellenar("descripcion", publicacion.descripcion);
    rellenar("imagen", publicacion.imagen);
    rellenar("fechaPublicacion", publicacion.fechaPublicacion);
    rellenar("fechaVigencia", publicacion.fechaVigencia);
    rellenar("estado", publicacion.estado);
    rellenar("precioRegular", publicacion.precioRegular);
    rellenar("precioPromocional", publicacion.precioPromocional);
    rellenar("asociadoA", publicacion.asociadoA);
    rellenar("lugar", publicacion.lugar);
    rellenar("fechaHora", publicacion.fechaHora);
    formulario.elements.destacado.checked = Boolean(publicacion.destacado);

    document.getElementById("titulo-form-publicacion").textContent = "Editar publicación";
    actualizarCamposPorTipo();
    formulario.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function alternarEstado(id) {
    const lista = leerPublicaciones();
    const publicacion = lista.find(function (p) { return p.id === id; });
    if (!publicacion) return;

    publicacion.estado = publicacion.estado === "publicado" ? "inactivo" : "publicado";
    guardarPublicaciones(lista);
    CI.interfaz.aviso(publicacion.estado === "publicado" ? "Publicación visible en el sitio." : "Publicación ocultada.");
  }
  function eliminarPublicacion(id) {
    if (!window.confirm("¿Eliminar esta publicación?")) return;
    guardarPublicaciones(leerPublicaciones().filter(function (p) { return p.id !== id; }));
    CI.interfaz.aviso("Publicación eliminada.");
  }

  function dibujarPublicaciones() {
    const tbody = document.getElementById("tabla-publicaciones");
    const lista = leerPublicaciones();

    if (lista.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5">No hay publicaciones todavía.</td></tr>';
      return;
    }

    tbody.innerHTML = lista.map(function (publicacion) {
      const esPublicada = publicacion.estado === "publicado";
      const destacado = publicacion.destacado ? ' <span class="etiqueta etiqueta-naranja">Destacado</span>' : "";
      return "<tr>" +
        "<td>" + esc(publicacion.titulo) + destacado + "</td>" +
        "<td>" + esc(CI.datos.etiquetasTipo[publicacion.tipo] || publicacion.tipo) + "</td>" +
        '<td><span class="etiqueta ' + (esPublicada ? "etiqueta-verde" : "etiqueta-gris") + '">' +
        esc(CI.datos.etiquetasEstado[publicacion.estado] || publicacion.estado) + "</span></td>" +
        "<td>" + (esc(CI.utiles.formatearFecha(publicacion.fechaPublicacion)) || "—") + "</td>" +
        '<td><div class="acciones">' +
        '<button type="button" data-accion="editar-publicacion" data-id="' + esc(publicacion.id) + '">Editar</button>' +
        '<button type="button" data-accion="alternar-estado" data-id="' + esc(publicacion.id) + '">' + (esPublicada ? "Despublicar" : "Publicar") + "</button>" +
        '<button type="button" class="peligro" data-accion="eliminar-publicacion" data-id="' + esc(publicacion.id) + '">Eliminar</button>' +
        "</div></td></tr>";
    }).join("");
  }

  // ---------- Reportes ----------
  function conectarReportes() {
    document.getElementById("tabla-reportes").addEventListener("change", function (evento) {
      if (evento.target.dataset.accion !== "estado-reporte") return;
      cambiarEstadoReporte(evento.target.dataset.id, evento.target.value);
    });
  }
  function cambiarEstadoReporte(id, nuevoEstado) {
    const reportes = CI.almacen.leer(claves.reportes, []);
    const reporte = reportes.find(function (r) { return r.id === id; });
    if (!reporte) return;

    reporte.estado = nuevoEstado;
    CI.almacen.guardar(claves.reportes, reportes);
    dibujarResumen();
    CI.interfaz.aviso("Estado actualizado a " + nuevoEstado + ".");
  }

  function dibujarReportes() {
    const tbody = document.getElementById("tabla-reportes");
    const lista = CI.almacen.leer(claves.reportes, []);

    if (lista.length === 0) {
      tbody.innerHTML = '<tr><td colspan="4">Todavía no hay reportes.</td></tr>';
      return;
    }

    tbody.innerHTML = lista.map(function (reporte) {
      const opciones = CI.datos.estadosReporte.map(function (estado) {
        return '<option value="' + esc(estado) + '"' + (estado === reporte.estado ? " selected" : "") + ">" + esc(estado) + "</option>";
      }).join("");
      return "<tr><td>" + esc(reporte.categoria) + "</td>" +
        "<td>" + esc(CI.utiles.resumir(reporte.descripcion, 80)) + "</td>" +
        "<td>" + esc(CI.utiles.formatearFecha(reporte.fecha)) + "</td>" +
        '<td><select data-accion="estado-reporte" data-id="' + esc(reporte.id) + '" aria-label="Estado del reporte">' +
        opciones + "</select></td></tr>";
    }).join("");
  }

  return { iniciar };
})();
