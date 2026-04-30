# Módulo 01 — Primeiros Passos com Claude Code

> **Objetivo**: entender o loop básico de trabalho com o agente.

---

## 1.1 — O que é o Claude Code?

Claude Code é um agente de desenvolvimento que roda no seu terminal. Diferente de um chatbot, ele:

- **Lê arquivos reais** do seu projeto
- **Executa comandos** no terminal (git, npm, python...)
- **Edita código** diretamente
- **Mantém contexto** durante toda a sessão

```
Você escreve uma mensagem → Claude pensa → Claude usa ferramentas → Claude responde
                                                    ↑
                                          (read, write, bash, browser...)
```

---

## 1.2 — Iniciando uma sessão

```bash
# Na pasta do projeto
claude

# Com um arquivo específico no contexto
claude src/app.js

# Com uma tarefa inicial
claude "explique o que este projeto faz"
```

---

## 1.3 — O CLAUDE.md — Seu Briefing Permanente

O `CLAUDE.md` é lido automaticamente em cada sessão. É como briefar um desenvolvedor novo:

```markdown
# Meu Projeto

## O que é
API REST em Node.js para gestão de pedidos.

## Comandos importantes
- `npm run dev` — inicia servidor de desenvolvimento
- `npm test` — roda os testes
- `npm run db:migrate` — aplica migrations

## Convenções
- TypeScript com strict mode
- Tests com Jest
- Banco PostgreSQL
```

**Regra de ouro**: tudo que você repete toda sessão, coloque no `CLAUDE.md`.

---

## 1.4 — Exercício Prático

Abra o arquivo `exercicio.js` nesta pasta e peça ao Claude:

```
"Explique o que a função calcularFrete() faz e encontre possíveis problemas"
```

Observe como o Claude:
1. Lê o arquivo automaticamente
2. Analisa o código
3. Faz perguntas se necessário

---

## 1.5 — Modos de Permissão

| Modo | Comportamento |
|------|--------------|
| Padrão | Pede confirmação para ações destrutivas |
| `--dangerously-skip-permissions` | Executa tudo sem pedir (CUIDADO!) |
| `settings.json` | Configura o que é automático e o que pede confirmação |

**Recomendação**: sempre revise o `settings.json` antes de iniciar um projeto.
