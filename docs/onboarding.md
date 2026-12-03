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
| `NEXT_PUBLIC_META_PIXEL_ID` | Pixel desligado |
| `EDGE_CONFIG` | Edge Config não é consultado |

Em desenvolvimento, deixe os IDs de analytics vazios para não enviar eventos.

## Recuperação

- `LayoutProps` não encontrado no `tsc`: use `npm run typecheck`, que gera os tipos antes.
- `/entrar` em produção mostrando aviso: conferir a chave `whatsappGroupUrl` no Edge Config e os logs `[entrar]` na Vercel.
- Deploy com problema: reverter o merge na `main` ou promover o deploy anterior no painel da Vercel.
