'use strict';

var urlLocalStorageRanking;
var formularioJugador;
var campoNombreJugador;
var textoErrorNombreJugador;
var botonIniciar;
var textoJugador;
var textoNivel;
var textoPuntaje;
var textoTiempo;
var textoEstado;
var botonVerde;
var botonRojo;
var botonAmarillo;
var botonAzul;
var listaBotonesColores;
var modalDerrota;
var modalTextoJugador;
var modalTextoNivel;
var modalTextoPuntaje;
var botonReiniciar;
var modalRanking;
var botonVerRanking;
var botonCerrarRanking;
var selectOrdenRanking;
var listaRankingElemento;
var textoRankingVacio;

var nombreJugadorActual;
var secuenciaJuego;
var indiceJugador;
var nivelActual;
var puntajeActual;
var juegoActivo;
var tiempoInicioPartida;
var intervaloTiempo;
var penalizacionTiempoSegundos;

function obtenerElementoPorId(id) {
  return document.getElementById(id);
}

function mostrarElemento(elemento) {
  elemento.className = elemento.className.replace('oculto', '');
}

function ocultarElemento(elemento) {
  if (elemento.className.indexOf('oculto') === -1) {
    elemento.className = elemento.className + ' oculto';
  }
}

function actualizarTexto(elemento, texto) {
  elemento.textContent = texto;
}

function validarNombreJugadorValor(valor) {
  var textoLimpio;
  textoLimpio = valor;
  if (!textoLimpio) {
    return 'El nombre es obligatorio.';
  }
  if (textoLimpio.length < 3) {
    return 'El nombre debe tener al menos 3 letras.';
  }
  return '';
}

function validarNombreJugadorYMostrar() {
  var valor;
  var mensajeError;
  valor = campoNombreJugador.value;
  mensajeError = validarNombreJugadorValor(valor);
  actualizarTexto(textoErrorNombreJugador, mensajeError);
  return mensajeError === '';
}

function generarNumeroAleatorio(minimo, maximo) {
  var numero;
  numero = Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
  return numero;
}

function agregarColorAleatorioASecuencia() {
  var nuevoColor;
  nuevoColor = generarNumeroAleatorio(0, 3);
  secuenciaJuego.push(nuevoColor);
}

function deshabilitarBotonesColores() {
  var i;
  for (i = 0; i < listaBotonesColores.length; i++) {
    listaBotonesColores[i].disabled = true;
  }
}

function habilitarBotonesColores() {
  var i;
  for (i = 0; i < listaBotonesColores.length; i++) {
    listaBotonesColores[i].disabled = false;
  }
}

function obtenerBotonPorIndice(indice) {
  if (indice === 0) {
    return botonVerde;
  }
  if (indice === 1) {
    return botonRojo;
  }
  if (indice === 2) {
    return botonAmarillo;
  }
  return botonAzul;
}

function iluminarBoton(indiceColor) {
  var boton;
  boton = obtenerBotonPorIndice(indiceColor);
  boton.className = boton.className + ' boton-color-activo';
  setTimeout(function () {
    boton.className = boton.className.replace(' boton-color-activo', '');
  }, 300);
}

function reproducirSecuencia() {
  var i;
  var longitud;
  longitud = secuenciaJuego.length;
  deshabilitarBotonesColores();
  for (i = 0; i < longitud; i++) {
    (function (indicePaso) {
      setTimeout(function () {
        iluminarBoton(secuenciaJuego[indicePaso]);
        if (indicePaso === longitud - 1) {
          setTimeout(function () {
            habilitarBotonesColores();
            actualizarTexto(textoEstado, 'Tu turno: repetí la secuencia.');
          }, 400);
        }
      }, 700 * indicePaso);
    }(i));
  }
}

function detenerCronometro() {
  var ahora;
  if (intervaloTiempo) {
    clearInterval(intervaloTiempo);
  }
  intervaloTiempo = null;
  if (tiempoInicioPartida) {
    ahora = new Date().getTime();
    penalizacionTiempoSegundos = Math.floor((ahora - tiempoInicioPartida) / 1000);
  } else {
    penalizacionTiempoSegundos = 0;
  }
}

