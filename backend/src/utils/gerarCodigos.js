const crypto = require('crypto');

function gerarCodigoAleatorio() {
  const caracteres = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const bytes = crypto.randomBytes(8);
  let codigo = '';
  for (let i = 0; i < 8; i++) {
    if (i === 4) codigo += '-';
    codigo += caracteres[bytes[i] % caracteres.length];
  }
  return codigo;
}

module.exports = gerarCodigoAleatorio;