export type ProjectCategory = 'All' | 'Full Stack' | 'Web' | 'Mobile';

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Full Stack' | 'Web' | 'Mobile';
  shortDescription: string;
  fullDescription: string;
  personalContribution?: string;
  technologies: string[];
  keyFeatures: string[];
  image: string;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  typeBadge: 'Academic Project' | 'Collaborative System' | 'Personal Project';
}

export interface SkillCategory {
  title: string;
  skills: string[];
  icon: string;
  color: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  field?: string;
  period: string;
  location: string;
  status: string;
  details: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date?: string;
  verified?: boolean;
}

export interface AcademicReference {
  name: string;
  role: string;
  department: string;
  institution: string;
  email: string;
  phone: string;
}

export interface PersonalInfo {
  fullName: string;
  displayName: string;
  headline: string;
  roles: string[];
  email: string;
  phone: string;
  location: string;
  university: string;
  degree: string;
  educationDates: string;
  github: string;
  linkedin: string;
  availability: string;
  cvFileName: string;
  bio: string;
  interests: string[];
}
