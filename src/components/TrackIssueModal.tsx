import React, { useState } from 'react';
import {
  Search,
  X,
  Clock,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Building2,
  Truck,
  Shield,
  Bell,
  ThumbsUp,
  Share2,
  Calendar,
  Layers,
  Smartphone,
  Send,
} from 'lucide-react';
import { Report, ReportStatus } from '../types';
import { BeforeAfterViewer } from './BeforeAfterViewer';
import { ResolutionFeedbackCard } from './ResolutionFeedbackCard';

interface TrackIssueModalProps {
  isOpen: boolean;
  onClose: () => void;
  reports: Report[];
  onUpvote: (reportId: string) => void;
  onSubmitFeedback?: (
    reportId: string,
    rating: number,
    comment: string,
    reporterName?: string,
    tags?: string[]
  ) => Promise<void>;
  onResolutionVote?: (reportId: string, vote: 'up' | 'down') => Promise<void>;
  initialTrackingCode?: string;
  onOpenSmsSimulator?: (reportId?: string) => void;
}

const STAGES: { status: ReportStatus; label: string; desc: string }[] = [
  { status: 'submitted', label: 'Submitted', desc: 'Citizen report received & queued' },
  { status: 'triaged', label: 'AI Triaged', desc: 'Severity scored & department assigned' },
  { status: 'crew_dispatched', label: 'Dispatched', desc: 'Field crew assigned & en route' },
  { status: 'in_progress', label: 'In Progress', desc: 'Repairs active on-site' },
  { status: 'work_completed', label: 'Repaired', desc: 'Work finished, photo logged' },
  { status: 'verified_closed', label: 'Verified & Closed', desc: 'Quality inspected & closed' },
];

