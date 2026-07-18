let ultimoAssunto = null;

function registrar(mensagem, tipo, categoria = null) {
  if (tipo === 'bot' && categoria) ultimoAssunto = categoria;
}