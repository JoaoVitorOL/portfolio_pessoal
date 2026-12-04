# Guia do projeto para agentes

## Objetivo

Este repositório contém um portfólio pessoal de desenvolvimento. Preserve a estrutura simples do site e amplie-o em passos pequenos: cada mudança deve ter uma página e uma responsabilidade claras, sem introduzir frameworks ou dependências sem necessidade.

## Estrutura atual

```text
portfolio_pessoal/
├── index.html                 # Shell do site e ponto de entrada
├── assets/                    # Arquivos estáticos do site
│   ├── downloads/             # PDF de recomendação e arquivo de jogo
│   ├── gifs/                  # GIFs de apresentação
│   ├── jobs/                  # Logo e imagem da experiência profissional
│   ├── svg/                   # Ícones de navegação e tecnologias
│   ├── videos/                # Demonstrações dos projetos
│   ├── videosthumbs/          # Capas correspondentes aos vídeos
│   └── *.jpg, *.png           # Foto, favicon e bandeiras
├── pages/                     # Conteúdo das páginas e componentes compartilhados
│   ├── header.html
│   ├── footer.html
│   ├── habilidades.html
│   ├── projetos.html
│   ├── experiencia.html
│   ├── contatos.html
│   └── sobremim.html
├── scripts/
│   ├── component-loader.js    # Carrega header e footer
│   ├── page-loader.js         # Navegação e carregamento das páginas
│   ├── language-event.js      # Inicialização dos componentes e seletor de idioma
│   ├── i18n.js                # Aplicação e persistência do idioma
│   ├── download-confirmation.js # Utilitário de download ainda não ligado ao shell
│   ├── languages/             # Dicionários pt.js e en.js
│   └── projects-pagination.js # Paginação e mídia sob demanda dos projetos
└── styles/
    ├── header.css             # Reset e estilos-base do cabeçalho
    ├── portfolio-theme.css    # Tema, tokens e componentes compartilhados
    ├── habilidades.css        # Estilos específicos de Habilidades
    ├── projetos.css           # Cartões e paginação de Projetos
    ├── experiencia.css        # Estilos de Experiência
    ├── contatos.css           # Estilos de Contatos
    ├── sobremim.css           # Estilos de Sobre Mim
    └── footer.css             # Rodapé e posicionamento do conteúdo
```

Não há `package.json`, etapa de build ou backend. O projeto usa HTML, CSS e módulos JavaScript nativos.

## Como o site funciona

- `index.html` define os alvos `#header`, `#conteudo` e `#footer`, carrega as folhas de estilo e importa os módulos JavaScript.
- O tema e as folhas das páginas são carregados por `index.html`; `pages/header.html` inclui `header.css` junto ao componente do cabeçalho.
- `language-event.js` busca `pages/header.html` e `pages/footer.html` por `fetch` e sincroniza o seletor de idioma.
- `page-loader.js` busca a página selecionada, insere o HTML em `#conteudo`, guarda o texto recebido em cache na memória e reaplica as traduções. Os links do cabeçalho chamam `carregarPagina('/pages/nome')`; o carregador acrescenta `.html` ao caminho.
- Os arquivos em `pages/` seguem o formato HTML já usado pelo projeto, embora o carregador injete o conteúdo recebido dentro de `#conteudo`. Scripts escritos dentro desse HTML não são executados pela inserção com `innerHTML`; inicializações dinâmicas devem ser ligadas aos módulos existentes.
- `i18n.js` aplica os textos dos elementos marcados com `data-i18n-html`, usando `scripts/languages/pt.js` e `scripts/languages/en.js`. O idioma é salvo em `localStorage` na chave `lang`; se ainda não houver escolha, o padrão é inglês.
- O site deve ser aberto por um servidor HTTP local ou hospedado em um servidor estático. A abertura direta por `file://` não atende ao carregamento com `fetch` e módulos ES.

## Como adicionar uma página

1. Crie `pages/nome.html` seguindo o padrão semântico já usado: título principal, conteúdo da página e classes próprias quando necessário.
2. Inclua um link em `pages/header.html` que chame `carregarPagina('/pages/nome')`.
3. Adicione a chave do rótulo da navegação e as chaves de conteúdo nos dois arquivos de idioma, `pt.js` e `en.js`.
4. Se a página precisar de estilos exclusivos, crie `styles/nome.css` e inclua a folha no `<head>` de `index.html`. Use `portfolio-theme.css` para estilos realmente compartilhados.
5. Se precisar inicializar comportamento após uma página ser injetada, conecte-o ao fluxo de `page-loader.js` de modo que funcione tanto no primeiro carregamento quanto ao retornar a uma página já visitada.
6. Revise a ordem do conteúdo e a apresentação em telas largas e estreitas.

