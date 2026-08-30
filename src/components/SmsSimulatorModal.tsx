import React, { useState } from 'react';
import {
  Smartphone,
  X,
  Send,
  CheckCheck,
  ShieldCheck,
  ExternalLink,
  Copy,
  Check,
  Bell,
  Volume2,
  VolumeX,
  Clock,
  Sparkles,
  ChevronRight,
  Info,
  RefreshCw,
  PhoneCall,
  User,
} from 'lucide-react';
import { SmsNotification, ReportStatus } from '../types';

interface SmsSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: SmsNotification[];
  selectedNotification?: SmsNotification | null;
  onTrackReport?: (trackingCode: string) => void;
  onSendTestSms?: (reportId: string, status: ReportStatus, note?: string) => Promise<void>;
  soundEnabled?: boolean;
  onToggleSound?: () => void;
}

export const SmsSimulatorModal: React.FC<SmsSimulatorModalProps> = ({
  isOpen,
  onClose,
  notifications,
  selectedNotification,
  onTrackReport,
  onSendTestSms,
  soundEnabled = true,
  onToggleSound,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [customReplyText, setCustomReplyText] = useState('');
  const [activeRecipientPhone, setActiveRecipientPhone] = useState<string>('');

  if (!isOpen) return null;

  // Filter messages for the current phone thread or show all
  const displayedPhone =
    activeRecipientPhone ||
    selectedNotification?.recipientPhone ||
    (notifications.length > 0 ? notifications[0].recipientPhone : '+91 98765 43210');

  const filteredMessages = notifications.filter(
    (n) => !activeRecipientPhone || n.recipientPhone === activeRecipientPhone
  );

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getStatusBadgeColor = (status: ReportStatus) => {
    switch (status) {
      case 'in_progress':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'work_completed':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'verified_closed':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'crew_dispatched':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'rejected':
        return 'bg-rose-100 text-rose-800 border-rose-300';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-gray-950/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden my-4 max-h-[92vh] flex flex-col text-slate-100">
        {/* Header Bar */}
        <div className="bg-slate-950 p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  TRAI DLT Verified
                </span>
                <span className="text-xs text-slate-400 hidden sm:inline">
                  Real-Time Citizen Mobile Simulator
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-bold text-white mt-0.5 flex items-center gap-2">
                Citizen SMS Notifications
                <span className="text-xs font-normal text-slate-400">
                  ({notifications.length} alerts delivered)
                </span>
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onToggleSound && (
              <button
                onClick={onToggleSound}
                className={`p-2 rounded-lg text-xs font-semibold border transition flex items-center gap-1.5 ${
                  soundEnabled
                    ? 'bg-blue-600/20 border-blue-500/40 text-blue-300'
                    : 'bg-slate-800 border-slate-700 text-slate-400'
                }`}
                title={soundEnabled ? 'Mute SMS alert sound' : 'Enable SMS alert sound'}
              >
                {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                <span className="hidden sm:inline text-[11px]">
                  {soundEnabled ? 'Sound ON' : 'Muted'}
                </span>
              </button>
            )}

            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Smartphone Frame Wrapper */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-slate-900/60">
          <div className="max-w-md mx-auto bg-slate-950 border-4 border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col min-h-[480px]">
            {/* Phone Top Notch & Status Bar */}
            <div className="bg-slate-950 px-5 pt-3 pb-2 flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-900 select-none">
              <span className="font-semibold text-slate-200">
                {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
              <div className="w-16 h-3.5 bg-slate-900 rounded-full mx-auto"></div>
              <div className="flex items-center gap-1.5 text-slate-300">
                <span className="text-[10px] font-bold">5G</span>
                <span>📶</span>
                <span>🔋 94%</span>
              </div>
            </div>

            {/* Messaging App Contact Header */}
            <div className="bg-slate-900/90 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                  VP
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-xs text-white">VK-GOVPUL</span>
                    <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                  </div>
                  <p className="text-[10px] text-emerald-400 font-medium">
                    Official Municipal Public Works Alert
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-slate-400 block font-mono">To: {displayedPhone}</span>
                <span className="text-[9px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">
                  DLT Carrier: Airtel/Jio
                </span>
              </div>
            </div>

            {/* Regulatory Notice */}
            <div className="bg-slate-900/40 px-4 py-1.5 border-b border-slate-800/80 text-[10px] text-slate-400 text-center flex items-center justify-center gap-1">
              <Info className="w-3 h-3 text-slate-400" />
              <span>TRAI Principal Entity: Smart City Municipal Corporation</span>
            </div>

            {/* SMS Message Thread */}
            <div className="p-4 space-y-4 flex-1 overflow-y-auto bg-[#0a0f1d] min-h-[280px]">
              {filteredMessages.length === 0 ? (
                <div className="py-12 text-center text-slate-500 space-y-2">
                  <Bell className="w-8 h-8 mx-auto text-slate-600 opacity-60" />
                  <p className="text-xs font-semibold text-slate-400">No SMS alerts received yet</p>
                  <p className="text-[11px] text-slate-500 max-w-xs mx-auto">
                    Submit a defect report or change a ticket status (e.g. In Progress, Dispatched, Resolved) to trigger real-time simulated citizen alerts.
                  </p>
                </div>
              ) : (
                filteredMessages.map((msg) => (
                  <div key={msg.id} className="space-y-1 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <div className="text-center text-[10px] text-slate-500 font-mono my-1">
                      {new Date(msg.timestamp).toLocaleDateString([], {
                        month: 'short',
                        day: 'numeric',
                      })}{' '}
                      •{' '}
                      {new Date(msg.timestamp).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>

                    <div className="bg-slate-800 border border-slate-700/80 rounded-2xl rounded-tl-sm p-3.5 shadow-md space-y-2 text-slate-200 max-w-[92%]">
                      {/* Status Header Badge */}
                      <div className="flex items-center justify-between gap-2 border-b border-slate-700/60 pb-1.5">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getStatusBadgeColor(
                            msg.status
                          )}`}
                        >
                          {msg.statusLabel || msg.status.replace('_', ' ').toUpperCase()}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">#{msg.reportId}</span>
                      </div>

                      {/* SMS Text Body */}
                      <p className="text-xs leading-relaxed font-sans text-slate-100 whitespace-pre-wrap select-text">
                        {msg.message}
                      </p>

                      {/* Interactive Action Shortcuts */}
                      <div className="pt-2 border-t border-slate-700/60 flex items-center justify-between gap-2 flex-wrap text-[11px]">
                        {onTrackReport && (
                          <button
                            type="button"
                            onClick={() => {
                              onTrackReport(msg.trackingCode || msg.reportId);
                              onClose();
                            }}
                            className="text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1 hover:underline text-[11px]"
                          >
                            <ExternalLink className="w-3 h-3" />
                            Track Case ({msg.trackingCode})
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => handleCopy(msg.id, msg.message)}
                          className="text-slate-400 hover:text-slate-200 flex items-center gap-1 text-[10px] bg-slate-900/80 px-2 py-1 rounded border border-slate-700 transition"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="w-3 h-3 text-green-400" />
                              <span className="text-green-400">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy SMS</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Delivery Status Tick */}
                      <div className="flex items-center justify-end gap-1 text-[10px] text-slate-400 pt-0.5">
                        <span>Delivered</span>
                        <CheckCheck className="w-3.5 h-3.5 text-blue-400" />
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Bottom Inactive Bar */}
            <div className="bg-slate-900 p-2.5 border-t border-slate-800 text-center text-[10px] text-slate-400 flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Official Government SMS Push Notification Service</span>
            </div>
          </div>
        </div>

        {/* Footer Info & Phone Selector */}
        <div className="bg-slate-950 p-4 border-t border-slate-800 flex items-center justify-between flex-wrap gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-slate-400 text-xs">Recipient Phone:</span>
            <span className="font-mono font-bold text-white bg-slate-800 px-2.5 py-1 rounded border border-slate-700">
              {displayedPhone}
            </span>
          </div>

          <div className="flex items-center gap-2 text-slate-400 text-[11px]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Instant SMS Trigger Active across all status changes</span>
          </div>
        </div>
      </div>
    </div>
  );
};
