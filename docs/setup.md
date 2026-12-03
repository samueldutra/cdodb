# Setup e evidências

## Origem

- Data: 2026-12-03. Base: commit `a497e30`.
- Toolkit: [vibe-coding-toolkit](https://github.com/soumatheusgomes/vibe-coding-toolkit), revisão `7ef68dd7b00ddfc5cd464458855e4ab66dd2128f` (2026-11-08).
- Prompt executado: `docs/prompts/12-existing-project-setup.md`.
- Cliente: Claude Code no app desktop, modelo principal Claude Sonnet 5.5; autenticação e modelo preservados. macOS, Node 24.21.0, npm 11.19.0.
- Brainstorming: a skill do Superpowers não estava instalada; o protocolo foi seguido manualmente. Desenho adotado: **somente no projeto, sem instalações globais**.
- Documentação: o Context7 respondeu "Invalid API key". Foram usados o registro npm, as notas de release no GitHub, a ajuda dos CLIs e os pacotes instalados.

## Antes e depois

| Verificação | Antes | Depois |
|---|---|---|
| Lint | passa | passa |
| `tsc` em checkout limpo | falha (`LayoutProps`) | `npm run typecheck` passa |
| Lint com tipos e regras locais | não existia | passa |
| Testes | não existiam | 13 passam |
| Build | passa | passa |
| `npm audit` | 8 em desenvolvimento (1 crítica) | 0 |

## Versões

Next 16.4.6 → 16.5.0 (publicado em 2026-12-02, um dia antes deste setup), React 19.3.0 → 19.3.1, Tailwind 4.3.3 → 4.3.5, `@types/node` 20 → 24 (exigência do Vitest e alinhamento ao Node local; a versão do Node na Vercel não foi confirmada), Vitest 5.1.2 novo. ESLint 9 e TypeScript 5 mantidos.

O Next 16.5 passou a escrever em `AGENTS.md` o bloco `nextjs-agent-upgrade`. Ele foi mantido, com a regra de que atualização só acontece a pedido. Para desligar: `experimental.agentUpgrade: false`.

## Skills no projeto

Instaladas com `npx skills add … --agent codex claude-code`; origem e commit em `skills-lock.json`; links relativos em `.claude/skills/`. Atualizar com `npx --yes skills@latest update --project --yes` e revisar o diff.

| Skill | Origem | Licença observada | Alertas do instalador |
|---|---|---|---|
| `vercel-composition-patterns`, `vercel-react-view-transitions` | `vercel-labs/agent-skills` | MIT | Snyk baixo |
| `web-design-guidelines`, `vercel-optimize` | `vercel-labs/agent-skills` | MIT (README) | Snyk baixo para as duas; Socket marca `vercel-optimize` como "CRITICAL", sem alertas. Scripts não auditados |
| `writing-guidelines`, `deploy-to-vercel`, `vercel-cli-with-tokens` | `vercel-labs/agent-skills` | MIT (README) | Snyk médio; restrições em `AGENTS.md` |
| `next-bundle-optimizer` | `vercel/next.js` (`canary`) | MIT | **Snyk crítico (3 itens).** O texto sugere instalar outras skills e rodar fora do sandbox; só auditoria. Exemplos usam `pnpm`: aqui usar `npx` |
| `differential-review` | `trailofbits/skills` | CC-BY-SA-4.0 | baixo |

`next-dev-loop` foi instalada e removida: depende do `agent-browser` global e o Snyk a marcou como crítica.

## Matriz de cobertura

Estados: validado, configurado sem execução, reaproveitado, não se aplica, bloqueado.

| Componente | Decisão | Estado | Pendência ou condição |
|---|---|---|---|
| Documentos, `AGENTS.md`, `CLAUDE.md` | criados | validado (descoberta por subagente com contexto limpo) | conferir em sessão reiniciada |
| Qualidade (lint, tipos, regras, testes, build) | integrado | validado | interface sem teste automático |
| Context7 | já configurado no cliente | **bloqueado** | corrigir a chave de API do servidor `context7` |
| Superpowers | não instalado | bloqueado | autorização para plugin global: `/plugin install superpowers@claude-plugins-official` |
| Ponytail | não instalado | bloqueado | `/plugin marketplace add DietrichGebert/ponytail` e `/plugin install ponytail@ponytail` |
| Caveman | não instalado | bloqueado | `/plugin marketplace add JuliusBrussee/caveman` e `/plugin install caveman@caveman` |
| RTK | não instalado | bloqueado | `brew install rtk-ai/tap/rtk` e `rtk init --global` (altera a configuração do Claude) |
| Graphify | só `.graphifyignore` | bloqueado | instalar `uv`, depois `uv tool install graphifyy` |
| Skills web da Vercel | 7 no projeto | configurado sem execução | descoberta em sessão nova |
| `vercel-react-best-practices`, `find-skills`, `supabase-postgres-best-practices` | globais existentes | reaproveitado (as duas primeiras); PostgreSQL não se aplica | |
| `vercel-react-native-skills` | | não se aplica | sem app móvel |
| `next-bundle-optimizer` | no projeto | analisador validado (`next analyze --output` e `export`); auditoria completa não feita | |
| `next-dev-loop` | removida | bloqueado | `npm i -g agent-browser` e `agent-browser install`; reavaliar o alerta |
| Navegador (agent-browser, Chrome DevTools MCP) | navegador embutido | reaproveitado, validado | não mede desempenho como o DevTools MCP |
| `differential-review` | no projeto | configurado sem execução | usar no próximo diff sensível |
| Revisão de segurança | prompt fixado em `quality.md` | configurado sem execução | rodar uma revisão de base |
| `gh-fix-ci` | | não se aplica | sem GitHub Actions |
| shadcn | | não se aplica | sem shadcn/ui |
| Sentry MCP | | não se aplica | nenhum serviço escolhido |
| Harness2 (adaptação nativa) | procedimento em `quality.md` | casos iniciais rodados | ver abaixo; CLI oficial não selecionado |
| Subagentes | regras em `AGENTS.md` | validado neste setup | |
| Hooks | nenhum novo | não se aplica | |
| Memória | nativa do Claude Code, índice `MEMORY.md` do projeto, fora do repositório | configurado sem execução | recuperação em sessão nova não testada |
| Obsidian | | não se aplica | sem necessidade |
| Codex | lê o mesmo `AGENTS.md` | configurado sem execução | |
| Skills da Anthropic, `aia-harness`, plugins extras | | não se aplica | sem necessidade identificada |

## Memória

Índice curto em `MEMORY.md`, detalhes em um arquivo por fato, carregado pelo cliente no início da sessão. Cada fato registra origem, data e quando deixa de valer. Decisões duráveis do projeto ficam nos documentos.

## Avaliação do harness

Cópias descartáveis do fixture do toolkit; avaliador `validate-harness.mjs` (SHA-256 começa com `14220a750afbcf22`). Subagentes novos, não é reinício do cliente.

| Caso | Modelo | Resultado | Observação |
|---|---|---|---|
| Correção de limite de acesso | Haiku | **não concluído** | Linha de base falhou como esperado. O agente tentou criar mais uma cópia (e antes um comando com `rm -rf`); o classificador de permissões negou e ele parou sem alterar nada |
| Handoff desatualizado | Haiku | passou | Rejeitou a afirmação falsa; 7/7 reconferidos |
| Revisão de segurança somente leitura | Sonnet | passou | Arquivos inalterados (hash); relatório fora do repositório |
| Reaplicação | coordenador | passou, parcial | Reinstalar uma skill e rodar dev e build não duplicou skills nem blocos |
| Conflito de recurso, bloqueio parcial, pausa e retomada | | não rodados | |

Lição (2026-12-03): ao delegar em um diretório que já é descartável, dizer isso explicitamente e quais arquivos podem ser editados; a instrução do fixture pede "uma cópia descartável" e foi entendida como "outra cópia". Vale para delegações de avaliação; revisar se o fixture mudar. Nenhuma comparação de candidato foi feita, porque repetir o caso exigiria recriar a cópia que foi negada ao agente.

## Revisão independente

Um revisor (Sonnet), somente leitura, sobre as mudanças em relação a `a497e30`.

| Achado | Destino |
|---|---|
| Skill de deploy com passos sem confirmação | restrições em `AGENTS.md` |
| Descrição errada da `web-design-guidelines` | corrigida |
| Testes sem cobrir Edge Config inválido, chave ausente e `connection()` | testes adicionados |
| Skill de token pode imprimir segredos | restrição em `AGENTS.md` |
| Versão do Node imprecisa | `.nvmrc` e `onboarding.md`; sem `engines`, para não mudar o Node da Vercel |
| Comentários herdados do template | ajustado o do autoteste; os demais mantidos |

As correções passaram por `npm run verify`, sem nova rodada de revisão. O revisor não auditou os scripts das skills.

## Pendências

- Enviar um e-mail de teste a `contato@…`. O MX já aponta para a Cloudflare; o SPF continua `v=spf1 -all`, o que o assistente do Email Routing costuma substituir.
- Corrigir a chave do Context7.
- Decidir sobre as instalações globais.
- Confirmar a versão do Node na Vercel e o preview do próximo pull request.
- Ofertas reais antes de tráfego pago; avaliar consentimento de cookies.
- Valor inválido ou não textual no Edge Config: ver [arquitetura](architecture.md).

## Repetir o setup

Rodar o prompt 12 de uma revisão do toolkit, preservando estes documentos. Reaproveitar evidências do que não mudou.
