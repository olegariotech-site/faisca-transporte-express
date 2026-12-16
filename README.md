# Faísca Transporte Express

OT Transport V0.6.1 · Real Fleet Signature por OLEGARIO TECH.

## Revisão local

Execute `python3 -m http.server 8000 --bind 127.0.0.1` na raiz do repositório e abra `http://127.0.0.1:8000/`. A 404 usa caminhos desde a raiz do domínio oficial. O servidor simples permite abrir `/404.html` diretamente. Para validar uma rota inexistente aninhada, use um servidor que entregue esse arquivo com o status 404, como o GitHub Pages.

O HTML mantém o conteúdo e as modalidades navegáveis sem JavaScript. A cotação usa JavaScript para montar a mensagem em memória, sem armazenamento persistente. Somente a ação de abrir o WhatsApp encaminha ao serviço a solicitação. O visitante revisa e confirma o envio na conversa. Os campos não têm nomes de submissão e o formulário só aparece depois da instalação dos manipuladores.

A central em `assets/js/privacy.js` usa `faisca-privacy-v1` no armazenamento local apenas após ação explícita. A opção de pular a abertura é funcional. Não há integrações de rastreamento. A política está em `privacidade.html#cookies`. A assinatura `ot-brand-credit`, o monograma e a fonte Manrope vêm do projeto Rodrigo Zani (5167200985354ee45a99c6ab5590d807e3a05651).

## Atualização

