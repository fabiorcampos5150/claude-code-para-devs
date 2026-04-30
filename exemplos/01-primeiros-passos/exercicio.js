/**
 * Exercício 1.4 — Análise de Código
 *
 * Este arquivo tem problemas intencionais para praticar
 * pedir ao Claude para identificar e explicar issues.
 *
 * Desafio: use o Claude para encontrar todos os problemas!
 */

// Calcula o frete baseado no CEP e peso do pedido
function calcularFrete(cep, peso, tipo) {
  var preco = 0;

  if (cep.startsWith("01") || cep.startsWith("02") || cep.startsWith("03") ||
      cep.startsWith("04") || cep.startsWith("05") || cep.startsWith("06") ||
      cep.startsWith("07") || cep.startsWith("08") || cep.startsWith("09")) {
    // São Paulo capital
    if (tipo == "expresso") {
      preco = peso * 2.5 + 15;
    } else {
      preco = peso * 1.8 + 8;
    }
  } else if (cep.startsWith("1") || cep.startsWith("2") || cep.startsWith("3")) {
    // Sudeste
    if (tipo == "expresso") {
      preco = peso * 3.2 + 22;
    } else {
      preco = peso * 2.1 + 12;
    }
  } else {
    // Resto do Brasil
    preco = peso * 4.5 + 35;
  }

  // Desconto para pedidos grandes
  if (peso > 10) {
    preco = preco - (preco * 0.1);
  }
  if (peso > 20) {
    preco = preco - (preco * 0.05);
  }
  if (peso > 50) {
    preco = preco - (preco * 0.08);
  }

  return preco;
}

// Aplica cupom de desconto
function aplicarCupom(preco, cupom) {
  if (cupom == "DESCONTO10") {
    return preco - preco * 0.10;
  }
  if (cupom == "DESCONTO20") {
    return preco - preco * 0.20;
  }
  if (cupom == "FRETEGRATIS") {
    return 0;
  }
  return preco;
}

// Calcula total do pedido
function calcularTotal(itens, cep, tipofrete, cupom) {
  var subtotal = 0;
  for (var i = 0; i < itens.length; i++) {
    subtotal = subtotal + (itens[i].preco * itens[i].quantidade);
  }

  var pesoTotal = 0;
  for (var i = 0; i < itens.length; i++) {
    pesoTotal = pesoTotal + (itens[i].peso * itens[i].quantidade);
  }

  var frete = calcularFrete(cep, pesoTotal, tipofrete);
  var total = subtotal + frete;

  if (cupom) {
    total = aplicarCupom(total, cupom);
  }

  return total;
}

module.exports = { calcularFrete, aplicarCupom, calcularTotal };
