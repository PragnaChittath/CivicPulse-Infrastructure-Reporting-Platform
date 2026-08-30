import React, { useState } from 'react';
import {
  LayoutDashboard,
  ShieldAlert,
  Clock,
  CheckCircle2,
  Truck,
  Building2,
  Wrench,
  Search,
  Filter,
  Plus,
  AlertTriangle,
  UserCheck,
  RotateCcw,
  Sparkles,
  ChevronRight,
  Send,
  Camera,
  Layers,
  Download,
  FileSpreadsheet,
  Check,
  FileText,
  Smartphone,
  MessageSquare,
  CheckCheck,
  RefreshCw,
  Bell,
  Printer,
} from 'lucide-react';
import {
  Report,
  ReportStatus,
  Department,
  SeverityLevel,
  AssignedCrew,
  SmsNotification,
} from '../types';
import { BeforeAfterViewer } from './BeforeAfterViewer';
import { PrintableReportModal } from './PrintableReportModal';
import { exportReportsToCsv, EXPORT_COLUMNS } from '../utils/csvExport';

interface AdminDashboardProps {
  reports: Report[];
  smsNotifications?: SmsNotification[];
  onUpdateReportStatus: (reportId: string, status: ReportStatus, extra?: any) => Promise<void>;
  onResolveReport: (reportId: string, resolutionPhotoUrl: string, resolutionNotes: string) => Promise<void>;
  onVerifyReport: (reportId: string, approved: boolean, notes: string) => Promise<void>;
  onRunAiVerify: (reportId: string) => Promise<void>;
  onSelectReport: (report: Report) => void;
  onOpenSmsSimulator?: (reportId?: string) => void;
  onRefreshSms?: () => void;
}

