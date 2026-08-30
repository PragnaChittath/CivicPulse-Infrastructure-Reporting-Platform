import React, { useState } from 'react';
import {
  Search,
  Filter,
  MapPin,
  ThumbsUp,
  Clock,
  Shield,
  CheckCircle2,
  ChevronRight,
  Flame,
  ArrowUpDown,
  Building2,
  Share2,
  ExternalLink,
  Layers,
  Sparkles,
  Star,
  Smartphone,
} from 'lucide-react';
import { CityMap } from './CityMap';
import { Report, ReportCategory, SeverityLevel } from '../types';
import { BeforeAfterViewer } from './BeforeAfterViewer';
import { ResolutionFeedbackCard } from './ResolutionFeedbackCard';
import { useLanguage } from '../context/LanguageContext';

interface PublicExplorerProps {
  reports: Report[];
  onSelectReport: (report: Report) => void;
  selectedReport: Report | null;
  onCloseSelectedReport: () => void;
  onUpvote: (reportId: string) => void;
  onSubmitFeedback?: (
    reportId: string,
    rating: number,
    comment: string,
    reporterName?: string,
    tags?: string[]
  ) => Promise<void>;
  onResolutionVote?: (reportId: string, vote: 'up' | 'down') => Promise<void>;
  onOpenReportModal: () => void;
  onTrackReport: (code: string) => void;
  onOpenSmsSimulator?: (reportId?: string) => void;
}

