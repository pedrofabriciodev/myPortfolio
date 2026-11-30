import type { EducationId, FeaturedProjectId, ProjectId, SkillGroupId } from '../types/portfolio';

interface FeaturedCopy {
  name: string;
  category: string;
  period?: string;
  summary: string;
  detailTitle?: string;
  details: string[];
  note?: string;
  linkLabel?: string;
}

interface ProjectCopy {
  name: string;
  category: string;
  description: string;
  contribution: string;
}

export interface PortfolioTranslations {
  ui: {
    home: string;
    skipToContent: string;
    mainNavigation: string;
    openMenu: string;
    closeMenu: string;
    highlights: string;
    projects: string;
    about: string;
    contact: string;
    resume: string;
    viewResume: string;
    viewProjects: string;
    featuredTitle: string;
    otherProjects: string;
    education: string;
    technologies: string;
    profiles: string;
    sendEmail: string;
    planned: string;
    switchLanguage: string;
    languageSwitchLabel: string;
  };
  seo: { title: string; description: string; socialDescription: string };
  hero: { role: string; description: string };
  aboutDescription: string;
  featured: Record<FeaturedProjectId, FeaturedCopy>;
  projects: Record<ProjectId, ProjectCopy>;
  education: Record<EducationId, string>;
  skillGroups: Record<SkillGroupId, string>;
  technologyLabels: Record<string, string>;
}
