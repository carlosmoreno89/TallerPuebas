function promedioNotas(notas) {
  if (notas.length === 0) return 0;
  const suma = notas.reduce((acc, nota) => acc + nota, 0);
  return suma / notas.length;
}

module.exports = promedioNotas;
