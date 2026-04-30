/**
 * MCP GitHub — Exemplo Didático
 *
 * Conecta o Claude à GitHub API para ler issues, PRs e código.
 * Conceitos: autenticação com token, paginação, rate limiting.
 *
 * Requer: GITHUB_TOKEN no ambiente (token pessoal com repo scope)
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { Octokit } from "@octokit/rest";

// ─── Autenticação ─────────────────────────────────────────────────────────────

const token = process.env.GITHUB_TOKEN;
if (!token) {
  console.error("[github-mcp] ERRO: GITHUB_TOKEN não configurado.");
  process.exit(1);
}

const octokit = new Octokit({ auth: token });

// ─── Servidor ─────────────────────────────────────────────────────────────────

const server = new Server(
  { name: "github-mcp-exemplo", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

// ─── Ferramentas ──────────────────────────────────────────────────────────────

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "listar_issues",
      description: "Lista issues abertas de um repositório GitHub.",
      inputSchema: {
        type: "object",
        properties: {
          owner: { type: "string", description: "Dono do repositório (ex: 'anthropics')" },
          repo: { type: "string", description: "Nome do repositório (ex: 'claude-code')" },
          estado: {
            type: "string",
            enum: ["open", "closed", "all"],
            default: "open",
          },
          limite: { type: "number", description: "Máximo de issues (padrão: 10)", default: 10 },
        },
        required: ["owner", "repo"],
      },
    },
    {
      name: "criar_issue",
      description: "Cria uma nova issue em um repositório.",
      inputSchema: {
        type: "object",
        properties: {
          owner: { type: "string" },
          repo: { type: "string" },
          titulo: { type: "string", description: "Título da issue" },
          corpo: { type: "string", description: "Descrição em markdown" },
          labels: {
            type: "array",
            items: { type: "string" },
            description: "Labels a aplicar (devem existir no repositório)",
          },
        },
        required: ["owner", "repo", "titulo"],
      },
    },
    {
      name: "listar_prs",
      description: "Lista Pull Requests de um repositório.",
      inputSchema: {
        type: "object",
        properties: {
          owner: { type: "string" },
          repo: { type: "string" },
          estado: { type: "string", enum: ["open", "closed", "all"], default: "open" },
        },
        required: ["owner", "repo"],
      },
    },
    {
      name: "ler_arquivo_repositorio",
      description: "Lê o conteúdo de um arquivo de um repositório público.",
      inputSchema: {
        type: "object",
        properties: {
          owner: { type: "string" },
          repo: { type: "string" },
          caminho: { type: "string", description: "Caminho do arquivo (ex: 'src/index.js')" },
          ref: { type: "string", description: "Branch ou commit (padrão: main)", default: "main" },
        },
        required: ["owner", "repo", "caminho"],
      },
    },
  ],
}));

// ─── Execução ─────────────────────────────────────────────────────────────────

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case "listar_issues": {
        const { data } = await octokit.issues.listForRepo({
          owner: args.owner,
          repo: args.repo,
          state: args.estado ?? "open",
          per_page: args.limite ?? 10,
        });

        const resumo = data.map((i) =>
          `#${i.number} [${i.state}] ${i.title}\n  Labels: ${i.labels.map((l) => l.name).join(", ") || "nenhuma"}\n  ${i.html_url}`
        );

        return { content: [{ type: "text", text: resumo.join("\n\n") || "Nenhuma issue encontrada." }] };
      }

      case "criar_issue": {
        const { data } = await octokit.issues.create({
          owner: args.owner,
          repo: args.repo,
          title: args.titulo,
          body: args.corpo ?? "",
          labels: args.labels ?? [],
        });

        return {
          content: [{
            type: "text",
            text: `Issue criada: #${data.number} — ${data.html_url}`,
          }],
        };
      }

      case "listar_prs": {
        const { data } = await octokit.pulls.list({
          owner: args.owner,
          repo: args.repo,
          state: args.estado ?? "open",
          per_page: 10,
        });

        const resumo = data.map((pr) =>
          `#${pr.number} [${pr.state}] ${pr.title}\n  Branch: ${pr.head.ref} → ${pr.base.ref}\n  ${pr.html_url}`
        );

        return { content: [{ type: "text", text: resumo.join("\n\n") || "Nenhum PR encontrado." }] };
      }

      case "ler_arquivo_repositorio": {
        const { data } = await octokit.repos.getContent({
          owner: args.owner,
          repo: args.repo,
          path: args.caminho,
          ref: args.ref ?? "main",
        });

        if (data.type !== "file") {
          throw new Error(`'${args.caminho}' não é um arquivo (é: ${data.type})`);
        }

        const conteudo = Buffer.from(data.content, "base64").toString("utf-8");
        return { content: [{ type: "text", text: conteudo }] };
      }

      default:
        throw new Error(`Ferramenta desconhecida: ${name}`);
    }
  } catch (erro) {
    // Trata rate limit especificamente
    if (erro.status === 403 && erro.message.includes("rate limit")) {
      return {
        content: [{ type: "text", text: "Rate limit da GitHub API atingido. Aguarde alguns minutos." }],
        isError: true,
      };
    }

    return {
      content: [{ type: "text", text: `Erro: ${erro.message}` }],
      isError: true,
    };
  }
});

// ─── Inicialização ────────────────────────────────────────────────────────────

const transport = new StdioServerTransport();
await server.connect(transport);
console.error("[github-mcp] Iniciado. Autenticado com token GitHub.");
