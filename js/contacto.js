'use strict';

var formularioContacto;
var campoContactoNombre;
var campoContactoMail;
var campoContactoMensaje;
var errorContactoNombre;
var errorContactoMail;
var errorContactoMensaje;
var correoDestino;

function obtenerElementoPorId(id) {
  return document.getElementById(id);
}

function actualizarTexto(elemento, texto) {
  elemento.textContent = texto;
}

function validarNombreContacto(valor) {
  var expresion;
  if (!valor) {
    return 'El nombre es obligatorio.';
  }
  expresion = /^[a-zA-Z0-9\s]+$/;
  if (!expresion.test(valor)) {
    return 'El nombre debe ser alfanumérico.';
  }
  if (valor.length < 3) {
    return 'El nombre debe tener al menos 3 caracteres.';
  }
  return '';
}

function validarMailContacto(valor) {
  var expresion;
  if (!valor) {
    return 'El correo es obligatorio.';
  }
  expresion = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  if (!expresion.test(valor)) {
    return 'El correo no es válido.';
  }
  return '';
}

function validarMensajeContacto(valor) {
  if (!valor) {
    return 'El mensaje es obligatorio.';
  }
  if (valor.length < 6) {
    return 'El mensaje debe tener al menos 6 caracteres.';
  }
  return '';
}

function validarCamposContacto() {
  var valorNombre;
  var valorMail;
  var valorMensaje;
  var mensajeErrorNombre;
  var mensajeErrorMail;
  var mensajeErrorMensaje;
  var esValido;
  valorNombre = campoContactoNombre.value;
  valorMail = campoContactoMail.value;
  valorMensaje = campoContactoMensaje.value;
  mensajeErrorNombre = validarNombreContacto(valorNombre);
  mensajeErrorMail = validarMailContacto(valorMail);
  mensajeErrorMensaje = validarMensajeContacto(valorMensaje);
  actualizarTexto(errorContactoNombre, mensajeErrorNombre);
  actualizarTexto(errorContactoMail, mensajeErrorMail);
  actualizarTexto(errorContactoMensaje, mensajeErrorMensaje);
  esValido = mensajeErrorNombre === '' && mensajeErrorMail === '' && mensajeErrorMensaje === '';
  return esValido;
}

function manejadorSubmitFormularioContacto(evento) {
  var esValido;
  var nombre;
  var mail;
  var mensaje;
  var asunto;
  var cuerpo;
  var urlMail;
  evento.preventDefault();
  esValido = validarCamposContacto();
  if (!esValido) {
    return;
  }
  nombre = campoContactoNombre.value;
  mail = campoContactoMail.value;
  mensaje = campoContactoMensaje.value;
  asunto = 'Contacto Simon Says - ' + nombre;
  cuerpo = mensaje + '\n\nDe: ' + nombre + ' <' + mail + '>';
  urlMail = 'mailto:' + encodeURIComponent(correoDestino) +
    '?subject=' + encodeURIComponent(asunto) +
    '&body=' + encodeURIComponent(cuerpo);
  window.location.href = urlMail;
}

function inicializarContacto() {
  formularioContacto = obtenerElementoPorId('formulario-contacto');
  campoContactoNombre = obtenerElementoPorId('contacto-nombre');
  campoContactoMail = obtenerElementoPorId('contacto-mail');
  campoContactoMensaje = obtenerElementoPorId('contacto-mensaje');
  errorContactoNombre = obtenerElementoPorId('error-contacto-nombre');
  errorContactoMail = obtenerElementoPorId('error-contacto-mail');
  errorContactoMensaje = obtenerElementoPorId('error-contacto-mensaje');
  correoDestino = 'tucorreo@example.com';
  formularioContacto.addEventListener('submit', manejadorSubmitFormularioContacto);
}

document.addEventListener('DOMContentLoaded', inicializarContacto);
