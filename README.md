# Clube de Ofertas do Barbeiro

Landing page de <https://www.clubedeofertasdobarbeiro.com.br>, que leva o visitante ao grupo de WhatsApp com ofertas de barbearia.

## Rodar localmente

```bash
npm ci
```

```bash
cp .env.example .env.local
```

```bash
npm run dev
```

Abra <http://localhost:3000>. Sem `WHATSAPP_GROUP_URL`, `/entrar` mostra o aviso de link indisponível.

## Verificar

```bash
npm run verify
```

## Publicar

A Vercel publica a `main` pela integração com o GitHub. Cada pull request ganha um preview.

## Documentos

- [PRODUCT.md](PRODUCT.md): produto e escopo
- [AGENTS.md](AGENTS.md): instruções para agentes de IA
- [docs/architecture.md](docs/architecture.md): estrutura e decisões
- [docs/design.md](docs/design.md): interface
- [docs/onboarding.md](docs/onboarding.md): preparação do ambiente
- [docs/quality.md](docs/quality.md): verificações e revisão de segurança
- [docs/setup.md](docs/setup.md): ferramentas instaladas e evidências
