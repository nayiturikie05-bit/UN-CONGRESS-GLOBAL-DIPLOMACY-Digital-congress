export enum PlatformRole {
  FOUNDER = 'Founder / Platform Owner',
  EXECUTIVE_DIRECTOR = 'Global Executive Director',
  SECRETARY_GENERAL = 'Congress Secretary-General',
  DEPUTY_SECRETARY_GENERAL = 'Deputy Secretary-General',
  PRESIDENT_OF_CONGRESS = 'President of Congress',
  ASSEMBLY_PRESIDENT = 'Assembly President',
  COUNCIL_PRESIDENT = 'Council President',
  DELEGATION_LEADER = 'Country Delegation Leader',
  DELEGATE = 'Delegate',
  OBSERVER = 'Observer',
  RESEARCHER = 'Researcher',
  STUDENT = 'Student',
  ADMINISTRATOR = 'Administrator',
  MODERATOR = 'Moderator',
}

export enum ApplicantCategory {
  INTERNATIONAL_DELEGATE = 'International Delegate',
  COUNTRY_REPRESENTATIVE = 'Country Representative',
  DIPLOMAT_RESEARCHER = 'Diplomat & Researcher',
  YOUTH_REPRESENTATIVE = 'Youth Representative',
  GOV_NGO_REPRESENTATIVE = 'Government & NGO Representative',
  STUDENT = 'Student',
  OBSERVER = 'Observer',
  CONGRESS_ADMIN = 'Congress Administrator',
}

export enum VerificationStatus {
  VERIFIED = 'Verified',
  PENDING = 'Pending Verification',
  REJECTED = 'Declined',
}

export enum ResolutionStatus {
  DRAFT = 'Draft',
  IN_COMMITTEE = 'In Committee',
  FLOOR_DEBATE = 'Floor Debate',
  VOTING_OPEN = 'Voting Open',
  ADOPTED = 'Adopted',
  REJECTED = 'Rejected',
}

export enum VoteChoice {
  IN_FAVOR = 'In Favor',
  AGAINST = 'Against',
  ABSTAIN = 'Abstain',
}

export interface DelegateProfile {
  id: string;
  fullName: string;
  countryCode: string;
  countryName: string;
  email: string;
  photoUrl?: string;
  initials: string;
  applicantCategory: ApplicantCategory;
  role: PlatformRole;
  professionalBackground: string;
  organization: string;
  position: string;
  expertise: string[];
  biography: string;
  languages: string[];
  verificationStatus: VerificationStatus;
  institutionalVerified: boolean;
  joinedAt: string;
}

export interface CountryDelegation {
  code: string;
  name: string;
  region: 'Africa' | 'Asia-Pacific' | 'Europe' | 'Americas' | 'Middle East';
  mapX: number; // 0-1000 SVG coordinate
  mapY: number; // 0-500 SVG coordinate
  flagColors: [string, string, string];
  flagLayout: 'horizontal' | 'vertical' | 'cross' | 'circle';
  leaderName: string;
  delegateCount: number;
  capital: string;
  policyPositions: {
    topic: string;
    stance: string;
  }[];
  priorities: string[];
  officialStatement: string;
  recentActivities: string[];
}

export interface DebateStatement {
  id: string;
  speakerName: string;
  countryName: string;
  role: string;
  timestamp: string;
  statement: string;
}

export interface AssemblySession {
  id: string;
  code: string;
  title: string;
  committee: string;
  date: string;
  location: string;
  chair: string;
  status: 'In Session' | 'Scheduled' | 'Concluded';
  agendaItems: string[];
  summaryRecord: string;
  debates: DebateStatement[];
}

export interface SecurityScenario {
  id: string;
  code: string;
  title: string;
  region: string;
  urgency: 'High Priority' | 'Active Brief' | 'Monitoring';
  briefing: string;
  peacebuildingProposals: string[];
  draftResolutionTitle: string;
  votes: {
    inFavor: number;
    against: number;
    abstain: number;
  };
  userSimulatedVote?: VoteChoice;
}

export interface ResolutionAmendment {
  id: string;
  authorName: string;
  countryName: string;
  clauseRef: string;
  proposedText: string;
  status: 'Under Review' | 'Accepted' | 'Not Adopted';
  createdAt: string;
}

export interface VoteRecord {
  id: string;
  voterName: string;
  countryCode: string;
  countryName: string;
  choice: VoteChoice;
  castAs: 'Country Delegation' | 'Delegate Seat';
  timestamp: string;
}

export interface Resolution {
  id: string;
  docketNumber: string;
  title: string;
  category: string;
  sponsorCountry: string;
  sponsorName: string;
  coSponsors: string[];
  status: ResolutionStatus;
  summary: string;
  operativeClauses: string[];
  quorumRequired: number;
  majorityThresholdPct: number;
  endorsements: number;
  endorsedByUser?: boolean;
  amendments: ResolutionAmendment[];
  votes: VoteRecord[];
  createdAt: string;
}

export interface CourtCase {
  id: string;
  docket: string;
  title: string;
  applicantParty: string;
  respondentParty: string;
  presidingPanel: string;
  stage: 'Oral Hearings' | 'Written Memorials' | 'Deliberation';
  legalQuestion: string;
  precedentsCited: string[];
  submissions: {
    id: string;
    author: string;
    role: 'Applicant Counsel' | 'Respondent Counsel' | 'Amicus Researcher';
    summary: string;
    date: string;
  }[];
}

export interface CongressEvent {
  id: string;
  title: string;
  tier: 'Annual Global Congress' | 'Regional Congress' | 'National Congress' | 'Virtual Conference';
  dates: string;
  location: string;
  format: 'Hybrid (Kigali & Virtual)' | 'In-Person & Livestream' | 'Virtual';
  capacity: number;
  registeredCount: number;
  description: string;
}

export interface EventRegistration {
  id: string;
  eventId: string;
  eventTitle: string;
  delegateName: string;
  countryName: string;
  attendanceMode: 'In-Person' | 'Virtual';
  ticketCode: string;
  accreditedAt: string;
}

export interface PolicyIntervention {
  id: string;
  category: string;
  authorName: string;
  countryName: string;
  organization: string;
  title: string;
  content: string;
  createdAt: string;
}

export interface YouthApplication {
  id: string;
  applicantName: string;
  countryName: string;
  ageGroup: string;
  focusArea: string;
  proposalSummary: string;
  submittedAt: string;
  status: 'Under Review' | 'Accepted';
}

export interface AcademyCourse {
  id: string;
  code: string;
  title: string;
  instructor: string;
  durationHours: number;
  level: 'Foundational' | 'Intermediate' | 'Executive';
  summary: string;
  modules: {
    id: string;
    title: string;
    durationMin: number;
  }[];
}

export interface PublicationItem {
  id: string;
  category: 'Congress Announcement' | 'Policy Publication' | 'Country Report' | 'Research Paper' | 'Official Statement' | 'Event Coverage';
  title: string;
  author: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  body: string[];
}

export interface LiveSpeakerRequest {
  id: string;
  delegateName: string;
  countryName: string;
  topic: string;
  status: 'Speaking' | 'Queued' | 'Completed';
}

export interface LiveQuestion {
  id: string;
  authorName: string;
  countryName: string;
  question: string;
  upvotes: number;
  upvotedByUser?: boolean;
  timestamp: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  target: string;
  detail: string;
}