function formatoTiempo(segundosTotales) {
  var minutos;
  var segundos;
  var textoMinutos;
  var textoSegundos;
  minutos = Math.floor(segundosTotales / 60);
  segundos = segundosTotales % 60;
  textoMinutos = minutos < 10 ? '0' + minutos : '' + minutos;
  textoSegundos = segundos < 10 ? '0' + segundos : '' + segundos;
  return textoMinutos + ':' + textoSegundos;
}

function actualizarTiempoEnPantalla() {
  var ahora;
  var segundos;
  if (!tiempoInicioPartida) {
    return;
  }
  ahora = new Date().getTime();
  segundos = Math.floor((ahora - tiempoInicioPartida) / 1000);
  actualizarTexto(textoTiempo, formatoTiempo(segundos));
}

function iniciarCronometro() {
  tiempoInicioPartida = new Date().getTime();
  actualizarTexto(textoTiempo, '00:00');
  if (intervaloTiempo) {
    clearInterval(intervaloTiempo);
  }
  intervaloTiempo = setInterval(actualizarTiempoEnPantalla, 1000);
}

function calcularPuntajeFinal() {
  var penalizacion;
  var puntajeFinal;
  penalizacion = 0;
  if (penalizacionTiempoSegundos && penalizacionTiempoSegundos > 0) {
    penalizacion = Math.floor(penalizacionTiempoSegundos / 5);
  }
  puntajeFinal = puntajeActual - penalizacion;
  if (puntajeFinal < 0) {
    puntajeFinal = 0;
  }
  return puntajeFinal;
}

function obtenerPartidasGuardadas() {
  var texto;
  var lista;
  texto = localStorage.getItem(urlLocalStorageRanking);
  if (!texto) {
    return [];
  }
  try {
    lista = JSON.parse(texto);
    if (!lista) {
      return [];
    }
    return lista;
  } catch (error) {
    return [];
  }
}

function guardarPartidas(lista) {
  var texto;
  texto = JSON.stringify(lista);
  localStorage.setItem(urlLocalStorageRanking, texto);
}

function guardarPartidaEnRanking(resultado) {
  var lista;
  var partida;
  var fechaActual;
  lista = obtenerPartidasGuardadas();
  fechaActual = new Date();
  partida = {
    nombre: nombreJugadorActual,
    puntaje: calcularPuntajeFinal(),
    nivel: nivelActual,
    fechaIso: fechaActual.toISOString(),
    resultado: resultado
  };
  lista.push(partida);
  guardarPartidas(lista);
}

function ordenarPartidas(lista, criterio) {
  lista.sort(function (a, b) {
    if (criterio === 'fecha') {
      if (a.fechaIso < b.fechaIso) {
        return 1;
      }
      if (a.fechaIso > b.fechaIso) {
        return -1;
      }
      return 0;
    }
    if (a.puntaje < b.puntaje) {
      return 1;
    }
    if (a.puntaje > b.puntaje) {
      return -1;
    }
    return 0;
  });
}

function formatearFecha(fechaIso) {
  var fecha;
  var dia;
  var mes;
  var anio;
  var horas;
  var minutos;
  var textoDia;
  var textoMes;
  var textoHoras;
  var textoMinutos;
  fecha = new Date(fechaIso);
  dia = fecha.getDate();
  mes = fecha.getMonth() + 1;
  anio = fecha.getFullYear();
  horas = fecha.getHours();
  minutos = fecha.getMinutes();
  textoDia = dia < 10 ? '0' + dia : '' + dia;
  textoMes = mes < 10 ? '0' + mes : '' + mes;
  textoHoras = horas < 10 ? '0' + horas : '' + horas;
  textoMinutos = minutos < 10 ? '0' + minutos : '' + minutos;
  return textoDia + '/' + textoMes + '/' + anio + ' ' + textoHoras + ':' + textoMinutos;
}

