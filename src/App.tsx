import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { PublicExplorer } from './components/PublicExplorer';
import { AdminDashboard } from './components/AdminDashboard';
import { HeatmapView } from './components/HeatmapView';
import { ReportSubmissionWizard } from './components/ReportSubmissionWizard';
import { TrackIssueModal } from './components/TrackIssueModal';
import { SmsSimulatorModal } from './components/SmsSimulatorModal';
import { SmsNotificationToast } from './components/SmsNotificationToast';
import { OfflineBanner } from './components/OfflineBanner';
import { OfflineOutboxModal } from './components/OfflineOutboxModal';
import { CitizenAiChatAssistant } from './components/CitizenAiChatAssistant';
import { OfflineSyncProvider, useOfflineSync } from './context/OfflineSyncContext';
import { Report, ReportStatus, SmsNotification, IndiaSettlement, ReportCategory } from './types';
import { INDIA_SETTLEMENTS } from './utils/indiaGeo';
import {
  Sparkles,
  ShieldAlert,
  CheckCircle2,
  AlertCircle,
  Truck,
  Building2,
  Layers,
  MapPin,
  Flame,
  Smartphone,
} from 'lucide-react';

function CivicPulseMain() {
  const { isOnline, registerSyncCallback, updateCachedReports, cachedReports } = useOfflineSync();
  const [activeTab, setActiveTab] = useState<
    'citizen_portal' | 'admin_dashboard' | 'heatmap_analytics' | 'track_issue'
  >('citizen_portal');

  const [reports, setReports] = useState<Report[]>([]);
  const [smsNotifications, setSmsNotifications] = useState<SmsNotification[]>([]);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Modal controls
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isTrackModalOpen, setIsTrackModalOpen] = useState(false);
  const [isOfflineOutboxOpen, setIsOfflineOutboxOpen] = useState(false);
  const [trackSearchCode, setTrackSearchCode] = useState('');

  // AI Citizen Assistant controls
  const [isAiChatOpen, setIsAiChatOpen] = useState(false);
  const [aiReportPrefill, setAiReportPrefill] = useState<{
    category?: ReportCategory;
    title?: string;
    description?: string;
  } | undefined>(undefined);
  const [currentSettlement, setCurrentSettlement] = useState<IndiaSettlement>(
    INDIA_SETTLEMENTS.find((s) => s.id === 'ka-bengaluru') || INDIA_SETTLEMENTS[0]
  );

  // SMS Simulator modal & toast
  const [isSmsSimulatorOpen, setIsSmsSimulatorOpen] = useState(false);
  const [selectedSmsNotification, setSelectedSmsNotification] = useState<SmsNotification | null>(null);
  const [activeSmsToast, setActiveSmsToast] = useState<SmsNotification | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Toast notification state
  const [toastMessage, setToastMessage] = useState<{
    title: string;
    description: string;
    type: 'success' | 'info' | 'warning';
  } | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);

  const playSmsTone = () => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const now = ctx.currentTime;
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(587.33, now); // D5
      osc1.frequency.setValueAtTime(880, now + 0.1); // A5

      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(1174.66, now); // D6
      osc2.frequency.setValueAtTime(1760, now + 0.1); // A6

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.35);
      osc2.stop(now + 0.35);
    } catch (e) {
      // benign audio error
    }
  };

  const showToast = (
    title: string,
    description: string,
    type: 'success' | 'info' | 'warning' = 'info'
  ) => {
    setToastMessage({ title, description, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // Fetch reports from backend (with offline cache fallback)
  const fetchReports = async () => {
    try {
      const res = await fetch('/api/reports');
      const data = await res.json();
      if (data.reports) {
        setReports(data.reports);
        updateCachedReports(data.reports);
      }
    } catch (err) {
      console.warn('Network error fetching reports, falling back to local storage cache:', err);
      if (cachedReports && cachedReports.length > 0) {
        setReports(cachedReports);
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch SMS history
  const fetchSmsNotifications = async () => {
    try {
      const res = await fetch('/api/notifications/sms');
      const data = await res.json();
      if (data.notifications) {
        setSmsNotifications(data.notifications);
      }
    } catch (err) {
      console.warn('Could not fetch SMS history in offline mode:', err);
    }
  };

  useEffect(() => {
    fetchReports();
    fetchSmsNotifications();
  }, []);

  // Listen for auto-synced reports from offline background processor
  useEffect(() => {
    const unregister = registerSyncCallback((newReport, smsAlert) => {
      setReports((prev) => {
        const next = [newReport, ...prev.filter((r) => r.id !== newReport.id)];
        updateCachedReports(next);
        return next;
      });

      if (smsAlert) {
        setSmsNotifications((prev) => [smsAlert, ...prev.filter((n) => n.id !== smsAlert.id)]);
        setActiveSmsToast(smsAlert);
        playSmsTone();
      }

      showToast(
        'Offline Report Synchronized',
        `Ticket #${newReport.id} was uploaded and routed to ${newReport.department}.`,
        'success'
      );
    });

    return () => unregister();
  }, [registerSyncCallback, updateCachedReports]);

  const triggerIncomingSmsAlert = (sms?: SmsNotification) => {
    if (!sms) return;
    setSmsNotifications((prev) => [sms, ...prev.filter((n) => n.id !== sms.id)]);
    setActiveSmsToast(sms);
    playSmsTone();
  };

  // Open SMS Simulator for specific report or general
  const handleOpenSmsSimulator = (reportId?: string) => {
    if (reportId) {
      const match = smsNotifications.find(
        (n) =>
          n.reportId.toLowerCase() === reportId.toLowerCase() ||
          n.trackingCode.toLowerCase() === reportId.toLowerCase()
      );
      setSelectedSmsNotification(match || null);
    } else {
      setSelectedSmsNotification(smsNotifications[0] || null);
    }
    setIsSmsSimulatorOpen(true);
  };

  // Upvote report handler
  const handleUpvote = async (reportId: string) => {
    try {
      const res = await fetch(`/api/reports/${reportId}/upvote`, {
        method: 'POST',
      });
      const data = await res.json();
      if (data.report) {
        setReports((prev) => prev.map((r) => (r.id === reportId ? data.report : r)));
        if (selectedReport?.id === reportId) {
          setSelectedReport(data.report);
        }
        showToast(
          'Priority Upvoted',
          `Added community weight (+1) to Ticket #${reportId}.`,
          'success'
        );
      }
    } catch (err) {
      console.error('Error upvoting report:', err);
    }
  };

  // Report creation callback
  const handleReportCreated = (newReport: Report, smsAlert?: SmsNotification) => {
    setReports((prev) => [newReport, ...prev]);
    showToast(
      'Incident Dispatched',
      `Report lodged successfully as Ticket #${newReport.id}.`,
      'success'
    );
    if (smsAlert) {
      triggerIncomingSmsAlert(smsAlert);
    } else {
      fetchSmsNotifications();
    }
  };

  // Update report status (e.g. from Admin Dashboard or Field Crew)
  const handleUpdateReportStatus = async (
    reportId: string,
    status: ReportStatus,
    extraData: any = {}
  ) => {
    try {
      const res = await fetch(`/api/reports/${reportId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, ...extraData }),
      });
      const data = await res.json();
      if (data.report) {
        setReports((prev) => prev.map((r) => (r.id === reportId ? data.report : r)));
        if (selectedReport?.id === reportId) {
          setSelectedReport(data.report);
        }
        showToast(
          'Status Updated',
          `Ticket #${reportId} moved to ${status.replace('_', ' ').toUpperCase()}.`,
          'info'
        );
        if (data.smsAlert) {
          triggerIncomingSmsAlert(data.smsAlert);
        } else {
          fetchSmsNotifications();
        }
      }
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  // Resolve report with photo & notes
  const handleResolveReport = async (
    reportId: string,
    resolutionPhotoUrl: string,
    resolutionNotes: string
  ) => {
    try {
      const res = await fetch(`/api/reports/${reportId}/resolve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resolutionPhotoUrl,
          resolutionNotes,
          actor: 'Field Crew Lead',
        }),
      });
      const data = await res.json();
      if (data.report) {
        setReports((prev) => prev.map((r) => (r.id === reportId ? data.report : r)));
        showToast(
          'Repair Work Completed',
          `Logged after-photo for #${reportId}. AI verification triggered.`,
          'success'
        );
        if (data.smsAlert) {
          triggerIncomingSmsAlert(data.smsAlert);
        } else {
          fetchSmsNotifications();
        }
      }
    } catch (err) {
      console.error('Error resolving report:', err);
    }
  };

  // Supervisor verification sign-off
  const handleVerifyReport = async (
    reportId: string,
    approved: boolean,
    inspectorNotes: string
  ) => {
    try {
      const res = await fetch(`/api/reports/${reportId}/verify-signoff`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          approved,
          inspectorNotes,
          inspectorName: 'Chief Inspector Sullivan',
        }),
      });
      const data = await res.json();
      if (data.report) {
        setReports((prev) => prev.map((r) => (r.id === reportId ? data.report : r)));
        showToast(
          approved ? 'Quality Approved' : 'Reopened for Rework',
          `Ticket #${reportId} ${approved ? 'verified and closed.' : 'sent back to field crew.'}`,
          approved ? 'success' : 'warning'
        );
        if (data.smsAlert) {
          triggerIncomingSmsAlert(data.smsAlert);
        } else {
          fetchSmsNotifications();
        }
      }
    } catch (err) {
      console.error('Error verifying sign-off:', err);
    }
  };

  // Run AI Verification explicitly on report
  const handleRunAiVerify = async (reportId: string) => {
    const r = reports.find((item) => item.id === reportId);
    if (!r) return;

    try {
      const res = await fetch('/api/ai/verify-resolution', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          beforePhotoUrl: r.photoUrl,
          afterPhotoUrl:
            r.resolutionPhotoUrl ||
            'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
          category: r.category,
          originalDescription: r.description,
          resolutionNotes: r.resolutionNotes || 'Repairs completed by field unit.',
        }),
      });
      const data = await res.json();
      if (data && data.score) {
        const updated = {
          ...r,
          aiVerification: data,
        };
        setReports((prev) => prev.map((item) => (item.id === reportId ? updated : item)));
        showToast(
          'AI Vision Verification Complete',
          `Quality score evaluated: ${data.score}/100 (${data.workmanshipQuality}).`,
          'success'
        );
      }
    } catch (err) {
      console.error('Error running AI verify:', err);
    }
  };

  // Submit reporter resolution feedback
  const handleSubmitFeedback = async (
    reportId: string,
    rating: number,
    comment: string,
    reporterName?: string,
    tags?: string[]
  ) => {
    try {
      const res = await fetch(`/api/reports/${reportId}/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rating,
          comment,
          reporterName,
          tags,
        }),
      });
      const data = await res.json();
      if (data.report) {
        setReports((prev) => prev.map((r) => (r.id === reportId ? data.report : r)));
        if (selectedReport?.id === reportId) {
          setSelectedReport(data.report);
        }
        showToast(
          'Citizen Review Submitted',
          `Rated ${rating}/5 Stars. Your feedback was logged to the municipal accountability audit!`,
          'success'
        );
      }
    } catch (err) {
      console.error('Error submitting feedback:', err);
    }
  };

  // Handle citizen resolution quality upvote/downvote
  const handleResolutionVote = async (reportId: string, vote: 'up' | 'down') => {
    try {
      const res = await fetch(`/api/reports/${reportId}/resolution-vote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vote,
          userId: 'usr_current_user',
        }),
      });
      const data = await res.json();
      if (data.report) {
        setReports((prev) => prev.map((r) => (r.id === reportId ? data.report : r)));
        if (selectedReport?.id === reportId) {
          setSelectedReport(data.report);
        }
        showToast(
          'Community Audit Vote Recorded',
          vote === 'up'
            ? 'Marked resolution quality as Satisfactory 👍'
            : 'Marked resolution quality as Substandard / Needs Rework 👎',
          'info'
        );
      }
    } catch (err) {
      console.error('Error voting on resolution:', err);
    }
  };

  // Open Tracker with pre-filled tracking PIN
  const handleOpenTrackerWithCode = (code: string) => {
    setTrackSearchCode(code);
    setIsTrackModalOpen(true);
  };

  // Breached & active counts
  const activeCount = reports.filter((r) => r.status !== 'verified_closed').length;
  const breachedCount = reports.filter(
    (r) => r.sla.isBreached && r.status !== 'verified_closed'
  ).length;

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-gray-900 flex flex-col selection:bg-blue-600 selection:text-white font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 left-5 z-[9999] animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div
            className={`p-4 rounded-xl shadow-xl border flex items-start gap-3 max-w-sm backdrop-blur-md bg-white ${
              toastMessage.type === 'success'
                ? 'border-emerald-300 text-gray-900 shadow-emerald-500/10'
                : toastMessage.type === 'warning'
                ? 'border-amber-300 text-gray-900 shadow-amber-500/10'
                : 'border-blue-300 text-gray-900 shadow-blue-500/10'
            }`}
          >
            <div
              className={`p-1.5 rounded-lg shrink-0 ${
                toastMessage.type === 'success'
                  ? 'bg-emerald-100 text-emerald-700'
                  : toastMessage.type === 'warning'
                  ? 'bg-amber-100 text-amber-700'
                  : 'bg-blue-100 text-blue-700'
              }`}
            >
              {toastMessage.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4" />
              ) : toastMessage.type === 'warning' ? (
                <AlertCircle className="w-4 h-4" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
            </div>
            <div>
              <h4 className="text-xs font-bold text-gray-900">{toastMessage.title}</h4>
              <p className="text-[11px] text-gray-600 mt-0.5">{toastMessage.description}</p>
            </div>
          </div>
        </div>
      )}

      {/* Real-time SMS Notification Toast Pop-up */}
      <SmsNotificationToast
        notification={activeSmsToast}
        onDismiss={() => setActiveSmsToast(null)}
        onOpenPhoneSimulator={(notif) => {
          setSelectedSmsNotification(notif);
          setIsSmsSimulatorOpen(true);
        }}
        onTrackReport={handleOpenTrackerWithCode}
      />

      {/* Main Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenReportModal={() => setIsReportModalOpen(true)}
        onOpenTrackModal={() => setIsTrackModalOpen(true)}
        onOpenSmsSimulator={() => handleOpenSmsSimulator()}
        onOpenOfflineOutbox={() => setIsOfflineOutboxOpen(true)}
        onOpenAiAssistant={() => setIsAiChatOpen(true)}
        smsCount={smsNotifications.length}
        activeIncidentsCount={activeCount}
        breachedCount={breachedCount}
      />

      {/* Offline Connectivity & Outbox Banner */}
      <OfflineBanner onOpenOutbox={() => setIsOfflineOutboxOpen(true)} />

      {/* Main App Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {isLoading ? (
          <div className="py-24 flex flex-col items-center justify-center space-y-4">
            <div className="w-12 h-12 rounded-full border-4 border-blue-200 border-t-blue-600 animate-spin"></div>
            <div className="text-xs font-bold text-gray-500 tracking-wider uppercase">
              Connecting to Municipal Operations Network...
            </div>
          </div>
        ) : (
          <>
            {/* VIEW 1: PUBLIC CITIZEN PORTAL */}
            {activeTab === 'citizen_portal' && (
              <PublicExplorer
                reports={reports}
                selectedReport={selectedReport}
                onSelectReport={(r) => setSelectedReport(r)}
                onCloseSelectedReport={() => setSelectedReport(null)}
                onUpvote={handleUpvote}
                onSubmitFeedback={handleSubmitFeedback}
                onResolutionVote={handleResolutionVote}
                onOpenReportModal={() => setIsReportModalOpen(true)}
                onTrackReport={handleOpenTrackerWithCode}
                onOpenSmsSimulator={handleOpenSmsSimulator}
              />
            )}

            {/* VIEW 2: MUNICIPAL ADMIN DASHBOARD */}
            {activeTab === 'admin_dashboard' && (
              <AdminDashboard
                reports={reports}
                smsNotifications={smsNotifications}
                onUpdateReportStatus={handleUpdateReportStatus}
                onResolveReport={handleResolveReport}
                onVerifyReport={handleVerifyReport}
                onRunAiVerify={handleRunAiVerify}
                onSelectReport={(r) => setSelectedReport(r)}
                onOpenSmsSimulator={handleOpenSmsSimulator}
                onRefreshSms={fetchSmsNotifications}
              />
            )}

            {/* VIEW 3: SPATIAL HEATMAP & CHRONIC HOTSPOTS */}
            {activeTab === 'heatmap_analytics' && (
              <HeatmapView
                reports={reports}
                onSelectReport={(r) => {
                  setSelectedReport(r);
                  setActiveTab('citizen_portal');
                }}
              />
            )}
          </>
        )}
      </main>

      {/* Report Submission Wizard Modal */}
      <ReportSubmissionWizard
        isOpen={isReportModalOpen}
        onClose={() => {
          setIsReportModalOpen(false);
          setAiReportPrefill(undefined);
        }}
        reports={reports}
        onReportCreated={handleReportCreated}
        onUpvoteExisting={(id) => handleUpvote(id)}
        onOpenSmsSimulator={handleOpenSmsSimulator}
        onOpenOfflineOutbox={() => setIsOfflineOutboxOpen(true)}
        prefillData={aiReportPrefill}
      />

      {/* Track Ticket Modal */}
      <TrackIssueModal
        isOpen={isTrackModalOpen}
        onClose={() => setIsTrackModalOpen(false)}
        reports={reports}
        onUpvote={handleUpvote}
        onSubmitFeedback={handleSubmitFeedback}
        onResolutionVote={handleResolutionVote}
        initialTrackingCode={trackSearchCode}
        onOpenSmsSimulator={handleOpenSmsSimulator}
      />

      {/* Citizen SMS Phone Simulator Modal */}
      <SmsSimulatorModal
        isOpen={isSmsSimulatorOpen}
        onClose={() => setIsSmsSimulatorOpen(false)}
        notifications={smsNotifications}
        selectedNotification={selectedSmsNotification}
        onTrackReport={handleOpenTrackerWithCode}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
      />

      {/* Offline Outbox & Queue Manager Modal */}
      <OfflineOutboxModal
        isOpen={isOfflineOutboxOpen}
        onClose={() => setIsOfflineOutboxOpen(false)}
        onResumeDraft={() => setIsReportModalOpen(true)}
        onOpenReport={handleOpenTrackerWithCode}
      />

      {/* Floating Citizen AI Chat Assistant */}
      <CitizenAiChatAssistant
        isOpen={isAiChatOpen}
        onToggleOpen={() => setIsAiChatOpen((prev) => !prev)}
        onOpenReportWizard={(prefill) => {
          setAiReportPrefill(prefill);
          setIsReportModalOpen(true);
        }}
        onOpenTrackModal={(code) => {
          if (code) setTrackSearchCode(code);
          setIsTrackModalOpen(true);
        }}
        activeSettlement={currentSettlement}
        onSelectSettlement={(s) => setCurrentSettlement(s)}
      />

      {/* Global Footer */}
      <footer className="border-t border-gray-200 bg-white py-6 px-4 text-xs text-gray-500 mt-auto">
        <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-gray-800">CivicPulse</span>
            <span>• Next-Generation Municipal Infrastructure & Accountability Platform</span>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-gray-500">
            <span>SLA Standard: City Charter § 14-B</span>
            <span>•</span>
            <span>Automated AI Triage</span>
            <span>•</span>
            <span>TRAI DLT SMS Notifications</span>
            <span>•</span>
            <span>Offline Resilience & Sync</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <OfflineSyncProvider>
      <CivicPulseMain />
    </OfflineSyncProvider>
  );
}

