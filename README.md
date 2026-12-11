# Faísca Transporte Express

OT Transport V0.3.1 · Thunder Signature. Demonstração estática por OLEGARIO TECH.

## Revisão local

Sirva os arquivos via HTTP. Para testar o mesmo caminho do GitHub Pages, mantenha o checkout em uma pasta chamada `faisca-transporte-express` e, na pasta pai, execute `python3 -m http.server 8000 --bind 127.0.0.1`. Abra `http://127.0.0.1:8000/faisca-transporte-express/`. A página 404 personalizada está em `404.html`. O roteamento para URLs inexistentes é feito pelo GitHub Pages.

O HTML mantém o conteúdo e as modalidades navegáveis sem JavaScript. A cotação usa JavaScript para montar o resumo em memória, sem armazenamento persistente. Somente a ação de abrir o WhatsApp encaminha ao serviço o texto revisado. Os campos não têm nomes de submissão e o formulário só aparece depois da instalação dos manipuladores.

## Atualização

- Textos, exemplos de uso e modalidades ficam em `index.html`. Ao incluir uma modalidade, mantenha o mesmo identificador na navegação da garagem, no painel, no CTA e na opção do formulário.
- Ilustrações e arte conceitual ficam em `assets/media/`. As mídias dos veículos e das entregas desta demonstração são ilustrativas.
- O número institucional em E.164 (só dígitos), as mensagens e a geração dos links estão em `assets/js/config.js`.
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

### Páginas futuras

As seções atuais concentram o conteúdo de motoboy, frete com Fiorino e transporte de cargas em Campinas. Quando forem autorizadas páginas próprias, use `/motoboy-campinas/`, `/frete-fiorino-campinas/` e `/transporte-cargas-campinas/` abaixo da base de hospedagem. As páginas podem reutilizar os diretórios de mídia e a folha de estilos. Os painéis atuais mantêm seus endereços de navegação `#moto`, `#fiorino` e `#caminhao`. A indexação e a inclusão em sitemap dependem da liberação de produção.

### Galerias

Os três painéis usam o mesmo ampliador. Cada miniatura tem um link para o WebP, texto alternativo e legenda. Se mudar a primeira foto, atualize também o link e a imagem em destaque. Para acrescentar uma foto à galeria de entregas, inclua um link com `data-gallery-item`, imagem e legenda. A navegação do ampliador segue a ordem dos links.

A galeria de motos e as quatro imagens de Faísca em Movimento foram preservadas. A identificação de simulação permanece nas galerias até que sejam disponibilizadas fotos documentais homologadas. Ilustrações e mídias da V0.2 continuam no repositório como alternativas.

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
