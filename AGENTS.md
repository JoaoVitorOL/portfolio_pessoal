# Guia de trabalho para agentes

Este arquivo descreve a arquitetura real do portfólio e os contratos que devem ser preservados ao alterá-lo. Antes de editar, consulte os arquivos citados e siga o fluxo já existente. Faça mudanças pequenas, com uma única responsabilidade, e preserve as páginas independentes.

## Regras obrigatórias

1. Toda alteração visual ou de conteúdo precisa continuar utilizável em desktop, tablet e celular. Não entregue uma mudança validada somente em uma largura.
2. Não use valores mágicos novos. Reutilize os tokens CSS e as constantes JavaScript existentes. Se um valor novo for necessário, dê a ele um nome semântico e declare-o no nível apropriado antes de usá-lo.
3. Não copie conteúdo entre template HTML, catálogo de dados e dicionários de idioma. Cada conteúdo deve ter uma única fonte de verdade.
4. Antes de criar componente, página, estilo, renderizador ou comportamento, procure um equivalente existente e reutilize-o quando o padrão se aplicar.
5. Não coloque scripts dentro das páginas carregadas por `innerHTML`. Inicializações devem participar do ciclo de vida dos módulos existentes.
6. Não introduza framework, dependência, compilador, backend ou processo de build sem uma necessidade concreta. Hoje o projeto é estático, usa módulos ES nativos e não tem `package.json` nem runner de testes.
7. Não remova conteúdo, traduções, comportamento ou arquivos de mídia que não façam parte da tarefa.

## Estrutura atual

```text
portfolio_pessoal/
├── index.html
├── assets/
│   ├── downloads/             # Carta de recomendação e arquivo de jogo
│   ├── gifs/                  # Animações usadas nas páginas
│   ├── jobs/                  # Marca e imagens de experiência profissional
│   ├── svg/                   # Ícones de tecnologias, navegação e contatos
│   ├── videos/                # Vídeos de demonstração dos projetos
│   ├── videosthumbs/          # Capas dos vídeos
│   └── *.jpg, *.png           # Foto, favicon, bandeiras e outras imagens
├── pages/
│   ├── header.html            # Navegação global e seletor de idioma
│   ├── footer.html            # Rodapé global
│   ├── habilidades.html
│   ├── projetos.html
│   ├── experiencia.html
│   ├── contatos.html
│   └── sobremim.html
├── scripts/
│   ├── data/portfolio-content.js # Cadastros de emprego, projeto e stack
│   ├── languages/pt.js        # Textos estáticos em português
│   ├── languages/en.js        # Textos estáticos em inglês
│   ├── component-loader.js    # Carrega componentes compartilhados
│   ├── language-event.js      # Inicializa cabeçalho, rodapé e idioma
│   ├── i18n.js                # Traduções e idioma persistido
│   ├── page-loader.js         # Navegação e cache de páginas
│   ├── page-content.js        # Renderiza os catálogos dentro das páginas
│   ├── projects-pagination.js # Paginação e carregamento sob demanda de vídeos
│   └── download-confirmation.js # Existe, mas não é importado pelo shell atual
└── styles/
    ├── header.css             # Reset e estilos-base, carregado por header.html
    ├── portfolio-theme.css    # Tema visual, tokens e componentes compartilhados
    ├── habilidades.css        # Estilos de Habilidades
    ├── projetos.css           # Cartões e paginação de Projetos
    ├── experiencia.css        # Estilos de Experiência
    ├── contatos.css           # Estilos de Contatos
    ├── sobremim.css           # Estilos de Sobre Mim
    └── footer.css             # Estilos do rodapé
```

As folhas específicas e o tema são carregados por `index.html`; `header.html` carrega `header.css`. Confira a ordem dos `<link>` antes de alterar a cascata: `portfolio-theme.css` vem depois das folhas antigas e `projetos.css` vem depois do tema.

## Arquitetura e ciclo de vida

### Shell e páginas

- `index.html` é o shell único. Ele contém `#header`, `#conteudo` e `#footer` e carrega os módulos ES.
- `language-event.js` busca `pages/header.html` e `pages/footer.html` com `carregarComponente()`.
- `page-loader.js` busca `pages/nome.html`, injeta a resposta em `#conteudo`, guarda o template em cache na memória, aplica o idioma salvo e chama `inicializarConteudoDinamico()`.
- Os links do menu usam `carregarPagina('/pages/nome')`. O carregador acrescenta `.html`. Mantenha o mesmo identificador de rota no menu e o nome do arquivo em `pages/`.
- Os arquivos de página seguem o formato HTML que já existe, mas são injetados em um contêiner de uma página aberta. Não duplique o shell global, não inclua um segundo header/footer e não dependa de `<script>` dentro deles: scripts inseridos por `innerHTML` não executam.
- Use IDs estáveis somente como pontos de integração entre template e JavaScript. Use classes para estilo e para os elementos repetidos.
- O site precisa ser servido por HTTP, na raiz do site, para que `fetch`, módulos ES e os caminhos absolutos `/pages/...` e `/assets/...` funcionem. `file://` não é um modo de execução válido para esta arquitetura.

