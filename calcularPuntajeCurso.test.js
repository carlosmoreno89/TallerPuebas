const calcularPuntajeCurso = require('./calcularPuntajeCurso'); // ruta al archivo correcto



test('Jugador con 3 correctas y 2 incorrectas → 26 puntos', () => {
  const respuestas = [true, true, true, false, false];
  const totalPreguntas = respuestas.length;

  expect(calcularPuntajeCurso(respuestas, totalPreguntas)).toBe(26);
});
