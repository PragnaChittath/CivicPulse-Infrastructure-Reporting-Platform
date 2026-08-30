import React, { useState } from 'react';
import {
  X,
  Wifi,
  WifiOff,
  RefreshCw,
  Clock,
  CheckCircle2,
  AlertCircle,
  Trash2,
  UploadCloud,
  FileText,
  MapPin,
  Camera,
  Layers,
  ArrowRight,
  Shield,
  Smartphone,
  ExternalLink,
  Sparkles,
  Database,
  Radio,
} from 'lucide-react';
import { useOfflineSync } from '../context/OfflineSyncContext';
import { OfflineQueuedReport } from '../types';

interface OfflineOutboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  onResumeDraft?: () => void;
  onOpenReport?: (reportId: string) => void;
}

export const OfflineOutboxModal: React.FC<OfflineOutboxModalProps> = ({
  isOpen,
  onClose,
  onResumeDraft,
  onOpenReport,
}) => {
  const {
    isOnline,
    isSimulatedOffline,
    toggleSimulateOffline,
    queuedReports,
    pendingCount,
    isSyncing,
    lastSyncTime,
    lastSyncResult,
    syncQueueNow,
    removeQueuedItem,
    clearSyncedItems,
    activeDraft,
    clearDraft,
  } = useOfflineSync();

  const [selectedTab, setSelectedTab] = useState<'queue' | 'draft' | 'diagnostics'>('queue');
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [syncFeedback, setSyncFeedback] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSyncNow = async () => {
    setSyncFeedback(null);
    const result = await syncQueueNow();
    if (result.total === 0) {
      setSyncFeedback('No pending reports to sync.');
    } else if (result.failedCount === 0) {
      setSyncFeedback(`Successfully synchronized all ${result.syncedCount} offline report(s)!`);
    } else {
      setSyncFeedback(`Synced ${result.syncedCount} item(s). ${result.failedCount} failed to sync.`);
    }
  };

  const selectedItem =
    queuedReports.find((r) => r.id === selectedReportId) || queuedReports[0] || null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden my-8 text-slate-900">
        {/* Header */}
        <div className="bg-[#1E293B] text-white border-b border-slate-700 p-5 sm:p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center border shadow-xs ${
                isOnline
                  ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                  : 'bg-amber-500/20 text-amber-400 border-amber-500/30 animate-pulse'
              }`}
            >
              {isOnline ? <Wifi className="w-5 h-5" /> : <WifiOff className="w-5 h-5" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold text-white leading-tight">
                  Offline Outbox & Caching Center
                </h3>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${
                    isOnline
                      ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700/60'
                      : 'bg-amber-950/80 text-amber-300 border-amber-700/60'
                  }`}
                >
                  {isOnline ? 'Online (Ready to Sync)' : 'Offline Mode'}
                </span>
                {isSimulatedOffline && (
                  <span className="bg-purple-900/60 text-purple-200 border border-purple-700 text-[10px] px-1.5 py-0.5 rounded font-mono">
                    Simulated
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                Draft, store, and automatically sync citizen reports in zero-connectivity environments.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSyncNow}
              disabled={isSyncing || !isOnline || pendingCount === 0}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-xs transition ${
                isSyncing || !isOnline || pendingCount === 0
                  ? 'bg-slate-800 text-slate-400 border border-slate-700 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-500 text-white border border-blue-500 active:scale-95'
              }`}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Syncing...' : 'Sync Queue Now'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-5 text-xs font-semibold justify-between items-center">
          <div className="flex gap-4">
            <button
              onClick={() => setSelectedTab('queue')}
              className={`py-3 flex items-center gap-2 border-b-2 transition ${
                selectedTab === 'queue'
                  ? 'border-blue-600 text-blue-600 font-bold'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              <UploadCloud className="w-4 h-4" />
              <span>Offline Outbox</span>
              {pendingCount > 0 && (
                <span className="bg-amber-500 text-white text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                  {pendingCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setSelectedTab('draft')}
              className={`py-3 flex items-center gap-2 border-b-2 transition ${
                selectedTab === 'draft'
                  ? 'border-blue-600 text-blue-600 font-bold'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Active Draft</span>
              {activeDraft && (
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
              )}
            </button>

            <button
              onClick={() => setSelectedTab('diagnostics')}
              className={`py-3 flex items-center gap-2 border-b-2 transition ${
                selectedTab === 'diagnostics'
                  ? 'border-blue-600 text-blue-600 font-bold'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              <Radio className="w-4 h-4" />
              <span>Connectivity & Simulation</span>
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-[11px] text-slate-500">
            <span>Storage: IndexedDB + LocalStorage</span>
          </div>
        </div>

        {/* Sync Feedback Message */}
        {syncFeedback && (
          <div className="bg-blue-50 border-b border-blue-200 px-5 py-2 text-xs text-blue-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-600" />
              <span>{syncFeedback}</span>
            </div>
            <button
              onClick={() => setSyncFeedback(null)}
              className="text-blue-500 hover:text-blue-700 text-xs font-bold"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* TAB 1: Outbox Queue */}
        {selectedTab === 'queue' && (
          <div className="p-5 sm:p-6 min-h-[380px]">
            {queuedReports.length === 0 ? (
              <div className="py-16 text-center">
                <div className="w-16 h-16 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center mx-auto mb-3 text-slate-400">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                </div>
                <h4 className="text-base font-bold text-slate-800">All Reports Synchronized</h4>
                <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
                  Your offline outbox is empty. Whenever you submit a report without internet access,
                  it will be securely cached here and automatically uploaded upon reconnecting.
                </p>
                <div className="mt-5 flex items-center justify-center gap-3">
                  <button
                    onClick={toggleSimulateOffline}
                    className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg border border-slate-300 transition flex items-center gap-1.5"
                  >
                    <Radio className="w-3.5 h-3.5 text-slate-500" />
                    <span>{isSimulatedOffline ? 'Disable Offline Simulation' : 'Test Offline Mode'}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Left: Queue List */}
                <div className="lg:col-span-5 space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Stored Items ({queuedReports.length})
                    </span>
                    {queuedReports.some((r) => r.syncStatus === 'synced') && (
                      <button
                        onClick={clearSyncedItems}
                        className="text-[11px] font-semibold text-slate-500 hover:text-red-600 transition"
                      >
                        Clear Synced
                      </button>
                    )}
                  </div>

                  {queuedReports.map((item) => {
                    const isSelected = selectedItem?.id === item.id;
                    return (
                      <div
                        key={item.id}
                        onClick={() => setSelectedReportId(item.id)}
                        className={`p-3 rounded-xl border transition cursor-pointer relative ${
                          isSelected
                            ? 'bg-blue-50/80 border-blue-500 shadow-xs ring-1 ring-blue-500/30'
                            : 'bg-white hover:bg-slate-50 border-slate-200'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono font-bold bg-slate-800 text-white px-1.5 py-0.5 rounded">
                              {item.clientTrackingCode}
                            </span>
                            <span className="text-xs font-bold text-slate-800 truncate max-w-[150px]">
                              {item.payload.title}
                            </span>
                          </div>

                          {/* Status Badge */}
                          {item.syncStatus === 'queued' && (
                            <span className="flex items-center gap-1 bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0">
                              <Clock className="w-2.5 h-2.5" />
                              Queued
                            </span>
                          )}
                          {item.syncStatus === 'syncing' && (
                            <span className="flex items-center gap-1 bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0">
                              <RefreshCw className="w-2.5 h-2.5 animate-spin" />
                              Syncing
                            </span>
                          )}
                          {item.syncStatus === 'synced' && (
                            <span className="flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0">
                              <CheckCircle2 className="w-2.5 h-2.5" />
                              Synced
                            </span>
                          )}
                          {item.syncStatus === 'failed' && (
                            <span className="flex items-center gap-1 bg-red-50 text-red-700 border border-red-200 px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0">
                              <AlertCircle className="w-2.5 h-2.5" />
                              Failed
                            </span>
                          )}
                        </div>

                        <div className="text-[11px] text-slate-500 mt-1.5 flex items-center justify-between">
                          <span className="flex items-center gap-1 truncate max-w-[180px]">
                            <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                            {item.payload.location.neighborhood || item.payload.location.address}
                          </span>
                          <span className="text-[10px] font-mono">
                            {new Date(item.capturedAt).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Right: Item Detail View */}
                <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col justify-between">
                  {selectedItem ? (
                    <div className="space-y-4">
                      {/* Top bar */}
                      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                        <div>
                          <span className="text-[10px] uppercase font-bold text-slate-400">
                            Offline Token Reference
                          </span>
                          <div className="flex items-center gap-2 mt-0.5">
                            <h4 className="text-base font-bold text-slate-900 font-mono">
                              {selectedItem.clientTrackingCode}
                            </h4>
                            <span className="text-xs text-slate-500">
                              (Captured: {new Date(selectedItem.capturedAt).toLocaleString()})
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => removeQueuedItem(selectedItem.id)}
                          className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-white transition"
                          title="Discard offline record"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Photo + Summary */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-1 rounded-lg overflow-hidden border border-slate-200 bg-slate-900 aspect-video sm:aspect-square flex items-center justify-center">
                          {selectedItem.payload.photoUrl ? (
                            <img
                              src={selectedItem.payload.photoUrl}
                              alt="Offline incident capture"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="text-center p-2 text-slate-400">
                              <Camera className="w-6 h-6 mx-auto mb-1 opacity-50" />
                              <span className="text-[10px]">No photo attached</span>
                            </div>
                          )}
                        </div>

                        <div className="sm:col-span-2 space-y-2 text-xs">
                          <div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase">
                              Defect Title
                            </span>
                            <p className="font-semibold text-slate-900">{selectedItem.payload.title}</p>
                          </div>

                          <div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase">
                              Category & Severity
                            </span>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="bg-slate-200 text-slate-800 px-2 py-0.5 rounded text-[11px] font-medium">
                                {selectedItem.payload.category.replace('_', ' ').toUpperCase()}
                              </span>
                              <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded text-[11px] font-bold">
                                {selectedItem.payload.severity || 'Medium'} Severity
                              </span>
                            </div>
                          </div>

                          <div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase">
                              Location Coordinates
                            </span>
                            <p className="text-slate-700 text-[11px]">
                              {selectedItem.payload.location.address}
                            </p>
                            <span className="font-mono text-[10px] text-slate-500">
                              GPS: {selectedItem.payload.location.lat.toFixed(5)},{' '}
                              {selectedItem.payload.location.lng.toFixed(5)}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Description */}
                      <div className="bg-white p-3 rounded-lg border border-slate-200">
                        <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                          Citizen Notes / Incident Details
                        </span>
                        <p className="text-xs text-slate-700 leading-relaxed">
                          {selectedItem.payload.description || 'No description provided.'}
                        </p>
                      </div>

                      {/* Sync Status Box */}
                      {selectedItem.syncStatus === 'synced' ? (
                        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 flex items-center justify-between text-xs text-emerald-900">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            <div>
                              <span className="font-bold">Official Server Ticket Assigned</span>
                              <p className="text-[11px] text-emerald-700">
                                Ticket #{selectedItem.syncedReportId} synced on{' '}
                                {selectedItem.syncedAt
                                  ? new Date(selectedItem.syncedAt).toLocaleTimeString()
                                  : ''}
                              </p>
                            </div>
                          </div>
                          {onOpenReport && selectedItem.syncedReportId && (
                            <button
                              onClick={() => onOpenReport(selectedItem.syncedReportId!)}
                              className="px-2.5 py-1 bg-emerald-600 text-white rounded text-[11px] font-semibold hover:bg-emerald-700 transition flex items-center gap-1"
                            >
                              <span>View Live</span>
                              <ExternalLink className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      ) : selectedItem.syncStatus === 'failed' ? (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-xs text-red-900">
                          <div className="flex items-start gap-2">
                            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                            <div>
                              <span className="font-bold">Sync Attempt Failed</span>
                              <p className="text-[11px] text-red-700 mt-0.5">
                                {selectedItem.lastError || 'Network unreachable or timeout.'}
                              </p>
                              <span className="text-[10px] text-red-500 font-mono mt-1 block">
                                Retries: {selectedItem.syncAttempts} • Will automatically retry on reconnect
                              </span>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-900 flex items-center gap-2">
                          <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                          <div>
                            <span className="font-bold">Queued for Background Synchronization</span>
                            <p className="text-[11px] text-amber-700">
                              Will automatically dispatch to the Municipal AI intake as soon as an internet
                              connection is established.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : null}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Active Draft */}
        {selectedTab === 'draft' && (
          <div className="p-6 min-h-[380px]">
            {activeDraft ? (
              <div className="max-w-xl mx-auto bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        Incomplete Report Auto-Saved
                      </h4>
                      <span className="text-[10px] text-slate-500">
                        Last modified: {new Date(activeDraft.updatedAt).toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded">
                    Step {activeDraft.step} of 3
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Title</span>
                    <p className="font-semibold text-slate-900">
                      {activeDraft.title || 'Untitled Report'}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Category</span>
                    <p className="text-slate-800">
                      {activeDraft.category.replace('_', ' ').toUpperCase()}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Location</span>
                    <p className="text-slate-700">
                      {activeDraft.location.address || 'Location Pin Saved'}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-3">
                  <button
                    onClick={clearDraft}
                    className="px-3 py-2 text-xs font-semibold text-slate-600 hover:text-red-600 transition flex items-center gap-1.5"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Discard Draft</span>
                  </button>

                  <button
                    onClick={() => {
                      onClose();
                      onResumeDraft?.();
                    }}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition flex items-center gap-1.5 shadow-xs active:scale-95"
                  >
                    <span>Resume in Wizard</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="py-16 text-center">
                <FileText className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                <h4 className="text-sm font-bold text-slate-800">No Draft in Progress</h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
                  When you begin drafting a report in the submission wizard, all changes and photos are
                  automatically cached locally so you never lose progress.
                </p>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: Diagnostics & Simulation */}
        {selectedTab === 'diagnostics' && (
          <div className="p-6 min-h-[380px] space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Network Connectivity Card */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <Wifi className="w-4 h-4 text-blue-600" />
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Network State Telemetry
                  </h4>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between py-1 border-b border-slate-200">
                    <span className="text-slate-500">Hardware Interface:</span>
                    <span
                      className={`font-bold ${
                        navigator.onLine ? 'text-emerald-600' : 'text-amber-600'
                      }`}
                    >
                      {navigator.onLine ? 'Connected (WAN)' : 'Disconnected'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between py-1 border-b border-slate-200">
                    <span className="text-slate-500">Effective App State:</span>
                    <span className={`font-bold ${isOnline ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {isOnline ? 'Online / Live Gateway' : 'Offline Mode (Local Storage)'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between py-1">
                    <span className="text-slate-500">Last Successful Sync:</span>
                    <span className="font-mono text-slate-700 text-[11px]">
                      {lastSyncTime ? new Date(lastSyncTime).toLocaleTimeString() : 'Never in this session'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Simulation Sandbox Card */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <Radio className="w-4 h-4 text-purple-600" />
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Offline Sandbox Simulator
                  </h4>
                </div>

                <p className="text-xs text-slate-600">
                  Toggle simulated zero-connectivity mode to test drafting and queueing reports without
                  physically disconnecting your device's WiFi or cellular data.
                </p>

                <div className="pt-2">
                  <button
                    onClick={toggleSimulateOffline}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 shadow-xs ${
                      isSimulatedOffline
                        ? 'bg-amber-600 hover:bg-amber-700 text-white'
                        : 'bg-slate-800 hover:bg-slate-900 text-white'
                    }`}
                  >
                    {isSimulatedOffline ? (
                      <>
                        <Wifi className="w-4 h-4" />
                        <span>Re-enable Online Mode (Auto-Sync Will Fire)</span>
                      </>
                    ) : (
                      <>
                        <WifiOff className="w-4 h-4" />
                        <span>Simulate Network Outage</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Architecture Explainer */}
            <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <Database className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div className="text-xs text-blue-900 space-y-1">
                  <h5 className="font-bold">Offline-First Resilience Architecture</h5>
                  <p className="text-blue-800 leading-relaxed text-[11px]">
                    Reports drafted in areas with poor cellular reception (e.g. rural roads, basements, or during natural disasters) are held in an IndexedDB FIFO queue. Upon reconnection, an exponential backoff worker synchronizes all payloads, uploads photos, triggers Gemini AI auto-classification, and issues standard government tracking SMS notifications.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="bg-slate-100 border-t border-slate-200 p-4 px-6 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>Local Storage Active</span>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg font-semibold transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
