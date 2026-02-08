
export interface Project {
  id: string;
  title: string;
  description: string;
  link: string;
  image: string;
  tag: string;
}

export interface BlogPost {
  id: number;
  moduleId: string;
  title: string;
  excerpt: string;
  meta: string;
  image: string;
  link: string;
  tags?: string[];
  featured?: boolean; // Optional, logic will override this usually
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface PressRelease {
  date: string;
  title: string;
  excerpt: string;
  link: string;
}

export interface CoverageItem {
  outlet: string;
  title: string;
  date: string;
  link: string;
  image?: string;
}