export const TrackIssueModal: React.FC<TrackIssueModalProps> = ({
  isOpen,
  onClose,
  reports,
  onUpvote,
  onSubmitFeedback,
  onResolutionVote,
  initialTrackingCode = '',
  onOpenSmsSimulator,
}) => {
  const [searchQuery, setSearchQuery] = useState(initialTrackingCode || '');
  const [subscribed, setSubscribed] = useState(false);
  const [notificationPhone, setNotificationPhone] = useState('+91 ');
  const [isSubscribing, setIsSubscribing] = useState(false);

  if (!isOpen) return null;

  const currentReport = reports.find(
    (r) =>
      r.id.toLowerCase() === searchQuery.toLowerCase().trim() ||
      r.trackingCode.toLowerCase() === searchQuery.toLowerCase().trim()
  );

  const getStageIndex = (status: ReportStatus) => {
    switch (status) {
      case 'submitted':
        return 0;
      case 'triaged':
        return 1;
      case 'crew_dispatched':
        return 2;
      case 'in_progress':
        return 3;
      case 'work_completed':
        return 4;
      case 'verified_closed':
        return 5;
      default:
        return 1;
    }
  };

  const currentStageIndex = currentReport ? getStageIndex(currentReport.status) : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col text-gray-900">
        {/* Modal Header */}
        <div className="bg-[#1E293B] p-6 border-b border-slate-700 flex items-center justify-between shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-400/30">
                Public Progress Tracking
              </span>
            </div>
            <h2 className="text-xl font-bold text-white mt-1">Track Infrastructure Ticket</h2>
            <p className="text-xs text-slate-300">
              Live status updates, crew dispatch milestones, and resolution inspection.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-5 bg-gray-50 border-b border-gray-200 shrink-0">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Ticket ID (e.g. RPT-2026-901) or PIN (e.g. CP-9014)..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Quick Ticket Suggestions */}
          <div className="flex items-center gap-2 mt-3 flex-wrap text-xs">
            <span className="text-[11px] text-gray-500 font-semibold">Quick sample tickets:</span>
            {reports.slice(0, 4).map((r) => (
              <button
                key={r.id}
                onClick={() => setSearchQuery(r.trackingCode)}
                className={`px-2.5 py-1 rounded-md border text-[11px] font-mono transition ${
                  searchQuery === r.trackingCode || searchQuery === r.id
                    ? 'bg-blue-600 text-white border-blue-600 font-bold shadow-xs'
                    : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                {r.trackingCode} ({r.category.replace('_', ' ')})
              </button>
            ))}
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {currentReport ? (
            <>
              {/* Ticket Overview Header Card */}
              <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 space-y-4">
                <div className="flex items-start justify-between flex-wrap gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-blue-600">
                        {currentReport.id}
                      </span>
                      <span className="text-gray-300">•</span>
                      <span className="text-xs text-gray-500">PIN: {currentReport.trackingCode}</span>
                    </div>
                    <h3 className="text-base font-bold text-gray-900 mt-1">
                      {currentReport.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                      <span>{currentReport.location.address}, {currentReport.location.neighborhood}</span>
                    </div>
                  </div>

                  {/* Upvote & Share */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onUpvote(currentReport.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-gray-100 text-gray-700 text-xs font-bold border border-gray-200 shadow-xs transition"
                    >
                      <ThumbsUp className="w-3.5 h-3.5 text-blue-600" />
                      <span>{currentReport.upvotes} Supporters</span>
                    </button>
                  </div>
                </div>

                {/* SLA Countdown & Status Pill */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                  <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-xs">
                    <span className="text-[10px] text-gray-500 block font-semibold">
                      Current Status
                    </span>
                    <span className="text-sm font-bold text-green-700 mt-0.5 block uppercase">
                      {currentReport.status.replace('_', ' ')}
                    </span>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-xs">
                    <span className="text-[10px] text-gray-500 block font-semibold">
                      SLA Countdown
                    </span>
                    <span
                      className={`text-sm font-bold mt-0.5 block ${
                        currentReport.sla.isBreached ? 'text-red-600' : 'text-amber-600'
                      }`}
                    >
                      {currentReport.sla.isBreached
                        ? 'BREACHED OVERDUE'
                        : `${currentReport.sla.hoursRemaining}h Remaining`}
                    </span>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-xs">
                    <span className="text-[10px] text-gray-500 block font-semibold">
                      Department
                    </span>
                    <span className="text-xs font-bold text-gray-900 mt-0.5 block truncate">
                      {currentReport.department}
                    </span>
                  </div>
                </div>
              </div>

              {/* Step Progress Milestone Bar */}
              <div className="bg-gray-50 p-5 rounded-xl border border-gray-200">
                <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-4">
                  Resolution Progress Workflow
                </h4>

                <div className="relative">
                  {/* Progress Line */}
                  <div className="absolute top-4 left-4 right-4 h-1 bg-gray-200 -z-0">
                    <div
                      className="h-full bg-blue-600 transition-all duration-500"
                      style={{ width: `${(currentStageIndex / (STAGES.length - 1)) * 100}%` }}
                    ></div>
                  </div>

                  {/* Stage Markers */}
                  <div className="grid grid-cols-6 relative z-10 text-center gap-1">
                    {STAGES.map((stg, idx) => {
                      const isPastOrCurrent = idx <= currentStageIndex;
                      const isCurrent = idx === currentStageIndex;

                      return (
                        <div key={stg.status} className="flex flex-col items-center">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition shadow-xs ${
                              isCurrent
                                ? 'bg-blue-600 text-white ring-4 ring-blue-100'
                                : isPastOrCurrent
                                ? 'bg-green-600 text-white'
                                : 'bg-gray-200 text-gray-500'
                            }`}
                          >
                            {isPastOrCurrent && !isCurrent ? (
                              <CheckCircle2 className="w-4 h-4" />
                            ) : (
                              idx + 1
                            )}
                          </div>
                          <span
                            className={`text-[10px] font-bold mt-2 leading-tight ${
                              isCurrent
                                ? 'text-blue-600'
                                : isPastOrCurrent
                                ? 'text-gray-900'
                                : 'text-gray-500'
                            }`}
                          >
                            {stg.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Assigned Crew Box */}
              {currentReport.assignedCrew && (
                <div className="bg-gray-50 p-4.5 rounded-xl border border-gray-200 flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-blue-100 text-blue-600 border border-blue-200">
                      <Truck className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-blue-600 uppercase font-bold tracking-wider">
                        Assigned Field Unit
                      </span>
                      <h4 className="text-xs font-bold text-gray-900">
                        {currentReport.assignedCrew.unitName}
                      </h4>
                      <p className="text-[11px] text-gray-500">
                        Crew Lead: {currentReport.assignedCrew.crewLead} • Unit ID:{' '}
                        {currentReport.assignedCrew.crewId}
                      </p>
                    </div>
                  </div>

                  <div className="text-right text-xs">
                    <span className="text-gray-500 text-[11px]">Contact Dispatch:</span>
                    <div className="font-mono font-bold text-gray-900">
                      {currentReport.assignedCrew.contactNumber || '(555) 019-3120'}
                    </div>
                  </div>
                </div>
              )}

              {/* Before/After Viewer if Resolved */}
              {(currentReport.status === 'work_completed' ||
                currentReport.status === 'verified_closed') && (
                <>
                  <BeforeAfterViewer report={currentReport} isSupervisor={false} />
                  {onSubmitFeedback && onResolutionVote && (
                    <ResolutionFeedbackCard
                      report={currentReport}
                      onSubmitFeedback={onSubmitFeedback}
                      onResolutionVote={onResolutionVote}
                      isReporter={true}
                    />
                  )}
                </>
              )}

              {/* Timeline Log */}
              <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 space-y-3">
                <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                  Official Audit & Activity Log
                </h4>

                <div className="space-y-4">
                  {currentReport.timeline.map((event, i) => (
                    <div key={event.id || i} className="flex items-start gap-3 text-xs">
                      <div className="w-2 h-2 rounded-full bg-blue-600 mt-1.5 shrink-0"></div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-gray-900">{event.title}</span>
                          <span className="text-[10px] text-gray-500 font-mono">
                            {new Date(event.timestamp).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                        </div>
                        <p className="text-gray-600 text-[11px] mt-0.5">{event.notes}</p>
                        <div className="text-[10px] text-gray-500 mt-1">
                          By: <strong className="text-gray-800">{event.actor}</strong> ({event.actorRole})
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SMS Citizen Notification Box */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50/70 p-4 rounded-xl border border-blue-200 flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-600/20 flex items-center justify-center text-blue-700 shrink-0">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900 flex items-center gap-2">
                      Citizen SMS Alert Subscription
                      <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded border border-emerald-300">
                        TRAI Verified
                      </span>
                    </div>
                    <div className="text-[11px] text-gray-600">
                      Receive real-time SMS updates from <strong className="text-blue-900">VK-GOVPUL</strong> at every status change (In Progress, Resolved, Closed).
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {onOpenSmsSimulator && (
                    <button
                      type="button"
                      onClick={() => onOpenSmsSimulator(currentReport.id)}
                      className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-blue-700 font-semibold text-xs border border-blue-300 shadow-2xs transition flex items-center gap-1.5"
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                      <span>Open SMS Simulator</span>
                    </button>
                  )}

                  {subscribed || currentReport.smsAlertsEnabled ? (
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-300 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> SMS Alerts Active
                    </span>
                  ) : (
                    <div className="flex items-center gap-2">
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={notificationPhone}
                        onChange={(e) => setNotificationPhone(e.target.value)}
                        className="w-36 px-2.5 py-1.5 bg-white border border-gray-300 rounded-lg text-xs text-gray-900 focus:outline-none focus:border-blue-500 font-mono"
                      />
                      <button
                        type="button"
                        disabled={isSubscribing}
                        onClick={async () => {
                          setIsSubscribing(true);
                          try {
                            await fetch(`/api/reports/${currentReport.id}`, {
                              method: 'PATCH',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({
                                smsAlertsEnabled: true,
                                smsRecipientPhone: notificationPhone.trim() || '+91 98765 43210',
                              }),
                            });
                            setSubscribed(true);
                          } catch (e) {
                            console.error(e);
                            setSubscribed(true);
                          } finally {
                            setIsSubscribing(false);
                          }
                        }}
                        className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-xs transition flex items-center gap-1"
                      >
                        <Send className="w-3 h-3" />
                        <span>{isSubscribing ? 'Subscribing...' : 'Subscribe'}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="py-16 text-center space-y-3">
              <AlertCircle className="w-10 h-10 text-gray-400 mx-auto" />
              <h3 className="text-sm font-bold text-gray-900">No Ticket Found for "{searchQuery}"</h3>
              <p className="text-xs text-gray-500 max-w-sm mx-auto">
                Check the tracking code or click on one of the sample tickets above to test live tracking.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
