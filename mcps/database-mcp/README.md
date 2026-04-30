# MCP Database — Exemplo Didático (SQLite)

> Nível: **Intermediário** — MCP com banco de dados e proteção contra SQL injection.

## O que este MCP faz

Permite ao Claude consultar um banco SQLite via linguagem natural:

> "Quais produtos têm estoque abaixo de 20 unidades?"

O Claude converte para SQL e chama a ferramenta `executar_sql`.

## Ferramentas expostas

| Ferramenta | O que faz |
|-----------|-----------|
| `executar_sql` | Executa SELECT no banco (escrita bloqueada) |
| `listar_tabelas` | Mostra schema de todas as tabelas |
| `resumo_banco` | Contagem de registros por tabela |

## Conceitos de segurança demonstrados

1. **Somente leitura**: bloqueia INSERT/UPDATE/DELETE/DROP
2. **Sem interpolação de string**: usa `db.prepare()` para queries parametrizadas
3. **Schema discovery**: Claude aprende a estrutura antes de consultar

## Como usar

```bash
npm install
node index.js

# Com banco customizado
DB_PATH=/meu/banco.db node index.js
```

## Exemplo de interação

```
Você: "Mostre o total de vendas por categoria de produto"

Claude: [chama listar_tabelas para entender o schema]
        [chama executar_sql com:]
        SELECT p.categoria, SUM(v.total) as total_vendas
        FROM vendas v
        JOIN produtos p ON p.id = v.produto_id
        GROUP BY p.categoria
        ORDER BY total_vendas DESC
```

## Configurar no Claude Code

```json
{
  "mcpServers": {
    "banco": {
      "command": "node",
      "args": ["/caminho/database-mcp/index.js"],
      "env": {
        "DB_PATH": "/caminho/para/banco.db"
      }
    }
  }
}
```