### Conteúdo dinâmico

- `scripts/data/portfolio-content.js` é a fonte de verdade para registros de emprego, projetos, grupos da stack e nomes/ícones de tecnologias.
- `scripts/page-content.js` contém os renderizadores desses registros. Ele identifica os contêineres da página ativa, cria a marcação e responde ao evento `portfolio-language-change`.
- Os templates dessas áreas devem continuar enxutos: título, texto introdutório estático e contêiner. Não volte a copiar os cartões ou itens de tecnologia manualmente para o HTML.
- Depois de renderizar, `page-content.js` reinicializa a paginação. Essa inicialização também limpa o observador anterior, assim a navegação entre páginas e a troca de idioma não deixam observadores antigos ativos.

### Idioma

- `i18n.js` exporta `setLanguage`, `applySavedLanguage`, `syncLanguageSelect` e `setLanguageIcon`.
- O idioma escolhido (`pt` ou `en`) fica em `localStorage.lang`; sem escolha, o padrão é `en`.
- `setLanguage()` atualiza elementos com `data-i18n-html` e dispara `portfolio-language-change`. Renderizadores de conteúdo dinâmico devem responder a esse evento, sem duplicar a lógica do seletor.
- `data-i18n-html` insere conteúdo como HTML via `innerHTML`. Use-o para texto estático controlado pelo projeto, incluindo marcação intencional como `<mark>`. Nunca use para texto não confiável ou entrada de usuário.

### Scripts: responsabilidade e reutilização

| Arquivo | Responsabilidade | Como reutilizar |
| --- | --- | --- |
| `scripts/component-loader.js` | Busca um fragmento HTML e o coloca no elemento indicado; reaplica o idioma salvo. | Use `carregarComponente(id, caminho)` para componentes globais carregados por `language-event.js`. Não faça `fetch` duplicado para header/footer. |
| `scripts/language-event.js` | Após `DOMContentLoaded`, carrega header/footer, sincroniza o seletor e trata a troca de idioma. | Integre nele apenas inicialização global ligada ao cabeçalho/idioma; mantenha código de página fora deste módulo. |
| `scripts/i18n.js` | Dicionários, persistência do idioma, aplicação de traduções, seletor e bandeira. | Use `setLanguage`, `applySavedLanguage` e `syncLanguageSelect`; em conteúdo dinâmico, ouça `portfolio-language-change`. Não crie outro seletor nem outra chave de `localStorage`. |
| `scripts/page-loader.js` | Busca páginas, injeta em `#conteudo`, mantém cache em memória e inicia o conteúdo dinâmico. | Reutilize `carregarPagina('/pages/slug')` para navegação. Depois de inserir um novo template, conecte sua inicialização ao fluxo existente; não crie um segundo roteador. |
| `scripts/page-content.js` | Renderiza experiências, projetos e grupos de habilidades a partir do catálogo; re-renderiza ao mudar idioma. | Amplie uma função específica para os tipos de catálogo atuais. Para outro tipo, crie função de renderização com escopo explícito e chame-a no mesmo ciclo, sem misturar navegação ou carregamento de componentes aqui. |
| `scripts/projects-pagination.js` | Pagina os cartões visíveis e carrega poster/fontes de vídeo quando o cartão fica visível ou próximo. | Preserve `PAGE_SIZE`, `preload="none"`, `data-poster`, `source[data-src]` e a desconexão do observador anterior. Rechame `inicializarPaginacaoProjetos()` após renderizar a lista. |
| `scripts/download-confirmation.js` | Contém uma confirmação de download antiga. | Atualmente não é importado pelo shell (a tag está comentada em `index.html`). Não dependa dele nem adicione `onclick` apontando para sua função; se downloads precisarem disso, integre com um módulo exportado e inicialização explícita antes de ativar. |

Os módulos ativos são carregados como ES modules em `index.html` e podem importar funções por caminhos relativos. Antes de criar um arquivo JS, determine se o comportamento pertence a um módulo existente; se for novo, dê ao módulo uma única responsabilidade, exporte a inicialização necessária e conecte-a ao ponto de ciclo de vida correto. Evite variáveis globais e listeners duplicados. Se um listener for registrado novamente ao navegar, remova a instância anterior ou use delegação global controlada. Como páginas são servidas por HTTP e usam caminhos absolutos na navegação, preserve esse contrato.

