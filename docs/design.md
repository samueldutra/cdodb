# Design

## Direção

Identidade de barbearia: fundo escuro, dourado, listras diagonais e verde do WhatsApp nos botões de entrada. Mobile primeiro.

## Fontes e tokens

- Títulos em Barlow Condensed (700, 800); texto em Barlow (400 a 700), via `next/font`.
- Cores definidas em `src/app/globals.css`: `ink`, `coal`, `steel`, `gold`, `paper`, `wa`, `wa-ink`.
- Utilitários próprios: `hero-bg`, `barber-stripes`, `text-gold-shine`, `btn-wa`.

## Componentes

`Cta`, `Reassurances` e `SectionTitle` em `src/app/page.tsx`; ícones SVG em `src/components/icons.tsx`. Não há biblioteca de UI.

`AutoRedirect` mostra no topo a contagem da entrada automática, com botão de cancelar.

## Acessibilidade a preservar

- Contraste dos textos claros da prévia do grupo.
- Foco visível nos botões principais.
- Barra fixa oculta com `inert`.
- Banner de saída em `<dialog>`, com título associado e botão de fechar.
- `prefers-reduced-motion` desliga o brilho e a rolagem suave.
- Aviso de link indisponível com `role="alert"`.

## Como conferir

Abrir `/` e `/privacidade` em largura de celular e de computador, navegar por teclado e olhar o console. A skill `web-design-guidelines` serve de roteiro de revisão.