export const PublicExplorer: React.FC<PublicExplorerProps> = ({
  reports,
  onSelectReport,
  selectedReport,
  onCloseSelectedReport,
  onUpvote,
  onSubmitFeedback,
  onResolutionVote,
  onOpenReportModal,
  onTrackReport,
  onOpenSmsSimulator,
}) => {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [severityFilter, setSeverityFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'split' | 'map_only' | 'list_only'>('split');

  // Filtered reports
  const filteredReports = reports.filter((r) => {
    if (search.trim() !== '') {
      const q = search.toLowerCase();
      const match =
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.location.address.toLowerCase().includes(q) ||
        r.location.neighborhood.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q) ||
        r.trackingCode.toLowerCase().includes(q);
      if (!match) return false;
    }
    if (categoryFilter !== 'all' && r.category !== categoryFilter) return false;
    if (statusFilter !== 'all') {
      if (statusFilter === 'open' && (r.status === 'work_completed' || r.status === 'verified_closed'))
        return false;
      if (statusFilter === 'in_progress' && r.status !== 'in_progress' && r.status !== 'crew_dispatched')
        return false;
      if (statusFilter === 'resolved' && r.status !== 'verified_closed' && r.status !== 'work_completed')
        return false;
    }
    if (severityFilter !== 'all' && r.severity !== severityFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Top Welcome / Civic Portal Banner */}
      <div className="bg-[#1E293B] text-white rounded-xl p-6 shadow-md border border-slate-700 relative overflow-hidden">
        <div className="relative z-10 flex items-center justify-between flex-wrap gap-6">
          <div className="max-w-2xl space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-400/30">
                Municipal Control & Citizen Portal
              </span>
              <span className="text-xs text-slate-400">• MetroCare Operations</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Report Civic Issues. Track Real-Time Fixes.
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Help keep roadways clear, sidewalks accessible, and municipal grids operational. Every citizen report is analyzed by AI vision for severity, deduplicated, and dispatched to field crews under charter SLA targets.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenReportModal}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-md text-sm font-semibold shadow-sm transition active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-blue-200" />
              <span>{t('report_infra_defect')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Stat Cards (Matching Professional Polish Theme) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">{t('open_reports')}</p>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold text-gray-900">{reports.filter(r => r.status !== 'verified_closed').length}</span>
            <span className="text-red-500 text-xs font-semibold pb-1">+12% today</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">{t('avg_resolution')}</p>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold text-gray-900">4.2h</span>
            <span className="text-green-600 text-xs font-semibold pb-1">-18m vs last week</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">{t('sla_compliance')}</p>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold text-gray-900">94.8%</span>
            <div className="w-16 h-2 bg-gray-100 rounded-full mb-2 overflow-hidden">
              <div className="bg-green-500 h-full w-[94.8%]"></div>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">{t('duplicate_filter')}</p>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold text-gray-900">86</span>
            <span className="text-gray-400 text-xs font-semibold pb-1">Auto-merged</span>
          </div>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 space-y-3 shadow-sm text-gray-800">
        <div className="flex items-center justify-between flex-wrap gap-3">
          {/* Search Input */}
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('search_placeholder')}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white transition"
            />
          </div>

          {/* Category Dropdown */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-800 focus:outline-none focus:border-blue-500 font-medium"
          >
            <option value="all">{t('filter_all')}</option>
            <option value="pothole">{t('potholes_roads')}</option>
            <option value="broken_light">{t('street_lighting')}</option>
            <option value="water_leak">{t('water_sewer')}</option>
            <option value="damaged_sidewalk">{t('sidewalks_ada')}</option>
            <option value="overflowing_waste">{t('sanitation_waste')}</option>
            <option value="traffic_signal">{t('traffic_signals')}</option>
          </select>

          {/* Status Dropdown */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-800 focus:outline-none focus:border-blue-500 font-medium"
          >
            <option value="all">{t('all_statuses')}</option>
            <option value="open">{t('active_open')}</option>
            <option value="in_progress">{t('in_progress_dispatched')}</option>
            <option value="resolved">{t('verified_resolved')}</option>
          </select>

          {/* Severity Dropdown */}
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-800 focus:outline-none focus:border-blue-500 font-medium"
          >
            <option value="all">{t('all_severities')}</option>
            <option value="Critical">{t('severity_critical')} (SLA 12h)</option>
            <option value="High">{t('severity_high')} (SLA 36h)</option>
            <option value="Medium">{t('severity_medium')} (SLA 96h)</option>
            <option value="Low">{t('severity_low')} (SLA 7d)</option>
          </select>

          {/* View Toggles */}
          <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg border border-gray-200 text-xs">
            <button
              onClick={() => setViewMode('split')}
              className={`px-3 py-1.5 rounded-md font-semibold transition ${
                viewMode === 'split' ? 'bg-blue-600 text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {t('split_view')}
            </button>
            <button
              onClick={() => setViewMode('map_only')}
              className={`px-3 py-1.5 rounded-md font-semibold transition ${
                viewMode === 'map_only' ? 'bg-blue-600 text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {t('map_only')}
            </button>
            <button
              onClick={() => setViewMode('list_only')}
              className={`px-3 py-1.5 rounded-md font-semibold transition ${
                viewMode === 'list_only' ? 'bg-blue-600 text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {t('list_only')}
            </button>
          </div>
        </div>
      </div>

      {/* Main Explorer Body (Split View) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Map Container Column */}
        {viewMode !== 'list_only' && (
          <div className={`${viewMode === 'map_only' ? 'lg:col-span-12' : 'lg:col-span-7'}`}>
            <CityMap
              reports={filteredReports}
              selectedReport={selectedReport}
              onSelectReport={onSelectReport}
              heightClass="h-[600px]"
            />
          </div>
        )}

        {/* Reports Feed Column */}
        {viewMode !== 'map_only' && (
          <div
            className={`${
              viewMode === 'list_only'
                ? 'lg:col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
                : 'lg:col-span-5 space-y-4 max-h-[600px] overflow-y-auto pr-1'
            }`}
          >
            {filteredReports.map((report) => {
              const isBreached = report.sla?.isBreached;
              const isResolved = report.status === 'verified_closed';
              const isSelected = selectedReport?.id === report.id;

              return (
                <div
                  key={report.id}
                  onClick={() => onSelectReport(report)}
                  className={`bg-white border rounded-xl p-4 cursor-pointer transition-all hover:border-blue-500 group shadow-sm ${
                    isSelected
                      ? 'border-blue-600 ring-2 ring-blue-500/20 bg-blue-50/20'
                      : 'border-gray-200 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    {/* Thumbnail */}
                    <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0 border border-gray-200 bg-gray-100">
                      <img
                        src={report.photoUrl}
                        alt={report.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                      <div className="absolute top-1 left-1 bg-gray-900/90 text-white font-extrabold text-[10px] px-1.5 py-0.5 rounded shadow">
                        {report.severityScore}/10
                      </div>
                    </div>

                    {/* Report Text Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-gray-100 text-gray-600 border border-gray-200">
                          {report.category.replace('_', ' ')}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            isResolved
                              ? 'bg-green-100 text-green-700'
                              : isBreached
                              ? 'bg-red-100 text-red-700 animate-pulse'
                              : report.severity === 'Critical'
                              ? 'bg-red-100 text-red-700'
                              : report.severity === 'High'
                              ? 'bg-orange-100 text-orange-700'
                              : 'bg-blue-100 text-blue-700'
                          }`}
                        >
                          {isResolved ? 'RESOLVED' : isBreached ? 'SLA OVERDUE' : `${report.sla.hoursRemaining}h SLA`}
                        </span>
                      </div>

                      <h3 className="text-xs font-bold text-gray-900 group-hover:text-blue-600 transition truncate">
                        {report.title}
                      </h3>

                      <p className="text-[11px] text-gray-500 line-clamp-2 mt-0.5">
                        {report.description}
                      </p>

                      <div className="flex items-center gap-1.5 text-[11px] text-gray-400 mt-2">
                        <MapPin className="w-3 h-3 text-gray-400 shrink-0" />
                        <span className="truncate">{report.location.address}</span>
                      </div>

                      {/* If Resolved: Show Reporter Rating & Approval Badge */}
                      {isResolved && (
                        <div className="flex items-center gap-2 mt-2 pt-2 border-t border-gray-100 flex-wrap">
                          {report.resolutionFeedback && (
                            <span className="flex items-center gap-1 text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                              <span>{report.resolutionFeedback.rating}.0 / 5.0 Reporter Rating</span>
                            </span>
                          )}
                          {((report.resolutionUpvotes || 0) + (report.resolutionDownvotes || 0)) > 0 && (
                            <span className="text-[10px] font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded border border-green-200">
                              👍 {Math.round(((report.resolutionUpvotes || 0) / ((report.resolutionUpvotes || 0) + (report.resolutionDownvotes || 0))) * 100)}% Community Approval
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="flex items-center justify-between border-t border-gray-100 pt-3 mt-3 text-xs">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onUpvote(report.id);
                        }}
                        className="flex items-center gap-1 px-2.5 py-1 rounded bg-gray-100 hover:bg-blue-50 text-gray-700 hover:text-blue-700 border border-gray-200 transition font-semibold text-[11px]"
                      >
                        <ThumbsUp className="w-3 h-3 text-blue-600" />
                        <span>{report.upvotes}</span>
                      </button>
                      <span className="text-[11px] text-blue-600 font-mono font-medium">
                        {report.trackingCode}
                      </span>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onTrackReport(report.trackingCode);
                      }}
                      className="flex items-center gap-1 text-[11px] font-bold text-blue-600 hover:text-blue-800 transition"
                    >
                      <span>Track Status</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}

            {filteredReports.length === 0 && (
              <div className="py-16 text-center bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <p className="text-xs font-bold text-gray-600">No matching infrastructure reports found.</p>
                <p className="text-[11px] text-gray-400 mt-1">Try broadening your search or filters.</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Selected Report Detailed Drawer Modal */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-xs overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col text-gray-900">
            {/* Drawer Header */}
            <div className="bg-gray-50 p-6 border-b border-gray-200 flex items-start justify-between shrink-0">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-blue-600">
                    {selectedReport.id}
                  </span>
                  <span className="text-gray-300">•</span>
                  <span className="text-xs uppercase font-bold text-gray-500">
                    {selectedReport.category.replace('_', ' ')}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-gray-900 mt-1">{selectedReport.title}</h2>
                <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-gray-400" />
                  <span>{selectedReport.location.address}, {selectedReport.location.neighborhood}</span>
                </div>
              </div>

              <button
                onClick={onCloseSelectedReport}
                className="p-2 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-200 transition"
              >
                ✕
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              {/* Photo & Severity Breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <img
                  src={selectedReport.photoUrl}
                  alt={selectedReport.title}
                  className="w-full h-48 rounded-xl object-cover border border-gray-200"
                />

                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                    <span className="text-gray-500 font-semibold">Assigned Department:</span>
                    <span className="font-bold text-gray-900 truncate max-w-[150px]">
                      {selectedReport.department}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                    <span className="text-gray-500 font-semibold">Severity Rating:</span>
                    <span className="font-bold text-orange-600">
                      {selectedReport.severity} ({selectedReport.severityScore}/10)
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                    <span className="text-gray-500 font-semibold">SLA Window:</span>
                    <span className="font-semibold text-gray-700">
                      {selectedReport.sla.deadlineHours} Hours
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 font-semibold">Supporters:</span>
                    <span className="font-bold text-blue-600">
                      👍 {selectedReport.upvotes} Citizens
                    </span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Citizen Hazard Report
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {selectedReport.description}
                </p>
              </div>

              {/* SMS Dispatch Status & Phone Simulator trigger */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50/70 p-3.5 rounded-xl border border-blue-200 flex items-center justify-between flex-wrap gap-2 text-xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-blue-600/10 text-blue-700 flex items-center justify-center shrink-0">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 flex items-center gap-1.5">
                      <span>Real-time SMS Telemetry</span>
                      <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded">
                        Active
                      </span>
                    </div>
                    <div className="text-[11px] text-gray-500">
                      Simulated carrier alerts broadcasted upon each milestone.
                    </div>
                  </div>
                </div>

                {onOpenSmsSimulator && (
                  <button
                    type="button"
                    onClick={() => {
                      onCloseSelectedReport();
                      onOpenSmsSimulator(selectedReport.id);
                    }}
                    className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg shadow-2xs transition flex items-center gap-1"
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>View on Phone</span>
                  </button>
                )}
              </div>

              {/* Before/After Viewer if Resolved */}
              {(selectedReport.status === 'work_completed' ||
                selectedReport.status === 'verified_closed') && (
                <>
                  <BeforeAfterViewer report={selectedReport} isSupervisor={false} />
                  {onSubmitFeedback && onResolutionVote && (
                    <ResolutionFeedbackCard
                      report={selectedReport}
                      onSubmitFeedback={onSubmitFeedback}
                      onResolutionVote={onResolutionVote}
                      isReporter={false}
                    />
                  )}
                </>
              )}

              {/* Timeline */}
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-3">
                <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                  Timeline of Actions
                </h4>
                <div className="space-y-3">
                  {selectedReport.timeline.map((event, i) => (
                    <div key={event.id || i} className="flex items-start gap-2.5 text-xs">
                      <div className="w-2 h-2 rounded-full bg-blue-600 mt-1.5 shrink-0"></div>
                      <div>
                        <div className="font-bold text-gray-900">{event.title}</div>
                        <p className="text-[11px] text-gray-600 mt-0.5">{event.notes}</p>
                        <span className="text-[10px] text-gray-400">
                          {new Date(event.timestamp).toLocaleString()} • {event.actor}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-gray-50 p-4 border-t border-gray-200 flex items-center justify-between shrink-0">
              <button
                onClick={() => {
                  onUpvote(selectedReport.id);
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-gray-300 hover:bg-gray-50 text-gray-800 font-semibold text-xs shadow-xs transition"
              >
                <ThumbsUp className="w-4 h-4 text-blue-600" />
                <span>Upvote Priority (+1)</span>
              </button>

              <button
                onClick={() => {
                  onCloseSelectedReport();
                  onTrackReport(selectedReport.trackingCode);
                }}
                className="flex items-center gap-2 px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-sm transition"
              >
                <span>Open Full Tracker</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
