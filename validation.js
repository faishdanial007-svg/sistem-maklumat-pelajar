function validasiEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

function validasiTelefon(telefon) {
  return /^[0-9]{10,12}$/.test(telefon);
}

function validasiNama(nama) {
  return nama.trim().length >= 3;
}

if (typeof module !== "undefined") {
  module.exports = {
    validasiEmail,
    validasiTelefon,
    validasiNama
  };
}