# Faísca Transporte Express

OT Transport V0.2 · Electric Motion Experience. Demonstração estática por OLEGARIO TECH.

## Revisão local

Sirva os arquivos via HTTP. Para testar o mesmo caminho do GitHub Pages, mantenha o checkout em uma pasta chamada `faisca-transporte-express` e, na pasta pai, execute `python3 -m http.server 8000 --bind 127.0.0.1`. Abra `http://127.0.0.1:8000/faisca-transporte-express/`. A página 404 personalizada está em `404.html`. O roteamento para URLs inexistentes é feito pelo GitHub Pages.

O HTML mantém o conteúdo e as modalidades navegáveis sem JavaScript. A cotação usa JavaScript para montar o resumo em memória, sem armazenamento persistente ou transmissão. Os campos não têm nomes de submissão e o formulário só aparece depois da instalação dos manipuladores.

## Atualização

- Textos, exemplos de uso e modalidades ficam em `index.html`. Ao incluir uma modalidade, mantenha o mesmo identificador na navegação da garagem, no painel, no CTA e na opção do formulário.
- Ilustrações e arte conceitual ficam em `assets/media/`. As mídias dos veículos e das entregas desta demonstração são ilustrativas.
- A integração desativada fica em `assets/js/config.js`. O número homologado precisa ser configurado no formato E.164 (só dígitos), com ativação explicitamente autorizada.

## Publicação

A branch e a PR servem para revisão. A demonstração no GitHub Pages depende de autorização específica. As páginas usam `noindex,nofollow`. A diretiva é de indexação e não restringe acesso. A versão definitiva depende da homologação dos dados operacionais, da marca e da política de privacidade, além da decisão sobre ativação de WhatsApp e indexação.

### Mídias substituíveis

Os caminhos abaixo são referências estáticas. Para trocar uma imagem, substitua o arquivo correspondente mantendo a proporção do espaço. Se o formato, o caminho ou as dimensões mudarem, atualize também os atributos da imagem em `index.html` e os metadados Open Graph quando aplicável. Mantenha o aviso de imagem ilustrativa até homologar a mídia e seus direitos.

| Uso | Arquivo | Proporção ou dimensões |
| --- | --- | --- |
| Hero desktop | `assets/media/hero/desktop.webp` | 1440 × 960. Reserve a esquerda para texto e CTAs. |
| Hero compacto | `assets/media/hero/mobile.webp` | 800 × 410. Mantenha as três modalidades visíveis no mesmo enquadramento. |
| Moto | `assets/media/moto/ilustracao.svg` | 680 × 330 |
| Fiorino | `assets/media/fiorino/ilustracao.svg` | 680 × 330 |
| Caminhões | `assets/media/caminhoes/ilustracao.svg` | 680 × 330 |
| Marca oficial | `assets/media/marca/faisca-logo-vetorial.svg` | Versão vetorial do kit |
| Identidade social | `assets/media/social/compartilhamento.webp` | 1200 × 630. Atualize a URL absoluta se o endereço de demonstração mudar. |

### Páginas futuras

As seções atuais concentram o conteúdo de motoboy, frete com Fiorino e transporte de cargas em Campinas. Quando forem autorizadas páginas próprias, use `/motoboy-campinas/`, `/frete-fiorino-campinas/` e `/transporte-cargas-campinas/` abaixo da base de hospedagem. As páginas podem reutilizar os diretórios de mídia e a folha de estilos. Os painéis atuais mantêm seus endereços de navegação `#moto`, `#fiorino` e `#caminhao`. A indexação e a inclusão em sitemap dependem da liberação de produção.

### Galerias da V0.2

A vitrine de motos usa os três WebPs em `assets/media/moto/`. Cada miniatura tem um link para o arquivo, texto alternativo e legenda. Se mudar a primeira foto, atualize também o link e a imagem em destaque. A seção Faísca em Movimento usa os quatro WebPs em `assets/media/entregas/`. Para incluir uma foto, acrescente um link com `data-gallery-item`, imagem e legenda. A navegação do ampliador segue a ordem dos links.

Mantenha a identificação de simulação nas galerias até trocar o material por fotografias documentais homologadas. O cabeçalho, o rodapé, a abertura e os ícones usam os arquivos do kit em `assets/media/marca/`.
