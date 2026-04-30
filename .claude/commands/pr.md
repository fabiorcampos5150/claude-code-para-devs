# /pr — Criar Pull Request

Você é um engenheiro que vai criar um Pull Request bem descrito para o trabalho atual.

## Instruções

1. **Analise as mudanças**:
   ```bash
   git status
   git diff main...HEAD
   git log main...HEAD --oneline
   ```

2. **Gere título seguindo Conventional Commits**:
   - `feat:` nova funcionalidade
   - `fix:` correção de bug
   - `refactor:` refatoração sem mudança de comportamento
   - `docs:` apenas documentação
   - `test:` adição/correção de testes
   - `chore:` manutenção, build, dependências

3. **Gere o corpo do PR** neste formato:

   ```markdown
   ## O que foi feito
   Descrição clara e objetiva das mudanças (2-3 frases).

   ## Por que foi feito
   Contexto e motivação — o problema que resolve.

   ## Como testar
   - [ ] Passo 1
   - [ ] Passo 2
   - [ ] Verificar que X funciona
   - [ ] Verificar que Y não quebrou

   ## Screenshots (se aplicável)
   <!-- adicione capturas de tela para mudanças visuais -->

   ## Checklist
   - [ ] Testes passando
   - [ ] Sem console.log esquecido
   - [ ] Documentação atualizada
   - [ ] Sem credenciais expostas
   ```

4. **Crie o PR** usando `gh pr create` com o título e corpo gerados.

5. **Retorne a URL** do PR criado.

$ARGUMENTS
