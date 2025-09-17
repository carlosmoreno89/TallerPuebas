function palindromo (palabra) {
  // Convertimos la palabra a minúsculas
  const palabraMinuscula = palabra.toLowerCase();
  
  // Quitamos espacios y caracteres que no sean letras o números
  const palabraLimpia = palabraMinuscula.replace(/[^a-z0-9]/g, '');

  // Invertimos la palabra
  const palabraInvertida = palabraLimpia.split('').reverse().join('');

  // Comparamos si es igual al derecho y al revés
  return palabraLimpia === palabraInvertida;
}

module.exports = palindromo;