// Preset crew rosters
const PRESET_CREWS = [
  { crewId: 'CRW-PWD-04', crewLead: 'Rajesh Kumar', unitName: 'Asphalt Rapid Response Unit 4 (PWD/BBMP)', department: 'Department of Transportation (DOT)' },
  { crewId: 'CRW-PWD-08', crewLead: 'Suresh Patil', unitName: 'Footpath & Concrete Slab Unit 8', department: 'Department of Transportation (DOT)' },
  { crewId: 'CRW-WSA-12', crewLead: 'Ramesh Gowda', unitName: 'Emergency Water Pipeline Repair Team 12', department: 'Water & Sewer Authority' },
  { crewId: 'CRW-SWM-18', crewLead: 'Anand Murthy', unitName: 'Solid Waste Management Rapid Unit 18', department: 'Dept of Sanitation & Waste' },
  { crewId: 'CRW-LGT-09', crewLead: 'Deepak Sharma', unitName: 'Streetlight Bucket Truck 9', department: 'Bureau of Street Lighting' },
  { crewId: 'CRW-SIG-02', crewLead: 'Vikram Singh', unitName: 'Traffic Signal Rapid Response 2', department: 'Department of Transportation (DOT)' },
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  reports,
  smsNotifications = [],
  onUpdateReportStatus,
  onResolveReport,
  onVerifyReport,
  onRunAiVerify,
  onSelectReport,
  onOpenSmsSimulator,
  onRefreshSms,
}) => {
  const [selectedDept, setSelectedDept] = useState<string>('all');
  const [activeView, setActiveView] = useState<'kanban' | 'sla_watch' | 'verification_queue' | 'sms_logs'>('kanban');
  const [search, setSearch] = useState('');

  // Test SMS custom trigger state
  const [customSmsReportId, setCustomSmsReportId] = useState<string>(reports[0]?.id || '');
  const [customSmsPhone, setCustomSmsPhone] = useState<string>('+91 98765 43210');
  const [customSmsStatus, setCustomSmsStatus] = useState<ReportStatus>('in_progress');
  const [customSmsSending, setCustomSmsSending] = useState(false);
  const [customSmsSuccess, setCustomSmsSuccess] = useState<string | null>(null);

  // Dispatch modal state
  const [dispatchModalReport, setDispatchModalReport] = useState<Report | null>(null);
  const [selectedCrew, setSelectedCrew] = useState<any>(PRESET_CREWS[0]);
  const [etaMinutes, setEtaMinutes] = useState(20);

  // Resolution modal state
  const [resolveModalReport, setResolveModalReport] = useState<Report | null>(null);
  const [resolutionPhotoUrl, setResolutionPhotoUrl] = useState(
    'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80'
  );
  const [resolutionNotes, setResolutionNotes] = useState('');

  // Inspection modal state
  const [inspectModalReport, setInspectModalReport] = useState<Report | null>(null);

  // PDF Printable Report Generator state
  const [isPrintReportModalOpen, setIsPrintReportModalOpen] = useState(false);

  // CSV Export state
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [exportPreset, setExportPreset] = useState<'filtered' | 'all' | 'sla_breaches' | 'resolved_feedback'>('filtered');
  const [exportStatusMessage, setExportStatusMessage] = useState<{ count: number; filename: string } | null>(null);

  // Filtered reports
  const filtered = reports.filter((r) => {
    if (selectedDept !== 'all' && r.department !== selectedDept) return false;
    if (search.trim() !== '') {
      const q = search.toLowerCase();
      return (
        r.title.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q) ||
        r.location.address.toLowerCase().includes(q)
      );
    }
    return true;
  });

  // Export handlers
  const handleQuickExport = () => {
    try {
      const targetReports = filtered.length > 0 ? filtered : reports;
      const deptSuffix = selectedDept !== 'all' ? `_${selectedDept.replace(/[^a-zA-Z0-9]/g, '_')}` : '';
      const result = exportReportsToCsv(targetReports, `municipal_audit_reports${deptSuffix}_${new Date().toISOString().slice(0, 10)}.csv`);
      setExportStatusMessage(result);
      setTimeout(() => setExportStatusMessage(null), 4500);
    } catch (err: any) {
      alert(err.message || 'Failed to export reports to CSV.');
    }
  };

  const handleCustomPresetExport = () => {
    try {
      let targetList: Report[] = [];
      let defaultName = '';
      const dateStr = new Date().toISOString().slice(0, 10);

      switch (exportPreset) {
        case 'filtered':
          targetList = filtered;
          defaultName = `municipal_filtered_audit_${dateStr}.csv`;
          break;
        case 'all':
          targetList = reports;
          defaultName = `municipal_full_citywide_audit_${dateStr}.csv`;
          break;
        case 'sla_breaches':
          targetList = reports.filter((r) => r.sla.isBreached);
          defaultName = `municipal_sla_breach_escalation_audit_${dateStr}.csv`;
          break;
        case 'resolved_feedback':
          targetList = reports.filter((r) => r.status === 'verified_closed' || r.status === 'work_completed');
          defaultName = `municipal_resolution_quality_feedback_audit_${dateStr}.csv`;
          break;
      }

      if (targetList.length === 0) {
        alert('No reports matched the selected export preset criteria.');
        return;
      }

      const result = exportReportsToCsv(targetList, defaultName);
      setExportStatusMessage(result);
      setIsExportModalOpen(false);
      setTimeout(() => setExportStatusMessage(null), 4500);
    } catch (err: any) {
      alert(err.message || 'Failed to export CSV.');
    }
  };

  // KPI Calculations
  const totalActive = reports.filter((r) => r.status !== 'verified_closed').length;
  const breachedCount = reports.filter((r) => r.sla.isBreached && r.status !== 'verified_closed').length;
  const inProgressCount = reports.filter((r) => r.status === 'in_progress' || r.status === 'crew_dispatched').length;
  const pendingVerificationCount = reports.filter((r) => r.status === 'work_completed').length;
  const verifiedClosedCount = reports.filter((r) => r.status === 'verified_closed').length;

  // Handle Dispatch submit
  const handleConfirmDispatch = async () => {
    if (!dispatchModalReport) return;
    const assignedCrew: AssignedCrew = {
      crewId: selectedCrew.crewId,
      crewLead: selectedCrew.crewLead,
      unitName: selectedCrew.unitName,
      contactNumber: '(555) 019-3829',
      dispatchedAt: new Date().toISOString(),
      etaMinutes,
      scheduledDate: new Date().toISOString().split('T')[0],
    };

    await onUpdateReportStatus(dispatchModalReport.id, 'crew_dispatched', {
      assignedCrew,
      actor: `Dispatcher (${selectedCrew.department})`,
      actorRole: 'Municipal Staff',
    });

    setDispatchModalReport(null);
  };

  // Handle Work Completion submit
  const handleConfirmResolution = async () => {
    if (!resolveModalReport) return;
    await onResolveReport(
      resolveModalReport.id,
      resolutionPhotoUrl,
      resolutionNotes || 'Field unit completed patching and surface restoration.'
    );
    setResolveModalReport(null);
  };

  // Columns for Kanban
  const KANBAN_COLUMNS: { status: ReportStatus; label: string; bg: string; border: string }[] = [
    { status: 'triaged', label: 'Triaged Queue', bg: 'bg-gray-100', border: 'border-gray-200' },
    { status: 'crew_dispatched', label: 'Crew Dispatched', bg: 'bg-blue-50/50', border: 'border-blue-200' },
    { status: 'in_progress', label: 'Work In Progress', bg: 'bg-amber-50/50', border: 'border-amber-200' },
    { status: 'work_completed', label: 'Awaiting Verification', bg: 'bg-purple-50/50', border: 'border-purple-200' },
    { status: 'verified_closed', label: 'Verified & Closed', bg: 'bg-green-50/50', border: 'border-green-200' },
  ];

  return (
    <div className="space-y-6">
      {/* Top Operations Header & Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white border border-gray-200 p-4.5 rounded-xl shadow-sm">
          <div className="flex items-center justify-between text-gray-500 text-xs font-semibold">
            <span>Total Active Cases</span>
            <Building2 className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mt-1">{totalActive}</div>
          <span className="text-[11px] text-gray-400 mt-1 block">Citywide incidents</span>
        </div>

        <div className="bg-white border border-red-200 p-4.5 rounded-xl shadow-sm">
          <div className="flex items-center justify-between text-red-600 text-xs font-semibold">
            <span>SLA Breached</span>
            <ShieldAlert className="w-4 h-4 text-red-600 animate-pulse" />
          </div>
          <div className="text-2xl font-bold text-red-600 mt-1">{breachedCount}</div>
          <span className="text-[11px] text-red-400 mt-1 block">Escalation required</span>
        </div>

        <div className="bg-white border border-gray-200 p-4.5 rounded-xl shadow-sm">
          <div className="flex items-center justify-between text-gray-500 text-xs font-semibold">
            <span>Crews in Field</span>
            <Truck className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900 mt-1">{inProgressCount}</div>
          <span className="text-[11px] text-blue-600 mt-1 block">Active dispatches</span>
        </div>

        <div className="bg-white border border-purple-200 p-4.5 rounded-xl shadow-sm">
          <div className="flex items-center justify-between text-purple-600 text-xs font-semibold">
            <span>Needs Verification</span>
            <Layers className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-purple-600 mt-1">{pendingVerificationCount}</div>
          <span className="text-[11px] text-purple-400 mt-1 block">AI / Inspector audit</span>
        </div>

        <div className="bg-white border border-green-200 p-4.5 rounded-xl shadow-sm col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between text-green-700 text-xs font-semibold">
            <span>Resolved Today</span>
            <CheckCircle2 className="w-4 h-4 text-green-600" />
          </div>
          <div className="text-2xl font-bold text-green-700 mt-1">{verifiedClosedCount}</div>
          <span className="text-[11px] text-green-600 mt-1 block">100% Quality sign-off</span>
        </div>
      </div>

      {/* Admin Action Bar */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 flex items-center justify-between flex-wrap gap-4 shadow-sm text-gray-900">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search cases or crews..."
            className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white"
          />
        </div>

        {/* Department Filter */}
        <select
          value={selectedDept}
          onChange={(e) => setSelectedDept(e.target.value)}
          className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-800 focus:outline-none focus:border-blue-500"
        >
          <option value="all">All Municipal Departments</option>
          <option value="Department of Transportation (DOT)">Dept of Transportation (DOT)</option>
          <option value="Water & Sewer Authority">Water & Sewer Authority</option>
          <option value="Dept of Sanitation & Waste">Dept of Sanitation & Waste</option>
          <option value="Bureau of Street Lighting">Bureau of Street Lighting</option>
          <option value="Parks & Urban Forestry">Parks & Urban Forestry</option>
        </select>

        {/* View Switcher & Export Tools */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg border border-gray-200 text-xs">
            <button
              onClick={() => setActiveView('kanban')}
              className={`px-3 py-1.5 rounded-md font-semibold transition ${
                activeView === 'kanban' ? 'bg-blue-600 text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Kanban Board
            </button>
            <button
              onClick={() => setActiveView('sla_watch')}
              className={`px-3 py-1.5 rounded-md font-semibold transition ${
                activeView === 'sla_watch' ? 'bg-blue-600 text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              SLA Escalations ({breachedCount})
            </button>
            <button
              onClick={() => setActiveView('verification_queue')}
              className={`px-3 py-1.5 rounded-md font-semibold transition ${
                activeView === 'verification_queue' ? 'bg-blue-600 text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Verification Queue ({pendingVerificationCount})
            </button>
            <button
              onClick={() => setActiveView('sms_logs')}
              className={`px-3 py-1.5 rounded-md font-semibold transition flex items-center gap-1.5 ${
                activeView === 'sms_logs' ? 'bg-blue-600 text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>SMS Broadcasts ({smsNotifications.length})</span>
            </button>
          </div>

          {/* PDF Report & CSV Export Buttons */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setIsPrintReportModalOpen(true)}
              title="Generate formal printable PDF audit report with charts and analytics"
              className="flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition shadow-xs cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Generate PDF Report</span>
            </button>

            <button
              onClick={handleQuickExport}
              title="Quick export current filtered results to CSV"
              className="flex items-center gap-1.5 px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition shadow-xs"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Export CSV ({filtered.length})</span>
            </button>

            <button
              onClick={() => setIsExportModalOpen(true)}
              title="Configure municipal audit export options"
              className="flex items-center gap-1 px-2.5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-200 rounded-lg text-xs font-semibold transition"
            >
              <Download className="w-3.5 h-3.5 text-gray-600" />
              <span>Options</span>
            </button>
          </div>
        </div>
      </div>

      {/* Export Confirmation Toast */}
      {exportStatusMessage && (
        <div className="flex items-center justify-between p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900 shadow-xs animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <div>
              <span className="font-bold">CSV Export Generated Successfully:</span>{' '}
              <span>{exportStatusMessage.count} records saved as <code className="font-mono text-emerald-800 bg-emerald-100/70 px-1 py-0.5 rounded">{exportStatusMessage.filename}</code></span>
            </div>
          </div>
          <button
            onClick={() => setExportStatusMessage(null)}
            className="text-emerald-700 hover:text-emerald-950 font-bold px-2"
          >
            ✕
          </button>
        </div>
      )}

      {/* VIEW 1: KANBAN WORKFLOW BOARD */}
      {activeView === 'kanban' && (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {KANBAN_COLUMNS.map((col) => {
            const colReports = filtered.filter((r) => r.status === col.status);

            return (
              <div
                key={col.status}
                className={`${col.bg} border ${col.border} rounded-xl p-3.5 flex flex-col max-h-[750px] shadow-xs`}
              >
                {/* Column Header */}
                <div className="flex items-center justify-between pb-3 border-b border-gray-200/80 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-gray-900">{col.label}</span>
                  </div>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white text-gray-700 border border-gray-200 shadow-xs">
                    {colReports.length}
                  </span>
                </div>

                {/* Column Cards */}
                <div className="space-y-3 overflow-y-auto flex-1 pr-1">
                  {colReports.map((report) => {
                    const isBreached = report.sla.isBreached;

                    return (
                      <div
                        key={report.id}
                        className={`bg-white border rounded-xl p-3.5 space-y-2.5 transition group shadow-xs hover:shadow-md hover:border-blue-400 ${
                          isBreached ? 'border-red-300 ring-1 ring-red-400' : 'border-gray-200'
                        }`}
                      >
                        {/* Header */}
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="font-mono font-bold text-blue-600">{report.id}</span>
                          <span
                            className={`font-bold px-1.5 py-0.5 rounded ${
                              report.severity === 'Critical'
                                ? 'bg-red-100 text-red-700'
                                : report.severity === 'High'
                                ? 'bg-orange-100 text-orange-700'
                                : 'bg-blue-100 text-blue-700'
                            }`}
                          >
                            {report.severity} ({report.severityScore}/10)
                          </span>
                        </div>

                        {/* Title & Category */}
                        <div>
                          <h4 className="text-xs font-bold text-gray-900 line-clamp-2 leading-tight">
                            {report.title}
                          </h4>
                          <span className="text-[10px] text-gray-500 uppercase font-semibold">
                            {report.category.replace('_', ' ')} • {report.location.neighborhood}
                          </span>
                        </div>

                        {/* SLA Notice */}
                        <div className="flex items-center justify-between text-[11px] bg-gray-50 p-2 rounded-lg border border-gray-100">
                          <span className="text-gray-500 flex items-center gap-1">
                            <Clock className="w-3 h-3 text-gray-400" />
                            SLA:
                          </span>
                          <span
                            className={`font-bold ${
                              isBreached ? 'text-red-600 animate-pulse' : 'text-gray-700'
                            }`}
                          >
                            {isBreached ? 'BREACHED' : `${report.sla.hoursRemaining}h left`}
                          </span>
                        </div>

                        {/* Crew Info if assigned */}
                        {report.assignedCrew && (
                          <div className="text-[10px] text-gray-700 flex items-center gap-1.5 bg-blue-50 p-1.5 rounded border border-blue-200">
                            <Truck className="w-3 h-3 text-blue-600 shrink-0" />
                            <span className="truncate">{report.assignedCrew.unitName}</span>
                          </div>
                        )}

                        {/* Action Buttons based on status */}
                        <div className="pt-1 flex items-center justify-between gap-1 text-xs">
                          <button
                            onClick={() => onSelectReport(report)}
                            className="text-[10px] text-gray-500 hover:text-blue-600 font-semibold"
                          >
                            Details
                          </button>

                          {/* Action dispatch button */}
                          {report.status === 'triaged' && (
                            <button
                              onClick={() => setDispatchModalReport(report)}
                              className="px-2 py-1 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold shadow-xs flex items-center gap-1 transition"
                            >
                              <Truck className="w-3 h-3" />
                              <span>Dispatch</span>
                            </button>
                          )}

                          {report.status === 'crew_dispatched' && (
                            <button
                              onClick={() =>
                                onUpdateReportStatus(report.id, 'in_progress', {
                                  statusNote: 'Crew arrived on-site; work commenced.',
                                  actor: report.assignedCrew?.crewLead || 'Crew Lead',
                                  actorRole: 'Field Crew',
                                })
                              }
                              className="px-2 py-1 rounded-md bg-amber-600 hover:bg-amber-700 text-white text-[10px] font-bold shadow-xs flex items-center gap-1 transition"
                            >
                              <Wrench className="w-3 h-3" />
                              <span>Start Work</span>
                            </button>
                          )}

                          {report.status === 'in_progress' && (
                            <button
                              onClick={() => setResolveModalReport(report)}
                              className="px-2 py-1 rounded-md bg-purple-600 hover:bg-purple-700 text-white text-[10px] font-bold shadow-xs flex items-center gap-1 transition"
                            >
                              <Camera className="w-3 h-3" />
                              <span>Complete</span>
                            </button>
                          )}

                          {report.status === 'work_completed' && (
                            <button
                              onClick={() => setInspectModalReport(report)}
                              className="px-2 py-1 rounded-md bg-green-600 hover:bg-green-700 text-white text-[10px] font-bold shadow-xs flex items-center gap-1 transition"
                            >
                              <UserCheck className="w-3 h-3" />
                              <span>Inspect</span>
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  {colReports.length === 0 && (
                    <div className="py-12 text-center text-[11px] text-gray-400 italic">
                      No tickets in queue
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW 2: SLA ESCALATION WATCH */}
      {activeView === 'sla_watch' && (
        <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4 shadow-sm text-gray-900">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-red-100 text-red-600">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900">
                  SLA Accountability & Automated Escalations
                </h3>
                <p className="text-xs text-gray-500">
                  Real-time monitor tracking overdue cases, missed turnaround thresholds, and supervisory escalations.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {reports
              .filter((r) => r.sla.isBreached || r.sla.escalationLevel >= 2)
              .map((report) => (
                <div
                  key={report.id}
                  className="bg-red-50/50 border border-red-200 rounded-xl p-4.5 flex items-center justify-between flex-wrap gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-red-700">
                        {report.id}
                      </span>
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-red-100 text-red-800 border border-red-300">
                        OVERDUE BY {Math.abs(report.sla.hoursRemaining)} HOURS
                      </span>
                      <span className="text-xs text-gray-500 font-semibold">
                        Department: {report.department}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-gray-900">{report.title}</h4>
                    <p className="text-xs text-gray-500">
                      Location: {report.location.address} • Reported:{' '}
                      {new Date(report.submittedAt).toLocaleString()}
                    </p>
                    <div className="text-xs text-amber-700 font-semibold">
                      ⚠️ {report.sla.escalationNotice || 'Supervisory attention required.'}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setDispatchModalReport(report)}
                      className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-xs transition flex items-center gap-1.5"
                    >
                      <Truck className="w-3.5 h-3.5" />
                      <span>Re-assign Priority Crew</span>
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* VIEW 3: VERIFICATION & AUDIT QUEUE */}
      {activeView === 'verification_queue' && (
        <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-6 shadow-sm text-gray-900">
          <div>
            <h3 className="text-base font-bold text-gray-900">
              Supervisor Quality Assurance & Sign-off Queue
            </h3>
            <p className="text-xs text-gray-500">
              Review completed works, run AI before/after optical validation, and approve final closures.
            </p>
          </div>

          <div className="space-y-6">
            {reports
              .filter((r) => r.status === 'work_completed')
              .map((report) => (
                <BeforeAfterViewer
                  key={report.id}
                  report={report}
                  onVerifySignoff={(approved, notes) => onVerifyReport(report.id, approved, notes)}
                  onRunAiVerify={onRunAiVerify}
                  isSupervisor={true}
                />
              ))}

            {reports.filter((r) => r.status === 'work_completed').length === 0 && (
              <div className="py-16 text-center bg-gray-50 rounded-xl border border-gray-200">
                <CheckCircle2 className="w-10 h-10 text-green-600 mx-auto mb-2" />
                <h4 className="text-sm font-bold text-gray-900">All Completed Works Verified</h4>
                <p className="text-xs text-gray-500">
                  No repairs are currently awaiting quality inspection.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* VIEW 4: SMS CITIZEN BROADCASTS & DLT GATEWAY LOG */}
      {activeView === 'sms_logs' && (
        <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-6 shadow-sm text-gray-900">
          {/* Header & Gateway Health */}
          <div className="flex items-center justify-between flex-wrap gap-4 border-b border-gray-200 pb-5">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-200">
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-gray-900">
                    Citizen SMS Notification Dispatch Gateway
                  </h3>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full border border-emerald-300 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    TRAI DLT Connected: VK-GOVPUL
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">
                  Automated SMS telemetry engine broadcasting real-time case progression, crew dispatches, and work verifications.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {onRefreshSms && (
                <button
                  onClick={onRefreshSms}
                  className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold rounded-lg transition flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Refresh Outbox</span>
                </button>
              )}
              {onOpenSmsSimulator && (
                <button
                  onClick={() => onOpenSmsSimulator()}
                  className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg shadow-2xs transition flex items-center gap-1.5"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Launch Citizen Simulator</span>
                </button>
              )}
            </div>
          </div>

          {/* SMS Telemetry Metric Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <div className="text-[11px] text-gray-500 font-semibold">Total Dispatches</div>
              <div className="text-2xl font-bold text-gray-900 mt-1">{smsNotifications.length}</div>
              <div className="text-[10px] text-gray-400 mt-0.5">All outbound alerts</div>
            </div>
            <div className="bg-emerald-50/50 p-3.5 rounded-xl border border-emerald-200">
              <div className="text-[11px] text-emerald-800 font-semibold">Delivery Rate</div>
              <div className="text-2xl font-bold text-emerald-700 mt-1">100%</div>
              <div className="text-[10px] text-emerald-600 mt-0.5">AirTel / Jio / Vi / BSNL</div>
            </div>
            <div className="bg-blue-50/50 p-3.5 rounded-xl border border-blue-200">
              <div className="text-[11px] text-blue-800 font-semibold">Field Progress SMS</div>
              <div className="text-2xl font-bold text-blue-700 mt-1">
                {smsNotifications.filter((n) => n.status === 'in_progress' || n.status === 'crew_dispatched').length}
              </div>
              <div className="text-[10px] text-blue-600 mt-0.5">Crew milestone alerts</div>
            </div>
            <div className="bg-purple-50/50 p-3.5 rounded-xl border border-purple-200">
              <div className="text-[11px] text-purple-800 font-semibold">Resolution SMS</div>
              <div className="text-2xl font-bold text-purple-700 mt-1">
                {smsNotifications.filter((n) => n.status === 'work_completed' || n.status === 'verified_closed').length}
              </div>
              <div className="text-[10px] text-purple-600 mt-0.5">Closure & feedback links</div>
            </div>
          </div>

          {/* Test Manual SMS Trigger Box */}
          <div className="bg-gradient-to-r from-blue-50/90 to-indigo-50/80 p-4.5 rounded-xl border border-blue-200 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Send className="w-4 h-4 text-blue-600" />
                <h4 className="text-xs font-bold text-gray-900">
                  Broadcast Simulation / Test Carrier Ping
                </h4>
              </div>
              <span className="text-[10px] text-gray-500 font-medium">
                Test automated SMS triggers for any active ticket or custom phone
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
              <div>
                <label className="block text-[10px] font-bold text-gray-600 uppercase mb-1">Target Ticket</label>
                <select
                  value={customSmsReportId}
                  onChange={(e) => setCustomSmsReportId(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-white border border-gray-300 rounded-lg text-xs font-semibold text-gray-900 focus:outline-none"
                >
                  {reports.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.id}: {r.title.slice(0, 30)}...
                    </option>
                  ))}
                  {reports.length === 0 && <option value="TEST-001">TEST-001 (Simulated)</option>}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-600 uppercase mb-1">Trigger Status</label>
                <select
                  value={customSmsStatus}
                  onChange={(e) => setCustomSmsStatus(e.target.value as ReportStatus)}
                  className="w-full px-2.5 py-1.5 bg-white border border-gray-300 rounded-lg text-xs font-semibold text-gray-900 focus:outline-none"
                >
                  <option value="in_progress">In Progress (Crew on Site)</option>
                  <option value="crew_dispatched">Crew Dispatched (En Route)</option>
                  <option value="work_completed">Work Completed (Under Review)</option>
                  <option value="verified_closed">Verified & Closed</option>
                  <option value="received">Report Received</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-600 uppercase mb-1">Citizen Phone</label>
                <input
                  type="tel"
                  value={customSmsPhone}
                  onChange={(e) => setCustomSmsPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full px-2.5 py-1.5 bg-white border border-gray-300 rounded-lg text-xs font-mono text-gray-900 focus:outline-none"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="button"
                  disabled={customSmsSending}
                  onClick={async () => {
                    setCustomSmsSending(true);
                    setCustomSmsSuccess(null);
                    try {
                      const res = await fetch('/api/notifications/sms/send', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          reportId: customSmsReportId || 'CASE-MUNICIPAL',
                          status: customSmsStatus,
                          recipientPhone: customSmsPhone || '+91 98765 43210',
                        }),
                      });
                      const data = await res.json();
                      if (data.notification) {
                        setCustomSmsSuccess(`SMS dispatched successfully! ID: ${data.notification.id}`);
                        if (onRefreshSms) onRefreshSms();
                        setTimeout(() => setCustomSmsSuccess(null), 5000);
                      }
                    } catch (e) {
                      console.error(e);
                    } finally {
                      setCustomSmsSending(false);
                    }
                  }}
                  className="w-full px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg shadow-2xs transition flex items-center justify-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{customSmsSending ? 'Broadcasting...' : 'Simulate SMS Trigger'}</span>
                </button>
              </div>
            </div>

            {customSmsSuccess && (
              <div className="p-2 bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-lg text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{customSmsSuccess}</span>
              </div>
            )}
          </div>

          {/* Outbound SMS Log Table / List */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider">
                Outbound Message History ({smsNotifications.length} Dispatched)
              </h4>
              <span className="text-[11px] text-gray-500">
                Sorted by most recent transmission
              </span>
            </div>

            {smsNotifications.length === 0 ? (
              <div className="py-16 text-center bg-gray-50 rounded-xl border border-gray-200">
                <Smartphone className="w-10 h-10 text-gray-400 mx-auto mb-2" />
                <h4 className="text-sm font-bold text-gray-900">No Outbound SMS Records Yet</h4>
                <p className="text-xs text-gray-500 max-w-sm mx-auto mt-1">
                  SMS alerts will be recorded here automatically when citizen tickets are submitted or when municipal crews change status (In Progress, Resolved, etc.).
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {smsNotifications.map((sms) => (
                  <div
                    key={sms.id}
                    className="p-4 bg-slate-50/80 hover:bg-white border border-slate-200 hover:border-blue-300 rounded-xl transition shadow-2xs space-y-2"
                  >
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-blue-700 bg-blue-100/70 px-2 py-0.5 rounded border border-blue-200">
                          {sms.senderId}
                        </span>
                        <span className="text-xs text-gray-400">➔</span>
                        <span className="font-mono text-xs font-bold text-gray-800">
                          {sms.recipientPhone}
                        </span>
                        <span className="text-gray-300">•</span>
                        <span className="text-[11px] text-gray-500">
                          Ticket #{sms.reportId} ({sms.reportTitle})
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1">
                          <CheckCheck className="w-3 h-3" /> Delivered
                        </span>
                        <span className="text-[11px] text-gray-400 font-mono">
                          {new Date(sms.sentAt).toLocaleTimeString()}
                        </span>
                        {onOpenSmsSimulator && (
                          <button
                            type="button"
                            onClick={() => onOpenSmsSimulator(sms.reportId)}
                            className="px-2 py-1 bg-white hover:bg-blue-50 text-blue-700 border border-blue-200 rounded text-[10px] font-bold shadow-2xs transition"
                          >
                            Open in Phone
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="p-3 bg-white rounded-lg border border-gray-200 text-xs font-mono text-gray-800 whitespace-pre-wrap leading-relaxed shadow-2xs">
                      {sms.message}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* DISPATCH CREW MODAL */}
      {dispatchModalReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white border border-gray-200 rounded-2xl p-6 space-y-4 shadow-2xl text-gray-900">
            <h3 className="text-base font-bold text-gray-900">
              Dispatch Municipal Field Crew
            </h3>
            <p className="text-xs text-gray-500">
              Assign response team for <strong>{dispatchModalReport.title}</strong> (
              {dispatchModalReport.id})
            </p>

            <div className="space-y-3 pt-2">
              <label className="block text-xs font-bold text-gray-700">
                Select Field Crew Unit
              </label>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {PRESET_CREWS.map((crew) => (
                  <div
                    key={crew.crewId}
                    onClick={() => setSelectedCrew(crew)}
                    className={`p-3 rounded-xl border cursor-pointer text-xs transition ${
                      selectedCrew.crewId === crew.crewId
                        ? 'bg-blue-50 border-blue-500 text-blue-950 font-medium'
                        : 'bg-gray-50 border-gray-200 text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-bold text-gray-900">{crew.unitName}</div>
                    <div className="text-[11px] text-gray-500">
                      Lead: {crew.crewLead} • {crew.department}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Estimated Arrival Time (Minutes)
                </label>
                <input
                  type="number"
                  value={etaMinutes}
                  onChange={(e) => setEtaMinutes(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
              <button
                onClick={() => setDispatchModalReport(null)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-gray-600 hover:text-gray-900"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDispatch}
                className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-sm transition"
              >
                Confirm Dispatch
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RESOLUTION WORK COMPLETION MODAL */}
      {resolveModalReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white border border-gray-200 rounded-2xl p-6 space-y-4 shadow-2xl text-gray-900">
            <h3 className="text-base font-bold text-gray-900">
              Log Repair Completion & After Photo
            </h3>
            <p className="text-xs text-gray-500">
              Submit resolution evidence for <strong>{resolveModalReport.title}</strong>
            </p>

            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Resolution Photo URL
                </label>
                <input
                  type="text"
                  value={resolutionPhotoUrl}
                  onChange={(e) => setResolutionPhotoUrl(e.target.value)}
                  placeholder="Paste photo URL of repaired asset"
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Technician Work Notes & Materials Used
                </label>
                <textarea
                  rows={3}
                  value={resolutionNotes}
                  onChange={(e) => setResolutionNotes(e.target.value)}
                  placeholder="e.g. Cleared debris, laid 2.5 tons hot mix asphalt, compacted to grade."
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
              <button
                onClick={() => setResolveModalReport(null)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-gray-600 hover:text-gray-900"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmResolution}
                className="px-5 py-2.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs shadow-sm transition"
              >
                Submit for Inspection
              </button>
            </div>
          </div>
        </div>
      )}

      {/* INSPECTOR SIGN-OFF MODAL */}
      {inspectModalReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-xs overflow-y-auto">
          <div className="w-full max-w-2xl bg-white border border-gray-200 rounded-2xl p-6 space-y-4 shadow-2xl my-8 text-gray-900">
            <div className="flex items-center justify-between border-b border-gray-200 pb-3">
              <h3 className="text-base font-bold text-gray-900">
                Final Quality Sign-off: {inspectModalReport.id}
              </h3>
              <button
                onClick={() => setInspectModalReport(null)}
                className="text-gray-400 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <BeforeAfterViewer
              report={inspectModalReport}
              onVerifySignoff={(approved, notes) => {
                onVerifyReport(inspectModalReport.id, approved, notes);
                setInspectModalReport(null);
              }}
              onRunAiVerify={onRunAiVerify}
              isSupervisor={true}
            />
          </div>
        </div>
      )}

      {/* MUNICIPAL AUDIT CSV EXPORT MODAL */}
      {isExportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-xs overflow-y-auto">
          <div className="w-full max-w-2xl bg-white border border-gray-200 rounded-2xl p-6 space-y-5 shadow-2xl my-8 text-gray-900 animate-in fade-in zoom-in-95">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-200 pb-3.5">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900">
                    Municipal Accountability & Compliance CSV Export
                  </h3>
                  <p className="text-xs text-gray-500">
                    Export structured incident and performance datasets for oversight audits and external state reporting.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsExportModalOpen(false)}
                className="text-gray-400 hover:text-gray-700 font-bold p-1 rounded-lg hover:bg-gray-100"
              >
                ✕
              </button>
            </div>

            {/* Audit Presets */}
            <div className="space-y-2.5">
              <label className="block text-xs font-bold text-gray-800 uppercase tracking-wider">
                Select Audit Dataset Scope
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {/* Preset 1: Filtered */}
                <div
                  onClick={() => setExportPreset('filtered')}
                  className={`p-3 rounded-xl border cursor-pointer transition ${
                    exportPreset === 'filtered'
                      ? 'bg-blue-50/70 border-blue-500 ring-1 ring-blue-500'
                      : 'bg-gray-50 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-900">Current Filtered View</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-700">
                      {filtered.length} records
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-500 mt-1">
                    Respects active department filter ({selectedDept === 'all' ? 'All' : selectedDept}) and search keyword.
                  </p>
                </div>

                {/* Preset 2: Full Dataset */}
                <div
                  onClick={() => setExportPreset('all')}
                  className={`p-3 rounded-xl border cursor-pointer transition ${
                    exportPreset === 'all'
                      ? 'bg-blue-50/70 border-blue-500 ring-1 ring-blue-500'
                      : 'bg-gray-50 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-900">Full Citywide Dataset</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-gray-200 text-gray-700">
                      {reports.length} records
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-500 mt-1">
                    Complete master registry of all historical and active public infrastructure reports.
                  </p>
                </div>

                {/* Preset 3: SLA Breaches */}
                <div
                  onClick={() => setExportPreset('sla_breaches')}
                  className={`p-3 rounded-xl border cursor-pointer transition ${
                    exportPreset === 'sla_breaches'
                      ? 'bg-red-50/70 border-red-500 ring-1 ring-red-500'
                      : 'bg-gray-50 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-red-900">SLA Escalations & Overdue</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-100 text-red-700">
                      {reports.filter((r) => r.sla.isBreached).length} records
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-500 mt-1">
                    Focus on incidents that exceeded regulatory SLA deadlines or required escalation.
                  </p>
                </div>

                {/* Preset 4: Quality & Feedback */}
                <div
                  onClick={() => setExportPreset('resolved_feedback')}
                  className={`p-3 rounded-xl border cursor-pointer transition ${
                    exportPreset === 'resolved_feedback'
                      ? 'bg-emerald-50/70 border-emerald-500 ring-1 ring-emerald-500'
                      : 'bg-gray-50 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-900">Resolution & Citizen Satisfaction</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-700">
                      {reports.filter((r) => r.status === 'verified_closed' || r.status === 'work_completed').length} records
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-500 mt-1">
                    Export repair notes, 1-5 star ratings, feedback comments, and community votes.
                  </p>
                </div>
              </div>
            </div>

            {/* Included Fields Specification */}
            <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-gray-800">Export Schema ({EXPORT_COLUMNS.length} Columns):</span>
                <span className="text-[11px] text-gray-500">RFC 4180 / UTF-8 with BOM</span>
              </div>
              <div className="flex flex-wrap gap-1 max-h-28 overflow-y-auto p-1 text-[11px]">
                {EXPORT_COLUMNS.map((col) => (
                  <span
                    key={col.id}
                    className="px-2 py-0.5 rounded bg-white text-gray-700 border border-gray-200 shadow-2xs font-mono text-[10px]"
                  >
                    {col.header}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-between gap-3 pt-3 border-t border-gray-200">
              <button
                onClick={() => {
                  setIsExportModalOpen(false);
                  setIsPrintReportModalOpen(true);
                }}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 font-bold text-xs border border-blue-200 transition"
              >
                <Printer className="w-4 h-4 text-blue-600" />
                <span>Switch to Printable PDF Report with Charts</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsExportModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCustomPresetExport}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-sm transition"
                >
                  <Download className="w-4 h-4" />
                  <span>Download CSV Audit File</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PRINTABLE PDF REPORT GENERATOR MODAL */}
      <PrintableReportModal
        isOpen={isPrintReportModalOpen}
        onClose={() => setIsPrintReportModalOpen(false)}
        reports={reports}
        initialDepartment={selectedDept}
      />
    </div>
  );
};
