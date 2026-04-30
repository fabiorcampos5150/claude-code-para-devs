# Boas Práticas — Segurança com Claude Code

> Como usar o Claude Code de forma segura em projetos reais.

---

## Regra 1: Nunca exponha credenciais no chat

**NUNCA faça isso:**
```
"Aqui está minha connection string: postgres://admin:senha123@prod.db.com/app"
```

**Faça isso:**
```
"A connection string está em DATABASE_URL no .env (não commitado). 
Use process.env.DATABASE_URL no código."
```

---

## Regra 2: Configure o que o Claude pode fazer automaticamente

```json
// .claude/settings.json
{
  "permissions": {
    "allow": [
      "Bash(git status)",
      "Bash(git diff *)",
      "Bash(npm test)",
      "Bash(npm run lint)"
    ],
    "deny": [
      "Bash(git push *)",       // push sempre pede confirmação
      "Bash(rm -rf *)",         // deletar recursivo nunca
      "Bash(sudo *)",           // sudo nunca
      "Bash(curl * | bash *)"   // pipe para bash nunca
    ]
  }
}
```

---

## Regra 3: Revise o diff antes de commitar

O Claude pode cometer erros. Sempre revise:

```bash
git diff HEAD        # veja tudo que mudou
git diff --stat      # resumo dos arquivos
git stash            # se precisar desfazer tudo rapidamente
```

---

## Regra 4: Use branches para experimentos

```bash
# Antes de pedir refatorações grandes
git checkout -b experimento/refatoracao-auth

# Peça ao Claude para fazer as mudanças
# Se não gostar, descarte a branch
git checkout main
git branch -D experimento/refatoracao-auth
```

---

## Regra 5: MCPs com menor privilégio

```json
// filesystem MCP: acesso apenas à pasta do projeto, nunca /
// database MCP: conta read-only para consultas
// github MCP: token com apenas as permissões necessárias
{
  "mcpServers": {
    "banco-readonly": {
      "command": "node",
      "args": ["./mcps/database-mcp/index.js"],
      "env": {
        "DB_USER": "readonly_user",  // conta limitada
        "DB_PASSWORD": "${DB_READONLY_PASSWORD}"  // de variável de ambiente
      }
    }
  }
}
```

---

## Regra 6: Cuidado com código gerado

Sempre verifique código gerado pelo Claude para:

- [ ] SQL injection (queries parametrizadas, não interpolação)
- [ ] XSS (sanitização de inputs em HTML)
- [ ] Exposição de dados sensíveis em logs
- [ ] Dependências com vulnerabilidades (`npm audit`)
- [ ] Secrets hardcoded no código

---

## Checklist de Segurança por Tipo de Tarefa

### Ao gerar endpoints de API
- [ ] Autenticação verificada?
- [ ] Autorização (quem pode fazer o quê)?
- [ ] Validação de input?
- [ ] Rate limiting?
- [ ] Logs sem dados sensíveis?

### Ao trabalhar com banco de dados
- [ ] Queries parametrizadas (nunca concatenar SQL)?
- [ ] Princípio do menor privilégio na conta?
- [ ] Migrations reversíveis?

### Ao integrar APIs externas
- [ ] Credenciais em variáveis de ambiente?
- [ ] Timeouts configurados?
- [ ] Tratamento de erros e rate limit?
