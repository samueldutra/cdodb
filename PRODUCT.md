# Produto

## Problema e público

Barbeiros e donos de barbearia querem pagar menos em equipamentos e insumos. O Clube garimpa ofertas na Shopee e no Mercado Livre e as envia em um grupo de WhatsApp em que só administradores postam.

## Modelo

Gratuito para o participante. A receita vem de comissão de afiliado; a página informa isso.

## Escopo implementado

- Landing page: chamada principal, marcas, prévia ilustrativa de mensagem, categorias, como funciona, perguntas frequentes e chamada final.
- Botões de entrada que passam por `/entrar`, com barra fixa no celular e banner de saída.
- Entrada automática opcional por `/?redirect=1`, com contagem de 2 segundos, opção de cancelar e evento `Lead`.
- Aviso com o nome de membros que autorizaram aparecer.
- Medição com Google Analytics 4 e Pixel da Meta, quando configurados.
- Política de privacidade em `/privacidade`.

## Fora do escopo atual

Cadastro, login, banco de dados, venda direta e envio automático de ofertas.

## Critérios de aceite do fluxo principal

1. O visitante toca em um botão e chega ao convite do grupo atual.
2. O link do grupo pode ser trocado sem novo deploy (Edge Config).
3. Sem link válido, a página avisa que ele está indisponível.
4. `/entrar` nunca redireciona para fora de `https://chat.whatsapp.com/`.

## Pendências conhecidas

- As ofertas em `src/content/offers.ts` são ilustrativas; trocar por ofertas reais antes de investir em tráfego.
- O recebimento em `contato@clubedeofertasdobarbeiro.com.br` está em ativação (Cloudflare Email Routing). Falta confirmar com um envio de teste.
