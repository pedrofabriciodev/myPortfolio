import type { PortfolioTranslations } from './types';

export const pt = {
  "ui": {
    "home": "Início",
    "skipToContent": "Pular para o conteúdo",
    "mainNavigation": "Navegação principal",
    "openMenu": "Abrir menu",
    "closeMenu": "Fechar menu",
    "highlights": "Destaques",
    "projects": "Projetos",
    "about": "Sobre",
    "contact": "Contato",
    "resume": "Currículo",
    "viewResume": "Ver currículo",
    "viewProjects": "Ver projetos",
    "featuredTitle": "Experiências e projetos em destaque",
    "otherProjects": "Outros projetos",
    "education": "Formação",
    "technologies": "Tecnologias",
    "profiles": "Perfis profissionais",
    "sendEmail": "Enviar e-mail",
    "planned": "Planejado",
    "switchLanguage": "Read in English",
    "languageSwitchLabel": "Mudar para inglês"
  },
  "seo": {
    "title": "Pedro Rodrigues | Desenvolvedor Full Stack",
    "description": "Pedro Rodrigues — Desenvolvedor Full Stack com foco em React, Node.js e TypeScript. Experiências, projetos e formação em desenvolvimento de software.",
    "socialDescription": "Aplicações web, APIs e integração de serviços com React, Node.js e TypeScript. Conheça experiências e projetos de Pedro Rodrigues."
  },
  "hero": {
    "role": "Desenvolvedor Full Stack",
    "description": "Desenvolvimento de aplicações web com React, Node.js e TypeScript. Atuação em produtos SaaS, APIs e integração de serviços."
  },
  "aboutDescription": "Sou Pedro Rodrigues, desenvolvedor Full Stack. Trabalho com JavaScript e TypeScript na construção de aplicações web, APIs e integração entre serviços. Minha experiência inclui desenvolvimento e manutenção de produtos, banco de dados relacional e implantação em VPS.",
  "featured": {
    "navelaw": {
      "name": "NaveLaw360",
      "category": "SaaS jurídico",
      "period": "Fev — Mai 2026",
      "summary": "Plataforma SaaS multi-tenant para gestão de escritórios de advocacia. Participei do desenvolvimento e da manutenção da aplicação entre fevereiro e maio de 2026.",
      "detailTitle": "Minha atuação",
      "details": [
        "Integração entre interfaces React e APIs em Node.js, com Express e tRPC.",
        "Persistência em PostgreSQL e gerenciamento de migrations com Drizzle ORM.",
        "Integrações externas via webhooks e investigação de problemas em produção."
      ],
      "note": "Código privado"
    },
    "imap": {
      "name": "IMAP STORIES",
      "category": "Produtos de software",
      "summary": "Iniciativa de tecnologia com frentes de coworking, e-commerce e gestão. Minha participação envolve decisões técnicas e desenvolvimento de produtos e da presença institucional.",
      "detailTitle": "Produtos e presença digital",
      "details": [
        "Site institucional com Next.js e domínio próprio.",
        "Infraestrutura com Cloudflare, DNS, HTTPS e e-mail corporativo."
      ],
      "linkLabel": "Site institucional"
    },
    "economic-api": {
      "name": "Brazil Economic Data API",
      "category": "API de indicadores econômicos",
      "summary": "API pública de indicadores econômicos brasileiros, com uma interface REST padronizada para dados do IBGE, Banco Central e ANP.",
      "details": [
        "Coleta e normalização de indicadores de fontes oficiais.",
        "Séries históricas em PostgreSQL, com consultas por período e localização.",
        "Arquitetura modular, API Key, limites de consumo e documentação OpenAPI."
      ]
    },
    "llm-tests": {
      "name": "Testes de API com LLM",
      "category": "Automação de testes com IA",
      "summary": "Geração de cenários de teste a partir de especificações OpenAPI, combinando modelos de linguagem com validação determinística dos contratos.",
      "details": [
        "Interpretação de endpoints, parâmetros, autenticação e schemas.",
        "Validação dos cenários gerados em relação à especificação original.",
        "Conversão dos cenários válidos em testes para visualização e exportação."
      ]
    }
  },
  "projects": {
    "qatu": {
      "name": "Qatu Marketplace",
      "category": "APLICAÇÃO WEB",
      "description": "Marketplace desenvolvido em equipe, integrando autenticação, gerenciamento e comunicação em tempo real. Minha contribuição está concentrada no desenvolvimento frontend e na integração das interfaces com os serviços da aplicação.",
      "contribution": "Contribuição frontend"
    },
    "api-test-framework": {
      "name": "Framework de testes de API",
      "category": "QUALIDADE DE SOFTWARE",
      "description": "Framework de automação de testes de API com requisições HTTP, validações reutilizáveis e relatórios de execução. Participação em estruturação, documentação, implementação e execução de atividades de qualidade.",
      "contribution": "Projeto colaborativo"
    },
    "multiplayer": {
      "name": "Jogos multiplayer em tempo real",
      "category": "COMUNICAÇÃO EM TEMPO REAL",
      "description": "Uno e Cara a Cara em aplicações multiplayer com comunicação bidirecional por WebSocket. Desenvolvimento colaborativo envolvendo eventos, comunicação entre jogadores e sincronização de ações nas partidas.",
      "contribution": "Projeto colaborativo"
    }
  },
  "education": {
    "software-engineering": "Bacharelado em Engenharia de Software",
    "systems-development": "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    "computer-networks": "Técnico em Redes de Computadores"
  },
  "skillGroups": {
    "frontend": "Frontend",
    "backend": "Backend & dados",
    "delivery": "Entrega & qualidade",
    "additional": "Conhecimentos complementares"
  },
  "technologyLabels": {}
} satisfies PortfolioTranslations;
