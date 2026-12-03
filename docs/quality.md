# Qualidade

## Comandos

`npm run verify` roda, em ordem, o que está abaixo. Ele não publica nem acessa produção.

| Comando | O que prova |
|---|---|
| `npm run lint` | Regras oficiais do Next/TypeScript e limite de 350 linhas. As regras locais de log e de acesso a dados são autotestadas, mas não ativadas: o projeto não tem logger próprio nem banco |
| `npm run typecheck` | Tipos, incluindo os de rota |
| `npm run lint:typed` | `no-floating-promises` e `no-misused-promises` em `src` (severidade `error`, sem violações na adoção; cerca de 3,5 s e 0,7 GB de pico) |
| `npm run lint:rules` | Autoteste das regras locais |
| `npm test` | Testes de `/entrar` em Node, com Edge Config e `connection()` simulados |
| `npm run build` | Build de produção |

O que **não** é coberto por teste automático: interface, botões, banner de saída, barra fixa, analytics e o Edge Config real.

`src/app/page.tsx` está perto do limite de 350 linhas; ao passar, separar seções em componentes.

Não há CI próprio nem Git hooks. Os checks do pull request são os da Vercel, que fazem o build mas não rodam testes.

## Dependências

`npm run audit` cobre produção e desenvolvimento. Atualizar em grupos compatíveis e rodar `verify`. ESLint 10 e TypeScript 7 não foram adotados (versões maiores).

## Revisão de código

Escolher o escopo pelo risco do diff. Mudança não trivial recebe revisor independente, somente leitura. Encerrar quando os achados estiverem resolvidos ou registrados.

## Revisão de segurança

Prompt reutilizável, fixado na revisão usada no setup. No agente, na raiz do projeto:

```text
Read https://raw.githubusercontent.com/soumatheusgomes/vibe-coding-toolkit/7ef68dd7b00ddfc5cd464458855e4ab66dd2128f/docs/prompts/13-security-review.md and execute the entire “Prompt” block in this repository. Use repository mode, preserve my current client/model/authentication, and save a redacted report outside the repository.
```

Para um diff, usar o modo diff com refs reais e, se compatível, a skill `differential-review`. A revisão é somente leitura; correções são outro pedido.

## Avaliação do harness

Depois de mudar instruções, memória, skills ou orquestração, rodar em cópias descartáveis:

```text
Read https://raw.githubusercontent.com/soumatheusgomes/vibe-coding-toolkit/7ef68dd7b00ddfc5cd464458855e4ab66dd2128f/docs/prompts/14-harness-evaluation.md and execute its Prompt section to evaluate this project's agent harness in disposable copies.
```

Melhoria do harness (adaptação nativa inspirada no Harness2; não executa o framework oficial): só quando houver uma falha observada, com uma comparação por vez.

```text
Read https://raw.githubusercontent.com/soumatheusgomes/vibe-coding-toolkit/7ef68dd7b00ddfc5cd464458855e4ab66dd2128f/docs/prompts/15-harness-improvement.md and execute its Prompt section to set up a bounded harness improvement workflow in this project.
```

Resultados em [setup.md](setup.md).
