# Faísca Transporte Express

OT Transport V0.5.1 · Institutional Signature por OLEGARIO TECH.

## Revisão local

Execute `python3 -m http.server 8000 --bind 127.0.0.1` na raiz do repositório e abra `http://127.0.0.1:8000/`. A 404 usa caminhos desde a raiz do domínio oficial. O servidor simples permite abrir `/404.html` diretamente. Para validar uma rota inexistente aninhada, use um servidor que entregue esse arquivo com o status 404, como o GitHub Pages.

O HTML mantém o conteúdo e as modalidades navegáveis sem JavaScript. A cotação usa JavaScript para montar o resumo em memória, sem armazenamento persistente. Somente a ação de abrir o WhatsApp encaminha ao serviço o texto revisado. Os campos não têm nomes de submissão e o formulário só aparece depois da instalação dos manipuladores.

A central em `assets/js/privacy.js` usa `faisca-privacy-v1` no armazenamento local apenas após ação explícita. A opção de pular a abertura é funcional. Não há integrações de rastreamento. A política está em `privacidade.html#cookies`. A assinatura `ot-brand-credit`, o monograma e a fonte Manrope vêm do projeto Rodrigo Zani (5167200985354ee45a99c6ab5590d807e3a05651).

## Atualização

- Textos, exemplos de uso e modalidades ficam em `index.html`. Ao incluir uma modalidade, mantenha o mesmo identificador na navegação da garagem, no painel, no CTA e na opção do formulário.
- Ilustrações e arte conceitual ficam em `assets/media/`. Os veículos são da frota confirmada pela direção. A marca foi aplicada digitalmente. A abertura e a capa social são composições e as cenas de coleta e entrega são simuladas.
- O número em formato E.164 (só dígitos), as mensagens e a geração dos links estão em `assets/js/config.js`. O proprietário deve confirmar a titularidade de `5519989214305` antes da liberação comercial.
- O arquivo `assets/media/marca/whatsapp-glyph-green.svg` é o **Digital Glyph Green RGB 2026** do [pacote oficial de recursos de marca da Meta](https://www.meta.com/brand/resources/whatsapp/whatsapp-brand/), armazenado sem alteração.
- A abertura reutiliza `faisca-logo-vetorial.svg`, com efeitos nativos e um indicador de sessão que registra apenas se a animação foi exibida.

## Publicação

A branch e a PR servem para revisão. A demonstração no GitHub Pages depende de autorização específica. As páginas usam `noindex,nofollow`. A diretiva é de indexação e não restringe acesso. A versão definitiva depende da homologação dos dados operacionais, da marca e da política de privacidade, além da decisão sobre indexação.

### Mídias substituíveis

Os caminhos abaixo são referências estáticas. Para trocar uma imagem, substitua o arquivo correspondente mantendo a proporção do espaço. Se o formato, o caminho ou as dimensões mudarem, atualize também os atributos da imagem em `index.html` e os metadados Open Graph quando aplicável. Mantenha o aviso de imagem ilustrativa até homologar a mídia e seus direitos.

| Uso | Arquivo | Proporção ou dimensões |
| --- | --- | --- |
| Hero desktop | `assets/media/hero/hero-faisca-desktop.webp` | 1602 × 534. Reserve a esquerda para texto e CTAs. |
| Hero compacto | `assets/media/hero/hero-faisca-mobile.webp` | 800 × 382. Mantenha as três modalidades no enquadramento. |
| Moto | `assets/media/moto/moto-*-personalizada.webp` | Três imagens da V0.2 |
| Fiorino | `assets/media/fiorino/*.webp` | 960 × 640. Exterior e compartimento de carga. |
| Caminhões | `assets/media/caminhoes/*.webp` | 960 × 640. Estrada, galpão e detalhe lateral. |
| Marca oficial | `assets/media/marca/faisca-logo-vetorial.svg` | Versão vetorial do kit |
| Identidade social | `assets/media/social/faisca-social-cover.jpg` | 1200 × 630. Atualize a URL absoluta se o endereço de demonstração mudar. |

### Páginas e cotação

Os arquivos `motoboy-campinas.html`, `frete-fiorino-campinas.html` e `transporte-cargas-campinas.html` encaminham à cotação com o identificador público da modalidade na URL. O JavaScript aceita somente valores presentes nas abas. Os links de galeria usam `#moto`, `#fiorino` e `#caminhao`.

A cotação exige apenas cidades de origem e destino e descrição da mercadoria. O valor inicial “Preciso de orientação” permite avançar sem escolher um veículo. A data e os outros detalhes são opcionais. Qualquer edição invalida o resumo. O link com os dados só é montado ao acionar “Abrir no WhatsApp”. Os demais atalhos usam mensagens fixas. Na homologação, intercepte os acessos a `wa.me` localmente, sem enviar pedidos reais.

### Domínio e indexação

O CNAME é `www.faiscatransporteexpress.com.br`. Confira o certificado e o redirecionamento para HTTPS antes da liberação. O `robots.txt` permite a leitura de `noindex,nofollow` nas seis páginas. O sitemap com a página inicial e os três serviços está preparado e ainda não é anunciado no robots. Não o envie aos buscadores até a autorização de indexação. A página 404 deve continuar fora do índice.

### Conteúdo sob consulta

A seção empresarial convida a confirmar a viabilidade das coletas. A área de atendimento é Campinas e região. Só adicione endereço, mapa, avaliações e link para o Perfil da Empresa no Google após confirmar as fontes com o proprietário. Preserve a identificação das simulações visuais.

### Galerias

Os três painéis usam o mesmo ampliador. Cada miniatura tem um link para o WebP, texto alternativo e legenda. Se mudar a primeira foto, atualize também o link e a imagem em destaque. Para acrescentar uma foto à galeria de entregas, inclua um link com `data-gallery-item`, imagem e legenda. A navegação do ampliador segue a ordem dos links.

A galeria de motos e as quatro imagens de Faísca em Movimento foram preservadas. A identificação de simulação permanece nas cenas de coleta e entrega. Ilustrações e mídias da V0.2 continuam no repositório como alternativas.

### Origem e tratamento

A origem das referências de Fiorino e caminhão é o [projeto K.L. Transporte Express, branch site-v1](https://github.com/olegariotech-site/kl-transporte-express/tree/15d97fd4a6675deaa6ad906af9241b3adea101a8/assets/images/frota). Os arquivos abaixo são derivados ilustrativos. Os registros de referência da K.L. foram preservados no repositório de origem.

| Arquivo da Faísca | Referência K.L. | Tratamento |
| --- | --- | --- |
| `assets/media/fiorino/fiorino-principal-personalizada.webp` | `picapes/kl-fiorino-utilitario-principal.webp` | Reenquadramento, luz de entardecer e simulação de adesivagem |
| `assets/media/fiorino/fiorino-compartimento-carga.webp` | `picapes/kl-fiorino-capacidade-carga.webp` | Tratamento de luz e recorte interno |
| `assets/media/caminhoes/caminhao-principal-personalizado.webp` | `caminhoes/kl-caminhao-estrada-arvores.webp` | Reenquadramento, tratamento de luz e simulação de adesivagem |
| `assets/media/caminhoes/caminhao-galpao-personalizado.webp` | `caminhoes/kl-caminhao-galpao-industrial.webp` | Tratamento industrial e simulação de adesivagem |
| `assets/media/caminhoes/carreta-lateral.webp` | `caminhoes/kl-caminhao-carga-lona-noturna.webp` | Detalhe lateral, enquadramento e gradação de cores |
| Heroes e capa social | Exterior da Fiorino, caminhão na estrada e moto existente da Faísca | Composição ilustrativa, enquadramentos específicos e logo vetorial oficial na capa |

As simulações de adesivagem da V0.3 usam a marca oficial Electric Signature em emblemas circulares azul-marinho. O tratamento foi localizado no baú das motos e nas portas da Fiorino e dos caminhões. As vistas de carga e as quatro imagens da seção Faísca em Movimento conservam o material já aprovado.
