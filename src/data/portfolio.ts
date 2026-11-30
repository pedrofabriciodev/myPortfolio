import type { FeaturedProject, Project } from '../types/portfolio';

export const profile = {
  "email": "pedrofabriciodev@gmail.com",
  "github": "https://github.com/pedrofabriciodev",
  "linkedin": "https://www.linkedin.com/in/pedrofabriciodev",
  "resume": "https://drive.google.com/file/d/1zCkQj-szhuDAMKzB3yrjmAJrazqTkfLD/view?usp=sharing",
  "name": "Pedro Rodrigues",
  "role": "Desenvolvedor Full Stack"
};

export const experiences: FeaturedProject[] = [
  {
    "id": "navelaw",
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
    "technologies": [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "tRPC",
      "PostgreSQL",
      "Drizzle ORM",
      "Tanstack Router",
      "PM2",
      "GitHub Actions",
      "VPS",
      "Docker"
    ],
    "note": "Código privado",
    "published": true
  },
  {
    "id": "imap",
    "name": "IMAP STORIES",
    "category": "Produtos de software",
    "summary": "Iniciativa de tecnologia com frentes de coworking, e-commerce e gestão. Minha participação envolve decisões técnicas e desenvolvimento de produtos e da presença institucional.",
    "detailTitle": "Produtos e presença digital",
    "details": [
      "Site institucional com Next.js e domínio próprio.",
      "Infraestrutura com Cloudflare, DNS, HTTPS e e-mail corporativo."
    ],
    "technologies": [
      "Next.js · site institucional",
      "Cloudflare",
      "DNS & HTTPS",
      "Domínio próprio"
    ],
    "link": {
      "href": "https://imapstories.com.br",
      "label": "Site institucional"
    },
    "published": true
  },
  {
    "id": "economic-api",
    "name": "Brazil Economic Data API",
    "category": "API de indicadores econômicos",
    "summary": "API pública de indicadores econômicos brasileiros, com uma interface REST padronizada para dados do IBGE, Banco Central e ANP.",
    "details": [
      "Coleta e normalização de indicadores de fontes oficiais.",
      "Séries históricas em PostgreSQL, com consultas por período e localização.",
      "Arquitetura modular, API Key, limites de consumo e documentação OpenAPI."
    ],
    "technologies": [
      "Node.js",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Drizzle ORM",
      "Zod",
      "Vitest",
      "OpenAPI",
      "Docker",
      "GitHub Actions"
    ],
    "status": "planejado",
    "published": false
  },
  {
    "id": "llm-tests",
    "name": "Testes de API com LLM",
    "category": "Automação de testes com IA",
    "summary": "Geração de cenários de teste a partir de especificações OpenAPI, combinando modelos de linguagem com validação determinística dos contratos.",
    "details": [
      "Interpretação de endpoints, parâmetros, autenticação e schemas.",
      "Validação dos cenários gerados em relação à especificação original.",
      "Conversão dos cenários válidos em testes para visualização e exportação."
    ],
    "technologies": [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "OpenAPI",
      "LLM",
      "Docker"
    ],
    "status": "planejado",
    "published": false
  }
];

export const projects: Project[] = [
  {
    "name": "Qatu Marketplace",
    "category": "APLICAÇÃO WEB",
    "description": "Marketplace desenvolvido em equipe, integrando autenticação, gerenciamento e comunicação em tempo real. Minha contribuição está concentrada no desenvolvimento frontend e na integração das interfaces com os serviços da aplicação.",
    "technologies": [
      "React",
      "Keycloak",
      "Socket.IO",
      "Docker"
    ],
    "contribution": "Contribuição frontend",
    "published": true
  },
  {
    "name": "Framework de testes de API",
    "category": "QUALIDADE DE SOFTWARE",
    "description": "Framework de automação de testes de API com requisições HTTP, validações reutilizáveis e relatórios de execução. Participação em estruturação, documentação, implementação e execução de atividades de qualidade.",
    "technologies": [
      "JavaScript",
      "Axios",
      "Vitest"
    ],
    "contribution": "Projeto colaborativo",
    "published": true
  },
  {
    "name": "Jogos multiplayer em tempo real",
    "category": "COMUNICAÇÃO EM TEMPO REAL",
    "description": "Uno e Cara a Cara em aplicações multiplayer com comunicação bidirecional por WebSocket. Desenvolvimento colaborativo envolvendo eventos, comunicação entre jogadores e sincronização de ações nas partidas.",
    "technologies": [
      "JavaScript",
      "WebSocket",
      "Cliente-servidor"
    ],
    "contribution": "Projeto colaborativo",
    "published": true
  }
];

export const education = [
  {
    "period": "2025 — 2028",
    "course": "Bacharelado em Engenharia de Software",
    "school": "Jala University"
  },
  {
    "period": "2023 — 2024",
    "course": "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    "school": "UNINASSAU"
  },
  {
    "period": "2020 — 2022",
    "course": "Técnico em Redes de Computadores",
    "school": "ETEPLAP"
  }
];

export const skillGroups = [
  {
    "name": "Frontend",
    "technologies": [
      "React",
      "JavaScript",
      "TypeScript",
      "HTML",
      "CSS"
    ]
  },
  {
    "name": "Backend & dados",
    "technologies": [
      "Node.js",
      "Express",
      "PostgreSQL",
      "APIs",
      "WebSocket"
    ]
  },
  {
    "name": "Entrega & qualidade",
    "technologies": [
      "Git",
      "Docker",
      "GitHub Actions",
      "Vitest"
    ]
  },
  {
    "name": "Conhecimentos complementares",
    "technologies": [
      "Java",
      "Spring Boot",
      "React Native"
    ]
  }
];
