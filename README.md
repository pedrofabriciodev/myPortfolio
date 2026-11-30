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
  data/portfolio.ts    # Conteúdo, links e ordem dos projetos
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

- `profile`: nome, cargo, currículo e canais de contato.
- `experiences`: experiências e projetos apresentados em destaque.
- `projects`: projetos complementares.
- `education` e `skillGroups`: formação e tecnologias.

O campo `published` controla a exibição de cada projeto. Links externos são opcionais; projetos privados não precisam de repositório público.

## Publicação

Na Vercel, utilize o preset Vite, o comando `npm run build` e o diretório de saída `dist`. Configure uma versão de Node.js suportada nas configurações do projeto.
