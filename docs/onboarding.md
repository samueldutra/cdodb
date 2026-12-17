# Preparação

## Requisitos

Node 24 (em `.nvmrc`) e npm. O Vitest 5 aceita `^22.12.0`, `^24.0.0` ou `>=26.0.0`.

## Passos

1. `npm ci`
2. Copiar `.env.example` para `.env.local` e preencher o que precisar.
3. `npm run dev` e abrir <http://localhost:3000>.
4. `npm run verify`.

## Variáveis

| Nome | Efeito quando vazia |
|---|---|
| `WHATSAPP_GROUP_URL` | `/entrar` mostra o aviso de indisponível |
| `NEXT_PUBLIC_GA_ID` | GA4 desligado |
| `EDGE_CONFIG` | Edge Config não é consultado |

Em desenvolvimento, deixe `NEXT_PUBLIC_GA_ID` vazio para não enviar eventos. O ID do Pixel fica em `src/lib/site.ts` e só é usado no deploy de produção da Vercel.

## Recuperação

- `LayoutProps` não encontrado no `tsc`: use `npm run typecheck`, que gera os tipos antes.
- `/entrar` em produção mostrando aviso: conferir a chave `whatsappGroupUrl` no Edge Config e os logs `[entrar]` na Vercel.
- Deploy com problema: reverter o merge na `main` ou promover o deploy anterior no painel da Vercel.
