export type ProjectCategory = 'All' | 'Full Stack' | 'Web' | 'Mobile';

export interface ProjectFeatureDetail {
  icon: string;
  title: string;
  description: string;
}

export interface ProjectScreenshot {
  url: string;
  title: string;
  caption: string;
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface ProjectArchitectureLayer {
  title: string;
  description: string;
  components: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Full Stack' | 'Web' | 'Mobile';
  categories?: string[];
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
  // Enhanced Case Study fields
  problemStatement?: string;
  proposedSolution?: string;
  myRoleAndContributions?: string[];
  verifiedFeatures?: ProjectFeatureDetail[];
  systemArchitecture?: ProjectArchitectureLayer[];
  screenshots?: ProjectScreenshot[];
  challengesAndSolutions?: ProjectChallenge[];
}

export interface SkillCategory {
  title: string;
  description?: string;
  skills: string[];
  icon: string;
  color?: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  field?: string;
  period: string;
  location: string;
  status: string;
  details: string[];
  logo?: string;
  shortStatus?: string;
}

export interface CertificationItem {
  id?: string;
  title: string;
  issuer: string;
  date?: string;
  verified?: boolean;
  image?: string;
  credentialId?: string;
  verificationCode?: string;
  verificationUrl?: string;
  type?: string;
  orientation?: 'landscape' | 'portrait';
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
