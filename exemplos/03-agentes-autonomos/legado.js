/**
 * Exercício 3.5 — Refatoração Autônoma
 *
 * Este arquivo simula código legado com problemas reais:
 * - Callbacks (callback hell)
 * - Funções enormes
 * - Sem tratamento de erro consistente
 * - Variáveis globais
 * - Magic numbers
 *
 * Peça ao Claude para refatorar mantendo o comportamento externo.
 */

var db = null; // conexão global (problema!)
var cache = {}; // cache global sem TTL (problema!)

// Busca usuário com pedidos e calculas estatísticas
// Esta função tem 4 responsabilidades diferentes (problema!)
function buscarUsuarioComPedidos(userId, callback) {
  if (!db) {
    callback(new Error("banco não conectado"));
    return;
  }

  db.query("SELECT * FROM usuarios WHERE id = ?", [userId], function(err, usuarios) {
    if (err) {
      callback(err);
      return;
    }

    if (usuarios.length === 0) {
      callback(new Error("usuário não encontrado"));
      return;
    }

    var usuario = usuarios[0];

    db.query("SELECT * FROM pedidos WHERE usuario_id = ? ORDER BY criado_em DESC", [userId], function(err2, pedidos) {
      if (err2) {
        callback(err2);
        return;
      }

      var totalGasto = 0;
      var pedidosPorStatus = {};
      var maiorPedido = null;
      var menorPedido = null;

      for (var i = 0; i < pedidos.length; i++) {
        var pedido = pedidos[i];

        totalGasto = totalGasto + pedido.valor;

        if (!pedidosPorStatus[pedido.status]) {
          pedidosPorStatus[pedido.status] = 0;
        }
        pedidosPorStatus[pedido.status]++;

        if (maiorPedido === null || pedido.valor > maiorPedido.valor) {
          maiorPedido = pedido;
        }
        if (menorPedido === null || pedido.valor < menorPedido.valor) {
          menorPedido = pedido;
        }
      }

      var mediaGasto = pedidos.length > 0 ? totalGasto / pedidos.length : 0;

      // Classificação do cliente (magic numbers!)
      var classificacao;
      if (totalGasto > 10000) {
        classificacao = "platinum";
      } else if (totalGasto > 5000) {
        classificacao = "gold";
      } else if (totalGasto > 1000) {
        classificacao = "silver";
      } else {
        classificacao = "bronze";
      }

      // Calcula desconto baseado na classificação
      var desconto;
      if (classificacao === "platinum") {
        desconto = 0.15;
      } else if (classificacao === "gold") {
        desconto = 0.10;
      } else if (classificacao === "silver") {
        desconto = 0.05;
      } else {
        desconto = 0;
      }

      var resultado = {
        usuario: usuario,
        pedidos: pedidos,
        estatisticas: {
          total: pedidos.length,
          totalGasto: totalGasto,
          mediaGasto: mediaGasto,
          porStatus: pedidosPorStatus,
          maiorPedido: maiorPedido,
          menorPedido: menorPedido,
        },
        classificacao: classificacao,
        desconto: desconto,
      };

      // Salva no cache sem TTL (problema!)
      cache[userId] = resultado;

      callback(null, resultado);
    });
  });
}

// Envia email de boas-vindas (mistura com lógica de negócio acima)
function enviarEmailBoasVindas(usuario, callback) {
  var assunto = "Bem-vindo, " + usuario.nome + "!";
  var corpo = "Olá " + usuario.nome + ",\n\n" +
    "Seja bem-vindo à nossa plataforma!\n\n" +
    "Seu email: " + usuario.email + "\n" +
    "Criado em: " + new Date(usuario.criado_em).toLocaleDateString("pt-BR") + "\n\n" +
    "Atenciosamente,\nEquipe";

  // Simula envio de email
  setTimeout(function() {
    console.log("Email enviado para:", usuario.email);
    callback(null, { enviado: true, para: usuario.email });
  }, 100);
}

module.exports = { buscarUsuarioComPedidos, enviarEmailBoasVindas };
