# Claude Code para Devs — Guia do Projeto

Este repositório é material didático para demonstrar o uso do **Claude Code** em desenvolvimento de software com IA.

## O que você vai aprender

- Como configurar **Skills** (comandos personalizados `/slash`)
- Como criar e conectar **MCPs** (Model Context Protocol)
- **Boas práticas** de contexto, prompts e segurança
- Fluxos reais de desenvolvimento com IA

## Estrutura do Repositório

```
.
├── .claude/
│   ├── settings.json          # Configurações e permissões
│   └── commands/              # Skills (comandos /slash personalizados)
│       ├── revisar.md
│       ├── testar.md
│       ├── documentar.md
│       └── refatorar.md
├── mcps/                      # Servidores MCP de exemplo
│   ├── filesystem-mcp/        # MCP: leitura/escrita de arquivos
│   ├── database-mcp/          # MCP: consultas em banco de dados
│   └── github-mcp/            # MCP: integração com GitHub
├── exemplos/                  # Exemplos progressivos
│   ├── 01-primeiros-passos/
│   ├── 02-uso-de-ferramentas/
│   ├── 03-agentes-autonomos/
│   └── 04-contexto-e-memoria/
├── boas-praticas/             # Guias de boas práticas
└── recursos/                  # Cheatsheets e referências
```

## Como usar este repositório

1. Clone e abra no VS Code ou terminal
2. Instale o Claude Code: `npm install -g @anthropic-ai/claude-code`
3. Rode `claude` na raiz do projeto
4. O `CLAUDE.md` é carregado automaticamente no contexto
5. Use `/revisar`, `/testar`, `/documentar` nas suas sessões

## Convenções deste projeto

- Respostas sempre em **português**
- Código em **inglês** (variáveis, funções, comentários técnicos)
- Exemplos com complexidade progressiva
- Cada pasta tem seu próprio `README.md` explicativo
