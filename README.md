# Portfólio — guia do projeto

Este projeto usa Expo, React Native Web e React Navigation. A interface e os estilos são escritos em TypeScript com `StyleSheet`; não há um arquivo CSS por página.

## Onde encontrar cada coisa

| Quero alterar… | Arquivo ou pasta |
| --- | --- |
| Uma tela e o que ela organiza | `src/screens/` |
| O estilo de uma tela | O arquivo `*.styles.ts` ao lado dela |
| Header, rodapé e estrutura comum | `src/components/layout/` |
| Componentes reutilizáveis | `src/components/` |
| Cores, fontes e medidas globais | `src/theme/theme.ts` |
| Textos em português e inglês | `src/i18n/translations.ts` |
| Categorias e itens de habilidades | `src/data/skillGroups.ts` |
| Rotas e ordem das telas | `src/navigation/RootNavigator.tsx` e `src/types/navigation.ts` |
| Imagens, vídeos e documentos | `assets/` |

Cada tela tem seu próprio componente e arquivo de estilos:

- `AbilitiesScreen.tsx` e `AbilitiesScreen.styles.ts`
- `ExperienceScreen.tsx` e `ExperienceScreen.styles.ts`
- `ContactsScreen.tsx` e `ContactsScreen.styles.ts`
- `AboutMeScreen.tsx` e `AboutMeScreen.styles.ts`

Os cartões de projeto, cartões de contato e grupos de habilidades ficam em componentes separados porque são partes reutilizáveis.

## Como rodar localmente

```bash
npm install
npm run web
```

O Expo mostra o endereço local no terminal. Mantenha esse terminal aberto enquanto trabalha; salve o arquivo para ver as mudanças no navegador. Para parar o servidor, pressione `Ctrl+C`.

Para gerar a versão web de produção:

```bash
npm run build:web
```

O resultado fica na pasta `dist/`.
