/* tienda.js
 * Maneja la tienda de productos locales: dibuja el catalogo del CMS,
 * arma el carrito (agregar, sumar, restar, quitar), saca cuentas y simula la compra. */

window.CI = window.CI || {};
CI.paginas = CI.paginas || {};

CI.paginas.tienda = (function () {
  const claves = CI.config.claves;
  const esc = CI.utiles.escapar;

  function iniciar() {
    dibujarProductos();
    dibujarCarrito();

    document.getElementById("lista-productos").addEventListener("click", function (evento) {
      const boton = evento.target.closest("[data-agregar]");
      if (boton) agregarAlCarrito(boton.dataset.agregar);
    });

    document.getElementById("carrito-lista").addEventListener("click", function (evento) {
      const boton = evento.target.closest("[data-accion]");
      if (boton) cambiarCarrito(boton.dataset.accion, boton.dataset.id);
    });

    document.getElementById("btn-finalizar").addEventListener("click", abrirConfirmacion);
  }

  function productos() {
    return CI.almacen.leer(claves.productos, []);
  }

  function carrito() {
    return CI.almacen.leer(claves.carrito, []);
  }

  function guardarCarrito(lista) {
    CI.almacen.guardar(claves.carrito, lista);
    dibujarCarrito();
  }

  // Suma las cantidades y multiplica por el precio para sacar el total a pagar
  function calcularTotales(lista) {
    return lista.reduce(function (acumulado, item) {
      acumulado.unidades += item.cantidad;
      acumulado.subtotal += item.precio * item.cantidad;
      return acumulado;
    }, { unidades: 0, subtotal: 0 });
  }

  // Dibuja todas las tarjetas de la tienda con su foto, precio y boton Agregar
  function dibujarProductos() {
    const contenedor = document.getElementById("lista-productos");
    const lista = productos();

    if (lista.length === 0) {
      contenedor.innerHTML = '<p class="vacio">No hay productos publicados.</p>';
      return;
    }

    contenedor.innerHTML = lista.map(function (producto) {
      const media = producto.imagen
        ? '<img class="producto-imagen" src="' + esc(producto.imagen) + '" alt="' + esc(producto.nombre) + '" loading="lazy">'
        : '<div class="imagen-marcador cielo" aria-hidden="true">🛍️</div>';

      return '<article class="tarjeta producto reveal">' +
        media +
        "<h3>" + esc(producto.nombre) + "</h3>" +
        '<p class="texto-suave">' + esc(producto.descripcion) + "</p>" +
        '<div class="fila-entre"><strong>' + CI.utiles.dinero(producto.precio) + "</strong>" +
        '<button class="boton boton-primario boton-pequeno" type="button" data-agregar="' + esc(producto.id) + '">Agregar</button></div>' +
        "</article>";
    }).join("");

    CI.interfaz.revelar(contenedor);
  }

  // Mete un producto al carrito o le suma 1 si ya lo habias agregado antes
  function agregarAlCarrito(id) {
    const producto = productos().find(function (posible) { return posible.id === id; });
    if (!producto) return;

    const lista = carrito();
    const existente = lista.find(function (item) { return item.id === id; });
    if (existente) {
      existente.cantidad += 1;
    } else {
      lista.push({ id: producto.id, nombre: producto.nombre, precio: Number(producto.precio), cantidad: 1 });
    }

    guardarCarrito(lista);
    CI.interfaz.aviso(producto.nombre + " agregado al carrito.");
  }

  // Maneja los botones +, - y el basurero para cambiar cantidades o quitar del carrito
  function cambiarCarrito(accion, id) {
    let lista = carrito();
    const item = lista.find(function (posible) { return posible.id === id; });
    if (!item) return;

    if (accion === "sumar") item.cantidad += 1;
    if (accion === "restar") item.cantidad = Math.max(1, item.cantidad - 1);
    if (accion === "quitar") lista = lista.filter(function (posible) { return posible.id !== id; });

    guardarCarrito(lista);
  }

  // Actualiza la lista del carrito, cuantos articulos llevas, el subtotal y el total
  function dibujarCarrito() {
    const lista = carrito();
    const contenedor = document.getElementById("carrito-lista");

    if (lista.length === 0) {
      contenedor.innerHTML = '<li class="vacio">Tu carrito está vacío.</li>';
    } else {
      contenedor.innerHTML = lista.map(function (item) {
        return '<li class="carrito-linea">' +
          "<div><strong>" + esc(item.nombre) + "</strong><br>" +
          '<small class="texto-suave">' + CI.utiles.dinero(item.precio) + " c/u</small></div>" +
          '<button type="button" data-accion="quitar" data-id="' + esc(item.id) + '" aria-label="Quitar ' + esc(item.nombre) + '">🗑️</button>' +
          '<div class="control-cantidad">' +
          '<button type="button" data-accion="restar" data-id="' + esc(item.id) + '" aria-label="Restar una unidad">−</button>' +
          "<span>" + item.cantidad + "</span>" +
          '<button type="button" data-accion="sumar" data-id="' + esc(item.id) + '" aria-label="Sumar una unidad">+</button>' +
          "</div>" +
          '<div class="carrito-importe">' + CI.utiles.dinero(item.precio * item.cantidad) + "</div>" +
          "</li>";
      }).join("");
    }

    const totales = calcularTotales(lista);
    document.getElementById("carrito-cantidad").textContent = totales.unidades + " artículo(s) en el carrito";
    document.getElementById("carrito-subtotal").textContent = CI.utiles.dinero(totales.subtotal);
    document.getElementById("carrito-total").textContent = CI.utiles.dinero(totales.subtotal);
    document.getElementById("btn-finalizar").disabled = lista.length === 0;
  }

  // Abre el resumen de compra para confirmar antes de simular el pedido
  function abrirConfirmacion() {
    const lista = carrito();
    if (lista.length === 0) return;

    const totales = calcularTotales(lista);
    const contenido = document.createElement("div");
    contenido.className = "modal-cuerpo";
    contenido.innerHTML =
      "<p>Revisa el resumen de tu compra antes de confirmar.</p>" +
      "<p><strong>Artículos:</strong> " + totales.unidades + "</p>" +
      "<p><strong>Total:</strong> " + CI.utiles.dinero(totales.subtotal) + "</p>" +
      '<p class="texto-suave">Esta compra es simulada: no se realiza ningún cobro real.</p>' +
      '<button type="button" class="boton boton-primario boton-bloque" id="confirmar-compra">Confirmar compra simulada</button>';

    CI.interfaz.abrirModal("Confirmar compra", contenido);
    document.getElementById("confirmar-compra").addEventListener("click", confirmarCompra);
  }

  // Vacia el carrito cuando confirmas la compra y te da un aviso de gracias
  function confirmarCompra() {
    CI.almacen.guardar(claves.carrito, []);
    CI.interfaz.cerrarModal();
    dibujarCarrito();
    CI.interfaz.aviso("Compra simulada confirmada. ¡Gracias por apoyar a los productores locales!", "exito");
  }

  return { iniciar };
})();
