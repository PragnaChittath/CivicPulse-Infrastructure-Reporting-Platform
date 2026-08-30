export type ReportCategory =
  | 'pothole'
  | 'broken_light'
  | 'overflowing_waste'
  | 'water_leak'
  | 'damaged_sidewalk'
  | 'traffic_signal'
  | 'storm_drain'
  | 'tree_hazard'
  | 'graffiti'
  | 'other';

export type Department =
  | 'Department of Transportation (DOT)'
  | 'Water & Sewer Authority'
  | 'Dept of Sanitation & Waste'
  | 'Bureau of Street Lighting'
  | 'Parks & Urban Forestry'
  | 'Code Compliance & Facilities';

export type ReportStatus =
  | 'submitted'
  | 'triaged'
  | 'crew_dispatched'
  | 'in_progress'
  | 'work_completed'
  | 'verified_closed'
  | 'rejected';

export type SeverityLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export interface SeverityBreakdown {
  hazardScore: number; // 1-10
  trafficImpact: number; // 1-10
  pedestrianRisk: number; // 1-10
  structuralUrgency: number; // 1-10
  reasoning: string;
  recommendedPriority: SeverityLevel;
  safetyRiskLevel: 'Minimal' | 'Moderate' | 'Severe' | 'Life-Threatening';
}

export interface TimelineEvent {
  id: string;
  status: ReportStatus;
  title: string;
  notes: string;
  timestamp: string;
  actor: string;
  actorRole: 'Citizen' | 'AI Dispatcher' | 'Municipal Staff' | 'Field Crew' | 'Supervisor';
  photoUrl?: string;
}

export interface AssignedCrew {
  crewId: string;
  crewLead: string;
  unitName: string;
  contactNumber?: string;
  dispatchedAt: string;
  etaMinutes?: number;
  scheduledDate?: string;
}

export interface ReportLocation {
  lat: number;
  lng: number;
  address: string;
  neighborhood: string;
  landmark?: string;
}

export interface SLAMonitor {
  deadlineHours: number;
  targetResolvedAt: string;
  isBreached: boolean;
  hoursRemaining: number;
  escalationLevel: number; // 0: Normal, 1: Attention (50% SLA elapsed), 2: Urgent (80% SLA elapsed), 3: Breached
  escalationNotice?: string;
}

export interface AIVerificationResult {
  score: number; // 0-100
  isResolved: boolean;
  confidence: number;
  summary: string;
  workmanshipQuality: 'Excellent' | 'Satisfactory' | 'Needs Re-work' | 'Inconclusive';
  detectedChanges: string[];
  remainingHazards?: string[];
  verifiedAt: string;
}

export interface ResolutionFeedback {
  rating: number; // 1-5 stars
  comment: string;
  submittedAt: string;
  reporterName?: string;
  tags?: string[];
}

export interface Report {
  id: string;
  trackingCode: string;
  title: string;
  description: string;
  category: ReportCategory;
  department: Department;
  status: ReportStatus;
  severity: SeverityLevel;
  severityScore: number; // 1-10
  severityBreakdown: SeverityBreakdown;
  location: ReportLocation;
  photoUrl: string;
  resolutionPhotoUrl?: string;
  resolutionNotes?: string;
  resolutionDate?: string;
  verificationStatus?: 'pending_review' | 'ai_verified' | 'inspector_approved' | 'reopened';
  aiVerification?: AIVerificationResult;
  resolutionFeedback?: ResolutionFeedback;
  resolutionUpvotes?: number;
  resolutionDownvotes?: number;
  resolutionVotedBy?: Record<string, 'up' | 'down'>;
  sla: SLAMonitor;
  submittedAt: string;
  updatedAt: string;
  reporter: {
    name?: string;
    email?: string;
    phone?: string;
    anonymous: boolean;
  };
  upvotes: number;
  upvotedBy: string[];
  isDuplicate: boolean;
  duplicateOfId?: string;
  mergeHistory?: {
    reportId: string;
    submittedAt: string;
    photoUrl?: string;
    notes?: string;
  }[];
  timeline: TimelineEvent[];
  assignedCrew?: AssignedCrew;
  estimatedRepairCost?: number;
  materialsNeeded?: string[];
  tags: string[];
  smsAlertsEnabled?: boolean;
  smsRecipientPhone?: string;
}

export interface SmsNotification {
  id: string;
  reportId: string;
  trackingCode: string;
  recipientPhone: string;
  recipientName: string;
  status: ReportStatus;
  statusLabel: string;
  title: string;
  message: string;
  timestamp: string;
  deliveryStatus: 'delivered' | 'sent' | 'pending';
  carrierGateway: string; // e.g. "Gov-DLT / TRAI Gateway"
  senderHeader: string; // e.g. "VK-GOVPUL" or "CP-BBMP"
  isRead?: boolean;
  locationAddress?: string;
  category?: ReportCategory;
}

export interface HotspotCluster {
  id: string;
  title: string;
  neighborhood: string;
  lat: number;
  lng: number;
  radiusMeters: number;
  reportCount: number;
  dominantCategory: ReportCategory;
  averageSeverity: number;
  isChronic: boolean;
  recommendedAction: string;
}

export interface DepartmentKPI {
  department: Department;
  totalAssigned: number;
  activeCount: number;
  resolvedCount: number;
  slaComplianceRate: number; // percentage e.g. 94.2
  avgResolutionHours: number;
  citizenSatisfactionScore: number; // 1-5
}

