# Módulo 04 — Contexto e Memória

> **Objetivo**: entender como gerenciar o contexto do Claude para sessões longas.

---

## 4.1 — O Limite de Contexto

O Claude tem uma janela de contexto (quantidade de texto que consegue "lembrar" na sessão atual). Em projetos grandes, ela pode encher.

```
┌─────────────────────────────────────────────────────┐
│ Janela de Contexto (200k tokens)                    │
│                                                     │
│ CLAUDE.md       │ Conversa atual  │ Resultados     │
│ (~500 tokens)   │ (~5k tokens)    │ de ferramentas │
│                                  │ (~muitos!)      │
└─────────────────────────────────────────────────────┘
```

Quando o contexto enche, o Claude começa a "esquecer" as mensagens mais antigas.

---

## 4.2 — Estratégias para Contexto Longo

### Compactação automática
O Claude Code compacta mensagens antigas automaticamente. Você pode forçar:
```
/compact    ← resume a conversa e libera contexto
```

### CLAUDE.md como memória persistente
Tudo que o Claude descobrir durante a sessão pode ser salvo no `CLAUDE.md`:
```
"Salve no CLAUDE.md as convenções que você descobriu neste projeto"
```

### Subagentes para isolamento
```
"Use um subagente para analisar apenas src/auth/ e me traga um resumo"
```
O subagente trabalha com contexto isolado — os resultados voltam como texto compacto.

---

## 4.3 — Memory System (Auto Memory)

O Claude Code pode manter memória entre sessões usando arquivos:

```
~/.claude/projects/<projeto>/memory/
├── MEMORY.md           ← índice de todas as memórias
├── user_perfil.md      ← quem é o usuário
├── feedback_estilo.md  ← preferências de código
└── projeto_status.md  ← estado atual do projeto
```

Para salvar algo:
```
"Lembre que preferimos async/await a .then() neste projeto"
"Lembre que o módulo de pagamentos não tem testes ainda"
```

---

## 4.4 — Contexto por Pasta (CLAUDE.md hierárquico)

Você pode ter `CLAUDE.md` em subpastas com contexto específico:

```
projeto/
├── CLAUDE.md              ← contexto global
├── src/
│   ├── CLAUDE.md          ← contexto do código-fonte
│   └── auth/
│       └── CLAUDE.md      ← contexto específico de auth
└── tests/
    └── CLAUDE.md          ← contexto dos testes
```

---

## 4.5 — Exercício: Gerenciando Contexto

1. Abra uma sessão: `claude`
2. Peça para analisar 5+ arquivos grandes
3. Observe o aviso de contexto preenchendo
4. Use `/compact` e note o que foi resumido
5. Peça para salvar as descobertas no `CLAUDE.md`
6. Feche e reabra a sessão — o conhecimento persiste!

---

## 4.6 — Anti-padrões de Contexto

| Anti-padrão | Problema | Solução |
|-------------|---------|---------|
| Colar logs enormes no chat | Preenche contexto | Use arquivo temporário |
| Pedir análise de 100 arquivos de uma vez | Contexto esgota | Divida em etapas |
| Repetir o mesmo contexto toda sessão | Desperdício | Coloque no CLAUDE.md |
| Deixar o Claude adivinhar a stack | Respostas genéricas | Especifique no CLAUDE.md |