function mostrarRankingEnPantalla() {
  var lista;
  var criterio;
  var i;
  var item;
  var contenedorDatos;
  var textoDetalle;
  listaRankingElemento.innerHTML = '';
  lista = obtenerPartidasGuardadas();
  if (!lista || lista.length === 0) {
    mostrarElemento(textoRankingVacio);
    return;
  }
  ocultarElemento(textoRankingVacio);
  criterio = selectOrdenRanking.value;
  ordenarPartidas(lista, criterio);
  for (i = 0; i < lista.length; i++) {
    item = document.createElement('li');
    item.className = 'item-ranking';
    contenedorDatos = document.createElement('div');
    contenedorDatos.className = 'item-ranking-datos';
    var spanNombre;
    var spanPuntaje;
    spanNombre = document.createElement('span');
    spanNombre.className = 'item-ranking-nombre';
    spanNombre.textContent = lista[i].nombre;
    spanPuntaje = document.createElement('span');
    spanPuntaje.className = 'item-ranking-puntaje';
    spanPuntaje.textContent = 'Puntaje: ' + lista[i].puntaje;
    contenedorDatos.appendChild(spanNombre);
    contenedorDatos.appendChild(spanPuntaje);
    textoDetalle = document.createElement('p');
    textoDetalle.className = 'item-ranking-detalle';
    textoDetalle.textContent = 'Nivel: ' + lista[i].nivel + ' | Fecha: ' + formatearFecha(lista[i].fechaIso);
    item.appendChild(contenedorDatos);
    item.appendChild(textoDetalle);
    listaRankingElemento.appendChild(item);
  }
}

function mostrarModalDerrota(puntajeFinal) {
  actualizarTexto(modalTextoJugador, nombreJugadorActual);
  actualizarTexto(modalTextoNivel, '' + nivelActual);
  actualizarTexto(modalTextoPuntaje, '' + puntajeFinal);
  mostrarElemento(modalDerrota);
}

function ocultarModalDerrota() {
  ocultarElemento(modalDerrota);
}

function mostrarModalRanking() {
  mostrarRankingEnPantalla();
  mostrarElemento(modalRanking);
}

function ocultarModalRanking() {
  ocultarElemento(modalRanking);
}

function manejarDerrota() {
  var puntajeFinal;
  juegoActivo = false;
  deshabilitarBotonesColores();
  detenerCronometro();
  puntajeFinal = calcularPuntajeFinal();
  guardarPartidaEnRanking('perdida');
  mostrarModalDerrota(puntajeFinal);
  actualizarTexto(textoEstado, 'Partida terminada. Podés iniciar una nueva.');
}

function avanzarAlSiguienteNivel() {
  nivelActual = nivelActual + 1;
  indiceJugador = 0;
  actualizarTexto(textoNivel, '' + nivelActual);
  actualizarTexto(textoEstado, 'Observá la nueva secuencia.');
  agregarColorAleatorioASecuencia();
  setTimeout(reproducirSecuencia, 800);
}

function manejarClickBotonColor(evento) {
  var botonClicado;
  var indiceColor;
  if (!juegoActivo) {
    return;
  }
  botonClicado = evento.currentTarget;
  indiceColor = parseInt(botonClicado.getAttribute('data-indice'), 10);
  iluminarBoton(indiceColor);
  if (indiceColor === secuenciaJuego[indiceJugador]) {
    puntajeActual = puntajeActual + 1;
    actualizarTexto(textoPuntaje, '' + puntajeActual);
    indiceJugador = indiceJugador + 1;
    if (indiceJugador === secuenciaJuego.length) {
      setTimeout(avanzarAlSiguienteNivel, 600);
    }
  } else {
    manejarDerrota();
  }
}

function reiniciarEstadoJuego() {
  secuenciaJuego = [];
  indiceJugador = 0;
  nivelActual = 1;
  puntajeActual = 0;
  juegoActivo = true;
  tiempoInicioPartida = null;
  intervaloTiempo = null;
  penalizacionTiempoSegundos = 0;
  actualizarTexto(textoNivel, '1');
  actualizarTexto(textoPuntaje, '0');
  actualizarTexto(textoTiempo, '00:00');
}

