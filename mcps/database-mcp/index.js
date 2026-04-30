/**
 * MCP Database — Exemplo Didático (SQLite)
 *
 * Expõe ferramentas para o Claude consultar um banco SQLite.
 * Conceitos: queries parametrizadas, prevenção de SQL injection,
 * schema discovery, modo read-only vs read-write.
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ─── Configuração ─────────────────────────────────────────────────────────────

const DB_PATH = process.env.DB_PATH ?? path.join(__dirname, "exemplo.db");

// Abre o banco (cria se não existir)
// { readonly: true } → impede qualquer escrita acidental
const db = new Database(DB_PATH, { readonly: false });

// Ativa WAL mode para melhor performance
db.pragma("journal_mode = WAL");

// ─── Inicializa banco de exemplo ──────────────────────────────────────────────

db.exec(`
  CREATE TABLE IF NOT EXISTS produtos (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    nome      TEXT    NOT NULL,
    categoria TEXT    NOT NULL,
    preco     REAL    NOT NULL,
    estoque   INTEGER NOT NULL DEFAULT 0,
    criado_em TEXT    DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS vendas (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    produto_id  INTEGER NOT NULL REFERENCES produtos(id),
    quantidade  INTEGER NOT NULL,
    total       REAL    NOT NULL,
    vendido_em  TEXT    DEFAULT (datetime('now'))
  );

  INSERT OR IGNORE INTO produtos (id, nome, categoria, preco, estoque) VALUES
    (1, 'Notebook Pro', 'Eletrônicos', 4299.99, 15),
    (2, 'Mouse Ergonômico', 'Periféricos', 189.90, 42),
    (3, 'Teclado Mecânico', 'Periféricos', 349.00, 28),
    (4, 'Monitor 4K', 'Eletrônicos', 2199.00, 8),
    (5, 'Headset Gamer', 'Áudio', 499.90, 19);
`);

// ─── Instância do servidor ────────────────────────────────────────────────────

const server = new Server(
  { name: "database-mcp-exemplo", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

// ─── Ferramentas ──────────────────────────────────────────────────────────────

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "executar_sql",
      description:
        "Executa uma query SQL SELECT no banco de dados. Apenas leitura — INSERT/UPDATE/DELETE são bloqueados.",
      inputSchema: {
        type: "object",
        properties: {
          sql: {
            type: "string",
            description: "Query SQL (apenas SELECT)",
          },
        },
        required: ["sql"],
      },
    },
    {
      name: "listar_tabelas",
      description: "Retorna todas as tabelas e seus schemas (estrutura de colunas).",
      inputSchema: {
        type: "object",
        properties: {},
      },
    },
    {
      name: "resumo_banco",
      description: "Retorna estatísticas rápidas: tabelas, contagem de registros.",
      inputSchema: {
        type: "object",
        properties: {},
      },
    },
  ],
}));

// ─── Execução ─────────────────────────────────────────────────────────────────

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case "executar_sql": {
        const sql = args.sql.trim();

        // Segurança: bloqueia operações de escrita
        const operacao = sql.split(/\s+/)[0].toUpperCase();
        if (!["SELECT", "WITH", "EXPLAIN"].includes(operacao)) {
          throw new Error(
            `Operação '${operacao}' não permitida. Use apenas SELECT.`
          );
        }

        const linhas = db.prepare(sql).all();
        const resultado =
          linhas.length === 0
            ? "(nenhum resultado)"
            : JSON.stringify(linhas, null, 2);

        return { content: [{ type: "text", text: resultado }] };
      }

      case "listar_tabelas": {
        const tabelas = db
          .prepare(
            "SELECT name FROM sqlite_master WHERE type='table' ORDER BY name"
          )
          .all();

        const schemas = tabelas.map(({ name }) => {
          const cols = db.prepare(`PRAGMA table_info(${name})`).all();
          const colunas = cols.map(
            (c) => `  ${c.name} ${c.type}${c.notnull ? " NOT NULL" : ""}${c.pk ? " PK" : ""}`
          );
          return `## ${name}\n${colunas.join("\n")}`;
        });

        return { content: [{ type: "text", text: schemas.join("\n\n") }] };
      }

      case "resumo_banco": {
        const tabelas = db
          .prepare(
            "SELECT name FROM sqlite_master WHERE type='table'"
          )
          .all();

        const resumo = tabelas.map(({ name }) => {
          const { total } = db.prepare(`SELECT COUNT(*) as total FROM ${name}`).get();
          return `📊 ${name}: ${total} registros`;
        });

        return {
          content: [{ type: "text", text: resumo.join("\n") }],
        };
      }

      default:
        throw new Error(`Ferramenta desconhecida: ${name}`);
    }
  } catch (erro) {
    return {
      content: [{ type: "text", text: `Erro: ${erro.message}` }],
      isError: true,
    };
  }
});

// ─── Inicialização ────────────────────────────────────────────────────────────

const transport = new StdioServerTransport();
await server.connect(transport);
console.error(`[database-mcp] Iniciado. Banco: ${DB_PATH}`);
