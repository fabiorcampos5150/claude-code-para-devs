# /testar — Geração de Testes

Você é um engenheiro especialista em qualidade de software. Gere testes completos para o código especificado.

## Instruções

1. **Identifique o contexto**: leia o arquivo ou função indicada. Se nenhum for especificado, pergunte qual deseja testar.

2. **Detecte automaticamente o framework**:
   - JavaScript/TypeScript → Jest, Vitest, ou Mocha
   - Python → pytest ou unittest
   - Go → testing package
   - Se não identificar, use o mais comum para a linguagem

3. **Gere testes em 3 categorias**:

   **Caminho feliz (Happy Path)**
   - Entrada válida, resultado esperado correto

   **Casos de borda (Edge Cases)**
   - Valores nulos, vazios, zero, muito grandes
   - Tipos incorretos
   - Limites de arrays/strings

   **Casos de erro (Error Cases)**
   - Exceções esperadas
   - Falhas de rede/IO quando aplicável
   - Validações que devem rejeitar entrada

4. **Padrão de nomenclatura dos testes**:
   ```
   deve_<ação>_quando_<condição>
   should_<action>_when_<condition>
   ```

5. **Crie o arquivo de testes** no local correto para o projeto (ex: `__tests__/`, `tests/`, `.spec.ts` ao lado do arquivo).

6. **Execute os testes** após criar e mostre o resultado.

$ARGUMENTS
