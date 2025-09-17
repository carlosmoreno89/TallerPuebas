function calcularPuntajeCurso(respuestas, totalPreguntas) {
  const correctas = respuestas.filter(r => r === true).length;
  const incorrectas = totalPreguntas - correctas;

  let puntaje = 10 * correctas - 2 * incorrectas;

  if (correctas === totalPreguntas) {
    puntaje += 5;
  }

  puntaje = Math.max(0, puntaje);

  return puntaje;
}

module.exports = calcularPuntajeCurso; // << IMPORTANTE: esta línea exporta la función
