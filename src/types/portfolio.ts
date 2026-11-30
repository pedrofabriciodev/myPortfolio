export type FeaturedProjectId = 'navelaw' | 'imap' | 'economic-api' | 'llm-tests';
export type ProjectId = 'qatu' | 'api-test-framework' | 'multiplayer';
export type EducationId = 'software-engineering' | 'systems-development' | 'computer-networks';
export type SkillGroupId = 'frontend' | 'backend' | 'delivery' | 'additional';

export interface FeaturedProject {
  id: FeaturedProjectId;
  technologies: string[];
  link?: { href: string };
  status?: 'planejado';
  published: boolean;
}

export interface Project {
  id: ProjectId;
  technologies: string[];
  published: boolean;
}

export interface Education {
  id: EducationId;
  period: string;
  school: string;
}

export interface SkillGroup {
  id: SkillGroupId;
  technologies: string[];
}
