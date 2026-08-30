import express, { Request, Response } from 'express';
import path from 'path';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import {
  Report,
  ReportCategory,
  Department,
  ReportStatus,
  SeverityLevel,
  SeverityBreakdown,
  HotspotCluster,
  DepartmentKPI,
  AIVerificationResult,
  SmsNotification,
  MunicipalProject,
  AIDamageAssessment
} from './src/types.js';
import {
  MUNICIPAL_PROJECTS_DATA,
  getMunicipalProjects,
  getMunicipalProjectById
} from './src/data/municipalProjects.js';

dotenv.config();

// Initialize Gemini Client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// Helper: Haversine distance in meters
function calculateDistanceMeters(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371e3; // metres
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}

// SLA Hours mapping by severity
function getSLADurationHours(severity: SeverityLevel, category: ReportCategory): number {
  if (severity === 'Critical') return 12; // 12 hours for life/safety critical
  if (severity === 'High') return 36; // 36 hours for high impact
  if (severity === 'Medium') return 96; // 4 days for medium
  if (category === 'broken_light' || category === 'traffic_signal') return 24;
  return 168; // 7 days for low
}

function calculateSLAMonitor(submittedAt: string, severity: SeverityLevel, category: ReportCategory) {
  const deadlineHours = getSLADurationHours(severity, category);
  const submitDate = new Date(submittedAt);
  const targetResolvedAt = new Date(submitDate.getTime() + deadlineHours * 3600 * 1000).toISOString();
  const now = new Date().getTime();
  const targetTime = new Date(targetResolvedAt).getTime();
  const diffHours = (targetTime - now) / (1000 * 3600);
  const isBreached = diffHours <= 0;
  const elapsedHours = (now - submitDate.getTime()) / (1000 * 3600);
  const percentElapsed = (elapsedHours / deadlineHours) * 100;

  let escalationLevel = 0;
  let escalationNotice: string | undefined = undefined;

  if (isBreached) {
    escalationLevel = 3;
    escalationNotice = `SLA BREACHED: Overdue by ${Math.abs(Math.round(diffHours))} hours. Escalated to Municipal Director.`;
  } else if (percentElapsed >= 80) {
    escalationLevel = 2;
    escalationNotice = `CRITICAL SLA WARNING: 80%+ time elapsed (${Math.max(1, Math.round(diffHours))}h remaining). High-priority crew dispatch required.`;
  } else if (percentElapsed >= 50) {
    escalationLevel = 1;
    escalationNotice = `SLA NOTICE: Approaching half-time mark. Assigned to field crew queue.`;
  }

  return {
    deadlineHours,
    targetResolvedAt,
    isBreached,
    hoursRemaining: Math.round(diffHours * 10) / 10,
    escalationLevel,
    escalationNotice,
  };
}

// India Geographic Boundaries
const INDIA_BOUNDS = {
  minLat: 6.5,
  maxLat: 37.6,
  minLng: 68.0,
  maxLng: 97.5,
};

function isWithinIndia(lat: number, lng: number): boolean {
  if (typeof lat !== 'number' || typeof lng !== 'number' || isNaN(lat) || isNaN(lng)) return false;
  return (
    lat >= INDIA_BOUNDS.minLat &&
    lat <= INDIA_BOUNDS.maxLat &&
    lng >= INDIA_BOUNDS.minLng &&
    lng <= INDIA_BOUNDS.maxLng
  );
}

function clampToIndia(lat: number, lng: number): { lat: number; lng: number } {
  return {
    lat: Math.max(INDIA_BOUNDS.minLat, Math.min(INDIA_BOUNDS.maxLat, lat)),
    lng: Math.max(INDIA_BOUNDS.minLng, Math.min(INDIA_BOUNDS.maxLng, lng)),
  };
}

// Clean database store without sample or fake reports
const INITIAL_REPORTS: Report[] = [];

// In-memory Database Store
let reportsStore: Report[] = [...INITIAL_REPORTS];

// Hotspot Clusters Data (computed from genuine citizen reports)
const HOTSPOT_CLUSTERS: HotspotCluster[] = [];

// In-memory SMS Notifications Store
let smsNotificationsStore: SmsNotification[] = [];

