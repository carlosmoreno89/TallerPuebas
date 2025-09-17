function contarVocales(texto) {
  // Normalizamos el texto para eliminar acentos y lo pasamos a minúsculas
  const normalizado = texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  // Usamos un regex para encontrar todas las vocales
  const coincidencias = normalizado.match(/[aeiou]/g);

  return coincidencias ? coincidencias.length : 0;
}

module.exports = contarVocales;
