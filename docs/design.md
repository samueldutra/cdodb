# Design

## Direção

Identidade de barbearia: fundo escuro, dourado, listras diagonais e verde do WhatsApp nos botões de entrada. Mobile primeiro.

## Fontes e tokens

- Títulos em Barlow Condensed (700, 800); texto em Barlow (400 a 700), via `next/font`.
- Cores definidas em `src/app/globals.css`: `ink`, `coal`, `steel`, `gold`, `paper`, `wa`, `wa-ink`.
- Utilitários próprios: `hero-bg`, `barber-stripes`, `text-gold-shine`, `btn-wa`, `marquee-track`.

## Componentes

`Cta`, `Reassurances` e `SectionTitle` em `src/app/page.tsx`; ícones SVG em `src/components/icons.tsx`. Não há biblioteca de UI.

`AutoRedirect` mostra no topo a contagem da entrada automática, com botão de cancelar.

`MemberToast` mostra um membro por vez ("faz parte do Clube"), em ciclo, e pode ser fechado. Nomes em `src/content/members.ts`: só membros que autorizaram (confirmado pelo responsável em 2026-12-03 para os cinco atuais), sem horário nem texto que sugira entrada recente. A política de privacidade descreve a exibição.

## Acessibilidade a preservar

- Contraste dos textos claros da prévia do grupo.
- Foco visível nos botões principais.
- Barra fixa e aviso de membros ocultos com `inert`.
- Banner de saída em `<dialog>`, com título associado e botão de fechar.
- `prefers-reduced-motion` desliga o brilho, a faixa de marcas e a rolagem suave.
- Aviso de link indisponível com `role="alert"`.

## Como conferir

Abrir `/` e `/privacidade` em largura de celular e de computador, navegar por teclado e olhar o console. A skill `web-design-guidelines` serve de roteiro de revisão.
