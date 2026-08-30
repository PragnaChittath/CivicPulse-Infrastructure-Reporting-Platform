import React from 'react';
import { WifiOff, RefreshCw, UploadCloud, ArrowRight, Radio } from 'lucide-react';
import { useOfflineSync } from '../context/OfflineSyncContext';

interface OfflineBannerProps {
  onOpenOutbox: () => void;
}

export const OfflineBanner: React.FC<OfflineBannerProps> = ({ onOpenOutbox }) => {
  const { isOnline, isSimulatedOffline, pendingCount, isSyncing, syncQueueNow } = useOfflineSync();

  // If online with 0 pending items, do not show banner
  if (isOnline && pendingCount === 0 && !isSyncing) {
    return null;
  }

  return (
    <div className="bg-slate-900 border-b border-slate-800 text-slate-100 text-xs px-4 py-2 flex items-center justify-between shadow-xs transition-all animate-in slide-in-from-top-2 duration-200">
      <div className="flex items-center gap-2.5">
        {!isOnline ? (
          <span className="flex items-center gap-1.5 bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded text-[11px] font-bold animate-pulse">
            <WifiOff className="w-3.5 h-3.5" />
            <span>OFFLINE MODE</span>
          </span>
        ) : isSyncing ? (
          <span className="flex items-center gap-1.5 bg-blue-500/20 text-blue-300 border border-blue-500/40 px-2 py-0.5 rounded text-[11px] font-bold">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            <span>SYNCING OUTBOX...</span>
          </span>
        ) : (
          <span className="flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded text-[11px] font-bold">
            <UploadCloud className="w-3.5 h-3.5" />
            <span>OUTBOX QUEUE</span>
          </span>
        )}

        <span className="text-slate-300 text-xs hidden sm:inline">
          {!isOnline
            ? 'New report submissions and drafts are safely stored on this device.'
            : isSyncing
            ? 'Uploading offline cached reports to the municipal intake server...'
            : `${pendingCount} offline report(s) waiting to sync.`}
        </span>

        {isSimulatedOffline && (
          <span className="text-[10px] bg-purple-900/60 text-purple-300 border border-purple-700/60 px-1.5 py-0.2 rounded font-mono">
            Simulated Outage
          </span>
        )}
      </div>

      <div className="flex items-center gap-2">
        {isOnline && pendingCount > 0 && !isSyncing && (
          <button
            onClick={() => syncQueueNow()}
            className="px-2.5 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded text-[11px] font-bold transition flex items-center gap-1 shadow-2xs active:scale-95"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Sync Now ({pendingCount})</span>
          </button>
        )}

        <button
          onClick={onOpenOutbox}
          className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded text-[11px] font-semibold transition flex items-center gap-1"
        >
          <span>Manage Outbox</span>
          <ArrowRight className="w-3 h-3 text-slate-400" />
        </button>
      </div>
    </div>
  );
};
