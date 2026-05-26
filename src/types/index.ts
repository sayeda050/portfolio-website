export interface Project {
  title: string;
  description: string;
  role: string;
  impact: string;
  tech: string[];
  github: string;
  demo: string;
  image: string;
}

export interface TimelineEntry {
  date: string;
  role: string;
  organization: string;
  impact: string;
}

export interface LearningEntry {
  title: string;
  date: string;
  summary: string;
  link?: string;
}