const palindromo = require('./palindromo');

test('Palabra "oso" → true', () => {
  expect(palindromo('oso')).toBe(true);
});

test('Palabra "casa" → false', () => {
  expect(palindromo('casa')).toBe(false);
});

test('Cadena vacía → true', () => {
  expect(palindromo('')).toBe(true);
});

test('Palabra "Ana" con mayúscula → true', () => {
  expect(palindromo('Ana')).toBe(true);
});
