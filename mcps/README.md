# MCPs — Model Context Protocol

O **Model Context Protocol (MCP)** é um protocolo aberto que permite ao Claude se conectar a sistemas e ferramentas externas de forma padronizada.

## Como funciona

```
┌─────────────────┐         ┌─────────────────┐         ┌──────────────┐
│   Claude Code   │ ←─────→ │   MCP Server    │ ←─────→ │  Sistema     │
│   (cliente)     │  stdio   │   (adaptador)   │  API    │  Externo     │
└─────────────────┘  ou SSE └─────────────────┘         └──────────────┘
```

O MCP Server expõe **ferramentas** (tools) que o Claude pode chamar, assim como o Claude chama funções internas.

## MCPs neste repositório

| Pasta | O que faz | Dificuldade |
|-------|-----------|-------------|
| [filesystem-mcp](filesystem-mcp/) | Lê/escreve arquivos com contexto seguro | Iniciante |
| [database-mcp](database-mcp/) | Consulta banco SQLite com SQL natural | Intermediário |
| [github-mcp](github-mcp/) | Cria issues, PRs e lê repositórios | Avançado |

## Instalando MCPs prontos (sem programar)

O ecossistema já tem muitos MCPs prontos. Configure em `.claude/settings.json`:

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/caminho/seguro"]
    },
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "ghp_..."
      }
    },
    "postgres": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-postgres"],
      "env": {
        "POSTGRES_CONNECTION_STRING": "postgresql://..."
      }
    }
  }
}
```

## Criando seu próprio MCP

Um MCP mínimo em Node.js precisa:
1. Receber mensagens JSON via stdin
2. Responder via stdout
3. Declarar suas ferramentas no método `initialize`
4. Executar as ferramentas quando chamadas

Veja os exemplos nesta pasta para implementações completas.

## Segurança com MCPs

- **Princípio do menor privilégio**: dê ao MCP apenas o acesso que precisa
- **Nunca exponha credenciais** diretamente no `settings.json` — use variáveis de ambiente
- **Restrinja caminhos**: o filesystem MCP deve ter acesso apenas às pastas necessárias
- **Logue as chamadas**: MCPs de produção devem registrar quem chamou o quê
