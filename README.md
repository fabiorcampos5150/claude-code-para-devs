# Claude Code para Devs

> Repositório didático para aprender a usar o **Claude Code** com Skills, MCPs e boas práticas de desenvolvimento com IA.

---

## Por que este repositório existe?

O Claude Code não é apenas um chat com IA — é um **agente de desenvolvimento** que:
- Lê e edita arquivos reais do seu projeto
- Executa comandos no terminal
- Integra com ferramentas externas via MCP
- Pode ser customizado com skills (comandos `/slash`)

Este repositório mostra como usar tudo isso de forma estruturada e profissional.

---

## Índice

| Módulo | O que aprende |
|--------|---------------|
| [Skills](.claude/commands/) | Criar comandos `/slash` personalizados |
| [MCPs](mcps/) | Conectar Claude a sistemas externos |
| [Exemplos](exemplos/) | Fluxos reais de desenvolvimento |
| [Boas Práticas](boas-praticas/) | Contexto, prompts, segurança |
| [Recursos](recursos/) | Cheatsheets e referências rápidas |

---

## Pré-requisitos

```bash
# Instalar o Claude Code
npm install -g @anthropic-ai/claude-code

# Verificar instalação
claude --version

# Iniciar no projeto
claude
```

---

## Conceitos Fundamentais

### 1. CLAUDE.md — O Contexto Permanente
O arquivo `CLAUDE.md` na raiz é carregado automaticamente em **toda sessão**. É onde você define:
- O que o projeto faz
- Convenções de código
- Comandos úteis
- Comportamentos esperados do agente

### 2. Skills — Comandos Personalizados
Arquivos `.md` em `.claude/commands/` viram comandos `/slash`:
```
.claude/commands/revisar.md  →  /revisar
.claude/commands/testar.md   →  /testar
```

### 3. MCPs — Ferramentas Externas
Model Context Protocol permite conectar o Claude a:
- Bancos de dados
- APIs externas
- Sistema de arquivos
- GitHub, Jira, Slack...

### 4. Permissões — Controle de Segurança
O arquivo `.claude/settings.json` define o que o agente pode e não pode fazer automaticamente.

---

## Começando

```bash
git clone <este-repositório>
cd claude-code-para-devs
claude
```

Dentro da sessão, experimente:
```
/revisar        # Revisa o código atual
/testar         # Gera testes para o código
/documentar     # Documenta funções sem doc
/refatorar      # Sugere melhorias de código
```

---

## Estrutura de Arquivos

```
claude-code-para-devs/
├── CLAUDE.md                      ← lido automaticamente
├── README.md                      ← este arquivo
├── .claude/
│   ├── settings.json              ← permissões e configurações
│   └── commands/                  ← skills personalizadas
│       ├── revisar.md             → /revisar
│       ├── testar.md              → /testar
│       ├── documentar.md          → /documentar
│       └── refatorar.md           → /refatorar
├── mcps/
│   ├── README.md
│   ├── filesystem-mcp/
│   ├── database-mcp/
│   └── github-mcp/
├── exemplos/
│   ├── 01-primeiros-passos/
│   ├── 02-uso-de-ferramentas/
│   ├── 03-agentes-autonomos/
│   └── 04-contexto-e-memoria/
├── boas-praticas/
│   ├── prompts/
│   ├── contexto/
│   └── seguranca/
└── recursos/
    ├── cheatsheet-claude-code.md
    └── referencias.md
```
