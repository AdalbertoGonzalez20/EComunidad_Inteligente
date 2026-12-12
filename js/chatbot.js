/* chatbot.js
 * Yo creo un asistente sencillo que responde según palabras clave.
 * Está disponible en todas las páginas con la barra de la aplicación.
 * Yo no uso inteligencia artificial: solo busco palabras en la lista de datos.js. */

window.CI = window.CI || {};

CI.chatbot = (function () {
  let boton = null;
  let panel = null;
  let mensajes = null;
  let formulario = null;
  let campoTexto = null;
  function normalizar(texto) {
    return String(texto || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .trim();
  }
  function buscarRespuesta(texto) {
    const limpio = normalizar(texto);
    const regla = CI.datos.chatbot.find(function (posible) {
      return posible.palabras.some(function (palabra) {
        return limpio.includes(normalizar(palabra));
      });
    });
    return regla || { respuesta: CI.datos.respuestaPorDefecto, enlace: "", etiqueta: "" };
  }
  function agregarBurbuja(texto, quien, enlace, etiqueta) {
    const burbuja = document.createElement("div");
    burbuja.className = "burbuja " + (quien === "usuario" ? "burbuja-usuario" : "burbuja-bot");
    burbuja.textContent = texto;

    if (enlace) {
      const enlaceNodo = document.createElement("a");
      enlaceNodo.href = enlace;
      enlaceNodo.className = "burbuja-enlace";
      enlaceNodo.textContent = etiqueta || "Abrir";
      burbuja.appendChild(enlaceNodo);
    }

    mensajes.appendChild(burbuja);
    mensajes.scrollTop = mensajes.scrollHeight;
  }
  function responder(texto) {
    const limpio = String(texto || "").trim();
    if (!limpio) return;

    agregarBurbuja(limpio, "usuario");
    const resultado = buscarRespuesta(limpio);
    window.setTimeout(function () {
      agregarBurbuja(resultado.respuesta, "bot", resultado.enlace, resultado.etiqueta);
    }, 350);
  }
  function abrir() {
    if (!panel) return;
    panel.hidden = false;
    if (mensajes && !mensajes.dataset.saludo) {
      agregarBurbuja("¡Hola! Soy el asistente de Comunidad Inteligente. ¿En qué puedo orientarte?", "bot");
      mensajes.dataset.saludo = "1";
    }
    if (campoTexto) campoTexto.focus();
  }
  function cerrar() {
    if (panel) panel.hidden = true;
  }
  function montar() {
    boton = document.createElement("button");
    boton.type = "button";
    boton.className = "chat-fab";
    boton.id = "chat-fab";
    boton.setAttribute("aria-label", "Abrir chat en línea");
    boton.setAttribute("aria-controls", "chat");
    boton.textContent = "💬";

    const rapidas = CI.datos.respuestasRapidas.map(function (texto) {
      return '<button type="button" class="chip" data-rapida="' + CI.utiles.escapar(texto) + '">' + CI.utiles.escapar(texto) + "</button>";
    }).join("");

    panel = document.createElement("section");
    panel.id = "chat";
    panel.className = "chat";
    panel.hidden = true;
    panel.setAttribute("aria-label", "Chat en línea");
    panel.innerHTML =
      '<header class="chat-cabecera"><strong>Chat en línea</strong>' +
      '<button class="btn-icono" type="button" id="chat-cerrar" aria-label="Cerrar chat">✕</button></header>' +
      '<div class="chat-mensajes" id="chat-mensajes" role="log" aria-live="polite"></div>' +
      '<div class="chat-rapidas">' + rapidas + "</div>" +
      '<form class="chat-formulario" id="chat-formulario" autocomplete="off">' +
      '<input type="text" id="chat-texto" name="texto" maxlength="200" placeholder="Escribe tu pregunta..." aria-label="Escribe tu pregunta">' +
      '<button class="boton boton-primario boton-pequeno" type="submit">Enviar</button>' +
      "</form>";

    document.body.appendChild(boton);
    document.body.appendChild(panel);

    mensajes = document.getElementById("chat-mensajes");
    formulario = document.getElementById("chat-formulario");
    campoTexto = document.getElementById("chat-texto");
    boton.addEventListener("click", function () {
      if (panel.hidden) abrir();
      else cerrar();
    });

    document.getElementById("chat-cerrar").addEventListener("click", cerrar);
    panel.addEventListener("click", function (evento) {
      const rapida = evento.target.closest("[data-rapida]");
      if (rapida) responder(rapida.dataset.rapida);
    });
    formulario.addEventListener("submit", function (evento) {
      evento.preventDefault();
      responder(campoTexto.value);
      campoTexto.value = "";
    });
  }

  return { montar, abrir, cerrar, responder };
})();
