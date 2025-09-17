const promedioNotas = require('./promedioNotas');

test('Promedio de [3, 4, 5] → 4', () => {
  expect(promedioNotas([3, 4, 5])).toBe(4);
});

test('Promedio de [10] → 10', () => {
  expect(promedioNotas([10])).toBe(10);
});

test('Promedio de lista vacía → 0', () => {
  expect(promedioNotas([])).toBe(0);
});

test('Promedio de [2.5, 3.5] → 3', () => {
  expect(promedioNotas([2.5, 3.5])).toBeCloseTo(3);
});