## Como adicionar ou remover conteúdo

### Emprego

Adicione ou remova um objeto de `experiences` em `scripts/data/portfolio-content.js`. O renderizador usa:

- `company` e `logo`;
- `summary`, `period` e `role`, cada um com `pt` e `en`;
- `activities`, com uma lista de itens em cada idioma;
- `recommendation`, opcional, com caminho para o arquivo.

Copie a estrutura do registro existente, preencha ambos os idiomas no mesmo objeto e coloque novas imagens em `assets/jobs/`. Não crie uma cópia do cartão em `experiencia.html` nem chaves de cadastro nos dicionários de interface.

### Projeto

Adicione ou remova um objeto de `projects` no mesmo catálogo. Cada registro contém título e descrição em `pt`/`en`, ferramentas, link, rótulo do link, capa e vídeo MP4. Mantenha capas em `assets/videosthumbs/` e vídeos em `assets/videos/`.

`page-content.js` gera os cartões dentro de `#videos-container`. `projects-pagination.js` calcula o número de páginas a partir dos cartões renderizados; não mantenha uma contagem manual em outro lugar.

Vídeos devem continuar com `preload="none"`, poster em `data-poster` e fonte em `<source data-src="...">`. O observador só ativa os arquivos quando o cartão entra na área visível. Não coloque `src` diretamente na fonte nem pré-carregue todos os vídeos.

### Stack de habilidades

- Para adicionar ou remover uma tecnologia, edite `items` do grupo correto em `skillGroups` no catálogo.
- Cada tecnologia usa `{ name, icon }`; o nome é compartilhado entre idiomas quando não precisa de tradução, e `icon` aponta para um arquivo em `assets/svg/`.
- Para criar um grupo, copie um existente e informe `title.pt`, `title.en` e a lista `items`.
- Não volte a criar os mesmos grupos ou tecnologias à mão em `habilidades.html`.

### Conteúdo estático de interface

Para texto de interface que não pertence aos cadastros acima (títulos, avisos, introduções, navegação, contatos, rodapé):

1. Adicione ou remova a chave em **ambos** `scripts/languages/pt.js` e `scripts/languages/en.js`.
2. Mantenha a mesma chave nos dois objetos e use-a como `data-i18n-html="namespace.chave"` no template.
3. Ao remover texto ou renomear chave, procure e atualize todos os usos e ambos os idiomas; não deixe chave órfã nem elemento sem tradução.
4. Se o texto for conteúdo de emprego/projeto/stack, mantenha-o no catálogo de dados, não o mova para os dicionários.

Uma página nova deve ter suas próprias chaves de texto estático, um rótulo de navegação em ambos os idiomas e um caminho de página consistente. Não crie uma página nova para uma simples entrada de emprego, projeto ou tecnologia.

### Página nova

1. Crie `pages/slug.html` com a estrutura interna da página, sem recriar o shell, header ou footer.
2. Adicione o link de navegação em `pages/header.html` usando `carregarPagina('/pages/slug')` e traduza seu rótulo em `header.slug` nos dois dicionários.
3. Cadastre todos os textos estáticos necessários nos arquivos `pt.js` e `en.js`; marque os elementos com `data-i18n-html`.
4. Se houver estilos próprios, crie `styles/slug.css` e ligue-o em `index.html` na ordem compatível com os estilos compartilhados. Reutilize os tokens do tema.
5. Se a página apresentar registros, prefira um catálogo de dados e um renderizador com contrato claro; se precisar de comportamento específico, crie uma inicialização que rode depois da injeção do template e também quando ele voltar do cache.
6. Confirme que trocar de idioma não apaga nem duplica a marcação e que navegação, teclado e conteúdo continuam utilizáveis nos tamanhos definidos neste guia.

Ao alterar o formato de um registro, atualize em conjunto o catálogo, o renderizador e este guia. Renderizadores atuais usam HTML de marcação em alguns campos de experiência (por exemplo, `<mark>`); preserve a distinção entre campos formatados e campos escapados. Não interpole conteúdo externo ou entrada de usuário como HTML. Campos novos que precisam de tradução devem ter valores `pt` e `en`; se um rótulo de projeto passar a ser localizado, ajuste o contrato do catálogo e o renderizador explicitamente.

## Componentes e expansão sem duplicação

