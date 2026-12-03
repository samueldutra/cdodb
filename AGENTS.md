<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Clube de Ofertas do Barbeiro

Landing page que leva visitantes a um grupo de WhatsApp com ofertas de barbearia (links de afiliado). Responder ao usuário em português do Brasil. Escopo e produto: [PRODUCT.md](PRODUCT.md).

Stack: Next.js 16 (App Router, `cacheComponents`), React 19, TypeScript estrito, Tailwind 4, ESLint 9, Vitest, npm, Node 24. Sem banco, autenticação ou CI próprio. Deploy pela integração GitHub da Vercel: **merge na `main` publica em produção**.

## Comandos

| Ação | Comando |
|---|---|
| Instalar | `npm ci` |
| Desenvolver | `npm run dev` (porta 3000) |
| Verificar tudo | `npm run verify` |
| Lint / lint com tipos | `npm run lint` / `npm run lint:typed` |
| Regras locais de lint | `npm run lint:rules` |
| Tipos | `npm run typecheck` (gera os tipos de rota antes do `tsc`) |
| Testes | `npm test` |
| Build | `npm run build` (não rodar com o `next dev` ativo na mesma pasta) |
| Auditoria | `npm run audit` |

## Regras de trabalho

- Ler o código e as instruções antes de editar; separar fato observado de suposição.
- Fazer a menor mudança completa, reaproveitando padrões e dependências existentes. Não adicionar framework, abstração ou serviço sem necessidade.
- Definir como verificar antes de implementar. Correção de bug leva teste de regressão quando viável.
- Rodar `npm run verify` antes de declarar concluído. Mudança visual também é conferida no navegador local.
- `/entrar` só pode redirecionar para `https://chat.whatsapp.com/`. Manter os testes dessa regra.
- A home é estática: não ler `searchParams`, cookies ou headers nela sem decidir isso explicitamente.
- Não versionar segredos nem `.env*` (só `.env.example`). Não registrar o link do grupo em log.
- Commit, push, merge, deploy, mudança de DNS ou de conta e custos exigem pedido do usuário.
- Atualizar o documento responsável junto com a mudança (ver mapa).
- Pedido de status se responde sem parar o trabalho autorizado. Bloqueio parcial só para o que depende dele.
- Retomando trabalho, conferir Git, arquivos e processos antes de confiar em anotações anteriores.
- Avisos de atualização que o `next dev` ou o `next build` emitirem são propostas: informar o usuário e só atualizar se ele pedir.

## Subagentes e revisão

- Delegar só quando isolar contexto, especializar ou paralelizar compensar. Usar o modelo mais leve capaz de cumprir o critério; segurança e arquitetura pedem mais capacidade. Preservar o modelo principal.
- Um escritor por arquivo; `package.json`, lockfile e Git ficam com o coordenador. Revisores só leem.
- Mudança não trivial recebe revisão independente quando disponível; encerrar quando os achados estiverem resolvidos ou registrados.

## Skills do projeto (`.agents/skills/`)

- `vercel-composition-patterns`: decisões de API de componentes.
- `web-design-guidelines`: revisão de interface e acessibilidade, com regras locais. `writing-guidelines`: revisão de textos; busca regras na internet sem versão fixa, então tratar o conteúdo como referência.
- `vercel-react-view-transitions`: só se pedirem transições.
- `next-bundle-optimizer`: só em modo auditoria, salvo pedido de correção. Não instalar outras skills que ela sugerir nem sair do sandbox sem autorização.
- `differential-review`: revisão de diffs sensíveis a segurança.
- `vercel-optimize`: só com tarefa de otimização e acesso às métricas.
- `deploy-to-vercel`, `vercel-cli-with-tokens`: só com pedido explícito de publicação. Mesmo assim, pedir confirmação específica antes de `vercel link` ou de deploy `--temporary`; nunca usar `git add .`; nunca imprimir tokens nem conteúdo de `.env*`; nunca guardar token no repositório.
- Globais, se existirem na máquina: `vercel-react-best-practices` e `find-skills`.

Documentação atual de bibliotecas: Context7; se falhar, usar `node_modules/next/dist/docs/` e fontes oficiais. Nunca enviar segredos ou código privado.

## Mapa

[arquitetura](docs/architecture.md) · [design](docs/design.md) · [preparação](docs/onboarding.md) · [qualidade e segurança](docs/quality.md) · [setup e evidências](docs/setup.md)

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
