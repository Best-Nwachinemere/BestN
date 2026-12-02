export interface SocialLinks {
  email: string;
  linkedin: string;
  github: string;
  medium: string;
  scholar: string;
  facebook: string;
}

export interface SiteProfile {
  name: string;
  headline: string;
  location: string;
  shortBio: string;
  profilePhotoUrl: string | null;
  cvPdfUrl: string | null;
  cvUpdatedLabel: string;
  contactFormEnabled: boolean;
  showPublicEmail: boolean;
  contactHeading?: string;
  contactIntro?: string;
  links: SocialLinks;
}

export interface ResearchInterest {
  id: string;
  title: string;
  description: string;
  sortOrder: number;
}

export interface SubOutputLink {
  id: string;
  label: string;
  title: string;
  url: string;
}

export type ResearchCategory =
  | "Thesis"
  | "Active Project"
  | "Lab Factsheet"
  | "Working Paper"
  | "Policy Brief"
  | "Research Commentary"
  | "Public Scholarship"
  | "Presentation";

export interface ResearchOutput {
  id: string;
  title: string;
  subtitle: string;
  category: ResearchCategory;
  year: string;
  summary: string;
  roleNote: string;
  externalUrl: string;
  pdfUrl: string;
  tags: string[];
  subItems: SubOutputLink[];
  sortOrder: number;
}

export interface TrajectoryPhase {
  id: string;
  phaseLabel: string;
  timeframe: string;
  title: string;
  bullets: string[];
  sortOrder: number;
}

export interface TrajectoryData {
  northStar: string;
  introStatement: string;
  coreQuestions: string[];
  phases: TrajectoryPhase[];
}

export interface CvEducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  notes: string;
  sortOrder: number;
}

export interface CvExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
  sortOrder: number;
}

export interface CvMethodGroup {
  id: string;
  category: string;
  items: string[];
  sortOrder: number;
}

export interface CvLanguageItem {
  id: string;
  language: string;
  proficiency: string;
  sortOrder: number;
}

export interface CvData {
  education: CvEducationItem[];
  experience: CvExperienceItem[];
  methods: CvMethodGroup[];
  languages: CvLanguageItem[];
}

export interface FurtherReadingItem {
  id: string;
  title: string;
  author: string;
  url: string;
  note: string;
}

export type EssayStatus = "draft" | "published";

export interface Essay {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  content: string;
  topic: string;
  tags: string[];
  status: EssayStatus;
  publishedAt: string | null;
  updatedAt: string;
  originallyPublishedNote: string;
  originallyPublishedUrl: string;
  furtherReading: FurtherReadingItem[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  organization: string;
  subject: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface SiteDatabase {
  profile: SiteProfile;
  researchInterests: ResearchInterest[];
  researchOutputs: ResearchOutput[];
  trajectory: TrajectoryData;
  cv: CvData;
  essays: Essay[];
  messages: ContactMessage[];
}