- Textos, exemplos de uso e modalidades ficam em `index.html`. Ao incluir uma modalidade, mantenha o mesmo identificador na navegação da garagem, no painel e no CTA de cotação.
- As fotografias das operações ficam em `assets/images/galeria/`. Os WebP recebidos já incluem o tratamento visual e a personalização digital da marca. As panorâmicas do topo, a abertura, a capa social e as mídias históricas ficam em `assets/media/`.
- O número em formato E.164 (só dígitos), as mensagens e a geração dos links estão em `assets/js/config.js`. Os links diretos no HTML usam `https://wa.me/5519989214305`.
- O arquivo `assets/media/marca/whatsapp-glyph-green.svg` é o **Digital Glyph Green RGB 2026** do [pacote oficial de recursos de marca da Meta](https://www.meta.com/brand/resources/whatsapp/whatsapp-brand/), armazenado sem alteração.
- A abertura reutiliza `faisca-logo-vetorial.svg`, com efeitos nativos e um indicador de sessão que registra apenas se a animação foi exibida.

## Publicação

A V0.6.1 está em revisão na PR #8 em rascunho. A V0.5.1 permanece em produção até a auditoria independente e a autorização da direção.

### Acervo da V0.6.1

| Modalidade | Pasta em `assets/images/galeria/` | Fotos | Capa |
| --- | --- | ---: | --- |
| Motoboy | `motoboy` | 6 | 02 · Moto para entregas urbanas |
| Utilitários | `utilitarios` | 3 | 38 · Utilitário com baú |
| Fiorino | `fiorino` | 2 | 33 · Fiorino de frente |
| Vans e furgões | `vans-furgoes` | 3 | 37 · Furgão de carga |
| Caminhões | `caminhoes` | 17 | 04 · Carga industrial |

Na raiz do projeto, rode `sha256sum -c .github/qa/v061/SHA256SUMS` para conferir as 31 fotos recebidas. O manifesto de `v06` continua disponível para conferir as mídias anteriores. As quatro cenas de “Da coleta à entrega” usam as fotos 32, 03, 31 e 16. A seção empresarial usa a 06. São reutilizações dos mesmos arquivos.

### Páginas e cotação

Os arquivos `motoboy-campinas.html`, `frete-fiorino-campinas.html` e `transporte-cargas-campinas.html` encaminham à cotação com o identificador público da modalidade na URL. O JavaScript aceita somente valores presentes nas abas. Os links de galeria usam `#moto`, `#utilitarios`, `#fiorino`, `#vans` e `#caminhao`.

O Smart Quote V2 pede nome para coleta, nome para entrega e descrição da mercadoria. Os dois responsáveis, peso, dimensões e observações são opcionais. Os CTAs específicos identificam o serviço pelo texto da aba, sem criar um campo adicional. O link geral limpa esse contexto. O site não guarda os dados da cotação. Na homologação, intercepte os acessos a `wa.me` localmente, sem enviar pedidos reais.

### Domínio e indexação

O CNAME é `www.faiscatransporteexpress.com.br`. A página inicial e os três guias estão no sitemap anunciado em `robots.txt`. Privacidade e 404 permanecem com `noindex,nofollow`.

### Conteúdo sob consulta

A seção empresarial convida a confirmar a viabilidade das coletas. Atendemos Campinas e região e o interior de São Paulo. Outras rotas ficam sob consulta. Só adicione endereço, mapa, avaliações e link para o Perfil da Empresa no Google após confirmar as fontes com o proprietário. Preserve a distinção entre composição panorâmica e registro de operação com aplicação digital da marca.

### Galerias

Os cinco painéis compartilham `assets/js/gallery.js`. As miniaturas apontam para os arquivos originais. Cada link usa `data-gallery-item`, `data-caption`, imagem com dimensões intrínsecas e texto alternativo. A ordem do HTML determina a sequência. Se a primeira foto mudar, atualize também a imagem de destaque, o link de ampliação e o cartão da modalidade.

As setas, Home e End funcionam com o foco dentro da galeria ou do ampliador. No celular, deslize para os lados sobre a imagem. Ao fechar o ampliador com Escape ou com o botão, a galeria mantém a última seleção e devolve o foco ao controle que a abriu.

### Histórico das composições

As galerias e os guias da V0.6.1 usam o novo acervo da Faísca. Os arquivos ilustrativos da tabela abaixo permanecem no repositório para preservar o histórico. A panorâmica do topo e a capa social ainda utilizam composições.

A origem das referências de Fiorino e caminhão é o [projeto K.L. Transporte Express, branch site-v1](https://github.com/olegariotech-site/kl-transporte-express/tree/15d97fd4a6675deaa6ad906af9241b3adea101a8/assets/images/frota). Os arquivos abaixo são derivados ilustrativos. Os registros de referência da K.L. foram preservados no repositório de origem.

| Arquivo da Faísca | Referência K.L. | Tratamento |
| --- | --- | --- |
| `assets/media/fiorino/fiorino-principal-personalizada.webp` | `picapes/kl-fiorino-utilitario-principal.webp` | Reenquadramento, luz de entardecer e simulação de adesivagem |
| `assets/media/fiorino/fiorino-compartimento-carga.webp` | `picapes/kl-fiorino-capacidade-carga.webp` | Tratamento de luz e recorte interno |
| `assets/media/caminhoes/caminhao-principal-personalizado.webp` | `caminhoes/kl-caminhao-estrada-arvores.webp` | Reenquadramento, tratamento de luz e simulação de adesivagem |
| `assets/media/caminhoes/caminhao-galpao-personalizado.webp` | `caminhoes/kl-caminhao-galpao-industrial.webp` | Tratamento industrial e simulação de adesivagem |
| `assets/media/caminhoes/carreta-lateral.webp` | `caminhoes/kl-caminhao-carga-lona-noturna.webp` | Detalhe lateral, enquadramento e gradação de cores |
| Heroes e capa social | Exterior da Fiorino, caminhão na estrada e moto existente da Faísca | Composição ilustrativa, enquadramentos específicos e logo vetorial oficial na capa |

As simulações de adesivagem da V0.3 usam a marca oficial Electric Signature em emblemas circulares azul-marinho. O tratamento foi localizado no baú das motos e nas portas da Fiorino e dos caminhões.
