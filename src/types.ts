export type TabId = 'home' | 'demands' | 'publish' | 'mine';

export type SubPage =
  | { type: 'detail'; demandId: string }
  | { type: 'profile'; returnToDemandId?: string }
  | { type: 'my_applications' }
  | { type: 'my_clues' }
  | { type: 'my_records' }
  | null;

export type DemandCategory =
  | '社区助老'
  | '教育支持'
  | '专业技能支持'
  | '公益组织运营支持'
  | '线上志愿服务';

export type ParticipationMode = '线下' | '线上' | '均可';

export type DemandStatus = '招募中' | '进行中' | '机构调整招募条件';

export interface Demand {
  id: string;
  title: string;
  summary: string;
  background: string;
  category: DemandCategory;
  mode: '线下' | '线上';
  region: string;
  location: string;
  skills: string[];
  timeRequirement: string;
  organization: string;
  orgGuarantee: string;
  targetGroup: string;
  requirements: string[];
  serviceContents: string[];
  safetyBoundary: string;
  status: DemandStatus;
  imageUrl?: string;
  isFeatured?: boolean;
  publishedAt: string;
  slotsNeeded: number;
  slotsFilled: number;
}

export interface LightbringerProfile {
  nickname: string;
  region: string;
  skills: string[];
  availableTime: string[];
  weeklyHours: string;
  preferredMode: ParticipationMode | '';
  offlineRange: string;
  willingness: string[];
  qualification: string;
  pauseInvites: boolean;
  updatedAt: string;
}

export type ApplicationStatus =
  | 'pending_review'
  | 'confirmed'
  | 'in_progress'
  | 'pending_completion'
  | 'completed'
  | 'withdrawn';

export interface ApplicationRecord {
  id: string;
  demandId: string;
  demandTitle: string;
  organization: string;
  category: DemandCategory;
  mode: '线下' | '线上';
  status: ApplicationStatus;
  appliedAt: string;
  updatedAt: string;
  confirmedAt?: string;
  completedAt?: string;
  orgFeedback?: string;
}

export interface DemandClue {
  id: string;
  kind: 'personal_clue' | 'org_demand';
  title: string;
  description: string;
  location: string;
  category: DemandCategory;
  source?: string;
  contact?: string;
  attachmentNames?: string[];
  orgName?: string;
  orgInfo?: string;
  targetGroup?: string;
  skills?: string;
  timeAndLocation?: string;
  qualificationReq?: string;
  orgContact?: string;
  orgGuarantee?: string;
  status: '待审核' | '待平台审核';
  submittedAt: string;
}

export interface ActionRecord {
  id: string;
  demandId: string;
  title: string;
  serviceTime: string;
  category: DemandCategory;
  contribution: string;
  orgFeedback: string;
  organization: string;
  completedAt: string;
  isDemoSeed?: boolean;
}

export interface MatchedDemand {
  demand: Demand;
  score: number;
  matchReasons: string[];
}
