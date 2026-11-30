export const profile = {
  email: 'pedrofabriciodev@gmail.com',
  github: 'https://github.com/pedrofabriciodev',
  linkedin: 'https://www.linkedin.com/in/pedrofabriciodev',
  resume: 'https://drive.google.com/file/d/1zCkQj-szhuDAMKzB3yrjmAJrazqTkfLD/view?usp=sharing',
};

export const experiences = [
  {
    id: 'navelaw', name: 'NaveLaw360', category: 'DESENVOLVIMENTO DE SOFTWARE',
    subtitle: 'Software para a operação de escritórios de advocacia.',
    period: 'Fev — Mai 2026', status: 'Participação concluída', access: 'Código privado',
    summary: 'Plataforma SaaS multi-tenant para gestão de escritórios de advocacia. Minha participação reúne desenvolvimento e manutenção de aplicações web, integração entre camadas e serviços externos.',
    detailTitle: 'Atuação técnica',
    details: ['Integração entre frontend e backend e manutenção de APIs.', 'Persistência relacional, migrations e arquitetura multi-tenant.', 'Integrações externas, webhooks e investigação de problemas em produção.'],
    techs: ['React', 'TypeScript', 'Node.js', 'Express', 'tRPC', 'PostgreSQL', 'Drizzle ORM', 'Docker'],
    context: [
      { title: 'O produto', text: 'Plataforma SaaS voltada à gestão de escritórios de advocacia. A experiência envolveu desenvolvimento e manutenção de aplicações web em uma arquitetura multi-tenant.' },
      { title: 'Integração e operação', text: 'O ambiente do projeto integra Evolution API e webhooks, implantação em VPS, PM2 e GitHub Actions. Minha atuação inclui integração com serviços externos e investigação de problemas em produção.' },
      { title: 'Confidencialidade', text: 'O código-fonte é privado. Informações internas, dados de clientes e código proprietário não fazem parte desta apresentação.' },
    ],
    link: undefined,
  },
  {
    id: 'imap', name: 'IMAP STORIES', category: 'EMPREENDEDORISMO & PRODUTO',
    subtitle: 'Tecnologia aplicada a diferentes operações de negócio.',
    period: 'Desenvolvimento de produtos', status: 'Tecnologia & produto', access: 'Produtos & presença digital',
    summary: 'Iniciativa de tecnologia dedicada a soluções de software para negócios. Minha participação envolve decisões técnicas, organização de projetos e desenvolvimento de produtos e da presença digital institucional.',
    detailTitle: 'Frentes de produto',
    details: ['Coworking: soluções voltadas à gestão de espaços e operações.', 'E-commerce: aplicações para operações de comércio digital.', 'Gestão: soluções para organização e digitalização de processos.'],
    techs: ['Next.js · site institucional', 'Cloudflare', 'DNS & HTTPS', 'Domínio próprio'],
    context: [
      { title: 'Visão de produto', text: 'Coworking, e-commerce e gestão compõem diferentes frentes de uma mesma iniciativa de tecnologia, com foco em soluções para processos e operações de negócio.' },
      { title: 'Presença institucional', text: 'Site institucional no ecossistema Next.js, domínio imapstories.com.br e infraestrutura com Cloudflare, DNS, HTTPS, estrutura de e-mail corporativo e identidade visual própria.' },
    ],
    link: 'https://imapstories.com.br',
  },
];

interface Project {
  name: string;
  category: string;
  description: string;
  techs: string[];
  scope: string;
  published: boolean;
  status: 'colaborativo' | 'planejado';
}

// Textos preparados para publicação. Itens ainda sem implementação permanecem ocultos.
export const projects: Project[] = [
  { name: 'Qatu Marketplace', category: 'APLICAÇÃO WEB', description: 'Marketplace desenvolvido em equipe, integrando autenticação, gerenciamento e comunicação em tempo real. Minha contribuição está concentrada no desenvolvimento frontend e na integração das interfaces com os serviços da aplicação.', techs: ['React', 'Keycloak', 'Socket.IO', 'Docker'], scope: 'Contribuição frontend', published: true, status: 'colaborativo' },
  { name: 'Framework de testes de API', category: 'QUALIDADE DE SOFTWARE', description: 'Framework de automação de testes de API com requisições HTTP, validações reutilizáveis e relatórios de execução. Participação em estruturação, documentação, implementação e execução de atividades de qualidade.', techs: ['JavaScript', 'Axios', 'Vitest'], scope: 'Projeto colaborativo', published: true, status: 'colaborativo' },
  { name: 'Jogos multiplayer em tempo real', category: 'COMUNICAÇÃO EM TEMPO REAL', description: 'Uno e Cara a Cara em aplicações multiplayer com comunicação bidirecional por WebSocket. Desenvolvimento colaborativo envolvendo eventos, comunicação entre jogadores e sincronização de ações nas partidas.', techs: ['JavaScript', 'WebSocket', 'Cliente-servidor'], scope: 'Projeto colaborativo', published: true, status: 'colaborativo' },
  { name: 'Brazil Economic Data API', category: 'BACKEND', description: 'API REST que unifica indicadores econômicos brasileiros a partir de fontes oficiais. Coleta, normaliza e armazena séries históricas para consulta padronizada, com autenticação por API Key e documentação OpenAPI.', techs: ['Node.js', 'TypeScript', 'PostgreSQL'], scope: 'Desenvolvimento backend', published: false, status: 'planejado' },
  { name: 'Plataforma de testes com LLM', category: 'FULL STACK & IA', description: 'Plataforma que transforma especificações OpenAPI em cenários de testes automatizados. Combina geração por modelos de linguagem com validação determinística dos endpoints, parâmetros e schemas do contrato original.', techs: ['React', 'Node.js', 'OpenAPI'], scope: 'Desenvolvimento Full Stack', published: false, status: 'planejado' },
];

export const education = [
  { period: '2025 — 2028', course: 'Bacharelado em Engenharia de Software', school: 'Jala University' },
  { period: '2023 — 2024', course: 'Tecnólogo em Análise e Desenvolvimento de Sistemas', school: 'UNINASSAU' },
  { period: '2020 — 2022', course: 'Técnico em Redes de Computadores', school: 'ETEPLAP' },
];

export const skillGroups = [
  { name: 'Frontend', technologies: 'React · JavaScript · TypeScript · HTML · CSS', context: 'Interfaces e integração com serviços em aplicações web.' },
  { name: 'Backend & dados', technologies: 'Node.js · Express · PostgreSQL · APIs · WebSocket', context: 'Desenvolvimento de produtos e projetos de integração.' },
  { name: 'Entrega & qualidade', technologies: 'Git · Docker · GitHub Actions · Vitest', context: 'Experiências com implantação e projetos de automação de testes.' },
  { name: 'Conhecimentos complementares', technologies: 'Java · Spring Boot · React Native', context: 'APIs e aplicações acadêmicas e pessoais.' },
];
