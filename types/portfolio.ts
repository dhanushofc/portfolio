export type ProjectCategory = "all" | "agents" | "ml-cv" | "forecasting" | "fullstack";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: ProjectCategory;
  tech: string[];
  link?: string;
  demoUrl?: string;
  demoVideoUrl?: string;
  metrics?: string[];
  featured?: boolean;
  architectureSummary?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  arc?: string;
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
  evidenceUrl?: string;
  evidenceLabel?: string;
}

export interface LearningModule {
  title: string;
  description: string;
  status: "In Progress" | "Completed" | "Researching";
  evidence: string;
  link?: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface ResearchResultRow {
  model: string;
  script: string;
  rmse: string;
  slope: string;
  gates: string;
  postGain: string;
  note?: string;
}

export interface ArgoResultRow {
  model: string;
  rmse: string;
  mae: string;
  pearsonR: string;
  r2: string;
  slope: string;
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
    cgpa: string;
    graduated: string;
    focus: string[];
  };
  research: {
    title: string;
    institution: string;
    region: string;
    period: string;
    repoUrl: string;
    headlineMetric: string;
    headlineLabel: string;
    summary: string;
    leaderboard: ResearchResultRow[];
    argoValidation: ArgoResultRow[];
    argoContext: string;
    argoNote: string;
    gates: { metric: string; threshold: string; purpose: string }[];
  };
  experience: ExperienceItem[];
  projects: ProjectItem[];
  techStack: SkillCategory[];
  alsoWorkedWith: string[];
  certifications: CertificationItem[];
  currentlyLearning: LearningModule[];
  links: {
    github: string;
    linkedin: string;
    email: string;
    resume?: string;
  };
}
