function calcularTotalConIVA(subtotal) {
  const iva = 0.16;
  return subtotal + subtotal * iva;
}

module.exports = calcularTotalConIVA;
