# MCP Filesystem — Exemplo Didático

> Nível: **Iniciante** — Primeiro MCP para entender a estrutura básica.

## O que este MCP faz

Expõe 3 ferramentas para o Claude manipular arquivos **dentro de uma pasta segura**:

| Ferramenta | O que faz |
|-----------|-----------|
| `ler_arquivo` | Lê o conteúdo de um arquivo de texto |
| `escrever_arquivo` | Cria ou sobrescreve um arquivo |
| `listar_arquivos` | Lista conteúdo de uma pasta |

## Conceitos demonstrados

- **Estrutura mínima de um MCP Server** (Server, Transport, Handlers)
- **Declaração de ferramentas** com JSON Schema para validação
- **Sandbox de segurança** — evita path traversal (`../../etc/passwd`)
- **Tratamento de erros** — retorna erro legível ao invés de crashar

## Como usar

```bash
# Instalar dependências
npm install

# Rodar o MCP
node index.js

# Ou com pasta customizada
MCP_PASTA_RAIZ=/Users/eu/meu-projeto node index.js
```

## Configurar no Claude Code

Em `.claude/settings.json`:

```json
{
  "mcpServers": {
    "meus-arquivos": {
      "command": "node",
      "args": ["/caminho/para/filesystem-mcp/index.js"],
      "env": {
        "MCP_PASTA_RAIZ": "/Users/eu/meu-projeto"
      }
    }
  }
}
```

## Anatomia do código

```
index.js
├── caminhoSeguro()         ← valida que o caminho está na sandbox
├── ListToolsRequestSchema  ← declara as ferramentas disponíveis
└── CallToolRequestSchema   ← executa a ferramenta chamada pelo Claude
```

## O que acontece internamente

```
Claude → "liste os arquivos em src/"
   ↓
MCP Client (Claude Code) → chama ferramenta "listar_arquivos"
   ↓
MCP Server (index.js) → valida caminho, lê diretório
   ↓
Resposta → "📄 app.js\n📁 components\n📄 package.json"
   ↓
Claude → usa a lista para responder ao usuário
```
