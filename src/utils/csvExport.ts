import { Report } from '../types';

/**
 * Escapes a cell value for standard RFC 4180 CSV compliance
 */
function escapeCsvCell(val: any): string {
  if (val === null || val === undefined) {
    return '""';
  }
  const stringVal = String(val);
  // If string contains quotes, commas, or newlines, wrap in quotes and escape internal quotes
  if (stringVal.includes('"') || stringVal.includes(',') || stringVal.includes('\n') || stringVal.includes('\r')) {
    return `"${stringVal.replace(/"/g, '""')}"`;
  }
  return `"${stringVal}"`;
}

export type ExportPreset = 'all' | 'sla_performance' | 'citizen_satisfaction';

export interface ExportColumn {
  id: string;
  header: string;
  getValue: (report: Report) => string | number;
}

export const EXPORT_COLUMNS: ExportColumn[] = [
  { id: 'id', header: 'Incident ID', getValue: (r) => r.id },
  { id: 'trackingCode', header: 'Tracking PIN', getValue: (r) => r.trackingCode },
  { id: 'title', header: 'Issue Title', getValue: (r) => r.title },
  { id: 'category', header: 'Category', getValue: (r) => r.category },
  { id: 'severity', header: 'Severity Level', getValue: (r) => r.severity },
  { id: 'severityScore', header: 'Severity Score (1-10)', getValue: (r) => r.severityScore },
  { id: 'status', header: 'Current Status', getValue: (r) => r.status.replace(/_/g, ' ').toUpperCase() },
  { id: 'department', header: 'Assigned Department', getValue: (r) => r.department },
  { id: 'address', header: 'Location Address', getValue: (r) => r.location.address },
  { id: 'neighborhood', header: 'Neighborhood / District', getValue: (r) => r.location.neighborhood || 'Metro Center' },
  { id: 'lat', header: 'Latitude', getValue: (r) => r.location.lat },
  { id: 'lng', header: 'Longitude', getValue: (r) => r.location.lng },
  { id: 'reporterName', header: 'Reporter Name', getValue: (r) => r.reporter?.name || 'Anonymous Citizen' },
  { id: 'reporterContact', header: 'Reporter Contact', getValue: (r) => r.reporter?.phone || r.reporter?.email || 'N/A' },
  { id: 'submittedAt', header: 'Submission Date & Time', getValue: (r) => new Date(r.submittedAt).toLocaleString() },
  { id: 'updatedAt', header: 'Last Updated Date & Time', getValue: (r) => new Date(r.updatedAt).toLocaleString() },
  { id: 'slaHours', header: 'SLA Target (Hours)', getValue: (r) => r.sla.deadlineHours },
  { id: 'slaStatus', header: 'SLA Compliance Status', getValue: (r) => (r.sla.isBreached ? 'BREACHED' : 'ON TRACK') },
  { id: 'slaEscalation', header: 'SLA Escalation Level / Notice', getValue: (r) => r.sla.escalationNotice || `Level ${r.sla.escalationLevel}` },
  { id: 'crewUnit', header: 'Field Crew Unit', getValue: (r) => r.assignedCrew?.unitName || 'Unassigned' },
  { id: 'crewLead', header: 'Crew Lead', getValue: (r) => r.assignedCrew?.crewLead || 'N/A' },
  { id: 'resolutionDate', header: 'Resolution Date', getValue: (r) => (r.resolutionDate ? new Date(r.resolutionDate).toLocaleString() : 'Pending') },
  { id: 'resolutionNotes', header: 'Resolution Work Notes', getValue: (r) => r.resolutionNotes || 'N/A' },
  { id: 'aiQualityScore', header: 'AI Vision Quality Score (0-100)', getValue: (r) => (r.aiVerification?.score !== undefined ? r.aiVerification.score : 'N/A') },
  { id: 'aiConfidence', header: 'AI Vision Confidence (%)', getValue: (r) => (r.aiVerification?.confidence ? `${Math.round(r.aiVerification.confidence * 100)}%` : 'N/A') },
  { id: 'reporterRating', header: 'Reporter Satisfaction (1-5 Stars)', getValue: (r) => (r.resolutionFeedback?.rating ? `${r.resolutionFeedback.rating} Stars` : 'Pending Review') },
  { id: 'reporterComments', header: 'Reporter Feedback Comments', getValue: (r) => r.resolutionFeedback?.comment || 'N/A' },
  { id: 'reporterTags', header: 'Reporter Satisfaction Tags', getValue: (r) => (r.resolutionFeedback?.tags ? r.resolutionFeedback.tags.join('; ') : 'N/A') },
  { id: 'communityUpvotes', header: 'Community Resolution Upvotes', getValue: (r) => r.resolutionUpvotes || 0 },
  { id: 'communityDownvotes', header: 'Community Resolution Downvotes', getValue: (r) => r.resolutionDownvotes || 0 },
  {
    id: 'communityApproval',
    header: 'Community Approval Rate',
    getValue: (r) => {
      const up = r.resolutionUpvotes || 0;
      const down = r.resolutionDownvotes || 0;
      return up + down > 0 ? `${Math.round((up / (up + down)) * 100)}%` : 'N/A';
    },
  },
  { id: 'publicUpvotes', header: 'Public Priority Endorsements', getValue: (r) => r.upvotes || 0 },
];

/**
 * Generates and triggers download of CSV file from filtered reports
 */
export function exportReportsToCsv(reports: Report[], customFilename?: string): { count: number; filename: string } {
  if (!reports || reports.length === 0) {
    throw new Error('No reports available to export.');
  }

  const headers = EXPORT_COLUMNS.map((col) => escapeCsvCell(col.header)).join(',');
  const rows = reports.map((report) => {
    return EXPORT_COLUMNS.map((col) => escapeCsvCell(col.getValue(report))).join(',');
  });

  // UTF-8 Byte Order Mark (BOM) to ensure clean Unicode & special character rendering in Excel/Sheets
  const csvContent = '\uFEFF' + [headers, ...rows].join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const filename = customFilename || `municipal_infrastructure_audit_${timestamp}.csv`;

  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  return { count: reports.length, filename };
}
