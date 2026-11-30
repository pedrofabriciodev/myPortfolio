import type { PortfolioTranslations } from './types';

export const en = {
  "ui": {
    "home": "Home",
    "skipToContent": "Skip to content",
    "mainNavigation": "Main navigation",
    "openMenu": "Open menu",
    "closeMenu": "Close menu",
    "highlights": "Highlights",
    "projects": "Projects",
    "about": "About",
    "contact": "Contact",
    "resume": "Résumé (Portuguese)",
    "viewResume": "View résumé (Portuguese)",
    "viewProjects": "View projects",
    "featuredTitle": "Selected experience and projects",
    "otherProjects": "Other projects",
    "education": "Education",
    "technologies": "Technologies",
    "profiles": "Professional profiles",
    "sendEmail": "Send an email",
    "planned": "Planned",
    "switchLanguage": "Português",
    "languageSwitchLabel": "Switch to Portuguese"
  },
  "seo": {
    "title": "Pedro Rodrigues | Full Stack Developer",
    "description": "Pedro Rodrigues — Full Stack Developer working with React, Node.js and TypeScript. Explore software development experience, projects and education.",
    "socialDescription": "Web applications, APIs and service integrations with React, Node.js and TypeScript. Explore Pedro Rodrigues’s experience and projects."
  },
  "hero": {
    "role": "Full Stack Developer",
    "description": "Web application development with React, Node.js and TypeScript. Experience with SaaS products, APIs and service integrations."
  },
  "aboutDescription": "I’m Pedro Rodrigues, a Full Stack Developer. I work with JavaScript and TypeScript to build web applications, APIs and service integrations. My experience includes product development and maintenance, relational databases and VPS deployment.",
  "featured": {
    "navelaw": {
      "name": "NaveLaw360",
      "category": "Legal SaaS",
      "period": "Feb — May 2026",
      "summary": "A multi-tenant SaaS platform for law firm management. I contributed to application development and maintenance between February and May 2026.",
      "detailTitle": "My contribution",
      "details": [
        "Integration between React interfaces and Node.js APIs using Express and tRPC.",
        "PostgreSQL persistence and database migrations with Drizzle ORM.",
        "External service integrations through webhooks and investigation of production issues."
      ],
      "note": "Private source code"
    },
    "imap": {
      "name": "IMAP STORIES",
      "category": "Software products",
      "summary": "A technology initiative with coworking, e-commerce and business management products. My involvement includes technical decisions, product development and the company’s online presence.",
      "detailTitle": "Products and online presence",
      "details": [
        "Company website built with Next.js and a custom domain.",
        "Infrastructure with Cloudflare, DNS, HTTPS and business email."
      ],
      "linkLabel": "Company website"
    },
    "economic-api": {
      "name": "Brazil Economic Data API",
      "category": "Economic indicators API",
      "summary": "A public API for Brazilian economic indicators, providing a standardized REST interface for data from IBGE, the Central Bank of Brazil and ANP.",
      "details": [
        "Collection and normalization of indicators from official sources.",
        "Historical series in PostgreSQL, with queries by date range and location.",
        "Modular architecture, API keys, rate limiting and OpenAPI documentation."
      ]
    },
    "llm-tests": {
      "name": "API testing with LLMs",
      "category": "AI-assisted test automation",
      "summary": "Test scenario generation from OpenAPI specifications, combining language models with deterministic API contract validation.",
      "details": [
        "Parsing endpoints, parameters, authentication and schemas.",
        "Validation of generated scenarios against the original specification.",
        "Conversion of valid scenarios into tests for review and export."
      ]
    }
  },
  "projects": {
    "qatu": {
      "name": "Qatu Marketplace",
      "category": "WEB APPLICATION",
      "description": "A marketplace built collaboratively, integrating authentication, management tools and real-time communication. My contribution focuses on frontend development and integration with application services.",
      "contribution": "Frontend contribution"
    },
    "api-test-framework": {
      "name": "API testing framework",
      "category": "SOFTWARE QUALITY",
      "description": "An API test automation framework with HTTP requests, reusable assertions and execution reports. Contributions include structure, documentation, implementation and execution of software quality activities.",
      "contribution": "Collaborative project"
    },
    "multiplayer": {
      "name": "Real-time multiplayer games",
      "category": "REAL-TIME COMMUNICATION",
      "description": "Multiplayer Uno and Guess Who applications using bidirectional WebSocket communication. Collaborative development covering events, communication between players and synchronization of game actions.",
      "contribution": "Collaborative project"
    }
  },
  "education": {
    "software-engineering": "Bachelor’s degree in Software Engineering",
    "systems-development": "Technology degree in Systems Analysis and Development",
    "computer-networks": "Technical diploma in Computer Networks"
  },
  "skillGroups": {
    "frontend": "Frontend",
    "backend": "Backend & data",
    "delivery": "Delivery & quality",
    "additional": "Additional technologies"
  },
  "technologyLabels": {
    "Next.js · site institucional": "Next.js · company website",
    "Domínio próprio": "Custom domain",
    "Cliente-servidor": "Client-server"
  }
} satisfies PortfolioTranslations;
