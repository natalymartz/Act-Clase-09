const calcularTotalConIVA = require('./calculator');

test('calcula correctamente el total con IVA para un subtotal de 100', () => {
  const subtotal = 100;
  const resultado = calcularTotalConIVA(subtotal);
  expect(resultado).toBe(116);
});