/* juego.js
 * Maneja el juego de memoria comunitario: mezcla las 16 cartas,
 * cuenta los movimientos y el tiempo, te avisa si acertaste y guarda tu mejor record. */

window.CI = window.CI || {};
CI.paginas = CI.paginas || {};

CI.paginas.juego = (function () {
  const claves = CI.config.claves;
  const simbolos = ["🗑️", "♻️", "💧", "💡", "🌳", "🚌", "🏛️", "🚰"];
  const TOTAL_PAREJAS = simbolos.length;
  const TURNO_MS = 800; // Tiempo que quedan visibles dos cartas cuando fallas.
  let cartas = [];
  let primeraCarta = null;
  let segundaCarta = null;
  let bloqueado = false;
  let jugando = false;
  let parejasEncontradas = 0;
  let movimientos = 0;
  let inicioMs = 0;
  let temporizador = null;

  function iniciar() {
    document.getElementById("btn-iniciar").addEventListener("click", empezar);
    document.getElementById("btn-reiniciar").addEventListener("click", reiniciar);
    document.getElementById("tablero").addEventListener("click", alVoltearCarta);
    mostrarMejorTiempo();
    reiniciar();
  }

  // Revuelve las cartas al azar para que ninguna partida sea igual
  function mezclar(lista) {
    const copia = lista.slice();
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temporal = copia[i];
      copia[i] = copia[j];
      copia[j] = temporal;
    }
    return copia;
  }

  // Arma las 16 cartas en el tablero (8 parejas de iconos comunitarios)
  function prepararTablero() {
    const pares = simbolos.concat(simbolos);
    cartas = mezclar(pares).map(function (simbolo) {
      return { simbolo: simbolo, volteada: false, encontrada: false };
    });

    const tablero = document.getElementById("tablero");
    tablero.innerHTML = cartas.map(function (carta, indice) {
      return '<button type="button" class="carta" data-indice="' + indice + '" aria-label="Carta ' + (indice + 1) + '" disabled>❔</button>';
    }).join("");
  }

  // Arranca el reloj y destraba las cartas cuando tocas Iniciar
  function empezar() {
    if (jugando) return;
    prepararTablero();
    jugando = true;
    inicioMs = Date.now();
    temporizador = window.setInterval(actualizarTiempo, 1000);
    habilitarCartas(true);
    mostrarRetroalimentacion("¡Encuentra las parejas!");
    actualizarMarcador();
  }

  // Frena el reloj y vuelve todo a cero para empezar otra vez
  function reiniciar() {
    detenerTemporizador();
    jugando = false;
    bloqueado = false;
    primeraCarta = null;
    segundaCarta = null;
    parejasEncontradas = 0;
    movimientos = 0;
    prepararTablero();
    habilitarCartas(false);
    document.getElementById("tiempo-juego").textContent = "0 s";
    mostrarRetroalimentacion("Pulsa Iniciar para comenzar.");
    actualizarMarcador();
  }

  function habilitarCartas(activas) {
    document.querySelectorAll("#tablero .carta").forEach(function (boton) {
      boton.disabled = !activas;
    });
  }

  // Cambia como se ve la carta segun este tapada, volteada o ya emparejada
  function pintarCarta(carta, boton) {
    const mostrar = carta.volteada || carta.encontrada;
    boton.textContent = mostrar ? carta.simbolo : "❔";
    boton.classList.toggle("volteada", carta.volteada && !carta.encontrada);
    boton.classList.toggle("encontrada", carta.encontrada);
  }

  // Se dispara al tocar una carta, controla el turno y suma un movimiento
  function alVoltearCarta(evento) {
    const boton = evento.target.closest(".carta");
    if (!boton || !jugando || bloqueado) return;

    const indice = Number(boton.dataset.indice);
    const carta = cartas[indice];
    if (carta.volteada || carta.encontrada) return;

    carta.volteada = true;
    pintarCarta(carta, boton);

    if (!primeraCarta) {
      primeraCarta = { carta: carta, boton: boton };
      return;
    }

    segundaCarta = { carta: carta, boton: boton };
    movimientos += 1;
    actualizarMarcador();
    comprobarPareja();
  }

  // Revisa si las dos cartas que destapaste son iguales o si toca volver a taparlas
  function comprobarPareja() {
    const primera = primeraCarta;
    const segunda = segundaCarta;
    primeraCarta = null;
    segundaCarta = null;

    if (primera.carta.simbolo === segunda.carta.simbolo) {
      primera.carta.encontrada = true;
      segunda.carta.encontrada = true;
      pintarCarta(primera.carta, primera.boton);
      pintarCarta(segunda.carta, segunda.boton);
      parejasEncontradas += 1;
      actualizarMarcador();
      mostrarRetroalimentacion("¡Pareja encontrada!");

      if (parejasEncontradas === TOTAL_PAREJAS) terminarPartida();
      return;
    }

    mostrarRetroalimentacion("Intenta de nuevo.");
    bloqueado = true;
    window.setTimeout(function () {
      primera.carta.volteada = false;
      segunda.carta.volteada = false;
      pintarCarta(primera.carta, primera.boton);
      pintarCarta(segunda.carta, segunda.boton);
      bloqueado = false;
    }, TURNO_MS);
  }

  // Cierra la partida al hallar todas las parejas y guarda el record si fuiste mas rapido
  function terminarPartida() {
    detenerTemporizador();
    jugando = false;
    habilitarCartas(false);

    const segundos = Number(((Date.now() - inicioMs) / 1000).toFixed(1));
    const mejor = CI.almacen.leer(claves.mejorTiempo, null);
    if (mejor === null || segundos < mejor) {
      CI.almacen.guardar(claves.mejorTiempo, segundos);
      mostrarMejorTiempo();
    }

    mostrarRetroalimentacion("¡Completaste el juego en " + segundos.toFixed(1) + " s con " + movimientos + " movimientos!");
    CI.interfaz.aviso("¡Juego terminado!", "exito");
  }

  function detenerTemporizador() {
    if (temporizador !== null) {
      window.clearInterval(temporizador);
      temporizador = null;
    }
  }

  function actualizarTiempo() {
    const segundos = Math.floor((Date.now() - inicioMs) / 1000);
    document.getElementById("tiempo-juego").textContent = segundos + " s";
  }

  function actualizarMarcador() {
    document.getElementById("contador-pares").textContent = parejasEncontradas + " de " + TOTAL_PAREJAS;
    document.getElementById("contador-movimientos").textContent = String(movimientos);
  }

  function mostrarMejorTiempo() {
    const mejor = CI.almacen.leer(claves.mejorTiempo, null);
    document.getElementById("mejor-tiempo").textContent = mejor === null ? "Sin registro" : mejor.toFixed(1) + " s";
  }

  function mostrarRetroalimentacion(texto) {
    document.getElementById("retroalimentacion").textContent = texto;
  }

  return { iniciar };
})();