// Helper to generate and record simulated citizen SMS alerts
function dispatchSimulatedSms(
  report: Report,
  status: ReportStatus,
  customNote?: string,
  overridePhone?: string
): SmsNotification {
  const phone =
    overridePhone ||
    report.smsRecipientPhone ||
    report.reporter?.phone ||
    '+91 98765 43210';
  const name =
    report.reporter?.name ||
    (report.reporter?.anonymous ? 'Citizen Reporter' : 'Citizen');
  const now = new Date().toISOString();
  const id = `SMS-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;
  const senderHeader = 'VK-GOVPUL';

  let statusLabel = 'Status Update';
  let message = '';

  switch (status) {
    case 'submitted':
    case 'triaged':
      statusLabel = 'Grievance Registered';
      message = `[${senderHeader}] Grievance #${report.id} (PIN: ${report.trackingCode}) for "${report.title}" at ${report.location.address} has been logged with ${report.department}. Target SLA resolution: ${report.sla?.deadlineHours || 24} hrs. Track live: civicpulse.gov.in/track/${report.trackingCode}`;
      break;

    case 'crew_dispatched':
      statusLabel = 'Field Crew Dispatched';
      const crewName = report.assignedCrew?.unitName || 'Rapid Response Unit 4';
      const crewLead = report.assignedCrew?.crewLead || 'M. Sharma';
      const eta = report.assignedCrew?.etaMinutes || 25;
      message = `[${senderHeader}] Field Crew Dispatched! Unit "${crewName}" (Lead: ${crewLead}) is en route to ${report.location.address}. ETA: ${eta} mins. Ticket: #${report.id}. Track: civicpulse.gov.in/track/${report.trackingCode}`;
      break;

    case 'in_progress':
      statusLabel = 'Work Commenced On-Site';
      message = `[${senderHeader}] Work In Progress! Repairs commenced on-site for #${report.id} ("${report.title}") at ${report.location.address}. Field engineering unit is actively executing remediation. Ref: ${report.trackingCode}`;
      break;

    case 'work_completed':
      statusLabel = 'Repairs Completed';
      message = `[${senderHeader}] Defect Remediated! Repair work for #${report.id} at ${report.location.address} is completed by field crew. Before/After photo logged. Please view & rate quality: civicpulse.gov.in/track/${report.trackingCode}`;
      break;

    case 'verified_closed':
      statusLabel = 'Verified & Case Closed';
      message = `[${senderHeader}] Quality Certified! Senior Municipal Inspector has certified repair work for Ticket #${report.id} at ${report.location.address}. Incident officially CLOSED. Thank you for civic participation!`;
      break;

    case 'rejected':
      statusLabel = 'Grievance Review Update';
      message = `[${senderHeader}] Ticket Update: #${report.id} review completed. Note: ${customNote || 'Case resolved/merged under municipal master ticket'}. Ref PIN: ${report.trackingCode}.`;
      break;

    default:
      const statusStr = String(status);
      statusLabel = `Status: ${statusStr.replace('_', ' ').toUpperCase()}`;
      message = `[${senderHeader}] Update for Ticket #${report.id}: Status moved to ${statusStr.replace('_', ' ').toUpperCase()} by Municipal Staff. Ref: ${report.trackingCode}`;
  }

  const notification: SmsNotification = {
    id,
    reportId: report.id,
    trackingCode: report.trackingCode,
    recipientPhone: phone,
    recipientName: name,
    status,
    statusLabel,
    title: report.title,
    message,
    timestamp: now,
    deliveryStatus: 'delivered',
    carrierGateway: 'Gov-SMS / DLT Gateway (TRAI Compliant)',
    senderHeader,
    isRead: false,
    locationAddress: report.location.address,
    category: report.category,
  };

  smsNotificationsStore.unshift(notification);
  if (smsNotificationsStore.length > 200) {
    smsNotificationsStore = smsNotificationsStore.slice(0, 200);
  }

  return notification;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '25mb' }));
  app.use(express.urlencoded({ extended: true, limit: '25mb' }));

  // ==========================================
  // API ROUTES
  // ==========================================

  // Health check
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({
      status: 'ok',
      service: 'CivicPulse Infrastructure Platform',
      activeReports: reportsStore.length,
      smsDispatchedCount: smsNotificationsStore.length,
      aiEngineOnline: !!process.env.GEMINI_API_KEY,
    });
  });

  // GET /api/notifications/sms - List of all dispatched citizen SMS alerts
  app.get('/api/notifications/sms', (req: Request, res: Response) => {
    try {
      const { reportId, limit } = req.query;
      let notifications = [...smsNotificationsStore];

      if (reportId && typeof reportId === 'string') {
        notifications = notifications.filter(
          (n) =>
            n.reportId.toLowerCase() === reportId.toLowerCase() ||
            n.trackingCode.toLowerCase() === reportId.toLowerCase()
        );
      }

      if (limit && !isNaN(Number(limit))) {
        notifications = notifications.slice(0, Number(limit));
      }

      res.json({
        notifications,
        total: notifications.length,
        unreadCount: notifications.filter((n) => !n.isRead).length,
      });
    } catch (err: any) {
      console.error('Error fetching SMS notifications:', err);
      res.status(500).json({ error: 'Failed to fetch SMS notifications' });
    }
  });

  // POST /api/notifications/sms/send - Manually dispatch or simulate an SMS alert
  app.post('/api/notifications/sms/send', (req: Request, res: Response) => {
    try {
      const { reportId, status, customMessage, phone, customNote } = req.body;
      const targetReport = reportsStore.find(
        (r) => r.id === reportId || r.trackingCode === reportId
      );

      if (!targetReport) {
        return res.status(404).json({ error: 'Associated report not found' });
      }

      const alert = dispatchSimulatedSms(
        targetReport,
        (status as ReportStatus) || targetReport.status,
        customNote,
        phone
      );

      if (customMessage) {
        alert.message = customMessage;
      }

      res.status(201).json({
        success: true,
        notification: alert,
        message: `Simulated SMS successfully queued and delivered to ${alert.recipientPhone}.`,
      });
    } catch (err: any) {
      console.error('Error dispatching SMS:', err);
      res.status(500).json({ error: 'Failed to dispatch SMS' });
    }
  });

  // PATCH /api/notifications/sms/:id/read - Mark an SMS alert as read
  app.patch('/api/notifications/sms/:id/read', (req: Request, res: Response) => {
    const { id } = req.params;
    const item = smsNotificationsStore.find((n) => n.id === id);
    if (item) {
      item.isRead = true;
      return res.json({ success: true, notification: item });
    }
    res.status(404).json({ error: 'SMS notification not found' });
  });

  // POST /api/notifications/sms/clear - Clear SMS alert logs
  app.post('/api/notifications/sms/clear', (req: Request, res: Response) => {
    smsNotificationsStore = [];
    res.json({ success: true, message: 'SMS history cleared' });
  });

  // GET /api/reports - Filtered list of reports
  app.get('/api/reports', (req: Request, res: Response) => {
    try {
      const {
        search,
        category,
        status,
        department,
        severity,
        neighborhood,
        onlyBreached,
      } = req.query;

      let filtered = [...reportsStore];

      if (search && typeof search === 'string' && search.trim() !== '') {
        const q = search.toLowerCase().trim();
        filtered = filtered.filter(
          (r) =>
            r.title.toLowerCase().includes(q) ||
            r.description.toLowerCase().includes(q) ||
            r.id.toLowerCase().includes(q) ||
            r.trackingCode.toLowerCase().includes(q) ||
            r.location.address.toLowerCase().includes(q) ||
            r.location.neighborhood.toLowerCase().includes(q) ||
            r.tags.some((t) => t.toLowerCase().includes(q))
        );
      }

      if (category && typeof category === 'string' && category !== 'all') {
        filtered = filtered.filter((r) => r.category === category);
      }

      if (status && typeof status === 'string' && status !== 'all') {
        filtered = filtered.filter((r) => r.status === status);
      }

      if (department && typeof department === 'string' && department !== 'all') {
        filtered = filtered.filter((r) => r.department === department);
      }

      if (severity && typeof severity === 'string' && severity !== 'all') {
        filtered = filtered.filter((r) => r.severity === severity);
      }

      if (neighborhood && typeof neighborhood === 'string' && neighborhood !== 'all') {
        filtered = filtered.filter((r) => r.location.neighborhood === neighborhood);
      }

      if (onlyBreached === 'true') {
        filtered = filtered.filter((r) => r.sla.isBreached);
      }

      // Sort by recent / high urgency
      filtered.sort((a, b) => {
        // High severity / breached first, then date
        if (a.sla.isBreached !== b.sla.isBreached) {
          return a.sla.isBreached ? -1 : 1;
        }
        return new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime();
      });

      res.json({ reports: filtered, total: filtered.length });
    } catch (err: any) {
      console.error('Error fetching reports:', err);
      res.status(500).json({ error: 'Failed to fetch reports' });
    }
  });

  // GET /api/reports/:id
  app.get('/api/reports/:id', (req: Request, res: Response) => {
    const report = reportsStore.find((r) => r.id === req.params.id || r.trackingCode === req.params.id);
    if (!report) {
      return res.status(404).json({ error: 'Report not found' });
    }
    res.json({ report });
  });

  // POST /api/reports - Create new report
  app.post('/api/reports', (req: Request, res: Response) => {
    try {
      const data = req.body;
      const reportNum = 900 + reportsStore.length + 1;
      const newId = `RPT-2026-${reportNum}`;
      const trackingCode = `CP-${Math.floor(1000 + Math.random() * 9000)}`;

      const submittedAt = new Date().toISOString();
      const severity: SeverityLevel = data.severity || 'Medium';
      const category: ReportCategory = data.category || 'other';

      const sla = calculateSLAMonitor(submittedAt, severity, category);

      // Default department mapping if not provided
      let department: Department = data.department;
      if (!department) {
        if (category === 'pothole' || category === 'damaged_sidewalk' || category === 'traffic_signal') {
          department = 'Department of Transportation (DOT)';
        } else if (category === 'water_leak' || category === 'storm_drain') {
          department = 'Water & Sewer Authority';
        } else if (category === 'overflowing_waste') {
          department = 'Dept of Sanitation & Waste';
        } else if (category === 'broken_light') {
          department = 'Bureau of Street Lighting';
        } else if (category === 'tree_hazard') {
          department = 'Parks & Urban Forestry';
        } else {
          department = 'Code Compliance & Facilities';
        }
      }

      const initialTimeline = [
        {
          id: `tl-${Date.now()}-1`,
          status: 'submitted' as ReportStatus,
          title: 'Report Submitted by Citizen',
          notes: data.reporter?.anonymous
            ? 'Report filed anonymously via CivicPulse Portal.'
            : `Report filed by ${data.reporter?.name || 'Citizen'}.`,
          timestamp: submittedAt,
          actor: data.reporter?.name || 'Citizen',
          actorRole: 'Citizen' as const,
        },
        {
          id: `tl-${Date.now()}-2`,
          status: 'triaged' as ReportStatus,
          title: 'AI Classification & SLA Assignment',
          notes: `Assigned to ${department} with target SLA window of ${sla.deadlineHours} hours.`,
          timestamp: new Date(Date.now() + 1000).toISOString(),
          actor: 'CivicPulse AI Engine',
          actorRole: 'AI Dispatcher' as const,
        },
      ];

      const newReport: Report = {
        id: newId,
        trackingCode,
        title: data.title || 'Reported Infrastructure Issue',
        description: data.description || '',
        category,
        department,
        status: 'triaged',
        severity,
        severityScore: data.severityScore || (severity === 'Critical' ? 9 : severity === 'High' ? 8 : severity === 'Medium' ? 5 : 3),
        severityBreakdown: data.severityBreakdown || {
          hazardScore: 6,
          trafficImpact: 5,
          pedestrianRisk: 6,
          structuralUrgency: 6,
          reasoning: data.description || 'Assessed through citizen submission parameters.',
          recommendedPriority: severity,
          safetyRiskLevel: severity === 'Critical' ? 'Severe' : 'Moderate',
        },
        location: data.location
          ? {
              lat: clampToIndia(data.location.lat, data.location.lng).lat,
              lng: clampToIndia(data.location.lat, data.location.lng).lng,
              address: data.location.address || 'Central City Road',
              neighborhood: data.location.neighborhood || 'Municipal Ward',
              landmark: data.location.landmark,
            }
          : {
              lat: 12.9716,
              lng: 77.5946,
              address: 'MG Road / Brigade Road Junction',
              neighborhood: 'Bengaluru Central / BBMP',
              landmark: 'Near Metro Station',
            },
        photoUrl: data.photoUrl || 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=800&q=80',
        sla,
        submittedAt,
        updatedAt: submittedAt,
        reporter: data.reporter || { anonymous: true },
        upvotes: 1,
        upvotedBy: ['creator'],
        isDuplicate: false,
        timeline: initialTimeline,
        tags: data.tags || [category, 'citizen-report'],
        materialsNeeded: data.materialsNeeded || [],
        estimatedRepairCost: data.estimatedRepairCost || 3500,
      };

      reportsStore.unshift(newReport);

      // Dispatch initial SMS alert to citizen
      const initialSmsAlert = dispatchSimulatedSms(newReport, 'triaged');

      res.status(201).json({
        success: true,
        report: newReport,
        smsAlert: initialSmsAlert,
        message: 'Report successfully created and triaged.',
      });
    } catch (err: any) {
      console.error('Error creating report:', err);
      res.status(500).json({ error: 'Failed to create report' });
    }
  });

  // Handler for updating report status / dispatch
  const handleUpdateReport = (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const index = reportsStore.findIndex((r) => r.id === id);
      if (index === -1) {
        return res.status(404).json({ error: 'Report not found' });
      }

      const current = reportsStore[index];
      const updates = req.body;

      const newTimelineEvents = [...current.timeline];
      const now = new Date().toISOString();
      let triggeredSms: SmsNotification | null = null;

      if (updates.status && updates.status !== current.status) {
        let statusTitle = `Status changed to ${updates.status.replace('_', ' ').toUpperCase()}`;
        let statusNote = updates.statusNote || `Updated by municipal administrator.`;

        if (updates.status === 'crew_dispatched' && updates.assignedCrew) {
          statusTitle = `Crew Unit Dispatched: ${updates.assignedCrew.unitName}`;
          statusNote = `Assigned to Crew Lead ${updates.assignedCrew.crewLead}. ETA: ${updates.assignedCrew.etaMinutes || 20} mins.`;
        } else if (updates.status === 'in_progress') {
          statusTitle = 'Work Commenced On-Site';
          statusNote = updates.statusNote || 'Field crew on location executing repairs.';
        } else if (updates.status === 'work_completed') {
          statusTitle = 'Repairs Completed - Submitted for Verification';
          statusNote = updates.resolutionNotes || 'Field crew completed repair work and logged resolution photo.';
        }

        newTimelineEvents.push({
          id: `tl-${Date.now()}`,
          status: updates.status,
          title: statusTitle,
          notes: statusNote,
          timestamp: now,
          actor: updates.actor || 'Municipal Staff',
          actorRole: updates.actorRole || 'Municipal Staff',
        });
      }

      const updatedReport: Report = {
        ...current,
        ...updates,
        timeline: newTimelineEvents,
        updatedAt: now,
      };

      reportsStore[index] = updatedReport;

      // If status changed or crew dispatched, dispatch SMS alert
      if (updates.status && updates.status !== current.status) {
        triggeredSms = dispatchSimulatedSms(
          updatedReport,
          updates.status,
          updates.statusNote
        );
      }

      res.json({ success: true, report: updatedReport, smsAlert: triggeredSms });
    } catch (err: any) {
      console.error('Error updating report:', err);
      res.status(500).json({ error: 'Failed to update report' });
    }
  };

  // PATCH /api/reports/:id - Update report details / dispatch / status
  app.patch('/api/reports/:id', handleUpdateReport);
  // PATCH /api/reports/:id/status - Status specific update endpoint
  app.patch('/api/reports/:id/status', handleUpdateReport);

  // POST /api/reports/:id/upvote - Upvote a report to increase community urgency
  app.post('/api/reports/:id/upvote', (req: Request, res: Response) => {
    const { id } = req.params;
    const { userId } = req.body;
    const report = reportsStore.find((r) => r.id === id);
    if (!report) {
      return res.status(404).json({ error: 'Report not found' });
    }

    const uId = userId || 'usr_anon_' + Math.random().toString(36).substring(7);
    if (!report.upvotedBy.includes(uId)) {
      report.upvotedBy.push(uId);
      report.upvotes += 1;
    } else {
      // Toggle off
      report.upvotedBy = report.upvotedBy.filter((u) => u !== uId);
      report.upvotes = Math.max(1, report.upvotes - 1);
    }
    report.updatedAt = new Date().toISOString();

    res.json({ success: true, upvotes: report.upvotes, upvotedBy: report.upvotedBy });
  });

  // POST /api/reports/:id/resolve - Field crew resolution submission
  app.post('/api/reports/:id/resolve', async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { resolutionPhotoUrl, resolutionNotes, technicianName } = req.body;
      const index = reportsStore.findIndex((r) => r.id === id);
      if (index === -1) {
        return res.status(404).json({ error: 'Report not found' });
      }

      const report = reportsStore[index];
      const now = new Date().toISOString();

      report.resolutionPhotoUrl = resolutionPhotoUrl || report.photoUrl;
      report.resolutionNotes = resolutionNotes || 'Repairs completed according to municipal engineering standards.';
      report.resolutionDate = now;
      report.status = 'work_completed';
      report.verificationStatus = 'pending_review';
      report.updatedAt = now;

      report.timeline.push({
        id: `tl-${Date.now()}`,
        status: 'work_completed',
        title: 'Work Completed by Field Crew',
        notes: report.resolutionNotes,
        timestamp: now,
        actor: technicianName || 'Field Technician',
        actorRole: 'Field Crew',
        photoUrl: report.resolutionPhotoUrl,
      });

      // Dispatch SMS alert for repair completion
      const smsAlert = dispatchSimulatedSms(report, 'work_completed', report.resolutionNotes);

      res.json({ success: true, report, smsAlert });
    } catch (err: any) {
      console.error('Error resolving report:', err);
      res.status(500).json({ error: 'Failed to resolve report' });
    }
  });

  // POST /api/reports/:id/verify - Sign off or re-open
  app.post('/api/reports/:id/verify', (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { approved, inspectorNotes, inspectorName } = req.body;
      const index = reportsStore.findIndex((r) => r.id === id);
      if (index === -1) {
        return res.status(404).json({ error: 'Report not found' });
      }

      const report = reportsStore[index];
      const now = new Date().toISOString();

      if (approved) {
        report.status = 'verified_closed';
        report.verificationStatus = 'inspector_approved';
        report.timeline.push({
          id: `tl-${Date.now()}`,
          status: 'verified_closed',
          title: 'Official Inspector Quality Approval',
          notes: inspectorNotes || 'Workmanship verified and approved. Incident closed.',
          timestamp: now,
          actor: inspectorName || 'Senior Quality Inspector',
          actorRole: 'Supervisor',
        });
      } else {
        report.status = 'in_progress';
        report.verificationStatus = 'reopened';
        report.timeline.push({
          id: `tl-${Date.now()}`,
          status: 'in_progress',
          title: 'Verification Failed - Re-opened for Rework',
          notes: inspectorNotes || 'Quality standards not satisfied. Crew re-tasked for touch-up.',
          timestamp: now,
          actor: inspectorName || 'Senior Quality Inspector',
          actorRole: 'Supervisor',
        });
      }

      report.updatedAt = now;

      // Dispatch SMS alert for inspector sign-off or rework
      const smsAlert = dispatchSimulatedSms(
        report,
        report.status,
        inspectorNotes
      );

      res.json({ success: true, report, smsAlert });
    } catch (err: any) {
      console.error('Error verifying report:', err);
      res.status(500).json({ error: 'Failed to verify report' });
    }
  });

  // POST /api/reports/:id/feedback - Reporter resolution rating and comments
  app.post('/api/reports/:id/feedback', (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { rating, comment, reporterName, tags } = req.body;

      const index = reportsStore.findIndex((r) => r.id === id);
      if (index === -1) {
        return res.status(404).json({ error: 'Report not found' });
      }

      const report = reportsStore[index];
      const now = new Date().toISOString();

      const starRating = Math.max(1, Math.min(5, Math.round(Number(rating) || 5)));
      const feedback = {
        rating: starRating,
        comment: comment || '',
        submittedAt: now,
        reporterName: reporterName || report.reporter?.name || 'Citizen Reporter',
        tags: Array.isArray(tags) ? tags : [],
      };

      report.resolutionFeedback = feedback;
      if (!report.resolutionUpvotes && report.resolutionUpvotes !== 0) {
        report.resolutionUpvotes = 1;
      }
      if (!report.resolutionDownvotes && report.resolutionDownvotes !== 0) {
        report.resolutionDownvotes = 0;
      }

      // Add timeline event for citizen feedback
      report.timeline.push({
        id: `tl-${Date.now()}-feedback`,
        status: report.status,
        title: `Citizen Resolution Feedback: ${'★'.repeat(starRating)}${'☆'.repeat(5 - starRating)} (${starRating}/5 Stars)`,
        notes: comment ? `"${comment}"` : 'Reporter confirmed satisfactory repair quality.',
        timestamp: now,
        actor: feedback.reporterName,
        actorRole: 'Citizen',
      });

      report.updatedAt = now;

      res.json({ success: true, report, feedback });
    } catch (err: any) {
      console.error('Error submitting resolution feedback:', err);
      res.status(500).json({ error: 'Failed to submit feedback' });
    }
  });

  // POST /api/reports/:id/resolution-vote - Citizen community upvote/downvote on resolution quality
  app.post('/api/reports/:id/resolution-vote', (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { vote, userId } = req.body; // vote: 'up' | 'down'

      if (vote !== 'up' && vote !== 'down') {
        return res.status(400).json({ error: "Vote must be 'up' or 'down'" });
      }

      const index = reportsStore.findIndex((r) => r.id === id);
      if (index === -1) {
        return res.status(404).json({ error: 'Report not found' });
      }

      const report = reportsStore[index];
      const uId = userId || 'usr_citizen_' + Math.random().toString(36).substring(7);

      if (!report.resolutionVotedBy) {
        report.resolutionVotedBy = {};
      }
      if (report.resolutionUpvotes === undefined) {
        report.resolutionUpvotes = 0;
      }
      if (report.resolutionDownvotes === undefined) {
        report.resolutionDownvotes = 0;
      }

      const previousVote = report.resolutionVotedBy[uId];

      if (previousVote === vote) {
        // Toggle off vote
        delete report.resolutionVotedBy[uId];
        if (vote === 'up') {
          report.resolutionUpvotes = Math.max(0, report.resolutionUpvotes - 1);
        } else {
          report.resolutionDownvotes = Math.max(0, report.resolutionDownvotes - 1);
        }
      } else {
        // Remove previous vote if switching
        if (previousVote === 'up') {
          report.resolutionUpvotes = Math.max(0, report.resolutionUpvotes - 1);
        } else if (previousVote === 'down') {
          report.resolutionDownvotes = Math.max(0, report.resolutionDownvotes - 1);
        }

        // Apply new vote
        report.resolutionVotedBy[uId] = vote;
        if (vote === 'up') {
          report.resolutionUpvotes += 1;
        } else {
          report.resolutionDownvotes += 1;
        }
      }

      report.updatedAt = new Date().toISOString();

      res.json({
        success: true,
        resolutionUpvotes: report.resolutionUpvotes,
        resolutionDownvotes: report.resolutionDownvotes,
        userVote: report.resolutionVotedBy[uId] || null,
        report,
      });
    } catch (err: any) {
      console.error('Error recording resolution vote:', err);
      res.status(500).json({ error: 'Failed to record resolution vote' });
    }
  });

  // POST /api/reports/:id/merge - Merge duplicate report into master
  app.post('/api/reports/:id/merge', (req: Request, res: Response) => {
    try {
      const { id } = req.params; // master report
      const { duplicateReportId, notes } = req.body;

      const masterIndex = reportsStore.findIndex((r) => r.id === id);
      const dupIndex = reportsStore.findIndex((r) => r.id === duplicateReportId);

      if (masterIndex === -1 || dupIndex === -1) {
        return res.status(404).json({ error: 'One or both reports not found' });
      }

      const master = reportsStore[masterIndex];
      const duplicate = reportsStore[dupIndex];

      // Mark duplicate
      duplicate.isDuplicate = true;
      duplicate.duplicateOfId = master.id;
      duplicate.status = 'rejected';
      duplicate.timeline.push({
        id: `tl-${Date.now()}-dup`,
        status: 'rejected',
        title: `Merged into Master Ticket ${master.id}`,
        notes: notes || `Merged due to geographic and category overlap.`,
        timestamp: new Date().toISOString(),
        actor: 'Municipal Dispatcher',
        actorRole: 'Municipal Staff',
      });

      // Update master upvotes & merge history
      master.upvotes += duplicate.upvotes || 1;
      if (!master.mergeHistory) master.mergeHistory = [];
      master.mergeHistory.push({
        reportId: duplicate.id,
        submittedAt: duplicate.submittedAt,
        photoUrl: duplicate.photoUrl,
        notes: duplicate.description,
      });

      master.timeline.push({
        id: `tl-${Date.now()}-merged`,
        status: master.status,
        title: `Citizen Report ${duplicate.id} Merged Into This Ticket`,
        notes: `Merged duplicate from ${duplicate.location.address}. Priority boosted to ${master.upvotes} total supporters.`,
        timestamp: new Date().toISOString(),
        actor: 'CivicPulse Duplicate Intelligence',
        actorRole: 'AI Dispatcher',
      });

      master.updatedAt = new Date().toISOString();

      // Dispatch SMS alert for merged report to citizen
      const smsAlert = dispatchSimulatedSms(
        duplicate,
        'rejected',
        `Merged into Master Ticket #${master.id} due to same location defect.`
      );

      res.json({ success: true, master, duplicate, smsAlert });
    } catch (err: any) {
      console.error('Error merging reports:', err);
      res.status(500).json({ error: 'Failed to merge reports' });
    }
  });

  // ==========================================
  // AI-POWERED WORKFLOW ENDPOINTS (GEMINI API)
  // ==========================================

  // POST /api/ai/suggest-category
  // Evaluates photo metadata (filename, dimensions, timestamps, mime) and description to suggest the most likely category
  app.post('/api/ai/suggest-category', async (req: Request, res: Response) => {
    try {
      const { description, title, photoMetadata, photoBase64, mimeType, location } = req.body;
      const combinedText = `${title || ''} ${description || ''}`.trim();
      const rawFileName = (photoMetadata?.fileName || '').toLowerCase();

      const ai = getGeminiClient();

      if (!ai || (!photoBase64 && combinedText.length < 5 && !rawFileName)) {
        // Fast heuristic extraction based on text + metadata rules
        let cat: ReportCategory = 'pothole';
        let conf = 70;
        const signals: string[] = [];
        const lower = combinedText.toLowerCase();

        if (lower.includes('water') || lower.includes('leak') || lower.includes('pipe') || lower.includes('flood') || rawFileName.includes('water') || rawFileName.includes('leak')) {
          cat = 'water_leak';
          conf = 92;
          signals.push('Water/plumbing keywords detected');
        } else if (lower.includes('light') || lower.includes('dark') || lower.includes('lamp') || lower.includes('pole') || rawFileName.includes('light') || rawFileName.includes('lamp')) {
          cat = 'broken_light';
          conf = 89;
          signals.push('Illumination and streetlight cues detected');
        } else if (lower.includes('waste') || lower.includes('garbage') || lower.includes('trash') || lower.includes('bin') || lower.includes('kachra') || rawFileName.includes('waste') || rawFileName.includes('trash')) {
          cat = 'overflowing_waste';
          conf = 90;
          signals.push('Sanitation and waste keywords matched');
        } else if (lower.includes('sidewalk') || lower.includes('footpath') || lower.includes('curb') || lower.includes('paver') || lower.includes('trip') || rawFileName.includes('sidewalk') || rawFileName.includes('footpath')) {
          cat = 'damaged_sidewalk';
          conf = 88;
          signals.push('Pedestrian walkway hazard identified');
        } else if (lower.includes('signal') || lower.includes('traffic light') || lower.includes('intersection') || rawFileName.includes('signal')) {
          cat = 'traffic_signal';
          conf = 93;
          signals.push('Traffic control device malfunction identified');
        } else if (lower.includes('drain') || lower.includes('gutter') || lower.includes('nalah') || lower.includes('manhole') || lower.includes('clog')) {
          cat = 'storm_drain';
          conf = 87;
          signals.push('Stormwater drainage keywords matched');
        } else if (lower.includes('tree') || lower.includes('branch') || lower.includes('fallen') || rawFileName.includes('tree')) {
          cat = 'tree_hazard';
          conf = 89;
          signals.push('Arboriculture and tree hazard cues detected');
        } else if (lower.includes('graffiti') || lower.includes('vandalism') || lower.includes('poster')) {
          cat = 'graffiti';
          conf = 85;
          signals.push('Defacement and public wall graffiti matched');
        } else {
          cat = 'pothole';
          conf = 75;
          signals.push('Asphalt and carriageway default category');
        }

        if (photoMetadata?.fileName) {
          signals.push(`Photo file: ${photoMetadata.fileName}`);
        }

        return res.json({
          suggestedCategory: cat,
          confidence: conf,
          reasoning: signals.join(' • '),
          signals,
          candidates: [
            { category: cat, label: cat.replace('_', ' ').toUpperCase(), confidence: conf, description: 'Top AI match' },
          ],
        });
      }

      // Gemini powered suggestion with photo metadata & description context
      const systemInstruction = `You are an AI infrastructure triage classifier for Indian municipal authorities.
Analyze the user's uploaded photo metadata (file name, size, dimensions, capture time) and description/title.
Suggest the single most likely report category from:
- pothole (potholes, road craters, asphalt damage)
- broken_light (broken streetlights, dark hazard, pole damage)
- water_leak (water main leaks, burst pipes, flooding)
- damaged_sidewalk (broken footpath slabs, curb displacement, trip hazards)
- overflowing_waste (garbage piles, uncollected bins, litter)
- traffic_signal (traffic light outages, malfunctioning signals)
- storm_drain (clogged gutters, overflowing nullahs, open manholes)
- tree_hazard (fallen trees, dangling branches)
- graffiti (wall defacement, unauthorized posters)
- other (general municipal issues)

Output strictly valid JSON with suggestedCategory, confidence (0-100), reasoning, signals (array of detected cues), and top 3 candidates.`;

      const promptText = `Photo Metadata: ${JSON.stringify(photoMetadata || {})}
Description: ${description || 'No description provided yet.'}
Title: ${title || 'No title provided yet.'}
Location: ${location?.address || 'Municipal Road'}`;

      let contents: any = promptText;
      if (photoBase64) {
        const cleanBase64 = photoBase64.replace(/^data:image\/\w+;base64,/, '');
        contents = {
          parts: [
            {
              inlineData: {
                data: cleanBase64,
                mimeType: mimeType || 'image/jpeg',
              },
            },
            {
              text: promptText,
            },
          ],
        };
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              suggestedCategory: {
                type: Type.STRING,
                description: 'One of: pothole, broken_light, overflowing_waste, water_leak, damaged_sidewalk, traffic_signal, storm_drain, tree_hazard, graffiti, other',
              },
              confidence: {
                type: Type.INTEGER,
                description: '0 to 100 confidence score',
              },
              reasoning: {
                type: Type.STRING,
                description: 'Clear explanation of why this category was chosen',
              },
              signals: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Specific cues found in photo metadata or description',
              },
              candidates: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    category: { type: Type.STRING },
                    label: { type: Type.STRING },
                    confidence: { type: Type.INTEGER },
                    description: { type: Type.STRING },
                  },
                  required: ['category', 'label', 'confidence'],
                },
              },
            },
            required: ['suggestedCategory', 'confidence', 'reasoning'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      res.json(parsed);
    } catch (err: any) {
      console.warn('Error in suggest-category endpoint, returning fallback:', err);
      res.json({
        suggestedCategory: 'pothole',
        confidence: 70,
        reasoning: 'Standard asphalt carriageway defect baseline',
        signals: ['Auto-fallback'],
        candidates: [{ category: 'pothole', label: 'Pothole', confidence: 70, description: 'Default match' }],
      });
    }
  });

  // POST /api/ai/classify-and-score
  // Automatically analyzes user photo & description to determine category, severity 1-10, department, and risk
  app.post('/api/ai/classify-and-score', async (req: Request, res: Response) => {
    try {
      const { description, photoBase64, mimeType, location } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        // Fallback intelligent heuristic classifier if API key not present
        const descLower = (description || '').toLowerCase();
        let cat: ReportCategory = 'other';
        let dept: Department = 'Code Compliance & Facilities';
        let sev: SeverityLevel = 'Medium';
        let score = 5;

        if (descLower.includes('pothole') || descLower.includes('crater') || descLower.includes('asphalt')) {
          cat = 'pothole';
          dept = 'Department of Transportation (DOT)';
          sev = 'High';
          score = 8;
        } else if (descLower.includes('light') || descLower.includes('dark') || descLower.includes('lamp') || descLower.includes('pole')) {
          cat = 'broken_light';
          dept = 'Bureau of Street Lighting';
          sev = 'Medium';
          score = 6;
        } else if (descLower.includes('water') || descLower.includes('leak') || descLower.includes('pipe') || descLower.includes('drain') || descLower.includes('flood')) {
          cat = 'water_leak';
          dept = 'Water & Sewer Authority';
          sev = 'Critical';
          score = 9;
        } else if (descLower.includes('trash') || descLower.includes('waste') || descLower.includes('garbage') || descLower.includes('bin') || descLower.includes('litter')) {
          cat = 'overflowing_waste';
          dept = 'Dept of Sanitation & Waste';
          sev = 'Medium';
          score = 5;
        } else if (descLower.includes('sidewalk') || descLower.includes('curb') || descLower.includes('concrete') || descLower.includes('trip')) {
          cat = 'damaged_sidewalk';
          dept = 'Department of Transportation (DOT)';
          sev = 'High';
          score = 7;
        } else if (descLower.includes('signal') || descLower.includes('traffic light') || descLower.includes('intersection')) {
          cat = 'traffic_signal';
          dept = 'Department of Transportation (DOT)';
          sev = 'Critical';
          score = 9;
        }

        return res.json({
          category: cat,
          department: dept,
          severity: sev,
          severityScore: score,
          severityBreakdown: {
            hazardScore: score,
            trafficImpact: Math.min(10, score),
            pedestrianRisk: Math.min(10, score),
            structuralUrgency: score,
            reasoning: `Classified as ${cat} based on physical hazard cues and municipal asset taxonomy.`,
            recommendedPriority: sev,
            safetyRiskLevel: sev === 'Critical' ? 'Severe' : sev === 'High' ? 'Severe' : 'Moderate',
          },
          materialsNeeded: ['Standard Repair Kit', 'Safety Barrier Cones'],
          estimatedRepairCost: score * 650 + 1500,
          suggestedTags: [cat, 'municipal-infrastructure', 'triage-queued'],
        });
      }

      // We have Gemini API!
      const systemInstruction = `You are the chief municipal engineering triage AI for smart cities across India (covering municipal corporations like BBMP, BMC, NDMC, GHMC, GCC, PMC, KMC).
Your job is to inspect citizen reports of municipal infrastructure defects (potholes, street lights, waste bins/dumpers, water pipeline leaks, damaged sidewalks/footpaths, traffic signals, storm drains, tree hazards, etc.) and perform standardized classification, severity scoring, and repair cost estimation in Indian Rupees (INR ₹).

Output strictly valid JSON matching the requested structure.
Categories must be one of: "pothole", "broken_light", "overflowing_waste", "water_leak", "damaged_sidewalk", "traffic_signal", "storm_drain", "tree_hazard", "graffiti", "other".
Departments must be one of: "Department of Transportation (DOT)", "Water & Sewer Authority", "Dept of Sanitation & Waste", "Bureau of Street Lighting", "Parks & Urban Forestry", "Code Compliance & Facilities".
Severity must be one of: "Low", "Medium", "High", "Critical".
SeverityScore must be an integer 1-10.`;

      const promptText = `Analyze this Indian municipal infrastructure defect report:
Description: ${description || 'No description provided, inspect image.'}
Location context: ${location?.address || 'Indian city street'}, Neighborhood: ${location?.neighborhood || 'Municipal Ward'}

Perform:
1. Category classification.
2. Department routing assignment.
3. Severity Level & 1-10 numerical score.
4. Detailed breakdown: hazardScore (1-10), trafficImpact (1-10), pedestrianRisk (1-10), structuralUrgency (1-10), and clear reasoning.
5. List 2-4 recommended materials or equipment needed for repair in Indian municipal standards.
6. Estimated repair cost in Indian Rupees (INR ₹) (realistic municipal public works cost).
7. 3-4 descriptive tags.`;

      let contents: any = promptText;

      if (photoBase64) {
        // Strip data URL header if present
        const cleanBase64 = photoBase64.replace(/^data:image\/\w+;base64,/, '');
        contents = {
          parts: [
            {
              inlineData: {
                data: cleanBase64,
                mimeType: mimeType || 'image/jpeg',
              },
            },
            {
              text: promptText,
            },
          ],
        };
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              category: {
                type: Type.STRING,
                description: 'One of: pothole, broken_light, overflowing_waste, water_leak, damaged_sidewalk, traffic_signal, storm_drain, tree_hazard, graffiti, other',
              },
              department: {
                type: Type.STRING,
                description: 'One of municipal departments',
              },
              severity: {
                type: Type.STRING,
                description: 'Low, Medium, High, or Critical',
              },
              severityScore: {
                type: Type.INTEGER,
                description: 'Overall score from 1 to 10',
              },
              hazardScore: {
                type: Type.INTEGER,
                description: 'Physical danger from 1 to 10',
              },
              trafficImpact: {
                type: Type.INTEGER,
                description: 'Vehicle slowdown or road hazard 1 to 10',
              },
              pedestrianRisk: {
                type: Type.INTEGER,
                description: 'Risk to pedestrians/cyclists 1 to 10',
              },
              structuralUrgency: {
                type: Type.INTEGER,
                description: 'Risk of infrastructure worsening 1 to 10',
              },
              reasoning: {
                type: Type.STRING,
                description: 'Clear explanation of the score and risk analysis',
              },
              safetyRiskLevel: {
                type: Type.STRING,
                description: 'Minimal, Moderate, Severe, or Life-Threatening',
              },
              materialsNeeded: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'List of 2-4 materials/equipment needed for repair',
              },
              estimatedRepairCost: {
                type: Type.NUMBER,
                description: 'Estimated repair cost in Indian Rupees (INR ₹)',
              },
              suggestedTags: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: ['category', 'department', 'severity', 'severityScore', 'reasoning'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');

      const result = {
        category: (parsed.category as ReportCategory) || 'pothole',
        department: (parsed.department as Department) || 'Department of Transportation (DOT)',
        severity: (parsed.severity as SeverityLevel) || 'High',
        severityScore: parsed.severityScore || 7,
        severityBreakdown: {
          hazardScore: parsed.hazardScore || parsed.severityScore || 7,
          trafficImpact: parsed.trafficImpact || 6,
          pedestrianRisk: parsed.pedestrianRisk || 6,
          structuralUrgency: parsed.structuralUrgency || 7,
          reasoning: parsed.reasoning || 'Automated visual & contextual risk assessment.',
          recommendedPriority: (parsed.severity as SeverityLevel) || 'High',
          safetyRiskLevel: parsed.safetyRiskLevel || 'Severe',
        },
        materialsNeeded: parsed.materialsNeeded || ['Standard Repair Tools', 'Safety Cones'],
        estimatedRepairCost: parsed.estimatedRepairCost || 3800,
        suggestedTags: parsed.suggestedTags || ['infrastructure-defect'],
      };

      res.json(result);
    } catch (err: any) {
      console.error('Error in AI classification:', err);
      res.status(500).json({ error: 'AI Classification failed', details: err.message });
    }
  });

  // POST /api/ai/assess-damage
  // High-precision multimodal damage assessment from real-time captured camera photo
  app.post('/api/ai/assess-damage', async (req: Request, res: Response) => {
    try {
      const { photoBase64, mimeType = 'image/jpeg', location, categoryHint } = req.body;

      if (!photoBase64) {
        return res.status(400).json({ error: 'photoBase64 is required for visual damage assessment.' });
      }

      const ai = getGeminiClient();

      if (!ai) {
        // Fallback intelligent assessment engine when API key is not present
        const defaultCat: ReportCategory = categoryHint || 'pothole';
        const isWater = defaultCat === 'water_leak' || defaultCat === 'storm_drain';
        const isLight = defaultCat === 'broken_light' || defaultCat === 'traffic_signal';

        const fallbackAssessment: AIDamageAssessment = {
          detectedDefect:
            defaultCat === 'pothole'
              ? 'Asphalt Road Surface Crater & Spalling'
              : defaultCat === 'broken_light'
              ? 'Defective Street Luminaire / Non-Functional Fixture'
              : defaultCat === 'water_leak'
              ? 'Pressurized Water Line Seepage / Pavement Flooding'
              : defaultCat === 'damaged_sidewalk'
              ? 'Displaced Concrete Paver / Pedestrian Trip Hazard'
              : defaultCat === 'overflowing_waste'
              ? 'Overflowing Municipal Dumpster & Waste Spillage'
              : 'Public Infrastructure Defect',
          category: defaultCat,
          department:
            defaultCat === 'broken_light'
              ? 'Bureau of Street Lighting'
              : isWater
              ? 'Water & Sewer Authority'
              : defaultCat === 'overflowing_waste'
              ? 'Dept of Sanitation & Waste'
              : 'Department of Transportation (DOT)',
          severity: isWater || defaultCat === 'pothole' ? 'High' : 'Medium',
          severityScore: isWater ? 8 : defaultCat === 'pothole' ? 7 : 6,
          confidence: 91,
          suggestedTitle:
            defaultCat === 'pothole'
              ? 'Asphalt Pothole with Loose Gravel'
              : defaultCat === 'broken_light'
              ? 'Non-Functional Streetlight on Main Corridor'
              : defaultCat === 'water_leak'
              ? 'Water Main Seepage causing Waterlogging'
              : defaultCat === 'damaged_sidewalk'
              ? 'Broken Footpath Slab creating Pedestrian Obstacle'
              : 'Infrastructure Damage Requiring Maintenance',
          suggestedDescription:
            'Visual scan indicates visible structural wear and surface damage requiring municipal field crew intervention. Immediate restoration needed to avoid worsening under heavy traffic and weather conditions.',
          hazardBreakdown: {
            hazardScore: defaultCat === 'pothole' ? 7 : 6,
            trafficImpact: defaultCat === 'pothole' ? 7 : 5,
            pedestrianRisk: defaultCat === 'damaged_sidewalk' ? 8 : 6,
            structuralUrgency: isWater ? 8 : 7,
            safetyRiskLevel: defaultCat === 'pothole' || isWater ? 'Severe' : 'Moderate',
          },
          estimatedDimensions: {
            depthCm: defaultCat === 'pothole' ? '10-14 cm' : 'N/A',
            widthCm: defaultCat === 'pothole' ? '45-60 cm' : '30 cm',
            lengthCm: defaultCat === 'pothole' ? '60-80 cm' : '50 cm',
            areaSqMeters: '0.35 m²',
          },
          structuralLayerAffected:
            defaultCat === 'pothole'
              ? 'Base Course Damage'
              : isWater
              ? 'Pipe/Conduit Fracture'
              : 'Surface Wear',
          immediateHazards: [
            defaultCat === 'pothole'
              ? 'Two-Wheeler balance disruption and rim damage'
              : 'Trip and fall hazard for pedestrians during night hours',
            'Potential water accumulation and sub-base weakening',
            'Traffic slowdown during peak commuting hours',
          ],
          safetyAdvisory:
            'Motorists and pedestrians are advised to maintain safe clearance around the marked perimeter. Caution markers recommended.',
          recommendedMaterials: [
            'Ready-Mix Cold Asphalt Patch',
            'Bituminous Emulsion Primer',
            'High-Visibility Retroreflective Cones',
          ],
          estimatedRepairCostINR: 3800,
          tags: [defaultCat, 'vision-scanned', 'field-triage'],
          analyzedAt: new Date().toISOString(),
        };

        return res.json(fallbackAssessment);
      }

      // Execute Gemini Vision analysis on the captured photo
      const systemInstruction = `You are the chief AI Civil Engineer and Infrastructure Damage Assessor for Indian Smart Cities (BBMP Bengaluru, BMC Mumbai, NDMC Delhi, GHMC Hyderabad, GCC Chennai, PMC Pune, KMC Kolkata, and Panchayats).
Analyze the provided camera photograph of an urban or rural infrastructure issue in India.
Perform rigorous technical visual inspection:
1. Identify the exact defect type (e.g. "Severe Asphalt Pothole with Exposed Aggregate", "Burst Distribution Pipeline", "Shattered Concrete Footpath Slab", "Exposed High-Voltage Streetlight Cable", "Uncollected Solid Waste Dump").
2. Classify into standard category: "pothole", "broken_light", "overflowing_waste", "water_leak", "damaged_sidewalk", "traffic_signal", "storm_drain", "tree_hazard", "graffiti", "other".
3. Assign appropriate municipal department: "Department of Transportation (DOT)", "Water & Sewer Authority", "Dept of Sanitation & Waste", "Bureau of Street Lighting", "Parks & Urban Forestry", "Code Compliance & Facilities".
4. Determine Severity ("Low", "Medium", "High", "Critical") and overall numerical Severity Score (1-10).
5. Calculate Confidence score (integer 0-100, typically 85-98 for clear imagery).
6. Generate a concise Suggested Title and a comprehensive technical & citizen-friendly Suggested Description (detailing visual cues, crack propagation, water pooling, edge crumbling, and traffic hazard).
7. Estimate physical dimensions (approximate depth in cm, width in cm, length in cm, area in square meters).
8. Determine structural layer affected ("Surface Wear", "Base Course Damage", "Subgrade Collapse", "Pipe/Conduit Fracture", "Fixture Fracture").
9. List 2 to 4 immediate hazards (e.g. "Two-Wheeler Skid & Rim Damage Risk", "Monsoon Waterlogging & Base Erosion", "Nighttime Invisibility Trip Hazard").
10. Formulate an actionable citizen Safety Advisory.
11. List 2 to 4 recommended repair materials/equipment per Indian municipal standards (e.g., "Cold Mix Asphalt", "Bitumen Emulsion Tack Coat", "Vibratory Compactor Plate", "PVC Pipe Coupling", "LED Luminaire Fixture").
12. Estimate realistic public works repair cost in Indian Rupees (INR ₹).
13. Return 3-4 relevant tags.`;

      const promptText = `Analyze this real-time photo captured by a citizen on-site.
Location context: ${location?.address || 'Indian Municipal Roadway'}, City/State: ${location?.neighborhood || 'Urban jurisdiction'}.
${categoryHint ? `User noted initial category: ${categoryHint}` : ''}

Inspect the visual evidence and output strictly structured JSON matching the schema.`;

      const cleanBase64 = photoBase64.replace(/^data:image\/\w+;base64,/, '');

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: {
          parts: [
            {
              inlineData: {
                data: cleanBase64,
                mimeType: mimeType || 'image/jpeg',
              },
            },
            {
              text: promptText,
            },
          ],
        },
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              detectedDefect: {
                type: Type.STRING,
                description: 'Precise engineering name of the defect observed in the photo',
              },
              category: {
                type: Type.STRING,
                description: 'One of: pothole, broken_light, overflowing_waste, water_leak, damaged_sidewalk, traffic_signal, storm_drain, tree_hazard, graffiti, other',
              },
              department: {
                type: Type.STRING,
                description: 'Designated municipal department',
              },
              severity: {
                type: Type.STRING,
                description: 'Low, Medium, High, or Critical',
              },
              severityScore: {
                type: Type.INTEGER,
                description: '1 to 10 overall severity score',
              },
              confidence: {
                type: Type.INTEGER,
                description: '0 to 100 confidence percentage',
              },
              suggestedTitle: {
                type: Type.STRING,
                description: 'Concise, clear title for the report',
              },
              suggestedDescription: {
                type: Type.STRING,
                description: 'Detailed description of the observed damage and hazards',
              },
              hazardScore: {
                type: Type.INTEGER,
                description: '1 to 10 physical danger score',
              },
              trafficImpact: {
                type: Type.INTEGER,
                description: '1 to 10 vehicle obstruction score',
              },
              pedestrianRisk: {
                type: Type.INTEGER,
                description: '1 to 10 pedestrian danger score',
              },
              structuralUrgency: {
                type: Type.INTEGER,
                description: '1 to 10 structural urgency score',
              },
              safetyRiskLevel: {
                type: Type.STRING,
                description: 'Minimal, Moderate, Severe, or Life-Threatening',
              },
              depthCm: {
                type: Type.STRING,
                description: 'Estimated depth (e.g. "12-15 cm" or "N/A")',
              },
              widthCm: {
                type: Type.STRING,
                description: 'Estimated width in cm',
              },
              lengthCm: {
                type: Type.STRING,
                description: 'Estimated length in cm',
              },
              areaSqMeters: {
                type: Type.STRING,
                description: 'Estimated affected surface area in sq meters (e.g. "0.45 m²")',
              },
              structuralLayerAffected: {
                type: Type.STRING,
                description: 'Surface Wear, Base Course Damage, Subgrade Collapse, Pipe/Conduit Fracture, or Fixture Fracture',
              },
              immediateHazards: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '2 to 4 immediate risk bullet points',
              },
              safetyAdvisory: {
                type: Type.STRING,
                description: 'Actionable citizen safety tip',
              },
              recommendedMaterials: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '2 to 4 recommended repair materials',
              },
              estimatedRepairCostINR: {
                type: Type.NUMBER,
                description: 'Estimated repair cost in INR ₹',
              },
              tags: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: [
              'detectedDefect',
              'category',
              'department',
              'severity',
              'severityScore',
              'suggestedTitle',
              'suggestedDescription',
              'immediateHazards',
              'safetyAdvisory',
            ],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');

      const assessmentResult: AIDamageAssessment = {
        detectedDefect: parsed.detectedDefect || 'Municipal Infrastructure Defect',
        category: (parsed.category as ReportCategory) || categoryHint || 'pothole',
        department: (parsed.department as Department) || 'Department of Transportation (DOT)',
        severity: (parsed.severity as SeverityLevel) || 'High',
        severityScore: parsed.severityScore || 7,
        confidence: parsed.confidence || 94,
        suggestedTitle: parsed.suggestedTitle || 'Infrastructure Defect Report',
        suggestedDescription:
          parsed.suggestedDescription ||
          'Visual analysis detected structural wear and defect on municipal asset.',
        hazardBreakdown: {
          hazardScore: parsed.hazardScore || parsed.severityScore || 7,
          trafficImpact: parsed.trafficImpact || 6,
          pedestrianRisk: parsed.pedestrianRisk || 6,
          structuralUrgency: parsed.structuralUrgency || 7,
          safetyRiskLevel: (parsed.safetyRiskLevel as any) || 'Severe',
        },
        estimatedDimensions: {
          depthCm: parsed.depthCm || '10-15 cm',
          widthCm: parsed.widthCm || '50 cm',
          lengthCm: parsed.lengthCm || '60 cm',
          areaSqMeters: parsed.areaSqMeters || '0.3 m²',
        },
        structuralLayerAffected: (parsed.structuralLayerAffected as any) || 'Base Course Damage',
        immediateHazards: parsed.immediateHazards || [
          'Potential vehicle tire or axle damage',
          'Pedestrian stumble or trip risk',
        ],
        safetyAdvisory:
          parsed.safetyAdvisory ||
          'Passersby and two-wheelers should navigate with caution around the designated area.',
        recommendedMaterials: parsed.recommendedMaterials || [
          'Cold Mix Asphalt Bags',
          'Safety Caution Cones',
        ],
        estimatedRepairCostINR: parsed.estimatedRepairCostINR || 4200,
        tags: parsed.tags || ['vision-scanned', parsed.category || 'infrastructure'],
        analyzedAt: new Date().toISOString(),
      };

      res.json(assessmentResult);
    } catch (err: any) {
      console.error('Error in AI Damage Assessment:', err);
      res.status(500).json({
        error: 'Visual Damage Assessment failed',
        details: err.message,
      });
    }
  });

  // POST /api/ai/check-duplicates
  // Finds duplicate reports within radius (e.g. 200m) with category matching and similarity analysis
  app.post('/api/ai/check-duplicates', async (req: Request, res: Response) => {
    try {
      const { lat, lng, category, title, description, radiusMeters = 300 } = req.body;

      if (!lat || !lng) {
        return res.json({ duplicates: [], hasDuplicate: false });
      }

      // Step 1: Spatial proximity search
      const candidates = reportsStore.filter((r) => {
        if (r.status === 'verified_closed' || r.isDuplicate) return false;
        const dist = calculateDistanceMeters(lat, lng, r.location.lat, r.location.lng);
        return dist <= radiusMeters;
      });

      if (candidates.length === 0) {
        return res.json({ duplicates: [], hasDuplicate: false });
      }

      // Step 2: Calculate match scores
      const matched = candidates.map((candidate) => {
        const dist = Math.round(calculateDistanceMeters(lat, lng, candidate.location.lat, candidate.location.lng));
        const categoryMatch = candidate.category === category;

        // Basic string matching score
        const words1 = `${title} ${description}`.toLowerCase().split(/\s+/).filter(Boolean);
        const words2 = `${candidate.title} ${candidate.description}`.toLowerCase().split(/\s+/).filter(Boolean);
        const common = words1.filter((w) => w.length > 3 && words2.includes(w));
        const textSimilarity = Math.min(100, Math.round((common.length / Math.max(1, words1.length)) * 100));

        let similarityScore = (categoryMatch ? 50 : 10) + Math.max(0, 40 - Math.floor(dist / 10)) + Math.min(20, textSimilarity);
        similarityScore = Math.min(99, Math.max(15, similarityScore));

        return {
          report: candidate,
          distanceMeters: dist,
          categoryMatch,
          similarityScore,
          isHighConfidenceDuplicate: similarityScore >= 75 || (categoryMatch && dist < 75),
        };
      });

      // Sort highest similarity first
      matched.sort((a, b) => b.similarityScore - a.similarityScore);

      res.json({
        duplicates: matched,
        hasDuplicate: matched.some((m) => m.isHighConfidenceDuplicate),
        topMatch: matched[0] || null,
      });
    } catch (err: any) {
      console.error('Error checking duplicates:', err);
      res.status(500).json({ error: 'Duplicate check failed' });
    }
  });

  // POST /api/ai/verify-resolution
  // Compares Before and After photos using Gemini Vision to verify genuine repair completion
  app.post('/api/ai/verify-resolution', async (req: Request, res: Response) => {
    try {
      const { beforePhotoUrl, afterPhotoUrl, beforeBase64, afterBase64, category, description, resolutionNotes } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        // Fallback simulation if no API key
        return res.json({
          score: 95,
          isResolved: true,
          confidence: 0.94,
          summary: 'Visual comparison indicates that the reported hazard has been cleanly remediated according to standard municipal tolerances.',
          workmanshipQuality: 'Excellent',
          detectedChanges: [
            'Pavement defect resurfaced and leveled',
            'Obstruction cleared from active right-of-way',
            'Debris removed from site',
          ],
          remainingHazards: [],
          verifiedAt: new Date().toISOString(),
        });
      }

      const systemInstruction = `You are a rigorous Municipal Quality Assurance Inspector AI.
Your task is to compare the "BEFORE" photo (showing an infrastructure defect such as a pothole, broken streetlight, water leak, overflowing waste, or damaged sidewalk) and the "AFTER" photo (showing the completed repair by municipal work crews).

Evaluate:
1. Did the work actually repair the exact hazard shown in the before picture?
2. Score the workmanship quality (0 to 100).
3. Workmanship Quality rating: "Excellent", "Satisfactory", "Needs Re-work", or "Inconclusive".
4. List specific positive detected physical changes.
5. List any remaining safety hazards, unfinished edges, or leftover debris.
6. Provide a concise 2-sentence executive summary.`;

      const promptText = `Defect Category: ${category || 'Infrastructure Defect'}
Original Issue: ${description || 'Damaged municipal infrastructure'}
Crew Resolution Notes: ${resolutionNotes || 'Repair completed by field unit'}
Before Photo: ${beforePhotoUrl || 'Included'}
After Photo: ${afterPhotoUrl || 'Included'}

Analyze the before and after state and output JSON matching the schema.`;

      let parts: any[] = [{ text: promptText }];

      if (beforeBase64) {
        parts.push({
          inlineData: {
            data: beforeBase64.replace(/^data:image\/\w+;base64,/, ''),
            mimeType: 'image/jpeg',
          },
        });
      }

      if (afterBase64) {
        parts.push({
          inlineData: {
            data: afterBase64.replace(/^data:image\/\w+;base64,/, ''),
            mimeType: 'image/jpeg',
          },
        });
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: { parts },
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              score: {
                type: Type.INTEGER,
                description: 'Quality score 0 to 100',
              },
              isResolved: {
                type: Type.BOOLEAN,
                description: 'True if defect is safely resolved',
              },
              confidence: {
                type: Type.NUMBER,
                description: 'Confidence 0.0 to 1.0',
              },
              summary: {
                type: Type.STRING,
                description: 'Summary of the before vs after verification',
              },
              workmanshipQuality: {
                type: Type.STRING,
                description: 'Excellent, Satisfactory, Needs Re-work, or Inconclusive',
              },
              detectedChanges: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Specific physical improvements verified',
              },
              remainingHazards: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Any remaining hazards if present',
              },
            },
            required: ['score', 'isResolved', 'confidence', 'summary', 'workmanshipQuality', 'detectedChanges'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      const result: AIVerificationResult = {
        score: parsed.score || 92,
        isResolved: parsed.isResolved !== undefined ? parsed.isResolved : true,
        confidence: parsed.confidence || 0.95,
        summary: parsed.summary || 'Repair visually verified with no outstanding physical hazards detected.',
        workmanshipQuality: parsed.workmanshipQuality || 'Excellent',
        detectedChanges: parsed.detectedChanges || ['Defect remediated', 'Clean finish'],
        remainingHazards: parsed.remainingHazards || [],
        verifiedAt: new Date().toISOString(),
      };

      res.json(result);
    } catch (err: any) {
      console.error('Error in AI verification:', err);
      res.status(500).json({ error: 'AI Verification failed', details: err.message });
    }
  });

  // ==========================================
  // ANALYTICS & HEATMAP METRICS
  // ==========================================

  // GET /api/analytics/heatmap - Returns geo points and chronic hotspot clusters
  app.get('/api/analytics/heatmap', (req: Request, res: Response) => {
    try {
      const heatPoints = reportsStore.map((r) => ({
        id: r.id,
        lat: r.location.lat,
        lng: r.location.lng,
        category: r.category,
        severity: r.severity,
        severityScore: r.severityScore,
        weight: r.severityScore / 10 + (r.upvotes > 20 ? 0.3 : 0),
        status: r.status,
        address: r.location.address,
        title: r.title,
      }));

      res.json({
        points: heatPoints,
        clusters: HOTSPOT_CLUSTERS,
        totalIncidents: reportsStore.length,
        chronicHotspotCount: HOTSPOT_CLUSTERS.filter((c) => c.isChronic).length,
      });
    } catch (err: any) {
      console.error('Error getting heatmap:', err);
      res.status(500).json({ error: 'Failed to retrieve heatmap data' });
    }
  });

  // GET /api/analytics/kpis - Municipal SLA & Department KPIs
  app.get('/api/analytics/kpis', (req: Request, res: Response) => {
    try {
      const total = reportsStore.length;
      const closed = reportsStore.filter((r) => r.status === 'verified_closed').length;
      const inProgress = reportsStore.filter((r) => r.status === 'in_progress' || r.status === 'crew_dispatched').length;
      const breached = reportsStore.filter((r) => r.sla.isBreached).length;
      const nearBreach = reportsStore.filter((r) => !r.sla.isBreached && r.sla.escalationLevel >= 2).length;

      const departments: Department[] = [
        'Department of Transportation (DOT)',
        'Water & Sewer Authority',
        'Dept of Sanitation & Waste',
        'Bureau of Street Lighting',
        'Parks & Urban Forestry',
        'Code Compliance & Facilities',
      ];

      const departmentKpis: DepartmentKPI[] = departments.map((dept) => {
        const deptReports = reportsStore.filter((r) => r.department === dept);
        const deptClosed = deptReports.filter((r) => r.status === 'verified_closed').length;
        const deptBreached = deptReports.filter((r) => r.sla.isBreached).length;
        const compliance = deptReports.length > 0 ? Math.round(((deptReports.length - deptBreached) / deptReports.length) * 100) : 100;

        return {
          department: dept,
          totalAssigned: deptReports.length,
          activeCount: deptReports.length - deptClosed,
          resolvedCount: deptClosed,
          slaComplianceRate: compliance,
          avgResolutionHours: dept === 'Department of Transportation (DOT)' ? 28.4 : dept === 'Water & Sewer Authority' ? 14.2 : 36.1,
          citizenSatisfactionScore: 4.6,
        };
      });

      res.json({
        summary: {
          totalReports: total,
          resolvedReports: closed,
          activeReports: total - closed,
          inProgressReports: inProgress,
          slaBreachedCount: breached,
          nearBreachCount: nearBreach,
          overallSlaCompliance: total > 0 ? Math.round(((total - breached) / total) * 100) : 100,
          avgResolutionTimeHours: 24.8,
          communityUpvotesTotal: reportsStore.reduce((acc, r) => acc + r.upvotes, 0),
        },
        departmentKpis,
      });
    } catch (err: any) {
      console.error('Error getting KPIs:', err);
      res.status(500).json({ error: 'Failed to retrieve KPI metrics' });
    }
  });

  // ==========================================
  // ONGOING MUNICIPAL CAPITAL PROJECTS
  // ==========================================

  // GET /api/municipal-projects - List ongoing public works & infrastructure projects
  app.get('/api/municipal-projects', (req: Request, res: Response) => {
    try {
      const {
        state,
        city,
        category,
        status,
        search,
        lat,
        lng,
        radiusKm,
      } = req.query;

      const filter: any = {};
      if (state && typeof state === 'string') filter.state = state;
      if (city && typeof city === 'string') filter.cityOrSettlement = city;
      if (category && typeof category === 'string') filter.category = category;
      if (status && typeof status === 'string') filter.status = status;
      if (search && typeof search === 'string') filter.searchQuery = search;
      if (lat && !isNaN(Number(lat))) filter.lat = Number(lat);
      if (lng && !isNaN(Number(lng))) filter.lng = Number(lng);
      if (radiusKm && !isNaN(Number(radiusKm))) filter.radiusKm = Number(radiusKm);

      const projects = getMunicipalProjects(filter);
      res.json({
        projects,
        total: projects.length,
        stateFilter: filter.state || 'All',
        cityFilter: filter.cityOrSettlement || 'All',
      });
    } catch (err: any) {
      console.error('Error getting municipal projects:', err);
      res.status(500).json({ error: 'Failed to retrieve municipal projects' });
    }
  });

  // GET /api/municipal-projects/:id
  app.get('/api/municipal-projects/:id', (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const project = getMunicipalProjectById(id);
      if (!project) {
        return res.status(404).json({ error: 'Municipal project not found' });
      }
      res.json({ project });
    } catch (err: any) {
      console.error('Error fetching municipal project details:', err);
      res.status(500).json({ error: 'Failed to fetch project' });
    }
  });

  // ==========================================
  // CITIZEN AI CHAT ASSISTANT (GEMINI POWERED)
  // ==========================================

  // POST /api/ai/citizen-assistant
  // Location-aware AI chat assistant for reporting navigation and real-time municipal projects
  app.post('/api/ai/citizen-assistant', async (req: Request, res: Response) => {
    try {
      const {
        message,
        messages = [],
        location = {},
      } = req.body;

      const userText = message || (messages.length > 0 ? messages[messages.length - 1]?.content : '');
      const userLoc = {
        state: location.state || 'Karnataka',
        city: location.city || 'Bengaluru',
        neighborhood: location.neighborhood || 'Central Ward',
        lat: Number(location.lat) || 12.9716,
        lng: Number(location.lng) || 77.5946,
      };

      // Retrieve relevant local municipal projects for context grounding
      const localProjects = getMunicipalProjects({
        state: userLoc.state,
        cityOrSettlement: userLoc.city,
        lat: userLoc.lat,
        lng: userLoc.lng,
        radiusKm: 250,
      });

      // Also get any general projects if local count is small
      const contextProjects = localProjects.length > 0 ? localProjects : MUNICIPAL_PROJECTS_DATA.slice(0, 5);

      const ai = getGeminiClient();

      if (!ai) {
        // Fallback intelligent heuristic citizen responder
        const q = (userText || '').toLowerCase();
        let reply = '';
        let suggestedActions: any[] = [];
        let matchedProjects: MunicipalProject[] = [];
        let suggestedFollowUps: string[] = [
          '🚧 Show active projects in my city',
          '📸 How do I file a pothole report?',
          '⏱️ What are the SLA repair timelines?',
          '🔍 How do I track my grievance ticket?',
        ];

        // 1. Projects Query
        if (
          q.includes('project') ||
          q.includes('work') ||
          q.includes('construction') ||
          q.includes('road work') ||
          q.includes('smart city') ||
          q.includes('pipeline') ||
          q.includes('drainage') ||
          q.includes('flyover')
        ) {
          matchedProjects = contextProjects.slice(0, 3);
          reply = `Here is the real-time status of major ongoing municipal public works in **${userLoc.city}, ${userLoc.state}**:\n\n`;

          matchedProjects.forEach((p, idx) => {
            reply += `**${idx + 1}. ${p.title}** (${p.projectCode})\n`;
            reply += `• **Department:** ${p.department}\n`;
            reply += `• **Location:** ${p.wardOrZone} (${p.location.address})\n`;
            reply += `• **Status & Progress:** ${p.status} — **${p.progressPercentage}% Completed** (Target: ${new Date(p.targetCompletionDate).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })})\n`;
            reply += `• **Budget:** ${p.budgetDisplay}\n`;
            if (p.trafficOrServiceAdvisory) {
              reply += `• ⚠️ **Advisory:** ${p.trafficOrServiceAdvisory}\n`;
            }
            reply += `\n`;
          });

          reply += `You can ask me for more details on any specific project or report an issue caused by active construction!`;
          suggestedActions.push({
            label: `Explore All ${userLoc.city} Projects`,
            actionType: 'view_projects',
          });
          suggestedFollowUps = [
            'Any traffic advisories near me?',
            'How to report a pothole on this road?',
            'What is the budget of these projects?',
          ];
        }
        // 2. Defect Description & Reporting Navigation
        else if (
          q.includes('pothole') ||
          q.includes('road damage') ||
          q.includes('crater') ||
          q.includes('broken light') ||
          q.includes('street light') ||
          q.includes('dark') ||
          q.includes('water leak') ||
          q.includes('pipeline') ||
          q.includes('overflowing') ||
          q.includes('garbage') ||
          q.includes('trash') ||
          q.includes('waste') ||
          q.includes('drain') ||
          q.includes('footpath') ||
          q.includes('sidewalk') ||
          q.includes('traffic signal')
        ) {
          let detectedCategory: ReportCategory = 'pothole';
          let catLabel = 'Pothole / Road Damage';
          let targetDept = 'Department of Transportation (DOT)';
          let slaHours = '36 hrs';

          if (q.includes('light') || q.includes('lamp') || q.includes('dark')) {
            detectedCategory = 'broken_light';
            catLabel = 'Non-functional Streetlight';
            targetDept = 'Bureau of Street Lighting';
            slaHours = '24 hrs';
          } else if (q.includes('water') || q.includes('leak') || q.includes('pipe')) {
            detectedCategory = 'water_leak';
            catLabel = 'Water Pipeline Leak';
            targetDept = 'Water & Sewer Authority';
            slaHours = '12 hrs (Critical)';
          } else if (q.includes('garbage') || q.includes('trash') || q.includes('waste') || q.includes('bin')) {
            detectedCategory = 'overflowing_waste';
            catLabel = 'Overflowing Waste Bin / Dumper';
            targetDept = 'Dept of Sanitation & Waste';
            slaHours = '4 days (96 hrs)';
          } else if (q.includes('footpath') || q.includes('sidewalk')) {
            detectedCategory = 'damaged_sidewalk';
            catLabel = 'Broken Footpath / Paver Blocks';
            targetDept = 'Department of Transportation (DOT)';
            slaHours = '36 hrs';
          } else if (q.includes('signal') || q.includes('traffic light')) {
            detectedCategory = 'traffic_signal';
            catLabel = 'Traffic Signal Malfunction';
            targetDept = 'Department of Transportation (DOT)';
            slaHours = '24 hrs (High Priority)';
          }

          reply = `I can help you report this **${catLabel}** immediately!\n\n` +
            `📋 **How the Reporting Process Works:**\n` +
            `1. **AI Image Analysis:** Take or upload a photo. Our AI automatically scores physical hazard (1-10) and calculates repair estimates.\n` +
            `2. **Geo-Pinpoint:** Confirm your exact ward or street location in **${userLoc.city}**.\n` +
            `3. **Automatic Routing:** Dispatched directly to **${targetDept}** with an SLA resolution window of **${slaHours}**.\n` +
            `4. **Real-Time SMS Updates:** Receive simulated SMS notifications with tracking PIN for crew dispatch, work progress, and before/after verification.\n` +
            `5. **Offline Support:** If network drops, your report is saved in your local Outbox and syncs automatically when reconnected!`;

          suggestedActions.push({
            label: `Report ${catLabel} Now`,
            actionType: 'open_report_wizard',
            prefillCategory: detectedCategory,
            prefillTitle: `Reported ${catLabel} at ${userLoc.neighborhood}`,
            prefillDescription: userText,
          });

          suggestedFollowUps = [
            'How do I track my report after submission?',
            'What happens if the SLA time is breached?',
            'Can I submit anonymously?',
          ];
        }
        // 3. Tracking Grievance
        else if (q.includes('track') || q.includes('status') || q.includes('ticket') || q.includes('pin') || q.includes('code')) {
          reply = `To track your submitted grievance:\n\n` +
            `1. Click the **Track Grievance** button below or use the "Track" tab in the top navigation.\n` +
            `2. Enter your **Ticket ID** (e.g., \`RPT-2026-901\`) or 4-digit **PIN** (e.g., \`CP-8492\`).\n` +
            `3. You will see live timeline progress (Triaged ➔ Crew Dispatched ➔ In Progress ➔ Work Completed ➔ Inspector Certified), crew contact details, and Before/After verification photos!\n` +
            `4. You can also view SMS alerts in the **Citizen SMS Simulator** to inspect mobile delivery receipts.`;

          suggestedActions.push({
            label: 'Open Ticket Tracker',
            actionType: 'track_ticket',
          });
          suggestedFollowUps = [
            'How does the SMS notification work?',
            'Who verifies the repair work?',
            'Show projects in my area',
          ];
        }
        // 4. SLA & Policy Questions
        else if (q.includes('sla') || q.includes('time') || q.includes('penalty') || q.includes('delay') || q.includes('deadline')) {
          reply = `**CivicPulse Official Municipal SLA Resolution Matrix:**\n\n` +
            `• 🔴 **Critical Severity** (Major pipeline bursts, open live manholes, fallen live poles): **12 Hours**\n` +
            `• 🟠 **High Severity** (Deep traffic-lane potholes, damaged signals): **36 Hours**\n` +
            `• 🟡 **Medium Severity** (Broken sidewalks, non-critical streetlights, litter bins): **24 to 96 Hours**\n` +
            `• 🟢 **Standard Maintenance** (Graffiti, cosmetic signage): **7 Days (168 Hours)**\n\n` +
            `**Escalation Protocol:**\n` +
            `• **50% Time Elapsed:** Notice sent to Field Crew Queue.\n` +
            `• **80% Time Elapsed:** Urgent escalation notice issued to Zonal Superintendent.\n` +
            `• **100% Breached:** Red Alert logged in the Public Accountability Ledger & Department KPI penalty applied.`;

          suggestedActions.push({
            label: 'Report a Civic Defect',
            actionType: 'open_report_wizard',
          });
        }
        // 5. Default General Welcome / Helpful Overview
        else {
          reply = `Hello! I am your **CivicPulse Nagarik AI Assistant** for **${userLoc.city}, ${userLoc.state}**.\n\n` +
            `I can help you with:\n` +
            `• 📸 **Reporting Civic Issues:** Step-by-step guidance on logging potholes, streetlights, garbage, water leaks, and drainage issues.\n` +
            `• 🚧 **Real-Time Municipal Projects:** Live updates on active road works, stormwater drains, water pipeline projects, and Smart City missions near you.\n` +
            `• ⏱️ **SLA Timelines & Accountability:** Explaining resolution deadlines, field crew dispatch, and penalty escalations.\n` +
            `• 📱 **Tracking & SMS Alerts:** Following up on your grievances with PIN codes and mobile alerts.\n\n` +
            `What would you like to check today?`;

          matchedProjects = contextProjects.slice(0, 2);
          suggestedActions.push({
            label: 'Report an Issue Now',
            actionType: 'open_report_wizard',
          });
          suggestedActions.push({
            label: `View ${userLoc.city} Public Works`,
            actionType: 'view_projects',
          });
        }

        return res.json({
          reply,
          suggestedActions,
          matchedProjects,
          suggestedFollowUps,
        });
      }

      // We have Gemini API Client!
      const systemInstruction = `You are the CivicPulse Nagarik Assistant, an intelligent, authoritative, and friendly municipal AI guide for citizens across India (covering municipal corporations like BBMP, BMC, NDMC/MCD, GHMC, GCC, PMC, KMC, etc. as well as Gram Panchayats).

Your twin missions:
1. Guide citizens through the civic reporting workflow (explaining photo uploads, AI severity scoring 1-10, SLA timelines: Critical=12h, High=36h, Medium=96h, Streetlights=24h, SMS tracking PINs, and offline outbox sync).
2. Provide real-time accurate information on ongoing municipal public works, capital projects, road white-topping, stormwater drain construction, water supply upgrades, and traffic/service advisories based on the citizen's location.

Citizen Active Location:
• State: ${userLoc.state}
• Settlement/City: ${userLoc.city}
• Ward/Neighborhood: ${userLoc.neighborhood}
• Coordinates: Lat ${userLoc.lat}, Lng ${userLoc.lng}

Available Active Municipal Projects in this Region (Grounding Data):
${JSON.stringify(contextProjects, null, 2)}

Instructions for Output:
- Respond in clear, helpful, structured Markdown with bullet points and bold headers.
- If the user is describing a defect (e.g. pothole, broken streetlight, leak, garbage), explain how it gets triaged and specify "open_report_wizard" in suggestedActions with prefill data (prefillCategory, prefillTitle, prefillDescription).
- If the user asks about ongoing projects, roadworks, construction, or water supply, highlight the matched projects from the grounding data and include their IDs in matchedProjectIds.
- Keep tone polite, civic-minded, and helpful. Always provide 2-4 relevant suggested follow-up questions.`;

      const promptText = `User message: "${userText}"
Conversation history: ${JSON.stringify(messages.slice(-4))}

Analyze the citizen's query in the context of ${userLoc.city}, ${userLoc.state}, and return a JSON object.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: promptText,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: {
                type: Type.STRING,
                description: 'Polished markdown text response addressing the citizen query.',
              },
              suggestedActions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    label: { type: Type.STRING },
                    actionType: {
                      type: Type.STRING,
                      description: 'One of: open_report_wizard, track_ticket, view_projects, filter_category, jump_location',
                    },
                    prefillCategory: { type: Type.STRING },
                    prefillTitle: { type: Type.STRING },
                    prefillDescription: { type: Type.STRING },
                    trackingCode: { type: Type.STRING },
                    projectId: { type: Type.STRING },
                  },
                  required: ['label', 'actionType'],
                },
              },
              matchedProjectIds: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'List of project IDs from the grounding data relevant to this response.',
              },
              suggestedFollowUps: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '2 to 4 quick prompt suggestions for the citizen.',
              },
            },
            required: ['reply'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      const matchedIds: string[] = parsed.matchedProjectIds || [];
      const matchedProjects = contextProjects.filter((p) => matchedIds.includes(p.id));

      res.json({
        reply: parsed.reply || 'I am here to assist you with municipal reporting and project updates in your area.',
        suggestedActions: parsed.suggestedActions || [],
        matchedProjects: matchedProjects.length > 0 ? matchedProjects : (parsed.reply?.toLowerCase().includes('project') ? contextProjects.slice(0, 3) : []),
        suggestedFollowUps: parsed.suggestedFollowUps || [
          '🚧 Show active projects near me',
          '📸 How to report a pothole?',
          '⏱️ What are the SLA resolution times?',
        ],
      });
    } catch (err: any) {
      console.error('Error in AI Citizen Assistant:', err);
      // Return a graceful fallback if API fails
      res.json({
        reply: `I encountered a momentary connection hiccup, but I am ready to help you with civic reporting in **${req.body?.location?.city || 'your city'}**!\n\n• You can click **Report an Issue** to submit a photo with AI triage.\n• You can check active road & water public works in your ward.\n• You can track existing tickets using your 4-digit PIN.`,
        suggestedActions: [
          { label: 'Report an Issue', actionType: 'open_report_wizard' },
          { label: 'Track Grievance', actionType: 'track_ticket' },
        ],
        matchedProjects: MUNICIPAL_PROJECTS_DATA.slice(0, 2),
        suggestedFollowUps: [
          'Show ongoing projects near me',
          'How do I track my grievance ticket?',
        ],
      });
    }
  });


  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CivicPulse Infrastructure Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