export interface FilterState {
  search: string;
  category: string;
  status: string;
  department: string;
  severity: string;
  neighborhood: string;
  onlyChronicHotspots: boolean;
  onlyNearBreach: boolean;
}

export interface OfflineQueuedReport {
  id: string;
  clientTrackingCode: string;
  payload: {
    title: string;
    description: string;
    category: ReportCategory;
    department?: Department;
    severity?: SeverityLevel;
    severityScore?: number;
    severityBreakdown?: SeverityBreakdown;
    location: ReportLocation;
    photoUrl: string;
    photoBase64?: string;
    reporter: {
      name?: string;
      email?: string;
      phone?: string;
      anonymous: boolean;
    };
    smsAlertsEnabled?: boolean;
    smsRecipientPhone?: string;
    materialsNeeded?: string[];
    estimatedRepairCost?: number;
  };
  capturedAt: string;
  syncStatus: 'queued' | 'syncing' | 'synced' | 'failed';
  syncAttempts: number;
  lastError?: string;
  syncedReportId?: string;
  syncedAt?: string;
}

export interface ReportDraft {
  id: string;
  title: string;
  description: string;
  category: ReportCategory;
  photoUrl: string;
  photoBase64: string;
  selectedState: string;
  selectedCityName: string;
  location: ReportLocation;
  reporterName: string;
  reporterEmail: string;
  reporterPhone: string;
  isAnonymous: boolean;
  step: 1 | 2 | 3 | 4;
  updatedAt: string;
}

export type SettlementType = 'City' | 'Town' | 'Village';

export interface IndiaSettlement {
  id: string;
  name: string;
  type: SettlementType;
  district: string;
  state: string;
  stateType: 'State' | 'Union Territory';
  administrativeBody: string;
  corporation?: string;
  lat: number;
  lng: number;
  zoom: number;
  defaultNeighborhood: string;
  defaultPincode: string;
  populationTier: 'Metropolitan' | 'Major Urban' | 'Semi-Urban' | 'Rural / Gram Panchayat';
  talukOrBlock?: string;
  localOffice?: string;
}

export interface IndiaStateInfo {
  state: string;
  type: 'State' | 'Union Territory';
  capital: string;
  districts: string[];
  settlements: IndiaSettlement[];
  // Backwards compatibility
  cities: IndiaSettlement[];
}

export type MunicipalProjectCategory =
  | 'Roads & Bridges'
  | 'Water Supply & Sewerage'
  | 'Stormwater Drainage & Flood Control'
  | 'Street Lighting & Energy'
  | 'Solid Waste & Sanitation'
  | 'Parks, Lakes & Urban Greenery'
  | 'Smart City & Digital Infrastructure';

export type MunicipalProjectStatus =
  | 'In Progress'
  | 'Tendering'
  | 'Testing / Finishing'
  | 'Near Completion'
  | 'Approved';

export interface MunicipalProject {
  id: string;
  projectCode: string;
  title: string;
  category: MunicipalProjectCategory;
  department: string;
  state: string;
  cityOrSettlement: string;
  wardOrZone: string;
  location: {
    lat: number;
    lng: number;
    address: string;
    landmark?: string;
  };
  budgetINR: number; // in Crores (or Lakhs)
  budgetDisplay: string;
  status: MunicipalProjectStatus;
  progressPercentage: number;
  startDate: string;
  targetCompletionDate: string;
  contractor: string;
  nodalOfficer: string;
  citizenImpact: string;
  trafficOrServiceAdvisory?: string;
  keyBenefits: string[];
  lastUpdated: string;
  imageUrl?: string;
}

export interface AIChatAction {
  label: string;
  actionType: 'open_report_wizard' | 'track_ticket' | 'view_projects' | 'filter_category' | 'jump_location';
  prefillCategory?: ReportCategory;
  prefillTitle?: string;
  prefillDescription?: string;
  trackingCode?: string;
  settlementId?: string;
  projectId?: string;
}

export interface AIChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
  suggestedActions?: AIChatAction[];
  matchedProjects?: MunicipalProject[];
  suggestedFollowUps?: string[];
  isAudioPlaying?: boolean;
}

export interface AIDamageAssessment {
  detectedDefect: string;
  category: ReportCategory;
  department: Department;
  severity: SeverityLevel;
  severityScore: number; // 1-10
  confidence: number; // 0-100%
  suggestedTitle: string;
  suggestedDescription: string;
  hazardBreakdown: {
    hazardScore: number;
    trafficImpact: number;
    pedestrianRisk: number;
    structuralUrgency: number;
    safetyRiskLevel: 'Minimal' | 'Moderate' | 'Severe' | 'Life-Threatening';
  };
  estimatedDimensions?: {
    depthCm?: string | number;
    widthCm?: string | number;
    lengthCm?: string | number;
    areaSqMeters?: string | number;
  };
  structuralLayerAffected?: 'Surface Wear' | 'Base Course Damage' | 'Subgrade Collapse' | 'Pipe/Conduit Fracture' | 'Fixture Fracture';
  immediateHazards: string[];
  safetyAdvisory: string;
  recommendedMaterials: string[];
  estimatedRepairCostINR: number;
  tags: string[];
  analyzedAt: string;
}


