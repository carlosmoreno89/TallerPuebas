const contarVocales = require('./contarVocales');

test('"hola" → 2', () => {
  expect(contarVocales("hola")).toBe(2);
});

test('"rhythm" → 0', () => {
  expect(contarVocales("rhythm")).toBe(0);
});

test('"Educación" → 5 (ignora mayúsculas y tildes)', () => {
  expect(contarVocales("Educación")).toBe(5);
});
