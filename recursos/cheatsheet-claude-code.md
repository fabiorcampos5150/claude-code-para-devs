# Cheatsheet — Claude Code

## Instalação e Início

```bash
npm install -g @anthropic-ai/claude-code   # instala
claude                                      # inicia no diretório atual
claude src/app.js                          # com arquivo no contexto
claude "faça X"                            # com tarefa inicial
claude --model claude-opus-4-7             # especifica o modelo
```

---

## Comandos Built-in (dentro da sessão)

| Comando | O que faz |
|---------|-----------|
| `/help` | Lista todos os comandos disponíveis |
| `/clear` | Limpa a conversa (CLAUDE.md persiste) |
| `/compact` | Resume a conversa, libera contexto |
| `/config` | Abre as configurações |
| `/status` | Mostra modelo, uso de contexto |
| `/cost` | Mostra custo estimado da sessão |
| `Ctrl+C` | Cancela a ação atual do Claude |
| `Ctrl+D` | Encerra a sessão |

---

## Skills (Comandos Personalizados)

Crie arquivos `.md` em `.claude/commands/`:

```
.claude/commands/meu-comando.md  →  /meu-comando
```

Use `$ARGUMENTS` no arquivo para passar argumentos:
```
/meu-comando argumento1 argumento2
```

---

## MCPs — Configuração Rápida

```json
// .claude/settings.json
{
  "mcpServers": {
    "nome": {
      "command": "npx",
      "args": ["-y", "@mcp/servidor"],
      "env": { "API_KEY": "${API_KEY}" }
    }
  }
}
```

MCPs prontos (instalar com npx):
- `@modelcontextprotocol/server-filesystem` — arquivos
- `@modelcontextprotocol/server-github` — GitHub
- `@modelcontextprotocol/server-postgres` — PostgreSQL
- `@modelcontextprotocol/server-sqlite` — SQLite
- `@modelcontextprotocol/server-brave-search` — busca web

---

## Permissões

```json
{
  "permissions": {
    "allow": ["Bash(npm *)", "Bash(git *)"],
    "deny": ["Bash(rm -rf *)", "Bash(sudo *)"]
  }
}
```

Padrões de match:
- `"Bash(git *)"` — qualquer comando git
- `"Bash(npm test)"` — apenas este comando exato
- `"Read(*)"` — ler qualquer arquivo
- `"Write(src/*)"` — escrever apenas em src/

---

## Modelos Disponíveis (2025)

| Modelo | ID | Melhor para |
|--------|----|-------------|
| Claude Opus 4.7 | `claude-opus-4-7` | Tarefas complexas, código de alto nível |
| Claude Sonnet 4.6 | `claude-sonnet-4-6` | Equilíbrio velocidade/qualidade (padrão) |
| Claude Haiku 4.5 | `claude-haiku-4-5-20251001` | Tarefas simples, alta velocidade |

---

## Atalhos de Teclado

| Atalho | Ação |
|--------|------|
| `↑` / `↓` | Navega no histórico |
| `Ctrl+C` | Cancela ação em andamento |
| `Ctrl+D` | Sai da sessão |
| `Tab` | Autocomplete de comandos `/` |

---

## Hooks (Automações)

```json
// .claude/settings.json
{
  "hooks": {
    "PreToolUse": [{
      "matcher": "Bash",
      "hooks": [{
        "type": "command",
        "command": "echo 'Claude vai executar um comando bash'"
      }]
    }],
    "Stop": [{
      "hooks": [{
        "type": "command", 
        "command": "say 'Claude terminou'"  // macOS text-to-speech
      }]
    }]
  }
}
```

---

## Fluxo de Trabalho Recomendado

```bash
# 1. Início do dia
git pull
claude

# 2. Durante o trabalho
# Descreva a tarefa com critério de aceite
# Revise cada mudança proposta
# Use /compact se o contexto encher

# 3. Antes de commitar
git diff          # revise o diff
npm test          # garanta que os testes passam
git add <arquivos específicos>  # não use git add .
git commit -m "feat: descrição"

# 4. Nunca
# git push sem revisar
# --no-verify para pular hooks
# --force sem realmente precisar
```