Não duplique o shell global em uma nova página: cabeçalho, área de conteúdo e rodapé pertencem a `index.html` e aos componentes compartilhados.

## Idiomas e conteúdo

- Todo texto visível que precise ser traduzido deve ter uma chave correspondente nos dicionários `pt.js` e `en.js` e usar `data-i18n-html="chave"` no HTML.
- Mantenha as mesmas chaves nos dois idiomas. Ao renomear uma chave, atualize todos os usos e ambos os dicionários.
- `data-i18n-html` escreve o valor como HTML. Use-o apenas para conteúdo controlado pelo projeto, por exemplo quando a tradução contém `<mark>`; não passe conteúdo fornecido por usuários.
- Imagens informativas devem ter texto alternativo útil. Imagens decorativas podem usar `alt=""`.

## Estilos e responsividade

- `portfolio-theme.css` contém variáveis de cor, tipografia, foco visível, espaçamentos e estilos compartilhados. Reutilize esses tokens em vez de criar uma paleta paralela.
- Mantenha os estilos de cada funcionalidade perto da sua página. Por exemplo, cartões e paginação de projetos ficam em `styles/projetos.css`, não em `habilidades.css` ou no tema global.
- As folhas antigas de página ainda contêm algumas regras e variáveis anteriores ao tema. Antes de alterar uma propriedade, confira a cascata e a ordem dos `<link>` em `index.html`; o tema é carregado depois das folhas antigas e estilos específicos podem vir depois dele.
- Preserve o layout fluido: prefira `min()`, `max()`, `clamp()`, `minmax()`, Flexbox e Grid. Evite larguras fixas grandes, alturas fixas para texto, margens posicionais rígidas e `100vw` em elementos que também tenham padding.
- As regras compartilhadas atualmente adaptam o cabeçalho e o conteúdo em torno de 900 px, 685 px e 444 px. As folhas antigas também têm breakpoints próprios. Ao mudar navegação ou cartões, confira que não existe rolagem horizontal e que rótulos, controles e texto continuam legíveis.
- Considere pelo menos larguras de 320–375 px (celulares), cerca de 768 px (tablet) e 1280–1440 px (desktop). Não dependa apenas de hover: botões, links e seletores também devem ser utilizáveis por toque e teclado.
- Preserve `:focus-visible`, contraste adequado, `prefers-reduced-motion` e controles nativos acessíveis.

## Projetos e mídia

- Os cartões de projeto estão em `pages/projetos.html`, dentro de `#videos-container`; cada cartão usa `.videos-container-video`.
- A paginação é criada por `scripts/projects-pagination.js`, mostra três cartões por página e calcula o total a partir dos cartões no HTML. Ao adicionar ou remover cartões não fixe o total manualmente.
- Cada vídeo usa `preload="none"`, `data-poster` e `<source data-src="...">`. O script atribui os endereços quando o cartão entra na área visível, usando `IntersectionObserver`. Preserve esse padrão para não iniciar downloads de todos os vídeos de uma vez.
- Cada cartão com conteúdo traduzível precisa de chaves correspondentes em português e inglês, normalmente com o prefixo `projetos.repositorio.`.
- Guarde os arquivos nas pastas apropriadas em `assets/` e preserve os caminhos relativos já usados pelas páginas.

## Evolução gradual

- Faça primeiro a menor mudança que entregue a funcionalidade solicitada. Evite reescrever o carregador ou o sistema de estilos para adicionar apenas uma seção.
- Antes de criar arquivos, procure por componentes, classes, chaves de tradução e comportamentos existentes que possam ser reutilizados.
- Mantenha cada nova página, folha de estilo e módulo JavaScript com escopo claro; só coloque código no tema global quando mais de uma página realmente o compartilhar.
- Não adicione bibliotecas, frameworks, ferramentas de build ou novas dependências sem uma necessidade concreta e compatível com a abordagem estática atual.
- Preserve conteúdo e comportamento não relacionados à tarefa. Ao mover conteúdo, atualize referências, traduções, navegação e inicializações ligadas a ele.
- Ao concluir uma mudança, revise o diff e os caminhos de arquivos. Se houver alteração visual ou interativa, verifique manualmente a página em desktop e mobile quando o ambiente permitir.
