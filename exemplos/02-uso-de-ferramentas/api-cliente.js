/**
 * Exercício 2.4 — Completar implementação
 *
 * A função buscarUsuario() está incompleta.
 * Use o Claude Code para implementá-la e rodar os testes.
 *
 * Desafio extra: peça ao Claude para adicionar retry logic
 * e tratamento de rate limit (429).
 */

const BASE_URL = "https://jsonplaceholder.typicode.com";

/**
 * Busca dados de um usuário pelo ID.
 *
 * @param {number} id - ID do usuário (1-10)
 * @returns {Promise<{id: number, name: string, email: string, username: string}>}
 * @throws {Error} Se o usuário não for encontrado ou a API falhar
 */
async function buscarUsuario(id) {
  // TODO: implementar usando fetch
  // - validar que id é um número positivo
  // - chamar GET ${BASE_URL}/users/${id}
  // - lançar erro se status não for 200
  // - retornar apenas { id, name, email, username }
  throw new Error("Não implementado ainda");
}

/**
 * Busca todos os posts de um usuário.
 *
 * @param {number} userId
 * @returns {Promise<Array<{id: number, title: string, body: string}>>}
 */
async function buscarPostsDoUsuario(userId) {
  // TODO: implementar usando fetch
  // - chamar GET ${BASE_URL}/users/${userId}/posts
  // - retornar array de { id, title, body }
  throw new Error("Não implementado ainda");
}

/**
 * Retorna um resumo do usuário com quantidade de posts.
 *
 * @param {number} userId
 * @returns {Promise<{usuario: object, totalPosts: number, posts: Array}>}
 */
async function resumoUsuario(userId) {
  // TODO: buscar usuário e posts em paralelo (Promise.all)
  // para melhor performance
  throw new Error("Não implementado ainda");
}

module.exports = { buscarUsuario, buscarPostsDoUsuario, resumoUsuario };
