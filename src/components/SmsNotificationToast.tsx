import React, { useEffect, useState, useRef } from 'react';
import {
  Smartphone,
  X,
  ExternalLink,
  ShieldCheck,
  CheckCheck,
  ChevronRight,
  Bell,
  Sparkles,
} from 'lucide-react';
import { SmsNotification } from '../types';

interface SmsNotificationToastProps {
  notification: SmsNotification | null;
  onDismiss: () => void;
  onOpenPhoneSimulator: (notification: SmsNotification) => void;
  onTrackReport?: (trackingCode: string) => void;
}

export const SmsNotificationToast: React.FC<SmsNotificationToastProps> = ({
  notification,
  onDismiss,
  onOpenPhoneSimulator,
  onTrackReport,
}) => {
  const [progress, setProgress] = useState(100);
  const onDismissRef = useRef(onDismiss);

  useEffect(() => {
    onDismissRef.current = onDismiss;
  }, [onDismiss]);

  useEffect(() => {
    if (!notification) return;

    setProgress(100);
    const startTime = Date.now();
    const DURATION = 7000; // 7 seconds

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const remainingPercent = Math.max(0, 100 - (elapsed / DURATION) * 100);
      setProgress(remainingPercent);

      if (remainingPercent <= 0) {
        clearInterval(interval);
        onDismissRef.current();
      }
    }, 100);

    return () => clearInterval(interval);
  }, [notification]);

  if (!notification) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in_progress':
        return 'bg-amber-500 text-white';
      case 'work_completed':
        return 'bg-purple-600 text-white';
      case 'verified_closed':
        return 'bg-emerald-600 text-white';
      case 'crew_dispatched':
        return 'bg-blue-600 text-white';
      case 'rejected':
        return 'bg-rose-600 text-white';
      default:
        return 'bg-slate-700 text-white';
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 max-w-md w-[calc(100vw-2.5rem)] sm:w-96 bg-slate-900 border border-blue-500/40 rounded-2xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-5 fade-in duration-300 text-slate-100 ring-1 ring-blue-500/20">
      {/* Top Progress bar */}
      <div className="h-1 w-full bg-slate-800">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-emerald-400 transition-all duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="p-4 space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <div className="w-8 h-8 rounded-xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
                <Smartphone className="w-4 h-4" />
              </div>
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-slate-900 animate-ping"></span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-xs text-white">VK-GOVPUL (Gov-SMS)</span>
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
              </div>
              <span className="text-[11px] text-slate-400 font-mono">
                To: {notification.recipientPhone}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <span
              className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${getStatusColor(
                notification.status
              )}`}
            >
              {notification.statusLabel || notification.status.replace('_', ' ')}
            </span>
            <button
              onClick={onDismiss}
              className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition"
              aria-label="Dismiss alert"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Message body */}
        <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 text-xs text-slate-200 leading-relaxed font-sans select-text">
          <p className="line-clamp-3">{notification.message}</p>
        </div>

        {/* Footer controls */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              onOpenPhoneSimulator(notification);
              onDismiss();
            }}
            className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs py-2 px-3 rounded-lg shadow-sm transition flex items-center justify-center gap-1.5"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Open Phone Simulator</span>
          </button>

          {onTrackReport && (
            <button
              type="button"
              onClick={() => {
                onTrackReport(notification.trackingCode || notification.reportId);
                onDismiss();
              }}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-medium text-xs py-2 px-3 rounded-lg transition flex items-center gap-1"
            >
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              <span>Track</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
