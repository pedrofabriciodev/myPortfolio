# Portfólio — Pedro Rodrigues

Portfólio profissional de desenvolvimento Full Stack, com experiências, projetos, formação e contato.

## Desenvolvimento

```bash
npm ci
npm run dev
```

```bash
npm run build
npm run preview
npm test
```

O build verifica o TypeScript e gera o site estático em `dist/`.

## Estrutura

```text
src/
  components/          # Elementos compartilhados, separados por função
    button/
    footer/
    navbar/
    project/
    tech/
  contexts/            # Estado e preferência de idioma
  data/portfolio.ts    # Dados compartilhados, links e ordem dos projetos
  locales/             # Textos tipados em português e inglês
  pages/Home/
    Home.tsx           # Composição da página
    sections/          # Hero, Experience, Projects, About e Skills
  styles/              # Tokens e estilos globais
  types/portfolio.ts   # Contratos dos dados dos projetos
  theme.ts             # Tema e integração dos tokens com Material UI
```

Cada seção e componente possui seus estilos no próprio diretório. A aplicação utiliza React, TypeScript, Vite e Material UI, sem roteador ou backend.

## Conteúdo

Em `src/data/portfolio.ts`:

- `profile`: nome, currículo e canais de contato.
- `experiences`: experiências e projetos apresentados em destaque.
- `projects`: projetos complementares.
- `education` e `skillGroups`: formação e tecnologias.

O campo `published` controla a exibição de cada projeto. Links externos são opcionais; projetos privados não precisam de repositório público.

Os textos ficam em `src/locales/pt.ts` e `src/locales/en.ts`. Os identificadores ligam cada tradução aos dados compartilhados, e os tipos exigem conteúdo nos dois idiomas.

## Idiomas

O idioma principal do navegador determina a primeira visita: `pt`, `pt-BR` e outras variantes de português exibem português; os demais idiomas usam inglês. Não há consulta de IP, geolocalização ou serviço de tradução.

A troca manual aparece apenas no rodapé. A escolha é salva em `localStorage` com a chave `portfolio.language` e tem prioridade nas próximas visitas. Se o armazenamento estiver bloqueado, a troca continua funcionando durante a visita. Título, descrição, metadados sociais e atributo `lang` acompanham o idioma ativo.

O currículo atual está em português; a interface inglesa informa isso nos links. Para adicionar um projeto, mantenha links, tecnologias e publicação nos dados compartilhados e inclua as descrições nas duas traduções.

## Publicação

Na Vercel, utilize o preset Vite, o comando `npm run build` e o diretório de saída `dist`. Configure uma versão de Node.js suportada nas configurações do projeto.
