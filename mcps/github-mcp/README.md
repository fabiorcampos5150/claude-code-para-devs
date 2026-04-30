# MCP GitHub — Exemplo Didático

> Nível: **Avançado** — MCP com autenticação, paginação e tratamento de rate limit.

## O que este MCP faz

Permite ao Claude interagir com repositórios GitHub:

| Ferramenta | O que faz |
|-----------|-----------|
| `listar_issues` | Lista issues abertas/fechadas |
| `criar_issue` | Cria nova issue com labels |
| `listar_prs` | Lista Pull Requests |
| `ler_arquivo_repositorio` | Lê código de qualquer repo público |

## Configuração

### 1. Crie um Personal Access Token no GitHub
Vá em: GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)

Permissões necessárias:
- `repo` — para repositórios privados
- `public_repo` — apenas para repos públicos

### 2. Configure como variável de ambiente
```bash
export GITHUB_TOKEN=ghp_seu_token_aqui
```

Ou adicione ao `.env` (nunca commite este arquivo!):
```
GITHUB_TOKEN=ghp_seu_token_aqui
```

### 3. Configure no Claude Code
```json
{
  "mcpServers": {
    "github": {
      "command": "node",
      "args": ["/caminho/github-mcp/index.js"],
      "env": {
        "GITHUB_TOKEN": "${GITHUB_TOKEN}"
      }
    }
  }
}
```

## Exemplo de uso no Claude

```
Você: "Liste as issues abertas do repositório anthropics/claude-code 
       com a label 'bug' e crie um resumo das mais urgentes"

Claude: [chama listar_issues]
        [analisa as issues]
        [cria resumo estruturado]
```

## Conceitos demonstrados

1. **Autenticação com token**: usando Octokit com token Bearer
2. **Rate limiting**: tratamento específico do erro 403 do GitHub
3. **Validação de tipo**: verifica se o caminho é arquivo antes de ler
4. **Variáveis de ambiente**: token nunca hardcoded no código
