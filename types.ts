



export interface Project {
  id: string;
  title: string;
  problem: string;
  stack: string[];
  role: string;
  impact: string;
  liveUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
  treatment?: 'Featured flagship' | 'Featured' | 'Other Work' | 'Archive';
  category?: string;
  keyCapabilities?: string[];
}

export interface ExperienceHighlight {
  label: string;
  detail: string;
}

export interface Experience {
  id: string;
  company: string;
  /** Optional product/project name within the company */
  product?: string;
  role: string;
  period: string;
  /** 'current' | 'part-time' | 'completed' */
  status: 'current' | 'part-time' | 'completed';
  /** One strong positioning sentence */
  summary: string;
  description: string[];
  technologies: string[];
  /** Context strip: up to 3 key:value pairs */
  context: { key: string; value: string }[];
  /** Maximum 3 curated engineering highlights */
  highlights: ExperienceHighlight[];
  /** Primary technologies (max 6) shown as compact tags */
  coreStack: string[];
  /** Optional separate integrations/domains line */
  integrations?: string[];
  /** Optional recognition callout */
  recognition?: string;
  /** Optional link to related public work */
  workUrl?: string;
  workUrlLabel?: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
  details?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  /** Short uppercase display name for the registry (e.g. "ORACLE", "IBM") */
  issuerShort?: string;
  date: string;
  /** Human-readable issue date (e.g. "October 2025") */
  issuedDate?: string;
  link?: string;
  imageUrl?: string;
  category: string;
  skills: string[];
  credentialId?: string;
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  highlight?: string;
  /** Single certificate/proof image (legacy) */
  certificateUrl?: string;
  /** One or more certificate/proof images — used for the auto-sliding panel */
  certificateUrls?: string[];
  /** Short category label: 'Hackathon' | 'Competition' | 'Professional Recognition' */
  type: 'Hackathon' | 'Competition' | 'Professional Recognition';
  /** Concise one-line achievement label shown on the card/row */
  achievementLabel: string;
  /** Technology / domain tags */
  skills: string[];
  /** External proof/verification URL */
  proofUrl?: string;
  /** Whether this entry is the primary featured achievement */
  featured?: boolean;
  /** Optional large editorial typographic element (e.g. "12" for Top 12) */
  editorialStat?: string;
  /** Label accompanying the editorial stat (e.g. "Finalist") */
  editorialStatLabel?: string;
}
