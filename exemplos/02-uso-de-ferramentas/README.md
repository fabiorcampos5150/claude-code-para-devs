# Módulo 02 — Uso de Ferramentas (Tool Use)

> **Objetivo**: entender como o Claude usa ferramentas e como controlá-las.

---

## 2.1 — Como o Claude usa ferramentas

O Claude tem acesso a ferramentas que executam ações reais:

```
Ferramentas Nativas do Claude Code:
├── Read          → lê arquivos
├── Write         → cria/sobrescreve arquivos
├── Edit          → edita trechos de arquivos (mais seguro que Write)
├── Bash          → executa comandos no terminal
├── WebSearch     → busca na internet
└── WebFetch      → lê páginas específicas
```

O Claude decide **sozinho** quando usar cada ferramenta. Você não precisa dizer "agora leia o arquivo X" — ele faz quando precisar.

---

## 2.2 — Aprovando e rejeitando ações

Quando o Claude quer fazer algo, ele mostra a ação e aguarda aprovação:

```
Claude quer executar:
  Bash: npm run test

[y] Aprovar  [n] Rejeitar  [a] Aprovar tudo desta sessão
```

Você pode:
- **y** → aprova uma vez
- **n** → rejeita e o Claude tenta outra abordagem
- **a** → aprova todas as ações iguais nesta sessão

---

## 2.3 — Controlando permissões via settings.json

```json
{
  "permissions": {
    "allow": [
      "Bash(git *)",       // qualquer git command
      "Bash(npm test)",    // apenas npm test
      "Bash(ls *)"         // apenas ls
    ],
    "deny": [
      "Bash(rm -rf *)",    // nunca deletar com -rf
      "Bash(sudo *)"       // nunca usar sudo
    ]
  }
}
```

---

## 2.4 — Exercício: Trabalhando com a API

Os arquivos `api-cliente.js` e `api-cliente.test.js` têm uma implementação incompleta.

Peça ao Claude:
```
"Complete a implementação da função buscarUsuario() e rode os testes"
```

Observe o Claude:
1. Ler os arquivos para entender o contexto
2. Implementar o código
3. Rodar `npm test` para verificar

---

## 2.5 — Agentes em Subcontextos

Para tarefas longas, o Claude pode spawnar subagentes:

```
Claude principal
├── Subagente 1: "revise todos os arquivos TypeScript"
├── Subagente 2: "gere testes para as funções sem cobertura"
└── Subagente 3: "atualize a documentação"
```

Isso protege o contexto principal de ser preenchido com resultados intermediários.
