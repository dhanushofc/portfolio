export type ProjectCategory = "all" | "ml-cv" | "forecasting" | "fullstack";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: ProjectCategory;
  tech: string[];
  link: string;
  demoUrl?: string;
  metrics?: string[];
  featured?: boolean;
  architectureSummary?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  description: string[];
  link?: string;
  tech?: string[];
  impactMetric?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  file?: string;
  badge?: string;
  credentialUrl?: string;
  skills?: string[];
}

export interface LearningModule {
  title: string;
  description: string;
  progress: number;
  status: "In Progress" | "Completed" | "Researching";
}

export interface SkillCategory {
  category: string;
  icon?: string;
  skills: string[];
}

export interface Profile {
  name: string;
  roleLine: string;
  tagline: string;
  bio: string;
  location: string;
  timezone: string;
  availability: string;
  education: {
    degree: string;
    institution: string;
    focus: string[];
  };
  experience: ExperienceItem[];
  projects: ProjectItem[];
  techStack: SkillCategory[];
  certifications: CertificationItem[];
  currentlyLearning: LearningModule[];
  links: {
    github: string;
    linkedin: string;
    email: string;
    resume?: string;
  };
}
