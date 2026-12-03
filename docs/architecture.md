# Arquitetura

## Estrutura

| Caminho | Conteúdo |
|---|---|
| `src/app/` | Rotas: `/`, `/privacidade`, `/entrar`, `robots`, ícone |
| `src/components/` | Componentes; os interativos são `JoinButton`, `StickyCta`, `ExitBanner` e `MemberToast` |
| `src/content/` | Ofertas, marcas e nomes de membros exibidos |
| `src/lib/` | Dados do site e envio de eventos |
| `eslint-rules/`, `scripts/` | Regras locais de lint e seu autoteste |

## Fluxo de entrada no grupo

1. `JoinButton` é um `<a href="/entrar">` comum. No clique, acrescenta `pos`, `eid` e os parâmetros da URL, e dispara os eventos `entrar_grupo` (GA4) e `Lead` (Pixel).
2. `src/app/entrar/route.ts` lê o link no Edge Config (`whatsappGroupUrl`) e, na falta, em `WHATSAPP_GROUP_URL`.
3. Link válido: 302 para o convite. Caso contrário: 302 para `/?grupo=indisponivel#grupo-indisponivel`, e a home mostra o aviso com CSS `:target`.

Comportamento a conhecer: a variável de ambiente só é usada se o Edge Config não existir, falhar ou não tiver a chave. Um valor **inválido** no Edge Config leva ao aviso, mesmo com a variável correta. Um valor que não seja texto causaria erro 500.

## Renderização

`cacheComponents` e `partialPrefetching` ligados. As páginas são estáticas; só `/entrar` roda a cada acesso. Tailwind é processado por `@tailwindcss/turbopack`.

## Serviços externos

Vercel (hospedagem e Edge Config), Cloudflare (DNS e e-mail), Google Analytics 4, Pixel da Meta e WhatsApp. GA4 e Pixel só carregam com o ID definido, e os scripts externos são baixados depois do evento `load`.

## Dados

Não há banco nem formulário. A coleta é a de analytics descrita em `/privacidade`; a home também exibe nomes de membros que autorizaram. Não há banner de consentimento; se isso atende à LGPD é uma avaliação jurídica ainda não feita.
