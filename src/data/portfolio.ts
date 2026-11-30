import type { FeaturedProject, Project, Education, SkillGroup } from '../types/portfolio';

export const profile = {
  "email": "pedrofabriciodev@gmail.com",
  "github": "https://github.com/pedrofabriciodev",
  "linkedin": "https://www.linkedin.com/in/pedrofabriciodev",
  "resume": "https://drive.google.com/file/d/1zCkQj-szhuDAMKzB3yrjmAJrazqTkfLD/view?usp=sharing",
  "name": "Pedro Rodrigues"
};

export const experiences: FeaturedProject[] = [
  {
    "id": "navelaw",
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
    "published": true
  },
  {
    "id": "imap",
    "technologies": [
      "Next.js · site institucional",
      "Cloudflare",
      "DNS & HTTPS",
      "Domínio próprio"
    ],
    "link": {
      "href": "https://imapstories.com.br"
    },
    "published": true
  },
  {
    "id": "economic-api",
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
    "id": "qatu",
    "technologies": [
      "React",
      "Keycloak",
      "Socket.IO",
      "Docker"
    ],
    "published": true
  },
  {
    "id": "api-test-framework",
    "technologies": [
      "JavaScript",
      "Axios",
      "Vitest"
    ],
    "published": true
  },
  {
    "id": "multiplayer",
    "technologies": [
      "JavaScript",
      "WebSocket",
      "Cliente-servidor"
    ],
    "published": true
  }
];

export const education: Education[] = [
  {
    "id": "software-engineering",
    "period": "2025 — 2028",
    "school": "Jala University"
  },
  {
    "id": "systems-development",
    "period": "2023 — 2024",
    "school": "UNINASSAU"
  },
  {
    "id": "computer-networks",
    "period": "2020 — 2022",
    "school": "ETEPLAP"
  }
];

export const skillGroups: SkillGroup[] = [
  {
    "id": "frontend",
    "technologies": [
      "React",
      "JavaScript",
      "TypeScript",
      "HTML",
      "CSS"
    ]
  },
  {
    "id": "backend",
    "technologies": [
      "Node.js",
      "Express",
      "PostgreSQL",
      "APIs",
      "WebSocket"
    ]
  },
  {
    "id": "delivery",
    "technologies": [
      "Git",
      "Docker",
      "GitHub Actions",
      "Vitest"
    ]
  },
  {
    "id": "additional",
    "technologies": [
      "Java",
      "Spring Boot",
      "React Native"
    ]
  }
];
