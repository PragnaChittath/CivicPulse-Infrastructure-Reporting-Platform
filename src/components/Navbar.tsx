import React from 'react';
import {
  ShieldAlert,
  MapPin,
  FilePlus2,
  LayoutDashboard,
  Flame,
  Search,
  CheckCircle2,
  Clock,
  Sparkles,
  Smartphone,
  Wifi,
  WifiOff,
  UploadCloud,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useOfflineSync } from '../context/OfflineSyncContext';
import { LanguageSwitcher } from './LanguageSwitcher';

interface NavbarProps {
  activeTab: 'citizen_portal' | 'admin_dashboard' | 'heatmap_analytics' | 'track_issue';
  setActiveTab: (tab: 'citizen_portal' | 'admin_dashboard' | 'heatmap_analytics' | 'track_issue') => void;
  onOpenReportModal: () => void;
  onOpenTrackModal: () => void;
  onOpenSmsSimulator?: () => void;
  onOpenOfflineOutbox?: () => void;
  onOpenAiAssistant?: () => void;
  smsCount?: number;
  activeIncidentsCount: number;
  breachedCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenReportModal,
  onOpenTrackModal,
  onOpenSmsSimulator,
  onOpenOfflineOutbox,
  onOpenAiAssistant,
  smsCount = 0,
  activeIncidentsCount,
  breachedCount,
}) => {
  const { t } = useLanguage();
  const { isOnline, isSimulatedOffline, pendingCount, isSyncing } = useOfflineSync();

  return (
    <header className="sticky top-0 z-40 bg-[#1E293B] border-b border-slate-700 shadow-md">
      {/* Top Municipal Status Banner */}
      <div className="bg-[#0F172A] px-4 sm:px-8 py-2 text-xs text-slate-300 border-b border-slate-800 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-3">
          <span className="bg-green-100 text-green-800 px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-green-600 animate-pulse"></span>
            {t('systems_nominal')}
          </span>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <span className="hidden md:flex items-center gap-1.5 text-slate-300">
            <Clock className="w-3.5 h-3.5 text-blue-400" />
            {t('avg_sla')}: <strong className="text-white font-bold">2.4h</strong>
          </span>
          <span className="text-slate-600 hidden md:inline">•</span>
          <span className="flex items-center gap-1.5 text-slate-300">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            {t('ai_auto_triage')}: <span className="text-blue-300 font-semibold">{t('active')}</span>
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs">
          {/* Offline / Online Connectivity Indicator */}
          <button
            id="btn-offline-outbox"
            type="button"
            onClick={onOpenOfflineOutbox}
            className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-semibold border transition cursor-pointer ${
              !isOnline
                ? 'bg-amber-950/80 text-amber-300 border-amber-600 animate-pulse'
                : pendingCount > 0
                ? 'bg-blue-950/80 text-blue-300 border-blue-600 hover:bg-blue-900'
                : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-white hover:border-slate-600'
            }`}
            title="Open Offline Outbox & Network Telemetry"
          >
            {!isOnline ? (
              <>
                <WifiOff className="w-3 h-3 text-amber-400" />
                <span>Offline Mode</span>
              </>
            ) : isSyncing ? (
              <>
                <UploadCloud className="w-3 h-3 text-blue-400 animate-bounce" />
                <span>Syncing ({pendingCount})</span>
              </>
            ) : (
              <>
                <Wifi className="w-3 h-3 text-emerald-400" />
                <span>Online</span>
              </>
            )}
            {pendingCount > 0 && (
              <span className="bg-amber-500 text-slate-900 text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                {pendingCount}
              </span>
            )}
          </button>

          {breachedCount > 0 && (
            <span className="flex items-center gap-1 bg-red-900/80 text-red-200 border border-red-700 px-2.5 py-0.5 rounded text-[11px] font-bold animate-pulse">
              <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
              {breachedCount} {breachedCount > 1 ? t('sla_breach_alerts') : t('sla_breach_alert')}
            </span>
          )}
          <span className="text-slate-400 hidden sm:inline">
            {t('active_incidents')}: <span className="text-white font-bold">{activeIncidentsCount}</span>
          </span>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <div
            className="flex items-center gap-3 cursor-pointer select-none"
            onClick={() => setActiveTab('citizen_portal')}
            id="nav-logo"
          >
            <div className="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center shadow-sm">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-['Plus_Jakarta_Sans',sans-serif] font-bold text-lg tracking-tight text-white">
                  CivicPulse <span className="text-blue-400 font-normal">MetroCare</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-blue-900/80 text-blue-300 border border-blue-700/50">
                  Municipal
                </span>
              </div>
              <p className="text-[10px] text-gray-400 hidden sm:block">{t('sub_title')}</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center gap-1.5 bg-slate-900/80 p-1 rounded-lg border border-slate-700/60 overflow-x-auto max-w-full">
            <button
              id="tab-citizen-portal"
              onClick={() => setActiveTab('citizen_portal')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'citizen_portal'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-300 hover:bg-slate-800'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>{t('public_portal')}</span>
            </button>

            <button
              id="tab-admin-dashboard"
              onClick={() => setActiveTab('admin_dashboard')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'admin_dashboard'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-300 hover:bg-slate-800'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>{t('municipal_ops')}</span>
            </button>

            <button
              id="tab-heatmap-analytics"
              onClick={() => setActiveTab('heatmap_analytics')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'heatmap_analytics'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-300 hover:bg-slate-800'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>{t('heatmap_trends')}</span>
            </button>
          </nav>

          {/* Action Buttons & Language Switcher */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Language Switcher */}
            <LanguageSwitcher />

            {onOpenSmsSimulator && (
              <button
                id="btn-sms-simulator"
                onClick={onOpenSmsSimulator}
                className="flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-semibold text-blue-300 bg-blue-950/60 hover:bg-blue-900/80 border border-blue-700/60 transition shadow-2xs"
                title="Open Simulated Citizen SMS Alert Phone"
              >
                <Smartphone className="w-3.5 h-3.5 text-blue-400" />
                <span className="hidden sm:inline">{t('sms_simulator')}</span>
                {smsCount > 0 && (
                  <span className="bg-blue-600 text-white font-bold text-[10px] px-1.5 py-0.2 rounded-full">
                    {smsCount}
                  </span>
                )}
              </button>
            )}

            {onOpenAiAssistant && (
              <button
                id="btn-navbar-ai-assistant"
                onClick={onOpenAiAssistant}
                className="flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-semibold text-amber-300 bg-gradient-to-r from-blue-950 to-indigo-950 hover:from-blue-900 hover:to-indigo-900 border border-amber-500/40 transition shadow-2xs group cursor-pointer"
                title="Open Citizen AI Assistant for municipal reporting and public works"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400 group-hover:scale-110 transition-transform" />
                <span className="hidden lg:inline font-bold">Nagarik AI</span>
              </button>
            )}

            <button
              id="btn-track-issue"
              onClick={onOpenTrackModal}
              className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium text-gray-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition"
              title="Track report status by Ticket ID"
            >
              <Search className="w-3.5 h-3.5 text-gray-400" />
              <span>{t('track_ticket')}</span>
            </button>

            <button
              id="btn-report-issue"
              onClick={onOpenReportModal}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-3 sm:px-4 py-2 rounded-md text-xs font-semibold shadow-sm transition active:scale-95 whitespace-nowrap"
            >
              <FilePlus2 className="w-4 h-4" />
              <span>{t('create_report')}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
