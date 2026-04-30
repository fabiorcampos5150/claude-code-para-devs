# Boas Práticas — Engenharia de Prompts

> Como escrever instruções claras para o Claude Code.

---

## Princípio 1: Objetivo + Critério de Aceitação

**Ruim:**
```
"Melhore o código"
```

**Bom:**
```
"Refatore a função processarPagamento() em src/pagamentos.js para:
1. Separar a validação dos dados em uma função auxiliar
2. Adicionar tratamento de erro para cartão recusado
Critério: os 12 testes existentes devem continuar passando."
```

---

## Princípio 2: Escopo Explícito

**Ruim:**
```
"Adicione validação"
```

**Bom:**
```
"Adicione validação apenas em src/auth/registro.js. 
Não mexa nos outros arquivos de auth ainda."
```

---

## Princípio 3: Persona e Contexto

Para revisões e análises, definir uma persona melhora a qualidade:

```
"Você é um arquiteto de software sênior revisando código para produção.
Seja direto sobre problemas críticos. Não suavize issues de segurança."
```

---

## Princípio 4: Formato de Saída

```
"Analise os endpoints da API e retorne uma tabela markdown com:
| Endpoint | Método | Autenticado? | Validação de Input? | Problema |"
```

---

## Princípio 5: Iteração sobre Geração

Em vez de pedir tudo de uma vez:

```
Etapa 1: "Explique o que a classe UserService faz"
Etapa 2: "Que problemas você vê nela?"
Etapa 3: "Proponha a refatoração sem implementar ainda"
Etapa 4: "Implemente a mudança 1 e rode os testes"
```

---

## Anti-padrões Comuns

| Anti-padrão | Efeito | Correção |
|-------------|--------|----------|
| "Faça a mágica acontecer" | Resultado imprevisível | Especifique o que quer |
| Prompt de 3 parágrafos sem estrutura | Claude perde o fio | Use listas numeradas |
| Pedir tudo de uma vez | Qualidade baixa | Divida em etapas |
| Não especificar o que NÃO mudar | Mudanças inesperadas | "Não altere X" |
| Ignorar o contexto técnico | Respostas genéricas | Inclua stack e versões |

---

## Template para Tarefas Técnicas

```
**Contexto**: [o que está sendo feito e por quê]
**Escopo**: [exatamente o que deve ser modificado]
**Restrições**: [o que NÃO deve ser alterado]
**Critério de aceite**: [como verificar que está correto]
**Output esperado**: [formato da resposta]
```

Exemplo real:
```
**Contexto**: Estamos migrando de Express para Fastify
**Escopo**: Apenas os arquivos em src/routes/
**Restrições**: Não altere os controllers, apenas o roteamento
**Critério de aceite**: npm test deve passar; endpoints devem responder igual
**Output esperado**: Mostre o diff de cada arquivo antes de aplicar
```
