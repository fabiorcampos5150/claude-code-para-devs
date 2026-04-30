# Boas Práticas — Gestão de Contexto

> Como estruturar o contexto para sessões mais eficientes e consistentes.

---

## O CLAUDE.md como Contrato

O `CLAUDE.md` define as **regras do jogo** para o agente. Pense nele como:

- O manual de onboarding de um dev novo no time
- O briefing que você daria para um consultor externo
- As regras que você não quer ter que repetir toda sessão

### Estrutura recomendada

```markdown
# Nome do Projeto

## Contexto do Negócio
O que o projeto faz e por que existe (2-3 linhas).

## Stack Técnica
- Runtime: Node.js 20 + TypeScript 5
- Banco: PostgreSQL 16 via Prisma
- Testes: Vitest + Testing Library
- CI/CD: GitHub Actions

## Comandos Principais
\`\`\`bash
npm run dev          # servidor local (porta 3000)
npm test             # roda testes (coverage automático)
npm run db:migrate   # aplica migrations
npm run db:seed      # popula banco com dados de teste
\`\`\`

## Convenções de Código
- Funções assíncronas: sempre async/await, nunca .then()
- Erros: throw Error() com mensagem em pt-BR
- Testes: um describe por módulo, nomes em "deve_fazer_X_quando_Y"
- Commits: Conventional Commits (feat/fix/refactor/docs/test)

## Contexto Atual
<!-- Atualize conforme o projeto evolui -->
- Módulo em desenvolvimento: autenticação JWT
- Bug conhecido: #234 — paginação quebra com filtros combinados
- Próxima release: 15/05

## O que NÃO fazer
- Não commitar direto na main
- Não usar `any` em TypeScript sem comentário explicando por quê
- Não deixar console.log em código de produção
```

---

## CLAUDE.md em Subpastas

Para módulos complexos, adicione contexto específico:

```markdown
# src/auth/CLAUDE.md

## Módulo de Autenticação

Este módulo implementa JWT com refresh tokens.

### Arquivos principais
- `jwt.service.ts` — geração e validação de tokens
- `auth.middleware.ts` — middleware de proteção de rotas
- `session.repository.ts` — persistência de refresh tokens

### Regras específicas
- Tokens de acesso expiram em 15 minutos
- Refresh tokens expiram em 30 dias
- Nunca logue o token em produção
- Sempre hash passwords com bcrypt (custo 12)
```

---

## Atualizando o Contexto Durante a Sessão

Quando o Claude descobrir algo importante:

```
"Salve no CLAUDE.md que descobrimos que a função 
 processarPagamento() não é idempotente — importante 
 para o módulo de retry."
```

---

## Limpando Contexto Desnecessário

Antes de iniciar uma tarefa nova e não relacionada:

```
/clear    ← limpa a conversa, mantém o CLAUDE.md
/compact  ← resume a conversa existente (não perde progresso)
```