function iniciarPartida() {
  reiniciarEstadoJuego();
  actualizarTexto(textoEstado, 'Observá la secuencia y luego repetila.');
  agregarColorAleatorioASecuencia();
  iniciarCronometro();
  deshabilitarBotonesColores();
  setTimeout(reproducirSecuencia, 600);
}

function manejadorSubmitFormularioJugador(evento) {
  var esValido;
  var valorNombre;
  evento.preventDefault();
  esValido = validarNombreJugadorYMostrar();
  if (!esValido) {
    return;
  }
  valorNombre = campoNombreJugador.value;
  nombreJugadorActual = valorNombre;
  actualizarTexto(textoJugador, nombreJugadorActual);
  iniciarPartida();
}

function manejadorCambioOrdenRanking() {
  mostrarRankingEnPantalla();
}

function manejadorClickVerRanking() {
  mostrarModalRanking();
}

function manejadorClickCerrarRanking() {
  ocultarModalRanking();
}

function manejadorClickReiniciar() {
  ocultarModalDerrota();
  iniciarPartida();
}

function inicializarJuego() {
  urlLocalStorageRanking = 'simon_says_ranking_lgti_2025';
  formularioJugador = obtenerElementoPorId('formulario-jugador');
  campoNombreJugador = obtenerElementoPorId('campo-nombre-jugador');
  textoErrorNombreJugador = obtenerElementoPorId('error-nombre-jugador');
  botonIniciar = obtenerElementoPorId('boton-iniciar');
  textoJugador = obtenerElementoPorId('texto-jugador');
  textoNivel = obtenerElementoPorId('texto-nivel');
  textoPuntaje = obtenerElementoPorId('texto-puntaje');
  textoTiempo = obtenerElementoPorId('texto-tiempo');
  textoEstado = obtenerElementoPorId('texto-estado');
  botonVerde = obtenerElementoPorId('boton-verde');
  botonRojo = obtenerElementoPorId('boton-rojo');
  botonAmarillo = obtenerElementoPorId('boton-amarillo');
  botonAzul = obtenerElementoPorId('boton-azul');
  listaBotonesColores = [botonVerde, botonRojo, botonAmarillo, botonAzul];
  modalDerrota = obtenerElementoPorId('modal-derrota');
  modalTextoJugador = obtenerElementoPorId('modal-texto-jugador');
  modalTextoNivel = obtenerElementoPorId('modal-texto-nivel');
  modalTextoPuntaje = obtenerElementoPorId('modal-texto-puntaje');
  botonReiniciar = obtenerElementoPorId('boton-reiniciar');
  modalRanking = obtenerElementoPorId('modal-ranking');
  botonVerRanking = obtenerElementoPorId('boton-ver-ranking');
  botonCerrarRanking = obtenerElementoPorId('boton-cerrar-ranking');
  selectOrdenRanking = obtenerElementoPorId('select-orden-ranking');
  listaRankingElemento = obtenerElementoPorId('lista-ranking');
  textoRankingVacio = obtenerElementoPorId('texto-ranking-vacio');
  nombreJugadorActual = '';
  secuenciaJuego = [];
  indiceJugador = 0;
  nivelActual = 0;
  puntajeActual = 0;
  juegoActivo = false;
  tiempoInicioPartida = null;
  intervaloTiempo = null;
  penalizacionTiempoSegundos = 0;
  formularioJugador.addEventListener('submit', manejadorSubmitFormularioJugador);
  campoNombreJugador.addEventListener('input', validarNombreJugadorYMostrar);
  botonVerde.addEventListener('click', manejarClickBotonColor);
  botonRojo.addEventListener('click', manejarClickBotonColor);
  botonAmarillo.addEventListener('click', manejarClickBotonColor);
  botonAzul.addEventListener('click', manejarClickBotonColor);
  botonReiniciar.addEventListener('click', manejadorClickReiniciar);
  botonVerRanking.addEventListener('click', manejadorClickVerRanking);
  botonCerrarRanking.addEventListener('click', manejadorClickCerrarRanking);
  selectOrdenRanking.addEventListener('change', manejadorCambioOrdenRanking);
  deshabilitarBotonesColores();
}

document.addEventListener('DOMContentLoaded', inicializarJuego);
