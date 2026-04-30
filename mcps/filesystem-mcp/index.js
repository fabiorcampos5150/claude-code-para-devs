/**
 * MCP Filesystem — Exemplo Didático
 *
 * Este servidor MCP expõe ferramentas para leitura e escrita de arquivos
 * dentro de uma pasta segura (sandbox), demonstrando o padrão MCP básico.
 *
 * Conceitos demonstrados:
 * - Estrutura mínima de um MCP Server
 * - Declaração de ferramentas (tools)
 * - Validação de entrada
 * - Sandbox de segurança (evitar path traversal)
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import fs from "fs/promises";
import path from "path";

// ─── Configuração ────────────────────────────────────────────────────────────

// Pasta raiz permitida — o MCP não pode acessar nada fora daqui
const PASTA_RAIZ = process.env.MCP_PASTA_RAIZ ?? process.cwd();

// ─── Segurança: evitar path traversal ────────────────────────────────────────

function caminhoSeguro(caminhoPedido) {
  const absoluto = path.resolve(PASTA_RAIZ, caminhoPedido);
  if (!absoluto.startsWith(PASTA_RAIZ)) {
    throw new Error(`Acesso negado: '${caminhoPedido}' está fora da sandbox.`);
  }
  return absoluto;
}

// ─── Instância do servidor MCP ───────────────────────────────────────────────

const server = new Server(
  {
    name: "filesystem-mcp-exemplo",
    version: "1.0.0",
  },
  {
    capabilities: { tools: {} },
  }
);

// ─── Declaração das ferramentas ──────────────────────────────────────────────

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "ler_arquivo",
      description: "Lê o conteúdo de um arquivo de texto dentro da pasta permitida.",
      inputSchema: {
        type: "object",
        properties: {
          caminho: {
            type: "string",
            description: "Caminho relativo à pasta raiz (ex: 'src/app.js')",
          },
        },
        required: ["caminho"],
      },
    },
    {
      name: "escrever_arquivo",
      description: "Cria ou sobrescreve um arquivo com o conteúdo fornecido.",
      inputSchema: {
        type: "object",
        properties: {
          caminho: {
            type: "string",
            description: "Caminho relativo à pasta raiz",
          },
          conteudo: {
            type: "string",
            description: "Conteúdo a ser escrito no arquivo",
          },
        },
        required: ["caminho", "conteudo"],
      },
    },
    {
      name: "listar_arquivos",
      description: "Lista arquivos e pastas em um diretório.",
      inputSchema: {
        type: "object",
        properties: {
          pasta: {
            type: "string",
            description: "Pasta a listar (padrão: raiz da sandbox)",
            default: ".",
          },
        },
      },
    },
  ],
}));

// ─── Execução das ferramentas ─────────────────────────────────────────────────

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case "ler_arquivo": {
        const caminho = caminhoSeguro(args.caminho);
        const conteudo = await fs.readFile(caminho, "utf-8");
        return {
          content: [{ type: "text", text: conteudo }],
        };
      }

      case "escrever_arquivo": {
        const caminho = caminhoSeguro(args.caminho);
        await fs.mkdir(path.dirname(caminho), { recursive: true });
        await fs.writeFile(caminho, args.conteudo, "utf-8");
        return {
          content: [{ type: "text", text: `Arquivo '${args.caminho}' salvo com sucesso.` }],
        };
      }

      case "listar_arquivos": {
        const pasta = caminhoSeguro(args.pasta ?? ".");
        const entradas = await fs.readdir(pasta, { withFileTypes: true });
        const lista = entradas.map((e) => `${e.isDirectory() ? "📁" : "📄"} ${e.name}`);
        return {
          content: [{ type: "text", text: lista.join("\n") || "(pasta vazia)" }],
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
console.error(`[filesystem-mcp] Iniciado. Pasta raiz: ${PASTA_RAIZ}`);