- Cabeçalho e rodapé são os componentes compartilhados atuais. Carregue-os por `component-loader.js`; não copie sua marcação para as páginas.
- Uma página nova deve ter um template em `pages/`, uma folha `styles/nome.css` se houver estilo exclusivo e apenas o comportamento que realmente exigir JavaScript.
- Antes de criar um componente compartilhado, confirme que ele será usado em mais de uma página e que as instâncias têm o mesmo comportamento. Se variar, componha a partir de opções explícitas em vez de ramificações baseadas no texto da página.
- Preserve uma responsabilidade por módulo. `page-loader.js` navega; `i18n.js` traduz; `page-content.js` renderiza os catálogos atuais; `projects-pagination.js` pagina projetos e ativa mídia.
- Se uma nova página precisar de comportamento próprio, crie um módulo com responsabilidade clara e inicialize-o a partir do ciclo de navegação depois que seu contêiner estiver no DOM. Garanta funcionamento no primeiro acesso, na volta via cache e após troca de idioma quando aplicável.
- Mantenha os IDs do template e do renderizador sincronizados. Não use seletores frágeis baseados em texto, posição incidental ou nomes traduzidos.
- Não transforme `page-content.js` em um renderizador universal sem necessidade. Para um novo tipo de registro, crie um catálogo e função com contrato claro, e ligue-os ao ciclo existente.
- Não misture CSS específico de página em `portfolio-theme.css`. O tema é para tokens e padrões realmente compartilhados. Por exemplo, cartões e paginação de projetos pertencem a `projetos.css`.

## CSS, variáveis e números

- Antes de escrever CSS, procure um componente, token ou regra responsiva que já resolva o caso. Reutilize primeiro.
- Não introduza cores hex/RGB, dimensões, espaçamentos, raios, sombras, tamanhos tipográficos, tempos de animação ou níveis de camada diretamente em novas regras. Reutilize uma custom property existente ou crie um token semântico em `portfolio-theme.css` e use `var(--nome-do-token)`.
- Para um valor exclusivo de uma página/componente, declare uma custom property com nome semântico no escopo desse componente/folha e referencie-a; não espalhe o literal pelos seletores.
- `portfolio-theme.css` mantém valores base em `:root` e repete os tokens no seletor `html body` para prevalecer sobre variáveis antigas de `header.css`. Ao criar token global, atualize os dois blocos de forma idêntica.
- Não use medidas fixas grandes em conteúdo que pode crescer. Prefira Grid/Flexbox e funções fluidas já usadas, como `min()`, `max()`, `clamp()` e `minmax()`.
- Breakpoints atuais: tablet/largura intermediária em 900 px, mobile em 685 px e telas bem estreitas em 444 px. CSS nativo não permite usar `var()` de forma portátil dentro de `@media`; para preservar a arquitetura sem build, reutilize esses três limites e identifique cada regra com comentário nomeado, por exemplo `/* --breakpoint-mobile: 685px */`. Não invente outro número sem justificar a necessidade e atualizar este guia.
- Para novos comportamentos JavaScript, use constantes nomeadas para limites e medidas (como `PAGE_SIZE` já faz), em vez de números repetidos no algoritmo. Números intrínsecos à sintaxe/índices podem permanecer quando seu significado é evidente; não use literais sem nome para uma decisão de produto ou layout.
- Não adicione preprocessador para contornar uma limitação sem primeiro avaliar os tokens e padrões simples já suportados pelo navegador.

## Responsividade, acessibilidade e mídia

- Toda mudança de layout deve considerar 320–375 px (celular estreito), 685 px (transição mobile), 768–900 px (tablet/intermediário) e 1280–1440 px (desktop).
- Prefira largura fluida e quebras de layout; evite scroll horizontal, texto cortado, altura fixa em conteúdo textual e controles pequenos para toque.
- Não dependa somente de hover. Preserve estados de foco visível, contraste, `prefers-reduced-motion` e navegação por teclado.
- Use elementos semânticos (`nav`, `main`, `section`, `article`, `details`, listas) de acordo com o conteúdo. Controles precisam de nome acessível; imagens informativas de `alt` útil e decorativas de `alt=""`.
- Respeite carregamento sob demanda: mantenha vídeos sem `src` até estarem próximos/visíveis, e não carregue mídia de páginas que não estão abertas.

## Processo para cada alteração

1. Identifique a página, o catálogo, as chaves de idioma, os estilos e o script responsáveis antes de editar.
2. Reutilize o padrão atual e faça a menor mudança coerente. Não reescreva o shell para cadastrar conteúdo.
3. Se alterar texto, confira português e inglês. Se alterar estrutura, atualize template, renderizador e estilos correspondentes.
4. Confira links, caminhos de assets, IDs usados por JavaScript, conteúdo já existente e diff.
5. Para mudanças visuais, verifique desktop, tablet e mobile quando o ambiente permitir; para conteúdo dinâmico, verifique também a troca de idioma e retorno à página via cache.
6. Não adicione runner, dependências ou testes automatizados ao projeto sem solicitação ou necessidade explícita. Quando não houver teste executado, informe isso com clareza.
