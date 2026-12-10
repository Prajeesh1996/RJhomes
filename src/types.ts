export type LeadStatus =
  | 'New'
  | 'Contacted'
  | 'Site Visit Scheduled'
  | 'Proposal Sent'
  | 'Won'
  | 'Archived';

export type ProjectType =
  | 'Custom Villa'
  | 'Multi-Story Residence'
  | 'Modern Bungalow'
  | 'Renovation & Extension';

export type LeadSource = 'Website Form' | 'Project Inquiry' | 'Admin Manual';

export interface FollowUpNote {
  id: string;
  text: string;
  author: string;
  createdAt: string;
  kind?: 'manual' | 'status_change';
}

export interface Lead {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  projectType: ProjectType;
  plotLocation: string;
  plotAreaSqFt: string;
  budgetRange: string;
  message: string;
  status: LeadStatus;
  source: LeadSource;
  referencedProject?: string;
  createdAt: string;
  updatedAt: string;
  notes: FollowUpNote[];
}

export interface NewLeadInput {
  fullName: string;
  phone: string;
  email: string;
  projectType: ProjectType;
  plotLocation: string;
  plotAreaSqFt: string;
  budgetRange: string;
  message: string;
  source?: LeadSource;
  referencedProject?: string;
}

export interface LeadPrefill {
  projectType: ProjectType;
  referencedProject: string;
  message: string;
  nonce: number;
}

export type ProjectCategory =
  | 'All Projects'
  | 'Custom Villas'
  | 'Multi-Story'
  | 'Modern Bungalows';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All Projects'>;
  projectType: ProjectType;
  location: string;
  areaSqFt: string;
  completionYear: string;
  durationMonths: string;
  configuration: string;
  summary: string;
  highlights: string[];
  imageUrl?: string;
  blueprintVariant?: 'elevation-a' | 'elevation-b';
  featured?: boolean;
}
