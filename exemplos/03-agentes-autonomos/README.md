# Módulo 03 — Agentes Autônomos

> **Objetivo**: tarefas complexas de múltiplos passos sem intervenção contínua.

---

## 3.1 — Quando usar o modo autônomo

O Claude Code funciona melhor de forma autônoma quando:

- A tarefa tem **objetivo claro e verificável** (ex: "todos os testes passando")
- O escopo está **delimitado** (ex: "apenas os arquivos em src/auth/")
- Você confia nas **permissões configuradas** no settings.json
- A tarefa é **reversível** (git é seu amigo)

---

## 3.2 — Padrão: Task → Verify → Commit

```bash
# 1. Defina a task com critério de aceitação claro
claude "adicione validação de email em todos os formulários. 
        Critério: npm test deve passar ao final."

# 2. Acompanhe o progresso no terminal
# Claude vai mostrar cada ferramenta que usa

# 3. Revise as mudanças antes de commitar
git diff

# 4. Se estiver bom, commite
git add -A && git commit -m "feat: validação de email em formulários"
```

---

## 3.3 — Agentes em Paralelo (Multi-Agent)

Para projetos maiores, o Claude principal pode delegar para subagentes:

```
Você: "Faça uma auditoria completa do projeto"

Claude principal:
├── Agente A → analisa segurança (auth, injection, XSS)
├── Agente B → analisa performance (queries N+1, cache)
├── Agente C → analisa cobertura de testes
└── Consolida os relatórios dos 3 agentes
```

Isso é mais eficiente do que fazer tudo sequencialmente.

---

## 3.4 — Loop Autônomo com /loop

```bash
# Monitora builds com auto-fix a cada 5 minutos
/loop 5m "verifique se o build está passando e corrija se necessário"

# Monitora PRs abertos
/loop 15m "liste PRs abertos há mais de 2 dias e crie um resumo"
```

---

## 3.5 — Exercício: Refatoração Autônoma

O arquivo `legado.js` tem código ruim intencional. Peça ao Claude:

```
"Refatore legado.js para código moderno:
- Use async/await ao invés de callbacks
- Extraia funções maiores que 20 linhas  
- Adicione tipagem JSDoc
- Garanta que os testes passem no final

Não mude o comportamento externo, apenas a estrutura interna."
```

---

## 3.6 — Limites e Segurança

Mesmo em modo autônomo, o Claude:
- **Não faz push** para repositórios remotos sem permissão
- **Pede confirmação** para ações destrutivas (rm, drop table...)
- **Para e pede ajuda** quando encontra ambiguidade
- **Reverte** se detectar que causou regressão nos testes
