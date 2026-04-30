/**
 * Testes para api-cliente.js
 * Execute com: node --test api-cliente.test.js
 */

const { buscarUsuario, buscarPostsDoUsuario, resumoUsuario } = require("./api-cliente");
const assert = require("node:assert");
const { test, describe } = require("node:test");

describe("buscarUsuario()", () => {
  test("retorna dados do usuário quando ID é válido", async () => {
    const usuario = await buscarUsuario(1);

    assert.strictEqual(typeof usuario.id, "number");
    assert.strictEqual(typeof usuario.name, "string");
    assert.strictEqual(typeof usuario.email, "string");
    assert.ok(usuario.email.includes("@"), "email deve conter @");
  });

  test("lança erro para ID inválido (0)", async () => {
    await assert.rejects(
      () => buscarUsuario(0),
      { message: /inválido|invalid/i }
    );
  });

  test("lança erro para ID inválido (string)", async () => {
    await assert.rejects(
      () => buscarUsuario("abc"),
      { message: /inválido|invalid/i }
    );
  });

  test("retorna apenas os campos esperados", async () => {
    const usuario = await buscarUsuario(1);
    const camposEsperados = ["id", "name", "email", "username"];
    const camposRetornados = Object.keys(usuario);
    assert.deepStrictEqual(camposRetornados.sort(), camposEsperados.sort());
  });
});

describe("buscarPostsDoUsuario()", () => {
  test("retorna array de posts", async () => {
    const posts = await buscarPostsDoUsuario(1);
    assert.ok(Array.isArray(posts), "deve retornar array");
    assert.ok(posts.length > 0, "usuário 1 tem posts");
  });

  test("cada post tem id, title e body", async () => {
    const posts = await buscarPostsDoUsuario(1);
    const primeiroPost = posts[0];
    assert.ok("id" in primeiroPost);
    assert.ok("title" in primeiroPost);
    assert.ok("body" in primeiroPost);
  });
});

describe("resumoUsuario()", () => {
  test("retorna usuario, totalPosts e posts", async () => {
    const resumo = await resumoUsuario(1);
    assert.ok("usuario" in resumo);
    assert.ok("totalPosts" in resumo);
    assert.ok("posts" in resumo);
  });

  test("totalPosts bate com quantidade do array posts", async () => {
    const resumo = await resumoUsuario(1);
    assert.strictEqual(resumo.totalPosts, resumo.posts.length);
  });
});
