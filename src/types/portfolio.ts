export interface ProjectLink {
  href: string;
  label: string;
}

export interface FeaturedProject {
  id: string;
  name: string;
  category: string;
  period?: string;
  summary: string;
  detailTitle?: string;
  details: string[];
  technologies: string[];
  note?: string;
  link?: ProjectLink;
  status?: 'planejado';
  published: boolean;
}

export interface Project {
  name: string;
  category: string;
  description: string;
  technologies: string[];
  contribution: string;
  published: boolean;
}
